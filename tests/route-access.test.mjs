// Route access inventory. Every route the Worker answers has to be listed in
// tests/route-access.json with who may call it. Adding a route without that
// entry fails here, so "does this need a login?" is decided on purpose, in a
// diff a reviewer can read, not by whoever wrote the handler.
//
// Classes (tests/route-access.json):
//   admin        needs an admin session; refused with 401/403 when anonymous
//   account      needs a signed-in account or its key; refused when anonymous
//   admin-login  the admin sign-in and sign-out endpoints themselves
//   integration  a provider callback or webhook, checked by its own secret
//   public       open to anyone (reads, validation, Stremio addon traffic)
//   page         the admin page shell, which shows the sign-in form
//   static       assets and manifests
//
// Admin routes check their login one by one (isAdminRequest, src/admin/03_admin.js), so a
// new one that forgets the check is the mistake this file exists to catch.
//
// Adding a route: add its line to route-access.json with the right class. If it
// is "admin" or "account" the test below calls it anonymously and expects it
// to be refused, with no further work.

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

// Nothing here may reach a real provider.
globalThis.fetch = async () => {
  throw new Error("network blocked in route-access test");
};

import { makeEnv, makeD1, makeKv, call } from "./harness.mjs";
import { listSources } from "./sources.mjs";

const ROOT = new URL("../", import.meta.url);
const SOURCES = listSources(ROOT)
  .filter((f) => /(?:^|\/)\d\d_.*\.js$/.test(f))
  .map((f) => readFileSync(new URL(f, ROOT), "utf8"))
  .join("\n");
const MANIFEST = JSON.parse(readFileSync(new URL("route-access.json", import.meta.url), "utf8"));

// Routes the Worker matches by prefix (a path with a dynamic part). Each is
// covered by its own suite; this list makes a NEW prefix a conscious decision.
const PREFIXES = {
  "/admin/": "admin pages and API: every /admin/api/* route is listed individually above",
  "/admin/api/installs/": "admin, tests/admin-actions.test.mjs",
  "/admin/api/jobs/": "admin, tests/jobs.test.mjs",
  "/api/": "the API as a whole",
  "/api/connections/": "account, tests/security-suite.test.mjs",
  "/api/creator/": "account, listed individually above",
  "/api/imports/": "account, tests/imports.test.mjs",
  "/api/installs/": "account, tests/security-suite.test.mjs",
  "/api/likes/": "account, tests/lists-v2.test.mjs",
  "/api/lists/": "public reads, account writes, tests/lists-v2.test.mjs",
  "/api/me/": "account, tests/security-suite.test.mjs",
  "/api/nuvio-tv/schedule/": "public (like /api/nuvio-tv/sync), tests/nuvio-tv-schedule.test.mjs",
  "/api/nuvio-tv/schedules/": "public (like /api/nuvio-tv/sync), tests/nuvio-tv-schedule.test.mjs",
  "/api/poster/": "public images",
  "/api/safe-poster": "public images",
  "/api/scrobble": "token in the URL or body, tests/scrobble-queue.test.mjs",
  "/bp/": "public images (Better Posters mirror), tests/better-posters-mirror.test.mjs",
  "/channels/": "public: a published channel by owner and slug, tests/worker.test.mjs",
  "/lists/": "public pages and JSON; a private list is refused by the handler itself, tests/lists-v2.test.mjs",
  "/lists/curated/": "public, curated lists",
  "/lists/custom/": "public, a shared Creator list",
  "/lists/mdblist/": "public, a provider list page",
  "/lists/simkl/": "public, a provider list page",
  "/lists/tmdb/": "public, a provider list page",
  "/lists/trakt/": "public, a provider list page",
};

// Routes matched with a regular expression (path.match(/^\/.../)), which the
// exact-path scan above cannot see. A new one needs a line here saying who
// may call it, so it is decided on purpose rather than slipping in because it
// was written in the form this file did not look for (audit HOLLOW-001).
// Several of them read account data (a Creator list, a channel, an install
// manifest), so "public" below means the handler decides what to show.
const REGEX_ROUTES = {
  "/^(?:\\/([^/]+))?(?:\\/tv)?\\/catalog\\/([^/]+)\\/(.+)\\.json$/": "public: Stremio catalog, the config in the URL is the credential",
  "/^(?:\\/([^/]+))?(?:\\/tv)?\\/meta\\/([^/]+)\\/(.+)\\.json$/": "public: Stremio meta",
  "/^\\/([^/]+)\\/configure$/": "public: the configure redirect",
  "/^\\/([^/]+)(?:\\/tv)?\\/manifest\\.json$/": "public: Stremio manifest",
  "/^\\/([^/]+)\\/subtitles\\/(movie|series)\\/([^/]+?)(?:\\/[^/]+)?\\.json$/": "public: Stremio subtitles",
  "/^\\/channel\\/([A-Za-z0-9_-]{1,64})$/": "public: a channel by its code",
  "/^\\/lists\\/([A-Za-z0-9-]+)$/": "public: a creator page",
  "/^\\/lists\\/([^/]+)\\/([^/]+?)(?:\\.json)?$/i": "public: a list page; a private list is refused by the handler",
  "/^\\/lists\\/[^/]+\\/([^/]+?)(?:\\.json)?\\/?$/": "admin helper: parses a list path, serves nothing",
  "/^\\/lists\\/curated\\/([A-Za-z0-9-]+)$/": "public: curated list",
  "/^\\/lists\\/mdblist\\/([^/]+)\\/([^/]+)(?:\\.json)?$/i": "public: provider list page",
  "/^\\/lists\\/tmdb\\/([0-9]+)(?:-([a-z0-9_-]+))?(?:\\.json)?$/i": "public: provider list page",
  "/^\\/lists\\/tmdb\\/collection\\/([0-9]+)(?:-([a-z0-9_-]+))?(?:\\.json)?$/i": "public: provider list page",
  "/^\\/lists\\/trakt\\/([^/]+)\\/([^/]+)(?:\\.json)?$/i": "public: provider list page",
  "/^\\/rpdb\\/([^/]+)\\/(tt\\d+)\\.jpg$/": "public: poster image",
  "/^\\/rpdb\\/([^/]+)\\/(backdrop|logo)\\/(tt\\d+)\\.(jpg|png)$/": "public: backdrop or logo image (tier 2+ RatingPosterDB), tests/rpdb.test.mjs",
};

// The scans take the source text as an argument so the test below can prove
// they see a route written either way. They matched only double quotes, so a
// route compared with single quotes (src/admin/59_support-emails.js does) was invisible.
const Q = `(["'])(\\/[^"']*)\\1`;
const scanExactRoutes = (src) => [...new Set([...src.matchAll(new RegExp(`(?:path|pathname|p)\\s*===\\s*${Q}`, "g"))].map((m) => m[2]))].sort();
// Any prefix test on the request path, not only /admin and /api: /lists/,
// /channels/ and /bp/ serve account data and were invisible to this scan.
const scanPrefixRoutes = (src) => [...new Set([...src.matchAll(new RegExp(`\\bpath(?:name)?\\.startsWith\\(${Q}\\)`, "g"))].map((m) => m[2]))].sort();
// A regular-expression literal matched against the path. Handles a "/" inside
// a [...] class, which is how most of them are written.
const scanRegexRoutes = (src) => [...new Set([...src.matchAll(/\b(?:path|pathname)\.match\((\/\^(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^\/\\\n\[])*\/[a-z]*)\)/g)].map((m) => m[1]))].sort();

const sourceRoutes = scanExactRoutes(SOURCES);
const sourcePrefixes = scanPrefixRoutes(SOURCES);
const sourceRegexRoutes = scanRegexRoutes(SOURCES);

describe("route access inventory", () => {
  it("every route in the source is listed in tests/route-access.json", () => {
    const missing = sourceRoutes.filter((r) => !(r in MANIFEST));
    assert.deepEqual(missing, [], "add each of these to tests/route-access.json with its class (see the top of this file)");
  });

  it("route-access.json lists no route that no longer exists", () => {
    const stale = Object.keys(MANIFEST).filter((r) => !sourceRoutes.includes(r));
    assert.deepEqual(stale, [], "remove these from tests/route-access.json");
  });

  it("every class is one of the known ones, and every /admin/api route is 'admin'", () => {
    const known = new Set(["admin", "account", "admin-login", "integration", "public", "page", "static"]);
    for (const [route, cls] of Object.entries(MANIFEST)) {
      assert.ok(known.has(cls), `${route} has unknown class ${cls}`);
      if (route.startsWith("/admin/api/")) assert.equal(cls, "admin", `${route} must be admin`);
    }
  });

  it("every route matched by prefix is known, and none is stale", () => {
    const unknown = sourcePrefixes.filter((p) => !(p in PREFIXES));
    assert.deepEqual(unknown, [], "a new prefix route needs a line in PREFIXES above and its own access tests");
    // Wider than the scan above on purpose: some prefix tests are written on a
    // local (`p.startsWith("/api/me/")`), which the scan above does not list.
    const stale = Object.keys(PREFIXES).filter((p) => !new RegExp(`\\.startsWith\\((["'\`])${p.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&")}\\1`).test(SOURCES));
    assert.deepEqual(stale, [], "remove these from PREFIXES: no source matches them any more");
  });

  it("every route matched by a regular expression is known, and none is stale", () => {
    const unknown = sourceRegexRoutes.filter((r) => !(r in REGEX_ROUTES));
    assert.deepEqual(unknown, [], "a new regex route needs a line in REGEX_ROUTES above saying who may call it");
    const stale = Object.keys(REGEX_ROUTES).filter((r) => !sourceRegexRoutes.includes(r));
    assert.deepEqual(stale, [], "remove these from REGEX_ROUTES: no source matches them any more");
  });

  // Audit TEST-04: the scans above find routes written as `path === "/x"`,
  // `.startsWith` and `.match`. A route written another way (an array's
  // .includes, a switch, a lookup table) is invisible to them. This one does
  // not care how the route is matched: any string in the source that looks like
  // an /admin/api/ or /api/ path must be in the manifest.
  it("no /admin/api/ or /api/ path appears in the source without being listed, however it is matched", () => {
    const found = new Set([...SOURCES.matchAll(/["'`](\/(?:admin\/)?api\/[A-Za-z0-9._\/-]*[A-Za-z0-9._-])["'`]/g)].map((m) => m[1]));
    // Prefixes and path families that are decided elsewhere (PREFIXES above).
    const KNOWN_ELSEWHERE = new Set(["/api/channel-", "/api/csp-report", "/api/imports", "/api/lists", "/api/scrobble"]);
    const unlisted = [...found].filter((p) => !(p in MANIFEST) && !KNOWN_ELSEWHERE.has(p)).sort();
    assert.deepEqual(unlisted, [], "each of these paths needs a line in tests/route-access.json (and admin ones must check isAdminRequest)");
  });

  it("the scans see a route whichever quotes it is written with", () => {
    assert.deepEqual(scanExactRoutes(`if (path === "/api/double") {} if (path === '/api/single') {}`), ["/api/double", "/api/single"]);
    assert.deepEqual(scanExactRoutes(`if (url.pathname === '/api/p') {}`), ["/api/p"]);
    assert.deepEqual(scanPrefixRoutes(`path.startsWith("/a/") || pathname.startsWith('/b/')`), ["/a/", "/b/"]);
  });

  it("the scan itself still finds the routes it is meant to (a guard that finds nothing passes everything)", () => {
    assert.ok(sourceRegexRoutes.length >= 10, `found only ${sourceRegexRoutes.length} regex routes`);
    assert.ok(sourcePrefixes.includes("/lists/") && sourcePrefixes.includes("/channels/"));
  });
});

describe("route access: admin and account routes refuse anonymous callers", () => {
  const gated = Object.entries(MANIFEST).filter(([, cls]) => cls === "admin" || cls === "account");

  for (const [route, cls] of gated) {
    it(`${cls} ${route}`, async () => {
      const seen = [];
      for (const method of ["GET", "POST"]) {
        const env = makeEnv({ DB: makeD1(), CONFIGS: makeKv() });
        const res = await call(env, route, method === "POST" ? { method, json: {} } : { method });
        seen.push(res.status);
        assert.ok(
          [401, 403, 404, 405].includes(res.status),
          `${method} ${route} answered ${res.status} to an anonymous caller`
        );
      }
      assert.ok(
        seen.some((s) => s === 401 || s === 403),
        `${route} never answered 401/403 (got ${seen.join(", ")}): it may have no login check`
      );
    });
  }
});

describe("route access: nothing answers an anonymous empty request with a server error", () => {
  const open = Object.entries(MANIFEST).filter(([, cls]) => cls === "public" || cls === "integration");

  for (const [route, cls] of open) {
    it(`${cls} ${route}`, async () => {
      for (const method of ["GET", "POST"]) {
        const env = makeEnv({ DB: makeD1(), CONFIGS: makeKv() });
        const res = await call(env, route, method === "POST" ? { method, json: {} } : { method });
        // 503 is a provider that is not configured here (OAuth start routes).
        assert.ok(res.status < 500 || res.status === 503, `${method} ${route} answered ${res.status}`);
      }
    });
  }
});
