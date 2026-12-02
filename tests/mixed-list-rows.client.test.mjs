// A mixed list in the catalog is a movies row and a shows row. A row for a kind the list has no titles of only says
// "no items found", so it is added only when the kind has titles (src/client/19_client-mixed-list-items.js), and
// is added later when the list gets its first title of that kind.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadClient } from "./client-harness.mjs";

const movie = (id) => ({ imdbId: id, id, type: "movie", title: id });
const show = (id) => ({ imdbId: id, id, type: "series", title: id });

describe("mixed list rows: which are added", () => {
  const c = loadClient({ signedIn: "alice" });
  const wanted = (movies, series) => [c.call("mixedRowWanted", "movie", movies, series), c.call("mixedRowWanted", "series", movies, series)];

  it("adds only the kind that has titles", () => {
    assert.deepEqual(wanted([], [show("s1")]), [false, true], "no movies, so no movies row");
    assert.deepEqual(wanted([movie("m1")], []), [true, false], "no shows, so no shows row");
  });
  it("adds both when both have titles", () => assert.deepEqual(wanted([movie("m1")], [show("s1")]), [true, true]));
  it("adds both for a list with nothing in it yet, so the first title has a row", () => assert.deepEqual(wanted([], []), [true, true]));
});

describe("mixed list rows: the missing row appears when its first title is added", () => {
  function rowFor(payload, name) {
    const url = { value: "customlist:v1:" + JSON.stringify(payload) };
    return { querySelector: (sel) => (sel === ".url" ? url : sel === ".name" ? { value: name } : null) };
  }
  function setup(listType, existingRows) {
    const c = loadClient({ signedIn: "alice" });
    c.set("lastCreatorListsData", [{ slug: "docs", name: "Docs", type: listType, items: [] }]);
    c.get("document").querySelectorAll = (sel) => (sel === "#lists .entry" ? existingRows : []);
    const added = [];
    c.set("addRow", (...a) => { added.push(a); });
    return { c, added };
  }
  const base = { listId: "x", creatorSlug: "docs", listSlug: "docs", creatorOwner: "alice" };

  it("adds the movies row once a movie is added to a list that only had a shows row", () => {
    const t = setup("mixed", [rowFor({ ...base, type: "series", items: [show("s1")] }, "Docs")]);
    t.c.call("addMissingMixedRows", "docs", [show("s1"), movie("m1")]);
    assert.equal(t.added.length, 1);
    assert.equal(t.added[0][2], "movie");
    assert.deepEqual(JSON.parse(t.added[0][1].slice("customlist:v1:".length)).items.map((i) => i.id), ["m1"]);
  });
  it("adds nothing while that kind still has no titles", () => {
    const t = setup("mixed", [rowFor({ ...base, type: "series", items: [show("s1")] }, "Docs")]);
    t.c.call("addMissingMixedRows", "docs", [show("s1"), show("s2")]);
    assert.equal(t.added.length, 0);
  });
  it("adds nothing when both rows already exist", () => {
    const t = setup("mixed", [rowFor({ ...base, type: "series", items: [] }, "Docs"), rowFor({ ...base, type: "movie", items: [] }, "Docs")]);
    t.c.call("addMissingMixedRows", "docs", [show("s1"), movie("m1")]);
    assert.equal(t.added.length, 0);
  });
  it("leaves a list that is not mixed alone", () => {
    const t = setup("movie", [rowFor({ ...base, type: "movie", items: [movie("m1")] }, "Docs")]);
    t.c.call("addMissingMixedRows", "docs", [movie("m1"), show("s1")]);
    assert.equal(t.added.length, 0);
  });
  it("adds nothing for a list that is not in the catalog at all", () => {
    const t = setup("mixed", []);
    t.c.call("addMissingMixedRows", "docs", [movie("m1"), show("s1")]);
    assert.equal(t.added.length, 0);
  });
});
