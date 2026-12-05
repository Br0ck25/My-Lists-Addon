// My Lists TV and its phone app: network shares and "record this on the TV" jobs, kept on the account.
//
// POST /api/nuvio-tv/shares { targetId, action: "get" }                          -> { ok, shares, updatedAt, username }
// POST /api/nuvio-tv/shares { targetId, action: "set", shares: [{ name, host, port, share, user, password, domain, startPath }] } -> { ok, updatedAt, count }
// "set" replaces the account's list with the sender's (a box sends the joined list the first time it signs in). A share is told apart from
// another by host, port and share name, so two boxes that set up the same NAS agree on it. The password is stored with the rest, encrypted
// at rest with the Worker's TOKEN_ENCRYPTION_KEY (like the addon list in 84_tv-setup-routes.js), bound to the account, never written when
// no key is configured, and only given back to a box that holds a pairing secret of the account.
//
// POST /api/nuvio-tv/rec-jobs { targetId, action, ... }: a box that cannot reach a share (a phone away from home) leaves the recording here and
// a box that can (the TV) takes it. Jobs hold the stream link, which can carry an IPTV key, so they are encrypted at rest like the shares.
//   add    { job: { id, title, sub, poster, source, ua, headers, shareKey, startMs, stopMs, progStartMs, progStopMs, deviceId, deviceName, forDevice? } } -> { ok, id }
//                                                      forDevice: the one TV (its deviceId) that may take it; empty = any TV that can reach the share
//   status-put { deviceId, deviceName, items: [{ id, title, sub, poster, state, startMs, stopMs, where, error }] } -> { ok }   (what this box has scheduled, is recording or just
//                                                      finished, so the viewer's other boxes can show it; replaces this box's list, an empty one removes it)
//   status-get {}                                      -> { ok, devices: [{ id, name, seenAt, items }] }  (every box of the account that has said, this one too)
//   recorders {}                                       -> { ok, recorders: [{ id, name, keys, seenAt }] }  (TVs that claimed in the last 30 days and the shares each reaches)
//   list   {}                                          -> { ok, jobs }   (no links or headers: for showing the state on the box that sent it)
//   claim  { deviceId, deviceName, shareKeys: [...] }  -> { ok, jobs, cancel }  (waiting jobs for those shares that this box did not send; jobs it
//                                                         already holds come again so a lost answer does not lose one; cancel = ids to stop)
//   report { id, deviceId, state, error?, bytes? }     -> { ok }   (only the box that took it; state SCHEDULED (taken and set up), RECORDING, DONE, FAILED or CANCELLED)
//   cancel { id }                                      -> { ok, state }
const TV_SHARES_MAX = 20;
const TV_JOBS_MAX = 60;
const TV_JOB_KEEP_MS = 3 * 24 * 3600 * 1000;
const TV_JOB_STATES_REPORTED = ["SCHEDULED", "RECORDING", "DONE", "FAILED", "CANCELLED"];
const TV_JOB_STATES_FINAL = ["DONE", "FAILED", "CANCELLED"];

function tvSharesContext(username) { return `tvshares:${username}`; }
function tvJobsContext(username) { return `tvjobs:${username}`; }
// Two shares on one NAS that open at different folders (/server/media/Movies and /server/media/TV Shows) are two shares, so the folder is part of the key.
// A share that opens at its top has the same key as before.
function tvShareKey(host, port, share, startPath = "") {
  const path = String(startPath || "").replace(/\\/g, "/").split("/").filter(Boolean).join("/").toLowerCase();
  return `${String(host).toLowerCase()}:${port}/${String(share).toLowerCase()}${path ? "/" + path : ""}`;
}

function cleanTvShare(s) {
  if (!s || typeof s !== "object") return null;
  const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const host = text(s.host, 253), share = text(s.share, 120);
  const port = Number.isInteger(s.port) && s.port > 0 && s.port < 65536 ? s.port : 445;
  if (!host || !/^[A-Za-z0-9._:\-\[\]]+$/.test(host) || !share || /[\\/]/.test(share)) return null;
  return {
    key: tvShareKey(host, port, share, text(s.startPath, 300)), name: text(s.name, 160) || `${share} on ${host}`, host, port, share,
    user: text(s.user, 120), password: typeof s.password === "string" ? s.password.slice(0, 200) : "", domain: text(s.domain, 120), startPath: text(s.startPath, 300),
  };
}

function cleanTvJobHeaders(h) {
  const out = {};
  if (!h || typeof h !== "object" || Array.isArray(h)) return out;
  for (const k of Object.keys(h).slice(0, 12)) if (typeof h[k] === "string" && k.length <= 80) out[k] = h[k].slice(0, 1000);
  return out;
}

function cleanTvJob(j, now) {
  if (!j || typeof j !== "object") return null;
  const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const id = text(j.id, 80), source = text(j.source, 2000);
  const startMs = Number(j.startMs), stopMs = Number(j.stopMs);
  if (!id || !/^https?:\/\//i.test(source) || !Number.isFinite(startMs) || !Number.isFinite(stopMs) || stopMs <= startMs || stopMs <= now) return null;
  const shareKey = text(j.shareKey, 400);
  if (!shareKey || !text(j.deviceId, 80)) return null;
  return {
    id, title: text(j.title, 200) || "Recording", sub: text(j.sub, 200), poster: /^https?:\/\//i.test(text(j.poster, 500)) ? text(j.poster, 500) : "",
    source, ua: text(j.ua, 300), headers: cleanTvJobHeaders(j.headers), shareKey, startMs, stopMs,
    progStartMs: Number.isFinite(Number(j.progStartMs)) ? Number(j.progStartMs) : startMs, progStopMs: Number.isFinite(Number(j.progStopMs)) ? Number(j.progStopMs) : stopMs,
    createdAt: now, from: text(j.deviceId, 80), fromName: text(j.deviceName, 80), forDevice: text(j.forDevice, 80), state: "PENDING", by: "", byName: "", error: "", bytes: 0, cancelRequested: false, updatedAt: now,
  };
}

async function readTvAccountRecord(env, key, context, fallback) {
  const raw = await env.CONFIGS.get(key);
  if (!raw) return { data: fallback, updatedAt: 0 };
  const rec = JSON.parse(raw);
  return { data: JSON.parse(await decryptToken(rec.enc, env, context)), updatedAt: Number(rec.updatedAt) || 0 };
}

async function writeTvAccountRecord(env, key, context, data) {
  const updatedAt = Date.now();
  await env.CONFIGS.put(key, JSON.stringify({ updatedAt, enc: await encryptToken(JSON.stringify(data), env, context) }));
  return updatedAt;
}

// The device behind a request, or the answer to send instead (not paired, rate limited, no key to store with).
async function tvAccountGate(request, env, ctx, bucket, limit) {
  const noStore = { ...corsHeaders(), "Cache-Control": "no-store" };
  if (request.method === "OPTIONS") return { res: new Response(null, { status: 204, headers: corsHeaders() }) };
  if (request.method !== "POST") return { res: json({ ok: false, error: "Method not allowed." }, 405, corsHeaders()) };
  let body;
  try { body = await readJsonObject(request); } catch { return { res: json({ ok: false, error: "Invalid JSON body." }, 400, noStore) }; }
  const device = await resolveNuvioTvDeviceToken(env, String((body && body.targetId) || "").trim());
  if (!device) return { res: json({ ok: false, error: "Target not found or not paired. Pair the TV again." }, 404, noStore) };
  if (await consumeRateLimit(env, ctx, bucket, device.username, limit, 60)) return { res: json({ ok: false, error: "Too many requests." }, 429, noStore) };
  if (!env || !env.CONFIGS || !hasTokenEncryptionKey(env)) return { res: json({ ok: false, error: "This server cannot store shares and recordings safely." }, 503, noStore) };
  return { body, username: device.username, noStore };
}

async function handleNuvioTvShares(request, env, ctx) {
  const g = await tvAccountGate(request, env, ctx, "tvshares", 60);
  if (g.res) return g.res;
  const { body, username, noStore } = g;
  const key = `tvshares:${username}`;
  if (body.action === "get") {
    try {
      const r = await readTvAccountRecord(env, key, tvSharesContext(username), { shares: [] });
      return json({ ok: true, shares: r.data.shares || [], updatedAt: r.updatedAt, username }, 200, noStore);
    } catch (e) {
      console.error("tv shares: could not read", e);
      return json({ ok: false, error: "The stored shares could not be read." }, 500, noStore);
    }
  }
  if (body.action !== "set" || !Array.isArray(body.shares) || body.shares.length > TV_SHARES_MAX) return json({ ok: false, error: `Send action get, or set with up to ${TV_SHARES_MAX} shares.` }, 400, noStore);
  const shares = [];
  for (const s of body.shares) { const c = cleanTvShare(s); if (c && !shares.some((x) => x.key === c.key)) shares.push(c); }
  const updatedAt = await writeTvAccountRecord(env, key, tvSharesContext(username), { shares });
  return json({ ok: true, updatedAt, count: shares.length }, 200, noStore);
}

// Jobs still worth keeping: finished ones for three days, waiting ones until they are over.
function pruneTvJobs(jobs, now) {
  return jobs.filter((j) => (TV_JOB_STATES_FINAL.includes(j.state) ? now - j.updatedAt < TV_JOB_KEEP_MS : now - j.stopMs < TV_JOB_KEEP_MS)).slice(-TV_JOBS_MAX);
}

const TV_RECORDER_KEEP_MS = 30 * 24 * 3600 * 1000;
const TV_RECORDER_REFRESH_MS = 30 * 60 * 1000;
// The TVs seen in the last 30 days (a TV that was replaced drops off), at most a handful.
function pruneTvRecorders(r, now) {
  const out = {};
  if (!r || typeof r !== "object") return out;
  for (const [id, v] of Object.entries(r).slice(0, 20)) {
    if (v && typeof v === "object" && now - Number(v.seenAt) < TV_RECORDER_KEEP_MS) out[id] = { name: String(v.name || "").slice(0, 80), keys: Array.isArray(v.keys) ? v.keys.filter((k) => typeof k === "string").slice(0, 40) : [], seenAt: Number(v.seenAt) };
  }
  return out;
}

const TV_STOP_KEEP_MS = 24 * 3600 * 1000;
// Stops asked for a recording a TV made on its own (not one left through the account), kept until that TV next asks, for a day at most.
function pruneTvStops(list, now) {
  return (Array.isArray(list) ? list : []).filter((x) => x && typeof x.deviceId === "string" && typeof x.recId === "string" && now - Number(x.at) < TV_STOP_KEEP_MS).slice(-40);
}

const tvJobPublic = (j) => ({ id: j.id, title: j.title, sub: j.sub, poster: j.poster, shareKey: j.shareKey, startMs: j.startMs, stopMs: j.stopMs, state: j.state, byName: j.byName, error: j.error, bytes: j.bytes, from: j.from, createdAt: j.createdAt, cancelRequested: j.cancelRequested });

const TV_STATUS_STATES = ["SCHEDULED", "RECORDING", "DONE", "FAILED"];
const TV_STATUS_KEEP_MS = 30 * 24 * 3600 * 1000;

function cleanTvStatusItem(i) {
  if (!i || typeof i !== "object") return null;
  const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const id = text(i.id, 80), state = text(i.state, 20);
  if (!id || !TV_STATUS_STATES.includes(state)) return null;
  const startMs = Number(i.startMs), stopMs = Number(i.stopMs);
  return { id, title: text(i.title, 200) || "Recording", sub: text(i.sub, 200), poster: /^https?:\/\//i.test(text(i.poster, 500)) ? text(i.poster, 500) : "", state,
    startMs: Number.isFinite(startMs) ? startMs : 0, stopMs: Number.isFinite(stopMs) ? stopMs : 0, where: text(i.where, 80), error: text(i.error, 200) };
}

// What each box of the account has scheduled or is recording, so a phone can say what the TV is doing. No links or keys are kept: only titles and times.
async function handleTvRecStatus(g, act, now) {
  const { body, username, noStore } = g;
  const key = `tvrecstatus:${username}`, context = `tvrecstatus:${username}`;
  let devices;
  try { devices = (await readTvAccountRecord(g.env, key, context, { devices: {} })).data.devices || {}; } catch (e) {
    console.error("tv status: could not read", e);
    return json({ ok: false, error: "The stored recording status could not be read." }, 500, noStore);
  }
  for (const id of Object.keys(devices)) if (!(now - Number(devices[id].seenAt) < TV_STATUS_KEEP_MS)) delete devices[id];
  if (act === "status-get") return json({ ok: true, devices: Object.entries(devices).map(([id, d]) => ({ id, name: d.name, seenAt: d.seenAt, items: d.items })) }, 200, noStore);
  const deviceId = typeof body.deviceId === "string" ? body.deviceId.trim().slice(0, 80) : "";
  if (!deviceId) return json({ ok: false, error: "Send this box's deviceId." }, 400, noStore);
  const items = (Array.isArray(body.items) ? body.items : []).slice(0, 40).map(cleanTvStatusItem).filter(Boolean);
  if (items.length) devices[deviceId] = { name: typeof body.deviceName === "string" ? body.deviceName.trim().slice(0, 80) : "", seenAt: now, items };
  else delete devices[deviceId];
  await writeTvAccountRecord(g.env, key, context, { devices });
  return json({ ok: true }, 200, noStore);
}

// A TV holds one of these open: it is answered at once when something was left for the account's TVs since the TV last looked, else after about 45 seconds. Only a
// small marker is read, never the recordings, so a waiting TV costs almost nothing. The TV then asks for its jobs the usual way (claim).
const TV_WAIT_MS = 45000;
const TV_WAIT_STEP_MS = 3000;
const tvPingKey = (username) => `tvping:${username}`;
async function pingTvs(env, username, now) { try { await env.CONFIGS.put(tvPingKey(username), String(now), { expirationTtl: 7 * 24 * 3600 }); } catch (e) { console.error("tv ping failed", e); } }
async function handleTvRecWait(g) {
  const { body, username, noStore, env } = g;
  const since = typeof body.since === "string" ? body.since.slice(0, 20) : "";
  const read = async () => (await env.CONFIGS.get(tvPingKey(username))) || "0";
  let at = await read();
  if (!since) return json({ ok: true, ping: at, changed: false }, 200, noStore);
  const end = Date.now() + TV_WAIT_MS;
  while (at === since && Date.now() < end) {
    await new Promise((r) => setTimeout(r, TV_WAIT_STEP_MS));
    at = await read();
  }
  return json({ ok: true, ping: at, changed: at !== since }, 200, noStore);
}

async function handleNuvioTvRecJobs(request, env, ctx) {
  const g = await tvAccountGate(request, env, ctx, "tvjobs", 240);
  if (g.res) return g.res;
  const { body, username, noStore } = g;
  if (body.action === "status-put" || body.action === "status-get") return handleTvRecStatus({ ...g, env }, body.action, Date.now());
  if (body.action === "wait") return handleTvRecWait({ ...g, env });
  const key = `tvjobs:${username}`, context = tvJobsContext(username), now = Date.now();
  let jobs, recorders, stops;
  try { const rec = (await readTvAccountRecord(env, key, context, { jobs: [] })).data; jobs = pruneTvJobs(rec.jobs || [], now); recorders = pruneTvRecorders(rec.recorders, now); stops = pruneTvStops(rec.stops, now); } catch (e) {
    console.error("tv jobs: could not read", e);
    return json({ ok: false, error: "The stored recordings could not be read." }, 500, noStore);
  }
  const save = () => writeTvAccountRecord(env, key, context, { jobs, recorders, stops });
  const find = (id) => jobs.find((j) => j.id === String(id || ""));
  const act = body.action;

  if (act === "list") return json({ ok: true, jobs: jobs.map(tvJobPublic) }, 200, noStore);

  // The TVs that have asked for recordings lately and the shares each can reach, so a phone can ask which one should record.
  if (act === "recorders") return json({ ok: true, recorders: Object.entries(recorders).map(([id, r]) => ({ id, name: r.name, keys: r.keys, seenAt: r.seenAt })) }, 200, noStore);

  // The phone asks one TV to stop (or drop) a recording it set up itself; the TV is told the next time it asks, which a waiting TV does at once.
  if (act === "stop-local") {
    const deviceId = typeof body.deviceId === "string" ? body.deviceId.trim().slice(0, 80) : "";
    const recId = typeof body.recId === "string" ? body.recId.trim().slice(0, 80) : "";
    if (!deviceId || !recId) return json({ ok: false, error: "Send the TV's deviceId and the recording's recId." }, 400, noStore);
    if (!stops.some((x) => x.deviceId === deviceId && x.recId === recId)) stops.push({ deviceId, recId, at: now });
    await save();
    await pingTvs(env, username, now);
    return json({ ok: true }, 200, noStore);
  }

  if (act === "add") {
    const job = cleanTvJob(body.job, now);
    if (!job) return json({ ok: false, error: "That recording is missing its link, share or times, or it is already over." }, 400, noStore);
    if (find(job.id)) return json({ ok: true, id: job.id }, 200, noStore);
    if (jobs.filter((j) => !TV_JOB_STATES_FINAL.includes(j.state)).length >= TV_JOBS_MAX) return json({ ok: false, error: "Too many recordings are waiting." }, 429, noStore);
    jobs.push(job);
    await save();
    await pingTvs(env, username, now);
    return json({ ok: true, id: job.id }, 200, noStore);
  }

  if (act === "claim") {
    const deviceId = typeof body.deviceId === "string" ? body.deviceId.trim().slice(0, 80) : "";
    const keys = Array.isArray(body.shareKeys) ? body.shareKeys.filter((k) => typeof k === "string").slice(0, TV_SHARES_MAX) : [];
    if (!deviceId) return json({ ok: false, error: "Send this box's deviceId." }, 400, noStore);
    const name = typeof body.deviceName === "string" ? body.deviceName.trim().slice(0, 80) : "";
    const mine = [], cancel = [];
    let changed = false;
    const seen = recorders[deviceId];
    if (!seen || seen.name !== name || seen.keys.join("|") !== keys.join("|") || now - seen.seenAt > TV_RECORDER_REFRESH_MS) { recorders[deviceId] = { name, keys, seenAt: now }; changed = true; }
    for (const j of jobs) {
      if (TV_JOB_STATES_FINAL.includes(j.state)) continue;
      if (j.by === deviceId) { if (j.cancelRequested) cancel.push(j.id); else if (j.state === "CLAIMED") mine.push(j); continue; }
      if (j.state === "PENDING" && !j.by && j.from !== deviceId && j.stopMs > now && keys.includes(j.shareKey) && (!j.forDevice || j.forDevice === deviceId)) {
        j.state = "CLAIMED"; j.by = deviceId; j.byName = name; j.updatedAt = now; mine.push(j); changed = true;
      }
    }
    const stopLocal = stops.filter((x) => x.deviceId === deviceId).map((x) => x.recId);
    if (stopLocal.length) { stops = stops.filter((x) => x.deviceId !== deviceId); changed = true; }
    if (changed) await save();
    return json({ ok: true, jobs: mine, cancel, stopLocal }, 200, noStore);
  }

  const job = find(body.id);
  if (!job) return json({ ok: false, error: "No such recording." }, 404, noStore);

  if (act === "report") {
    if (!TV_JOB_STATES_REPORTED.includes(body.state) || job.by !== String(body.deviceId || "")) return json({ ok: false, error: "That recording is not on this box, or the state is not one it can report." }, 400, noStore);
    if (TV_JOB_STATES_FINAL.includes(job.state)) return json({ ok: true }, 200, noStore);
    job.state = body.state; job.error = typeof body.error === "string" ? body.error.slice(0, 300) : ""; job.bytes = Number.isFinite(Number(body.bytes)) ? Math.max(0, Number(body.bytes)) : job.bytes; job.updatedAt = now;
    await save();
    return json({ ok: true }, 200, noStore);
  }

  if (act === "cancel") {
    if (TV_JOB_STATES_FINAL.includes(job.state)) return json({ ok: true, state: job.state }, 200, noStore);
    if (!job.by) { job.state = "CANCELLED"; } else { job.cancelRequested = true; }   // one already taken is stopped by the box that has it
    job.updatedAt = now;
    await save();
    await pingTvs(env, username, now);
    return json({ ok: true, state: job.state }, 200, noStore);
  }
  return json({ ok: false, error: "Send action add, list, recorders, status-put, status-get, wait, stop-local, claim, report or cancel." }, 400, noStore);
}
