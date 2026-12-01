// My Lists TV: Live TV playlists and guides kept on the account next to the stream addons (POST /api/nuvio-tv/setup).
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

describe("My Lists TV: Live TV playlists on the account", () => {
  it("stores playlists and guides, and gives them to another device of the same account", async () => {
    const env = mk();
    const a = await pairTv(env, "tvlive1"), b = await pairTv(env, "tvlive1");
    const live = { playlists: [{ name: "Home", url: "https://iptv.example.com/playlist?key=abc" }], epgs: ["https://iptv.example.com/epg?key=abc"] };
    const put = await setup(env, { targetId: a, action: "set", live });
    assert.equal(put.status, 200, JSON.stringify(put.body));
    assert.equal(put.body.playlists, 1);
    const got = await setup(env, { targetId: b, action: "get" });
    assert.deepEqual(got.body.live, live);
    const stored = await env.CONFIGS.get("tvsetup:tvlive1");
    assert.ok(!stored.includes("key=abc"), "the links (they hold keys) are stored encrypted");
  });

  it("keeps the other part when only one is sent, so an older launcher does not wipe the playlists", async () => {
    const env = mk();
    const tv = await pairTv(env, "tvlive2");
    const live = { playlists: [{ name: "P", url: "https://x.example/p.m3u" }], epgs: [] };
    await setup(env, { targetId: tv, action: "set", addons: [{ url: "https://addon.example/manifest.json", on: true }], live });
    await setup(env, { targetId: tv, action: "set", addons: [] });   // addons only, as 0.2.27 and earlier send
    let got = await setup(env, { targetId: tv, action: "get" });
    assert.deepEqual(got.body.live, live);
    await setup(env, { targetId: tv, action: "set", live: { playlists: [], epgs: ["https://x.example/e.xml"] } });   // live only
    got = await setup(env, { targetId: tv, action: "get" });
    assert.deepEqual(got.body.live, { playlists: [], epgs: ["https://x.example/e.xml"] });
    assert.deepEqual(got.body.addons, []);
  });

  it("drops bad links, caps the lists, and refuses an empty set", async () => {
    const env = mk();
    const tv = await pairTv(env, "tvlive3");
    await setup(env, { targetId: tv, action: "set", live: { playlists: [{ name: "bad", url: "javascript:alert(1)" }, { name: "ok", url: "http://a.example/p.m3u" }], epgs: ["nope", "https://a.example/e.xml"] } });
    const got = await setup(env, { targetId: tv, action: "get" });
    assert.deepEqual(got.body.live, { playlists: [{ name: "ok", url: "http://a.example/p.m3u" }], epgs: ["https://a.example/e.xml"] });
    assert.equal((await setup(env, { targetId: tv, action: "set" })).status, 400);
    const many = Array.from({ length: 21 }, (_, i) => ({ name: "n" + i, url: `https://a.example/${i}.m3u` }));
    assert.equal((await setup(env, { targetId: tv, action: "set", live: { playlists: many, epgs: [] } })).status, 400);
  });
});
