// Add / Remove from Lists: taking a title out of a list takes its tile out of that list's open page
// (src/client/19_client-picker-view-sync.js). Before, the tile stayed until the page was reloaded.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadClient } from "./client-harness.mjs";

const SAVE = "/api/creator/lists/save";
const settle = async (n = 20) => { for (let i = 0; i < n; i++) await new Promise((r) => setImmediate(r)); };
const movie = (id) => ({ imdbId: id, id, type: "movie", title: id });

// A poster tile as the list page draws it: a card holding a red x that names the list.
function tileFor(slug, id) {
  const x = { dataset: { removeType: "custom", removeSlug: slug, removeId: id } };
  const card = { style: {}, parentNode: { removeChild() {} }, querySelector: () => x, closest: () => card, isConnected: true };
  return card;
}

function setup() {
  const c = loadClient({
    signedIn: "alice",
    storage: { "myListAddon:creatorName": "alice" },
    routes: { [SAVE]: () => ({ json: { ok: true, slug: "docs", updatedAt: 50 } }) },
  });
  c.set("activeCreator", { creatorName: "alice" });
  const items = [movie("tt1"), movie("tt2")];
  c.set("lastCreatorListsData", [{ slug: "docs", name: "Documentaries", type: "movie", visibility: "private", items: items.slice(), updatedAt: 10 }]);
  const payload = { listId: "docs", creatorSlug: "docs", creatorOwner: "alice", type: "movie", items: items.slice() };
  c.get("window")._selectListModalTempLists = [{ name: "Documentaries", slug: "docs", url: "customlist:v1:" + JSON.stringify(payload), row: null }];
  c.get("window")._listPreloadedCache = {
    ["Documentaries::movie::customlist:v1:" + JSON.stringify(payload)]: { sample: items.slice() },
    "Other::movie::customlist:v1:other": { sample: items.slice() },
  };
  return c;
}

describe("picker: the open list page follows a removal", () => {
  it("fades the tile out and drops the title from that list's cached copy", async () => {
    const c = setup();
    const tile = tileFor("docs", "tt1");
    c.call("notePickerSourceTile", tile);
    c.call("toggleItemInCustomListUrl", "tt1", "tt1", "movie", 0, false);
    await settle();
    assert.equal(tile.style.opacity, "0");
    const cache = c.get("window")._listPreloadedCache;
    const docs = Object.keys(cache).find((k) => k.startsWith("Documentaries"));
    assert.deepEqual(cache[docs].sample.map((i) => i.id), ["tt2"]);
    assert.equal(cache["Other::movie::customlist:v1:other"].sample.length, 2, "another list's copy is left alone");
  });

  it("leaves a tile that is not in that list's page", async () => {
    const c = setup();
    const tile = tileFor("some-other-list", "tt1");
    c.call("notePickerSourceTile", tile);
    c.call("toggleItemInCustomListUrl", "tt1", "tt1", "movie", 0, false);
    await settle();
    assert.equal(tile.style.opacity, undefined);
  });

  it("leaves the tile when the title is added, not removed", async () => {
    const c = setup();
    const tile = tileFor("docs", "tt9");
    c.call("notePickerSourceTile", tile);
    c.call("toggleItemInCustomListUrl", "tt9", "tt9", "movie", 0, true, "Nine", "");
    await settle();
    assert.equal(tile.style.opacity, undefined);
  });

  it("does nothing when the picker was not opened from a poster", async () => {
    const c = setup();
    c.call("notePickerSourceTile", null);
    c.call("toggleItemInCustomListUrl", "tt1", "tt1", "movie", 0, false);
    await settle();
  });

  // Opened from a title's details page there is no poster to remember: the tile is found in the open list page.
  it("finds the tile in the open list page when the picker came from the details page", async () => {
    const c = setup();
    const card = { style: {}, parentNode: { removeChild() {} } };
    const x = { dataset: { removeType: "custom", removeSlug: "docs", removeId: "tt1" }, closest: () => card };
    const other = { dataset: { removeType: "custom", removeSlug: "docs", removeId: "tt2" }, closest: () => ({ style: {} }) };
    const doc = c.get("document");
    const realGet = doc.getElementById;
    doc.getElementById = (id) => (id === "detailGrid" ? { querySelectorAll: () => [other, x] } : realGet.call(doc, id));
    c.call("notePickerSourceTile", null);
    c.call("toggleItemInCustomListUrl", "tt1", "tt1", "movie", 0, false);
    await settle();
    assert.equal(card.style.opacity, "0");
  });
});

describe("a list opened by slug prefers the account's copy over a catalog row's snapshot", () => {
  it("returns the current items, not the row's older ones", () => {
    const c = loadClient({ signedIn: "alice" });
    c.set("lastCreatorListsData", [{ slug: "docs", name: "Docs", type: "movie", items: [movie("tt2")] }]);
    const stale = { value: "customlist:v1:" + JSON.stringify({ creatorSlug: "docs", listSlug: "docs", name: "Docs", type: "movie", items: [movie("tt1"), movie("tt2")] }) };
    c.get("document").querySelectorAll = (sel) => (sel === "#lists .entry" ? [{ querySelector: () => stale }] : []);
    const found = JSON.parse(JSON.stringify(c.call("findCustomListBySlugOrName", "docs", "Docs")));
    assert.deepEqual(found.items.map((i) => i.id), ["tt2"]);
  });
});

describe("the list page's address forgets a removed title", () => {
  const payload = (items) => "customlist:v1:" + JSON.stringify({ creatorSlug: "docs", listSlug: "docs", type: "movie", items });
  function open(items) {
    const c = loadClient({ signedIn: "alice" });
    const url = payload(items);
    c.get("history").state = { view: "list", name: "Docs", type: "movie", listUrl: url };
    c.get("location").pathname = "/";
    c.get("location").hash = "#/list?" + new URLSearchParams({ name: "Docs", type: "movie", url }).toString();
    return c;
  }
  const lastReplace = (c) => c.get("historyCalls").filter((h) => h.kind === "replace").at(-1).args;
  const itemsIn = (url) => JSON.parse(url.slice("customlist:v1:".length)).items.map((i) => i.id);

  it("takes the title out of the snapshot a hard refresh would reopen the list from", () => {
    const c = open([movie("tt1"), movie("tt2")]);
    c.call("forgetItemInListPageUrl", "docs", "tt1");
    const [state, , address] = lastReplace(c);
    assert.deepEqual(itemsIn(state.listUrl), ["tt2"]);
    assert.deepEqual(itemsIn(new URLSearchParams(address.slice(address.indexOf("#/list?") + 7)).get("url")), ["tt2"], "and out of the address itself");
  });
  it("leaves another list's page alone", () => {
    const c = open([movie("tt1")]);
    const before = c.get("historyCalls").filter((h) => h.kind === "replace").length;
    c.call("forgetItemInListPageUrl", "some-other-list", "tt1");
    assert.equal(c.get("historyCalls").filter((h) => h.kind === "replace").length, before);
  });
  it("is done when the picker removes the title", async () => {
    const c = open([movie("tt1"), movie("tt2")]);
    c.call("dropPickerRemovedTile", "tt1", "docs");
    assert.deepEqual(itemsIn(lastReplace(c)[0].listUrl), ["tt2"]);
  });
});
