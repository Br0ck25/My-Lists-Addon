// My Lists TV: taking a show off Airing Next from the launcher (POST /api/nuvio-tv/progress { action: "removeAiring" }).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { makeEnv, makeD1, makeKv, call, accountProof } from "./harness.mjs";

const HDR = { "origin": "https://mylistsaddon.com" };
const progress = (env, json) => call(env, "/api/nuvio-tv/progress", { method: "POST", headers: HDR, json });
const record = async (env, user) => JSON.parse(await env.CONFIGS.get(`creatorsynctracking:${user}`));

async function pairTv(env, name) {
  const proof = await accountProof(env, name);
  const code = await call(env, "/api/nuvio-tv/device/code", { method: "POST" });
  const claim = await call(env, "/api/nuvio-tv/device/claim", { method: "POST", json: { userCode: code.body.userCode, creatorName: name, creatorKey: proof.creatorKey } });
  assert.equal(claim.status, 200, JSON.stringify(claim.body));
  return claim.body.installId;
}

const airing = (id, extra = {}) => ({ id, showId: id, type: "series", showTitle: id, airDate: "2999-01-01", seasonNum: 2, episodeNum: 3, ...extra });

describe("My Lists TV: remove a show from Airing Next", () => {
  it("drops the show from the saved list, marks it removed at the episode watched so far, and leaves the others", async () => {
    const env = makeEnv({ DB: makeD1(), CONFIGS: makeKv() });
    const tv = await pairTv(env, "tvairrm1");
    const seed = await record(env, "tvairrm1").catch(() => null) || {};
    await env.CONFIGS.put("creatorsynctracking:tvairrm1", JSON.stringify({
      ...seed,
      watchHistory: [{ id: "tt0000001:1:4", type: "episode", showId: "tt0000001", seasonNum: 1, episodeNum: 4, watchedAt: 1 }, { id: "tt0000001:2:1", type: "episode", showId: "tt0000001", seasonNum: 2, episodeNum: 1, watchedAt: 2 }],
      airingNext: [airing("tt0000001", { canonicalTmdbId: "555" }), airing("tt0000002")], updatedAt: 1,
    }));
    const res = await progress(env, { targetId: tv, action: "removeAiring", imdbId: "tt0000001" });
    assert.equal(res.status, 200, JSON.stringify(res.body));
    const rec = await record(env, "tvairrm1");
    assert.deepEqual(rec.airingNext.map((e) => e.id), ["tt0000002"], "the other show stays");
    assert.deepEqual(rec.removedAiringNext["tt0000001"], { seasonNum: 2, episodeNum: 1 }, "removed at the furthest episode watched");
    assert.deepEqual(rec.removedAiringNext["tmdb:555"], { seasonNum: 2, episodeNum: 1 }, "its tmdb id is marked too, or the other id brings it back");
    const got = await progress(env, { targetId: tv, action: "get" });
    assert.deepEqual(got.body.airing.map((e) => e.id), ["tt0000002"]);
  });

  it("keeps an older copy of the list from bringing the show back, and a bad id is a 400", async () => {
    const env = makeEnv({ DB: makeD1(), CONFIGS: makeKv() });
    const tv = await pairTv(env, "tvairrm2");
    const seed = await record(env, "tvairrm2").catch(() => null) || {};
    await env.CONFIGS.put("creatorsynctracking:tvairrm2", JSON.stringify({ ...seed, watchHistory: [], airingNext: [airing("tt0000009")], updatedAt: 1 }));
    assert.equal((await progress(env, { targetId: tv, action: "removeAiring", imdbId: "nonsense" })).status, 400);
    assert.equal((await progress(env, { targetId: tv, action: "removeAiring", imdbId: "tt0000009" })).status, 200);
    const got = await progress(env, { targetId: tv, action: "get" });
    assert.deepEqual(got.body.airing, [], "nothing left on Airing Next, and the empty list does not fall back to a stale one");
    assert.equal((await progress(env, { targetId: tv, action: "removeAiring", imdbId: "tt0000009" })).status, 200, "removing twice is fine");
  });
});
