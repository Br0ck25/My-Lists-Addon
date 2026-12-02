// Taking a title out of a list from the Add to list picker (src/client/19_client-search-and-likes.js,
// syncCustomListPayload).
//
// A mixed list (movies and shows together) was saved as "the edited items, plus every item the list already
// held that the edit does not mention" -- meant to keep the other kind of title when only one kind is edited.
// A title just taken out is exactly an item the list held that the edit no longer mentions, so it was put
// straight back: Remove did nothing that lasted, and a hard refresh showed the title still in the list.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadClient } from "./client-harness.mjs";

const SAVE = "/api/creator/lists/save";
const settle = async (n = 20) => { for (let i = 0; i < n; i++) await new Promise((r) => setImmediate(r)); };
const movie = (id) => ({ imdbId: id, id, type: "movie", title: id });
const show = (id) => ({ imdbId: id, id, type: "series", title: id });

function setup(listType, items) {
  const saves = [];
  const c = loadClient({
    signedIn: "alice",
    storage: { "myListAddon:creatorName": "alice" },
    routes: { [SAVE]: (req) => { saves.push(req.body); return { json: { ok: true, slug: "docs", updatedAt: 50 } }; } },
  });
  c.set("activeCreator", { creatorName: "alice" });
  const meta = { slug: "docs", name: "Documentaries", type: listType, visibility: "private", items: items.slice(), updatedAt: 10 };
  c.set("lastCreatorListsData", [meta]);
  const payload = { listId: "docs", creatorSlug: "docs", creatorOwner: "alice", type: listType, items: items.slice() };
  c.get("window")._selectListModalTempLists = [{ name: "Documentaries", slug: "docs", url: "customlist:v1:" + JSON.stringify(payload), row: null }];
  return { c, saves, meta };
}

describe("picker: removing a title from a list", () => {
  for (const type of ["movie", "mixed"]) {
    it("saves the list without it (" + type + " list)", async () => {
      const t = setup(type, [movie("tt1"), movie("tt2"), ...(type === "mixed" ? [show("tt3")] : [])]);
      t.c.call("toggleItemInCustomListUrl", "tt1", "tt1", "movie", 0, false);
      await settle();
      assert.equal(t.saves.length, 1);
      assert.ok(!t.saves[0].items.some((i) => i.imdbId === "tt1"), "tt1 must be gone: " + JSON.stringify(t.saves[0].items.map((i) => i.imdbId)));
      assert.ok(t.saves[0].items.some((i) => i.imdbId === "tt2"), "and nothing else is lost");
    });
  }

  it("keeps the other kind of title in a mixed list", async () => {
    const t = setup("mixed", [movie("tt1"), show("tt3")]);
    t.c.call("toggleItemInCustomListUrl", "tt1", "tt1", "movie", 0, false);
    await settle();
    assert.deepEqual(t.saves[0].items.map((i) => i.imdbId), ["tt3"]);
  });

  it("still adds a title to a mixed list", async () => {
    const t = setup("mixed", [show("tt3")]);
    t.c.call("toggleItemInCustomListUrl", "tt7", "tt7", "movie", 0, true, "Seven", "");
    await settle();
    assert.deepEqual(t.saves[0].items.map((i) => i.imdbId).sort(), ["tt3", "tt7"]);
  });
});
