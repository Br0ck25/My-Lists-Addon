// My Lists TV: the Sports and Live TV settings kept on the account (POST /api/nuvio-tv/setup, part "prefs").
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { makeEnv, makeD1, makeKv, call, accountProof } from "./harness.mjs";

const TEST_KEY = "k1:" + Buffer.from(Uint8Array.from({ length: 32 }, (_, i) => 120 + i)).toString("base64");
const mk = () => makeEnv({ DB: makeD1(), CONFIGS: makeKv(), TOKEN_ENCRYPTION_KEY: TEST_KEY });
const HDR = { "origin": "https://mylistsaddon.com" };
const setup = (env, json) => call(env, "/api/nuvio-tv/setup", { method: "POST", headers: HDR, json });

const proofs = new Map();
async function pairTv(env, name) {
  if (!proofs.has(name)) proofs.set(name, await accountProof(env, name));
  const proof = proofs.get(name);
  const code = await call(env, "/api/nuvio-tv/device/code", { method: "POST" });
  const claim = await call(env, "/api/nuvio-tv/device/claim", { method: "POST", json: { userCode: code.body.userCode, creatorName: name, creatorKey: proof.creatorKey } });
  assert.equal(claim.status, 200, JSON.stringify(claim.body));
  return claim.body.installId;
}

describe("My Lists TV: Sports and Live TV settings on the account", () => {
  it("gives the settings of one device to another device of the same account", async () => {
    const env = mk();
    const a = await pairTv(env, "tvprefs1"), b = await pairTv(env, "tvprefs1");
    const prefs = { sportsTeams: "basketball/mens-college-basketball\t96\tKentucky", hideScores: true, sportsRemindMin: 15, liveHiddenGroups: "Broadcast\nNews" };
    assert.equal((await setup(env, { targetId: a, action: "set", prefs })).status, 200);
    assert.deepEqual((await setup(env, { targetId: b, action: "get" })).body.prefs, prefs);
  });

  it("keeps the settings when only addons are sent, and keeps only the known names and kinds of value", async () => {
    const env = mk();
    const tv = await pairTv(env, "tvprefs2");
    await setup(env, { targetId: tv, action: "set", prefs: { sportsAlerts: false, sportsDelay: "5", hideScores: 1, notAKey: "x", sportsRegion: "US" } });
    await setup(env, { targetId: tv, action: "set", addons: [] });
    const got = await setup(env, { targetId: tv, action: "get" });
    assert.deepEqual(got.body.prefs, { sportsAlerts: false, sportsRegion: "US" });
  });
});

describe("My Lists TV: the look and choices on the account", () => {
  it("gives Home's row order, colour and playback choices of one device to another", async () => {
    const env = mk();
    const a = await pairTv(env, "tvlook1"), b = await pairTv(env, "tvlook1");
    const prefs = { homeOrder: "Continue Watching\nStreaming Services\nTrending", homeHidden: "Airing Next", accent: 3, cardSize: 2, horizontalPosters: true, autoNext: false, subLang: "es", playerSubSize: 120, recPost: 15, sportsHideWatched: false, sportsCardDelay: 4 };
    assert.equal((await setup(env, { targetId: a, action: "set", prefs })).status, 200);
    assert.deepEqual((await setup(env, { targetId: b, action: "get" })).body.prefs, prefs);
  });

  it("keeps a look setting that a later set does not mention, but not a sports setting it leaves out", async () => {
    const env = mk();
    const a = await pairTv(env, "tvlook2"), b = await pairTv(env, "tvlook2");
    await setup(env, { targetId: a, action: "set", prefs: { homeOrder: "A\nB", accent: 2, sportsRegion: "US" } });
    await setup(env, { targetId: b, action: "set", prefs: { cardSize: 0 } });   // a box that has set only this one
    assert.deepEqual((await setup(env, { targetId: a, action: "get" })).body.prefs, { homeOrder: "A\nB", accent: 2, cardSize: 0 });
  });

  it("takes only the names it knows and only the right kind of value, so nothing about one box or a secret is stored", async () => {
    const env = mk();
    const tv = await pairTv(env, "tvlook3");
    await setup(env, { targetId: tv, action: "set", prefs: { accent: "3", autoPick: 1, homeOrder: 5, accountLink: "https://x/i/secret/", backupCode: "abc", maxRes: 1080, navStyle: 1, buttonMap: "x", cardSize: 1 } });
    assert.deepEqual((await setup(env, { targetId: tv, action: "get" })).body.prefs, { cardSize: 1 });
  });
});
