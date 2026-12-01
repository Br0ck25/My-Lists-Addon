// End-to-end workflows in a real browser (audit TEST-08).
//
// ui-contract.mjs records what shared components look like; nothing else ever
// ran the real page, the real client script and the real Worker together. This
// starts dev/server.mjs (the real Worker over HTTP with SQLite D1 and in-memory
// KV, outside providers stubbed) and drives Chromium through what a person does:
//
//   1. create an account, create a list, reload: the list is still there
//   2. sign out, sign back in with the key: the list is there
//   3. delete the account: signed out, the list is gone from the server
//   4. add a channel: it is saved to the account and survives a reload
//   5. Add / Remove from Lists: the page stays where it was, each list is
//      named once, and a list made afterwards does not inherit the title
//   6. drag to reorder: a card follows the pointer, and the lists inside a
//      collection folder can be dragged into a new order
//
//   node tests/e2e-workflows.mjs
//
// Needs Playwright, like ui-contract.mjs (CI: the "e2e" job installs
// playwright@1.56.1). Each browser context sends its own CF-Connecting-IP
// because the sign-up limit is one account per IP, and the page is opened as
// "localhost".
import { spawn } from "node:child_process";
import net from "node:net";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const SERVER = fileURLToPath(new URL("../dev/server.mjs", import.meta.url));

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => resolve(port)); });
    s.on("error", reject);
  });
}

async function startServer() {
  const port = await freePort();
  const control = await freePort();
  const child = spawn(process.execPath, [SERVER], { env: { ...process.env, PORT: String(port), CONTROL_PORT: String(control) }, stdio: ["ignore", "pipe", "pipe"] });
  let log = "";
  child.stderr.on("data", (d) => { log += d; });
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("dev server did not start:\n" + log)), 30000);
    child.stdout.on("data", (d) => { log += d; if (String(d).includes("LIVE on")) { clearTimeout(t); resolve(); } });
    child.on("exit", (code) => reject(new Error(`dev server exited (${code}):\n${log}`)));
  });
  return { origin: `http://localhost:${port}`, stop: () => child.kill() };
}

let ipSeq = 0;
async function newPerson(browser, origin) {
  const ctx = await browser.newContext({ extraHTTPHeaders: { "CF-Connecting-IP": `203.0.113.${100 + ++ipSeq}` } });
  const page = await ctx.newPage();
  page.setDefaultTimeout(10000);
  const problems = [];
  page.on("pageerror", (e) => problems.push(String(e)));
  if (process.env.E2E_TRACE) page.on("response", async (r) => { if (r.url().includes("/api/creator/restore")) console.log("   restore ->", r.status(), (await r.text().catch(() => "")).slice(0, 200)); });
  if (process.env.E2E_TRACE) page.on("request", (r) => { if (new URL(r.url()).pathname.startsWith("/api/creator")) console.log("  ", r.method(), new URL(r.url()).pathname); });
  await page.goto(origin + "/");
  await page.waitForSelector("#headerProfileBtn");
  return { ctx, page, origin, problems };
}

async function signUp(p, name) {
  await p.page.click("#headerProfileBtn");
  await p.page.click("text=Need an account? Create one");
  await p.page.fill("#createProfileNameInput", name);
  await p.page.click("#createProfileSubmitBtn");
  await p.page.waitForSelector("#activeModalOverlay >> text=Profile Created");
  const key = await p.page.evaluate(() => localStorage.getItem("myListAddon:creatorKey"));
  assert.match(key, /^MYL-/, "the browser holds the new account key");
  await p.page.click("#activeModalOverlay button:has-text(\"Continue\")");
  return key;
}

async function createList(p, name) {
  await p.page.click("#tab-desktop-lists");
  await p.page.click('[data-act="openCreateListModal"]');
  await p.page.fill("#createListModalName", name);
  await p.page.click("#createListModalBtn");
  await p.page.waitForSelector(`#creatorDashboard >> text=${name}`);
}

// Asked from inside the page, like the client does, so it is a same-origin request.
async function api(p, path, json) {
  return p.page.evaluate(async ({ path, json }) => {
    const r = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(json) });
    let body = {};
    try { body = await r.json(); } catch (e) {}
    return { status: r.status, body };
  }, { path, json });
}

async function serverListNames(p, name, key) {
  const { status, body } = await api(p, "/api/creator/lists", { creatorName: name, creatorKey: key });
  return { status, names: (body.lists || []).map((l) => l.name), body };
}

const workflows = {
  async "create account, create a list, reload: the list is still there"(browser, origin) {
    const p = await newPerson(browser, origin);
    const key = await signUp(p, "e2eone");
    await createList(p, "E2E Movies");
    const onServer = await serverListNames(p, "e2eone", key);
    assert.ok(onServer.names.includes("E2E Movies"), "the server has the list: " + JSON.stringify(onServer).slice(0, 400));
    await p.page.reload();
    await p.page.click("#tab-desktop-lists");
    await p.page.waitForSelector("#creatorDashboard >> text=E2E Movies");
    assert.deepEqual(p.problems, []);
    await p.ctx.close();
  },

  async "sign out, sign in with the key: the list is there"(browser, origin) {
    const p = await newPerson(browser, origin);
    const key = await signUp(p, "e2etwo");
    await createList(p, "E2E Shows");
    await p.page.click("#headerProfileBtn");
    await p.page.click('[data-act="switchCreatorProfile"]');
    await p.page.waitForFunction(() => !localStorage.getItem("myListAddon:creatorKey"));
    await p.page.click("#headerProfileBtn");
    await p.page.fill("#restoreNameInput", "e2etwo");
    await p.page.fill("#restoreKeyInput", key);
    await p.page.click("#restoreSubmitBtn");
    await p.page.waitForFunction(() => !!localStorage.getItem("myListAddon:creatorKey"));
    await p.page.click("#tab-desktop-lists");
    await p.page.waitForSelector("#creatorDashboard >> text=E2E Shows");
    assert.deepEqual(p.problems, []);
    await p.ctx.close();
  },

  async "delete the account: signed out, and the server no longer has the list"(browser, origin) {
    const p = await newPerson(browser, origin);
    const key = await signUp(p, "e2ethree");
    await createList(p, "E2E Gone");
    await p.page.click("#headerProfileBtn");
    await p.page.click("summary.danger-zone-summary");
    await p.page.click('[data-act="openDeleteAccountModal"]');
    await p.page.click("#confirmDeleteAccountBtn");
    await p.page.waitForFunction(() => !localStorage.getItem("myListAddon:creatorKey"));
    const after = await serverListNames(p, "e2ethree", key);
    assert.ok(after.status >= 400 || !after.names.includes("E2E Gone"), `list must be gone, got ${JSON.stringify(after)}`);
    assert.notEqual(after.status, 200, "the old key no longer works");
    assert.deepEqual(p.problems, []);
    await p.ctx.close();
  },

  async "add a channel: it is saved to the account and survives a reload"(browser, origin) {
    const p = await newPerson(browser, origin);
    const key = await signUp(p, "e2efour");
    await p.page.click("#tab-desktop-channels");
    await p.page.click('[data-act="createNextUpChannel"]');
    await p.page.waitForFunction(() => /dynamic.{0,5}next-up/.test(localStorage.getItem("myListAddon:channels") || localStorage.getItem("myListAddon:localChannels") || JSON.stringify(Object.fromEntries(Object.entries(localStorage)))));
    let saved = "";
    for (let i = 0; i < 40 && !/next-up/.test(saved); i++) {
      const res = await api(p, "/api/creator/sync/load", { creatorName: "e2efour", creatorKey: key });
      saved = JSON.stringify(res.body);
      if (!/next-up/.test(saved)) await p.page.waitForTimeout(250);
    }
    assert.match(saved, /next-up/, "the channel reached the server: " + saved.slice(0, 400));
    await p.page.reload();
    await p.page.click("#tab-desktop-channels");
    await p.page.waitForSelector("#myCreatedChannelsList >> text=Next Up");
    assert.deepEqual(p.problems, []);
    await p.ctx.close();
  },

  async "closing Add / Remove from Lists leaves the page where it was"(browser, origin) {
    const p = await newPerson(browser, origin);
    await signUp(p, "e2escroll");
    await createList(p, "Scroll Movies");
    await p.page.click("#tab-desktop-discover");
    await p.page.waitForTimeout(500);
    // Focus is on a control at the top of the page, as it is after tapping a tab; giving focus back to it used to
    // scroll the page there.
    await p.page.evaluate(() => { const d = document.createElement("div"); d.style.height = "3000px"; document.body.appendChild(d); window.scrollTo(0, 900); });
    await p.page.focus("#tab-desktop-discover");
    await p.page.evaluate(() => window.scrollTo(0, 900));
    const before = await p.page.evaluate(() => Math.round(window.scrollY));
    assert.ok(before > 800, "the page is scrolled down before the dialog opens: " + before);
    await p.page.evaluate(() => openSelectListModal("tt0111161", "movie", "Shawshank", ""));
    await p.page.evaluate(() => document.querySelector("#selectListModalBody .list-select-cb[data-type=custom]").click());
    await p.page.click("#addSelectedListsBtn");
    await p.page.waitForTimeout(700);
    const after = await p.page.evaluate(() => Math.round(window.scrollY));
    assert.ok(Math.abs(after - before) < 40, `the page stayed put (was ${before}, now ${after})`);
    assert.deepEqual(p.problems, []);
    await p.ctx.close();
  },

  async "Add / Remove from Lists names each list once"(browser, origin) {
    const p = await newPerson(browser, origin);
    await signUp(p, "e2enames");
    await createList(p, "Only Once");
    // The same list on the page twice: a second catalog row carrying the same list.
    await p.page.evaluate(() => {
      const url = [...document.querySelectorAll("#lists .entry .url")].map((u) => u.value).find((v) => v.startsWith("customlist:v1:"));
      addRow("Only Once", url, "movie", true, "Custom Lists");
    });
    assert.equal(await p.page.evaluate(() => [...document.querySelectorAll("#lists .entry .url")].filter((u) => u.value.startsWith("customlist:v1:")).length), 2, "the page holds the list twice");
    await p.page.evaluate(() => openSelectListModal("tt0111161", "movie", "Shawshank", ""));
    const names = await p.page.evaluate(() => [...document.querySelectorAll("#selectListModalBody .select-list-row .u-fw-500")].map((e) => e.textContent));
    assert.equal(names.filter((n) => n === "Only Once").length, 1, "the list is in the dialog once: " + JSON.stringify(names));
    await p.ctx.close();
  },

  async "a list made from the Lists tab does not inherit the title last opened in Add / Remove from Lists"(browser, origin) {
    const p = await newPerson(browser, origin);
    const key = await signUp(p, "e2einherit");
    await createList(p, "First");
    await p.page.evaluate(() => openSelectListModal("tt0111161", "movie", "Shawshank", ""));
    await p.page.click("#selectListModalCancelBtn");
    await createList(p, "Second");
    let second = null;
    for (let i = 0; i < 20 && !second; i++) {
      const res = await api(p, "/api/creator/lists", { creatorName: "e2einherit", creatorKey: key });
      second = (res.body.lists || []).find((l) => l.name === "Second");
      if (!second) await p.page.waitForTimeout(250);
    }
    assert.ok(second, "the new list reached the account");
    assert.equal(second.itemCount, 0, "a list made from the Lists tab starts empty");
    // ...while "+ Create New List" inside the dialog still carries the title being added.
    await p.page.evaluate(() => openSelectListModal("tt0068646", "movie", "The Godfather", ""));
    await p.page.click('[data-act="openCreateListFromPicker"]');
    await p.page.fill("#createListModalName", "Third");
    await p.page.click("#createListModalBtn");
    await p.page.waitForSelector("#creatorDashboard >> text=Third");
    let third = null;
    for (let i = 0; i < 20 && !(third && third.itemCount === 1); i++) {
      const res = await api(p, "/api/creator/lists", { creatorName: "e2einherit", creatorKey: key });
      third = (res.body.lists || []).find((l) => l.name === "Third");
      if (!third || third.itemCount !== 1) await p.page.waitForTimeout(250);
    }
    assert.equal(third && third.itemCount, 1, "a list made inside the dialog holds the title being added");
    await p.ctx.close();
  },

  async "a dragged card follows the pointer, stays put inside its own slot and drops where it was put"(browser, origin) {
    const p = await newPerson(browser, origin);
    await p.page.setViewportSize({ width: 900, height: 800 });
    await p.page.evaluate(() => {
      const grid = document.createElement("div");
      grid.id = "dragGrid";
      grid.style.cssText = "position:fixed;left:20px;top:20px;width:600px;z-index:9999;background:#222;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:10px";
      for (let i = 0; i < 9; i++) {
        const c = document.createElement("div");
        c.className = "custom-list-pick live-preview-poster-card";
        c.dataset.idx = String(i);
        c.style.cssText = "height:100px;background:#468;color:#fff;display:flex;align-items:center;justify-content:center";
        c.textContent = String(i);
        grid.appendChild(c);
      }
      document.body.appendChild(grid);
      window.__gridMoves = 0;
      new MutationObserver((m) => { window.__gridMoves += m.length; }).observe(grid, { childList: true });
      createSortableList(grid, { itemSelector: ".custom-list-pick", handleSelector: "", axis: "xy", holdDelay: 120, onReorder() {} });
    });
    const order = () => p.page.evaluate(() => [...document.querySelectorAll("#dragGrid > div")].map((e) => e.dataset.idx).join(""));
    const center = async (i) => { const b = await p.page.locator(`#dragGrid > div[data-idx="${i}"]`).boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
    const from = await center(0), mid = await center(4), end = await center(8);
    await p.page.mouse.move(from.x, from.y);
    await p.page.mouse.down();
    await p.page.waitForTimeout(250);
    let worst = 0;
    for (let i = 1; i <= 20; i++) {
      const x = from.x + (mid.x - from.x) * i / 20, y = from.y + (mid.y - from.y) * i / 20;
      await p.page.mouse.move(x, y);
      await p.page.waitForTimeout(20);
      const b = await p.page.locator("#dragGrid > div.dragging").boundingBox();
      worst = Math.max(worst, Math.hypot(b.x + b.width / 2 - x, b.y + b.height / 2 - y));
    }
    assert.ok(worst < 12, `the card is under the pointer while dragging (off by up to ${worst.toFixed(1)}px)`);
    // Inside the slot it now holds, small movements change nothing: a grid used to throw the card to the start of a row here.
    const settled = await p.page.evaluate(() => window.__gridMoves);
    for (let i = 0; i < 10; i++) { await p.page.mouse.move(mid.x + (i % 2 ? 6 : -6), mid.y + (i % 2 ? 4 : -4)); await p.page.waitForTimeout(20); }
    assert.equal(await p.page.evaluate(() => window.__gridMoves), settled, "no reshuffling while the pointer stays in the card's own slot");
    for (let i = 1; i <= 20; i++) { await p.page.mouse.move(mid.x + (end.x - mid.x) * i / 20, mid.y + (end.y - mid.y) * i / 20); await p.page.waitForTimeout(20); }
    await p.page.mouse.up();
    await p.page.waitForTimeout(300);
    assert.equal(await order(), "123456780", "dropped on the last slot");
    assert.equal(await p.page.evaluate(() => document.querySelector('#dragGrid > div[data-idx="0"]').style.translate), "", "nothing is left sliding once dropped");
    assert.deepEqual(p.problems, []);
    await p.ctx.close();
  },

  async "the lists inside a collection folder can be dragged into a new order"(browser, origin) {
    const p = await newPerson(browser, origin);
    await p.page.setViewportSize({ width: 1000, height: 900 });
    await p.page.click("#tab-desktop-lists");
    await p.page.evaluate(() => switchListsSubmenu("collections"));
    await p.page.evaluate(() => {
      saveCustomCollections([{
        id: "folder_e2e", name: "E2E Folder", tileShape: "LANDSCAPE", parentCollectionId: "group_e2e", parentCollectionName: "E2E Group",
        lists: [
          { name: "Alpha", url: "tmdb:chart:alpha", type: "movie" },
          { name: "Bravo", url: "tmdb:chart:bravo", type: "movie" },
          { name: "Charlie", url: "tmdb:chart:charlie", type: "movie" },
        ],
      }]);
      window._expandedCollectionFolders = new Set(["folder_e2e"]);
      renderCustomCollections();
    });
    const names = () => p.page.evaluate(() => [...document.querySelectorAll('[data-collection-folder-lists="folder_e2e"] [data-collection-list-index] .list-card-title')].map((e) => e.textContent).join(","));
    const stored = () => p.page.evaluate(() => loadCustomCollections().find((f) => f.id === "folder_e2e").lists.map((l) => l.name).join(","));
    await p.page.locator('[data-collection-folder-lists="folder_e2e"]').scrollIntoViewIfNeeded();
    assert.equal(await names(), "Alpha,Bravo,Charlie");
    const grip = await p.page.locator('[data-collection-list-index="0"] .collection-list-drag-handle').boundingBox();
    const last = await p.page.locator('[data-collection-list-index="2"]').boundingBox();
    await p.page.mouse.move(grip.x + grip.width / 2, grip.y + grip.height / 2);
    await p.page.mouse.down();
    const steps = 25;
    for (let i = 1; i <= steps; i++) {
      await p.page.mouse.move(grip.x + grip.width / 2, grip.y + grip.height / 2 + (last.y + last.height - 4 - grip.y) * i / steps);
      await p.page.waitForTimeout(16);
    }
    await p.page.mouse.up();
    await p.page.waitForTimeout(300);
    assert.equal(await names(), "Bravo,Charlie,Alpha", "the page shows the new order");
    assert.equal(await stored(), "Bravo,Charlie,Alpha", "the folder keeps it, so it is the order sent to Nuvio");
    assert.deepEqual(p.problems, []);
    await p.ctx.close();
  },
};

const server = await startServer();
const browser = await chromium.launch();
let failed = 0;
try {
  for (const [name, run] of Object.entries(workflows)) {
    if (process.env.E2E_ONLY && !name.includes(process.env.E2E_ONLY)) continue;
    try { await run(browser, server.origin); console.log("ok   " + name); }
    catch (e) { failed++; console.log("FAIL " + name + "\n     " + String(e && e.stack || e).split("\n").slice(0, 6).join("\n     ")); }
  }
} finally {
  await browser.close();
  server.stop();
}
if (failed) { console.log(`${failed} workflow(s) failed`); process.exit(1); }
console.log("all workflows passed");
