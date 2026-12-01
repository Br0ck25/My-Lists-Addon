// My Lists TV: where a signed-in box stopped part way through a title.
//
// POST /api/nuvio-tv/progress { targetId, type, imdbId, season?, episode?, name, poster?, showTitle?, positionMs, durationMs }
// { targetId, action: "get" } returns the account's Continue Watching (what the website shows) for the TV's Home row.
// Finished plays go to /api/nuvio-tv/history (which also clears the entry made here). This keeps two records of a
// part-watched title: a playback position (watch_positions, so the Nuvio and Stremio sends pick it up) and a
// Continue Watching entry with its percentage, so the website shows it. Under 2% in is just a start, 90% or more is
// finished: both are ignored here.
const TV_PROGRESS_MAX = 50;

async function handleNuvioTvProgress(request, env, ctx) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders() });
  if (request.method !== "POST") return json({ ok: false, error: "Method not allowed." }, 405, corsHeaders());
  let body;
  try { body = await readJsonObject(request); } catch { return json({ ok: false, error: "Invalid JSON body." }, 400, corsHeaders()); }
  // Only the secret the TV was given at pairing opens this, as with /history (a username is public).
  const device = await resolveNuvioTvDeviceToken(env, String((body && body.targetId) || "").trim());
  if (!device) return json({ ok: false, error: "Target not found or not paired. Pair the TV again." }, 404, corsHeaders());
  const username = device.username;
  if (await consumeRateLimit(env, ctx, "tvprogress", username, 120, 60)) return json({ ok: false, error: "Too many requests." }, 429, corsHeaders());

  if (body.action === "get") return tvContinueWatching(env, username);
  if (body.action === "removeAiring") return tvRemoveAiring(env, username, String(body.imdbId || "").trim());

  const imdbId = String(body.imdbId || "").trim();
  const isSeries = String(body.type || "").toLowerCase() === "series";
  const season = Number(body.season), episode = Number(body.episode);
  const positionMs = Math.round(Number(body.positionMs)), durationMs = Math.round(Number(body.durationMs));
  if (!/^tt\d+$/.test(imdbId) || !(durationMs > 0) || !(positionMs >= 0) || (isSeries && !(season >= 0 && episode >= 1))) {
    return json({ ok: false, error: "Missing or invalid title or position." }, 400, corsHeaders());
  }
  const ratio = positionMs / durationMs;
  if (ratio < 0.02 || ratio >= 0.9) return json({ ok: true, ignored: true }, 200, corsHeaders());

  const acct = env.DB ? await env.DB.prepare("SELECT id FROM accounts WHERE username = ? COLLATE NOCASE LIMIT 1").bind(username).first().catch(() => null) : null;
  if (acct) await recordWatchPosition(env, acct.id, "mylists-tv", { imdbId, kind: isSeries ? "series" : "movie", season: isSeries ? season : null, episode: isSeries ? episode : null, positionMs, durationMs, title: String(body.name || "") });

  // An account on the activity database keeps this part of its record in account_settings (41_), the others in KV and D1.
  const direct = await directPlayLoad(env, username);
  if (!direct) await ensureTrackingMigrated(env, username);
  const syncKey = `creatorsynctracking:${username}`;
  let blob = direct ? direct.blob : null;
  if (!blob && env.DB) { try { blob = await readCreatorTrackingD1(env, username); } catch {} }
  if (!blob) { try { const raw = await env.CONFIGS.get(syncKey); if (raw) blob = JSON.parse(raw); } catch {} }
  if (!blob || typeof blob !== "object") blob = { watchHistory: [], continueWatching: [], fullyWatchedShowIds: [], dismissedContinueWatching: {}, watchlist: [] };
  const name = String(body.name || "").slice(0, 200), poster = String(body.poster || "").slice(0, 500);
  const entry = { watchedAt: Date.now(), positionMs, durationMs, progress: Math.round(ratio * 100), poster };
  if (isSeries) Object.assign(entry, { id: `${imdbId}:${season}:${episode}`, type: "episode", name: name || `Episode ${episode}`, showId: imdbId, showTitle: String(body.showTitle || "").slice(0, 200), showPoster: poster, seasonNum: season, episodeNum: episode });
  else Object.assign(entry, { id: imdbId, type: "movie", name: name || imdbId });
  const rest = (Array.isArray(blob.continueWatching) ? blob.continueWatching : []).filter((it) => it && (isSeries ? it.showId !== imdbId : String(it.id || "") !== imdbId));
  blob.continueWatching = [entry, ...rest].slice(0, TV_PROGRESS_MAX);
  blob.updatedAt = Date.now();
  if (direct) {
    const settings = await readTrackingSettings(env, direct.accountId);
    await writeTrackingSettings(env, direct.accountId, settings.all, trackingRecordRest(blob));
  } else {
    await env.CONFIGS.put(syncKey, JSON.stringify(blob));
    if (env.DB) { try { await saveCreatorTrackingD1(env, username, blob, false); } catch {} }
  }
  return json({ ok: true, progress: entry.progress }, 200, corsHeaders());
}

// The account's Continue Watching (the website's own order): part-watched titles (with positionMs/durationMs) and next-up episodes (none), and its Airing Next.
async function tvContinueWatching(env, username) {
  const direct = await directPlayLoad(env, username);
  let blob = direct ? direct.blob : null;
  if (!blob && env.DB) { try { blob = await readCreatorTrackingD1(env, username); } catch {} }
  let kvBlob = null;
  try { const raw = await env.CONFIGS.get(`creatorsynctracking:${username}`); if (raw) kvBlob = JSON.parse(raw); } catch {}
  if (!blob) blob = kvBlob;
  // The database copy keeps only the fields the website needs; the positions this route stored live in the KV copy.
  const cwKey = (it) => `${it.showId || it.id}:${it.seasonNum || 0}:${it.episodeNum || 0}`;
  const kvPos = new Map((kvBlob && Array.isArray(kvBlob.continueWatching) ? kvBlob.continueWatching : []).filter((it) => it && it.positionMs).map((it) => [cwKey(it), it]));
  const withPos = (it) => { const k = kvPos.get(cwKey(it)); return it.positionMs || !k ? it : { ...it, positionMs: k.positionMs, durationMs: k.durationMs }; };
  const items = (blob && Array.isArray(blob.continueWatching) ? blob.continueWatching : []).filter((it) => it).map(withPos).filter((it) => it && (it.showId || it.id)).slice(0, 30).map((it) => ({
    id: String(it.showId || it.id), type: it.type === "movie" ? "movie" : "series", name: String(it.showTitle || it.name || ""), episodeName: it.type === "movie" ? "" : String(it.name || ""),
    poster: String(it.showPoster || it.poster || ""), thumbnail: String(it.thumbnail || ""), season: Number(it.seasonNum) || 0, episode: Number(it.episodeNum) || 0,
    positionMs: Number(it.positionMs) || 0, durationMs: Number(it.durationMs) || 0, watchedAt: Number(it.watchedAt) || 0,
  }));
  // Airing Next: the next episode of shows the account follows, soonest first.
  const airingSrc = [blob, kvBlob].find((b) => b && Array.isArray(b.airingNext) && b.airingNext.length);
  // A show taken off Airing Next (here or on the website) stays off until a newer episode is watched, even if an older copy of the list still holds it.
  const removalRecord = { removedAiringNext: (blob && blob.removedAiringNext) || (kvBlob && kvBlob.removedAiringNext) || {}, watchHistory: (blob && blob.watchHistory) || (kvBlob && kvBlob.watchHistory) || [] };
  const airing = (airingSrc ? airingSrc.airingNext : []).filter((it) => it && (it.showId || it.id) && it.airDate && !airingNextRemovalStands(removalRecord, String(it.showId || it.id))).map((it) => ({
    id: String(it.showId || it.id), name: String(it.showTitle || it.name || ""), poster: String(it.showPoster || it.poster || ""), still: String(it.poster || ""),
    season: Number(it.seasonNum) || 0, episode: Number(it.episodeNum) || 0, airDate: String(it.airDate).slice(0, 10),
    premiere: Boolean(it.isSeasonPremiere), finale: Boolean(it.isSeasonFinale),
  })).sort((a, b) => a.airDate.localeCompare(b.airDate)).slice(0, 30);
  return json({ ok: true, items, airing, username }, 200, { ...corsHeaders(), "Cache-Control": "no-store" });
}

// Takes a show off the account's Airing Next, as the "x" on the website does: the show is marked removed at the episode watched so far (watching a
// newer one brings it back) and dropped from the saved list, so the website and every TV stop showing it.
async function tvRemoveAiring(env, username, showId) {
  if (!/^tt\d+$/.test(showId)) return json({ ok: false, error: "Missing or invalid show." }, 400, corsHeaders());
  const direct = await directPlayLoad(env, username);
  if (!direct) await ensureTrackingMigrated(env, username);
  const syncKey = `creatorsynctracking:${username}`;
  let blob = direct ? direct.blob : null;
  if (!blob && env.DB) { try { blob = await readCreatorTrackingD1(env, username); } catch {} }
  let kv = null;
  try { const raw = await env.CONFIGS.get(syncKey); if (raw) kv = JSON.parse(raw); } catch {}
  if (!blob) blob = kv;
  if (!blob || typeof blob !== "object") return json({ ok: true }, 200, corsHeaders());   // nothing recorded, so nothing to take off
  const list = Array.isArray(blob.airingNext) ? blob.airingNext : [];
  const entry = list.find((it) => it && String(it.showId || it.id) === showId);
  // A show can be listed under its IMDb id and a tmdb: one; mark both, or the other brings it back.
  const ids = [showId];
  if (entry && entry.canonicalTmdbId) ids.push(`tmdb:${entry.canonicalTmdbId}`);
  const at = latestWatchedEpisodeInHistory(Array.isArray(blob.watchHistory) ? blob.watchHistory : [], showId) || { seasonNum: 0, episodeNum: 0 };
  const marks = blob.removedAiringNext && typeof blob.removedAiringNext === "object" ? { ...blob.removedAiringNext } : {};
  for (const id of ids) marks[id] = { seasonNum: at.seasonNum, episodeNum: at.episodeNum };
  const keep = (l) => (Array.isArray(l) ? l : []).filter((it) => it && !ids.includes(String(it.showId || it.id)));
  blob.removedAiringNext = marks;
  blob.airingNext = keep(blob.airingNext);
  blob.updatedAt = Date.now();
  if (direct) {
    const settings = await readTrackingSettings(env, direct.accountId);
    await writeTrackingSettings(env, direct.accountId, settings.all, trackingRecordRest(blob));
    // The older copy in KV is what an account falls back to when this one has no list: take the show off it too.
    if (kv) { kv.removedAiringNext = marks; kv.airingNext = keep(kv.airingNext); await env.CONFIGS.put(syncKey, JSON.stringify(kv)); }
  } else {
    await env.CONFIGS.put(syncKey, JSON.stringify(blob));
    if (env.DB) { try { await saveCreatorTrackingD1(env, username, blob, true); } catch {} }
  }
  return json({ ok: true }, 200, corsHeaders());
}
