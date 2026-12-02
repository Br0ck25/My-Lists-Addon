// A list inside a collection folder has to follow the list. It used to go into the folder as a copy of the list's
// items on the day it was picked, with nothing naming the list, so titles added or removed afterwards never reached
// Nuvio: the server can only read the current copy of a list it can name (resolveLiveCustomList, 05_catalog-core.js).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { loadClient } from "./client-harness.mjs";

const plain = (value) => JSON.parse(JSON.stringify(value));
const PREFIX = "customlist:v1:";
const payloadOf = (url) => JSON.parse(url.slice(PREFIX.length));
const movie = (id, title) => ({ imdbId: id, id, type: "movie", title });

function clientWithList(items) {
  const client = loadClient({ signedIn: "viewer" });
  client.call("saveLocalCustomListsMap", { "road-trips": { slug: "road-trips", name: "Road Trips", type: "movie", items, createdAt: 1, updatedAt: 1 } });
  return client;
}
// What a folder held before the picker named the list: the id the picker stored (the slug) and the items at the time.
const oldFolderList = (items) => ({ name: "Road Trips", type: "movie", url: PREFIX + JSON.stringify({ listId: "road-trips", type: "movie", items }) });

describe("a folder's lists are read live", () => {
  it("names the list on the way to Nuvio, and keeps the id Nuvio already has for it", () => {
    const client = clientWithList([movie("tt1", "One"), movie("tt2", "Two")]);
    const stored = oldFolderList([movie("tt1", "One")]);
    const [sent] = plain(client.call("splitMixedCollectionLists", [stored]));
    assert.equal(payloadOf(sent.url).localSlug, "road-trips", "the server can find the list by its slug");
    assert.equal(sent.catalogId, client.call("slugify", stored.url), "the id is the one derived from the url as stored, not from the url as sent");
    const folder = { id: "f1", name: "F", lists: [stored] };
    const payload = plain(client.call("buildNuvioCollectionsPayload", [folder]));
    assert.equal(payload[0].folders[0].catalogSources[0].catalogId, sent.catalogId, "the folder and the install agree on the id");
  });

  it("names the account's list too, so a private one is read for its owner", () => {
    const client = clientWithList([movie("tt1", "One")]);
    client.set("lastCreatorListsData", [{ slug: "road-trips", name: "Road Trips", type: "movie", items: [movie("tt1", "One")] }]);
    const [sent] = plain(client.call("splitMixedCollectionLists", [oldFolderList([movie("tt1", "One")])]));
    const payload = payloadOf(sent.url);
    assert.equal(payload.creatorSlug, "road-trips");
    assert.equal(payload.creatorOwner, "viewer");
  });

  it("leaves alone a list that is not one of this account's, and one that already names itself", () => {
    const client = clientWithList([movie("tt1", "One")]);
    const foreign = { name: "Someone else's", type: "movie", url: PREFIX + JSON.stringify({ listId: "not-mine", type: "movie", items: [movie("tt9", "Nine")] }) };
    const chart = { name: "Trending", type: "movie", url: "tmdb:chart:trending" };
    const named = { name: "Road Trips", type: "movie", url: PREFIX + JSON.stringify({ listId: "road-trips", localSlug: "road-trips", type: "movie", items: [] }) };
    const out = plain(client.call("splitMixedCollectionLists", [foreign, chart, named]));
    assert.deepEqual(out.map((l) => l.url), [foreign.url, chart.url, named.url]);
    assert.ok(out.every((l) => !("catalogId" in l)), "nothing else gets a new id");
  });

  it("does not turn the automatic lists into folder sources", () => {
    const client = loadClient({ signedIn: "viewer" });
    client.call("saveLocalCustomListsMap", { "watch-history": { slug: "watch-history", name: "Watch History", type: "mixed", items: [], createdAt: 1, updatedAt: 1 } });
    const stored = { name: "Watch History", type: "movie", url: PREFIX + JSON.stringify({ listId: "watch-history", type: "movie", items: [] }) };
    const [sent] = plain(client.call("splitMixedCollectionLists", [stored]));
    assert.equal(sent.url, stored.url);
  });

  it("shows the folder's list as it is now, without changing what the folder stores", () => {
    const client = clientWithList([movie("tt1", "One"), movie("tt2", "Two"), { imdbId: "tt3", id: "tt3", type: "series", title: "Three" }]);
    const stored = oldFolderList([movie("tt1", "One")]);
    const before = JSON.stringify(stored);
    const [named] = plain(client.call("splitMixedCollectionLists", [stored]));
    const shown = payloadOf(client.call("collectionListPreviewUrl", named));
    assert.deepEqual(shown.items.map((i) => i.name), ["One", "Two"], "new titles show, and a show is not in a movie list");
    assert.equal(JSON.stringify(stored), before);
    client.call("saveLocalCustomListsMap", { "road-trips": { slug: "road-trips", name: "Road Trips", type: "movie", items: [], createdAt: 1, updatedAt: 2 } });
    assert.deepEqual(payloadOf(client.call("collectionListPreviewUrl", named)).items, [], "and a title taken out of the list goes");
  });

  it("shows a list put in the folder before lists were named as it is now, not as it was that day", () => {
    // The folder card draws its posters from the list as stored. A list added before the picker named lists has only
    // the id and the items of that day, so the card kept showing that day's items while Nuvio (which is sent the named
    // copy) had the current ones -- "the sync is right, the preview under Show list is old".
    const client = clientWithList([movie("tt1", "One"), movie("tt2", "Two")]);
    const stored = oldFolderList([movie("tt9", "Nine")]);
    const before = JSON.stringify(stored);
    const shown = payloadOf(client.call("collectionListPreviewUrl", stored));
    assert.deepEqual(shown.items.map((i) => i.name), ["One", "Two"]);
    assert.equal(JSON.stringify(stored), before, "display only: the folder stores what it stored");
  });

  it("names the list when it is picked", () => {
    const client = clientWithList([movie("tt1", "One")]);
    const picked = plain(client.call("getAllWebsiteListsGrouped"))["Your Custom Lists"].find((l) => l.name === "Road Trips");
    assert.equal(payloadOf(picked.url).localSlug, "road-trips");
  });
});
