// My Lists TV: a signed-in profile's stream addons and Live TV playlists, kept on its account.
//
// POST /api/nuvio-tv/setup { targetId, action: "get" }                       -> { ok, addons, live, prefs, updatedAt }
// POST /api/nuvio-tv/setup { targetId, action: "set", addons?: [{ url, on }], live?: { playlists: [{ name, url }], epgs: [url] }, prefs?: { sportsTeams: "...", hideScores: true, ... } } -> { ok, updatedAt }
// prefs are the launcher's Sports and Live TV settings (only the names in TV_SETUP_PREFS, strings up to 20,000 characters, true/false, whole numbers).
// A set may carry either part or both; a part that is left out keeps what is stored (an older launcher sends only addons).
// The lists hold debrid keys and IPTV keys inside the links, so they are stored encrypted at rest with the Worker's
// TOKEN_ENCRYPTION_KEY (the same key and AES-GCM the install secrets use), bound to the account, and never written when no
// key is configured. Only the secret the TV got at pairing opens it; one record per account.
const TV_SETUP_ADDONS_MAX = 50;
const TV_SETUP_URL_MAX = 2000;
const TV_SETUP_LIVE_MAX = 20;
const TV_SETUP_PREFS = {
  string: ["sportsLeagues", "sportsTeams", "sportsWords", "sportsPicks", "sportsOrder", "sportsShown", "sportsHidden", "sportsNetworks", "sportsGroups", "sportsRegion", "liveFavs", "liveHiddenGroups"],
  boolean: ["sportsChosen", "sportsAlerts", "sportsRemindTeams", "sportsSwitch", "hideScores"],
  number: ["sportsRemindMin", "sportsDelay"],
};
const TV_SETUP_PREFS_STRING_MAX = 20000;
function cleanTvSetupPrefs(p) {
  const out = {};
  for (const k of TV_SETUP_PREFS.string) if (typeof p[k] === "string" && p[k].length <= TV_SETUP_PREFS_STRING_MAX) out[k] = p[k];
  for (const k of TV_SETUP_PREFS.boolean) if (typeof p[k] === "boolean") out[k] = p[k];
  for (const k of TV_SETUP_PREFS.number) if (Number.isInteger(p[k])) out[k] = p[k];
  return out;
}

function tvSetupContext(username) { return `tvsetup:${username}`; }

async function handleNuvioTvSetup(request, env, ctx) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders() });
  if (request.method !== "POST") return json({ ok: false, error: "Method not allowed." }, 405, corsHeaders());
  const noStore = { ...corsHeaders(), "Cache-Control": "no-store" };
  let body;
  try { body = await readJsonObject(request); } catch { return json({ ok: false, error: "Invalid JSON body." }, 400, noStore); }
  const device = await resolveNuvioTvDeviceToken(env, String((body && body.targetId) || "").trim());
  if (!device) return json({ ok: false, error: "Target not found or not paired. Pair the TV again." }, 404, noStore);
  const username = device.username;
  if (await consumeRateLimit(env, ctx, "tvsetup", username, 60, 60)) return json({ ok: false, error: "Too many requests." }, 429, noStore);
  if (!env || !env.CONFIGS || !hasTokenEncryptionKey(env)) return json({ ok: false, error: "This server cannot store addon lists safely." }, 503, noStore);
  const key = `tvsetup:${username}`;
  const noLive = { playlists: [], epgs: [] };

  if (body.action === "get") {
    const raw = await env.CONFIGS.get(key);
    if (!raw) return json({ ok: true, addons: [], live: noLive, prefs: {}, updatedAt: 0, username }, 200, noStore);
    try {
      const rec = JSON.parse(raw);
      const data = JSON.parse(await decryptToken(rec.enc, env, tvSetupContext(username)));
      return json({ ok: true, addons: data.addons || [], live: data.live || noLive, prefs: data.prefs || {}, updatedAt: Number(rec.updatedAt) || 0, username }, 200, noStore);
    } catch (e) {
      console.error("tv setup: could not read", e);
      return json({ ok: false, error: "The stored setup could not be read." }, 500, noStore);
    }
  }
  const okUrl = (u) => typeof u === "string" && /^https?:\/\//i.test(u) && u.length <= TV_SETUP_URL_MAX;
  const hasAddons = Array.isArray(body.addons), hasLive = !!body.live && typeof body.live === "object";
  const hasPrefs = !!body.prefs && typeof body.prefs === "object" && !Array.isArray(body.prefs);
  if (body.action !== "set" || (!hasAddons && !hasLive && !hasPrefs) || (hasAddons && body.addons.length > TV_SETUP_ADDONS_MAX)) {
    return json({ ok: false, error: "Send action get, or set with addons (up to 50), live and/or prefs." }, 400, noStore);
  }
  const lists = hasLive ? [body.live.playlists, body.live.epgs] : [[], []];
  if (!Array.isArray(lists[0] || []) || !Array.isArray(lists[1] || []) || (lists[0] || []).length > TV_SETUP_LIVE_MAX || (lists[1] || []).length > TV_SETUP_LIVE_MAX) {
    return json({ ok: false, error: `Live TV takes up to ${TV_SETUP_LIVE_MAX} playlists and ${TV_SETUP_LIVE_MAX} guides.` }, 400, noStore);
  }
  // What is stored now, so a part that is not sent stays.
  let stored = {};
  try { const old = await env.CONFIGS.get(key); if (old) stored = JSON.parse(await decryptToken(JSON.parse(old).enc, env, tvSetupContext(username))) || {}; } catch (e) { console.error("tv setup: could not read the stored setup before updating", e); }
  const addons = hasAddons ? body.addons.filter((a) => a && okUrl(a.url)).map((a) => ({ url: a.url, on: a.on !== false })) : (stored.addons || []);
  const live = hasLive ? {
    playlists: (lists[0] || []).filter((p) => p && okUrl(p.url)).map((p) => ({ name: String(p.name || "").slice(0, 80), url: p.url })),
    epgs: (lists[1] || []).filter(okUrl),
  } : (stored.live || noLive);
  const prefs = hasPrefs ? cleanTvSetupPrefs(body.prefs) : (stored.prefs || {});
  const updatedAt = Date.now();
  await env.CONFIGS.put(key, JSON.stringify({ updatedAt, enc: await encryptToken(JSON.stringify({ addons, live, prefs }), env, tvSetupContext(username)) }));
  return json({ ok: true, updatedAt, addons: addons.length, playlists: live.playlists.length, epgs: live.epgs.length }, 200, noStore);
}
