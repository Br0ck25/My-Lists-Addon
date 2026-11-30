// RatingPosterDB backdrops and logos, through this Worker, like the posters (serveRpdbPoster, 05_catalog-core.js).
//
//   /rpdb/<install config>/backdrop/<imdb id>.jpg   -> RPDB backdrop-default
//   /rpdb/<install config>/logo/<imdb id>.png       -> RPDB logo-default
//
// RPDB serves both only to tier 2 and higher keys, so the tier is read from the key itself (rpdbKeyTier) and a lower
// key is never asked: RPDB would refuse it with a 403, and a refused key is left alone for a while -- which would take
// its posters down with it. Each has its own switch in the install (rpdbBackdrops, rpdbLogos). Copies, the per-minute
// cap, the monthly-limit stop and the back-off are the poster's, shared per key. Whatever cannot be served is a short
// redirect to the ordinary backdrop or logo, never an error tile.
const RPDB_ART = {
  backdrop: { flag: "rpdbBackdrops", dir: "backdrop-default", ext: "jpg", stored: "bd-", meta: "background" },
  logo: { flag: "rpdbLogos", dir: "logo-default", ext: "png", stored: "logo-", meta: "logo" },
};

function rpdbArtRoute(request, env, ctx, path) {
  const m = path.match(/^\/rpdb\/([^/]+)\/(backdrop|logo)\/(tt\d+)\.(jpg|png)$/);
  if (!m || (request.method !== "GET" && request.method !== "HEAD")) return null;
  if (RPDB_ART[m[2]].ext !== m[4]) return new Response(null, { status: 404 });
  return serveRpdbArt(env, ctx, safeDecodeURIComponent(m[1]), m[2], m[3]);
}

function rpdbArtFallbackResponse(art, imdbId) {
  return new Response(null, {
    status: 302,
    headers: {
      "Location": `https://images.metahub.space/${art.meta}/medium/${imdbId}/img`,
      "Cache-Control": "public, max-age=300",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

async function serveRpdbArt(env, ctx, configParam, kind, imdbId) {
  const spec = RPDB_ART[kind];
  if (!spec || !RPDB_IMDB_RE.test(imdbId)) return new Response(null, { status: 404 });
  const art = { stored: spec.stored + imdbId, path: `${spec.dir}/${imdbId}.${spec.ext}` };
  let cfg = null;
  try { cfg = await resolveConfig(configParam, env); } catch {}
  if (!cfg || !cfg.rpdb || !cfg[spec.flag] || !isValidRpdbKey(cfg.rpdbKey) || rpdbKeyTier(cfg.rpdbKey) < RPDB_ART_MIN_TIER) {
    return rpdbArtFallbackResponse(spec, imdbId);
  }
  const key = cfg.rpdbKey;
  const hash = await rpdbKeyHash(key);
  const stored = await rpdbReadStored(env, hash, art.stored);
  if (stored && Date.now() - stored.at < RPDB_REFRESH_MS) return rpdbImageResponse(stored.bytes, stored.contentType);
  if (stored) {
    // Stale: served at once, refreshed behind the response.
    if (ctx && typeof ctx.waitUntil === "function") {
      ctx.waitUntil((async () => {
        if (await rpdbMayFetch(env, ctx, key, hash)) await rpdbFetchUpstream(env, ctx, key, hash, imdbId, art);
      })());
    }
    return rpdbImageResponse(stored.bytes, stored.contentType);
  }
  if (!(await rpdbMayFetch(env, ctx, key, hash))) return rpdbArtFallbackResponse(spec, imdbId);
  const got = await rpdbFetchUpstream(env, ctx, key, hash, imdbId, art);
  return got ? rpdbImageResponse(got.bytes, got.contentType) : rpdbArtFallbackResponse(spec, imdbId);
}

// A title page's background and logo from RatingPosterDB, for whichever of the two switches is on. The poster itself
// is left to the poster code. Untouched without a tier 2+ key, with Pictorium drawing the artwork instead, or for a
// title with no IMDb id.
function applyRpdbArtToMeta(meta, cfg, origin, configParam) {
  if (!meta || typeof meta !== "object" || !cfg || !cfg.rpdb || !origin || !configParam) return meta;
  if (!isValidRpdbKey(cfg.rpdbKey) || rpdbKeyTier(cfg.rpdbKey) < RPDB_ART_MIN_TIER) return meta;
  if (cfg.pictorium && isValidPictoriumTemplate(cfg.pictoriumUrl)) return meta;
  if (!cfg.rpdbBackdrops && !cfg.rpdbLogos) return meta;
  const imdbId = betterPostersImdbId(meta);
  if (!imdbId) return meta;
  const base = `${origin}/rpdb/${encodeURIComponent(configParam)}`;
  const out = { ...meta };
  if (cfg.rpdbBackdrops) out.background = `${base}/backdrop/${imdbId}.jpg`;
  if (cfg.rpdbLogos) out.logo = `${base}/logo/${imdbId}.png`;
  return out;
}
