// My Lists TV: network shares kept on the account, and a recording left by a box that cannot reach the share for the TV that can
// (POST /api/nuvio-tv/shares and /api/nuvio-tv/rec-jobs).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { makeEnv, makeD1, makeKv, call, accountProof } from "./harness.mjs";

const TEST_KEY = "k1:" + Buffer.from(Uint8Array.from({ length: 32 }, (_, i) => 90 + i)).toString("base64");
const mk = (extra = {}) => makeEnv({ DB: makeD1(), CONFIGS: makeKv(), TOKEN_ENCRYPTION_KEY: TEST_KEY, ...extra });
const HDR = { "origin": "https://mylistsaddon.com" };
const shares = (env, json) => call(env, "/api/nuvio-tv/shares", { method: "POST", headers: HDR, json });
const jobs = (env, json) => call(env, "/api/nuvio-tv/rec-jobs", { method: "POST", headers: HDR, json });

const proofs = new Map();
async function pairTv(env, name) {
  if (!proofs.has(name)) proofs.set(name, await accountProof(env, name));
  const proof = proofs.get(name);
  const code = await call(env, "/api/nuvio-tv/device/code", { method: "POST" });
  const claim = await call(env, "/api/nuvio-tv/device/claim", { method: "POST", json: { userCode: code.body.userCode, creatorName: name, creatorKey: proof.creatorKey } });
  assert.equal(claim.status, 200, JSON.stringify(claim.body));
  return claim.body.installId;
}

const NAS = { name: "Movies on nas", host: "nas.local", port: 445, share: "Recordings", user: "me", password: "p@ss word", domain: "", startPath: "tv" };
const KEY = "nas.local:445/recordings/tv";   // the folder the share opens at is part of its key
const hour = 3600 * 1000;
const job = (over = {}) => ({
  id: "r1", title: "Clemson at Kentucky", sub: "ESPN2", poster: "https://img.example.test/p.png", source: "https://iptv.example.test/live/user/SECRETKEY/60.ts", ua: "UA", headers: { Referer: "https://x.example.test" },
  shareKey: KEY, startMs: Date.now() + hour, stopMs: Date.now() + 4 * hour, progStartMs: Date.now() + hour, progStopMs: Date.now() + 4 * hour, deviceId: "phone-1", deviceName: "Pixel", ...over,
});

describe("My Lists TV: shares on the account", () => {
  it("gives a share, password included, from one box of the account to another", async () => {
    const env = mk();
    const a = await pairTv(env, "shareacct1"), b = await pairTv(env, "shareacct1");
    const set = await shares(env, { targetId: a, action: "set", shares: [NAS] });
    assert.equal(set.status, 200, JSON.stringify(set.body));
    const got = (await shares(env, { targetId: b, action: "get" })).body.shares;
    assert.equal(got.length, 1);
    assert.deepEqual({ ...got[0] }, { key: KEY, ...NAS });
  });

  it("keeps the password encrypted in storage and out of another account's reach", async () => {
    const env = mk();
    const a = await pairTv(env, "shareacct2"), other = await pairTv(env, "shareacct3");
    await shares(env, { targetId: a, action: "set", shares: [NAS] });
    const stored = JSON.stringify([...env.CONFIGS._store.values()]);
    assert.ok(stored.includes("enc"), "something was stored");
    assert.ok(!stored.includes("p@ss word"), "the password is not stored in plain text");
    assert.deepEqual((await shares(env, { targetId: other, action: "get" })).body.shares, []);
    assert.equal((await shares(env, { targetId: "not-a-token", action: "get" })).status, 404);
  });

  it("tells one share from another by host, port and name (not case), drops bad ones, and replaces on set", async () => {
    const env = mk();
    const a = await pairTv(env, "shareacct4");
    const bad = [{ ...NAS, host: "bad host!" }, { ...NAS, share: "a/b" }, { ...NAS, share: "" }, null];
    await shares(env, { targetId: a, action: "set", shares: [NAS, { ...NAS, host: "NAS.local", share: "RECORDINGS", password: "again" }, ...bad] });
    assert.equal((await shares(env, { targetId: a, action: "get" })).body.shares.length, 1);
    await shares(env, { targetId: a, action: "set", shares: [] });
    assert.deepEqual((await shares(env, { targetId: a, action: "get" })).body.shares, []);
  });

  it("refuses to store without the encryption key", async () => {
    const env = mk({ TOKEN_ENCRYPTION_KEY: "" });
    const a = await pairTv(env, "shareacct5");
    assert.equal((await shares(env, { targetId: a, action: "set", shares: [NAS] })).status, 503);
  });
});

describe("My Lists TV: a recording left for the TV", () => {
  it("goes from the phone to the TV that has the share, and the phone sees how it goes", async () => {
    const env = mk();
    const phone = await pairTv(env, "jobacct1"), tv = await pairTv(env, "jobacct1");
    assert.equal((await jobs(env, { targetId: phone, action: "add", job: job() })).status, 200);
    // The phone's own box never takes its own job, and a box without that share gets nothing.
    assert.deepEqual((await jobs(env, { targetId: phone, action: "claim", deviceId: "phone-1", shareKeys: [KEY] })).body.jobs, []);
    assert.deepEqual((await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-1", shareKeys: ["other:445/x"] })).body.jobs, []);
    const taken = (await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-1", deviceName: "Living Room", shareKeys: [KEY] })).body.jobs;
    assert.equal(taken.length, 1);
    assert.equal(taken[0].source, "https://iptv.example.test/live/user/SECRETKEY/60.ts");
    assert.equal(taken[0].headers.Referer, "https://x.example.test");
    // The state is shown without the link.
    const listed = (await jobs(env, { targetId: phone, action: "list" })).body.jobs;
    assert.equal(listed[0].state, "CLAIMED");
    assert.equal(listed[0].byName, "Living Room");
    assert.ok(!JSON.stringify(listed).includes("SECRETKEY"));
    // Until it says it has set it up, the TV gets the job again (a lost answer must not lose it); after that, not.
    assert.equal((await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-1", shareKeys: [KEY] })).body.jobs.length, 1);
    assert.equal((await jobs(env, { targetId: tv, action: "report", id: "r1", deviceId: "tv-1", state: "SCHEDULED" })).status, 200);
    assert.deepEqual((await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-1", shareKeys: [KEY] })).body.jobs, []);
    await jobs(env, { targetId: tv, action: "report", id: "r1", deviceId: "tv-1", state: "RECORDING", bytes: 5 });
    assert.equal((await jobs(env, { targetId: phone, action: "list" })).body.jobs[0].state, "RECORDING");
  });

  it("lists the TVs that can reach a share, and a job for one TV is taken only by that TV", async () => {
    const env = mk();
    const phone = await pairTv(env, "jobacct5"), tv1 = await pairTv(env, "jobacct5"), tv2 = await pairTv(env, "jobacct5");
    assert.deepEqual((await jobs(env, { targetId: phone, action: "recorders" })).body.recorders, []);
    await jobs(env, { targetId: tv1, action: "claim", deviceId: "tv-1", deviceName: "Living Room", shareKeys: [KEY] });
    await jobs(env, { targetId: tv2, action: "claim", deviceId: "tv-2", deviceName: "Bedroom", shareKeys: [KEY, "other:445/x"] });
    const list = (await jobs(env, { targetId: phone, action: "recorders" })).body.recorders;
    assert.deepEqual(list.map((r) => [r.id, r.name]).sort(), [["tv-1", "Living Room"], ["tv-2", "Bedroom"]]);
    assert.deepEqual(list.find((r) => r.id === "tv-2").keys, [KEY, "other:445/x"]);
    await jobs(env, { targetId: phone, action: "add", job: job({ forDevice: "tv-2" }) });
    assert.deepEqual((await jobs(env, { targetId: tv1, action: "claim", deviceId: "tv-1", shareKeys: [KEY] })).body.jobs, []);
    assert.equal((await jobs(env, { targetId: tv2, action: "claim", deviceId: "tv-2", shareKeys: [KEY] })).body.jobs.length, 1);
  });

  it("shows what one box has scheduled or is recording to the other boxes of the account", async () => {
    const env = mk();
    const phone = await pairTv(env, "jobacct6"), tv = await pairTv(env, "jobacct6"), other = await pairTv(env, "jobacct7");
    const item = (over = {}) => ({ id: "r1", title: "Clemson at Kentucky", sub: "ESPN2", poster: "https://img.example.test/p.png", state: "SCHEDULED", startMs: Date.now() + hour, stopMs: Date.now() + 3 * hour, where: "Movies on nas", ...over });
    assert.deepEqual((await jobs(env, { targetId: phone, action: "status-get" })).body.devices, []);
    assert.equal((await jobs(env, { targetId: tv, action: "status-put", deviceId: "tv-1", deviceName: "Living Room", items: [item(), item({ id: "bad", state: "NOPE" }), { nope: 1 }] })).status, 200);
    const got = (await jobs(env, { targetId: phone, action: "status-get" })).body.devices;
    assert.equal(got.length, 1); assert.equal(got[0].name, "Living Room"); assert.equal(got[0].items.length, 1); assert.equal(got[0].items[0].state, "SCHEDULED");
    await jobs(env, { targetId: tv, action: "status-put", deviceId: "tv-1", deviceName: "Living Room", items: [item({ state: "RECORDING" })] });
    assert.equal((await jobs(env, { targetId: phone, action: "status-get" })).body.devices[0].items[0].state, "RECORDING");
    assert.deepEqual((await jobs(env, { targetId: other, action: "status-get" })).body.devices, []);   // another account sees nothing
    await jobs(env, { targetId: tv, action: "status-put", deviceId: "tv-1", deviceName: "Living Room", items: [] });
    assert.deepEqual((await jobs(env, { targetId: phone, action: "status-get" })).body.devices, []);
    assert.equal((await jobs(env, { targetId: tv, action: "status-put", deviceName: "x", items: [] })).status, 400);
  });

  it("tells a waiting TV at once that something was left for it, and answers a TV that is up to date after a wait", async () => {
    const env = mk();
    const phone = await pairTv(env, "waitacct1"), tv = await pairTv(env, "waitacct1");
    const first = (await jobs(env, { targetId: tv, action: "wait" })).body;   // no marker yet: answers at once with where things stand
    assert.equal(first.ok, true); assert.equal(first.changed, false);
    await jobs(env, { targetId: phone, action: "add", job: job() });
    const t0 = Date.now();
    const next = (await jobs(env, { targetId: tv, action: "wait", since: first.ping })).body;
    assert.equal(next.changed, true); assert.notEqual(next.ping, first.ping); assert.ok(Date.now() - t0 < 2000);
    await jobs(env, { targetId: phone, action: "cancel", id: "r1" });
    assert.equal((await jobs(env, { targetId: tv, action: "wait", since: next.ping })).body.changed, true);   // a cancel is news too
  });

  it("tells a TV to stop a recording it made on its own, once, and only that TV", async () => {
    const env = mk();
    const phone = await pairTv(env, "stopacct1"), tv = await pairTv(env, "stopacct1");
    assert.equal((await jobs(env, { targetId: phone, action: "stop-local", deviceId: "tv-1" })).status, 400);
    assert.equal((await jobs(env, { targetId: phone, action: "stop-local", deviceId: "tv-1", recId: "rec-9" })).status, 200);
    assert.deepEqual((await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-2", shareKeys: [] })).body.stopLocal, []);
    assert.deepEqual((await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-1", shareKeys: [] })).body.stopLocal, ["rec-9"]);
    assert.deepEqual((await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-1", shareKeys: [] })).body.stopLocal, []);   // told once
  });

  it("is taken by only one box, and only that box can report on it", async () => {
    const env = mk();
    const phone = await pairTv(env, "jobacct2"), tv1 = await pairTv(env, "jobacct2"), tv2 = await pairTv(env, "jobacct2");
    await jobs(env, { targetId: phone, action: "add", job: job() });
    assert.equal((await jobs(env, { targetId: tv1, action: "claim", deviceId: "tv-1", shareKeys: [KEY] })).body.jobs.length, 1);
    assert.deepEqual((await jobs(env, { targetId: tv2, action: "claim", deviceId: "tv-2", shareKeys: [KEY] })).body.jobs, []);
    assert.equal((await jobs(env, { targetId: tv2, action: "report", id: "r1", deviceId: "tv-2", state: "DONE" })).status, 400);
    assert.equal((await jobs(env, { targetId: tv1, action: "report", id: "r1", deviceId: "tv-1", state: "BOGUS" })).status, 400);
  });

  it("can be cancelled by the phone: at once while waiting, by the TV once taken", async () => {
    const env = mk();
    const phone = await pairTv(env, "jobacct3"), tv = await pairTv(env, "jobacct3");
    await jobs(env, { targetId: phone, action: "add", job: job({ id: "w1" }) });
    assert.equal((await jobs(env, { targetId: phone, action: "cancel", id: "w1" })).body.state, "CANCELLED");
    assert.deepEqual((await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-1", shareKeys: [KEY] })).body.jobs, []);

    await jobs(env, { targetId: phone, action: "add", job: job({ id: "t1" }) });
    await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-1", shareKeys: [KEY] });
    await jobs(env, { targetId: tv, action: "report", id: "t1", deviceId: "tv-1", state: "SCHEDULED" });
    assert.equal((await jobs(env, { targetId: phone, action: "cancel", id: "t1" })).body.state, "SCHEDULED");
    assert.deepEqual((await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-1", shareKeys: [KEY] })).body.cancel, ["t1"]);
    await jobs(env, { targetId: tv, action: "report", id: "t1", deviceId: "tv-1", state: "CANCELLED" });
    assert.deepEqual((await jobs(env, { targetId: tv, action: "claim", deviceId: "tv-1", shareKeys: [KEY] })).body.cancel, []);
  });

  it("refuses a recording with no link, no share or times that are already over, and keeps the link encrypted", async () => {
    const env = mk();
    const phone = await pairTv(env, "jobacct4");
    for (const bad of [{ source: "file:///x" }, { shareKey: "" }, { stopMs: Date.now() - 1000 }, { startMs: Date.now() + 5 * hour }, { deviceId: "" }]) {
      assert.equal((await jobs(env, { targetId: phone, action: "add", job: job(bad) })).status, 400, JSON.stringify(bad));
    }
    await jobs(env, { targetId: phone, action: "add", job: job() });
    assert.ok(![...env.CONFIGS._store.values()].some((v) => String(v).includes("SECRETKEY")), "the stream link is not stored in plain text");
    // Adding the same id twice does not make two.
    await jobs(env, { targetId: phone, action: "add", job: job() });
    assert.equal((await jobs(env, { targetId: phone, action: "list" })).body.jobs.length, 1);
  });

  it("is only for a paired box", async () => {
    const env = mk();
    assert.equal((await jobs(env, { targetId: "nope", action: "list" })).status, 404);
  });
});

describe("My Lists TV: shares that differ only by folder", () => {
  it("keeps two shares on the same NAS and share name that open at different folders", async () => {
    const env = mk();
    const tv = await pairTv(env, "tvfolders1");
    const base = { host: "192.168.68.30", share: "server", user: "u", password: "p" };
    const list = [{ ...base, name: "Movies", startPath: "media/Movies" }, { ...base, name: "TV Shows", startPath: "media/TV Shows" }, { ...base, name: "Top" }];
    assert.equal((await shares(env, { targetId: tv, action: "set", shares: list })).status, 200);
    const got = (await shares(env, { targetId: tv, action: "get" })).body.shares;
    assert.deepEqual(got.map((s) => s.name).sort(), ["Movies", "TV Shows", "Top"]);
    assert.deepEqual(got.map((s) => s.key).sort(), ["192.168.68.30:445/server", "192.168.68.30:445/server/media/movies", "192.168.68.30:445/server/media/tv shows"]);
  });

  it("still treats the same folder written two ways as one share", async () => {
    const env = mk();
    const tv = await pairTv(env, "tvfolders2");
    const base = { host: "NAS", share: "Server" };
    await shares(env, { targetId: tv, action: "set", shares: [{ ...base, startPath: "/Media/Movies/" }, { ...base, startPath: "media\\movies" }] });
    assert.equal((await shares(env, { targetId: tv, action: "get" })).body.shares.length, 1);
  });
});
