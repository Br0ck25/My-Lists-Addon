# Releases: going live one phase at a time

Before Release 1, the live site, mylistsaddon.com, ran the public repository, [Br0ck25/My-Lists](https://github.com/Br0ck25/My-Lists), at `b9c0a95`.

**Status**
- **Release 1** went live on 2026-09-29. The owner reports everything working.
- **Release 2** went live on 2026-09-29. The owner reports no issues.
- **Release 3** went live on 2026-09-29. Migrate Accounts reported: *695 accounts in table (695 D1, 658 KV, union 695). Reconciled ✓*.
- **Release 4** is live, and the list copy finished with 698 accounts and none failed (results under Release 4).
- **`FF_V2_LISTS_READ`** is on (2026-09-30). The owner reports everything looks the same.
- **Release 5** is live, and the history copy finished: 698 accounts, 45,734 plays, none fewer than before (results under Release 5). `FF_EVENT_TRACKING` stays off (see there).
- **Release 6** went live on 2026-09-30. The owner reports it looks good, and asked to carry on without waiting days between releases.
- **Release 7** (as 7b) went live on 2026-09-30, with the queue set up: *Round trip works: picked up after 6.3 s*, and every periodic job running with none failing (under Release 7).
- **Release 8** went live on 2026-09-30. The owner reports everything working, and asked for changes to the new interface and for five older bugs to be fixed: that is Release 9.
- **Release 9** went live on 2026-09-30. The owner found two problems, fixed in Release 9b (prepared, not yet live): the red x on a list card's poster opened the list instead of removing the title, and ticking *Enable media server user filtering* did not stick.
- **Release 9b** went live on 2026-09-30, followed by the sign-in sessions step (steps under Release 9b). The owner reports everything looks good.
- **Release 10** (Phase 7 so far, PR #9) went live on 2026-09-30. The owner does not want Cloudflare Access on `/admin`.
- **Release 11** went live on 2026-10-01 with migration `0020`, after the list copy's and the history copy's *Start over* (results under each). **`FF_V2_LISTS_ONLY` and `FF_EVENT_TRACKING` are both on** (2026-10-01, one-way: never delete either). The owner reports everything correct, and found one problem, fixed in Release 11b: a Search tile could show its poster and a "No poster" box under it.
- **Release 12** (prepared, not yet live; it includes 11b) answers the owner's review of the new interface before it goes to everyone, and fixes New on Streaming titles too new for TMDB (details under Release 12).
- **Release 13** is live: the owner added `FF_PROVIDER_BREAKER`, `FF_CHART_SNAPSHOTS` and `FF_NEW_UI`. It added the `FF_NEW_UI` switch, stronger hashing for recovery answers, and a daily backup that works. The owner dropped one-time recovery codes (D-31).
- **`main` at `a6785d6`** is live (2026-10-02 onward): other assistants finished P7-6 and Phases 8–10 and merged everything into `main`, and the Worker was renamed from `wako` to **`my-lists-addon`**. The owner also added `FF_SCROBBLE_ST_ONLY`. The review of that work (2026-10-04) found the admin counters writing nowhere anyone reads, blank badged posters, and a cleanup guide that would have deleted live data: Release 14 fixes them.
- **`shelf.shadow`** (sent 2026-10-04): last full comparison of 709 accounts, 20.36% different (Continue Watching 836 the same, 206 only in the old, 25 only in the new, 17 shows not known yet; Airing Next 212 / 15 / 22 / 3). Far above the 1% gate: **`FF_SHOW_SCHEDULE` stays off.**
- **Release 14** (as 14c) went live on 2026-10-04. The counts missing since 2 October were put back (the owner: *done and it worked*). 14 and 14b each failed on a rule of Analytics Engine's SQL (details under Release 14).
- **Release 15** (prepared 2026-10-04) — details under Release 15. Later on 2026-10-04 the owner's Check jobs still showed the comparison without reasons, so 15 was not yet running when that round finished.
- **Release 16** went live on 2026-10-04 (includes 15). **Compare shelves now** ran over 709 accounts: 19.42% different, with a reason for every difference (under Release 17).
- **Release 17** went live on 2026-10-04. Its comparison: 15.76% different, 9.22% leaving out `already-watched`; the 50 `other` were gone (the 200-show limit). Details under Release 18.
- **Release 18** went live on 2026-10-04. Its comparison over 744 accounts:
  - **verdict: 0 entries lost**, 5 shown at another episode, 45 added, and 156 old-list mistakes put right;
  - 15.79% different, and 4.66% leaving out old-list mistakes;
  - Continue Watching: 901 the same, 43 shows not known yet. Airing Next: 224 the same, 30 not known yet.

  The 35 accounts added since the last comparison are those `activity.copy-new` copied. The "not known yet" counts grew with them, because their shows are not in the schedule until `show.watchers` (daily) and `show.refresh` (hourly) reach them. Meanwhile the safety net keeps their entries.
- **`FF_SHOW_SCHEDULE` is on** (2026-10-04). The owner reports Continue Watching and Airing Next working correctly.
- **Release 19** went live on 2026-10-04. The owner reports it working correctly. It is the first stage of the sign-in move, and fixes pages that loaded with no scripts running after a reload. Details under Release 19.
- **Release 20** went live on 2026-10-05. The owner reports no issues. It is sign-in move stage 2, plus a daily check that each backup restores. Details under Release 20.
- **`FF_MATERIALIZER` and `FF_CANONICAL_IDS` are on** (2026-10-05, owner's screenshot). `INSTALL_MIGRATION_PERCENT` is `10`. `CF_ANALYTICS_TOKEN` and `FF_SCROBBLE_ST_ONLY` are gone; `CF_ANALYTICS_ACCOUNT_ID` is still set and no longer needed (only the one-time recovery used it).
- **`main`** is brought up to date by PR #12 (Releases 14–16), PR #13 (17–18), PR #14 (19) and PR #15 (20).
- **Release 21** went live on 2026-10-05. The owner reports everything looks good, and deleted the `FF_NEW_UI` variable. The classic page is retired, and the screens taken off the new interface are deleted. Details under Release 21.
- **Release 22** is live (the owner, 2026-10-06), and so is everything merged into `main` after it up to PR #21 (the UI consistency pass, Pictorium, RatingPosterDB, combined channels, the Ko-fi strip): `/admin` showed *Release 22 (build e9e1445b49)*, which is `main` at `b6c72a5`. Connect Trakt worked on 22, then the PIN / code window answered *Trakt is busy (rate limit)* every time: Release 23.
- **Release 23** went live on 2026-10-06. The owner reports Trakt connects again. Connect Trakt with a code asks Trakt from the browser. Details under Release 23. Merged into `main` by PR #26.
- **Compare shelves** (2026-10-06, before 23): 770 accounts, **0.00% different, 0 lost**. Continue Watching 954 the same and 26 shows not known yet; Airing Next 229 the same and 9 not known yet.
- **Release 24** went live on 2026-10-06. Its Compare shelves (770 accounts): 0.00% different, 0 lost. *Why not known yet*: Continue Watching movie-row 17, no-schedule-row 9; Airing Next no-schedule-row 9. Examples: Dark Matter, The Shield, Criminal Minds, The Agency filed as movies; Werewolf, Undead Unluck, Aoashi, Black Clover, Europe from Above, Planet Earth II with no schedule row.
- **Release 25** (2026-10-06): shows filed as movies are re-filed, and schedule rows are made hourly. Details under Release 25. Merged into `main` with Release 24 on the owner's go-ahead (2026-10-06); its Compare shelves check, about two hours after deploying, is still to come.
- **Release 25 worked** (2026-10-07). Its fix waited for `show.watchers`, whose next run had been booked on the old daily period (22 h). Once it ran, Compare shelves (770 accounts): **0.00% different, 0 lost, 0 shows not known yet** on both shelves.
- **`main` gained PR #29** (2026-10-07, another session): 14 audit fixes, merged without a release number. They ship as Release 26.
- **Release 26** went live on 2026-10-07. The owner reports it fine. PR #29's fixes, and a shortened job period applies at once. Details under Release 26. Merged into `main`.
- **Release 27** went live on 2026-10-07. The owner reports it looks good. The old Continue Watching and Airing Next background jobs pass over the accounts whose shelves come from the schedule. Details under Release 27. Merged into `main`.
- **`main` up to PR #37 is live** (2026-10-11, `/admin` showed *Release 27 (build d349e2f0ce)*): other sessions' Support Emails, badged posters as images, one-click Nuvio install, per-list shuffle, Watch History fixes. The owner set up the `EMAIL` and `IMAGES` bindings, migration 0021, and D1 read replication. `INSTALL_MIGRATION_PERCENT` is at 50 (118 moved, none removed). Saves that sent the Account Key: 51 that day, so the sunset waits.
- **Release 28 is live** (build d7bca701f6, 2026-10-11). **Merge duplicate titles ran:** 1,100 merged of 1,140 stubs; 39 TMDB did not answer for, 1 filed as the other kind. Details under Release 28.
- **Release 33 is live** (build 125fc325b2), and the duplicate clean-up is done (2026-10-11): its Merge took the last one (*Devil in the Family*). Check duplicate titles: 2 groups left (from 1,147), both an IMDb-only row plus an empty TMDB-only row TMDB does not link (*Top Boy*, *The Super Powers Team*), left on purpose; 31,411 titles; 1,691 not looked up; 0 IMDb only. The hourly `media.retry` merges new pairs of both kinds.
- **Release 32 is live** (build 0ddef4e435). Its Merge: 47 titles stored under their own name merged. Check duplicate titles after: 3 groups left (from 1,147), 31,412 titles, 1,692 not looked up. *Devil in the Family: The Fall of Ruby Franke* was skipped for the colon in its name (fixed in **Release 33**, build 125fc325b2). *Top Boy* (2019) and *The Super Powers Team: Galactic Guardians* (1985) are an IMDb-only row plus an empty TMDB-only row that TMDB does not link either way: left alone on purpose.
- **Release 31 is live** (build 678af55b84). Its Preview: 47 of 202 titles stored under their own name match exactly one title (155 match none, 0 more than one). Its Merge stopped on the first pair with *D1_TYPE_ERROR: Type 'undefined' not supported*: that pair's plays had moved, nothing else. **Release 32** (prepared, build 0ddef4e435) fixes it. Details under Release 32.
- **Release 29 is live** (build c82d81dc04, 2026-10-11). Its Preview: 0 more pairs; the 635 TMDB-only rows have no IMDb id at TMDB (631) or no other copy (4). Check duplicate titles after: 31,436 titles, 0 IMDb only, 1,739 not looked up; 50 name-and-year groups left, nearly all a full row plus a copy with neither id (another scheme, `alt_id`), most holding list entries or plays. The hourly `media.retry` merges new pairs, and the merge also takes rows marked looked up. Details under Release 29.
- (Release 28 history: an earlier build 927e912ba1 had only the count): *Check duplicate titles* and *Merge duplicate titles* on `/admin`, and `/admin` shows *Built <date> (build <stamp>)* in place of a release number.)
- **From Release 28 on there is no release number in the code.** `python build.py` fills in the build date (the day the code last changed) and the stamp; `/admin` shows both. Entries here keep a name for talking about them and give that date and stamp.
- **Cloudflare Workers Builds was connected to this repository** (found 2026-10-04). The owner reports the Worker it was connected to has since been deleted, and merging PR #12 started no build. Every push makes Cloudflare try to build the Worker from GitHub. On `main` it would deploy to production. So far every attempt has failed, so nothing has been deployed that way: `main` at `a6785d6` on 2026-10-03, and this branch's preview with *Authentication error*. The `wrangler.toml` guard (Release 14: `keep_vars`, the `DB_ACTIVITY` placeholder) keeps such a deploy from replacing the dashboard's settings. Deploying stays manual (pasting) unless the owner decides otherwise.
- **Backups work** (2026-10-04): the owner added the five GitHub secrets, and the first real backup ran (Actions run 37226668219). It copied both databases, encrypted: `my-lists-db` (9.3 MB, 709 accounts' settings, 1,147 lists, 53,082 list items) and `mylists-activity` (0.96 MB, 46,956 plays). From here it runs daily at 04:17 UTC.

The owner decided to release the new version **one phase at a time, straight to the live site**, with no separate test site. Each release waits until the one before it has run cleanly for at least a day.

---

## Add / Remove from Lists, collections and drag-and-drop fixes (built 2026-12-01, stamp 64b73426b4; prepared, not deployed)

- **The page no longer jumps to the top** when Add / Remove from Lists closes. Giving focus back to the control that opened it scrolled the page to that control; it now gives focus back without scrolling.
- **A list shows once** in Add / Remove from Lists, even if the page holds two rows for the same list.
- **A new list no longer starts with a title in it.** The title last opened in Add / Remove from Lists stayed remembered and was added to the next list made from the Lists tab. It is now only carried over by "+ Create New List" inside the dialog.
- **Dragging is smooth.** The card follows the pointer, the others slide aside, a grid no longer throws the card to the start of a row when the pointer is over its own slot, and a finger dragging a card no longer scrolls the page.
- **Lists inside a collection folder can be dragged** into a new order (View Lists), like the folders. The order is what is sent to Nuvio.
- **A list in a collection folder follows the list.** Lists picked from this browser went in as the items on the day they were picked, with nothing naming the list. They are now named, so titles added or removed reach Nuvio. **Existing collections need one Update Nuvio** to pick this up. The folder's poster strip on the website also shows the list as it is now.
- **Not changed:** a Nuvio collection showing "Movies"/"Series" instead of the list name. The server sends the list name both on the folder source and as the catalog name in the manifest (checked by reading the manifest a collection produces), so the cause is not found; it needs a screenshot or the collection's JSON from Nuvio.

## My Channels play on a paired Nuvio TV (built 2026-11-16, stamp f6e57cc1ef; prepared, not deployed)

Owner report (2026-11-16): the Nuvio TV Launcher listed no programmes for the account's own channels (Avatar, Saturday Classics Cartoons, The Complete Arrowverse Timeline). Since pairing hands a TV a secret install token (SEC-01/02), the TV asks for schedules and channel catalogs with that token. Those two routes found the channel's account by comparing the token to `installs.token_hash`, which holds only its hash, so they found no account: every channel came back `missing` and its catalog empty. By username they worked, and the sync answer itself already listed the channels.
- One lookup (`channelOwnerUsername`, `70_stremio-routes.js`) now also recognises a secret install token by its hash, in both its forms (`/i/<token>/` and the bare token), and only while the install is not revoked. It serves `GET /api/nuvio-tv/schedules/<token>`, `/api/nuvio-tv/schedule/<token>/<id>` and `/i/<token>/tv/catalog/<type>/channel_<id>.json`.
- The channels do not need to be in the account's catalogs: the launcher reads them from My Channels through the sync answer.
- A plain addon link (`/<id>/manifest.json`) given to the launcher without pairing counts as the account on all three routes when the link proves it, the way the manifest route accepts it: saved while signed in (the `ownerId` stamp, checked against the account's creation time so a reused id does not count) or carrying the account's key or owner stamp. Before, the sync answer found the account by such a link but the schedules and the channel catalog did not. A link saved signed out proves no account and still gets the 28 presets: anyone can make a link that only names an account, so it cannot read that account's channels. The owner's link `i872xonFrpCI` is such a link (checked on production 2026-11-16): save a new link while signed in, or pair the TV.
- Test: `tests/nuvio-tv-device-channels.test.mjs`.

## Finale badges back on shows in the middle of their season (built 2026-11-15, stamp cdbd71e3dd; prepared, not deployed)

Owner report (2026-11-15): the "Finale: <date>" badge was missing on the Lists tab for FBI, Tulsa King, Dexter: Resurrection and others. Since `FF_SHOW_SCHEDULE` went on (2026-10-04), Continue Watching and Airing Next come from `show_schedule`, and `show.refresh` only knew the finale's date when the finale was the next or the last aired episode. TMDB's show answer gives a season's episode count but no dates.
- `show.refresh` now reads the season's episode list when an episode between the premiere and the finale is next (one more TMDB call for those shows only, as the older path did), and stores the finale's date. A failed read leaves no date, never a wrong one. Badges come back as each show's next refresh runs (within about 6 hours, no action needed).
- Continue Watching now carries the air time of the scheduled next episode itself; it used to borrow it from Airing Next, so a show removed there showed the date without the hour.
- Test: `tests/show-finale-date.test.mjs`.

## Nuvio pulls only what changed, stores positions, mirrors deletions (built 2026-11-09, stamp ; prepared, not deployed)

From the Nuvio API document (v1.3). Before this, every Nuvio pull re-read the whole watch history and all progress, and read progress with a paging header the document does not describe. Now:
- The first pull of a profile still reads everything, but first asks Nuvio for its current history and progress event numbers, so nothing changed during the read is missed. They are kept with the profile's sync state.
- Every later pull asks Nuvio only for events after those numbers (`sync_pull_watched_items_delta`, `sync_pull_watch_progress_delta`). A profile with nothing new costs four small calls.
- **Sync now with Force**, choosing another profile, or any failure of the change feed reads everything again, so a bad cursor repairs itself.
- A progress entry deleted in Nuvio clears the Continue Watching point here only if it was that same episode or movie.
- A watched item deleted in Nuvio does **not** delete the play here (history is merge-only, as for two-way sync). Owner decision pending: say if it should.
- Fixed on the way: a movie with an older watched play lost its Continue Watching point even when the resume was newer (`applyMediaAppRecords`).
- **Positions are now stored.** New activity migration **A0003** (`watch_positions`, `watch_events_removed`): one resume point (position and length, in milliseconds) per title and source. Nuvio's progress fills it. Without A0003 nothing else changes and mirroring cannot be turned on.
- **Mirror deletions** (Settings, Nuvio; off by default, kept in the sync state, not a column). On: a watched title deleted in Nuvio is deleted here, but only deletions from now on, never from a full read; a play another app also reported is kept and only Nuvio's claim on it goes; each removed play is copied aside and **Restore removed plays** (or `POST /api/connections/nuvio/restore-removed`) brings them back for 30 days, then they are purged. A progress entry deleted in Nuvio also clears its stored position.
- **Positions come from three more places** (`src/api/64_media-positions.js`), stored the same way: **Plex** (`Metadata.viewOffset` and `duration`, also on a pause, which is not recorded as a play), **Jellyfin and Emby** (`PlaybackPositionTicks`/`PositionTicks` and `RunTimeTicks`, ticks of 100 ns), and **Trakt** (`/sync/playback`: progress percent times the runtime that `extended=full` adds). No length means no position, under 2% in is ignored, 90% or more clears the title's point. The field names are the ones each service documents; **none was checked against a live server or Trakt account**, so look at Settings after the first real play (a Jellyfin webhook template has to include the position and runtime fields).
- **Positions go to Nuvio** (behind `FF_MEDIA_APP_PUSH` and the Two-way sync toggle): only positions from a source other than Nuvio, only part way through, and only when Nuvio has nothing as new or newer for that title and episode, because a progress push replaces what Nuvio holds. Trakt's playback list is read only while that toggle is on, at each Nuvio sync.
- **Nuvio rate limits and errors:** a 429 from Nuvio is waited out (its Retry-After, else 0.4, 0.8, 1.6 s, at most 3 s each) and tried again up to 3 times, writes included, since a refused request was not applied. A 429 that persists, a 409 or a 422 now show a plain message on the Nuvio settings card (the job still retries) instead of "Nuvio answered 429".
- **Disconnecting Nuvio signs out at Nuvio** (`POST /auth/v1/logout` with the stored token). If that fails the account is still disconnected here.
- **Nuvio's own counts on the settings card:** after each completed pull, `get_sync_overview` is read once and the chosen profile's library, in-progress, watched and addon counts are kept with the last result and shown ("Nuvio holds 42 library items, 150 progress records, ..."; Nuvio keeps a progress record for finished titles and for each episode, so this is more than the Continue Watching tiles). If that call fails the card simply omits them.
- **A failed Nuvio read asks Nuvio's health check** (`/functions/v1/health-check`, no sign-in needed) and says "Nuvio is down right now" or "is having problems" when it is, instead of a bare status. Never asked when a sync works.
- **Check home settings (Settings, Nuvio card):** a read-only button that shows, for your chosen profile, what Nuvio holds under each home catalog platform, `tv` and `home_catalog_shared` (key names and sizes only), and which one this site writes. It exists to settle from a real account whether `home_catalog_shared` is what Nuvio's apps read (the API document only describes `tv`). `GET /api/connections/nuvio/home-settings-check`; it writes nothing. For the shared home rows it also counts `items_hidden`, this site's collection rows shown and hidden (`my_collection_rows_shown/hidden`) and `collection_tiles` (the collection itself, which "Hide collection catalogs" does not hide).
- **Run migration A0003 on every activity database before deploying** (`npx wrangler d1 execute mylists-activity --remote --file=./migrations/activity/A0003_watch_positions.sql`). Safe to run twice. Not tested against a live Nuvio account.

## Stremio: busy and error messages, Add to Stremio, remove one episode, positions (built 2026-11-09, stamp ; prepared, not deployed)

From a read of Stremio's client library (`Stremio/stremio-api-client`) and the addon SDK. None of the request or reply shapes was checked against a live Stremio account.
- **Rate limits and errors:** a 429 from api.strem.io is waited out and retried (3 times, Retry-After or 0.4/0.8/1.6 s), and a persistent 429 or a 5xx shows "Stremio is busy" or "Stremio had a problem (503)" on the Stremio card instead of a bare status.
- **Add to Stremio** (Settings, Stremio card; shown only when `FF_MEDIA_APP_PUSH` is on): `POST /api/connections/stremio/install-addon` asks Stremio to add this site's addon from its manifest URL (`addonCollectionGet` with `addFromURL`, as the client library does) so people whose device cannot open the `stremio://` link can install from the page. It **never calls `addonCollectionSet`**, which replaces the whole addon collection: the collection is read first (a reply that cannot be read stops everything), the addon is added by URL, and success is reported only if it is in the returned list. Only this site's own manifest links are accepted (no query, no other origin). The `addFromURL` behaviour is inferred from the client's code: check it first on a real account.
- **Positions go to Stremio** (behind `FF_MEDIA_APP_PUSH` and the Two-way sync toggle): a position from any app but Stremio (Nuvio, Plex, Jellyfin, Emby, Trakt) is written on that title's library item as Stremio's resume point (`state.timeOffset`, `duration`, `lastWatched`, and `video_id` for a show) so Continue Watching resumes there. Nothing else on the item changes (not the watched bitfield or counts). Only part way through (90% or more is a finished play), only titles already in the library, and only when the item's `lastWatched` is older than the position, so a resume point Stremio holds that is as new or newer is never replaced. It keeps its own place in the sync state (`positionsPushedAt`), separate from Nuvio's `pushed_at`. Trakt's playback list is now read at each Nuvio **and** Stremio sync while the toggle is on. The `timeOffset`/`duration`/`video_id` field names are the ones Stremio's own library items carry (we already read them); writing them was **not checked against a live account**.
- **Remove one episode** from Stremio's Watch History (the ✕ on a Stremio Episodes tile): reads the show's episode list (Cinemeta), clears that episode's bit in the watched bitfield and writes the item back with nothing else changed. If the episode list or the anchor episode cannot be read, nothing is written.

## Add a whole season to Nuvio or Stremio Watch History (built 2026-11-10, stamp ; prepared, not deployed)
- On an app Watch History page, Add title for a show now takes a season; leave Episode empty to add every episode of that season in one push (episode numbers come from /api/show-episodes). With an episode number it adds that one episode as before.
- The add code moved to src/api/61_media-app-add-history.js.

## Nuvio: movies no longer saved as shows; removal works for them (built 2026-11-10, stamp ; prepared, not deployed)
- A Nuvio row that says `movie` stays a movie even when it carries season/episode numbers (it used to become a show).
- Removing a title from Nuvio/Stremio Watch History no longer refuses with "Choose the matching movie or show." when the page showed a film as a show; the IMDb id decides.
- Titles already saved as shows are not repaired by this change.

## Addon version 1.5.8 (built 2026-11-10, stamp ; prepared, not deployed)

The addon's version (`ADDON_VERSION`, `src/core/00_constants.js`) goes from 1.5.7 to 1.5.8. It is the `version` in every addon manifest, so Stremio and Nuvio see a newer addon, and it is part of the `User-Agent` the Worker sends to Trakt, Simkl and the other services it calls. This is the first version number since the Nuvio and Stremio integration work: the change feed, stored playback positions, mirror deletions, the Episodes pill and per-episode removal, Stremio's Add to Stremio and position push, the connected-Stremio skip for Auto-track pings, and the comment-free page scripts (see the entries below). Nothing else changed.

## Auto-track playback: skipped for a connected Stremio; clearer wording (built 2026-11-09, stamp ; prepared, not deployed)

The Auto-track playback toggle (the subtitles ping, `src/api/63_subtitles-track.js`) marks a title watched when playback *starts*, so something begun and abandoned counted as watched. It is now **skipped for Stremio when the Stremio account is connected, its sign-in works and its pull is on** (`src/api/61_media-app-skip.js`): the sync brings in the real watch dates and resume points instead. Plays from Stremio then show after the next sync (up to an hour) instead of instantly. Nuvio's pings were already skipped. A ping from Wako or any other app, or from Stremio when nothing is syncing (not connected, pull off, sign-in needing renewal), is recorded as before, and so is one from a client not recognised as Stremio (recognition is by user agent, so when unsure the play is recorded: a duplicate is merged by the six-hour rule, a missing play would be lost). The diagnostics line says "skipped (Stremio is connected and syncing your real watch history)". The toggle's text now says what it is for (apps we cannot read history from) and that it is not used for Nuvio or a connected Stremio.

## The shipped JavaScript is sent without comments (built 2026-11-09, stamp ; prepared, not deployed)

The page's two script files, `/app.js` and `/app-features.js`, carried every comment from the sources to every visitor: about a quarter of the code. They are now stripped as the bundles are first built in each Worker isolate (`src/core/05_js-comment-strip.js`, called from `splitAppBundle`). The sources keep all their comments; only what is sent changes.
- Compressed size: `/app-features.js` 424,716 -> 284,490 bytes (-33%), `/app.js` 136,144 -> 108,150 (-21%), about 168 KB less per first visit. The asset-size baselines in `tests/asset-size-budget.json` were lowered to match, so the budget has real headroom again.
- It reads the code the way a browser does (strings, template literals and their `${ }` code, regular expressions versus division), and changes nothing else: no renaming, no whitespace squeezing. `tests/strip-js-comments.test.mjs` has unit cases and then parses both real bundles before and after with Node's own parser (acorn, through `--expose-internals`, in `tests/tools/compare-js-ast.cjs`) and requires identical syntax trees, so a stripped bundle that differs in anything but comments fails the build.
- Cost: about 55-85 ms of CPU, once per isolate, when the bundle is first built (the page render already builds the same 1.6 MB). The file hashes change, so every visitor fetches the new files once.
- When debugging the live site, the served file has no comments: read the sources in `src/`.

## Episodes pill on Watch History (built 2026-11-09, stamp ; prepared, not deployed)

Your request: a way to see the episodes watched on the Nuvio Watch History page, and the same pill instead of the checkbox on the main Watch History.
- **Nuvio and Stremio Watch History** (Lists, My Lists): a fourth pill, **Episodes**, beside Shows. It lists every watched episode as its own tile, "Show S02E01" with the episode's title under it, no movies, newest first. The page kept one tile per show before (the same list feeds the Stremio and Nuvio catalogs, so that did not change); the episodes come from a new list, `autotrack:<app>-watch-episodes:...`, owner only like the others. On Nuvio's Episodes list each tile has a ✕ that removes **only that episode**: its watched row in Nuvio (`sync_delete_watched_items` with the season and episode) and its plays here, leaving the show's other episodes and its Continue Watching point alone (`POST /api/connections/<app>/remove` now takes an optional `season` and `episode`, for Watch History only; a season without an episode, or either for Continue Watching, is refused with 400). Stremio's Episodes list has the same ✕ (see the Stremio entry above).
- **Main Watch History:** the checkbox "Shows instead of episodes" is gone. Pills are **All** (movies and every episode, as before), **Movies**, **Shows** (one tile per show, with its episode count: what the checkbox did) and **Episodes** (every episode, no movies: what Shows used to show). The stored checkbox setting is no longer read. Someone who had the checkbox on loses "movies and shows grouped together" on All.
- UI contract run (`tests/ui-contract.mjs`) was not possible here: Playwright is not installed.

## Frontend audit fixes UI-01 to UI-18 (built 2026-11-04, stamp a4b163e906; prepared, not deployed)

From `docs/audits/2026-11-03-frontend.md`. What people will notice:

- **Errors are visible again.** "Could Not Save List" and the other error messages open on top of the pop-up form instead of behind it (UI-01). A form opened from a dialog, such as the Trakt PIN form after its alert, also comes up on top.
- **Dead links say so.** A deleted channel link no longer shows a made-up channel with "+ Add"; an unreadable `/lists/...` address goes back to Discover with a message instead of "Loading…" for ever; a dead shared list or unknown address in a browser gets a small page with a link home instead of raw text (UI-06, UI-07). Apps and feeds keep their JSON.
- **Red and orange buttons are readable** in light and dark mode, including pressed, and the `+ Add` and `Remove` pills (UI-10).
- **A half-built channel survives a reload**, kept per account in this browser; signed out, the channel builder is not opened (UI-04). A remembered sub-tab the page no longer knows no longer blanks Discover, Catalogs or Channels (UI-02). Signing out or in on one tab updates the other tabs (UI-05).
- **Smaller:** Generate Install Link cannot be pressed twice (UI-08); a failed catalog preview says "Could not load this catalog." with a Retry button (UI-03); help text names the real "Refresh" button and the Connected Services section (UI-09, UI-16); heart buttons and the webhook box have names for screen readers (UI-11); the ticked pill is centred in its row on a phone (UI-12); the Guide no longer scrolls sideways (UI-13); bigger tap areas for the icon buttons and "See All" (UI-17); colours, "…" and the "See All" links written from scripts follow the design rules (UI-14); the Guide and FAQ name the site they are served from (UI-18).
- **Not changed:** the shutdown wording about the public site (D-35) is still there; the owner said the site is not shutting down and asked for that as a separate change. UI-15 was accepted as it is.

---

## Nuvio home rows stay hidden after Update Nuvio (built 2026-11-03, stamp 73c3ca07ab)

Your request of 2026-11-03 (`docs/features/2026-11-03-nuvio-home-hide.md`). Before this, **Hide collection catalogs on Nuvio home** only applied to the first sync. A list added to the collection later and sent with **Update Nuvio** appeared on the Nuvio home screen anyway.

- **Each synced collection now remembers the choice** made in the Sync to Nuvio window. **Update Nuvio**, for the whole collection or one folder, applies it again, so lists added later follow it.
- **Edit collection** on a synced collection has the same toggle, so the choice can be changed later. It takes effect at the next Update Nuvio. Turning it off shows the rows again. The window's button now says **Save** instead of **Save name**, because it saves both.
- **Nothing changes until someone uses it.** The toggle is still off by default for new syncs. Collections synced before this change, or synced with the toggle off, are left as they are on Nuvio's home screen until the toggle is turned on. Stremio, Wako and the regular My Lists home rows are not affected.

---

## Anonymous likes are removed (built 2026-11-03, stamp 72bd529dd9)

Your decision of 2026-11-02 (D-37, replaces D-9): the likes people cast while signed out, before D-6, are deleted, and every like total goes down by the votes removed. Each total then equals the signed-in likes behind it.

- **Some lists, outside lists and channels will show fewer likes**, and some may move in the "popular" and "liked" orders. That is expected. Channel "added" counts, the lists and channels themselves, and every signed-in like are untouched.
- **Nothing happens until you run it.** New admin call `/admin/api/anonymous-likes-purge`: a count first (the default), then a confirmed delete, in batches. Steps are in `docs/OPERATIONS.md` §33 ("Removing the old anonymous likes"). Running it again changes nothing, and it can be re-run after a failure part-way without lowering any total twice.
- A signed-out visitor still gets "sign in to like" and nothing is stored for them. The IP-based voter id is no longer made anywhere, and the optional `LIKE_VOTER_PEPPER` setting from the earlier security entry is gone.

---

## Security fixes from the audit (built 2026-11-02, stamp ee72a94a44)

Plain words, from `docs/SECURITY_AUDIT_PLAN.md`. Nobody is signed out and nothing changes on screen unless you turn `FF_FORGET_KEY` on. Every new secret is optional, and each fix works the old way until you do its step (`docs/OPERATIONS.md` §33 has the exact steps).

- **Forgot-username no longer keeps a fast fingerprint of every Account Key (SEC-01).** With `LOOKUP_PEPPER` set, the unsalted copy is not written, an account's old copy is removed when it next signs in, and a new admin call (`/admin/api/key-lookup-cleanup`, a count first, then a confirmed delete) clears the old copies for accounts that already have the new one.
- **Trakt, MDBList, Simkl and TMDB keys saved by cloud sync are encrypted at rest (SEC-02)** when `TOKEN_ENCRYPTION_KEY` is set. The page receives exactly what it did before; an old plain copy is encrypted the next time that account saves.
- **Media-server webhook tokens are stored hashed and encrypted (SEC-04).** New **migration `0024_scrobble_token_hash.sql`** (apply it in the D1 Console before or after deploying; the Worker works either way). Webhook URLs keep working; Settings still shows the URL.
- **The webhook endpoint is limited (SEC-07):** 413 for a body over 8 MB, 429 after 30 wrong tokens in 10 minutes from one address. A correct token is never limited.
- **Old sessions are deleted (SEC-06):** a new daily job removes sign-in sessions that expired or were revoked more than a week ago.
- **Signed-out like voter ids (SEC-05).** An optional `LIKE_VOTER_PEPPER` setting was built first and then removed: you decided to delete the old anonymous likes instead. See the next entry.
- **Shared channel images must be https (SEC-08, your decision).** Any https host works (Imgur and the like). An `http://` image is dropped and the channel's generated poster is used; the logo box in the channel builder now says so.
- **Sessions renew while they are used (SEC-03, step 0).** Every 5 minutes of use pushes the 30 days forward and re-sends the cookie, so someone who visits regularly is never signed out. Away for 30 days, signed out, or revoked still ends it.
- **The browser can forget the Account Key (SEC-03, your decision), behind `FF_FORGET_KEY`, off by default.** When on, after sign-in the page shows the key once ("Keep your Account Key safe"), and after *I have saved it* removes it from the browser; the session cookie signs everything from then on. When the session ends, the Login box opens with the username filled in. Try it on your own account before leaving it on.
- **Dependabot (SEC-10)** was already set up for the GitHub Actions; nothing to do. SEC-09 is your checklist (Cloudflare and GitHub settings).

New optional setting: `FF_FORGET_KEY`. New migration: `0024`. New admin calls: `/admin/api/key-lookup-cleanup`, `/admin/api/anonymous-likes-purge`. New daily job: `sessions.purge`.

---

## Trakt Continue Watching: the website list and the Stremio/Nuvio shelf now agree (built 2026-11-02, stamp eb36cbf5de)

What you will notice, in plain words (owner decisions of 2026-11-02, CQ-04):

- **Website list (Settings > My Lists > Trakt Continue Watching):** a paused episode is now filed under its show, the same as in Stremio/Nuvio, even when Trakt gives that episode its own IMDB id. A show Trakt pauses under an upper-case or differently written id (or only matched by its slug) no longer shows up twice, once as the paused episode and once as a "next episode".
- **Both lists now look at your 40 most recently watched shows** for a "next episode" row. The Stremio/Nuvio shelf used to look at 15, so a heavy watcher may see more rows there. Each show costs Trakt one request, so if Trakt ever starts refusing requests (429 or Cloudflare 1015), lower `TRAKT_CONTINUE_NEXT_EPISODE_SHOWS` in `src/core/00_constants.js`. That change is its own commit and can be reverted alone.
- **Kept as is:** a show Trakt knows only by its Trakt id still appears in the website list but not in the Stremio/Nuvio shelf (Stremio cannot open it). A test now pins this on purpose.
- **Proof:** `tests/continue-watching-parity.test.mjs` has no open differences left; each fix was written as a failing test first. The ~2,900 replay requests and 93 Trakt header captures are byte-identical before and after.

## Internal tidy-up of long function inputs (built 2026-11-02, stamp 5506978fac)

No change for users. This is CQ-20.

- **Internal tidy-up, no change for users:** 21 helper functions in the API routes took between 9 and 35 separate inputs in a fixed order, which made them easy to mix up and hard to read. Each now takes the same values as one named group, so a call reads like `stremioCatalogRowFetch(env, ctx, { url, config, type, ... })`. Nothing else was touched. The file `src/core/03_trakt-headers.js` was also renamed to `81_trakt-headers.js` so that no two source files share a number.
- **Proof:** the same ~2,900 requests used for the route split (152 + 261 + 1,230 + 1,299) and the 93 captured Trakt requests gave byte-identical answers and left the same stored data before and after every change.

## One Trakt header helper, and a check that the two "continue watching" lists agree (built 2026-11-02, stamp d8334b8811)

No change for users. Two tidy-ups.

- **One place writes the Trakt request headers.** 30 of the 36 hand-written copies now call `traktHeaders(token, key)`, so a future change to the headers (a new version, a new User-Agent) is made once. What Trakt receives is unchanged. Six were left alone on purpose: the web sign-in step and two username lookups (they send `my-list-addon/1.4`, and one adds `Accept`), the Delete List call (sends no Content-Type), the provider-check and token-refresh calls in the connections code (they take the User-Agent from a local variable). The browser-side copy in the page code is also separate.
- **A new test compares the two "continue watching" lists.** The Stremio/Nuvio shelf and the "Trakt Continue Watching" list on the website are built by two separate pieces of code. The test gives both the same Trakt answers. They agree on the basics (paused episodes and movies, hidden shows left out, next episode of a started show, not-yet-aired episodes). They differ in four edge cases, now recorded in the test as "to do" so the owner can decide which side is right; nothing was changed.

## Safer checks and pinned CI tools (built 2026-11-02, stamp a3fee60b71)

No change for users. Two safety improvements to the build checks.

- **The "does every name exist" check is stricter.** It used to let a missing name through if the same name existed somewhere else in the code, which is how a moved function that lost one of its inputs could slip past the quick check. It now only accepts names that are really global, and it has its own tests. The real code passes with nothing flagged, and removing one input from a real function now makes the quick check fail.
- **CI tools are pinned.** The GitHub Actions the checks use are now locked to exact versions (not just "version 4"), so a changed upstream action cannot alter our checks unnoticed. Dependabot still proposes updates.

## Internal tidy-up of the remaining routes (built 2026-11-02, stamp a3fee60b71)

No change for users. This finishes CQ-01 (splitting the huge `handleFetch` function into smaller files): the routes that were still inside it have moved out.

- **Internal tidy-up, no change for users:** everything the Stremio, Nuvio and Wako apps call (install links, catalog rows, details, the playback ping, the media-server webhook), the web app's pages and images, public lists and channels, the Trakt, MDBList, Simkl and TMDB sign-in and list routes, feedback, saving and liking lists, sign-in sessions and the admin sign-in now each live in their own small, numbered file. The big function that used to hold all of them (about 9,400 lines) is now 227 lines: it only does the checks every request needs and then asks each group in turn, in the same order as before.
- **Proof:** the same 1,299 requests to those routes (every kind of install link, catalog row, poster and OAuth step, with signed-in, signed-out, wrong-input and unknown-path cases, plus the earlier 1,230 + 152 + 261 for account, sign-in and admin routes) gave byte-identical answers, headers, outgoing provider calls and stored data before and after every step. Catalog rows read the same amount from storage as before.

## Internal tidy-up of account routes (built 2026-11-02, stamp 5377ccd95f)

No change for users. This is the fourth step of CQ-01 (splitting the huge `handleFetch` function into smaller files).

- **Internal tidy-up, no change for users:** the account routes under `/api/creator/` (23 of them: sign-up and sign-in checks, forgotten username and key reset, scrobble token, your lists and list saving, reordering and deleting, account reset and delete, and all the sync routes for tracking, presets, channels, likes and sharing) moved out of `handleFetch` into `src/api/67_creator-api-routes.js`, `src/api/68_creator-api-account-and-save-routes.js` and `src/api/69_creator-api-sync-routes.js`, one function per route, with the same sign-in checks and the same "someone else saved first" protections in the same order. A few very long routes were cut into smaller steps, still run in the same order. `handleFetch` went from 12,389 to 9,407 lines.
- **Proof:** the same 1,230 requests to those routes (signed out, wrong key, right key, signed-in session, saves including an out-of-date save, reset and delete of throwaway accounts, unknown paths and wrong methods) gave the same answers and left the same stored data as the code from before this step, and the same after each of the three moves. The earlier 152-request and 261-request checks also still match.

## Plex/Jellyfin/Emby user filter fix, and admin routes tidied (built 2026-11-02, stamp df3fdc41f0)

- **Fix you can see:** if you set the scrobble webhook to accept only some Plex/Jellyfin/Emby users (or to block pings with no username), a ping from someone not on the list used to make the server answer with an error (500). It now answers "ignored" as intended, and the ignored ping shows in the account's last-ping details. Pings from allowed users behave exactly as before. A new test (`tests/scrobble-user-filter.test.mjs`) covers both cases and failed with the 500 before the fix.
- **Internal tidy-up, no change for users:** the admin dashboard's `/admin/api/` routes (38 of them: creators, trending, search index, creator lists, channels, feedback, support emails, analytics, support goal, site notice, New on Streaming, channel presets, sessions and audit log) moved out of `handleFetch` into `src/admin/65_admin-api-routes.js` and `src/admin/66_admin-api-feedback-and-tools-routes.js`, one function per route, with the same checks in the same order. `handleFetch` went from 14,211 to 12,389 lines. Proof: the same 257 admin requests (signed out, wrong cookie, signed in) gave the same answers and left the same stored data before and after each of the three moves.

## Internal tidy-up: three big pieces moved out of the main request function (built 2026-11-02, stamp c2a64453fb)

No change for users. This is the first step of CQ-01 (splitting the huge `handleFetch` function into smaller files).

- **Three pieces moved to their own files, unchanged:** the check that a request really comes from a signed-in creator (`src/api/62_creator-auth.js`), the Stremio/Nuvio "this just started playing" ping (`src/api/63_subtitles-track.js`), and the Plex/Jellyfin/Emby webhook (`src/api/64_media-server-scrobble.js`). `handleFetch` is about 1,300 lines shorter (15,494 to 14,211).
- **How I proved nothing changed:** before and after each move I sent the same 120 requests (creator sign-in with a key and with a session, wrong keys, the too-many-attempts block, playback pings, every webhook form including the retired ones) and compared the answer and everything stored. All identical. The full test run passes except the known cold-catalog timing test.
- **One old bug found and left alone on purpose:** when a webhook ping is turned away by the "only these Plex/Jellyfin users" filter, the server answers with an error (500) instead of the intended "ignored" reply. It was like that before this change. Say the word and I will fix it separately.

## Poster "AIRED" badge, blank Nuvio collection names, matching Cloudflare date (built 2026-11-02, stamp 70d3a6e9b3)

Three owner decisions from 2026-11-02.

- **Posters in Stremio and Nuvio now say AIRED for a day that has already passed** (they used to say TODAY, which was wrong). Today still says TODAY and tomorrow TOMORROW. A season-finale poster for a past date reads "FINALE: AIRED". The web page is unchanged on purpose: it still shows nothing for a past date.
- **A Nuvio collection whose name is only "(Movies)" or similar is now called "My Lists Collections"**, the same as the web page already did, instead of getting an empty name.
- **The Cloudflare runtime date in the repo files is now 2026-07-27**, the same as production. Staging and self-hosted copies move up to it. I checked every Cloudflare change between the two dates against what the code uses; none affects us (list in `docs/OPERATIONS.md`, section 32). Staging reads its date from the dashboard, so set it to 2026-07-27 there too and run the deploy checklist.
- **How I proved the first two:** the new tests failed before each change and pass after.

## Size rule for functions and files (built 2026-11-02, stamp 4fe457f88f)

From `docs/CODE_QUALITY_AUDIT.md` (CQ-18). Nothing you see on the site changes.

- **New code may not grow big.** A new function over 150 lines, or a new source file over 3,000 lines, now fails the tests (`tests/size-budget.test.mjs`).
- **The things already over the limit are listed, not fixed** (`tests/size-budget.json`: 30 functions and 15 files, `handleFetch` is the biggest). Each may only get smaller: if one grows the test fails, and when one drops under the limit the test asks you to remove it from the list. `node tests/size-budget.test.mjs --update` lowers the numbers for you but never raises one.
- **How I proved it works:** I added a 160-line function and the test failed; I added one line to `handleFetch` and it failed; both were reverted.

## Wizard route removed, twin-function guard, shared Trakt helper (built 2026-11-02, stamp 4fe457f88f)

From `docs/CODE_QUALITY_AUDIT.md` (CQ-08 finish, CQ-03, CQ-04 step 1); each is one commit. Nothing you see on the site changes.

- **The last piece of the old catalog list wizard is gone.** The server address `/api/wizard-channel-shows` had no caller left, so it was removed with its entry in the route list, because the feature was deleted at your request.
- **A new test keeps the page and the server in step** (`tests/server-client-parity.test.mjs`). Ten rules exist twice, once in the server and once in the page: the adult filter, safe poster address, "has this episode aired", generic episode titles, air-date badge, three Nuvio collection helpers, the collection-id check and public channel rows. The test feeds both copies the same inputs and fails if they differ. Each copy now has a one-line "Twin of" note. I proved the test works by breaking one copy three times and watching it fail.
- **Seven places where the two copies already disagree** are marked "todo" in that test and were not fixed (they need your decision). They are listed in the commit message and in the report.
- **The theme toggle** exists twice too, but in two different pages (the main app and the guide), so one does not override the other.
- **Trakt "hidden show" check now lives in one place** (`traktIsHiddenShow`), used by both Continue Watching and the private-lists route. It has its own small test.


## Code clean-up: dead code removed, notes corrected (built 2026-11-02, stamp 14ed796970)

From `docs/CODE_QUALITY_AUDIT.md` (CQ-06, CQ-07, CQ-08, CQ-11, CQ-12); each is one commit. Nothing you see on the site changes.

- **The old catalog "Quick List Wizard" code is gone** (CQ-08), as you asked. It had no screen left. Its tests were removed with it because the feature was deleted, not to get the tests green. The server address it called (`/api/wizard-channel-shows`) is still there; it was not part of this job.
- **Three tiny pass-through functions removed** (CQ-06, CQ-07): `escapeHtmlSupport`, `loadPremadeCollectionsBtn` and `onCollectionsSearchKey`. Each only called another function, and nothing else used them.
- **Notes and comments corrected** (CQ-11, CQ-12): the AI instructions now all say to check work with `bash verify.sh -q`, the file range is `00_` to `61_`, and a stale "27 sources" count and a leftover `/mnt/project` hint were fixed.
- **Checked, no change needed** (CQ-16 follow-up): the Most Watched chart's "today" check already uses the New York date, so it is not affected by the clock-change problem.

## Day counts on clock-change days, and where the Account Key comes from (built 2026-11-02, stamp 524aaa0a8d)

From `docs/CODE_QUALITY_AUDIT.md` (CQ-16 and CQ-17, steps 1 to 3); each step is one commit.

- **"N days ago" is now right on the two days a year the clocks change** (CQ-16). On those days one date was shown twice and another was skipped, so the /admin day-by-day table, the 7-day Account Key total, the API-use totals and the Most Watched windows could be off. Nothing else changes on other days.
- **The Account Key counter now says where the key came from** (CQ-17). The total is unchanged, so the history still compares. Each request is also counted by path and by reason: no session, a session for another account, a session for the same account sent together with the key (this one should fall to about 0), or an install-link save.
- **/admin, Creators tab:** the label now reads "Requests that sent the Account Key today" (it counted more than saves), and a new "Where the key came from (7 days)" section lists the reasons and the paths. Read it for a week after the deploy: a lot of "No session" on `/api/creator/sync/` means old open tabs or blocked browser storage; a path no page uses means an outside caller.
- **Making an install link with a personal shelf is now signed by the sign-in session** when there is one, so it no longer counts as an Account Key use. The key is still checked (a wrong one is still refused) and still stored in the link, because playback tracking on those links needs it. These checks are counted apart as "Install-link save".

## Repo layout (2026-11-02, no code change)

- The 62 numbered sources and `header.js` moved into `src/` in groups: `core`, `admin`, `catalog`, `page`, `client`, `api`, `data`, `jobs`. `build.py` orders by the `NN_` prefix, not the folder, and the built Worker is byte-identical (same stamp as before the move).
- The check and generator scripts are in `tools/`; the guides, `FILE-INDEX.md`, `FUNCTION-MAP.md` and `SELF-HOSTING.md` are in `docs/`. `CLAUDE.md`, `AGENTS.md`, `README.md` and `LICENSE` stay at the root.
- Tests that scan "every source file" use `tests/sources.mjs`. The "no `src/`" rule was removed from `CLAUDE.md`.

## Admin dashboard makeover (built 2026-11-02, stamp 5146a18fa5)

- **Five groups instead of three:** Overview (Traffic, Install sources, API usage), Insights (Trending, Searches, Catalogs & lists, Playback & audience), People (Creator accounts, Feedback, Support emails), Content (New on Streaming, Channel presets), Site (Support goal, Site notice, Maintenance). Tab ids are unchanged, so old `#links` still work.
- **Creator accounts** are paged (50 or 100 a page) and searchable over every username and display name, through the new `GET /admin/api/creators`. It used to render the first 1,000 accounts and stop.
- **Show plays was always 0** because every show play is recorded as an episode play; the card now counts episodes played, and the separate Episode plays card is gone.
- **Traffic** (was "Last 30 Days"): the totals are all-time, only the table is 30 days, and the page now says so.
- **Install sources:** "My Lists", "Collections" and "New Releases" were being counted as Other; they now have their own rows.

## Old scrobble webhook addresses retired (built 2026-11-02, stamp 4a403ac54b)

- **Plex, Jellyfin and Emby webhooks now work only with the scrobble token address (`/api/scrobble?st=…`)** (D-36). An address with the Account Key in it (`?creator=&key=`) or an install link (`?config=`) gets "410 Gone" and nothing is recorded. The key is not even checked. Copy the webhook address again from Settings → Auto-Track & Media Server Scrobbling to fix a media server that stopped recording.
- `FF_SCROBBLE_ST_ONLY` and `SCROBBLE_SUNSET_DATE` are no longer read; delete them from the dashboard if they are set.
- A second copy of the unused public-lists code (BA-011) was removed from `src/core/02_http-and-creator-utils.js`.
- **Deploy:** paste `worker_entry_combined.js`. No database step.

## Backend audit fixes (built 2026-11-02, stamp 161befdf42)

From `docs/BACKEND_AUDIT.md`; each finding is one commit.

- **A customer's email can no longer put its own HTML into the /admin support inbox** (BA-003). Sender and attachment data are escaped, only real images are kept as images, and pages may only post forms to this site.
- **A support reply is no longer marked "sent" when email sending is not set up** (BA-002). Send and Compose now say so and save nothing.
- **The Ko-fi "raised this month" total is a counter in the database** (BA-001), so two donations at the same moment both count, the same donation counts once, and a storage hiccup no longer resets the total or hides the support strip.
- **Email attachments over the size limit are dropped on purpose, with a note** in the stored message giving the name and size (BA-004).
- **The support-email audit call that never ran was removed** (BA-005).
- **Silent failures now leave a log line** in the places that can lose plays or empty a shelf (BA-008): the save-tracking rescue merges, reading a stored install link, and the Trakt and MDBList "my lists" shelves. Nothing else changed.
- **The 30-day TMDB title cache write is no longer cut off** when a response finishes first (BA-006).
- **Deleting an account also removes its Stremio/Nuvio sync row and play sources by hand** (BA-009), instead of relying on the database cascade. A database without the sync table can still delete an account.
- **Retired admin routes were removed from the audit-name list, and the route-access test now also fails on stale prefix entries** (BA-010).
- **Small dead code removed** (BA-011), and **docs that disagreed with the code were corrected** (BA-012: jobs table, scrobble settings, `FF_NEW_UI`, the duplicate decision number, now D-35 for the shutdown notice).
- **Skipped: BA-007** (Nuvio/Stremio Watch History rows still read the whole history). The page and its total are worked out after the whole list is read, so paging the database read would change what the app shows. It needs a decision.

## How the release branch works

`claude/elegant-ride-o7m8fh` holds the release being prepared.

- **Release 1** is `main` as it was at the end of Phase 1 (`31e55d9`), plus the three public-site updates described below.
- **Every later release** merges the next phase's end point from `main` into this branch. Conflicts are resolved and the tests are run again, so the ported updates travel forward with it.
- **Once the last phase is out**, this branch holds everything on `main` plus the ports. It then goes back into `main` through a pull request.

| Release | Phase | Commit on `main` to merge | Database | Dashboard |
|---|---|---|---|---|
| 1 | Phase 1 (+ the Sept 26 ports) | `31e55d9` | `0014` | Analytics Engine binding (optional); delete 3 retired variables |
| 2 | Phase 2 | `3d0638a` | none | none |
| 3 | Phase 3a: accounts and sessions | `56d0154` | `0015` | `/admin` → Migrate Accounts; no secrets yet: `TOKEN_ENCRYPTION_KEY` and `LOOKUP_PEPPER` come with the switches that need them |
| 4 | Phase 3b: new list tables | `188db3e` | `0016` | R2 bucket `BLOBS`; the list copy; switches later |
| 5 | Phase 3c: activity database | `69fda2e` | `0017`, and `A0001` in the new database | a second D1 database `DB_ACTIVITY`; the history copy |
| 6 | Phase 4 | `46a33d6` | none | optional switches (breaker, snapshots, ids) |
| 7 | Phase 5: jobs | `be96c22` | none | two Queues, the consumer, the `JOBS` binding |
| 8 | Phase 6: new interface | `eee71a7` | none | none (the new interface is behind a cookie) |
| 9 | Five bug fixes and the owner's new-interface changes (this branch only) | none | none | none |
| 10 | Phase 7 so far ([PR #9](https://github.com/Br0ck25/My-Lists-Addon/pull/9), not yet merged into `main`) | `243340a` (the PR's head) | `0018`, `0019` (optional) | none required; Cloudflare Access for `/admin` optional |
| 11 | Watch History from the activity database: episode names, and no 5,000-play cap (this branch only) | none | `0020` | the history copy's *Start over*, then `FF_EVENT_TRACKING` |
| 12 | The owner's review of the new interface, and titles too new for TMDB (this branch only; includes 11b) | none | none | none |
| 13 | `FF_NEW_UI`, recovery answer hashing (P7-4), the backup rewritten (this branch only) | none | none | `FF_PROVIDER_BREAKER`, `FF_CHART_SNAPSHOTS`, `FF_SHOW_SCHEDULE`, `FF_NEW_UI`; GitHub secrets for the backup |

Each release gets its own section below when it is prepared, with its steps in plain words.

---

## The public site's updates from 2026-09-26 (ported)

This repository was copied from the public one as it stood on 2026-09-24 (`7963ba0`, public PR #75). Three updates reached the live site after that and were missing here. Deploying without them would have undone them. They are now on this branch, as three commits:

- **`9e8be81`**: shared catalog rows are cached for 5 minutes, not a day (public `23ae4ab` + `8a117c2`, squashed, because the first of the two was a syntax error).
- **`dcdb81e`**: public #76. All catalog rows are live:
  - the Watchlist added from the Lists page is a live row;
  - private Creator lists are re-read live for their proven owner.
- **`b462577`**: public #77. Every list updates live:
  - a local list has a server-side copy under a token (`listlive:`, `POST /api/list-live/save`);
  - a rename reaches the apps;
  - MDBList, Trakt and TMDB lists refresh within 5 to 10 minutes;
  - a private MDBList list is cached under its own key.

Merged with Phase 1:
- `buildConfig()` stays removed. Phase 1 retired the base64 fallback link that #77 had edited.
- The last-good copy stays in the Cache API (Phase 1), with #77's "not for a live list" condition added.
- Two of #77's browser tests were adjusted:
  - adding a custom list is now tested signed in, because D-8 stops a signed-out visitor from adding one;
  - the `buildConfig()` tests went with the function.

**For later releases:** keep these working as the phases merge in. The tests that guard them are `tests/every-list-live.test.mjs`, `tests/every-list-live.client.test.mjs` and `tests/live-rows-stay-live.test.mjs`. Watch Phase 3b in particular: with `FF_V2_LISTS_ONLY`, the old `creatorlist:` KV records stop being written, so the live list read has to come from the new tables.

---

## Rules for every release

1. **Deploy at a quiet time of day** for the site.
2. **Keep the rollback file**: the `worker_entry_combined.js` that is live before the release. Rolling back means pasting it and pressing Deploy. Cloudflare's Deployments tab also lists earlier versions.
3. **Database steps come before the paste.** Migrations only ever add things, so the older code keeps working on the newer database, and rolling back never needs a database change.
4. **Smoke test right after** (the list is under each release).
5. **Watch for 30 minutes**: the Worker's Metrics (errors, CPU time) and Logs.
6. **Wait at least a day** before the next release.
7. **A one-way switch** (`FF_V2_LISTS_ONLY`, `FF_EVENT_TRACKING`) is turned on only when the owner has said so in writing, never as part of a release.

---

## Release 1: Phase 1, plus the Sept 26 ports

**Branch point:** `b462577` on `claude/elegant-ride-o7m8fh`. `bash verify.sh` passes: 1,308 tests passed, 0 failed, 1 skipped.

**Live since 2026-09-29.**

### What visitors will notice

- **Signed out, an install link can carry only the site's public lists:** charts, Discover and curated shelves, storylines, community lists, and public MDBList, Trakt, TMDB and Letterboxd links.
  - These need a free account: custom lists, imports, building channels, the watchlist, history, Continue Watching and Airing Next, and connecting Trakt, MDBList, Simkl or TMDB.
  - The site asks at the moment someone starts one of these.
  - **Every existing install link keeps working unchanged.** Only making a new link, or updating one that holds such rows, asks the person to sign in.
- **Likes and sharing a channel need an account.** Old likes still count (D-9).
- **Old anonymous lists** (from before accounts existed) still open at their links, but are no longer in the directory or search.
- **The configure page and "Import from link"** no longer hand out the provider keys stored in a link.
- **If making an install link fails**, the page says so and offers Try again. It no longer falls back to a long link with everything inside it.

### What does not change

Lists editing live in Stremio and Nuvio (the Sept 26 behavior), catalogs, channels, Continue Watching, and signing in.

### Steps, in order

1. **Check the database is where Release 1 expects it.** On the live site, go to `/admin`, then Maintenance, then **Check schema**. It should say *Up to date — every migration has been applied*. If it lists missing migrations, stop and ask.
2. **Note the time.** Cloudflare keeps 30 days of database history (Time Travel), so the database can be wound back to that minute if it ever had to be.
3. **Apply migration 0014:**
   - Cloudflare dashboard → Storage & Databases → D1 → `my-lists-db` → **Console**;
   - paste the whole of `migrations/0014_add_schema_migrations.sql` and run it;
   - then run `SELECT version FROM schema_migrations ORDER BY version;`, which should list `0001a` through `0014`.
4. **Optional: add the Analytics Engine binding.** Workers & Pages → the My Lists Worker → Settings → Bindings → Add → Analytics Engine, variable name `ANALYTICS`, dataset `mylists_events`. It records per-request counts for later phases, and nothing depends on it.
5. **Delete retired variables if they are there.** Settings → Variables and Secrets: `BULK_RESOLVE_SUBREQUEST_BUDGET`, `DETAILS_BATCH_SUBREQUEST_BUDGET`, `CRON_SUBREQUEST_BUDGET`.
6. **Deploy:** Workers & Pages → the My Lists Worker → **Edit code** → select all → paste Release 1's `worker_entry_combined.js` → **Deploy**.
7. **Smoke test:**
   - `https://mylistsaddon.com/` loads;
   - an existing install's `/{id}/manifest.json` returns JSON;
   - that install's rows load in Stremio or Nuvio, including a custom list;
   - `/lists/public.json` returns lists;
   - sign in on the website;
   - edit a custom list (add or remove an item), and the change shows in Stremio or Nuvio the next time the home screen loads;
   - signed out (a private window), adding a public chart and generating a link works, and adding a custom list asks you to sign in;
   - `/admin` → Maintenance → Check schema says the database is at `0014`.
8. **Watch for 30 minutes**: Metrics and Logs.

### Rollback

Paste the public repository's `worker_entry_combined.js` (the file live before this release) and Deploy. Leave migration 0014 in place: the old code ignores the new table.

---

## Release 2: Phase 2

**Branch point:** `9f7f708` on `claude/elegant-ride-o7m8fh`:
- `59bbb81` merges `main` at `3d0638a` (the end of Phase 2) into Release 1;
- `9f7f708` brings in `dae9ddc` from `main`.

`dae9ddc` is a test-only fix from Phase 3a. The Phase 2 timeout test cancelled the rest of `worker.test.mjs` on Node 22, and it did so on plain `3d0638a` as well.

`bash verify.sh` passes: 1,329 tests passed, 0 failed, 1 skipped. The source files merged without conflicts. The ported live-list code was checked against Phase 2's changes:
- the manifest route still gets the config's owner from `resolveConfig` without `withTracking`;
- every route the ports added sets its own `Cache-Control`, or is a POST.

### What visitors will notice

Almost nothing. This phase is under the hood:
- **Log lines never carry a key, token or Creator Key.** Everything written to the Worker's logs is masked first.
- **API answers are not cached unless they are public.** Personal answers used to be cacheable for an hour unless each route remembered to say otherwise. Public ones (searches, show seasons, the channel directory, Stremio catalogs) still are.
- **A provider that stops answering can no longer hold a request open.** Every outbound call ends after 30 seconds at most.
- **One list of install-link settings**, used by saving, reading and the configure page. The visible fix: opening Configure on an install that uses Better Posters used to show it switched off, and saving from there turned it off. It now shows what the link has.
- **Catalog rows are faster for people with a long watch history.** A row no longer reads the whole history record unless it is built from it.

### Steps, in order

No database update, no new bindings and no new settings this time.

1. **Keep Release 1's file** (`release-1-NEW-worker.js`) as the rollback file.
2. **Deploy:** Workers & Pages → the My Lists Worker → **Edit code** → select all → paste Release 2's `worker_entry_combined.js` → **Deploy**.
3. **Smoke test:**
   - the site loads;
   - an existing install's rows load in Stremio or Nuvio, including a custom list and Continue Watching;
   - sign in on the website;
   - editing a list still shows up in the apps;
   - open an install's **Configure** page from Stremio: its settings (region, Better Posters, badges) match what you had;
   - press **Update Link** there and check the rows still load.
4. **Watch for 30 minutes**: Metrics and Logs. The logs should show `[redacted]` wherever a key would have been.

**Live since 2026-09-29.**

### Rollback

Paste Release 1's file and Deploy. Nothing to undo in the database.

---

## Release 3: Phase 3a (accounts, sessions, install links, connections)

**Branch point:** `c3ef940` on `claude/elegant-ride-o7m8fh`, which merges `main` at `56d0154` (the end of Phase 3a, public PRs #1 and #2 on this repository) into Release 2.

`bash verify.sh` passes: 1,451 tests passed, 0 failed, 1 skipped.

Two conflicts with the ported live-list code, both resolved by keeping both sides:
- **the manifest route** keeps #77's live shelf names and no-store, and gains Phase 3a's after-the-response install move;
- **`tests/client.test.mjs`**: both sides had appended test suites at the end.

### What is switched on for everyone

- **Every write request must come from the site itself** (P3a-5): the same origin, with `Content-Type: application/json`. Every write request in the page and in `/admin` was checked, including #77's `/api/list-live/save`, and all already send this. The exceptions are the scrobble webhooks, the OAuth sign-in round trips, and `/admin` login and logout. A script or tool outside the site that posts to `/api/...` would now get a 403.
- **New accounts get a row in the new `accounts` table**, and so does the account behind a signed-in "Update Link". Nothing reads it yet except the parts that are switched off.
- **Resetting a key signs out every session of that account.** There are no sessions yet, so nothing changes today.

### What stays off

Nothing below runs until its switch or secret is set, and none is set in this release:
- **session sign-in** (`FF_SESSIONS`);
- **install-link management** (`FF_INSTALLS`);
- **moving install-link keys into encrypted storage** (`INSTALL_MIGRATION_PERCENT`, and it also needs `TOKEN_ENCRYPTION_KEY`);
- **provider connections kept on the server** (need a session, and `TOKEN_ENCRYPTION_KEY`);
- **the v2 forgot-username index** (`LOOKUP_PEPPER`).

The code checks for all of these, and without migration 0015 each one says "not available right now" instead of failing. `REQUIRED_SCHEMA_VERSION` stays `0014`, so writes are never paused by this release.

### Steps, in order

1. **Keep Release 2's file** (`release-2-NEW-worker.js`) as the rollback file.
2. **Note the time** (the database can be wound back to it).
3. **Apply migration 0015:**
   - Cloudflare dashboard → Storage & Databases → D1 → `my-lists-db` → **Console**;
   - paste the whole of `migrations/0015_accounts_sessions_installs.sql` and run it;
   - then run `SELECT version FROM schema_migrations ORDER BY version;`, whose last line should be `0015`.
4. **Deploy:** Workers & Pages → the My Lists Worker → **Edit code** → select all → paste Release 3's `worker_entry_combined.js` → **Deploy**.
5. **Smoke test:**
   - the site loads;
   - existing install rows load in Stremio or Nuvio;
   - sign in, edit a list, and the change reaches the apps;
   - generate or update an install link;
   - like a list, then unlike it;
   - `/admin` → Maintenance → **Check schema** says up to date, at `0015`.
6. **Copy the accounts:** `/admin` → Maintenance → **Unified accounts table** → **Migrate Accounts**.
   - It copies every account's name and key hash into the new table. Nothing a visitor sees changes, and it is safe to press again.
   - It reports, for example, *Done — 812 accounts in table (810 D1, 812 KV, union 812). Reconciled ✓*.
   - **Report the whole message.** *Mismatch!* or *Failed* is not an emergency (nothing uses the table yet), but it has to be sorted out before Release 4, whose list copy works account by account from this table. With a very large number of accounts, one press can run into Cloudflare's per-request limits, and the copy would then need to be split into steps.
7. **Watch for 30 minutes**: Metrics and Logs. A burst of 403 "Cross-origin request forbidden" in the logs would mean something outside the site posts to the API; say so.

**Live since 2026-09-29.** Migrate Accounts: 695 accounts, reconciled.

### Rollback

Paste Release 2's file and Deploy. Leave migration 0015 in place: the older code does not know the new tables are there.

---

## Release 4: Phase 3b (the new list tables)

**Branch point:** `f3524c3` on `claude/elegant-ride-o7m8fh`, which merges `main` at `188db3e` (the end of Phase 3b, PR #3) into Release 3.

`bash verify.sh` passes (1,552 tests passed, 0 failed, 1 skipped), and so does the suite with `MLA_TEST_V2_LISTS_READ=1`.

### The one real conflict, and why it mattered

Public #77 (ported in Release 1) had turned `fetchLiveCreatorListItems` into `readLiveCreatorList`:
- it returns the whole record, so the shelf title can follow a rename;
- following #76, it serves a private list to its proven owner.

Phase 3b had taught the old function to read the v2 tables, but for public lists only.

**Merged as:** `readLiveCreatorList` asks the v2 tables first, through a new `listsV2LiveListRecord` (`34_lists-v2-bridge.js`), with the legacy rule:
- a public list goes to anyone;
- a private list goes only to a reader that proved it owns the account.

With `FF_V2_LISTS_ONLY`, nothing live in v2 means nothing live, because the legacy keys are behind.

**Why it mattered:** without this, the day `FF_V2_LISTS_ONLY` went on, an owner's edits to a *private* list would have stopped reaching Stremio and Nuvio, because the legacy keys it would still have been read from stop being written.

**Tests:** `tests/every-list-live-v2.test.mjs` (5) covers private and public lists and a link that only names the account. It also covers an edit and a rename with `FF_V2_LISTS_ONLY`; that test fails without the owner rule in `listsV2LiveListRecord`.

### What changes for everyone once migration 0016 is applied

- **Every change is also written to the new tables:** a list save, delete or reorder, a like, a channel share.
  - Each one is a few extra D1 writes and at most 25 TMDB lookups per save; the rest are kept as "not placed yet" and tried again later.
  - A failure there is logged and never stops the save.
- **Nothing reads the new tables yet.** Visitors see exactly what they see today.

### What stays off

- `FF_V2_LISTS_READ` (read lists from the new tables). **A separate step after this release**, once the copy's results have been checked; it can be turned off again.
- `FF_V2_LISTS_API` (the new list and likes API). Leave it off.
- `FF_V2_LISTS_ONLY` (**one-way**). Weeks later, never as part of a release (`docs/OPERATIONS.md` §11).

### Steps, in order

1. **Keep Release 3's file** (`release-3-NEW-worker.js`) as the rollback file.
2. **Note the time.** This release copies every list into the database, so the rewind point matters more than before.
3. **Apply migration 0016:**
   - Cloudflare dashboard → Storage & Databases → D1 → `my-lists-db` → **Console**;
   - paste the whole of `migrations/0016_lists_v2.sql` and run it;
   - then run `SELECT version FROM schema_migrations ORDER BY version;`, whose last line should be `0016`.
4. **Create the storage bucket:** Cloudflare dashboard → **R2** → **Create bucket** → name `mylists-blobs` → Create. (If R2 asks to be enabled first, enable it: the free allowance is far more than this needs.)
5. **Bind it:** Workers & Pages → the My Lists Worker → Settings → Bindings → **Add** → **R2 bucket**, variable name `BLOBS`, bucket `mylists-blobs`. Do this before step 8: shared channels' episode lists go into it during the copy.
6. **Deploy:** **Edit code** → select all → paste Release 4's `worker_entry_combined.js` → **Deploy**.
7. **Smoke test:**
   - the site loads;
   - existing install rows load in Stremio or Nuvio;
   - sign in, edit a list (add and remove an item), and the change reaches the apps;
   - like and unlike a list;
   - share a channel;
   - `/admin` → Maintenance → **Check schema** says up to date, at `0016`.
8. **Copy the lists:** `/admin` → Maintenance → **Lists v2: copy existing lists** → **Copy lists**.
   - It works in small steps and shows *Copying (...): N of 695 accounts*.
   - **Keep the page open until it says *Done*.** Closing it only pauses; pressing Copy lists again carries on.
9. **Press Check results** and send the whole text it shows. It says:
   - how many lists and items were copied;
   - what could not be carried, with reasons and examples;
   - whether any account failed.
10. **Watch for 30 minutes**: Metrics and Logs. `lists v2 ... failed` lines are worth reporting; saves keep working either way.

**Do not add `FF_V2_LISTS_READ` yet.** The results from step 9 decide when.

### Rollback

Paste Release 3's file and Deploy. Leave migration 0016, the bucket and the copy in place:
- the older code does not know they are there;
- a later *Start over* brings the copy up to date.

### Live: the list copy's results

Reported by the owner:

> Phase: done.
> Accounts: 698 done, 0 in progress, 0 waiting to be copied again, 0 failed.
> Lists: 951 found, 931 copied, 20 unchanged since the last run, 0 copies of deleted lists retired, 1 order entries with no list behind them.
> Items: 42641 in the old lists, 42503 copied, 0.324% not carried: 0 with no usable id, 134 listed twice, 4 on lists copied in an earlier run. 13631 titles TMDB could not place yet (kept, tried again later).
> Likes: 0 shown before, 0 voters copied, 0 kept from the old totals with no voter on record.
> Anonymous lists: 0 found. Likes on outside lists: 92 lists, 54 voters copied.
> Shared channels: 97 found (56 listed in Explore Channels), 97 copied, 0 unreadable. Episode lists: 97 written to R2. Adds: 18 kept from the old totals.
> Most items not carried: #405 33.11%, #158 20.00%, #495 5.56%, #664 0.65%, #316 0.34%, #139 0.10%. Examples from the first: the same show listed twice in one list ("nostalgia": Atomic Betty, BrainRush, Mickey Mouse Clubhouse, ...).

What it means:
- **Nothing was lost.** The 138 items not carried are titles listed twice in the same list: 134 in this run, plus 4 counted on lists copied in an earlier run. v2 keeps each once, so once reads switch, those lists show each repeated title once. Account #405's "nostalgia" list is the one most affected.
- **The 13,631 titles TMDB could not place are only a lookup that has not happened.** Every item is rebuilt from the new tables exactly as it was saved: `legacyItemExtra` keeps whatever the title's row cannot give back, and checks that when it is written. So lists look the same whether a title is matched or not.
- **A stub is upgraded in place** when a later save meets the same title and TMDB answers (up to 25 lookups per save).
- **Known gap, for later:** nothing calls `retryUnresolvedMedia` (`29_media.js`), on this branch or on `main`, so the rest wait for a later save. Only later features need the TMDB match (Phase 5's show schedule, for one). Add a retry job with Release 7 (Phase 5, the jobs queue).

### The switch after Release 4: `FF_V2_LISTS_READ`

Not a code change; a setting. **It can be turned off again at any time without losing anything.** Every change is still written to the old storage as well as the new tables, until `FF_V2_LISTS_ONLY`, which is weeks away.

1. **Let Release 4 run for about a day first.**
2. **Bring the copy up to date:** `/admin` → Maintenance → **Lists v2** → **Start over**, and wait for *Done*.
   - It copies only what changed since the first run.
   - It has to happen before the switch: once reads are on the new tables, Start over leaves finished accounts alone.
   - Then **Check results**: still *0 failed*.
3. **Turn it on:** Workers & Pages → the My Lists Worker → Settings → **Variables and Secrets** → **Add**:
   - Type *Text*;
   - Name `FF_V2_LISTS_READ`;
   - Value `1`;
   - Save, then Deploy if the dashboard asks.
4. **Check** (everything should look exactly as before, except that a title listed twice in one list now shows once):
   - your own lists on the website: the same lists, items and order;
   - a public list page, `/lists/<name>/<list>`;
   - the public directory and search on the website;
   - Explore Channels, and a shared channel link;
   - in Stremio or Nuvio, a custom list row, including a **private** one of your own;
   - add and remove an item in a list, rename it, and check the change reaches the app;
   - like and unlike a list.
5. **If anything looks wrong:** delete the variable (and Deploy). The site reads the old storage again, which never stopped being written. Then report what looked wrong.
6. **Leave it on for at least a few days** before Release 5, and a week or two before `FF_V2_LISTS_ONLY` is even considered (`docs/OPERATIONS.md` §11).

**On since 2026-09-30.** The owner checked the site and reports everything looks good. `FF_V2_LISTS_ONLY` stays off, and is not considered before a week or two with this on.

---

## Release 5: Phase 3c (the activity database: watch history)

**Branch point:** `04003a5` on `claude/elegant-ride-o7m8fh`, which merges `main` at `69fda2e` (the end of Phase 3c, PR #4) into Release 4.
- No conflicts with the ported code.
- `bash verify.sh` passes (1,601 tests passed, 0 failed, 1 skipped), and so does the suite with `MLA_TEST_V2_LISTS_READ=1`.

### What changes for everyone

- **Once an account's history has been copied** (step 8), each new play is also recorded in the activity database (P3c-4), next to where it is recorded today.
  - It is wrapped so that a failure there is logged and never affects tracking.
  - Before the copy, or without the `DB_ACTIVITY` binding, it does nothing.
- **Nothing reads the activity database yet.** Watch History, Continue Watching and Airing Next are served exactly as today.

### What stays off

`FF_EVENT_TRACKING` (P3c-6) serves watch history from the activity database. It is **one-way per account**: once on, an account's old records stop being written (`docs/OPERATIONS.md` §13). Not part of this release, and not before the copy's results have been looked at.

### Steps, in order

1. **Keep Release 4's file** (`release-4-NEW-worker.js`) as the rollback file.
2. **Note the time.**
3. **Apply migration 0017 to the main database:**
   - D1 → `my-lists-db` → **Console**;
   - paste the whole of `migrations/0017_show_schedule.sql` and run it;
   - `SELECT version FROM schema_migrations ORDER BY version;` should end in `0017`.
4. **Create the activity database:** Cloudflare dashboard → Storage & Databases → D1 → **Create** → name `mylists-activity`.
5. **Set it up:**
   - open `mylists-activity` → **Console** (the NEW database's console, not `my-lists-db`'s);
   - paste the whole of `migrations/activity/A0001_activity.sql` and run it;
   - `SELECT version FROM schema_migrations;` there should say `A0001`.
6. **Bind it:** Workers & Pages → the My Lists Worker → Settings → Bindings → **Add** → **D1 database**, variable name `DB_ACTIVITY`, database `mylists-activity`.
7. **Deploy:** **Edit code** → select all → paste Release 5's `worker_entry_combined.js` → **Deploy**.
8. **Smoke test:**
   - the site loads;
   - existing install rows load in Stremio or Nuvio, **including Continue Watching, Watch History and Airing Next**;
   - watch a few minutes of something through an install with Auto-track on, and it appears in Watch History as before;
   - `/admin` → Maintenance → **Check schema** says up to date, at `0017`.
9. **Copy the watch history:** `/admin` → Maintenance → **Activity: copy watch history** → **Copy history**. **Keep the page open until *Done*.** Closing it pauses; Copy history carries on.
10. **Press Check results** and send the whole text.
11. **Watch for 30 minutes**: Metrics and Logs.

**Do not add `FF_EVENT_TRACKING`.**

### Rollback

Paste Release 4's file and Deploy. Leave migration 0017, the activity database, its binding and the copy in place: the older code does not know they are there.

### Live: what happened, and the history copy's results

**A slip, fixed:** `A0001_activity.sql` was first run in the **main** database's console by mistake, then correctly in `mylists-activity`. In the main database it created three empty tables (`watch_events`, `show_progress`, `user_media_state`) that nothing there reads, and it added `A0001` to its `schema_migrations` ledger.

The ledger row was the part that mattered. `readSchemaLedger` takes `MAX(version)`, and `'A0001'` sorts after every `'00NN'`. So the write gate would never again have noticed a main database that is behind.

The owner was given the cleanup, to run in `my-lists-db`'s Console:
- check the three tables are empty;
- `DELETE FROM schema_migrations WHERE version = 'A0001'`;
- drop the three tables;
- check the ledger ends at `0017`.

**Follow-up for a later release:** make `readSchemaLedger` ignore non-numeric versions (`WHERE version GLOB '[0-9]*'`), so the two ledgers can never be confused this way again.

**The copy's results**, as reported by the owner:

> Phase: done. Accounts: 698 done, 0 in progress, 0 waiting, 0 failed.
> History: 45734 entries in KV, 45734 in D1, 1061 in the scrobble queue, 45734 different entries in all. 45734 plays copied; 0 were the same play twice (within ten minutes), 0 had no usable id. 7373 titles TMDB could not place yet (kept, tried again later).
> Shows: 1566 with progress, 516 finished, 95 hidden from Continue Watching, 5 hidden from Airing Next, 24 storyline or movie suggestions kept, 0 in Continue Watching with no history. Movies watched: 12112.
> Plays now in the activity database: 45734. Accounts with fewer plays than their old history: 0.

What it means:
- **Everything was copied.** KV and D1 agreed exactly, and the scrobble queue held nothing they did not.
- **The 7,373 titles TMDB could not place** are the same known gap as the list copy's stubs: nothing calls `retryUnresolvedMedia` yet (see Release 4).

### Why `FF_EVENT_TRACKING` waits

It is one-way for every account it covers. `docs/OPERATIONS.md` §13 lists two differences visitors would see:
- **Watch History would show an episode as "Episode N" with the show's poster**, where today it has the episode's own title and still;
- **the website's list would be capped at the latest 5,000 plays.**

Continue Watching and Airing Next would stay as last worked out until `FF_SHOW_SCHEDULE`, which needs the Phase 5 jobs.

So it waits at least until Release 7 (Phase 5) is live and its shelf comparison (`shelf.shadow`) has run for a week. At that point, decide whether the "Episode N" difference should be fixed first.

Nothing is lost meanwhile: every copied account's new plays are recorded in the activity database as well (P3c-4).

---

## Release 6: Phase 4 (providers: one registry, a breaker, chart snapshots, canonical ids)

**Branch point:** `f85eb64` on `claude/elegant-ride-o7m8fh`, which merges `main` at `46a33d6` (the end of Phase 4, PR #5) into Release 5. There were no conflicts.

`bash verify.sh` passes (1,647 tests passed, 0 failed, 1 skipped), and so does the suite with `MLA_TEST_V2_LISTS_READ=1`.

Checked against the ported public-site code:
- the new provider registry still names custom-list rows `custom-list`, which the catalog route's live-list no-store check reads (#77), and still sends them to `fetchCustomListCatalog`;
- #77's list freshness (MDBList 10 minutes, Trakt and TMDB lists 5) and its per-key cache for private MDBList lists are unchanged.

### What changes for everyone

- **Nothing visible.** Every catalog row now finds its fetcher through one registry (P4-1) instead of a chain of `if`s. That is the same behavior, and it is tested source by source.
- **The nightly provider check** (`.github/workflows/provider-live-check.yml`) runs from `main` on GitHub already. It does not depend on this deploy; `docs/OPERATIONS.md` §16 lists its optional repository secrets.

### The switches it brings (all off, each reversible)

| Switch | What it does | Suggested |
|---|---|---|
| `FF_PROVIDER_BREAKER` | After five failures in a row, a provider (TMDB, Trakt, MDBList, ...) is skipped for a minute and rows show their last good copy at once, instead of every row waiting for a timeout (§14) | Turn on a day after this release |
| `FF_CHART_SNAPSHOTS` | Charts come from one shared copy per page, rebuilt every two hours; an empty or failed answer never replaces a good copy (§15) | Turn on a day or two after the breaker |
| `FF_CANONICAL_IDS` | Every title in a Stremio catalog gets an id the apps can open (fixes tiles that open to "not found"). A title served as `tmdb:<n>` before is served under its IMDb id, so Stremio's own library and Continue Watching keep it under the old id (§17) | The owner decides; later, on its own |

### Steps, in order

1. **Keep Release 5's file** (`release-5-NEW-worker.js`) as the rollback file.
2. **Deploy:** Workers & Pages → the My Lists Worker → **Edit code** → select all → paste Release 6's `worker_entry_combined.js` → **Deploy**. There is no database step and no binding.
3. **Smoke test:**
   - the site loads;
   - in Stremio or Nuvio: a chart row, a public MDBList/Trakt/TMDB list row, a custom list row, Continue Watching and a channel all load;
   - on the website: Discover, Search and a list preview load;
   - edit a list, and the change reaches the apps.
4. **Watch for 30 minutes**: Metrics and Logs.

**Live since 2026-09-30.**

### Rollback

Paste Release 5's file and Deploy. Nothing to undo anywhere else.

---

## Release 7: Phase 5 (background jobs), plus two follow-ups

**Branch point:** `fd8f59c` on `claude/elegant-ride-o7m8fh`:
- `e1e9ff9` merges `main` at `be96c22` (the end of Phase 5, PR #6) into Release 6, with no source conflicts;
- `fd8f59c` adds the two follow-ups below.

`bash verify.sh` passes (1,722 tests passed, 0 failed, 1 skipped), and so does the suite with `MLA_TEST_V2_LISTS_READ=1`.

### The two follow-ups (new in this release, not on `main`)

- **`media.retry`** (`55_media-retry.js`), an hourly periodic job. It asks TMDB again about 200 titles the copies could not place (Releases 4 and 5 left 13,631 and 7,373).
  - A title TMDB still does not know waits a week before the next try (`retryUnresolvedMedia`'s new `retryAfterMs`).
  - Nothing called `retryUnresolvedMedia` before.
  - Covered by `tests/media-retry.test.mjs`.
- **The schema ledger ignores the activity database's versions:** `readSchemaLedger` reads `MAX(version)` over numbered versions only. That is the Release 5 slip: `A0001` in the main database would have hidden a main database that is behind. Covered by a test in `worker.test.mjs`.

Both tests fail with their fix taken out.

### What changes for everyone

- **Before the queue is set up** (step 4), a cron tick does the cron's work itself, exactly as before. It also runs the new periodic jobs that are due, a few a tick:
  - `show.watchers` and `show.refresh`, which keep the show schedule current;
  - `shelf.shadow`, which only compares;
  - `recs.build` and `rollup.daily`, which only write tables nothing reads yet;
  - `token.refresh`, which does nothing without stored connections;
  - `chart.refresh` and `channel.presets`;
  - `media.retry`.

  They spend some TMDB and TVmaze calls in the background. Nothing a visitor sees depends on them yet.
- **After the queue is set up**, the same work runs as jobs on the queue, and a tick only hands them out.
  - A job the queue does not pick up within 10 minutes is run by the tick itself, so a broken queue slows the work but never stops it.
  - **Better Posters** (the `BLOBS` bucket is bound since Release 4) move to R2: they are fetched by `poster.fetch` jobs, and no request waits on btttr.cc. Posters already in KV keep being served and move over as they are used.
- **Imports through `/api/imports`, `DELETE /api/me`, and connections** need a session, so they stay dormant while `FF_SESSIONS` is off.
- **A personal row whose provider connection needs signing in again** shows a "Reconnect" tile instead of an empty row. That can only happen once connections are kept on the server.

### What stays off

`FF_MATERIALIZER` (P5-11): one build of a home screen per hour for installs with "Remove duplicate items across lists". It is reversible; turn it on later, on its own. The `FF_SHOW_SCHEDULE` shelves need `shelf.shadow`'s week of comparisons first.

### Steps, in order

1. **Keep Release 6's file** (`release-6-NEW-worker.js`) as the rollback file.
2. **Deploy:** Workers & Pages → the My Lists Worker → **Edit code** → select all → paste Release 7's `worker_entry_combined.js` → **Deploy**. There is no database step.
3. **Smoke test:**
   - the site loads;
   - in Stremio or Nuvio: a chart row, a custom list, Continue Watching and Airing Next load;
   - Better Posters show where they are on;
   - edit a list, and the change reaches the apps.
4. **Set up the queue** (`docs/OPERATIONS.md` §18):
   1. Storage & Databases → **Queues** → **Create queue** → `mylists-jobs`.
   2. Create a second queue, `mylists-jobs-dlq`.
   3. Open `mylists-jobs` → **Settings** → **Consumers** → **Add consumer**:
      - consumer: the My Lists Worker;
      - batch size `25`;
      - max retries `5`;
      - max wait time `5` seconds;
      - dead letter queue `mylists-jobs-dlq`.

      Leave `mylists-jobs-dlq` without a consumer.
   4. The My Lists Worker → Settings → Bindings → **Add** → **Queue**, variable name `JOBS`, queue `mylists-jobs`.
5. **Check it:**
   - `/admin` → Maintenance → **Background jobs queue** should say *bound*;
   - press **Send a test job**, and within a few seconds it should say *Round trip works*. If it says the job was not picked up, step 4.3 is missing or names another Worker.
6. **After about 15 minutes:** press **Check jobs**. Every job should show a recent last run, and none should keep failing.
7. **Optional:** Settings → Triggers → Cron: `*/5 * * * *` (the current `*/6` works the same).
8. **Watch for 30 minutes**: Metrics and Logs, including **Queues → `mylists-jobs` → Metrics** (the backlog should not keep growing). `[Jobs] <type> failed` lines in the logs say which job.

### Rollback

1. Delete the `JOBS` binding **first**, so jobs do not pile up with no consumer.
2. Paste Release 6's file and Deploy.

The queues can stay; jobs already waiting expire after 4 days.

### Release 7b: the test-job button fixed

**What happened:** with Release 7 deployed to the Worker (named `wako`), the queues created, `wako` as the consumer and `JOBS` bound, **Send a test job** said *Sent, but not picked up within a minute*.

**The cause was the button, not the setup:**
- the consumer wrote its answer to KV in another data center;
- the admin page's first read of the not-yet-written key was cached there as missing for up to a minute, which is the page's whole wait.

**Commit `0d4e20f`:** the answer is now written to D1's `jobs` table as well (type `jobs.ping`), and read from there first. Tests in `tests/jobs.test.mjs`.

**Steps:**
1. Paste `release-7b-NEW-worker.js` and Deploy.
2. Press **Send a test job** again. It should say *Round trip works*.
3. Whatever the button says, two other checks show whether the queue works:
   - **Queues → `mylists-jobs` → Metrics** shows messages delivered and acknowledged, with no growing backlog;
   - about 15 minutes after the binding, `/admin` → **Check jobs** shows recent runs.
4. A Worker log line `[Jobs] <type> was sent to the queue and not picked up within 10 minutes; running it here` means the consumer is not receiving.

### Live: the queue's first report

Reported by the owner, 2026-09-30:

> Send a test job — Round trip works: picked up after 6.3 s.
> Check jobs — The queue does the work.
> cron.episodes 28.4 s, cron.airing-next 6.8 s, nos.sweep 0.2 s, cron.charts 45.7 s, cron.better-posters 1.7 s, cron.housekeeping 0.3 s (2 runs each);
> show.watchers, show.refresh, shelf.shadow 11.2 s, chart.refresh, token.refresh, channel.presets, recs.build, rollup.daily, media.retry 4.5 s (1 run each).
> Every job: last success at its last run.

---

## Release 8: Phase 6 (the new interface, and every page's buttons rewired)

**Branch point:** `f58bf6d` on `claude/elegant-ride-o7m8fh`, which merges `main` at `eee71a7` (the end of Phase 6, PRs #7 and #8) into Release 7b. There were no source conflicts. With this, **the branch holds everything on `main`**, plus the public-site ports and this branch's fixes.

`bash verify.sh` passes (1,884 tests passed, 0 failed, 1 skipped), and so does the suite with `MLA_TEST_V2_LISTS_READ=1`. The page checks find no inline handler and no `alert()` in any page, the ported live-list code included.

### What changes for everyone

- **Every button, box and menu on the website and in `/admin` is wired differently** (P6-8, P6-10): one listener per page instead of a line of code in each control. It should look and behave the same.
  - If a control ever does nothing, the browser console says `Action failed: <name>` (the site) or `Admin action not found: <name>` (`/admin`).
- **No more browser pop-ups.** Messages are the site's own toast (bottom centre) and its own yes/no dialog. `/admin` keeps ten yes/no `confirm()` prompts for now.
- **Provider keys and tokens are no longer re-saved in the browser.**
  - A signed-in person's keys come back from their account.
  - Someone signed out who pastes a key keeps it for that visit only. Since Release 1 a signed-out install cannot use one anyway.
- **Lists that live only in one browser say so** in the new interface, with *Save to an account* and *Export* (P6-9). The classic page is unchanged.

### What only you see (the new interface, per browser)

Open `https://mylistsaddon.com/?ff_new_ui=1` in a browser to turn it on there; `?ff_new_ui=0` turns it off (§20). It covers:
- Catalogs with the paste-first home-screen editor;
- Lists as cards;
- Explore;
- channel templates;
- Settings;
- imports.

Settings' account, devices, connections and install-link cards, and imports, work through a sign-in session, which is **`FF_SESSIONS`, still off**. Until then they say you are not signed in. That is expected, and it is the next step after this release.

### Steps, in order

1. **Keep Release 7b's file** (`release-7b-NEW-worker.js`) as the rollback file.
2. **Deploy:** **Edit code** → select all → paste Release 8's `worker_entry_combined.js` → **Deploy**. There is no database step and no binding.
3. **Smoke test the classic site**, clicking as much as you can:
   - **Catalogs:** add a chart, drag to reorder, remove a row and Undo, **Update Link**;
   - **Lists:** open a list, add and remove an item, rename it;
   - **Channels:** add a storyline;
   - **Discover** and **Search:** search, like and unlike;
   - **Settings:** the Connect buttons open their sign-in pages; Backups → Export;
   - a message should appear as the site's own toast or dialog, never a browser pop-up;
   - in Stremio or Nuvio, rows load, and a list edit reaches them.
4. **Smoke test `/admin`:** Maintenance → **Check schema**, **Check jobs**, **Send a test job**; the Creator Accounts filter box.
5. **Try the new interface:** `/?ff_new_ui=1`, then walk Catalogs, Lists, Channels → Explore and templates, Discover, Search. Settings' account cards will say you are not signed in, which is expected. Turn it off with `/?ff_new_ui=0` if you want the classic page back.
6. **Watch for 30 minutes**: Metrics and Logs.

### Rollback

Paste Release 7b's file and Deploy. Nothing to undo anywhere else. The new-interface cookie is harmless on the older code, which ignores it.

---

## Release 9: five bug fixes, and the new-interface changes the owner asked for

**Branch point:** this branch after Release 8 (`1cc82a5`). Nothing here comes from `main`; these commits are this branch's own and go back to `main` with the rest of it:
- `486d714`: removed recent plays stay removed; the filtering checkbox keeps its setting;
- `723ef95`: Better Posters on Search's movie and TV results;
- `b5aed82`: liking a My Lists Addon list from a Discover card or a list's page;
- `e4c5958`: Plex episode plays get the show's poster and next episode;
- the new-interface changes (the last commit of the release).

The five bugs were all on the live site before any phase went out.

`bash verify.sh` passes (1,900 tests: 1,899 passed, 0 failed, 1 skipped), and so does the suite with `MLA_TEST_V2_LISTS_READ=1`. Each fix has a test that fails on the code before it.

### What changes for everyone

- **Removing a recent play from Continue Watching or Watch History now sticks.**
  - The cause: the server keeps a small backup copy of the last 20 plays from Stremio, Nuvio and Plex, for the minute or so before the main record can be read everywhere. That copy was merged back in on every load and every save, whatever the main record said. So anything among the last 20 plays came back after you removed it.
  - Now the backup is used only when the main record is older than it, which is the case it exists for.
  - A play recorded after the page last loaded is still kept when you remove something else, because the page never showed it to you.
- **"Enable media server user filtering" stays unticked** when you untick it. The box was drawn ticked whenever any names were saved. The server already followed your choice, so filtering really was off; only the box was wrong.
- **Search → Movies and Shows show Better Posters** when Better Posters is on. Search results carry only TMDB ids, and the step that finds the IMDb id Better Posters needs was never run on them.
- **The heart on a My Lists Addon list works everywhere.** Discover's recommended-list cards and a list's own page sent this site's lists to the like for MDBList/Trakt/TMDB links, which refused them ("That URL can't be liked"). They now use this site's own like, as Search's heart already did.
- **Plex episodes get the show's poster, and the next episode in Continue Watching.**
  - For an episode, Plex sends the episode's own IMDb id and names the show only by a Plex id. The episode's id was used as if it were the show's, so TMDB found no show: no poster and no next episode.
  - The show is now found from the episode's id through TMDB.
  - Episodes already recorded this way keep their missing poster. Remove them from Watch History if they bother you; new plays are right.
- The list search now also says when each of this site's lists was made and how many people added it. The new sort buttons use this.

### What only you see (the new interface)

- **Catalogs:**
  - the **Add to your home screen** panel is gone (the paste box, Check links, and the starter-pack button);
  - **Hide titles already shown in rows above** now sits just above **Daily Randomizer**, below the rows it applies to;
  - a first-time visitor to the new interface gets the same eight starter rows the classic page gives, because the starter-pack button went with that panel.
- **The tab names** (Catalogs, Lists, Channels, Discover, Search, Settings) no longer have a line under them. They are links, and nothing had switched off a link's underline.
- **The install bar across the top is gone.** Your install link is made where it always was: **Generate Install Link** (or **Update Add-on**) at the bottom of Catalogs, or **Settings → Install links**.
- **Lists:** the **Your lists** section is gone.
- **Discover:** the **Explore** section is gone.
- **Search → Lists** has small buttons instead:
  - **All sources, My Lists community, MDBList, Trakt, TMDB**;
  - **Most liked, Newest, Most added**.
  - With no sort button pressed, results are in best-match order, as before. Pressing the pressed button again goes back to that.
  - With nothing typed, a source button shows that source's popular lists. TMDB has no list directory, so it can only be searched.
  - Newest and Most added know only this site's lists; lists from other sources are listed after them.
- **Lists → Import:** **Import a file** is now below **Import list from a link**.

The classic page is unchanged, apart from the five fixes.

### Steps, in order

1. **Keep Release 8's file** (`release-8-NEW-worker.js`) as the rollback file.
2. **Deploy:** **Edit code** → select all → paste Release 9's `worker_entry_combined.js` → **Deploy**. There is no database step and no binding.
3. **Check the fixes:**
   - play something in Stremio, Nuvio or Plex, then remove it from Watch History (and a show from Continue Watching). Reload the page: it stays gone. Reload again a minute later: still gone;
   - Settings → untick **Enable media server user filtering**, reload: still unticked;
   - with Better Posters on, Search → Movies and Shows: Better Posters;
   - like and unlike a My Lists Addon list from Discover's recommended cards and from a list's page;
   - play an episode in Plex: a poster in Watch History, and the next episode in Continue Watching.
4. **Walk the new interface** (`/?ff_new_ui=1`) through the changes listed above.
5. **Watch for 30 minutes**: Metrics and Logs.

### Rollback

Paste Release 8's file and Deploy. Nothing to undo anywhere else: the older code simply ignores the new stamp on the backup copy, and goes back to merging it in every time.

### Release 9b: two fixes the owner found on Release 9

- **The red x on a poster in Your Custom Lists** (Watch History, Continue Watching, Watchlist, Airing Next) opened the list's See all page instead of removing the title. A Release 8 regression:
  - Release 8 moved every button onto one listener for the whole page, which hears a click last.
  - The strip of posters opens the list with a listener of its own, which heard the click first.
  - The x used to say "don't pass this click on" from the button itself, in time. Buttons marked that way (`data-act-stop`) now act before anything around them (`appActCapture`, 16_), as they did before Release 8.
- **Ticking *Enable media server user filtering* did not stick**, and Plex plays kept being recorded.
  - The setting goes up with the Watch History save. When the account had been saved from another device or tab since this page last loaded, that save is refused as a conflict; the page reloads the account and tries again.
  - That reload wrote the account's old setting back over the one just ticked, so the retry sent "off".
  - A changed playback setting (this one, the allowed names, blocking unnamed plays, Track playback, removing watched titles from the Watchlist) is now kept until the account has it (`markTrackingSettingsEdited`, 22_).
  - Track playback also goes up straight away now; it used to wait for the next unrelated save.

`bash verify.sh` passes, and so does the suite with `MLA_TEST_V2_LISTS_READ=1`. Both fixes have a test that fails on Release 9.

**Steps:**
1. Keep Release 9's file (`release-9-NEW-worker.js`) as the rollback file.
2. Deploy Release 9b's file (`release-9b-NEW-worker.js`) the usual way. No database step, no binding.
3. Check:
   - Your Custom Lists: the red x on a poster removes it, and the page stays where it is.
   - Settings: tick *Enable media server user filtering*, pick your Plex user, refresh: still ticked. A Plex play by a user you did not pick is not recorded. (With the box ticked and nobody picked, no Plex play is recorded at all.)

### Then: sign-in sessions (`FF_SESSIONS`)

What it does:
- Signing in (or any save) also gives the browser a sign-in cookie. The classic page goes on sending the Creator Key as it does now.
- The new interface's Settings cards (account, devices, connections, install links) and **Lists → Import → Import a file** start working. Until now they said you were not signed in.
- With `TOKEN_ENCRYPTION_KEY` set, a signed-in person's connected accounts (Trakt, Simkl, MDBList, TMDB) are kept on the server, encrypted; without it they stay in the browser, as before.
- With `LOOKUP_PEPPER` set, *Forgot username* also uses the safer lookup (it falls back to the old one).

Both secrets are random values made once and **never changed or deleted** afterwards. Keep a copy of each outside Cloudflare (a password manager).

**Steps:**
1. **Make the two values** in your own browser (nothing is sent anywhere):
   - open any page, press F12 (or right-click → Inspect), and open the **Console**;
   - paste this line and press Enter:
     `'k1:' + btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))))`
   - copy the answer (it starts with `k1:`, without the quote marks). That is `TOKEN_ENCRYPTION_KEY`; save it in your password manager;
   - press the up arrow, delete the `'k1:' + ` at the start, press Enter. That answer is `LOOKUP_PEPPER`; save it too.
2. **Add them:** Worker **wako** → **Settings** → **Variables and Secrets** → **+ Add**:
   - Type **Secret**, name `TOKEN_ENCRYPTION_KEY`, value the `k1:...` answer;
   - Type **Secret**, name `LOOKUP_PEPPER`, value the second answer;
   - Type **Text**, name `FF_SESSIONS`, value `1`;
   - **Deploy**.
3. **Check:**
   - classic page: sign in, change something, refresh: it is still there;
   - `/?ff_new_ui=1` → Settings: the account card shows your account, and Devices lists this browser;
   - Lists → Import → Import a file: try a small Letterboxd or IMDb export;
   - `/admin` → the install-link migration panel → **Check progress** no longer says `TOKEN_ENCRYPTION_KEY` is missing. It still moves nothing, because `INSTALL_MIGRATION_PERCENT` stays unset.
4. **Watch for 30 minutes**: Metrics and Logs.

**To undo:** delete `FF_SESSIONS` (or set it to `0`) and deploy. The two secrets stay: removing `TOKEN_ENCRYPTION_KEY` would lose any connection saved with it.

---

## Release 10: Phase 7 so far (PR #9: security)

**Branch point:** `60e48eb` on `claude/elegant-ride-o7m8fh`, which merges [PR #9](https://github.com/Br0ck25/My-Lists-Addon/pull/9)'s head, `243340a`, into Release 9b. PR #9 is built on `main` at `eee71a7`, which this branch already holds, so it came in with no source conflict (only the generated `FUNCTION-MAP.md`). PR #9 itself is still open; it goes into `main` with the rest of this branch.

One change on top of it (`docs/OPERATIONS.md` §24): the Trusted Types reports are **off unless `FF_CSP_TT_REPORT=1`**. In the PR they were on unless turned off. Each report is a browser POST, a page view can send dozens (one per `innerHTML` write, of which the site has about 300), and since P7-3 each one also spends a D1 rate-limit write. They are a to-do list for whoever works on those sinks, not something every visit should pay for.

`bash verify.sh` passes (1,952 tests, 0 failed), and so does the suite with `MLA_TEST_V2_LISTS_READ=1`.

### What changes for everyone

- **A strict Content-Security-Policy** (P7-1). The browser now runs only the scripts this Worker put in the page, each stamped with a one-time value, so an injected script is refused. Nothing should look or work differently, with one exception:
  - **the fonts are each device's own** (San Francisco on Apple, Segoe UI on Windows, Roboto on Android) instead of Google Fonts. The page makes no request to anyone else when it opens;
  - the zip reader used by *Import a file* is served by this Worker instead of a CDN.
- **Rate limits count exactly** (P7-3). Every limit the Worker applies (sign-in guesses, profile creation, saves, previews, searches and so on) is now a counter in D1 instead of KV. A burst of requests can no longer all slip under a limit at once. There is no setting to change; it replaces a KV write with a cheaper D1 write.

### What changes for `/admin` (P7-2)

- **Every admin sign-in is a session you can see and end:** Maintenance → **Signed-in admin browsers**, each with its IP and browser, and **Sign out** per row or for all. Needs migration `0018`.
- **An audit log** of every admin action that changes something (Maintenance → **Audit log**): who, what, when, from where. Keys and passwords are never recorded. Needs migration `0018`.
- Your current admin sign-in keeps working, and the admin key works as before.
- **Optional, later:** Cloudflare Access in front of `/admin`, so signing in needs your email (a one-time code) instead of only the key. It is dashboard work in Cloudflare Zero Trust (`docs/OPERATIONS.md` §25); nothing changes until it is set up.

### Steps, in order

1. **Keep Release 9b's file** (`release-9b-NEW-worker.js`) as the rollback file.
2. **Deploy** Release 10's file (`release-10-NEW-worker.js`) the usual way.
3. **D1 → `my-lists-db` (the main database, not `mylists-activity`) → Console:**
   - paste `release-10-migration-0018-MAIN-database.sql` → **Execute**;
   - paste `release-10-migration-0019-MAIN-database.sql` → **Execute**.
   Both only add tables and an index, and are safe to run twice.
4. **Check the site:**
   - it opens and works as before, in the system font; sign in, change something, refresh;
   - a trailer plays (Discover → a title → Trailer);
   - Lists → Import → Import a file with a small export (the zip reader is now this Worker's);
   - in Stremio or Nuvio, rows load.
5. **Check `/admin`:**
   - sign in (sign in again with the key if it asks);
   - Maintenance → **Check schema**: the ledger ends at `0019`;
   - Maintenance → **Signed-in admin browsers** lists this browser, and **Audit log** shows the sign-in.
6. **Watch for 30 minutes**: Metrics and Logs. `[ratelimit]` lines mean a limit refused something, which is normal in small numbers.

### Rollback

Paste Release 9b's file and Deploy. The two new tables stay and are ignored by the older code; the admin sign-in goes back to the key-only cookie.

---

## After Release 10: `FF_V2_LISTS_ONLY` (no deploy)

The owner asked for this now rather than after a week or two of `FF_V2_LISTS_READ`. It is **one-way** (`docs/OPERATIONS.md` §11): from then on lists, likes and shared channels are written only to the new tables, and the old storage falls behind for good.

Checked before recommending it:
- every place this branch saves an account's list writes the new tables (the ported *every list is live* code included, fixed for this in Release 4);
- the signed-out live lists (`listlive:` keys) are a separate store the switch does not touch;
- the suite's lists-only tests pass. (Forcing the switch on for *every* test fails only the ones that seed the old storage and copy it, which the switch forbids by design.)

**Steps:**
1. `/admin` → **Lists v2** → *Check results*: every account copied, none waiting to be copied again, none failed. If some are waiting, press **Start over** (not *Copy lists*, which only resumes the first copy) and let it finish, then *Check results* again.
2. Note the time. D1 keeps 30 days of Time Travel, so the database can be put back to this moment if it ever had to be.
3. Worker **wako** → **Settings** → **Variables and Secrets** → **+ Add** → Type **Text**, name `FF_V2_LISTS_ONLY`, value `1` → **Deploy**.
4. Check: make a list, add and remove titles, rename it, reorder your lists, delete it; like and unlike a list; add and remove a Watchlist title; save a shared channel. In Stremio or Nuvio, an edit reaches the row.

**Never** delete the variable, or turn `FF_V2_LISTS_READ` off, afterwards: both would show everyone lists as they were on the day it was turned on.

### Live: the check before the switch (2026-10-01)

Reported by the owner, with Release 11 deployed and migration `0020` applied:

> Accounts: 707 done, 0 in progress, 2 waiting to be copied again, 0 failed.
> Lists: 965 found, 1 copied, 964 unchanged since the last run, 7 copies of deleted lists retired, 1 order entries with no list behind them.
> Items: 42717 in the old lists, 42579 copied, 0.323% not carried: 0 with no usable id, 0 listed twice, 138 on lists copied in an earlier run. 0 titles TMDB could not place yet.
> Likes on outside lists: 92 lists, 54 voters copied. Shared channels: 97 found, 97 unchanged since the last run, 0 unreadable.
> Migrate Accounts: 709 accounts in table (709 D1, 672 KV, union 709). Reconciled ✓

What it means:
- **The 138 items are the same 138 as in the first copy** (Release 4): titles listed twice in one list, each kept once. On lists unchanged since then, the copy only reports them as "on lists copied in an earlier run".
- **"0 titles TMDB could not place"**: the `media.retry` job (Release 7) has matched every one of the 13,631 since Release 4.
- **The 2 waiting accounts must be copied before the switch.**
  - An account is "waiting" when one of its list saves could not be copied into the new tables. Until it is copied again it reads from the old storage.
  - With `FF_V2_LISTS_ONLY` on, it would read the new tables, which are missing that change.
  - *Copy lists* does not pick them up: it resumes the first copy, which finished in Release 4 (its *Done: 698 accounts*). *Start over* goes through every account again, skips the 707 already copied, and copies these two.

So step 1 above is, in practice: press **Start over**, keep the page open until it says *Done*, then *Check results* must show **0 waiting**. Then switch, straight away.

After *Start over* (2026-10-01): **Accounts: 709 done, 0 in progress, 0 waiting to be copied again, 0 failed.** Lists 966 found, 965 unchanged; items as before (the same 138 repeated titles); shared channels 100, all unchanged. Clear to switch.

---

## Release 11: episode names and every play, for Watch History from the activity database

**Branch point:** this branch after Release 10. Nothing here comes from `main`.

With `FF_EVENT_TRACKING` (one-way per account, still off), Watch History is served from the activity database. Two things kept it off (see "Why `FF_EVENT_TRACKING` waits" under Release 5), and the owner asked for both to be fixed first:

- **"Episode N" with the show's poster.** The activity database records a play as a title, a season and an episode; nothing held the episode's name or still.
  - They are now kept once per episode, in a new table `media_episodes` in the main database (migration `0020`).
  - Every play from Stremio, Nuvio, Plex, Jellyfin or Emby writes it; so does a website save that adds an episode; and so does the history copy, which reads the old Watch History entries that still have them.
  - Watch History shows the stored name and still. An episode nobody ever recorded a name for still says "Episode N".
- **The 5,000-play cap.** The record stopped at the newest 5,000 plays. It now holds every play, as the old record did, read 5,000 rows at a time.

Nothing changes while `FF_EVENT_TRACKING` is off, except that plays start filling in `media_episodes`.

`bash verify.sh` passes, and so does the suite with `MLA_TEST_V2_LISTS_READ=1`. Both fixes have tests that fail on Release 10 (the cap test gets 5,000 of 5,206 plays).

**Steps:**
1. Keep Release 10's file (`release-10-NEW-worker.js`) as the rollback file.
2. Deploy Release 11's file (`release-11-NEW-worker.js`).
3. **D1 → `my-lists-db`** (the main database) → Console → paste `release-11-migration-0020-MAIN-database.sql` → **Execute**. Safe to run twice.
4. `/admin` → Maintenance → **Activity: copy watch history** → **Start over**, and keep the page open until it says *Done*. It copies every account again from the old storage: the episode names come with it, and so does anything changed on the website since the first copy.
5. **Check results:** no failed accounts, and no account with fewer plays than before that the examples cannot explain. Send the results over before step 6.
6. **Then** Worker **wako** → **Settings** → **Variables and Secrets** → **+ Add** → Text `FF_EVENT_TRACKING` = `1` → **Deploy**. **One-way:** never delete it afterwards.
7. Check: Watch History shows episode names and stills and goes all the way back; play something and it appears at the top; Continue Watching moves on; remove an item and it stays removed.

**Rollback before step 6:** paste Release 10's file. The new table is harmless to it. **After step 6** there is no going back to the old storage, only forward fixes.

### Live: the history copy's *Start over* (2026-10-01)

Reported by the owner, with Release 11 and `0020` in place:

> Accounts: 709 done, 0 in progress, 0 waiting, 0 failed.
> History: 45842 entries in KV, 45842 in D1, 1077 in the scrobble queue, 45853 different entries in all. 45709 plays copied; 144 were the same play twice (within ten minutes), 0 had no usable id. 5123 titles TMDB could not place yet (kept, tried again later).
> Shows: 1586 with progress, 516 finished, 98 hidden from Continue Watching, 5 hidden from Airing Next, 24 storyline or movie suggestions kept, 6 in Continue Watching with no history. Movies watched: 12135.
> Plays now in the activity database: 45882 (the larger of the KV and D1 histories added up: 45842). Accounts with fewer plays than their old history: 0.

What it means:
- **Nothing is missing:** 45,882 plays against 45,842 in the old history. The 40 extra are plays the Stremio, Nuvio and Plex pings recorded straight into the activity database, which *Start over* keeps. The 144 repeats are one play recorded twice within ten minutes.
- **The 5,123 titles TMDB could not place are kept** with the id and name they came with. `media.retry` asks TMDB about 200 an hour, so they will be matched over the next day or so. Watch History shows them either way.
- The episode names came across with the copy, into `media_episodes`.

**Before step 6:** a website removal made after this *Start over* is not in the activity database, so switch soon. If you removed things from Watch History on the website in between, press *Start over* again first. Plays from Stremio, Nuvio and Plex are recorded either way.

Tested before switching: with both `FF_V2_LISTS_ONLY` and `FF_EVENT_TRACKING` on, history loads, a website play is added with its episode name, a Watchlist change is kept (in the new list tables only), and a removal holds (`tests/activity.test.mjs`).

### Live: both switches on (2026-10-01)

The owner deployed Release 11, applied `0020`, ran both *Start over*s (0 waiting, 0 fewer plays), then added `FF_V2_LISTS_ONLY = 1` and `FF_EVENT_TRACKING = 1`, and reports everything correct. Neither variable may be deleted from now on.

---

## Release 11b: Search tiles showing a poster and "No poster" together

**Branch point:** this branch after Release 11. Nothing here comes from `main`.

The owner searched Movies for "one last": One Last Deal, One Last Ride and One Last Dance each showed the poster **and** a grey "No poster" box below it, in the same tile.

- **The cause:** one Better Poster that failed to load was handled twice.
  - Since Release 8 a poster names its fallback in `data-act`, and the page's one listener runs it (`initDelegatedActions`, 16_).
  - A second listener, for Better Posters on tiles with no fallback of their own (23_), only skipped posters with an old-style `onerror`, so it ran the fallback for these too.
  - The first run went to look up the title's ordinary poster. The second, a moment later, took the same failure for "the ordinary poster failed as well" and put up "No poster". Then the lookup answered and showed the poster, leaving both.
  - It could happen on any poster tile wired this way with Better Posters on (list-card posters, the builders' picks). Search showed it most because Release 9 gave Search Better Posters.
- **The fix** (`handlePosterImgError` and the listener after it, 23_):
  - the second listener leaves alone any poster that names its own fallback;
  - a failure reported again while the lookup is still out is ignored;
  - a poster that does load takes down any "No poster" box put up for it (`hidePosterPlaceholderFor`).
  - A real second failure (the ordinary poster not loading either) still shows "No poster".

`bash verify.sh` passes (1,964 tests), and so does the suite with `MLA_TEST_V2_LISTS_READ=1`. The new test (`tests/poster-identity.test.mjs`, "a failed Better Poster on a Search tile") plays one error through every listener the page has, as a browser does; it fails on Release 11. To do that, `tests/client-harness.mjs` now keeps the listeners the page puts on `window` and `document` (`fireListeners`).

**Steps:**
1. Keep Release 11's file (`release-11-NEW-worker.js`) as the rollback file.
2. Deploy Release 11b's file (`release-11b-NEW-worker.js`) the usual way. No database step, no variable.
3. Check: with Better Posters on, Search → Movies "one last" (and Shows): each tile shows one poster, or one "No poster" box, never both. Look at a few list cards on Discover too.

**Rollback:** paste Release 11's file. Both switches stay on either way: this release does not touch them.

---

## Release 12: the owner's review of the new interface, and titles too new for TMDB

**Branch point:** this branch after Release 11b. Nothing here comes from `main`. It includes 11b, so if 11b is not deployed yet, deploy this instead.

The owner went through the new interface (`/?ff_new_ui=1`) before it goes to everyone, and found five things, plus one problem on the live site.

### What changes for everyone

- **New on Streaming titles too new for TMDB.**
  - The New on Streaming lists hold titles by IMDb id the day a service adds them, with JustWatch's poster. Some are too new for TMDB, Metahub and btttr.cc. Seen: The Devil's Mark (`tt39833082`) and Full Figured Flings (`tt35457754`), checked on the live site on 2026-10-01.
  - **With Better Posters on, their tiles said "No poster".** The JustWatch poster was replaced by a Better Poster btttr.cc could not draw. The lookup after that (TMDB, then Metahub) found nothing either.
    - Now a Better Poster that fails goes back to the poster the title came with (`rememberBetterPosterOriginal`, 19_; `handlePosterImgError`, 23_).
    - It switches to the Better Poster if btttr.cc draws it later.
    - It applies to every list, not just New on Streaming.
  - **Opening one said "✗ Not found or TMDB error"**, with Better Posters on or off: the details page asks TMDB, and TMDB has no entry yet.
    - Now `/api/details` falls back to what else is known (`titleDetailsWithoutTmdb`, new file `57_title-details-fallback.js`):
      - the name, poster, backdrop and year New on Streaming stored;
      - Cinemeta's description, genres, runtime, cast and trailer when it has them.
    - A title nobody knows still says "not found".
- **Signing out of the classic page ends the sign-in session too.**
  - Since `FF_SESSIONS`, signing in also gives the browser a sign-in cookie. *Sign Out / Switch* only cleared the page's own copy, so the cookie stayed signed in. The new interface's Settings, and anything else that reads the cookie, went on as that account, for the next person on a shared computer too.
  - It now also ends the server session (`switchCreatorProfile`, 22_).

### What only the new interface changes

- **Settings → Account & Sync: no more doubled buttons.**
  - The new interface had added its own Account card (sign in, sign out, delete account) and Connections card (Trakt, MDBList, Simkl, TMDB) above the classic panels, which have the same buttons.
  - Both cards are gone; *Your Account* and *External Accounts & API Keys* are the ones to use.
  - What is left of the new cards, **Devices** and **Install link**, now sits below *Your Account*.
- **Install link card:**
  - It shows this browser's install link with *Install in Stremio*, *Install in Nuvio*, *Copy link* and *Update link*. It is where the install bar's job went in Release 9.
  - "Saved install links" (named links kept on the account, each revocable, behind `FF_INSTALLS`) is a feature whose screens were never built: nothing on the site makes one. So the card no longer mentions it ("not switched on for this site yet"). It lists them only if an account ever has some.
  - **Leave `FF_INSTALLS` unset.**
- **Lists → Import:** the *Import list* button no longer squeezes to two lines beside the name box on a computer. The same goes for any box with a button beside it (09_ CSS).
- **Drag and drop:** the blue dashed outline Your Custom Lists shows on the item being moved is now on every drag-to-reorder: catalog rows, My Channels, and the picks in the channel and custom list builders.
  - `tests/drag-outline.test.mjs` checks that every reorderable list gets it, including one added later.

`bash verify.sh` passes (1,975 tests), and so does the suite with `MLA_TEST_V2_LISTS_READ=1`. The new tests:
- the poster stand-in (`tests/poster-identity.test.mjs`);
- the details fallback (`tests/title-details-fallback.test.mjs`);
- the sign-out (`tests/client.test.mjs`).

They fail on Release 11b. One older test (`tests/worker.test.mjs`, "truncated body") now fakes Cinemeta as well, so it stays off the real network.

**Steps:**
1. Keep the file now live (`release-11b-NEW-worker.js`, or `release-11-NEW-worker.js` if 11b was skipped) as the rollback file.
2. Deploy `release-12-NEW-worker.js` the usual way. No database step, no variable.
3. Check:
   - with Better Posters on, Discover → New on Streaming → See all: The Devil's Mark and Full Figured Flings show a poster, and open to a page with their name and poster;
   - classic page: Sign Out / Switch, then open `/?ff_new_ui=1` → Settings: Devices says to sign in;
   - new interface, Settings → Account & Sync: one set of account buttons; *Devices* and *Install link* below *Your Account*;
   - Lists → Import on a computer: *Import list* on one line;
   - drag a catalog row, a list and a pick in the custom list builder: each shows the dashed outline while it moves.

**Rollback:** paste the previous file. Nothing else to undo.

---

## Release 13: the switches, a backup that works, and recovery answer hashing

**Branch point:** this branch after Release 12. Nothing here comes from `main`. It includes 12 (and 11b): deploy this one if those are not live yet.

The owner asked for the recommended next steps, and for `FF_PROVIDER_BREAKER`, `FF_CHART_SNAPSHOTS` and `FF_SHOW_SCHEDULE` now. They do not want one-time recovery codes (P7-5 dropped, D-31).

### What it changes

- **`FF_NEW_UI`, the switch for everyone** (02_, 25_).
  - Set to `1`, every browser that has not chosen gets the new interface.
  - `?ff_new_ui=0` keeps the classic page for a browser. It now stores "classic" in the cookie rather than clearing it, so the choice holds under the new default.
  - Off (unset), nothing changes. Reversible; no data moves. Tests in `tests/app-shell.test.mjs`.
- **Recovery answers get six times the hashing work (P7-4, D-32).**
  - The plan asked for 600,000 PBKDF2 iterations, but Workers refuse more than 100,000 in one call (checked in Cloudflare's runtime source), so it is six chained rounds of 100,000.
  - Existing answers keep working and are upgraded the next time they are used to reset a key or find a username.
  - Account Keys stay as they are: they are about 60 random bits, beyond guessing at any hash cost, and every sign-in check pays it. Tests: `tests/recovery-answer-hash.test.mjs`.
- **The daily database backup is rewritten** (GitHub, not the Worker).
  - It could never have worked: `wrangler d1 export` refuses a database with virtual tables, and the main database has two (the list search tables). An export also blocks the database while it runs.
  - It now reads every table with ordinary queries (`.github/scripts/d1-backup.mjs`) and writes SQL that restores it, search tables included. It also copies `mylists-activity`, which since `FF_EVENT_TRACKING` is the only copy of Watch History.
  - Tests restore a dump into an empty database and compare every row, on the real schemas of both databases (`tests/d1-backup.test.mjs`).
  - **The daily run uses the copy of the workflow on `main`**, which is the old one until this branch is merged. Until then, run it by hand from this branch.

### Checked before recommending the switches

- **`FF_PROVIDER_BREAKER` and `FF_CHART_SNAPSHOTS`:** the whole suite was run with both forced on, alongside `FF_V2_LISTS_READ`. Seven tests failed, and all seven are expectations about the switches being off, not problems:
  - two test "nothing happens with it off";
  - two see the breaker correctly skipping TMDB for a minute after an earlier test broke TMDB on purpose;
  - two expect calls to TMDB that a snapshot now answers;
  - one sees one extra short-lived breaker note with the network turned off.
- **`FF_SHOW_SCHEDULE`** only changes how Continue Watching and Airing Next are read (with `FF_EVENT_TRACKING` on), so it can be turned off again. One gate matters: a show the schedule does not know yet is left off Continue Watching. So it goes on once `/admin` → Check jobs shows the last full `shelf.shadow` comparison under 1% different with no shows "not known yet". After it has served for a few days, the old Continue Watching and Airing Next code is deleted (P5-4).

`bash verify.sh` passes (1,997 tests), and so does the suite with `MLA_TEST_V2_LISTS_READ=1`.

**Steps:**
1. Keep the file now live as the rollback file.
2. Deploy `release-13-NEW-worker.js`. No database step.
3. Worker **wako** → Settings → Variables and Secrets → add Text `FF_PROVIDER_BREAKER` = `1` and Text `FF_CHART_SNAPSHOTS` = `1` → Deploy. Check that the home screen rows load in Stremio and on Discover. To undo either one, delete it and deploy.
4. `/admin` → **Check jobs**, and send the `shelf.shadow` line ("Last full comparison ..."). `FF_SHOW_SCHEDULE` goes on from what it says.
5. When ready for everyone: add Text `FF_NEW_UI` = `1` → Deploy. Anyone can keep the old page with `/?ff_new_ui=0`. To undo, delete it.
6. Backups: the five GitHub secrets (`docs/OPERATIONS.md` §5), then Actions → **D1 backup** → **Run workflow**, choosing this branch.

**Rollback:** paste the previous file and remove any switch that misbehaves. One thing does not roll back: a recovery answer set or used after Release 13 is stored in the new shape, which older code cannot read. On an older release that answer fails until Release 13 is back. Account Keys are unaffected.

---

## Release 14: the review of Phases 8–10 — counters, badged posters, and a cleanup that keeps data

**Branch point:** `main` at `a6785d6`, which is what is live. Everything below is on top of it.

The owner asked for every problem from the review to be fixed, and reported that the admin panel has missing and broken data.

### What it changes

- **The admin counters count again** (`03_`, D-33).
  - Since 2026-10-02 (P8-2), page views, install links, playback pings, Most Watched, Most Added and the search log were sent to Analytics Engine **instead of** the database, because the `ANALYTICS` binding is set. Nothing reads Analytics Engine, so the dashboard showed zeros and Most Watched stopped moving.
  - They are written to D1 again, and Most Watched reads them again (not `title_daily_stats`, which only has the plays of event-tracked accounts, up to yesterday).
  - **The missing days can be put back**: `/admin` → Maintenance → **Counts missing since 2 October** reads them from Analytics Engine, shows a preview, and adds each one once. Pressing it again adds nothing. It needs a read-only API token (steps below).
- **Badged posters show the poster again** (`25_`).
  - P8-4 made a badged poster ("Season Premiere", an air date) link to the poster instead of containing it. An SVG shown as an image may not load anything from outside itself, so those tiles showed the badge on a blank card. Checked with a real browser and a real local server: no request was made.
  - The poster is embedded again. When the poster cannot be fetched, or is not an image, the plain poster is sent instead of a blank badge. The memory cache that P8-4 added stays, now limited by size (24 MB, at most 1 MB per poster).
- **Read replicas, for when they are switched on** (`02_`). Two kinds of request now always use the main database:
  - `/subtitles/` — with playback tracking, this is the ping that reads Continue Watching and writes it back. From a replica that is behind, it would write old data over new, so a removed title would come back.
  - `/api/lists/:id` — the owner reads a list just after changing it, and needs the change.
- **Watch history of old accounts is protected again** (`05_`, `07_`, `26_`).
  - P10-4 emptied `ensureTrackingMigrated`. An account that had not been used since watch history moved to its own record lost that history on its first autosave.
  - Restored as it was, with all six of its calls.
- **Copying old data to R2, without losing any** (`26_`, `03_`, docs/CUTOVER.md P10-3).
  - The old tool wrote all the batches of an export to one file name, so each batch replaced the one before. It also turned images into text.
  - Each batch is now its own file, images are kept byte for byte, and `manifest.json` is written last, once everything is in. `/admin` → Maintenance → **Export old data to R2 (a copy)** runs it.
  - The cleanup guide (P10-3) is rewritten. Its delete list named data the site still uses: accounts, settings, history, likes, share codes, the counters, Better Posters. Its D1 list named 16 tables, all still in use. Deleting is now marked **do not run**, until a release removes what reads each one (D-34).
- **The sunset notices are shown** (`22_`), but only the one a visitor can act on: the media server webhook address. The others name routes this page itself still uses. **Do not set `SUNSET_60DAY_START_DATE` yet** (docs/CUTOVER.md P10-2).
- **`wrangler.toml` is safe to keep** (not used by a pasted deploy). It names the live Worker with its real ids, so a plain `wrangler deploy` would have:
  - replaced every dashboard variable, including the two that must never be removed;
  - dropped `DB_ACTIVITY`.

  It now has `keep_vars = true`, a warning at the top, and a `DB_ACTIVITY` binding whose placeholder id makes such a deploy fail.

### `FF_SCROBBLE_ST_ONLY` should come off

With it on, a media server (Plex, Jellyfin, Emby) that still uses a webhook address from before scrobble tokens (`config=` or `creator=&key=`) is refused, and its plays are not recorded. Nobody is told: the server gets an error, not the person. The plan was to turn it on only at the end of the 60-day sunset. Deleting it changes nothing else, and it can be added again later.

### Checked

- `bash verify.sh` passes, and so does the suite with `MLA_TEST_V2_LISTS_READ=1` (counts in the commit).
- New or rewritten tests:
  - `tests/analytics-engine-stats.test.mjs`: counters in D1 with Analytics Engine bound; recovery preview, apply, apply again, no token, admin only.
  - `tests/poster-optimization.test.mjs`: the poster's own bytes inside the SVG; plain poster when it cannot be had; the cache and its size limit.
  - `tests/d1-read-replication.test.mjs`: `/subtitles/` and `/api/lists/:id` on the main database.
  - `tests/phase10-cutover.test.mjs`: export parts, manifest last, metadata kept, images kept, a failed R2 write leaves no manifest, `*` refused.
  - `tests/review-fixes-2026-10-04.test.mjs`: an old account's history survives an autosave (this test fails with the P10-4 version); the notice shown once; `wrangler.toml` guards.

**Steps:**
1. Keep the file now live as the rollback file.
2. Deploy `release-14-NEW-worker.js`. No database step.
3. Worker **my-lists-addon** → Settings → Variables and Secrets → delete `FF_SCROBBLE_ST_ONLY` → Deploy.
4. Check: open the site, then `/admin`. Total page views should go up by one, and today's count should no longer be 0.
5. Put the missing days back (docs/OPERATIONS.md §30):
   1. Cloudflare → My Profile → API Tokens → **Create Token** → **Create Custom Token**. Give it the permission **Account → Account Analytics → Read**, for your account. Copy the token.
   2. Worker **my-lists-addon** → Settings → Variables and Secrets:
      - add a **Secret** `CF_ANALYTICS_TOKEN` = the token;
      - add a **Text** variable `CF_ANALYTICS_ACCOUNT_ID` = your account id (the 32 letters and numbers in the dashboard's address, right after `dash.cloudflare.com/`).

      Deploy.
   3. `/admin` → Maintenance → **Counts missing since 2 October** → **Preview**. Send the result.
   4. **Put them back**. Then delete `CF_ANALYTICS_TOKEN` and the token itself.
6. Backups: if not done yet, add the five GitHub secrets (docs/OPERATIONS.md §5), then Actions → **D1 backup** → **Run workflow**.

**Not yet:**
- Do not switch on D1 read replication.
- Do not set `SUNSET_60DAY_START_DATE`.
- Do not run any deletion from docs/CUTOVER.md.
- `FF_SHOW_SCHEDULE` stays off (20% different).

**Rollback:** paste the previous file. Two things to know:
- Counts recorded while Release 14 ran stay in D1.
- Any days already put back stay put back.

### Release 14b: the recovery query Analytics Engine refused

**What happened:** the owner deployed Release 14 and followed its steps. Preview answered *Failed: Analytics Engine answered 422: Input was invalid: unknown function call: CONCAT*.

**Why:** the query joined text with `concat`, and Analytics Engine's SQL has no such function. Its reference lists only `format` for joining text. The tests' stand-in for Analytics Engine accepted anything, so they could not see this.

**Fix** (`03_admin.js`, `readAnalyticsEngineCounts`):
- The three queries now return the stored values as they are, and the Worker builds the counter names itself.
- The only functions they use are `SUM` and `formatDateTime`, both in Cloudflare's SQL reference.
- `GROUP BY` repeats the expressions instead of relying on names given with `AS`.
- The stand-in now refuses any function the reference does not list, with the same 422 the real service sent. Putting `concat` back makes 3 tests fail.

Nothing was written by the failed Preview: it stops before touching the database.

**Steps:**
1. Deploy `release-14b-NEW-worker.js`. Keep `CF_ANALYTICS_TOKEN` and `CF_ANALYTICS_ACCOUNT_ID` as they are.
2. `/admin` → Maintenance → **Counts missing since 2 October** → **Preview**. Send the result.
3. If it looks right, **Put them back**. Then delete `CF_ANALYTICS_TOKEN` and the token itself.

### Release 14c: the next rule Analytics Engine enforces

**What happened:** Release 14b's Preview answered *Failed: Analytics Engine answered 422: Input was invalid: in the GROUP BY clause you may only provide column names: formatDateTime("timestamp", '%Y-%m-%d', 'America/New_York')*.

**Why:** Analytics Engine groups only by a column. A worked-out value has to be named with `AS` first, as in Cloudflare's own example (`intDiv(...) * 60 AS t` … `GROUP BY blob1, t`). 14b grouped by the formula itself. The stand-in used by the tests accepted that too.

**Fix** (`03_admin.js`, `readAnalyticsEngineCounts`):
- Plays and list adds are now asked for by the hour: `toUnixTimestamp(toStartOfHour(timestamp)) AS event_hour`, grouped by `event_hour`. The Worker turns each hour into its Eastern day, so the service's time zone support is no longer needed.
- `event_hour` rather than `hour` or `day`, which the SQL also uses as words of its own.
- The other two queries already grouped by plain columns.
- The stand-in now refuses anything in `GROUP BY` that is not a column or an `AS` name, with the same message. Grouping by the formula again makes 3 tests fail with exactly the error the owner saw.
- `/admin` now shows **Release 14c** under its title, so it is plain which file is live.
- A failure names the query that failed (page views, Most Watched, or searches) and the release that asked.

The failed Preview wrote nothing.

**Steps:**
1. Deploy `release-14c-NEW-worker.js`. Check that `/admin` says **Release 14c** under "Admin Dashboard".
2. `/admin` → Maintenance → **Counts missing since 2 October** → **Preview**. Send the result.
3. If it looks right, **Put them back**. Then delete `CF_ANALYTICS_TOKEN` and the token itself.

---

## Release 15: why the shelf comparison differs, and a backup that cannot look fine while doing nothing

**Branch point:** this branch after Release 14c, which is live.

### What it changes

- **The shelf comparison says why** (`47_shelf-shadow.js`, `03_admin.js`).
  - The last full comparison was 20.36% different, which is far above the 1% that `FF_SHOW_SCHEDULE` waits for, and it gave no reason. An item "only in the old" Continue Watching can mean two things:
    - the old list is stale, for example an episode already watched, or a show that has ended;
    - or the new list is wrong.
  - Every difference now gets a reason. `/admin` → Check jobs shows a **Why:** line under the `shelf.shadow` comparison, counting each reason, for example `already-watched 120, schedule-nothing-after 40, no-progress 12`. The examples carry one line of detail each.
  - Reasons for Continue Watching, only in the old: `already-watched`, `schedule-nothing-after`, `different-episode`, `no-progress`, `dismissed`, `dropped`, `no-title`, `suggestion`, `schedule-unknown`.
  - Reasons for Airing Next, only in the old: `no-upcoming`, `next-already-aired`, `hidden`, `no-progress`, `nothing-watched`, `not-a-series`.
  - Reasons for anything only in the new: `different-episode`, `not-stored`.
  - **One counting mistake fixed.** A stored show whose title record was not marked as a series was counted as a difference even when the schedule simply did not know it yet. That case belongs with "not known yet". The fix matches the stored show through the account's own progress rows.
  - Nothing a visitor sees changes: the comparison only reads.
- **The daily backup fails when it cannot run** (`.github/workflows/d1-backup.yml`).
  - **No backup has been made so far.** Every daily run since 30 September skipped itself, because the repository secrets are not set, and showed a green tick anyway.
  - It now fails (a red ✗, and GitHub sends an email) and names the missing secrets. The watch history database is required as well, since it is the only copy of watch history.
  - The scheduled run uses the copy of the workflow on `main`, so this takes effect once this branch is merged into `main`.
- `/admin` shows **Release 15**.

`bash verify.sh` passes, and so does the suite with `MLA_TEST_V2_LISTS_READ=1` (counts in the commit). New tests are in `tests/shelf-shadow.test.mjs`:
- each reason, on a stale entry, a show with nothing after the last episode watched, and an episode the new list works out differently;
- the counting fix: this test fails without it.

**Steps:**
1. Deploy `release-15-NEW-worker.js`. Check that `/admin` says **Release 15**. There is no database step.
2. Wait for one full comparison. `shelf.shadow` checks 50 accounts an hour, so 709 accounts take about 15 hours.
3. Then `/admin` → **Check jobs**, and send the two `shelf.shadow` lines: "Last full comparison…" and "Why:…".
4. Backups: add the five repository secrets (docs/OPERATIONS.md §5), then Actions → **D1 backup** → **Run workflow**, and check that the run made a file (under *Artifacts*).

**Rollback:** paste the 14c file. Nothing is stored differently.

---

## Release 16: the shelf comparison in minutes, not days

**Branch point:** this branch after Release 15. It includes 15: deploy this one if 15 is not live yet.

The owner had been waiting days for the comparison. The hourly `shelf.shadow` job compares 50 accounts an hour, so a full pass over 709 accounts takes about 15 hours. The Check jobs output the owner sent still showed the same 20.36% with no reasons, because Release 15 was not running when that pass finished.

### What it changes

- **Compare shelves now** (`/admin` → Maintenance, under Check jobs; `03_admin.js`, `44_jobs-queue.js`, `47_shelf-shadow.js`).
  - It runs the whole comparison from the page. Each request handles 20 accounts, and the page carries the running totals from one request to the next.
  - It is the same comparison as the hourly job (`runShelfShadow`), with the Release 15 reasons. When it finishes, the page shows:
    - the difference rate;
    - the counts;
    - why each difference is there;
    - examples.
  - The result is also stored where Check jobs reads it. The hourly job's own pass carries on as before.
  - It only reads. Each batch is one line in the admin audit log (`admin.jobs.shelf-compare`).
- `/admin` shows **Release 16**.

### Checked

- In a real browser, against a local copy of the Worker with 45 test accounts:
  - signed in, opened Maintenance and pressed the button;
  - 3 batches ran, and the page reported *Done: 45 accounts compared*;
  - it named the 23 stale entries as `already-watched`;
  - no page errors.
- `tests/shelf-shadow.test.mjs` checks:
  - one round spread over two batches;
  - totals carried between batches;
  - the result saved for Check jobs;
  - admin-only access.
- `bash verify.sh` and the `MLA_TEST_V2_LISTS_READ=1` run pass (counts in the commit).

**Steps:**
1. Deploy `release-16-NEW-worker.js`. Check that `/admin` says **Release 16**. There is no database step.
2. `/admin` → **Maintenance** → **Compare shelves now**. Keep the page open until it says **Done** (a few minutes for 709 accounts).
3. Send everything it shows under the button.

**Rollback:** paste the previous file. Nothing is stored differently.

---

## Release 17: what the comparison's reasons showed

**Branch point:** this branch after Release 16, which is live.

The first comparison with reasons (Release 16, 709 accounts) read **19.42% different**:
- **Continue Watching:** 840 the same, 198 only in the old, 26 only in the new, 26 not known yet.
  - Only in the old: `already-watched` 93, `other` 50, `schedule-nothing-after` 44, `dismissed` 6, `different-episode` 5.
  - Only in the new: `not-stored` 16, `different-episode` 10.
- **Airing Next:** 218 the same, 6 only in the old, 25 only in the new, 11 not known yet.

The owner also noted 748 accounts against the 709 compared.

### What it changes

- **The old Continue Watching kept offering an episode already watched** (`05_` `cwEntriesStillAhead`, `26_` playback ping and media server webhook). This is the 93 `already-watched` differences, and visitors can see it on the live site.
  - After a play, the old code asks TMDB for the next episode. When there is none yet, it put the show's old entry back. After someone watched the newest episode, that entry was the episode they had just watched.
  - The show was not marked as fully watched, so the episode sweep never looked at it again. The entry stayed until the person played that show again, even after the next episode aired.
  - Now only an entry still ahead of what was watched is put back. Otherwise the show is marked fully watched, and the sweep adds the next episode when it airs.
  - The worked-out shelves never had this mistake.
  - Entries already stuck stay until the person's next play of that show, or until `FF_SHOW_SCHEDULE` replaces the old list.
- **The comparison leaves out the old list's own mistakes when judging the new one** (`47_`).
  - A second rate, `rateNew`, leaves out `already-watched`.
  - That is the number the switch waits on (under 1%). `/admin` shows both rates.
- **A heavy watcher's older shows were left off the new shelves** (`39_`).
  - Continue Watching and Airing Next read at most 200 of an account's shows, the most recently watched first. The old list has no such limit.
  - The limit is now 1000. A new reason, `beyond-limit`, names any show still past it.
  - The 50 `other` differences were most likely this. If they were, they drop to about 0 on the next comparison.
  - If `other` remains, its detail now shows the stored entry and what the new shelf has for that show.
- **`schedule-nothing-after` (44) says more.** The detail now includes:
  - the stored entry's own air date, and whether it was marked unaired;
  - how long ago the schedule was last checked.

  In the examples, most of these entries are for shows TMDB lists as Ended or Canceled, or for a next season with no date. They look like old entries the old list never removed, but the next comparison will show it.
- **Accounts made after the history copy are now copied** (`37_`, new `58_activity-copy-new.js`).
  - The copy only ran when pressed in `/admin`, and a finished run stayed finished. With `FF_EVENT_TRACKING` on, Start over is refused. So an account made since then could never be copied, and its watch history stayed in the old storage (748 − 709 = 39 accounts).
  - **Copy history** now carries on with accounts made after a finished run.
  - A new hourly job, `activity.copy-new`, does that on its own. It runs up to 3 copy steps an hour while `FF_EVENT_TRACKING` is on, and is one count query when there is nothing new.
  - Each account is served from the activity database once its copy is done, exactly as the first 709 were.
- `/admin` shows **Release 17**.

### Checked

Tests in `tests/review-fixes-2026-10-04.test.mjs`, `tests/activity.test.mjs` and `tests/shelf-shadow.test.mjs`. Each new test was also run against the code without its fix, and fails there.
- **Continue Watching:** a ping for the newest episode no longer leaves that episode in Continue Watching, and marks the show fully watched. An entry still ahead of what was watched is kept.
- **Newer accounts:** an account made after the copy finished is copied by Copy history and by the hourly job, then served from the activity database.
- **The rates:** both rates on a known case.

`bash verify.sh` and the `MLA_TEST_V2_LISTS_READ=1` run pass (counts in the commit).

**Steps:**
1. Deploy `release-17-NEW-worker.js`. Check that `/admin` says **Release 17**. There is no database step.
2. `/admin` → Maintenance → **Compare shelves now**, and send everything it shows.
3. Within a few hours `activity.copy-new` copies the newer accounts. Check jobs shows it under `activity.copy-new`.

**Rollback:** paste the 16 file. Accounts already copied stay copied. That is correct: they are served from the activity database the same way as every other copied account.

---

## Release 18: what switching would lose, and a safety net for shows the schedule does not know

**Branch point:** this branch after Release 17, which is live.

Release 17's comparison (709 accounts):
- **The rates:** 15.76% different, and 9.22% leaving out `already-watched`.
- **The 50 `other` are gone.** "The same" rose from 840 to 892, which confirms the 200-show limit was their cause.
- **Continue Watching, only in the old:**
  - `already-watched` 95;
  - `schedule-nothing-after` 44;
  - `dismissed` 6;
  - `different-episode` 5.
- **Continue Watching, only in the new:** `not-stored` 16, `different-episode` 10.
- **Airing Next:**
  - only in the old: `no-upcoming` 4, `next-already-aired` 1;
  - only in the new: `not-stored` 27.
- 27 Continue Watching shows and 12 Airing Next shows were "not known yet".

### Reading the remaining differences

The 1% gate assumed the stored shelves were right. They are often not:
- **`schedule-nothing-after` (44): each stored episode comes after TMDB's last aired episode, and has no date.** In the examples:
  - S3E1 of a cancelled show;
  - S25E1 and S3E1 premieres of returning shows that have no air date;
  - S28E42 when TMDB's last aired is S28E41 and nothing is scheduled.

  The playback ping and the webhook take TMDB's next episode whether or not it has aired, so the old list offered episodes nobody can watch yet. These are now `not-aired-yet`.
- **`dismissed` (6):** the person dismissed the show, and has watched nothing since. By the rule both lists share, the dismissal stands.
- **Airing Next `no-upcoming` / `next-already-aired` (5):** the old entry is for an episode that has already aired, or for a show with nothing coming.
- **New list only, Airing Next `not-stored` (27):** the old Airing Next looks at only a person's 60 most recently watched shows (`AIRING_NEXT_SERVER_MAX_SHOWS`), and rebuilds each account at most every 6 hours. These are real upcoming episodes it missed.
- **New list only, Continue Watching `not-stored` (16):** the next aired episode of a show in progress, which the old list does not have.
- **New list only, `different-episode` (10):** most are the new list's correct episode standing in for an `already-watched` old one. They are now `replaces-old-mistake`.
- **Shows "not known yet":** these would have dropped off the shelves with `FF_SHOW_SCHEDULE` on. The daily `show.watchers` job only makes schedule rows for titles stored as series, so a show matched to a movie row never gets one.

### What it changes

- **Safety net** (`39_` `shelfStoredForUnknown`, `40_`). With `FF_SHOW_SCHEDULE` on, a show the schedule does not know yet keeps the entry it had, in both Continue Watching and Airing Next, instead of dropping off. The switch had no test until now; it has one.
- **A verdict on switching** (`47_`, `03_`). The comparison now ends with *If FF_SHOW_SCHEDULE were on now*:
  - **lost:** entries the old list has that are not its mistakes;
  - **changed:** shows offered at another episode;
  - **added:** entries only the new list has;
  - **old-list mistakes put right.**

  Old-list mistakes, by the rules both lists share:
  - `already-watched`;
  - `not-aired-yet`;
  - `dismissed`, `dropped`, `hidden`;
  - `no-upcoming`, `next-already-aired`;
  - `replaces-old-mistake`.

  `rateNew` leaves all of these out.
- `/admin` shows **Release 18**.

### Recommendation

From Release 17's numbers, the verdict should read about **0 lost, 5 changed, 43 added**:
- the 5 changed are One Piece-style numbering, where the old entry had S23E1156 and the new list has S23E26;
- the 43 added are upcoming or aired episodes the old lists missed.

If Release 18's comparison shows 0 lost, turn `FF_SHOW_SCHEDULE` on. It is reversible: delete the variable to go back to the stored shelves. That replaces the 1% rule, which measured agreement with a list we now know to be wrong in about 160 places.

### Checked

- **`tests/shelf-shadow.test.mjs`:** the reasons, `rateNew`, and the verdict on a known case.
- **`tests/activity.test.mjs`:** with `FF_SHOW_SCHEDULE` on, a show without a schedule keeps its stored entry; once its schedule arrives, the entry is worked out. This test fails without the safety net.
- `bash verify.sh` and the `MLA_TEST_V2_LISTS_READ=1` run pass (counts in the commit).

**Steps:**
1. Deploy `release-18-NEW-worker.js`. Check that `/admin` says **Release 18**. There is no database step.
2. `/admin` → Maintenance → **Compare shelves now**, and send the result. Mainly the line starting *If FF_SHOW_SCHEDULE were on now*.
3. If it says 0 lost: Worker → Settings → Variables and Secrets → add Text `FF_SHOW_SCHEDULE` = `1` → Deploy. Look at your own Continue Watching and Airing Next in Stremio and on the site. To undo, delete the variable.

**Rollback:** paste the 17 file, after deleting `FF_SHOW_SCHEDULE` if it was added.

---

## Release 19: the page signs with its session, and pages work after a reload

**Branch point:** this branch after Release 18, which is live with `FF_SHOW_SCHEDULE` on.

The owner chose the sign-in move as the next step. This is its first stage. Until now the page sent the Account Key in the body of every request that reads or saves the account (`/api/creator/*`). Every such request has also given the browser a 30-day session cookie since `FF_SESSIONS`, and the server already accepts that session in place of the key (`authenticateCreator`). So the page can stop sending the key.

### What it changes

- **`creatorApiFetch`** (`16_`; all 34 page calls to `/api/creator/` go through it).
  - **Routes covered:** `sync/*`, `lists*`, `track-status`, `scrobble-token` and `scrobble-seen-users`.
  - **When the key is left out:** once the server has confirmed that this browser holds a session for the account, requests to those routes go without the key. The confirmation is the new `X-MLA-Session` response header, needed because the page cannot read the HttpOnly cookie. The page remembers it per account in `localStorage` (`myListAddon:sessionFor`).
  - **When the session is gone:** if it has expired, or the person signed out elsewhere, the server answers 401. The request is then sent once more with the key, exactly as before, and that also starts a new session. **Nobody is signed out by this.**
  - **Before a session is known:** a fresh browser, or a server without sessions, works as before.
  - **Routes that keep the key:** signing in (`restore`), creating an account, recovery, key resets and deleting. There, the key is what is being checked.
- **Counter:** `/admin` → Creators shows *Saves that sent the Account Key today* and *… in the last 7 days* (stats kind `authkey`). It only counts the routes above. When it stays near zero, the next stage (the 60-day notice) can be planned.
- **Pages loaded with no scripts running after a reload** (`02_` `withSecurityHeaders`). This is a bug that is live today, found while checking this release in a real browser.
  - **Why:** a page answered with "not modified" (304) carried a new `Content-Security-Policy` nonce. The browser keeps its stored page but takes the 304's headers, so every script in the stored page, carrying the old nonce, was refused. That affected the classic page and the new interface alike: on a reload, or on a revisit the browser checked with the server, the page appeared but none of its scripts ran. It stayed like that until a page came back fresh.
  - **Fix:** a 304 now carries no policy header, so the browser keeps the stored one, which matches the stored page.
- `/admin` shows **Release 19**.

### Checked in a real browser

The test signs in as the page does, with the name and key in storage, against a local copy of the Worker, then reloads.
- **First visit:** the 4 requests made before any session existed sent the key. Every request after that went without it: `sync/load`, `sync/save`, `lists`, `lists/items`, all answered 200.
- **After a reload:** only the sign-in check (`restore`) sent the key, and every save went without it. No page errors, with the service worker on and off. Before the fix, the reload left the page with `ORIGIN is not defined` and no account requests at all.
- **Tests** in `tests/session-signed-requests.test.mjs`:
  - the server: session-only saves, another account refused, the header, the counter;
  - the page: a fresh browser, a known session, another account, an expired session, the routes that keep the key, and that every page call goes through the helper;
  - the 304 check. It fails without the fix.
- `bash verify.sh` and the `MLA_TEST_V2_LISTS_READ=1` run pass (counts in the commit).

**Steps:**
1. Deploy `release-19-NEW-worker.js`. Check that `/admin` says **Release 19**. There is no database step.
2. Use the site as normal: sign in, edit a list, mark something watched, then reload the page a couple of times. Everything should keep working.
3. After a day, open `/admin` → **Creators**. *Saves that sent the Account Key today* should be small: one burst per browser that had no session yet.

**Rollback:** paste the 18 file. Sessions and keys both keep working either way.

---

## Release 20: sign-in move stage 2, and backups that are checked every day

**Branch point:** this branch after Release 19, which is live.

The owner's answers to the next-steps list (2026-10-05):
- They set `INSTALL_MIGRATION_PERCENT=10`.
- They removed the Cloudflare app's GitHub access and `CF_ANALYTICS_TOKEN`.
- They asked for:
  - sign-in stage 2 (8);
  - the backup check (15);
  - Better Posters cleanup "if they keep working" (12);
  - retiring the classic page (13);
  - deleting the unused screens (14).

### What it changes

- **Sign-in move, stage 2** (`16_` `CREATOR_SESSION_ROUTES`, `02_` `CREATOR_SESSION_PATH_PREFIXES`; 14 more page calls go through `creatorApiFetch`).
  - These requests are now signed by the session as well:
    - the sign-in check every page load makes (`/api/creator/restore`);
    - previews and install links with personal rows (`/api/preview`, `/api/save`);
    - feedback;
    - likes (`/api/lists/like`, `/api/channel/like`);
    - unpublishing a channel.
  - A key reset ends every session of the account, so a browser left with the old key is still signed out, through the retry.
  - **A request with neither a key nor a live session is refused at once.** It used to run PBKDF2 on an empty key.
  - **A keyless miss on `restore` is not noted as a failed attempt:** nothing was guessed.
  - The `X-MLA-Session` header is now also sent on those routes.
  - Real browser, after a reload: no request sends the key, the sign-in check included.
- **Backups prove they restore** (`.github/scripts/d1-backup-verify.mjs`, `d1-backup.yml`). Before uploading, the daily job:
  1. decrypts the file it keeps;
  2. loads it into an empty database;
  3. compares every table's row count with what it read from D1.

  A backup that does not open fails the run that day, with the reason. Run by hand from this branch on 2026-10-05: both databases restored with every count matching. The daily run picks it up once this is on `main`.
- **Better Posters (12): nothing removed yet, on purpose.** Production serves them from R2. The old KV copies (`bpimg:v1:`) expire by themselves 60 days after they were stored, so the last ones go by about 2026-11-29. The leftover KV code goes after that, when it can no longer serve anything.

  `prewarmBetterPosters` stays: it is what has posters ready in R2 before anyone asks for them. Removing it would show the plain poster first for every title nobody had viewed yet.
- `/admin` shows **Release 20**.

### Checked

- **`tests/session-signed-requests.test.mjs`:**
  - `restore` with the session alone;
  - a keyless miss not noted, while a wrong key still is;
  - a personal-row preview;
  - that every page call to these routes goes through the helper.
- **`tests/d1-backup.test.mjs`:**
  - a whole dump restores;
  - a cut-short dump, wrong counts and garbage fail;
  - both live schemas, whose CREATE statements span lines, restore when read from a file line by line. That case failed the first version of the check.
- `bash verify.sh` and the `MLA_TEST_V2_LISTS_READ=1` run pass (counts in the commit).

**Steps:**
1. Deploy `release-20-NEW-worker.js`. Check that `/admin` says **Release 20**.
2. Use the site as normal, including a reload or two.
3. `INSTALL_MIGRATION_PERCENT`: if `/admin` → Maintenance → **Install links** looks fine a day after you set it to 10, raise it to `50`, then to `100` a day later.

**Rollback:** paste the 19 file.

## Release 21: one page, and the unused screens deleted

**Branch point:** `main` after PR #15 (Release 20, live).

The owner decided both on 2026-10-05: retire the classic page (13) and delete the screens nobody can reach (14).

### What it changes

- **The classic page is retired** (`02_`, `09_`–`16_`, `25_`).
  - Every visitor gets the new interface. The `FF_NEW_UI` cookie and the `FF_NEW_UI` variable are no longer read. The variable can be deleted from the dashboard; leaving it does nothing.
  - An old link with `?ff_new_ui=0` or `=1` is sent to the same address without it, and the old cookie is cleared.
  - Deleted with it:
    - the classic tab bar and bottom bar;
    - the floating "Unsaved changes to install link" banner (it never showed on the new interface);
    - Settings → Backup's "Import from Install / Configure Link" box. The new interface never offered it: an install id hands back connected accounts' tokens (SECURITY_AUDIT.md S-02).
  - The page flag the browser code checked (`NEW_UI`) is gone, so there is one page to render, cache and test.
- **`/api/bulk-resolve` stays.** The new interface still uses it: Settings → External Accounts & API Keys → **Import List** resolves titles through it. Only the classic page was expected to use it, and it was not the only one.
- **Screens taken off the new interface are deleted** (`24_`, `22_`, `09_` CSS). Each had no place on the page any more:
  - Discover's **Explore** section (its source and sort chips moved to Search → Lists, which stays);
  - the Lists view's **Your lists** cards, with Share, Show on home screen, Save to an account and Export. The **Add titles** search in the list editor stays;
  - the queue behind a signed-out "Save to an account" (`22_`). It could never be filled without the button. Creating an account still moves every browser-only list up;
  - Settings' **Account** and **Connections** cards. Your Account and External Accounts & API Keys hold the same buttons. **Devices** and **Install link** stay;
  - the install bar's drawing code. Its state stays: the Install link card reads it.
- **Fixed: a page opened at a view's own address came up on Discover** (`16_` `switchTab` / `switchCatalogsSubmenu`, `24_` `initAppShell`). This is live today, found in a real browser while checking this release.
  - Opening `/settings`, `/channels`, `/search` or `/catalogs` directly (a bookmark, a reload while on that view) showed Discover. At startup the classic page's tab code rewrote the address to `/` before the new interface's router read it.
  - Those rewrites were classic-only and are deleted, so the router reads the address the page was opened at.
  - Opening `/` reopens the view used last, as before. The address now names that view, not always `/discover`, and the view's own cards are drawn (Settings' Devices and Install link were missing).
  - Real browser: every view's address opens that view; `/lists/<slug>` and `/#/item?...` share links still open the list or the title; Back returns to the previous view; no page errors.
- About 1,800 lines of source removed; the Worker file is about 90 KB smaller.
- A timing test that could fail when its run crossed a minute boundary (`/api/recommendations` limits) now sends twice the limit and some, like the other one fixed earlier.
- `/admin` shows **Release 21**.

### Checked

- `tests/app-shell.test.mjs` is rewritten for one page:
  - every combination of cookie and variable gets the new interface;
  - none of the classic page's parts are left;
  - an old `?ff_new_ui=` link is redirected and the cookie cleared, never off the site;
  - the browser code reads no `NEW_UI`.
- Tests for the deleted screens are deleted with them. That includes `app-shell-explore` and `app-shell-local-lists`, and the cases that checked a screen did nothing on the classic page.
- The browser-side tests now load the one page. Two tests that counted every request a page makes now pass, because Explore no longer fetches lists at startup.
- `verify.sh` renders and checks one page. Its separate "new UI shell page" step, and the CI step of the same name, are gone: that page is the one step 4 checks.
- `tests/app-shell-client.test.mjs` adds two tests for the address fix. Both fail on Release 20 and pass on 21:
  - nothing rewrites the address before the router reads it;
  - `/` settles on the view used last, and draws it.
- `bash verify.sh` and the `MLA_TEST_V2_LISTS_READ=1` run pass (counts in the commit).

**Steps:**
1. Deploy `release-21-NEW-worker.js`. Check that `/admin` says **Release 21**.
2. Look around the site: Catalogs, Lists (make or edit a list, use Add titles), Search → Lists, Settings (Devices, Install link, External Accounts → Import List).
3. Optional: delete the `FF_NEW_UI` variable. It does nothing now.

**Rollback:** paste the 20 file. The classic page comes back for browsers that chose it, as before.

## Release 22: the design system (phase 1)

**Branch point:** `main` after PR #16 (Release 21, live). Branch `feat/design-system-phase-1`, brought up to date with `main` by a merge commit.

### What it changes

- **Design system:** design tokens, buttons, toggles and form controls share one look across the page.
- **Settings is split into six tabs.** Two new addresses open on their tab, also after a reload: `/settings/display` and `/settings/scrobble`. They are served by the existing sub-path route (`25_`).
- **Title search in the custom list editor:** search for a title and add it, with an "Added ✓" mark on the ones already in the list.
- **Import List and Import Channel modals.**
- **Quick Add networks are grouped into categories**, with an "added" state on the ones already in the lineup.
- **Discover → All names rows "X: Movies" and "X: Shows"**, and Customize on one opens it named "X".
- **A ⋯ menu on presets.**
- **Owner's review changes (2026-10-05):**
  - Channels → My Channels: the **New channel** template panel is removed (`24_`, `13_`), with its tests. A saga can no longer be added from there signed out.
  - **One Refresh button** (`refreshButtonHtml`, `09_`) in Discover's look, used by Catalogs, Lists (My Lists, Liked), Channels (My Channels, Published) and Discover. It replaces the plain text buttons.
  - Settings → Account & Security: the **Devices** and **Install link** cards are removed (`24_`, `15_`), with their tests. Catalogs' Generate Install Link stays.
- **New service worker cache names** (`mylists-assets-v4`, `mylists-shell-v4`). Each browser drops its old page cache once.
- `/admin` shows **Release 22**.

### Fixed in review (never live)

- **The service worker broke provider sign-ins** (`25_` `SERVICE_WORKER_JS`). It rebuilt each page load as a same-origin request, which follows redirects inside the service worker: Connect Trakt / Simkl / MDBList / TMDB showed the cached homepage, and the sign-in callback failed with `net::ERR_FAILED`. Page loads go to the network untouched again, as in Release 21. `tests/service-worker.test.mjs` covers it.
- **A broken regex escape** (`19_`): `\s` reached the browser as `s`, so Customize on "Trending: Movies" was not named "Trending". CI had been red on `tests/client-escapes.test.mjs` since `8c0961b`.
- **The custom list search marked a title "Added ✓" by title alone**, so a remake or a show sharing a movie's name could not be added. It now compares type, title and year (`21_`).
- **Quick Add marked a network added when any catalog had the same name**, for example a Netflix streaming catalog (`20_`).

### Checked

- Merge with `main`: all conflicts resolved so the page renders one interface (no `newUi`), Backup → Export/Import JSON keeps its box, and the install-link import stays removed (SECURITY_AUDIT.md S-02).
- `tests/service-worker.test.mjs` fails on the branch's service worker and passes on the fixed one.
- Real Chromium, with the redirect harness: Connect Trakt reaches the provider, and the callback returns to `/?connected=trakt` (results in the commit).
- `bash verify.sh` and the `MLA_TEST_V2_LISTS_READ=1` run pass (counts in the commit).

**Owner steps:**
1. Deploy `worker_entry_combined.js`. Check that `/admin` says **Release 22**.
2. In a browser that has visited the site before, click **Connect** for Trakt (or any provider). Confirm it reaches the provider and comes back connected.
3. Look around: Settings (all six tabs, `/settings/display`), Discover → All, the custom list editor search, Quick Add.

**Rollback:** paste the 21 file.

## Release 23: Connect Trakt with a code, asked from the browser

**Branch point:** `main` at `b6c72a5` (PR #21), which is live as *Release 22 (build e9e1445b49)*.

**The problem (owner, 2026-10-06):** Settings → Trakt → *Connect with PIN / Code* showed **ERROR** and *Trakt is busy (rate limit). Please wait a few seconds and try again*, every time. Connect Trakt had worked on Release 22, and none of the Trakt connect code changed after it. Trakt was refusing the Worker: the code request went out from the Worker, which shares its address and the site's Trakt app with every catalog row the site loads from Trakt, and Trakt answered 429.

### What it changes

- **The code is asked for from the visitor's browser first** (`requestTraktDeviceCode`, `17_`). Trakt answers the code request without any secret and allows pages on other sites to call it: a real preflight from `https://mylistsaddon.com` returned `access-control-allow-origin: *` with `trakt-api-key` allowed. So the request goes out from the person's own connection, which Trakt is not limiting. The page's security policy already allows it (`connect-src https:`).
  - The page gets the site's Trakt app id in its per-visit preamble (`TRAKT_PUBLIC_CLIENT_ID`, `16_`), not in the shared bundle. It is not a secret: it is in every trakt.tv sign-in address the site sends people to. A person's own Client ID, when they set one, is used instead, as before.
  - The Worker route `/api/trakt/device/code` stays as the fallback (a browser that cannot reach Trakt).
- **Approving still goes through the Worker** (`/api/trakt/device/token`), because it needs the site's Trakt secret. When Trakt slows those checks down, the window now says so (*Trakt is answering slowly...*) instead of sitting silent until the code expires.
- **A refusal says what Trakt said** (`traktLimitNote`, `25_`): Cloudflare's own block on Trakt's side (*Cloudflare 1015*) or Trakt's limit by name (its `X-Ratelimit` header), and how long it asked to wait. Used by the code route and by the browser sign-in's token exchange (*Connect Trakt Account*), whose error used to show a slice of Cloudflare's HTML.
- **A long wait is said, not cut short.** The route handed back at most 30 seconds of Trakt's `Retry-After`, and the page retried once after it, into a limit that lasted minutes. Now the whole wait is handed back, and the page retries only a wait of 30 seconds or less.
- `/admin` shows **Release 23**.

### Checked

- `tests/trakt-connect.test.mjs` (7 tests). Six fail on the live `main` and pass here:
  - the code comes from Trakt directly, with the app id only, and the Worker is not asked;
  - a long wait is said and not retried early;
  - a slowed approval says so;
  - the route names Trakt's limit, or Cloudflare 1015, and the whole wait;
  - the app id is in the per-visit preamble, not the shared bundle.
  The seventh (the Worker fallback) passes on both.
- Real Chromium, with Trakt's answer played by the test: the page calls `https://api.trakt.tv/oauth/device/code` itself (the security policy and CORS let it through), shows the code, and the Worker is asked only for the approval check.
- `bash verify.sh` and the `MLA_TEST_V2_LISTS_READ=1` run pass (counts in the commit).

**Steps:**
1. Deploy `release-23-NEW-worker.js`. Check that `/admin` says **Release 23**.
2. Settings → Trakt → **Connect with PIN / Code**. A code should appear. Enter it at trakt.tv/activate and wait for *Trakt Connected*.
3. If the window shows an error, send a screenshot: it now names what Trakt said.

**Rollback:** paste the live `main` file (Release 22, build e9e1445b49).

## Release 24: Compare shelves says why a show is not known yet

**Branch point:** `main` after PR #26 (Release 23, live).

**Why:** the comparison of 2026-10-06 found nothing different and nothing lost, so the next step is removing the legacy Continue Watching / Airing Next writers (P5-4, second half). Two numbers stand in the way: 26 Continue Watching and 9 Airing Next shows "not known yet" by the schedule. Those shows keep their stored entry (`shelfStoredForUnknown`), and only the legacy writers keep those entries current. The comparison counted them with no reason, and the site's database is not reachable from here, so the cause has to be reported by the comparison itself before it can be fixed.

### What it changes

- **Each "not known yet" show gets a reason** (`shelfShadowUnknownWhy`, `47_`), counted per shelf (`unknownWhy`), with up to 10 named examples (title, year, ids):
  - `movie-row`: the title's media row is a movie, and only series get a schedule row (`recountShowWatchers`, `46_`);
  - `no-schedule-row`: a series nobody has been counted for yet (`show.watchers` is daily);
  - `not-counted`: its row says nobody watches it, so `show.refresh` never takes it;
  - `refresh-tried`: `show.refresh` took it and kept no answer (TMDB failing for it, or a refresh under way), with when it is tried next;
  - `waiting-refresh`: due, and the hourly `show.refresh` has not reached it, with for how long.
- `/admin` → Maintenance → **Compare shelves now** prints *Why not known yet* under each shelf and *Not known yet, examples*.
- It only reads, like the rest of the comparison. `/admin` shows **Release 24**.

### Checked

- `tests/shelf-shadow.test.mjs`:
  - a new test with one show for each reason;
  - the movie-row and refresh-tried shows of the existing fixture;
  - the reasons surviving the page carrying the round between batches.
- `bash verify.sh` and the `MLA_TEST_V2_LISTS_READ=1` run pass (counts in the commit).

**Steps:**
1. Deploy `release-24-NEW-worker.js`. Check that `/admin` says **Release 24**.
2. `/admin` → Management & Tools → Maintenance → **Compare shelves now**. Send the whole result, including the *Why not known yet* lines and the examples.

**Rollback:** paste the 23 file.

## Release 25: shows filed as movies, and schedule rows made hourly

**Branch point:** this branch after Release 24, which is live.

**What Release 24's Compare shelves found** (2026-10-06): of the 26 Continue Watching shows "not known yet", 17 are **movie rows** (Dark Matter, The Shield, Criminal Minds, The Agency, ...) and 9 are series with **no schedule row** (Werewolf, Black Clover, Planet Earth II, ...); the 9 on Airing Next are the same 9.

- **Movie rows.** A list saved the title first, as a stub with the list's guess: an item with no type is filed as a movie (`normalizeMediaRef`, `29_`). The plays then found that row by its IMDb id. Only series get a schedule row, so these shows could never be known. `media.retry` should have mended the stubs, and could not: its upgrade sets TMDB's id, the show's TMDB id was already on another row (the same show, saved once by TMDB id), so the whole upgrade was ignored, and tried again a week later, for ever.
- **No schedule row.** `show.watchers` makes the row for every series with progress, but it ran once a day. A show that gained progress from a copy or a sync, not a play, waited for it.

### What it changes

- **Shows filed as movies are re-filed, hourly** (`refileSeriesFiledAsMovies`, `46_`, run by `show.watchers`). For up to 25 movie rows with episode progress an hour, TMDB is asked what the IMDb id is:
  - a show: the row becomes a series, with TMDB's name, year and poster, and TMDB's id unless another row already holds it (then none, and `show.refresh` finds the show by its IMDb id);
  - anything else (TMDB knows it as a film or not at all, or the row has no IMDb id): left as it is, and asked about again a day later.

  The row keeps its id, so every list entry, play and progress row on it stays where it is. The same run makes its schedule row, and the next `show.refresh` fills it.
- **The stub upgrade no longer gives up** (`resolveMediaBatch`, `29_`). When TMDB's id is already on another row, the stub still takes TMDB's kind and facts, without that id. And a stub whose kind TMDB corrects takes TMDB's id, never the one it had: a movie's TMDB id kept on a show pointed `show.refresh` at some other show. Merging the two rows for one title stays a later task.
- **`show.watchers` runs hourly, not daily** (`SHOW_WATCHERS_EVERY_MS`). It is one grouped read of `show_progress` (0.3 s on the live site), plus at most 25 TMDB lookups while shows filed as movies remain.
- `/admin` shows **Release 25**.

### Checked

- `tests/show-refresh.test.mjs`: one run re-files a stub filed as a movie (TMDB's id and facts), and a second show whose TMDB id another row holds (no id). It leaves a real film alone, and asks about the film again a day later, not every hour. The next refresh fills both schedules, and the shelves then know both shows.
- `tests/lists-v2.test.mjs` (fail on Release 24, pass here):
  - a stub filed as a movie whose show's TMDB id is on another row is upgraded, without the id;
  - a stub TMDB corrects never keeps the old kind's TMDB id.
- `tests/jobs.test.mjs`: `show.watchers` is due again an hour after it runs.
- `bash verify.sh` and the `MLA_TEST_V2_LISTS_READ=1` run pass (counts in the commit).

**Steps:**
1. Deploy `release-25-NEW-worker.js`. Check that `/admin` says **Release 25**.
2. Wait about two hours (one `show.watchers` run, then one `show.refresh`), then `/admin` → Maintenance → **Compare shelves now**, and send the result. *Not known yet* should be down to the few TMDB cannot place.

**Rollback:** paste the 24 file. Rows already re-filed stay series, which is what they are.



## Release 26: the audit fixes (PR #29), and a shortened job period applies at once

**Branch point:** `main` at `46c89ea` (PR #29). Live before it: Release 25 (build 433aaf4953).

### What it changes

- **PR #29, 14 audit fixes from another session** (each with a test that fails without it; the commit messages have the detail):
  - sign-in: the credential-guess budget is spent before the key is checked, and given back when it was right (AUTH-002); forgot-username no longer runs the key hash against 50 accounts per request (DOS-001); a v2 install link carries tracking only when it asks for it (AUTH-001);
  - a scrobble token stops working the moment its account is deleted (AUTH-003); sessions revoked on one Worker instance stop working on the others within 10 s, not 60 (SESS-001);
  - **behaviour change:** an unpublished or unlisted channel's `/channels/owner/name` address stops opening; its share code still works (CHAN-001);
  - anonymous search is limited to 60 a minute per address, and search-query records to 20,000 a day (DATA-001);
  - chart snapshots are not made for made-up regions or empty charts (SNAP-001); installs with a live Creator list skip the materializer (MAT-001);
  - with `FF_EVENT_TRACKING` on and `DB_ACTIVITY` missing, tracking answers 503 instead of writing into the frozen old copy (CFG-001);
  - error responses never carry database error text, and a stray `%` in an address is no longer a 500;
  - tests: the route guard sees regular-expression routes (HOLLOW-001); CI runs the suite a third time with `FF_MATERIALIZER` on (HOLLOW-002).
- **A shortened job period applies at once** (`pullInShortenedPeriods`, `45_`). A periodic job books its next run with the period it had when it ran, so Release 25's `show.watchers` (daily to hourly) first waited out 22 hours. The first cron tick of each new Worker instance now pulls a waiting job in to its last start plus its current period. Jobs sent and not yet run, jobs that never ran, and retries are left alone. Once per instance: a period only changes with a deploy.
- `/admin` shows **Release 26**.

### Checked

- `tests/jobs.test.mjs`: a job booked a day ahead on its old period runs on its new hourly one at the next tick of a new instance; jobs booked for their own period keep their time. Fails on Release 25. The dispatcher's statement budget per tick allows the one extra statement (once per instance).
- `bash verify.sh`, the `MLA_TEST_V2_LISTS_READ=1` run and the `MLA_TEST_FLAGS=FF_MATERIALIZER` run pass (counts in the commit).

**Steps:**
1. Deploy `release-26-NEW-worker.js`. Check that `/admin` says **Release 26**.
2. Use the site as normal: sign in on a second device or browser, search, open a list.

**Rollback:** paste the 25 file.

## Release 27: the old shelf jobs pass over accounts served from the schedule

**Branch point:** `main` at `11c1a49` (Release 26, merged by PR #30). Live before it: Release 26 (build 19b52bc22d).

### What it changes

- **P5-4, second half.** Since `FF_SHOW_SCHEDULE` went on (2026-10-04), every account's Continue Watching and Airing Next are worked out from `show_schedule` when they are read. The two old background jobs, `cron.episodes` (`checkForNewEpisodes`) and `cron.airing-next` (`refreshAiringNextSweep`), still read each account's whole record every 4 minutes, looked its shows up on TMDB, and saved the whole record back. They wrote a stored copy that is read only for a show the schedule does not know yet, and the last Compare shelves had none of those.
- Both jobs now pass over an account whose record is served from the activity database while `FF_SHOW_SCHEDULE` is on (`legacyShelfSweepSkips`, `40_`). They still sweep any account on the old storage (one whose history copy has not finished).
- **Reversible with no data change:** with `FF_SHOW_SCHEDULE` off, both jobs sweep every account again, as before.
- **Kept on purpose:**
  - the two jobs themselves, for accounts on the old storage;
  - the website's own shelf builders (`updateContinueWatching`, `refreshAiringNext`, `21_`). They update the shelves as soon as something is watched, and they keep the stored entry of a show the schedule does not know yet;
  - the stored lists, while `shelfStoredForUnknown` reads them.
- `/admin` shows **Release 27**.

### Checked

- `tests/activity.test.mjs`: with `FF_SHOW_SCHEDULE` on, a cron tick looks up none of a copied account's shows on TMDB and saves nothing for it, while an account on the old storage is still swept. With the flag off, both are swept. The first test fails when the skip is taken out.
- `bash verify.sh`, the `MLA_TEST_V2_LISTS_READ=1` run and the `MLA_TEST_FLAGS=FF_MATERIALIZER` run pass (2,327 tests each).

**Steps:**
1. Deploy `release-27-NEW-worker.js`. Check that `/admin` says **Release 27** (build a7953c77f6).
2. Over the next day, check that Continue Watching and Airing Next still look right: watch an episode, then check that the next one shows up. Watch for a show whose new episode has aired.
3. Optional: `/admin` → Maintenance → **Check jobs**. `cron.episodes` and `cron.airing-next` should keep running, with none failing.

**Rollback:** paste the 26 file.

## Release 28: duplicate titles (count, preview, merge), and the build date on /admin

**Branch point:** `main` at `d754751` (PR #37), live as build d349e2f0ce.

### What it changes

- `/admin` → Management & Tools → Maintenance, under *Compare shelves now*: **Check duplicate titles** (`findDuplicateMedia`, `29_media.js`; `GET /admin/api/jobs/duplicate-media`, admin only). It only reads.
- A title can be stored twice when it arrives once by its IMDb id and once by its TMDB id before anything links them; the unique indexes then keep the two rows apart, and plays, list entries and progress can be split between them.
- It groups rows of one kind by name and year. A group is *likely the same title* when two of its rows have no id that disagrees; different titles that share a name and year each carry their own ids and are reported separately. For each likely group it counts list entries, plays and progress on each copy, and lists 15 examples. Rows with no year are not compared.
- **The count's result (owner, 2026-10-11, build 927e912ba1):** 32,533 titles; 1,147 groups looked stored twice (2,298 rows), 84 with data on more than one copy; 2,839 not looked up, 1,100 IMDb only, 635 TMDB only. The examples showed name and year are not enough (*Alone* 2020, *Swan Song* 2021 and *The Odyssey* 2026 are different films), and the real shape: a row by IMDb id holding the list entries and plays, plus an empty stub by TMDB id, not looked up. The stubs come from the recommendations job (`recordRecommendedMedia`, 53_), which stores TMDB's recommendations by TMDB id alone. Each blocks the other (the unique indexes), so neither is ever completed.
- **Merge duplicate titles** (`mergeDuplicateMedia`, 29_; `POST /admin/api/jobs/duplicate-media-merge`, admin only, audited as `admin.media.merge-duplicates`). Batches of 24 stubs (TMDB id, no IMDb id, not looked up). TMDB says each stub's IMDb id; it is a pair only when another row of the same kind holds that IMDb id and no TMDB id. **Preview** writes nothing. **Merge** moves, per pair:
  - plays, watched counts (added) and progress (the more recent kept) in the activity database, first;
  - then, in one batch: list entries (a list with both keeps one, and its count drops by one), recommendations, daily counts (added), schedule and episode names;
  - deletes the stub, and gives the kept row the TMDB id and anything else it lacked.
- Not prevented yet: the recommendations job can make a new stub for a title stored by IMDb id without a TMDB id. Next: merge such a pair automatically in `media.retry`, after the owner has run this once.
- **No hand-kept release number.** The owner asked why `/admin` said Release 27 for code that was not Release 27: other sessions had not raised it. `WORKER_RELEASE` is gone; `build.py` fills in `WORKER_BUILD_DATE`, and `/admin` reads *Built 2026-10-11 (build d7bca701f6)*. The date is the day the code last changed: when the stamp equals the one in the committed Worker, its date is kept (`build_date`, `build.py`), so building the same code again on a later day (verify.sh, CI) gives the same bytes. The "Counts missing" tool answers with `build` and `builtOn` in place of `release`.

### Checked

- `tests/build-stamp.test.mjs`: an earlier build's date is kept for the same code, and today's is taken for new code; `/admin` shows the date. `tests/analytics-engine-stats.test.mjs` checks the new heading and answer.
- `tests/duplicate-media.test.mjs`: the merge pairs only what TMDB confirms (another film called Alone and a stub with no other copy are left alone), Preview writes nothing, and Merge keeps every play, list entry, recommendation and count, the more recent progress, and completes the kept row. The count finds a show stored by IMDb id and by TMDB id with the plays and progress on each, leaves two different films with one name alone, does not compare a film with a show, changes nothing, and is admin only.
- `bash verify.sh`, the `MLA_TEST_V2_LISTS_READ=1` run and the `MLA_TEST_FLAGS=FF_MATERIALIZER` run pass (2,369 tests each).

**Steps:**
1. Deploy `release-28-NEW-worker.js`. Check that `/admin` says **Built 2026-10-11 (build d7bca701f6)**.
2. Take a backup (GitHub → Actions → the D1 backup → Run workflow), or check that today's ran.
3. Press **Preview** under *Merge duplicate titles* and send the result.
4. Only after we have looked at it: press **Merge**.

**Rollback:** paste the build d349e2f0ce file (`main` at `d754751`).

## Release 29: new duplicate titles are merged every hour

**Branch point:** Release 28 (build d7bca701f6), live. Built 2026-10-11, build c82d81dc04.

### What it changes

- **Release 28's merge ran** (owner, 2026-10-11, after a backup): 1,100 titles merged of 1,140 stored by TMDB id alone; 39 TMDB did not answer for, 1 whose other copy is filed as the other kind. Examples: IF, The Bikeriders, Dark Matter, Them.
- **The hourly `media.retry` merges a new pair** (`retryUnresolvedMedia`, 29_): a stub with a TMDB id and no IMDb id that it tried goes through `mergeDuplicateMedia` with `ids`. The recommendations job (`recordRecommendedMedia`, 53_) keeps making such stubs, and a new one is due at once, so a new duplicate lasts at most about an hour. The job's progress records `merged` and `totalMerged`. A failure there is logged and never fails the retry.
- **The merge also takes rows marked looked up.** When the retry could not give a stub its IMDb id (another row held it), it marked it looked up anyway, without the IMDb id: those were the count's 635 "with only a TMDB id", and Release 28's Merge did not scan them. It now takes every row with a TMDB id and no IMDb id.

### Checked

- `tests/duplicate-media.test.mjs`: media.retry merges a new recommendations stub into the row holding its IMDb id, plays included. `tests/lists-v2.test.mjs`: the retry's answer now carries `merged`.
- `bash verify.sh`, the `MLA_TEST_V2_LISTS_READ=1` run and the `MLA_TEST_FLAGS=FF_MATERIALIZER` run pass (2,376 tests each).

**Steps:**
1. Deploy `release-29-NEW-worker.js`. Check that `/admin` says **Built 2026-10-11 (build c82d81dc04)**.
2. Press **Preview** under *Merge duplicate titles*, then **Merge** if the examples look right (yesterday's backup still holds; the merge only joins TMDB-confirmed pairs). Then **Check duplicate titles**, and send both.

**Rollback:** paste the Release 28 file (build d7bca701f6).

## Release 30: Check duplicate titles shows each copy's other id

**Branch point:** Release 29 (build c82d81dc04), live. Built 2026-10-11, build 26246e5b08.

### What it changes

- After Release 29, *Check duplicate titles* still finds 50 groups. Nearly all are a full row (IMDb and TMDB ids) plus a copy with neither, stored under another scheme's id (`alt_id`: an imported list's or a media server's), most holding list entries or plays (*Dexter*, *American Horror Story*, *X-Men*). TMDB cannot confirm those, so they are not merged.
- The check now prints each copy's other id (and TVDB id). Read-only, nothing else changes. Its answer decides how they are matched: a scheme TMDB can look up, or an id the parser misreads.

### Checked

- `tests/duplicate-media.test.mjs`: the other id is shown. `bash verify.sh` passes.

**Steps:**
1. Deploy `release-30-NEW-worker.js`. Check that `/admin` says **Built 2026-10-11 (build 26246e5b08)**.
2. Press **Check duplicate titles** and send the result.

**Rollback:** paste the Release 29 file (build c82d81dc04).

## Release 31: titles stored under their own name are merged

**Branch point:** Release 30 (build 26246e5b08), live. Built 2026-10-11, build 678af55b84.

### What it changes

- **Release 30's answer:** the 50 copies' "other id" is the title's own name (`alt_id` "Dexter", "X-Men"). An entry that reached `normalizeMediaRef` with no real id kept its name as its id (`parseMediaIdString`'s last fallback). Such a row has no IMDb or TMDB id, is never looked up, and sits apart from the real title, with list entries or plays on it.
- **Merge duplicate titles** now runs a second pass (`mergeNameOnlyMedia`, 29_; the same route with `pass: "name"`). It takes rows with no IMDb or TMDB id whose other id is their own name (no `:`, so another scheme's id such as `kitsu:1234` is left alone). It pairs each one only when exactly one row of that kind, name and year has an IMDb id: two films called *Alone* (2020) leave the copy alone. Merging moves everything as before, and the kept row takes the name as its `alt_id`, so the next entry that only says "Dexter" finds the real one instead of making a copy. There is no TMDB call.
- **The hourly `media.retry`** runs the same pass on the name-only stubs it tried.

### Checked

- `tests/duplicate-media.test.mjs`: Dexter's copy is merged with its list entry and play, and the real row takes the name. A two-way name and a `kitsu:` id are left alone, and Preview writes nothing.
- `bash verify.sh`, the `MLA_TEST_V2_LISTS_READ=1` run and the `MLA_TEST_FLAGS=FF_MATERIALIZER` run pass (2,378 tests each).

**Steps:**
1. Deploy `release-31-NEW-worker.js`. Check that `/admin` says **Built 2026-10-11 (build 678af55b84)**.
2. Press **Preview** under *Merge duplicate titles* and send the second part (titles stored under their own name).
3. If the examples look right, take a backup and press **Merge**. Then run **Check duplicate titles**.

**Rollback:** paste the Release 30 file (build 26246e5b08).

## Release 32: the name-only merge no longer stops on its first title

**Branch point:** Release 31 (build 678af55b84), live. Built 2026-10-11, build 0ddef4e435.

### What it changes

- **The failure.** Release 31's Merge (the name-only pass) stopped on its first pair with *D1_TYPE_ERROR: Type 'undefined' not supported for value 'undefined'*. `mergeNameOnlyMedia` built the kept-row TMDB update with no facts and then dropped it. D1 refuses `undefined` at `bind()` itself, before anything runs. The pair's plays had already moved to the kept row (they move first), and its list entries and the copy stayed. That is safe: every play is on a row that exists.
- **The fix.** `mediaMergeMainStatements` makes that statement only when there are TMDB facts, and binds `null` for any missing fact. Pressing **Merge** again finishes the stopped pair: its activity statements find nothing left to move, then the rest runs.
- **The tests could not see it.** The test D1 (`tests/harness.mjs`) took `undefined` as NULL. It now refuses it at `bind()`, as D1 does. Across the whole suite, only this merge test failed under the stricter rule, so nothing else in the Worker binds `undefined`.

### Checked

- `tests/duplicate-media.test.mjs`: the name-only merge passes under the strict bind. A pair whose plays a stopped run already moved is finished by the next Merge.
- `bash verify.sh`, the `MLA_TEST_V2_LISTS_READ=1` run and the `MLA_TEST_FLAGS=FF_MATERIALIZER` run pass (2,379 tests each).

**Steps:**
1. Deploy `release-32-NEW-worker.js`. Check that `/admin` says **Built 2026-10-11 (build 0ddef4e435)**.
2. Press **Merge** (the backup taken before Release 31's Merge still holds: nothing but one pair's plays changed). Then **Check duplicate titles**.

**Rollback:** paste the Release 31 file (build 678af55b84).

## Release 33: a name with a colon in it is merged too

**Branch point:** Release 32 (build 0ddef4e435), live. Built 2026-10-11, build 125fc325b2.

### What it changes

- `mergeNameOnlyMedia` (29_) took only other ids with no `:`, to keep away from another scheme's ids (`kitsu:1234`). That also left out *Devil in the Family: The Fall of Ruby Franke*, whose name has a colon in it. The rule that matters is that the other id is the row's own name, which another scheme's id never is, so the colon condition is gone.
- Not merged, on purpose: *Top Boy* (2019) and *The Super Powers Team: Galactic Guardians* (1985). Each is an IMDb-only row with the list entries, plus a TMDB-only row with nothing on it, and TMDB links them in neither direction. The empty rows affect no one.

### Checked

- `tests/duplicate-media.test.mjs`: the colon name is merged, and `kitsu:1234` and the two-way *Alone* stay apart.
- `bash verify.sh`, the `MLA_TEST_V2_LISTS_READ=1` run and the `MLA_TEST_FLAGS=FF_MATERIALIZER` run pass (2,379 tests each).

**Steps:**
1. Deploy `release-33-NEW-worker.js`. Check that `/admin` says **Built 2026-10-11 (build 125fc325b2)**.
2. Press **Merge**: it should merge 1 in the second part. Then **Check duplicate titles**: 2 groups left (Top Boy and The Super Powers Team).

**Rollback:** paste the Release 32 file (build 0ddef4e435).

## 2026-10-11: PWA details, README for the hosted service, and a smaller admin page

**Branch point:** Release 33 (build 125fc325b2), live. Built 2026-10-11, build c3f7831ad9.

### What it changes

- **PWA:** the manifest gains `id`, `scope` and `description`, and the page links an `apple-touch-icon`. The service worker is unchanged (it caches the app's scripts and styles; the app is not meant to work offline).
- **Admin page:** removed *Provider Preview*, *Migrate KV → D1*, *Migrate Accounts*, *Lists v2: copy existing lists*, *Activity: copy watch history*, *Counts missing since 2 October* and *Anonymously published lists*, with their `/admin/api` routes, the stats-recovery helpers and the migrate-d1 constants. `CF_ANALYTICS_TOKEN`, `CF_ANALYTICS_ACCOUNT_ID` and `CF_ANALYTICS_DATASET` are no longer read and can be deleted from the Worker.
- **Kept on purpose:** the lists and history copy engines (`30_`, `37_`) and `backfillAccounts`. The v2 bridge and the hourly `activity.copy-new` job use them, and the v2 tests build their data with them (through `tests/harness.mjs`, not an admin route).
- **Unused code:** 19 functions and constants that nothing referenced (debounce, hideToast, the old drag helpers, two live-list wrappers, and others) were removed. Ones that tests or the design docs use were kept.
- **Repository:** README is for visitors, not self-hosting. Removed `audit/`, `docs/history/`, `CHANGELOG.md` and `extract_html.py` (all stay in git history).

### Checked

- `bash verify.sh -q`: all checks passed. `tests/pwa-manifest.test.mjs` is new. Tests that only exercised the removed tools were deleted; the env-var documentation guard now reads `docs/OPERATIONS.md` and `wrangler.toml`.

**Rollback:** paste the Release 33 file (build 125fc325b2).

## 2026-10-12: fixes from the audit (AUDIT-REPORT.md)

**Branch point:** the 2026-10-11 entry above (build c3f7831ad9), live. Built 2026-10-12, build 4d2bb52b05.

### What it changes

- **`/api/poster-badge`** no longer lets another host through on a `/api/safe-poster` path. It was an open redirect and an open image proxy; only this Worker's own safe-poster URL is allowed now (`isAllowedPosterUrl`, 25_).
- **A catalog row whose provider failed is never cached.** The last good copy, the "temporarily unavailable" tile and the empty page took the one-hour default; they are `no-store` now (`CATALOG_NO_CACHE`, 25_).
- **`/api/track-install`** has a per-address limit (30 a minute, like `/api/track-event`) and counts only the builder's own categories by name; any other name is counted under "Other" (`INSTALL_STAT_GROUPS`, 03_). A test reads the builder's sources so a new category added there and not in the list fails. The admin read of `source_groups` has a `LIMIT`.
- **An install link that does not resolve is a 404** (manifest, with CORS and `no-store`); a catalog row or a channel's meta asked of it is empty and `no-store`. `resolveConfig` marks such a link `unresolved`. A removed install and a valid-but-empty old base64 link are unchanged. Three existing assertions that expected the old 200 now expect the 404.
- **`/api/save`** refuses (400) a row with no usable `id`, an id with a slash or space, or a type other than movie or series. Duplicate ids are still accepted.
- **Deleting a list** shows an **Undo** toast; Undo saves the list back at the same address. The "deleted" record that stops a sync restoring the list is now taken back when the server refuses the delete or the request never arrives.
- **Discover and the home page** load poster strips as cards come near the screen (an `IntersectionObserver`, 600px ahead) through one queue of five at a time: 34 `/api/preview` calls at load instead of 168.
- **Ownerless shared channels** (links minted before shares needed an account): sharing under such a code makes a new link instead of overwriting it. New **Old anonymous channel links** panel under Maintenance: *Count* looks, *Delete* removes them (with their likes, listing and new-tables copy) in batches, and only after a confirmation.

### Checked

- New tests: `catalog-failure-cache`, `anonymous-write-limits` (it also pins the `/api/save` and `/api/feedback` limits, which no test mentioned), `unknown-install`, `delete-list-undo.client`, `lazy-poster-slots.client`, `ownerless-channels`. Each failed before its fix.
- In a real browser (Chromium against the Worker over HTTP): delete then Undo restores the list with its items at the same address and survives a reload; Discover's first screen resolves as before; the admin panel counts 3 of 4 channels, then deletes only those.
- `bash verify.sh -q` passes. `tests/rpdb.test.mjs` ("asks RPDB at most 20 new posters a minute") can fail when a run crosses a minute boundary, because it does not wait for a fresh rate window (`awaitFreshRateWindow`); it passes on a rerun. Not changed here.

**Steps:**
1. Deploy the new `worker_entry_combined.js`. Check that `/admin` says **Built 2026-10-12 (build 4d2bb52b05)**.
2. Optional, when you are ready to remove the old anonymous channel links (nothing is deleted by the deploy): `/admin` → Management & Tools → Maintenance. Run **Export old data to R2** with the prefix `channelshare:`, press **Count** and look at the number, then **Delete**.
3. Separately, and only if you want it: the `source_groups` table can hold invented names from before the limit. That is stored data, so it is not touched; ask for a clean-up.

**Rollback:** paste the previous file (build c3f7831ad9). The new tests and the Maintenance panel go with it; nothing stored changes.

## 2026-10-12: support history keeps every conversation, and can be deleted

**Branch point:** the "fixes from the audit" entry above (build 4d2bb52b05). Built 2026-10-12, build e196580c5d.

### What it changes

- **Audit #6.** "My support history" no longer loses an older conversation once 300 newer threads from other people exist. `feedback` gets a `creator_name` column (migration `0022_feedback_creator_name.sql`, filled in from the stored thread, lower case) and the lookup is `WHERE creator_name = ?` on an index, newest 100 (`findFeedbackThreadsByCreator`, 03_). A database that has not run 0022 still files and lists threads on the old newest-300 statement, so deploying before the migration breaks nothing.
- **Delete chat history.** Settings → Support shows a **Delete chat history** button under the conversation, behind a confirmation ("cannot be undone"). New `POST /api/feedback/delete` (public, 20 a minute per address) removes the threads from the database and the KV copy, so the developer's Support panel loses them too. A thread nobody owns is deleted with its id (the same rule that lets an anonymous reporter reply); a thread that belongs to an account needs that account's key, and with the key every thread filed under the account goes, including ones this device never saw. Another account's id is skipped, not an error. This device forgets the threads only after the server says they are gone.

### Checked

- New tests: `support-history` (the 305-thread case failed first; the 0022 backfill; a database without 0022; delete rules, wrong key, limit) and `support-history-delete.client`. Seven deliberate breakages of the new code were each caught.
- `bash verify.sh -q` passes.

**Steps:**
1. Run the migration once, before or after the deploy: `npx wrangler d1 execute my-lists-db --remote --file=./migrations/0022_feedback_creator_name.sql` (or paste it into the D1 Console). Run it only once: SQLite cannot add the column twice.
2. Deploy the new `worker_entry_combined.js`. Check that `/admin` says **Built 2026-10-12 (build e196580c5d)**.
3. No stored data is deleted by either step. Threads are deleted only when a person presses the button and confirms.

## 2026-10-12: copying the install link works without a clipboard API, and session revoke takes only real ids

**Branch point:** the "support history" entry above (build e196580c5d). Built 2026-10-12, build f6d66597e8.

### What it changes

- **Audit #15.** `copyLink` (the install-link copy, and the Nuvio buttons that use it) called `navigator.clipboard.writeText` with no guard. Where there is no clipboard API (a page over http, some in-app webviews) it threw before its own "show the link" fallback could run, so the click did nothing. It now goes through `copyTextToClipboard` (`16_`), which falls back to a hidden textarea and `execCommand('copy')`; only if both fail is the link shown to copy by hand, as before.
- **The Nuvio buttons** ("Install in Nuvio", "Nuvio Web") said "Manifest link copied to clipboard" whether or not it had been. They now say it only when it was.
- **`sharePreset`** (copy a preset as JSON) had the same unguarded call and the same dead fallback prompt; it uses the same helper.
- **Audit #8.** `DELETE /api/me/sessions` used `id` as a SQL `LIKE` prefix, so `{"id":"%"}` revoked every session of the account, the caller's own included, and `{"id":""}` fell through to "revoke everything". An `id` that is given must now be exactly the 16 hex characters `GET /api/me/sessions` returns, matched with `substr(id_hash, 1, 16) = ?`; anything else is a 400 and revokes nothing. Leaving `id` out entirely still means every session (unchanged, and tested). No page calls this route, so nothing in the UI changes.
- **Removed `openNuvioInstallModal`** (24_), which nothing called.
- **Audit #14 (contrast).** The channel logo URL errors were coloured `var(--err, #ff453a)`; `--err` is defined nowhere, so the hex fallback (3.4:1 on white, no dark variant) always showed. They use `--color-danger-text` now (5.4:1 light, 5.0:1 dark, measured in the page). The danger button of every confirmation dialog was white on `--danger` (3.5:1); it is still solid red but uses `--color-danger-text` with `--color-text-inverse` (white on `#D70015`, 5.4:1; black on `#FF453A` in dark, 6.2:1). Not changed, because it does not apply: the "Copied!" state of the install-link button, which the audit also named. Its inline white-on-green is overridden by the stylesheet's `!important` brand fill, so the green never showed.

### Checked

- New `tests/session-revoke.test.mjs` (13 tests; 10 failed before the fix, `{"id":"%"}` answered `revoked: 3`). New `tests/error-colours.client.test.mjs` (6 tests; 5 failed before the fix). New `tests/copy-link.client.test.mjs` (10 tests). Seven of them fail on the previous code, with "Cannot read properties of undefined (reading 'writeText')". One existing assertion in `tests/client.test.mjs` (`copyNuvioInstallLink`) now awaits the call, because the toast follows the copy.
- `bash verify.sh -q` passes.

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-12 (build f6d66597e8)**. No data or migration involved.

## 2026-10-12: CSRF exemption, route scan and position labels

**Branch point:** the entry above (build f6d66597e8). Built 2026-10-12, build 9bc63cec43.

### What it changes

- **Audit #10.** `verifyCsrf` skipped the same-origin and JSON checks for any path containing `/oauth/`. Probing every mutating prefix showed it reached real handlers (`/api/connections/x/oauth/x`, `/api/imports/x/oauth/x`, `/admin/api/jobs/x/oauth/x`, `/admin/api/installs/x/oauth/x`); only their sign-in checks stopped it, and the same request without `/oauth/` is a 403. The exemption is now an exact match on the eight provider routes (`/api/{trakt,mdblist,simkl,tmdb}/oauth/{start,callback}`). A test pins that list to the OAuth routes in `tests/route-access.json`.
- **Audit #23.** `tests/route-access.test.mjs` matched only `path === "/..."` with double quotes, so a route added with single quotes (as `59_support-emails.js` is written) would never be checked against the manifest. It accepts either, with a self-test; the nine single-quoted routes already in the sources are all in the manifest. A test change only.
- **Audit #18.** The number box on each pick of a custom list and of a channel had only a `title`; it has `aria-label="Position in list"` / `"Position in channel"`. The audit named the list builder; the channel builder had the same markup and is fixed with it.

### Checked

- New `tests/csrf-oauth-exemption.test.mjs` (25 tests; 16 failed before the fix) and `tests/pick-position-label.client.test.mjs` (2 tests, both failed before). The route-scan self-test fails with the old double-quote pattern.
- `bash verify.sh -q` passes.

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-12 (build 9bc63cec43)**. No data or migration involved.

## 2026-10-12: dark-mode buttons, guide-page transitions and a faster logo encoder

**Branch point:** the entry above (build 9bc63cec43). Built 2026-10-12, build b598fce9b6.

### What it changes

- **Dark mode: white text on every primary button** (your decision). `--color-text-inverse` is black in dark mode, and five rules in `09_page-shell.js` (`.btn-primary`, `.primary`, `.lc-btn.primary`, their hover, and the install-link Copy button) paired it with `--color-brand-fill`, giving black on `#0A64D8` at 3.8:1. They use `--color-on-brand` (white in both themes): 5.5:1 in dark, measured in the page for four button types. Light mode is unchanged. A guard in `tests/design-system.test.mjs` fails on the old pairing and checks the ratio on the fill, hover and pressed colours in both themes. `DESIGN_SYSTEM.md` said the opposite and is corrected. The confirm dialog's danger button keeps `--color-text-inverse` on purpose (black on `#FF453A` in dark, 6.2:1).
- **Audit #17.** `.btn` and `.toc-pill` in the guide page named `transition: all`; they name `background`, `border-color` and `color`, the properties their hover changes. The guard that forbids `transition: all` read only `/app.css`; it reads `/guide` as well. (The admin dashboard has one more at `03_admin.js`, not changed: it was not in the audit and the guard cannot render that page without a login.)
- **Audit #20.** Two comments cited `/settings/connections`, which answers 404; they name `/settings/account`. Comment-only.
- **Audit #21.** `/api/channel-logo` encoded the image with a byte-by-byte loop although `bytesToBase64` (chunked) is in the same file; it calls that now. Output is identical (checked against a 100 KB image of every byte value); at the 2 MB cap the loop took 170-270 ms against 23 ms.

### Checked

- New `tests/channel-logo-encoding.test.mjs` (2 tests; it passes before and after, because the change must not alter output, and an off-by-one in the chunk stride fails it). The `/guide` guard failed before the fix, as did the primary-button pairing guard.
- `bash verify.sh -q` passes.

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-12 (build b598fce9b6)**. No data or migration involved.

## 2026-10-12: tests only (no change to the Worker)

Build stamp unchanged (b598fce9b6): nothing to deploy for this.

- **Flaky RPDB test fixed.** "asks RPDB at most 20 new posters a minute" failed when a run straddled a clock minute, because the limiter counts per clock minute and the next minute is a second budget. Reproduced by starting the clock 40 ms before a boundary (26 posters asked instead of 20); it waits for a fresh window now (`awaitFreshRateWindow`). The new `/api/feedback/delete` limit test had the same hazard and got the same wait.
- **Audit #12 kept as a known gap.** A like's write of the list record can still land on top of an owner's save that arrived a round-trip earlier (5 items become 2, both requests return 200). It is reproduced as a `todo` test in `tests/worker.test.mjs` (reported, does not fail the suite). Not fixed: KV has no compare-and-swap, and closing it means moving `likes` off the list record, which several places read. See `AUDIT-REPORT.md`.

## 2026-10-12: admin dashboard colours and transition

**Branch point:** the "tests only" entry above (build b598fce9b6). Built 2026-10-12, build b1c230a142.

### What it changes

- **Admin dashboard and sign-in page** (`03_admin.js`, their own stylesheet): `.subnav-pill` named `transition: all`; it names `background`, `border-color` and `color`. `.lc-btn.danger` was white on `--danger` (3.5:1); it is `--color-danger-text` with `--color-text-inverse` (5.4:1 light, 6.2:1 dark), like the confirm dialog in the main app. `.lc-btn`, `.subnav-pill.active` and the sign-in button were white on `--accent` (the brand blue: 5.4:1 light but 3.7:1 in dark); they use `--color-brand-fill` with `--color-on-brand` like the main app's primary buttons (5.5:1 in both themes). Measured in the page, light and dark, for all four.
- This closes the leftovers noted in the previous two entries (the admin `transition: all`, the admin white-on-danger). The `transition: all` guard and the contrast guard now cover the admin pages as well as `/app.css` and `/guide`.

### Checked

- New `tests/admin-colours.test.mjs` (4 tests, all failed before the fix; putting white-on-danger back fails 2).
- `bash verify.sh -q` passes.

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-12 (build b1c230a142)**. No data or migration involved.

## 2026-10-12: a deleted account's support threads are no longer shown to the next holder of the name

**Branch point:** the "admin dashboard colours" entry above (build b1c230a142). Built 2026-10-12, build 2747c901d9.

### What it changes

- **Found while checking the chat-history work, not in the audit.** "My support history" is looked up by username, and a deleted username can be registered again five minutes later (`CREATOR_TOMBSTONE_TTL_SEC`). Nothing in the account sweep touched feedback, so the next holder of the name signed in and was shown the previous owner's threads: their messages and the contact address they gave. Reproduced end to end (file a thread, delete the account, let the hold lapse, register the name, ask for threads). The old 300-thread window had the same leak for recent threads; the new by-account lookup (release above) made it complete, and D1 keeps threads with no expiry.
- **Now:** `detachFeedbackThreadsFromCreator` (03_) takes every support thread off the name, keeping the conversation. The thread becomes an ordinary one (readable only with its id, like an anonymous report), with `creatorName` empty and the old name in `formerCreatorName` for the developer; nothing is deleted. It runs in the account-deletion sweep (`purgeCreatorData`, so both `/api/creator/delete-account` and the `account.purge` job) and in the clean-up when a username is registered, which also cures threads left by accounts deleted before this release, the next time that name is registered. A reset keeps them (the account stays their owner). A lookup or update that fails stops the deletion, like any other leftover, and the name is not freed.
- The by-name lookup has a `strict` mode for this (a failed read is thrown, not taken as "none").

### Checked

- 6 new tests in `tests/support-history.test.mjs` (the leak, an old orphan, a failed update, a failed lookup, a reset, another account untouched); 5 failed before the fix, and each of six deliberate breakages is caught. The two older tests that faked "migration 0022 not run" now drop the column for real, so the error is the one D1 gives ("no such column").
- `bash verify.sh -q` passes.

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-12 (build 2747c901d9)**. No migration, and it works with or without 0022. Threads of accounts already deleted keep their old name in the database until that name is registered again, at which point they are detached; nobody can sign in as a deleted name in between.

## 2026-10-13: a show's page shows percent watched and time left

**Branch point:** the "deleted account's support threads" entry above (build 2747c901d9). Built 2026-10-13, build 6b5d3e4ac0.

### What it changes

- **Asked for by the owner.** Opening a show shows a line under its pills such as *10% watched • 9h 0m left*. `showWatchProgressState` (19_) adds up every numbered season's aired episodes (specials left out, the same denominator `isShowFullyWatched` uses) against `watchedEpisodeNumbersInSeason`, the tally behind the season headers' "3/8 episodes". Time left is episodes left x TMDB's typical episode length (`d.runtime`); with no runtime on record only the percentage shows. The line repaints with the season buttons in `refreshItemWatchState`. Movies are unchanged.
- Time left is an estimate: it uses one typical length for every episode.

### Checked

- 5 new tests in `tests/client.test.mjs` (the 10 one-hour episodes example, a 45-minute show, finished, no runtime, specials ignored).
- `bash verify.sh -q` passes.

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-13 (build 6b5d3e4ac0)**. No migration.

**Follow-up (same day):** the line did not move when a whole season or the whole show was marked, because only the season counts were repainted on those paths; `updateSeasonEpisodeCounts` now repaints it too. Some shows showed a percentage with no time left because TMDB's `episode_run_time` is empty for them; the details now fall back to the latest (or next) episode's own runtime (07_). A show where TMDB has neither still shows only the percentage.

**Second follow-up (same day):** Silo and others still showed no time because TMDB has no typical episode length for them at all. Time left is now added up from each unwatched episode's own runtime: opening a show loads every aired season's episode list in the background (`preloadShowSeasonRuntimes`, four at a time, 19_), and `showWatchProgressState` sums them. An episode with no length of its own counts at the show's typical length, else the average of the episodes that have one. The same lists make the aired counts exact, so the season buttons and counts are refreshed as each batch arrives. The time appears a moment after the page opens, once the lists are in.

## 2026-10-13: connect Stremio and Nuvio accounts, pull their watch history, optional two-way sync

**Branch point:** the "a show's page shows percent watched and time left" entry above (build 6b5d3e4ac0). Built 2026-10-13, build e746dbcd9f.

### What it changes

- **Asked for by the owner.** Settings → External Accounts has a Stremio card and a Nuvio card. Connecting one pulls what the person has really watched, and where they stopped, into their Watch History and Continue Watching, the way a play from Plex or the subtitles ping is recorded (`watch_events` with source `stremio` or `nuvio`, `show_progress`). Code: `61_media-app-sync.js`; connection helpers in `28_connections.js`.
- **Stremio signs in with Stremio's Link flow.** The person enters a code at link.stremio.com; no Stremio password ever reaches the site. Only the returned authKey is kept, encrypted like the other tokens, and never sent back to the page. Stremio keeps no date per play, so only a title's latest play gets a Watch History entry. Earlier episodes (read from Stremio's watched bitfield in Cinemeta order) move the show's furthest-watched mark without an entry of their own.
- **Nuvio signs in with email and password, once.** The password is exchanged for Nuvio's refresh token and dropped. Nuvio's refresh tokens work once, so every renewal goes through `refreshProviderConnectionIfDue` and the new token is stored before anything else. An account with several profiles chooses one; nothing is read until it does. Nuvio's watched items keep their own dates.
- **What lands where.** A dated play is a `watch_events` row (skipped when the same title and episode was recorded within 6 hours, whatever its source, because the ping records a play when it starts and the app's library when it ends). The furthest episode moves `show_progress` forward only. A movie part way through is kept as the Continue Watching entry movies already use (`companion_json`); an episode part way through leaves the show one episode before it, so Continue Watching offers that episode. A finished movie drops its resume entry.
- **Schedule.** `mediaapp.sync` (hourly) starts a `mediaapp.sync-account` job for each connection whose last pull is over 55 minutes old; the job works through a library 120 titles per step. *Sync now* in Settings starts one at once. A sign-in the service refuses marks the connection and shows "Sign in again". Nothing is written until the account's history copy (`migrate.activity`) is done, and the card says so while it waits.
- **Two-way sync is off unless `FF_MEDIA_APP_PUSH` is on.** With it on, each card has a *Two-way sync* toggle. Plays from any other source are then sent to the app, merging only and never deleting. A play that came from the app is never sent back to it (so a play the person deleted there is not brought back), a play it already has is not sent again, and the position in `watch_events.id` is kept so each play is sent once. Stremio: only titles already in the person's library change, on the item as just read (`_mtime` bumped). Nuvio: watched items only, in the shape (snake or camel case, seconds or milliseconds) of the account's own rows; with no row to copy the format from it waits and says so.
- **Disconnecting** logs out of Stremio, stops the sync, and keeps what was imported.
- New: migration `0023_media_app_sync.sql` (settings and pull position per connected app). The Worker answers "isn't available right now" for connecting while it is missing. Optional variables `NUVIO_API_URL`, `NUVIO_APP_ANON_KEY`, `FF_MEDIA_APP_PUSH` (docs/OPERATIONS.md).

### Not checked against a live account

Neither service documents its API. The calls follow stremio-core's library item and Nuvio's own client (as the open-source Scrob and NuvioTV docs describe them); the tests fake both services, so **no call was made to a real Stremio or Nuvio account**. Before relying on it, connect your own accounts and check: the Stremio Link flow, that history and Continue Watching fill in, and Nuvio's field names for watched items and progress (`content_id`, `watched_at`, `position`, `duration`, `last_watched` are assumed). Leave `FF_MEDIA_APP_PUSH` unset until pulling looks right, then try two-way sync on your own accounts first: it writes into the person's real library.

### Checked

- 32 server tests in `tests/media-app-sync.test.mjs` (connect, encrypted storage, no password or authKey in storage or answers, pulls for both apps, idempotence, the changed-since mark, dedupe against the ping, waiting on the history copy, refused sign-ins, single-use refresh, the hourly sweep, and every push rule above) and 9 in `tests/media-app-sync.client.test.mjs`. Each rule was broken on purpose and a test failed for it, after two tests that passed with the break were tightened.
- `tests/jobs.test.mjs`, `tests/worker.test.mjs`: the new periodic job, migration 0023 in the schema manifest, the new variables documented.
- `bash verify.sh -q` passes.

**Follow-up (same day):** the first build put the Stremio and Nuvio cards inside the Simkl card (a misplaced `</div>`), so they showed narrower, with a card inside a card. They now sit beside the other provider cards; `tests/media-app-sync.client.test.mjs` checks that every provider card is at the same depth in the page.

**Second follow-up (same day):** connecting answered only "isn't available right now" or "That service didn't answer", which hid the cause. The server now sends a `detail` and the page shows it in brackets: `TOKEN_ENCRYPTION_KEY is not set`, `migration 0023 has not been applied`, `link.stremio.com answered 403`, `link.stremio.com request failed (TypeError)`. No secret is ever in it.

**Third follow-up (same day):** (1) Stremio's Link service answers the Worker with a 404, so the page now starts and checks the link itself (as Trakt's code login does) and hands the authKey to `POST /api/connections/stremio/link/complete`, which checks it with Stremio before storing it; `link/start` and `link/poll` are gone. (2) *Disconnect* on Nuvio said "not found": the page called `/api/connections/nuvio/` with a trailing slash. (3) The Nuvio profile list showed *Profile 1* to *6* after a reload: the names are now kept on the server (`media_app_sync.cursor_json`) and the list shows only the profiles Nuvio named.

**Fourth follow-up (same day):** Lists → My Lists has a *Your Nuvio Lists* and a *Your Stremio Lists* panel, like the other services, once the app is connected. Each offers *Watch History* and *Continue Watching* with **+ Add**, which adds a movie row and a show row to the catalogs. They are `autotrack:nuvio-watch-history:<movie|series>:<username>` (and `-continue-watching`, `stremio-…`) rows, read by `fetchAutoTrackedCatalog` from the activity database and kept to plays whose source is that app (`watchEventRows` takes a `source`; `appContinueWatching` in 39_ keeps the shows the app has plays of and the part-way movies it tagged). They are owner-only like the other private shelves, and empty (never the whole history) when the account is not served from the activity database (`FF_EVENT_TRACKING` and a finished history copy). A play already recorded by the subtitles ping, a media server or the website is not recorded again under the app, so it is not in the app's list.

**Fifth follow-up (same day):** the new Nuvio and Stremio cards under My Lists showed only a title and an Add button. Each card now has the poster preview the other services' cards have (a `poster-preview-slot` reading `autotrack:<app>-<list>:mixed:<username>` through `/api/preview` with the account's own key), and its title opens the list's details page. For that, an `autotrack:` row ending in `mixed` now answers movies and shows together, each with its own type and a show once (`fetchAutoTrackedCatalog`, 05_); Add still creates one movie row and one show row.

**Sixth follow-up (same day):** the list cards still said *No items found in this list.* `/api/preview` only checked who was asking when the page sent both a Creator Name and a Creator Key, and a page signed in with a session sends only the name, so a private `autotrack:` shelf previewed empty for exactly the people it belongs to. It now proves the caller by the session too (`authenticateCreator` already did when no key is given); another account's session or no session still reads nothing. Settings also says what the last check found (*Found 12 titles.*, and how many could not be matched), kept with the pull position in `media_app_sync.cursor_json`, so an empty list can be told from an empty app.

**Seventh follow-up (same day):** (1) Each title showed twice in a card: a mixed card asks for movies and for shows separately and merges them, but the list's own `mixed` in its URL overrode the requested type, so both calls returned everything. A `mixed` row asked for as `movie` or `series` now answers only that (`fetchAutoTrackedCatalog`, 05_). (2) *See all* said "No items found.": the details page never loaded an `autotrack:` list from the server (those were local copies) and sent the label under the title, "My Lists Addon", as the account name. The Nuvio and Stremio lists now load from the server as the signed-in account. (3) Their Continue Watching page is no longer forced to shows only, so part-way movies appear.

**Eighth follow-up (same day):** the lists no longer wait for the hourly job. (1) Connecting pulls the first slices in the same request (`refreshAfterConnect`, 61_), so the lists have content the moment the card says Connected; a library too big for the request is handed to the job from where it stopped, and a failed first pull never fails the connection. (2) `POST /api/connections/:provider/sync` with `{ wait: true }` pulls now and answers with what it found; it skips a copy under two minutes old (`force` for Sync now) and an account whose job is already running (`refreshMediaAppNow`). (3) Opening Lists, or loading Settings, brings a copy older than two minutes up to date first, showing *Updating from Nuvio…* on the cards, at most once per two minutes. *Sync now* waits and says *Nuvio is up to date. Found N titles.* The hourly job stays as the safety net. What the site sees is what the app has saved to its cloud, so a play can still trail the app by the app's own sync delay.

**Ninth follow-up (same day):** Continue Watching items in the Nuvio and Stremio lists show how far through they are, like the apps do: a bar along the foot of the poster and *1h 15m left* (episodes: *S1E3 · 24m left*) in place of the year, on the cards and on the See all page. The numbers come from each app (Stremio `timeOffset` and `duration`, Nuvio `position` and `duration`) and are kept per title on the sync row (`media_app_sync.cursor_json.resumes`, no migration), replaced on every pull, dropped when the profile changes or the account is disconnected, and capped at 300. `appContinueWatching` (39_) attaches `progress` and `timeLeftMin` only when the app's resume point is the very item shown: a show watched past the episode, or a finished movie, shows no bar. They pass through the catalog meta (05_) and `/api/preview` (25_); the bar is `.resume-progress` (09_) and the shared `resumeProgressParts` (19_) builds both. The apps' own catalog rows in Stremio and Nuvio cannot carry a bar. Items last pulled before this release have no numbers until pulled again (press *Sync now*).

**Tenth follow-up (same day):** items can be removed from Nuvio and Stremio from the website. Each tile of the Nuvio and Stremio *Watch History* and *Continue Watching* lists (cards and See all) has a remove button; it asks first, then `POST /api/connections/:provider/remove` (`{ target, id, mediaType }`) removes the item in the app, and only when the app accepts it here. *Watch History*: Stremio library item marked unwatched with its position cleared (a show's watched bits cleared); Nuvio's watched rows for the title deleted (`sync_delete_watched_items`); a show means every episode; our copy of that app's plays is deleted (plays from other sources are kept) so a later pull does not bring it back. *Continue Watching*: Stremio position cleared; Nuvio progress rows sent back with position 0 (`sync_push_watch_progress`); here the kept movie entry is cleared, a show is dismissed at its furthest episode, and its bar numbers are dropped; Watch History is untouched. It needs `FF_MEDIA_APP_PUSH` (409 *Removing from Nuvio isn't switched on yet.* without it): it writes into the person's account in formats not checked against a live one (the key shape of Nuvio's delete is a guess from the row it deletes). Marking something watched on the website now also starts a push for each app with two-way sync on (`nudgeMediaAppPush`, from the history shim in 40_), so it reaches the app in minutes rather than at the next hourly job. Not done: un-marking a play in the website's own Watch History does not remove it in the app.

**Steps:** 1. Run `npx wrangler d1 execute my-lists-db --remote --file=./migrations/0023_media_app_sync.sql` (or paste it into the D1 Console). Safe to run twice. 2. Deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-13 (build e746dbcd9f)**. 3. Connect your own Stremio and Nuvio accounts in Settings and check the points above. `TOKEN_ENCRYPTION_KEY` must be set, and pulled history shows once `FF_EVENT_TRACKING` serves the account from the activity database.

## Release 34: shutdown notice and self-hosting guide

**Branch point:** Release 33 (build 125fc325b2), live. Built 2026-10-26, build 099881f472.

### What it changes

- **A notice on every visit to mylistsaddon.com**, signed in or out (`openShutdownNotice`, `initShutdownNotice`, 16_): the owner's message that the public site shuts down on **November 8, 2026** unless donations cover its costs. Two buttons: **Donate on Ko-fi** and **Back up my data** (the existing `downloadConfigJson` full backup). It shows once per browser session, and only on `mylistsaddon.com` / `www.mylistsaddon.com`, so a self-hosted copy never shows it. Removing it later means deleting that block and its test (`tests/shutdown-notice.client.test.mjs`).
- **Self-hosting is documented.** New `SELF-HOSTING.md` (dashboard steps with the whole of `schema.sql`, `schema_activity.sql` and `worker_entry_combined.js` copied and pasted, plus a terminal route), new `wrangler.selfhost.toml` (placeholder ids; `wrangler.toml` still names the public site's own), a README section, and the two FAQ answers. `docs/DECISIONS.md` D-9 replaces D-1. A copy needs Workers Paid; the Free plan is still unsupported.

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-26 (build 099881f472)**. No migration.

## Release 35: fewer Workers requests from the apps

**Branch point:** Release 34 (build 099881f472). Built 2026-10-29, build 6be2ab7478.

### What it changes

The bill's "Workers Standard Requests" line (about 58 million requests in 21 days) is mostly Stremio, Nuvio and Wako asking for rows and poster images. Nothing is removed; the apps are told to ask less often.

- **Shared rows** (charts, streaming shelves, public lists): reusable for **30 minutes**, was 5 (`CATALOG_SHARED_MAX_AGE`, 25_). The body also carries `cacheMaxAge` and `staleRevalidate`, Stremio's own cache fields, which Stremio honours and plain Cache-Control it largely ignores. A change made on the website can take up to 30 minutes to reach these rows in the apps.
- **A Creator list row** (the account's own custom lists): reusable for **90 seconds**, was never (`no-store`). An edit on the website reaches the apps within 90 seconds, no longer on the next fetch. The tests that said "never cached" now pin 90.
- **Personal shelves** (watchlist, history, Continue Watching, Airing Next): unchanged, still `no-store`.
- **Better Posters and RPDB images** (`/bp/`, `/rpdb/`): an app may keep one for **7 days** (was 6 hours) and show it for 30 days more while a new copy is fetched. A poster's ratings and tags can take up to a week to update in the apps.
- **Not done:** serving posters from a public R2 address so they skip the Worker altogether. It needs a public bucket or custom domain set up by the owner, and poster URLs that depend on it; check `/admin` and the per-route request counts (Analytics Engine, see docs/OPERATIONS.md section 30) first to see whether poster requests are the big share.

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-29 (build 6be2ab7478)**. No migration. To undo, paste the Release 34 file.

## Release 36: two sources of needless KV operations

**Branch point:** Release 35 (build 6be2ab7478). Built 2026-10-29, build 5eb5545044.

### What it changes

Found by counting the KV operations of each request in a test run (the "KV Write Operations" and "KV Read Operations" lines on the bill).

- **An account's KV copy was rewritten on every read.** `getCreator` (02_) reads an account from D1 and keeps a copy in KV for the day D1 errors, and wrote that copy every time: one billed KV write for each catalog request on a signed-in install and for each `/api/creator/*` call, of a record that had not changed (`creator:{name}` in the counts). It now writes when the record differs from what this isolate last wrote, and otherwise once an hour per account (`mirrorCreatorToKv`). The KV copy is only read when D1 fails, so nothing a visitor sees changes.
- **A key read twice in one request is now read once.** A catalog request read a shared list's record twice and an account's tracking record up to three times. For GET and HEAD requests only, the second read is answered from the first, within that request (`instrumentEnv`, 02_). Save requests are left alone: they read a key again on purpose to see what a concurrent request wrote. The wrapper now runs on every request, not only when Analytics Engine is bound; the data point is still written only when it is.

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-29 (build 5eb5545044)**. No migration. To undo, paste the Release 35 file.

## Release 37: the site notice is editable and can be turned off; Ko-fi explains itself

**Branch point:** Release 36 (build 5eb5545044). Built 2026-10-29, build 52e549596f.

### What it changes

- **Site Notice tab** under `/admin` → Management & Tools: turn the notice every visitor sees on or off, edit its title and message (a blank line is a new paragraph, `**words**` are bold), and choose whether it shows the Donate button, the Back up my data button and the self-hosting guide link. **Restore the original message** puts the shutdown text back. A change reaches visitors within a minute, with no deploy. The text is escaped on the page: it is shown as text, never as markup. Nothing saved means the original message, on, so nothing changes until the owner edits it.
- The page now asks `/api/site-notice` once per browser session (it no longer carries the text itself): `initSiteNotice` / `openSiteNotice` replace `initShutdownNotice` / `openShutdownNotice` (16_). It still never shows on a self-hosted copy. The server side is `readSiteNotice`, `applySiteNoticeUpdate` and `DEFAULT_SITE_NOTICE` (03_), the routes `/api/site-notice` and `/admin/api/site-notice` (25_, 26_).
- **Ko-fi donations that do not count now say why.** `/api/kofi-webhook` keeps its last delivery and what became of it (`kofi:lastdelivery:v1`), shown on Support Goal as *Last message from Ko-fi*: counted; ignored (not US dollars, or not a donation or membership); refused because this Worker has no `KOFI_VERIFICATION_TOKEN`; or refused because the token does not match. A refused delivery is written at most once per ten minutes.

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-29 (build 52e549596f)**. No migration. To undo, paste the Release 36 file.

## 2026-10-29: the page no longer jumps while it is drawn

**Branch point:** the live build f603487eaf (`claude/dazzling-wright-ed46h8`: `main` with the Stremio and Nuvio sync). Built 2026-10-29, build cf7a27cac2.

### What it changes

- **Cloudflare's Web Vitals** showed layout shift (CLS) "needs improvement" or "poor" on 20% of visits. The top element was the Daily Randomizer box on Catalogs (`div.panel>div.u-bd-1px_solid…`). In Chromium at phone width, signed out: **/catalogs 0.337, /lists 0.25**. The HTML paints first, then the app scripts draw the catalog rows and the provider cards into it, and everything below moves.
- The head script (09_) now sets `data-app-pending` on the page, and `html[data-app-pending] .tab-panel { visibility: hidden; }` keeps the view's space but hides it. The attribute is removed in the frame after DOMContentLoaded, which waits for the app scripts, or after 5 s whatever happens. The header and nav show at once, as before. Measured after: **/catalogs 0.006, /lists 0, /settings 0, /discover 0.024** (it was 0.022).
- **Not done:** a preconnect to the poster hosts for the slow first poster (LCP). P7-1 keeps the page from opening another origin before it needs to (`tests/worker.test.mjs`), so it stays out. The first posters' 4–10 s is mostly `images.metahub.space` itself.

### Checked

- `tests/page-stability.test.mjs`: the CSS rule; the head script keeps the view hidden through DOMContentLoaded and shows it in the next frame; and it shows after 5 s with no app script.
- `bash verify.sh`, `node tests/ui-contract.mjs`, the `MLA_TEST_V2_LISTS_READ=1` run and the `MLA_TEST_FLAGS=FF_MATERIALIZER` run pass (2,633 tests each). Also fixed: three client tests had fixed "upcoming" air dates that have now passed (PR #43, tests only).

**Steps:** deploy the new `worker_entry_combined.js`; check that `/admin` says **Built 2026-10-29 (build cf7a27cac2)**. No migration. To undo, paste the f603487eaf file.

## 2026-10-30: pushing a collection to Nuvio respects the install mode

### What it changes

- **Add as new collection** now has a name box and adds a separate collection; every existing collection (other providers included) is sent back to Nuvio untouched.
- **Merge into existing collection** shows a list of the collections found in Nuvio; the folders go only into the one picked (it is not renamed). If that collection is gone, nothing is pushed.
- **Replace all collections** asks for confirmation, then leaves only what was pushed.
- Pushing one collection with Merge or Replace used to push *every* My Lists folder; it now pushes just that one.
- Collections My Lists writes carry the My Lists logo (`/icon.png`) as `backdropImageUrl`. The field name comes from Nuvio's open-source collection format; nuvio.tv/docs did not load for the assistant, so check it shows in the app.
- The push reply includes `existingCount` (collections Nuvio had before the push).
- Removed the "Addon preflight / Streaming Catalogs / READY" box in the dialog: it was fixed text and checked nothing.

### Checked

- `tests/media-app-sync.test.mjs` "Nuvio collections push: install modes" (new, merge, merge to a missing collection, replace, backdrop).

**Steps:** deploy the new `worker_entry_combined.js`. No migration.

### Follow-up: why Add and Merge wiped Nuvio

Nuvio's `sync_pull_profiles` returns profile rows, not collections (per its docs). The old read took the profile row as a collection, so Nuvio looked empty, and `sync_push_collections` (a full replace) then wrote only the new one. Collections are now read with the documented `sync_pull_collections`, and Add/Merge refuse to push if that read fails. The old KV/browser-cached fallbacks that could resurrect deleted collections are gone from the push path.

## 2026-10-30: streaming service rows in the premade collections; Stremio collection buttons removed

### What it changes

- **Removed** the Stremio-only collection controls (Stremio has no collections): "+ Add All to Stremio", the per-folder "+ Add to Catalogs" / "Remove" button, the Stremio hint, and Stremio from the Collections tab's synced-collections panel (Stremio's Watch History lists stay under Settings).
- **New rows** on Netflix, Hulu, Paramount+, Disney+, HBO Max, Prime Video, Peacock and Apple TV+ (about 18 to 26 per service, e.g. Netflix "Hooked from the First Episode", Hulu "Stream & Scream", Paramount+ "NickRewind"). Defined in `STREAMING_ROWS` (08_), built from TMDB discover with `with_watch_providers` + flatrate, so a row holds only titles included with that service. They follow each service's Top 10 and full catalog in its premade collection.
- These are our own approximations: the services' real rows are editorial and have no public feed. Genre, rating, year, network, studio and a few TMDB keyword ids stand in for them. The ids are listed at the top of the table.
- The ~250 new catalogs are in the manifest only when the link has `?collections=1`. Pushing to Nuvio now installs/updates the addon with that link, so Stremio's home screen is not flooded. An existing Nuvio install is updated the next time you push.

### Checked

- `tests/streaming-rows.test.mjs`: every row filters to its own service, one `sort_by`, unique ids, shows-only rows have no movie catalog, the manifest gate, and the app gives each collection its own service's rows.

**Steps:** deploy the new `worker_entry_combined.js`. No migration. Push a premade collection to Nuvio again to pick up the rows.

## 2026-11-01: title-logo artwork in Stremio Discover (prepared)

- The selected item's right-hand panel can now use title-logo artwork rather than plain text. Shared catalog preview enrichment copies Cinemeta's HTTP(S) `logo` for matching IMDb movie/show IDs. TMDB-only previews and the existing IMDb-to-TMDB fallback request `images` alongside `credits`, preferring English PNG logos and then language-neutral PNG logos. No additional per-title request is introduced, though TMDB response payloads grow.
- Applies to all sources passing through final catalog enrichment, including user lists, merged/paged lists, search and personal shelves. Existing nonempty logo fields win. Names, posters, badges and list ordering are unchanged. No new setting, service or migration. Preview cache version raised to avoid reusing entries without logo fields.
- Artwork availability is not guaranteed: no upstream logo, failed lookups, unsupported IDs, missing TMDB credentials or the existing preview deadline can leave a text title. This does not add a TMDB lookup solely because an otherwise successful Cinemeta response lacks a logo. Stremio Web's `MetaPreview` component renders `logo` and falls back to `name` when absent or an image fails (https://github.com/Stremio/stremio-web/blob/development/src/components/MetaPreview/MetaPreview.js).
- Build/sync/syntax and nine focused preview tests pass. Full suite: 2,717 passed, five failed, one TODO. Four failures are the account-purge/install-manifest failures recorded in the prior handoff; the fifth is the existing cold-catalog performance budget (51.01 ms p95 vs 40 ms). No claim of a clean full suite or live Stremio validation.

**Deploy:** deploy the rebuilt `worker_entry_combined.js`, then refresh Stremio's catalogs (existing client/HTTP cache may delay artwork). No database migration or reinstall is required for the new field. Live provider images and the user's Stremio build remain unverified.

## 2026-11-01: optional Nuvio home visibility for collection catalogs (prepared)

- **Add to Profile** now has a **Hide collection catalogs on Nuvio home** toggle. It starts off (existing visible behavior), remembers the choice in this browser, and applies to the selected Nuvio profile. On hides the individual catalogs in this sync; off shows those catalogs again. Collections/folders stay visible and catalogs remain installed and accessible in **Catalogs & Collections**. Unrelated catalogs, custom titles, ordering, collection visibility and other home settings are preserved.
- Uses `sync_pull_home_catalog_settings` / `sync_push_home_catalog_settings` with `p_platform: "home_catalog_shared"` and `items` identified by `addon_id`, `type`, `catalog_id`, setting `enabled: false` to hide. The PDF's illustrative `rows` / `hidden_catalogs` JSON is application-defined; current [Nuvio TV](https://github.com/NuvioMedia/NuvioTV/blob/main/app/src/main/java/com/nuvio/tv/core/sync/HomeCatalogSettingsSyncService.kt) and [Nuvio Smart](https://github.com/NuvioMedia/NuvioTVSmart/blob/main/js/core/profile/homeCatalogSettingsSyncService.js) use the shared items format instead. This is separate from disabling the addon or hiding the collection.
- Existing API callers and linked-folder updates that omit the option do not read/write home settings. New/merge/replace syncs with the option first read the full home settings blob; a failed/malformed read stops before any collection/addon/home write. A failed visibility write after collections save is reported as partial success with a user-facing warning, not a generic failure that encourages duplicate collection installs. Like collections, Nuvio's home RPC is a whole-blob replacement: avoid simultaneous home-layout edits in another client during a sync.
- Verification: 158 focused server/client/design-system tests pass, including remembered on/off choices, duplicate catalog references, merge/replace, preservation of unrelated preferences, failed reads, and partial success. Build/sync/syntax, rendered-page HTML/action checks and worker/client identifier scope checks pass. Live Nuvio account/device validation is still required. Full suite run: 2,725 passed, five failed, one TODO (the same previously recorded account-purge/install-manifest failures and cold-catalog latency budget; this run was 46.05 ms p95 vs 40 ms). The final focused run additionally includes the merge-visibility regression. Browser UI-contract check could not run because Playwright/Chromium are not installed.

**Deploy:** deploy the rebuilt `worker_entry_combined.js` (build `264d4fa0f8`). No migration or new secret. Open a collection's Add to Profile dialog, enable the toggle, and sync; let Nuvio refresh its profile settings (restart the app if needed). Catalog rows in that sync should show **Hidden** in Nuvio's Catalogs & Collections settings while the collection stays usable. This does not hide unrelated catalogs that happen to be advertised by the installed addon manifest.

## 2026-11-01: Nuvio Desktop/mobile catalog identity and home-write verification (follow-up)

- User reports the home visibility toggle still leaves rows Visible in Desktop 0.1.33 and mobile, including after a full restart. That rules out the initial stale-window explanation; the live account's saved JSON has not been inspected, so the exact cause on that account is not yet confirmed.
- Checked [Desktop 0.1.33-alpha HomeCatalogSettingsRepository.kt](https://github.com/NuvioMedia/NuvioDesktop/blob/0.1.33-alpha/composeApp/src/commonMain/kotlin/com/nuvio/app/features/home/HomeCatalogSettingsRepository.kt). Desktop/mobile prefer a nonblank `key` over `addon_id:type:catalog_id` and associate duplicate entries by that effective key. The old merge only matched separate fields, so a key-only entry could remain enabled and override a newly appended hidden entry. The merge now uses the client's key precedence, handles whitespace-only keys as the client does, updates all matching duplicates and writes both identity forms on affected entries. Unrelated keys, custom titles and ordering remain untouched.
- After pushing home settings, read the same profile/shared namespace back and check the saved visibility instead of assuming a 204 response proves success. Failed reads, missing saved rows or conflicting enabled duplicates return partial success; the UI says home visibility **could not be confirmed**, without reporting the whole collection install as failed or retrying it automatically. This confirms server storage, not that a device has applied it.
- Final focused tests: 215 pass (server, shell client, media-app client, design system). Full suite run: 2,732 pass, one fail (the existing cold-catalog latency budget: 58.99 ms p95 vs 40 ms), one TODO. The main merge fixed the four account-purge/install-manifest failures seen in the earlier run. Final focused coverage also checks blank-key fallback and the read-back warning. Build/sync/syntax, rendered HTML/actions and worker/client identifier scope checks pass. Live Desktop/mobile behavior remains to be retested after deployment.

**Deploy:** rebuilt `worker_entry_combined.js`, build `a26fd391c8`; no migration/new secret. To update an already-added collection, select **Merge into existing collection** and pick it, with the hide toggle on, instead of adding another copy. Avoid editing home settings in another Nuvio client during the sync. Check whether rows now show Hidden after Nuvio refreshes its settings, and whether a visibility-confirmation warning appears.

## 2026-11-01: independent My Lists Collections addon (prepared)

- Collection sync now installs **My Lists Collections** (`app.my-list.collections`) as a second addon, alongside the regular **My Lists** (`app.my-list`). The normal generated home link is not replaced, renamed, enabled/disabled or reordered by collection sync. Reinstalling/updating/revoking that normal link no longer changes the collections config or the collection catalog identities.
- The collections addon has its own account-owned v2 install record and opaque `/i/{token}/manifest.json` URL. Only the token hash is stored locally; the existing URL is recovered from Nuvio's addons on later syncs, checked against account ownership and profile, and reused (including when a Nuvio client stores the base URL without `/manifest.json`). Its saved catalogs are built from that profile's collection sources, not from the home link or every premade service catalog. Custom source mappings are durable and account-scoped in the install config, replacing the global 30-day `col_cat` writes for this flow. Non-secret appearance settings are copied from the home link at initial creation only. Provider connections are resolved through the install owner as for other v2 installs; playback auto-tracking is not added by the separate install.
- Existing collection source references to `app.my-list` are migrated to `app.my-list.collections` during a sync; external addon references and folder/collection visibility stay unchanged. The hide toggle now changes only the standalone addon's home keys, preserving regular My Lists home preferences even for an identical catalog ID. Imported/exported folders understand the new identity; linked updates retain the returned migrated folder snapshot so a subsequent edit does not conflict with its own previous migration.
- Addon list reads use Nuvio's documented profile-filtered table query and fail closed on unreadable data; no empty-list or other-profile fallback can wipe the existing addons. The standalone manifest is no-store so new sources appear on refresh, and its catalog route only serves its own saved entries. Owned install edits/revocation retain the collections addon identity. Existing `?collections=1` links remain backwards-compatible and are not silently rewritten.
- No new route, migration, secret or feature flag is needed. Uses the existing installs table/token resolution and account purge/revocation. Existing install limits still apply (500 catalogs per config, 50 active v2 installs per account). Nuvio's addon/collection/home-settings writes are separate full-list/blob operations, not a cross-service transaction; avoid simultaneous edits from other clients during sync.

**Upgrade / test live:** deploy rebuilt Worker `842c0f41a0`. Sync all local collection folders once, choosing **Merge into existing collection** for an already-installed collection to avoid another copy. This creates the separate addon and migrates source references. If an old custom catalog cannot be resolved from the submitted local lists or the existing independent config, syncing stops rather than inventing a mapping; keep/resync the local list URLs. Once migrated, the regular My Lists home addon can be reinstalled from its normal generated link independently. If its old URL includes `?collections=1`, install the normal generated link to remove those legacy extra home catalogs; this upgrade deliberately leaves the regular addon URL untouched. Removing/resetting the entire Nuvio account/profile is not the same as reinstalling the regular My Lists addon and is not protected by this separation.

**Checks:** 405 focused tests pass (server/client sync, manifest/streaming rows, design system, route access and build stamp). End-to-end harness coverage edits, revokes and reinstalls the regular link while the collections manifest and a custom catalog keep working; it also checks token reuse, profile isolation, preserving other addons/order, clearing/updating the saved sources, scoped visibility, failed addon reads and linked-folder migration. Build/sync/syntax, rendered HTML/actions and worker/client scope checks pass. Live Nuvio device validation is still required.

Full suite after the split: **2,741 passed, one failed, one TODO**. The failure is the previously recorded cold-catalog performance budget (46.40 ms p95 against 40 ms); no new functional failures. Browser UI-contract validation remains unavailable in this sandbox because Playwright/Chromium are not installed.

## 2026-11-01 — Collections contain folders (build `8bca9b2379`, prepared; not deployed)

- Removed the redundant **Nuvio Collections** connected-app panel from the Collections page. Kept sync, pull, import, export, and linked-folder updates.
- Added parent collection accordions in both Your Collections and Premade Collections. Premade service folders belong to **Streaming Services**, ordered Apple TV+, Discovery+, Disney+, then the remaining services.
- Folder editing now distinguishes **Collection name** from **Folder name**. Add folders within a parent; enter a new collection name to start another parent. Linked folders retain their actual remote parent and optimistic snapshot.
- Kept existing flat local folder storage backward-compatible. Grouping does not restore deleted lists, replace local edits, or reorder the saved array. Legacy custom folders use My Lists Collections unless assigned another parent.
- JSON import/export and Nuvio pushes retain parent IDs/names and folders instead of flattening every parent into one. Multi-parent pushes preserve each title. Imports with repeated folder IDs retain distinct local edit targets and their original exported folder IDs; exports avoid duplicate parent IDs across linked profiles.
- Checks: **416 focused tests passed**, including 10 hierarchy regressions and one server multi-parent push regression. Full suite run: **2,749 passed, 1 failed, 1 TODO** (2,751 cases; before the last three additional edge-case tests). Sole failure is the existing cold-catalog latency budget: p95 **47.01 ms**, limit **40 ms**. No guard loosened.
- Build/source sync, syntax, Worker/page scope, generated maps, rendered HTML/actions/ARIA/CSP and diff checks passed. Chromium verified 320/390/1280px light/dark layouts, visible folder names, parent-aware Add folder modal, and no horizontal overflow. Shared UI contract: **72 component states match**. Browser checks stubbed network requests, including external cover images and service-worker registration; not a live Nuvio sync/deployment verification.

## 2026-11-01 — Collection-first creation and whole premade collections (build `f1092407ba`, prepared; not deployed)

- Corrected the workflow to **Collection → Folder → Lists**: **My Collections → Create collection** saves an empty parent. **Add folder** lives inside each parent; the folder editor selects an existing collection rather than implicitly creating one by name.
- Added independent parent records in `myListAddon:collectionGroups`, while preserving the existing folder storage and inferring parents for older data. Parents survive reloads and deletion of their last folder. Local parents support rename, delete, and collection-scoped sync; deleting a local parent never deletes its remote Nuvio collection or underlying lists. Linked parent names remain managed in Nuvio.
- Added **Add collection to My Collections** on the premade **Streaming Services** parent. One action copies all 11 service folders and their lists. Repeated adds fill missing folders only; existing folder/list edits stay intact. Identical folder names or IDs in another collection do not block the copy or get moved/overwritten.
- Removed per-service “Your Folders” add buttons and the replacement-style premade loader from the page. Kept legacy action entry points compatible, with non-destructive add behavior.
- JSON import/export, Nuvio pull/push, and full backups now preserve empty collections. Older folder-only backups restore without unrelated stale parent records. Collection sync targets are explicit and separate from folder targets, so syncing one empty collection does not send all the others.
- Verification: **425 focused tests passed**, including nine new collection-first/safety cases. Full suite: **2,761 passed, 1 failed, 1 TODO** (2,763 cases). The existing catalog latency benchmark failed (warm p95 **12.60 ms**, runner limit **10 ms**); an isolated retry failed its cold budget (**43.48 ms**, limit **40 ms**). No test or budget loosened.
- Chromium exercised create collection → reload empty parent → add folder → add list → add entire Streaming Services at 320/390/1280px in light/dark mode, with no horizontal overflow or page JS errors. Network was stubbed; no live Nuvio sync or deployment verification. All **72 shared component states** match the UI contract. Build/sync, syntax, maps, rendered HTML/action/ARIA/CSP, Worker/page scope, bundle budget, and diff checks passed.

## 2026-11-01 — Persistent collection collapse and full Nuvio collection management (build `3432667dbf`, prepared; not deployed)

- Collection collapse/expansion persists across reloads and rerenders. My Collections and Premade Collections remember their states independently. Native non-bubbling `details` toggle events are handled in capture without changing other controls' event behavior.
- Each collection has **Push collection to Nuvio**. Successful whole-collection creation records the actual server-assigned ID without changing local collection/folder IDs. Linked collections have **Edit collection**, **Update Nuvio**, **Delete from Nuvio**, and separate **Remove local copy** actions. Remote deletion requires confirmation, keeps a detached local copy and underlying lists, and does not uninstall addons. Premade collections can be pushed in their entirety.
- Explicit pull now imports all collections from the connected account's selected Nuvio profile, including other providers and empty collections. Parent connection/profile/snapshot metadata survives persistence and full backups. Pulls preserve local parent renames, folder additions/deletions, and folder/list edits. Clean linked parents refresh without duplicate local parents; partial merges are deliberately not linked to unseen remote folders.
- Whole-collection update/delete require the connection scope, active selected profile, an unambiguous existing target, and its unchanged complete snapshot. Only the selected collection is edited; unrelated collections and their legacy sources are preserved. Unknown parent/folder/source metadata is retained, and independent My Lists Collections addon handling runs only when the edited target needs it. Remote deletion never writes addon or home settings. Individual folder writes now preserve sibling folder/collection snapshots and update the enclosing parent snapshot.
- JSONB object-key ordering no longer causes false stale-write conflicts: snapshot comparison ignores object key order but still checks every value, field, and array order. Nuvio exposes whole-profile writes without atomic compare-and-swap; confirmations explicitly warn against concurrent edits on other devices. No claim of transactionality or live Nuvio verification.
- Verification: **458 focused tests passed**. Chromium passed native collapse/reload, whole parent/folder push, rename/update, cancel/delete, retained detached local copy, and unchanged unrelated remote data at 320/390/1280px in light/dark mode; no horizontal overflow or page JS errors. Network was mocked. All **72 shared UI component states** match the existing contract. Final full-repository verification results are recorded below.
- Final `bash verify.sh -q`: build/sync, syntax, Worker/page scope, builder/admin/hostile HTML/action/ARIA/CSP checks, service worker, maps, and bundle budget passed (first-view JS **130.52 KB gzip**, limit 150 KB). Full suite: **2,781 passed, 1 failed, 1 TODO** (2,783 cases). The pre-existing catalog latency benchmark remains red: cold p95 **46.56 ms**, limit **40 ms**; isolated retry **46.12 ms**. No tests, guards, or performance budgets were skipped or weakened. No deployment performed.

## 2026-11-02 — Bug audit fixes BUG-01 to BUG-09 (build `62cb9d7d6f`, prepared; not deployed)

- **A saved `null` channel no longer breaks the whole page (BUG-09).** The two channel loaders keep only object entries, and `sync/save-channels` drops non-object entries before storing, so one bad entry cannot reach other devices.
- **No route answers 500 for a JSON body of `null`, `[]`, `"x"` or `5` (BUG-01).** One helper, `readJsonObject`, makes those take each route's existing "Invalid JSON body" 400. New `tests/null-body.test.mjs` posts all four to every static POST route, admin routes included.
- **Bulk import keeps the good titles (BUG-02).** One bad title or one failed TMDB call no longer loses the batch. Shows with no IMDb id are now looked up as shows (TMDB TV search), so a movie with the same title and year can no longer give a show the wrong id and poster.
- **Admin support-thread list no longer 500s on `?limit=abc` or `?offset=abc` (BUG-03).**
- **The Trakt code check and the Stremio link check no longer overlap themselves (BUG-06).** For Stremio this mattered: connecting runs the first history pull, which outlasts the 3-second check, so a second check connected again and each show's watcher count went up by 2 instead of 1.
- **Both session `last_seen_at` writes now finish (BUG-05).** The customer one goes through `waitUntil`; the admin one is awaited (its lookup has no `ctx`, and it runs at most hourly).
- **Small KV/memory tidy-ups (BUG-04, BUG-07).** A failed poster-variant write is retried on the next call; the other KV read-modify-write sites say that a lost update is accepted; the two RPDB maps are capped at 1,000 entries.
- Not changed: BUG-08 (every bare `fetch(` already goes through the Worker's fetch guard with a default timeout and the provider breaker).
- Checks: full `bash verify.sh -q`: 3,143 tests, 3,137 passed, 5 todo, 1 failed (the known cold-catalog latency budget in `tests/load-performance.test.mjs`: 65–108 ms on this shared VM both before and after these fixes, passes with `CI=1`; left as it is).

## 2026-11-03 — Performance audit fixes PERF-00 to PERF-16 (build `822f6a6fd4`, prepared; not deployed)

Plan and evidence: `docs/PERF_AUDIT_PLAN.md`. No migration, binding, secret or flag. Deploy the rebuilt Worker; nothing a visitor sees changes.

### What it changes
- **Counters are written about once a minute (PERF-04, owner accepted).** Page views, installs and shared-key API use add up in memory and go to D1 as one batch (60 s, or 50 kinds). If Cloudflare recycles a server between writes, up to a minute of that server's counts is lost, so the /admin numbers are slightly approximate. Admin stats pages, cron ticks and queue deliveries write first, so the dashboard is exact for what the server has seen.
- **Pages are cheaper to serve (PERF-05, 06, 12).** `GET /` 10.6 ms to 4.6 ms and `304 Not Modified` 4.8 ms to 0.1 ms server time (test harness); the nonce is inserted without decoding the page again; the Eastern date formatter is built once.
- **Catalog rows (PERF-07, 08, 09, 16).** A configured row reads one KV key instead of two and no longer scans every chart table; catalog previews no longer push other users' cached provider data out of memory (both caches now evict least recently used); a track-on link checks its owner once per 10 s instead of on every row.
- **Watch history saves (PERF-01).** The matching of the saved history to stored plays is linear: 5,000 plays 106 ms to 6 ms, 10,000 plays 519 ms to 7 ms of CPU in the worst case.
- **Sync check (PERF-03).** The once-a-minute check from each open tab no longer rebuilds the whole watch history for an account on the activity database. It returns the same number the full load gives the browser.
- **Budgets (PERF-00, 11 step 1).** The cold-catalog latency test no longer times real internet calls (budgets unchanged). `tests/asset-size-budget.json` holds the gzip sizes of the page, `/app.js`, `/app-features.js` and `/app.css` (2% allowance, may only shrink).
- **Old shelf sweeps stop when nobody needs them (PERF-13, owner confirmed `FF_SHOW_SCHEDULE` is on and every account is copied).** `cron.episodes` and `cron.airing-next` first ask D1 whether any live account's history copy is not done (or a profile has no account row). With none, they return without listing a single account. A new account, or one whose copy failed, turns them back on until `activity.copy-new` copies it. With `FF_SHOW_SCHEDULE` or `FF_EVENT_TRACKING` off they run exactly as before.
- **Not built:** PERF-02 (playback ping), PERF-10, 11 step 2, 14, 15. Reasons and what to measure are in `docs/HANDOFF.md`.

### Checked
`bash verify.sh -q` passes. New tests: `perf-eastern-date-key`, `perf-page-hash`, `perf-page-nonce`, `perf-catalog-lookup`, `perf-chart-index` (golden test against the old scan), `perf-user-cache`, `perf-history-match`, `perf-sync-meta`, `perf-shelf-owner-memo`, `perf-stat-batching`, `perf-ping-cost`, `asset-size-budget`. Two `creator-kv-mirror` tests and five tests that read the `stats` table right after a request were adjusted for the new timing (what they assert is unchanged); their reasons are in the commit messages.

## 2026-11-03 — Testing audit fixes TEST-01 to TEST-13 (build `b4c0f71d31`, prepared; not deployed)

Plan and evidence: `docs/audits/2026-11-03-testing.md`. No migration, binding, secret or flag. Almost all of it is tests and checks; the Worker changes in one place.

### What it changes
- **One line of behaviour (TEST-03, owner approved).** When drawing the Stremio badge picture fails, the error is now logged once (`/api/poster-badge: could not draw the JPEG badge, sending the SVG instead`). The SVG fallback is unchanged, so nothing a visitor sees changes.
- **New tests for gaps the audit found.** Full backup and restore as one round trip, including an older-format file (TEST-12); changing lists on Trakt, TMDB, Simkl and MDBList and copying watch history to them (TEST-01); the Trakt history and MDBList watchlist/history rows (TEST-10); the Stremio badged-poster JPEG, with an independent check of every PNG overlay (TEST-03); sign-in redirects, popular lists, show-id resolving and the static files (TEST-02, part); the RPDB memory cap for live answers (TEST-13).
- **Browser workflow tests (TEST-08).** `tests/e2e-workflows.mjs` drives Chromium through create account + list + reload, sign out + sign in with the key, delete account, and add a channel. It has its own CI job (`e2e`). `dev/server.mjs` accepts optional `PORT` and `CONTROL_PORT`; the defaults are unchanged.
- **Fewer false alarms.** The nightly provider check no longer fails when one JustWatch title has no offer (TEST-05). Two wall-clock timing budgets run off CI only, and the scrobble test counts database statements (8 per request) so extra work still fails CI (TEST-07). The nightly check prints a warning naming the providers it skipped for a missing key (TEST-06).
- **The suite no longer calls real services (TEST-11).** `tests/harness.mjs` refuses any host except `example.test`; about 1,200 requests per run to TMDB, Cinemeta, JustWatch and MDBList are gone.
- **`verify.sh` matches CI (TEST-09).** It also runs the suite with lists read from v2, the suite with the materializer on, and the UI contract when Playwright is installed. CI's map check now covers `docs/FILE-INDEX.md` too.
- **Deploy checklist (TEST-04).** Step 2 now asks whether the CI run for the commit being pasted is green. The owner declined required status checks, so nothing blocks a merge.

### Still open
- **TEST-06:** the owner adds `TMDB_API_KEY` and `TRAKT_CLIENT_ID` as repository secrets (Settings -> Secrets and variables -> Actions).
- **TEST-02:** MDBList account shelves, the Trakt and Simkl card routes, the provider list pages, `/api/quick-channel-shows` and `/api/mdblist-history-raw` still have no test.

### Checked
`bash verify.sh -q` passes (build, syntax, scope, then the tests). The two flagged suite runs and `tests/ui-contract.mjs` were run separately: 3,324 pass and 0 fail each, 72 component states match. `node tests/e2e-workflows.mjs`: 4 of 4. Each new test was shown to fail against a deliberately broken copy of the code, and the copy was restored.


## 2026-11-03 — Database audit fixes DB-01 to DB-04 (build `fa37567593`, prepared; not deployed)

Plan and evidence: `docs/audits/2026-11-03-database.md`. One additive migration (`0025`), one new repository secret. No binding or flag.

### What it changes
- **The daily backup copies KV too (DB-01).** Install links (`cfg:`), each account's synced settings, presets and My Channels, shared channels and list order lived only in KV, which nothing backed up. The *D1 backup* workflow now also copies those prefixes (`.github/scripts/kv-backup.mjs`), encrypted and checked like the D1 copies, as a second artifact `kv-backup-<run>`. `docs/OPERATIONS.md` §5 lists the prefixes and how to restore them; §33 no longer points at a KV export that did not exist.
- **A sign-up during the backup no longer fails that day's run (DB-02).** The reader checks its own file and, only when a row arrived without its parent between two reads, reads the database once more.
- **The Lists page stops reading the whole `lists` table (DB-03).** Migration `0025` indexes deleted lists for the "recently deleted" lookup each signed-in Lists load makes. Without it nothing breaks; it is slower.
- **The migration ledger seed lists 0022 and 0023 (DB-04).** `docs/OPERATIONS.md` §4 explains why a live database has no row for them.

### Owner steps
1. **Apply `migrations/0025_lists_owner_deleted_index.sql`** in `my-lists-db`'s Console (§4). Safe before or after pasting the Worker.
2. **Add the repository secret `KV_NAMESPACE_ID`** (the `CONFIGS` namespace id: Workers & Pages → KV) and give the existing `CLOUDFLARE_API_TOKEN` *Account → Workers KV Storage → Read* as well as *D1 → Read*. Until both are done each daily run keeps its D1 copy, then fails (red ✗) naming what is missing.
3. Run *D1 backup* by hand once (Actions → *Run workflow*) and check it ends green with two artifacts.

### Checked
`bash verify.sh -q` passes. New tests: `kv-backup` (every listed prefix copied, caches left out, a failed page or a missing permission fails the run; dropping a prefix fails 3 of them), `lists-deleted-index` (the exact statement's plan is `SCAN lists` without the index and uses it with), and in `d1-backup` and `worker` the backup race and the ledger seed. The DB-02, DB-03 and DB-04 tests were run red before their fix; the `kv-backup` tests (new code) were shown red by dropping a prefix. Not tested: a real KV read or restore (no access to the Cloudflare account from here).

## 2026-11-05 — Playback streams stopped being lost (build `7ab113e2f3`, prepared; not deployed)

The *Playback streams* column in the admin Traffic table fell from 200+ a day to under 100 from 2026-11-03.

### What it changes
- **Playback counters are written at once.** The 2026-11-03 batching (PERF-04) kept each count in memory until a second bump arrived at least a minute later on the same isolate. Playback pings are rare per isolate, so most were never flushed and were lost when the isolate was recycled. `playback_pings` and `watch_type:*` now write straight away. Page views, install links and `apiuse:*` stay batched.

### Owner steps
1. Paste the new Worker. Streams counted from then on are complete; days since 2026-11-03 stay under-counted (the real plays happened, only the count was lost).

### Checked
`bash verify.sh -q` passes. New test in `perf-stat-batching`: one lone playback ping is in D1 with no later bump; it fails without the change.

## 2026-11-07 — "Use My Lists Addon metadata" off now really turns metadata off (build `13cefeda99`, prepared; not deployed)

- With the toggle off, the install no longer lists the Movies and Series search rows, and its `/meta` and search routes answer nothing for real titles, so Stremio and Nuvio send details and search to another add-on. TV Channel pages are unchanged. Reinstall after changing the toggle.
- Tests: `tests/metadata-off.test.mjs` (new); `tests/pictorium.test.mjs` no longer expects search rows with metadata off, because that was the reported bug.

## 2026-11-09 — Nuvio TV Launcher sync: 304s and Better Posters answered in the payload (build `e5c45f3bbd`, prepared; not deployed)

- **`/api/nuvio-tv/sync/:target` sends an `ETag`** (its `versionHash`) and answers a matching `If-None-Match` (a W/ tag, a list, or `*`) with a bare 304, for the default target as well as a user's. The launcher polls this every five minutes; it no longer has to download and parse an unchanged payload. The Worker still does the same reads to know it is unchanged, so this saves bandwidth, not Worker work. `Cache-Control` is unchanged (`no-store` for a user, `public, max-age=300` for the default).
- **The payload now says whether Better Posters is on** (`betterPosters`) **and the URL pattern for it** (`customPosterPattern`, this Worker's own `/bp/…/{imdb_id}.jpg` with the account's chosen style). The launcher used to download the first catalog and search it for `/bp/` or `btttr.cc` to find out. Pictorium and RatingPosterDB win over Better Posters, so with either on it says false. Both fields are in the hash, so a change of poster style reaches the launcher.

### Owner steps
1. Paste the new Worker. Nothing else; an older launcher ignores the new fields and keeps probing.

### Checked
New tests in `tests/nuvio-tv-sync-etag-posters.test.mjs` (9; all failed before the change): tag equals the hash, 304 and its tag forms, a changed payload sends in full again, the default target, the flag and pattern, the style, and the hash moving with the style. The existing sync tests still pass unchanged.

## 2026-11-09 — A channel's episodes now carry their runtime (build `147acb579f`, prepared; not deployed)

- **`/meta/series/channel_<id>.json` videos include `runtime`** ("136 min") for every pick whose runtime the builder stored. Without it the Nuvio TV Launcher sized each programme slot from a 100-minute default, so its guide could say a film had a minute left when it had 40. The launcher already reads `runtime` from a video; it asks TMDB only when none is given.
- Picks without a stored runtime are unchanged (no `runtime` key).

### Owner steps
1. Paste the new Worker. Nothing else.

### Checked
New test in `tests/worker.test.mjs` ("passes a pick's runtime on"): a movie and an episode with runtimes come out as "136 min" and "22 min", a pick with none has no key; it failed before the change.

## 2026-11-09 — One schedule per channel for the Nuvio TV Launcher (build `488e106c20`, prepared; not deployed)

- **New `GET /api/nuvio-tv/schedule/:target/:channelId`** (public, like `/sync`; ETag and 304). The Worker keeps one schedule per channel in KV (`nuviotvsched:<account>:<channel>`, 14-day expiry), laid end to end from the channel's lineup and extended to 26 hours ahead, and every device that asks gets the same programmes with the same start and end times. Before, each launcher built its own timeline from the moment it first opened a channel, so devices on one account showed different guides.
- **A new channel** starts its first programme at the current five-minute mark. **An edited channel** (picks added, removed or reordered, or a rotating channel's day turning over) keeps the programme airing now exactly as it was and rebuilds what follows from the new lineup; programmes already aired are never rewritten.
- A pick with no runtime on record counts as 100 minutes (movie) or 45 (episode), the launcher's own defaults. Dynamic "Next Up" and "Hide watched" channels are planned without the account's watch history, so they are the same on every device.
- Edits show up within about five minutes (the lineup is re-read at most that often per isolate); the schedule write happens only when it changed.

### Owner steps
1. Paste the new Worker. Nothing else; the route is new and nothing else changes.

### Checked
`bash verify.sh -q` passes. New `tests/nuvio-tv-schedule.test.mjs` (6): contiguous programmes from now covering a day, identical on every request and isolate, an edit keeps what is on air and rebuilds after it, default runtimes, ETag/304 and 404s, an empty lineup. Shown red by breaking the edit rule and the start-on-a-mark rule. Not tested: a real KV, and two simultaneous first requests (last write wins, by design).

## 2026-11-09 — Better Posters missing on the TV Launcher, and one request for all schedules (build `b5654a9f87`, prepared; not deployed)

- **Fixed: Better Posters (and every other account setting) was dropped for an account whose TV Launcher has its own lists.** A TV-only lineup (the TV hub's "mirror" switch off) is saved with just its lists (`POST /api/nuvio-tv/config`), and the TV catalogs read their settings off that record alone, so Better Posters, provider keys, region, badges and the rest came back as defaults. Nuvio, reading the main config, kept them, which is why posters showed there and not on the launcher. The TV record now takes its settings from the account's main synced config (the lists stay the TV ones). `tests/nuvio-tv-tv-settings.test.mjs`; the Better Posters test fails without the fix.
- **New `GET /api/nuvio-tv/schedules/:target?channels=a,b,c`** (public, like `/sync`; ETag and 304): every channel's schedule in one response with one tag, capped at 40 channels; an unknown channel is listed under `missing`, not an error. The launcher used to ask once per channel every five minutes. The single-channel route is unchanged and answers from the same code.
- **The schedule routes are rate limited.** `/api/nuvio-tv/schedule/` and `/schedules/` are public and a lookup can mean resolving a lineup (TMDB calls), so each request now spends one unit per channel it names from a per-address budget of 120 a minute (a launcher uses a handful every five minutes). Over it: 429 with `Retry-After`. Both routes share the budget; no client address is refused, like the other limiters.
- **The sync payload lists what the server offers** (`features`: `etag`, `schedule`, `schedules`), so a launcher asks only for what exists instead of probing and backing off on a 404. An older launcher ignores it.

### Owner steps
1. Paste the new Worker. Nothing else. An account with TV-only lists needs no re-save: the next launcher sync sees the poster settings.

### Checked
`bash verify.sh -q` passes. New tests: 3 in `nuvio-tv-tv-settings` (settings kept with TV-only lists, off stays off, mirrored lineup unchanged) and 2 in `nuvio-tv-schedule` (batch equals one-by-one, one tag and a 304, capped and needs channels). The cap and the poster test were shown red by removing the cap and reverting the fix.

## 2026-11-10 — API audit fixes: provider breaker, Stremio pull, media server plays, meta caching, body caps (build `2b4d554b56`, prepared; not deployed)

- **Fixed (API-05): one person's spent MDBList, Trakt or Simkl key no longer switches that provider off for everyone.** A 429 from those providers is that caller's answer (their limits are per key), so it no longer counts toward the provider breaker. 5xx answers and timeouts still open it. A 429 on a personal TMDB key still counts, because the fetch guard cannot tell it from the shared key.
- **Fixed (API-04): a Stremio pull no longer skips shows.** A step that ran out of Cinemeta reads used to import the remaining shows as having nothing watched and move the "changed since" mark past them. The step now stops at that show and the next step starts with it. When Cinemeta itself fails (5xx, 429, timeout) the pull fails with a message on the settings page, the job retries, and the mark does not move. A show Cinemeta does not list (404) is still read as having no episodes.
- **Fixed (API-01): a Plex, Jellyfin or Emby viewing is one play, counted when it is finished** (owner decision). Only Plex `media.scrobble`, Jellyfin `PlaybackStop` with `PlayedToCompletion` (or `UserDataSaved` with `Played`) and Emby `playback.stop` with `PlayedToCompletion` (or mark-played) count. Play, resume, start and an early stop no longer do; an early stop still saves where the person stopped. Most Watched totals will drop, because they were inflated.
- **Fixed (API-03): a title page that failed to load is answered `no-store`**, so an app that honours Cache-Control does not keep the empty page for an hour.
- **Fixed (API-02): the Ko-fi webhook and the CSP report sink cap the body by what they read**, not by the Content-Length header. The Ko-fi webhook now reads its form as urlencoded only (what Ko-fi sends), no longer as multipart.

### Owner steps
1. Paste the new Worker. Nothing else.

### Checked
`bash verify.sh -q` passes (API-02's first commit broke the file-size budget for `02_`; fixed by moving the body reader to `71_`). Each fix has a test that failed first for the reason in the audit: `tests/providers.test.mjs` (API-05), `tests/media-app-sync.test.mjs` (API-04, 2 tests), `tests/media-server-plays.test.mjs` (API-01, 4 tests), `tests/metadata-off.test.mjs` (API-03), `tests/body-cap.test.mjs` (API-02, 2 tests).

## 2026-11-18 — My Lists TV encrypted setup backup (build `28cb160767`, prepared; not deployed)

- **Added `/api/tv-backup`** for the My Lists TV launcher (github.com/Br0ck25/MyListsTV). `PUT ?id=<32 hex>` stores a body and `GET ?id=<32 hex>` returns it. The TV encrypts its whole setup on the box with a recovery code the owner keeps, and the id is a hash of that code, so this Worker stores an opaque blob it cannot read and never sees the code. One blob per id (a new backup replaces the last), 256 KB cap read by bytes, 400-day expiry, 30 requests a minute per caller, `no-store`.
- **The route is exempt from the browser-origin CSRF check**, listed with the other exemptions in `verifyCsrf`, because the TV app is not a browser page and sends no Origin. A forged cross-site write would need a 128-bit id.
- Code in `src/api/81_tv-backup-routes.js`; one delegating line in `handleLookupRoutes` (`74_`); the `verifyCsrf` change edits an existing line, so no file-size baseline grew.

### Owner steps
1. Paste the new Worker. Nothing else. (Nothing changes on the site until the TV app's backup feature is used.)

### Checked
`bash verify.sh -q` passes. `tests/tv-backup.test.mjs` covers store and fetch, replace, 404, bad ids, empty and oversized bodies, the rate limit, other methods, and that no browser origin is needed.

## 2026-11-18 — My Lists TV progress (prepared; not deployed)

- **Added `POST /api/nuvio-tv/progress`** for the My Lists TV launcher. A signed-in box reports where it stopped in a title (`targetId`, `imdbId`, `season`/`episode`, `positionMs`, `durationMs`, name and poster). It is stored as a playback position (source `mylists-tv`, so the Nuvio and Stremio position sends pick it up) and as a **Continue Watching** entry with `progress` (percent), `positionMs` and `durationMs`, which replaces the same show's or movie's earlier entry. Under 2% or 90% and over is ignored: a finished play goes to `/api/nuvio-tv/history`, which already clears the entry. 120 requests a minute per account.
- Same trust as `/api/nuvio-tv/history`: only the secret the TV got at pairing opens it (a username is refused). An account on the activity database keeps the entry in its account_settings record, like a play does. Code in `src/api/82_tv-progress-routes.js`; one delegating clause on an existing line in `handleNuvioTvHistoryRoute` (`25_`), so no baseline grew. `/api/nuvio-tv/*` is already exempt from the CSRF check.
- Not changed: how the website draws Continue Watching. The new entries use the same fields as the others plus the three extra ones above.

### Owner steps
1. Paste the new Worker.

### Checked
`tests/nuvio-tv-sync.test.mjs` covers storing, replacing by show, ignoring a start, clearing on finish, an unknown box and bad input.

## 2026-11-18 — My Lists TV Library (prepared; not deployed)

- **Added `POST /api/nuvio-tv/library`** for the My Lists TV launcher. `action: "get"` returns the account's Watchlist (`items`, `updatedAt`); `action: "set"` with up to 500 `{ id, type, name, poster }` items replaces it with the TV's Library. A title already on the Watchlist keeps what the website stored for it; titles that are not imdb ids are skipped. The write goes through `creatorTrackingWriteWatchlist`, the same mirror the website's save uses (D1 row, KV record, v2 lists). Only the secret the TV got at pairing opens it. 60 requests a minute per account.
- Code in `src/api/83_tv-library-routes.js`; one more clause on the existing delegating line in `handleNuvioTvHistoryRoute` (`25_`), so no baseline grew.
- A browser that still holds a title the TV removed can send it back, because the website merges its local items in. That is the website's existing Watchlist behaviour.

### Owner steps
1. Paste the new Worker.

### Checked
`tests/nuvio-tv-sync.test.mjs`: set and get, the website's extra fields kept, removal, a username refused, a bad action.

## 2026-11-18 — My Lists TV setup on the account (prepared; not deployed)

- **Added `POST /api/nuvio-tv/setup`** for the My Lists TV launcher. A signed-in TV profile saves its stream addons to its account (`action: "set"`, up to 50 addons) and another TV paired to the same account reads them back (`action: "get"`), so a new TV needs only a sign-in. The links carry debrid keys, so the record is stored in KV (`tvsetup:<username>`) **encrypted at rest** with `TOKEN_ENCRYPTION_KEY` (the install secrets' AES-GCM, bound to the account). **Without that key nothing is stored** (503). Only the pairing secret opens it; 60 requests a minute per account.
- Account deletion also removes the record (`tvsetup:` in the purge key list, on an existing line). Code in `src/api/84_tv-setup-routes.js`; one more clause on the existing delegating line in `handleNuvioTvHistoryRoute` (`25_`), no baseline grew.
- The server (and so you, as its owner) can read these lists with the encryption key, which is the choice made over end-to-end encryption.

### Owner steps
1. Paste the new Worker. `TOKEN_ENCRYPTION_KEY` must already be set (it is, for install secrets).

### Checked
`tests/nuvio-tv-sync.test.mjs`: nothing readable in storage, a second TV paired to the same account gets the lists back, no key means no write, a username is refused, a bad request.

## 2026-11-10 — Independent audit fixes: account deletion, bad list entries, KV outages, indexes (build `0b1c40b88d`, prepared; not deployed)

Plan and evidence: `docs/audit-2026-11-10/` (finding ids in brackets). Not fixed in this release: SEC-01, SEC-02, PERF-01, API-04, PROD-02, UI-02 to UI-09 (see the notes under Owner steps).

- **Fixed (DB-01, SEC-04, TEST-03): deleting an account now also removes its resume positions, Nuvio "removed plays" and search-index rows.** The next account that is handed the same id no longer inherits them. The purge test checks all of these and saved presets.
- **Fixed (BUG-01): one empty entry in a synced list no longer breaks the whole install link.** The save drops entries that are not objects and the read skips any already stored.
- **Fixed (DB-02): saving liked/hidden lists can no longer cut them short.** Rows are added first and only stale ones removed last; a failed write now answers an error instead of "ok".
- **Fixed (API-01): during a storage outage the manifest answers 503 and catalog/meta rows answer empty, with CORS headers and no internal error text.**
- **Fixed (API-02): a 403 on a Trakt/MDBList token refresh no longer flips a healthy connection to "Reconnect".** Only 400 and 401 do.
- **Fixed (API-05, part): a catalog `skip` is a whole number from 0 to 9,900.** No limiter was added for catalog rows (see below).
- **Fixed (PERF-03, client part): identical preview requests made at once share one call.**
- **Fixed (DB-03): migration `0026` indexes `accounts(key_hash)`; the manifest lookup also drops a redundant `COLLATE NOCASE`** that stopped SQLite using its indexes together.
- **Fixed (OPS-01): the build refuses a `.js` file under `src/` that it would not pick up.** (OPS-02, OPS-03, TEST-07): the last line of `verify.sh` says when the browser tests were skipped; `verify.sh` turns on the pre-commit hook if missing; generated files are git-ignored.
- **Fixed (PROD-01): pasting a Trakt link no longer switches a new catalog to Shows.** (UI-01): a failed title or public-list search says it could not load instead of "No titles found." (PROD-03): the leftover MDBList debug log is gone. (PROD-04): README says "every few minutes".
- **Docs (OPS-04, OPS-05, OPS-08):** the deploy checklist no longer tells the owner to run `wrangler d1 export` on `my-lists-db`; STAGING.md says staging does not run `FF_V2_LISTS_ONLY`; SELF-HOSTING links and the staging setup steps are corrected.
- **Tests (TEST-01, TEST-02, TEST-04, TEST-05, TEST-06):** forged, edited and expired fallback admin cookies are refused (both mutations now fail the suite); the route-access test fails on any unlisted `/admin/api/` or `/api/` path string however it is matched; the air-time test no longer depends on time zone; the wall-clock budgets in `load-performance.test.mjs` run only with `MLA_PERF=1`.

### Owner steps
1. **Apply `migrations/0026_accounts_key_hash_index.sql`** in `my-lists-db`'s Console. Safe before or after pasting the Worker; without it nothing breaks, manifests are just slower.
2. Paste the new Worker.

### Checked
`bash verify.sh -q` passes with the browser step skipped (Playwright cannot be imported on the machine used); CI runs it. Each fix has a test that failed first for the reason in the audit.

## 2026-11-10 — Audit fixes, round 2: a username is no longer a password; Trakt paging; limits (build `87b203883c`, prepared; not deployed)

Owner decisions of 2026-11-10 on the open items of `docs/audit-2026-11-10/`. Read the first item before deploying.

- **Fixed (SEC-01, SEC-02): a username no longer proves who is asking.** Pairing a Nuvio TV now makes an install link of its own named *Nuvio TV* (scope `tv`, shown under Install links, at most five per account). The TV is given its secret token as its id; its manifest address is `/i/<token>/tv/manifest.json` and its sync address `/api/nuvio-tv/sync/<token>`. Only that token opens `POST /api/nuvio-tv/history` and `/history/remove`, so a stranger who knows a username or an account number can no longer add or erase someone's watch history. A bare `/<username>/...` link now serves the account's public rows only: a Watch History, Continue Watching or Watchlist row on it comes back empty, and its playback ping records nothing. Full explanation: `docs/OPERATIONS.md` section 34.
- **Fixed (SEC-04): deleting an account deletes its support threads** (D1 row and KV copy); a reset keeps them.
- **Fixed (PROD-02): "+ New Catalog" refuses a link that is not a supported list source** and says why, instead of saving a dead row. `/api/preview` takes `validateOnly`.
- **Fixed (API-04): Trakt rows continue where the app is.** Lists, watchlist, history and charts walk Trakt's pages (at most five per request, each cached on its own), drop titles already seen and return the window asked for, so `skip=<titles held>` no longer returns the same titles again.
- **Fixed (API-05): catalog pages after the first share 120 a minute per address** (a refused page is a 429 with CORS, no-store and Retry-After); the first page is free. **(PERF-03) the first page of a public TMDB or Trakt chart is not charged to the preview budget**, so the home page no longer spends 30 units a visit; the preview `skip` is capped like catalog rows.
- **Changed (D-36): the public site is not shutting down.** The default Site Notice is off, and the FAQ and SELF-HOSTING give no shutdown date. Staging now runs `FF_V2_LISTS_ONLY` like production.
- **Not fixed (PERF-01):** still blocked on the owner's call in `docs/HANDOFF.md`; the one small change tried saved nothing and was reverted.

### Owner steps
1. **Turn the shutdown notice off in `/admin` → Management & Tools → Site Notice if one was ever saved there.** Only the default changed; a saved notice stays as saved.
2. **Tell people who installed their username link** (`mylistsaddon.com/<username>/manifest.json`) in Stremio, Nuvio or Wako to install an address from *Install links* instead, or their private shelves stay empty. If that is too sudden, set the Worker variable `LEGACY_USERNAME_OWNER_LINKS` to `1` for now (it reopens the hole for everyone; remove it once people have moved).
3. **Re-pair each Nuvio TV** that was paired before this release: its rows still load, but its watch history reports are refused until it is paired again.
4. Paste the new Worker. Migration `0026` from the earlier entry is still to be applied.

### Checked
`bash verify.sh -q` passes with the browser step skipped (Playwright cannot be imported on the machine used). Tests that relied on the username link now use the owner's own install link; two support-history tests and one providers test were changed to the new rules and say why.

## 2026-11-14 — "Removed from Airing Next" is back in Settings; unused code removed (build `85f8054678`, prepared; not deployed)

- **Restored: Settings → Catalog & Display → Removed from Airing Next.** It lists every show taken off Airing Next with the x on its poster, each with a Restore button. It appears only when at least one show is removed. Before this, a show removed by mistake came back only once another episode of it was watched. The removal message now reads *Removed [show] from Airing Next. Restore it from Settings.*
- **Removed (CQ-04): code nothing called.** `buildNuvioTvDefaultPreset`, `reconcileAccounts`, `resolveMedia` and the page's copy of `mergeNuvioCollections` (the server's copy is the one in use). Nothing users see changes.

### Owner steps
1. Paste the new Worker.
2. To check: remove a show from Airing Next with the x, open Settings → Catalog & Display, and press Restore beside it.

### Checked
`bash verify.sh -q` passes with the browser step skipped (Playwright cannot be imported by the test runner on this machine). Separately, the panel was opened in a real browser against the dev server, in light, dark and phone width, and Restore was clicked: the show came back, the success message appeared, and the panel hid itself when nothing was left.

## 2026-11-14 — Recording a play no longer re-reads the whole watch history (PERF-01) (build `a294a06f44`, prepared; not deployed)

- **Fixed (PERF-01), behind a new switch `FF_DIRECT_PLAY`.** A play from Plex, Jellyfin or Emby, or from the Stremio/Nuvio playback ping, used to rebuild the account's whole history and compare it with what was stored: about 300 database calls at 5,000 plays, and over Cloudflare's 1,000-call limit near 18,000 (four accounts have more than 10,000). With the switch on, an account whose history has been copied records the play on its own, at a cost that does not depend on its history: 200 and 3,200 plays make the same number of calls. The old way still runs, unchanged, when the switch is off or unset (the default, and what self-hosters get), for an account not yet copied to the activity database, and for an account whose settings were never stored.
- **Kept, with tests that run on both ways:** the next episode and "fully watched" decision (including taking a finished show off the finished list when a newer episode is played), the first Continue Watching entry of a show seen for the first time, and the updated stamp other open tabs poll.
- **One small difference:** a show's first play now also counts the account as a watcher of that show (`show_schedule.watcher_count`), as `recordActivityPlay` was written to do; on the old way the history rebuild got there first and the count was left to the schedule job's recount.

### Owner steps
1. Paste the new Worker.
2. Turn it on: in the Cloudflare dashboard add the variable `FF_DIRECT_PLAY` = `1` to the Worker. To turn it off again, set it to `0` or delete it; no deploy is needed and the old way takes over on the next play.
3. To check: play something, then watch **Continue Watching** and **Watch History** on the website.

### Checked
`tests/perf-direct-play.test.mjs` (34 tests). The cost test failed first (2 full history reads per play); the behaviour tests pin the old way's results and run on both ways. `bash verify.sh -q`: see the commit.


## 2026-11-23 — My Lists TV: account name and Continue Watching read-back (prepared; not deployed)

- **`/api/nuvio-tv/device/poll`** now also returns `username` (the account that approved the TV), and the TV's `library` and `setup` "get" answers carry `username`, so the launcher can show "Signed in as <name>".
- **`POST /api/nuvio-tv/progress` with `action: "get"`** returns the account's Continue Watching (up to 30: id, type, name, episode name, poster, season, episode, position, duration, watchedAt) for the launcher's Home row. Positions stored by this route live in the KV copy; the database copy keeps only the website's fields, so the answer joins the two by show and episode.
- The same "get" answer also carries `airing`: the account's Airing Next (show id and title, poster, episode still, season, episode, air date, premiere/finale), soonest first, for the launcher's Airing next row.
- **`POST /api/nuvio-tv/history` with `whole: true`** (series, `imdbId`, no season/episode) records every aired episode, adds the show to `fullyWatchedShowIds` and clears it from Continue Watching and the Watchlist; `/history/remove` with `whole: true` removes the show's plays and its fully-watched mark. A series request with neither season/episode nor `whole: true` is now a 400 (it used to mean S1E1). Code in `src/api/85_tv-watched-routes.js`.
- **New route `POST /api/nuvio-tv/watched { targetId, action: "get" }`** returns `{ ok, movies: ["tt.."], shows: [{ id, complete, episodes: ["1:2"] }] }` (IMDb ids only, capped at 5,000 movies / 500 shows, `Cache-Control: no-store`) for the launcher's watched check marks.
- No new route and no baseline grew (the `username` fields went on existing lines).

### Owner steps
1. Paste the new Worker.

### Checked
`tests/nuvio-tv-sync.test.mjs`: the read-back returns the stored position and the account name.

## 2026-11-26 — My Lists TV: a title the website saved under a TMDB id now reaches the TV's Library (build `666ee9bf47`)
- Found by testing a paired TV against the website. A title added to the Watchlist on the website can be stored as `tmdb:693134` with its IMDb id beside it (`imdbId`). `/api/nuvio-tv/library` handed that to the TV as it was, and the TV, which only knows IMDb ids, dropped it: the Watchlist showed the title and the TV's Library did not.
- `get` now sends such a title under its IMDb id and leaves out titles with no IMDb id at all. `set` matches a title by its IMDb id (so the website's own fields survive and nothing is duplicated), and keeps the titles the TV could not show instead of deleting them when it saves its list.
- `build.py` now compares source paths with forward slashes, so it builds on Windows (it reported every file as "not part of the build").
- Also checked against the live site with a paired TV: Continue Watching (11 items) and Airing Next (10) match the website, and marking a movie watched on the TV shows in the website's Watch History. Unchanged: with a Nuvio account connected, a play removed only on the My Lists side comes back from Nuvio's copy; remove it in both.

## 2026-11-26 — Default addon link: the admin picks the lists the bare `/manifest.json` shows (prepared; not deployed)
- `https://mylistsaddon.com/manifest.json` used to be an empty addon. `/admin` now has **Site → Default addon link**: search what Quick Add and Discover offer (charts, genres, kids and holiday shelves, streaming services and their rows, curated shelves) and the lists published on the site, then click **Add**, and it is saved at once. A list that holds both movies and series is added as a Movies row and a Series row. Rows can be moved with Up and Down and taken off with Remove. Saved in KV (`default:manifest:lists:v1`); nothing to migrate, and an empty list gives the old empty addon.
- The bare manifest advertises them in that order and their rows load with no install link, the same way a chart row does. A browser opening `/manifest.json` now sees the JSON instead of being sent to `/configure`. Apps read the manifest without caching it while it holds lists, so a change in `/admin` reaches them on their next refresh.
- New admin route `/admin/api/default-manifest` (admin only). The screen lives in `src/admin/04_default-manifest-admin-ui.js` because `03_admin.js` is over its size limit and may not grow. The Quick Add search is `/admin/api/default-manifest/catalog`. Premade collections (franchises, studios) are not in the search yet.
- Checked: `tests/default-manifest-lists.test.mjs` (route, manifest, catalog row) and `tests/default-manifest-picker.test.mjs` (what a click turns into). The browser tests are skipped in this container (Playwright cannot be imported); CI runs them.

## 2026-11-27 — My Lists TV collections: Studios and Franchises lists now return titles (prepared)
- The TV launcher now shows the site's collections on its Home page, and opens a folder to its lists. Tested against the live site: the Genres, Streaming Services and MDBList lists answer, but `tmdb-studio-<id>` and `tmdb-collection-<id>` (the Studios and Franchises folders) returned an empty list, so those tiles opened to nothing.
- `findChartOrCollectionEntry` now reads `tmdb-collection-<id>` as the existing `tmdb:collection:<id>` list, and `tmdb-studio-<id>` as `tmdb:genre:studio-<id>`. `fetchTmdbGenre` takes a `studio-<id>` key and asks TMDB for that company's films (`with_companies=`). No new source was added, so the source registry and its frozen tests are unchanged.
- `tests/tv-collection-catalogs.test.mjs` covers both ids, ids that are not numbers, and the TMDB request. The suite has the same 18 failures it had before this change (Windows path and environment tests), and no new ones.

## 2026-11-27 — My Lists TV: an account's own collections reach the TV (prepared)
- Found because the owner's "Streaming Services" collection (11 folders, each with its own cover picture) showed on the website but not the TV. The website keeps an account's collections only in the browser. Nothing saved them to the server, so `/api/nuvio-tv/collections/<target>` had only the built-in set to give.
- New `POST /api/creator/sync/save-collections { creatorName, creatorKey, customCollections, customCollectionGroups }` (account route, `src/api/86_tv-collections-routes.js`). It stores them in the account's presets record, where `/api/creator/sync/load` and the collections route already look and where the account-reset sweep already deletes. It leaves the presets and their version stamp alone, and `save-presets` now carries the collections over instead of dropping them.
- The collections route now groups an account's folders into the collections they sit in on the Lists > Collections page (same rules as the page: the folder's parent, else Streaming Services for the built-in streaming folders, else My Lists Collections), marks them `own: true`, and leaves out a built-in collection that has the same id. Everything else it returned is unchanged.
- The page copies the collections to the account whenever they are saved, and once a few seconds after it opens (`src/client/24_client-a-tv-collections-sync.js`). It does not send before the browser has loaded the account's data, like every other push.
- `tests/tv-collections-sync.test.mjs`: save, group, cover pictures, `own`, presets kept both ways, bad key, not a list, and an account with none. Whole suite: the same 18 failures as before the change (Windows path and environment tests), none new.

## 2026-12-01 — My Lists TV: take a show off Airing Next from the launcher (build `3ec1ed8019`, prepared)
- `POST /api/nuvio-tv/progress { targetId, action: "removeAiring", imdbId }` does what the "x" on a website Airing Next poster does: the show (and its `tmdb:` alias) is marked in `removedAiringNext` at the furthest episode watched so far, and dropped from the saved `airingNext` list, so the website and every TV stop showing it. Watching a newer episode brings it back, as on the website. `src/api/82_tv-progress-routes.js` (`tvRemoveAiring`).
- The Airing Next read-back (`action: "get"`) now also leaves out a show whose removal still stands, so an older copy of the list cannot bring it back.
- `tests/nuvio-tv-airing-remove.test.mjs`: the list and the marks, the other show kept, a bad id, removing twice, and no fall-back to a stale list.

## 2026-12-01 — My Lists TV: Live TV playlists and guides kept on the account (build `8a2224d066`, prepared)
- `POST /api/nuvio-tv/setup` now also carries `live: { playlists: [{ name, url }], epgs: [url] }` (up to 20 of each, http or https links only), stored encrypted with the stream addons in the same per-account record, because IPTV links hold a private key. `action: "get"` returns `live` next to `addons`.
- A set may send either part or both: a part left out keeps what is stored, so an older launcher that sends only `addons` cannot empty the playlists.
- `tests/nuvio-tv-setup-live.test.mjs`: stored and read back by a second device of the account, encrypted at rest, the other part kept, bad links dropped, the cap, and an empty set refused. Whole suite: the same two failures as before the change (`size-budget` on `07_source-fetchers-tmdb-simkl.js`, `strip-js-comments`), none new.

## 2026-12-02 — Catalogs that stay removed, lists that lose a title for good, live folder previews (build `61cc6cf857`, prepared)
- A catalog row removed on the Catalogs page no longer comes back when a sync pull lands before the save. The pull is a three-way merge of the rows the server last held, the rows on screen and the rows it sends now (`src/client/22_client-sync-row-merge.js`); another device's additions still arrive, and a save follows so the server catches up. `tests/config-sync-removal.client.test.mjs`.
- Taking a title out of a mixed (movies and shows) list from the Add to list picker now sticks: the save used to add back every title the edit did not mention, which is exactly the title just removed (`src/client/19_client-mixed-list-items.js`). `tests/picker-remove-mixed-list.client.test.mjs`.
- A folder's "Show list" preview reads the list as it is now for lists put in the folder before lists were named, as the sync to Nuvio already did (`collectionListPreviewUrl`). Test in `tests/collection-live-lists.client.test.mjs`.
- A mouse drag on a list without a handle starts as soon as the pointer moves; it used to be cancelled unless the pointer stayed still for 120 ms first. Not covered by a test: the harness has no pointer events.
- Whole suite: the same 3 failures as before the change (two Windows-path failures in tests, and `07_source-fetchers-tmdb-simkl.js` over its size budget by 2 lines).

## 2026-12-02 — The picker redraws the list behind it; mixed lists add only the rows that have titles (build `4f3463d511`, prepared)
- Taking a title out of a list from the Add / Remove from Lists picker now takes its tile out of that list's open page and out of the page's cached copy, as the tile's own red x does. Only a poster inside that list's own page is touched; a search result, a Discover row or another list's poster is left alone (`src/client/19_client-picker-view-sync.js`, `tests/picker-removes-tile.client.test.mjs`).
- A custom mixed list added to the catalog gets a movies row only if it has movies, and a shows row only if it has shows; a list with neither yet still gets both. When a mixed list already in the catalog gets its first title of the kind it had no row for, that row is added then (`mixedRowWanted`, `addMissingMixedRows` in `src/client/19_client-mixed-list-items.js`, `tests/mixed-list-rows.client.test.mjs`). Mixed lists from MDBList and Trakt still add both rows: the page does not know what they hold.

## 2026-12-02 — Removing a title from the details page's picker updates the list behind it (build `de4cc0a717`, prepared)
- The picker opened from a title's details page has no poster to remember, so the list page behind it was never told. It now finds the title's tile in the open list page (`pickerListCardFor`, `src/client/19_client-picker-view-sync.js`) and removes it and its cached copy.
- A list opened by slug now prefers the account's own copy over a catalog row's saved snapshot, which could be older (`findCustomListBySlugOrName`). Tests in `tests/picker-removes-tile.client.test.mjs`.

## 2026-12-02 — A title removed from a custom list stays out after a hard refresh (build `859ebff534`, prepared)
- Opening a custom list puts a snapshot of its items in the page address and history entry, and a hard refresh reopens the list from that snapshot before the account's lists have loaded. Taking a title out (from the picker or the tile's red x) now takes it out of the snapshot too (`forgetItemInListPageUrl`, `src/client/19_client-picker-view-sync.js`). Tests in `tests/picker-removes-tile.client.test.mjs`.

## 2026-12-04 — My Lists TV and phone: network shares and "record on the TV" kept on the account (build `b9c98b2ed7`, prepared)
- New routes `POST /api/nuvio-tv/shares` (the account's network shares, password included) and `POST /api/nuvio-tv/rec-jobs` (a recording a phone away from home leaves for the TV that can reach the share: add, list, claim, report, cancel), in `src/api/87_tv-recording-routes.js`. Both open only with a pairing secret of the account and store encrypted at rest with `TOKEN_ENCRYPTION_KEY` (a job holds the stream link, which can carry an IPTV key); neither stores anything when no key is configured. Tests in `tests/nuvio-tv-shares-and-rec-jobs.test.mjs`.
