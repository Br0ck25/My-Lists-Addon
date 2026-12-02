// Removing a catalog row, then a sync pull landing before the removal reached
// the server (src/client/22_client-creator-profile.js, loadCreatorSync).
//
// The pull rebuilt the rows from the server's copy and kept only local rows
// the server did not have. A row the person had just removed is the opposite
// case -- the server still has it -- so it came straight back. Reported on a
// recording: clicking Remove down a list of catalogs, some stayed removed and
// others turned red again, because the next pull (the 409 recovery after two
// pushes overlapped, or the one-minute poll) landed between the click and the
// save.
//
// The pull is now a three-way merge: the rows this browser last saw on the
// server, the rows on screen, and the rows the server sends now.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadClient, requestsTo } from "./client-harness.mjs";

const LOAD = "/api/creator/sync/load";
const SAVE = "/api/creator/sync/save";
const row = (name) => ({ name, url: "https://mdblist.com/lists/me/" + name.toLowerCase(), type: "movie", enabled: true });
const A = row("A"), B = row("B"), C = row("C"), D = row("D");
const E = row("E");
const settle = async (n = 20) => { for (let i = 0; i < n; i++) await new Promise((r) => setImmediate(r)); };

// A signed-in browser whose catalog rows are whatever `screen.rows` says.
function setup({ server }) {
  const screen = { rows: [] };
  const restored = [];
  const saves = [];
  let current = { config: server.config, updatedAt: server.updatedAt };
  const c = loadClient({
    signedIn: "alice",
    routes: {
      [LOAD]: () => ({ json: { ok: true, data: { config: current.config, updatedAt: current.updatedAt } } }),
      [SAVE]: (req) => { saves.push(req.body); return { json: { ok: true, updatedAt: current.updatedAt + 100 } }; },
      "/api/creator/sync/save-tracking": () => ({ json: { ok: true } }),
    },
  });
  c.set("activeCreator", { creatorName: "alice" });
  c.set("collectEntries", () => screen.rows.map((r) => ({ ...r })));
  c.set("restoreRows", (rows) => { restored.push(rows.map((r) => r.name)); screen.rows = rows.map((r) => ({ ...r })); });
  return { c, screen, restored, saves, serverNow: (cfg, at) => { current = { config: cfg, updatedAt: at }; } };
}

// The sequence from the recording: Remove, save lands; Remove again, and a pull
// that shows only the first save arrives before the second one is saved.
async function firstRemovalSaved(t, from, removeName) {
  await t.c.call("loadCreatorSync");
  await settle();
  t.screen.rows = t.screen.rows.filter((r) => r.name !== removeName);
  await t.c.call("pushCreatorSync");
  await settle();
}

describe("sync pull: a row removed here is not brought back", () => {
  it("keeps a removal the server has not heard about yet", async () => {
    const t = setup({ server: { config: [A, B, C, E], updatedAt: 100 } });
    await firstRemovalSaved(t, null, "E");
    t.screen.rows = t.screen.rows.filter((r) => r.name !== "B");   // second click, not saved yet
    t.serverNow([A, B, C], 300);                                      // the pull shows only the first save
    t.restored.length = 0;
    await t.c.call("loadCreatorSync", { background: true });
    await settle();

    assert.deepEqual(t.restored.at(-1), ["A", "C"], "B must stay removed: " + JSON.stringify(t.restored));
  });

  it("still takes a row another device added", async () => {
    const t = setup({ server: { config: [A, B, C], updatedAt: 100 } });
    await t.c.call("loadCreatorSync");
    await settle();

    t.screen.rows = t.screen.rows.filter((r) => r.name !== "B");
    t.serverNow([A, B, C, D], 200);
    t.restored.length = 0;
    await t.c.call("loadCreatorSync", { background: true });
    await settle();

    assert.deepEqual(t.restored.at(-1), ["A", "C", "D"], "the other device's D arrives, the removed B does not");
  });

  it("removes one of two identical rows and keeps the other", async () => {
    const t = setup({ server: { config: [A, A, C, E], updatedAt: 100 } });
    await firstRemovalSaved(t, null, "E");
    t.screen.rows = [t.screen.rows[0], t.screen.rows[2]];   // one of the two A rows
    t.serverNow([A, A, C], 300);
    t.restored.length = 0;
    await t.c.call("loadCreatorSync", { background: true });
    await settle();

    assert.deepEqual(t.restored.at(-1), ["A", "C"], "duplicates are counted, not collapsed");
  });

  it("does not hide a row the person never touched", async () => {
    const t = setup({ server: { config: [A, B], updatedAt: 100 } });
    await t.c.call("loadCreatorSync");
    await settle();

    t.serverNow([A, B, C], 300);   // nothing removed here; the server just has more
    t.restored.length = 0;
    await t.c.call("loadCreatorSync", { background: true });
    await settle();

    assert.deepEqual(t.restored.at(-1), ["A", "B", "C"]);
    assert.deepEqual(t.screen.rows.map((r) => r.name), ["A", "B", "C"]);
  });

  it("asks for a save after a pull that would have undone the removal", async () => {
    const t = setup({ server: { config: [A, B, C, E], updatedAt: 100 } });
    await firstRemovalSaved(t, null, "E");
    t.screen.rows = t.screen.rows.filter((r) => r.name !== "B");
    t.serverNow([A, B, C], 300);
    let saveAsked = 0;
    t.c.set("scheduleCreatorSyncSave", () => { saveAsked++; });
    await t.c.call("loadCreatorSync", { background: true });
    await settle();

    // Without it the server keeps B until some unrelated edit happens to save.
    assert.equal(saveAsked, 1);
  });

  it("does not ask for a save when nothing was held back", async () => {
    const t = setup({ server: { config: [A, B], updatedAt: 100 } });
    await t.c.call("loadCreatorSync");
    await settle();
    t.serverNow([A, B, C], 300);
    let saveAsked = 0;
    t.c.set("scheduleCreatorSyncSave", () => { saveAsked++; });
    await t.c.call("loadCreatorSync", { background: true });
    await settle();
    assert.equal(saveAsked, 0, "a plain pull must not turn into a save loop");
  });

  it("forgets a removal once the server has it", async () => {
    const t = setup({ server: { config: [A, B, C], updatedAt: 100 } });
    await t.c.call("loadCreatorSync");
    await settle();

    t.screen.rows = t.screen.rows.filter((r) => r.name !== "B");
    await t.c.call("pushCreatorSync");
    await settle();
    assert.equal(requestsTo(t.c, SAVE).length, 1);

    // B turns up again later: that is a real addition elsewhere, not a stale copy.
    t.serverNow([A, B, C, D], 400);
    t.restored.length = 0;
    await t.c.call("loadCreatorSync", { background: true });
    await settle();
    assert.deepEqual(t.restored.at(-1), ["A", "B", "C", "D"], "once saved, a later reappearance is the server's word");
  });
});
