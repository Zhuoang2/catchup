# UI inventory: the CatchUp web app as it exists today (#11)

Appendix to `research.md`. Scope: a factual description of the CatchUp web app's interface at `main` `ed172a4` ("Merge pull request #109 from Zhuoang2/release-1.0.0"), read from a worktree of that commit. All paths are relative to the repository root. Nothing was run in a browser; behavior is described from the source, tests, specs, and process records. The browser extension popup (`extension/`) is out of scope except where a web-app spec mentions it.

---

## 1. Routes and the app shell

### Routes
- `BrowserRouter` wraps `AppShell`, which wraps one `Routes` block with six routes (`frontend/src/App.tsx:10-24`):

  | Path | Component | File |
  |---|---|---|
  | `/` | `Home` (named "Latest" in the nav) | `frontend/src/pages/Home.tsx` |
  | `/sources` | `Sources` | `frontend/src/pages/Sources.tsx` |
  | `/settings` | `Settings` | `frontend/src/pages/Settings.tsx` |
  | `/digests` | `History` | `frontend/src/pages/History.tsx` |
  | `/bookmarks` | `Bookmarks` | `frontend/src/pages/Bookmarks.tsx` |
  | `/digests/:id` | `DigestView` | `frontend/src/pages/DigestView.tsx` |

- There is no catch-all route; an unknown path renders the shell with an empty `main` (`frontend/src/App.tsx:14-21`).
- Entry: `frontend/src/main.tsx:1-13` imports the four stylesheets in the order tokens, base, layout, components (`main.tsx:3-6`), registers `/sw.js` only when `import.meta.env.PROD` and `'serviceWorker' in navigator` (`main.tsx:8-11`), and renders `<App />` into `#root` (`main.tsx:13`). No `StrictMode`.

### AppShell (`frontend/src/components/AppShell.tsx`, 36 lines)
- Navigation array, in order (`AppShell.tsx:7-12`):
  1. `/` — label "Latest", icon `generate`
  2. `/sources` — "Sources", icon `sources`
  3. `/digests` — "History", icon `history`
  4. `/settings` — "Settings", icon `settings`
- Bookmarks is not in the nav; it is reached from a link on History (`History.tsx:39`).
- `screen` is derived from the path (`AppShell.tsx:17-19`): `/digests/<id>` → `digest`; `/digests` → `history`; `/sources` → `sources`; `/settings` → `settings`; `/bookmarks` → `bookmarks`; anything else → `latest`. It is written to `data-screen` on the root `div.app` (`AppShell.tsx:21`).
- `aria-current="page"` is set on a nav link when `pathname === to`, and also on History when `screen` is `digest` or `bookmarks` (`AppShell.tsx:29`). Result: Latest is current on `/`; History is current on `/digests`, `/digests/:id`, and `/bookmarks`; no item is current on an unknown path.
- Markup order (`AppShell.tsx:21-35`):
  - `a.skip-link` "Skip to content", `href="#main"`, with an `onClick` from `useJump('main')` (`AppShell.tsx:16,22`).
  - `header.app-header.page-frame` containing:
    - `Link.brand` "CatchUp" to `/` (`AppShell.tsx:24`);
    - `p.masthead-line` with a `<time>` showing today's local date via `longDate(localDateISO(today))` (`AppShell.tsx:20,25`). The test expects the text "Tuesday, 6 October 2026" for 2026-10-06 (`frontend/src/App.test.tsx:42-48`);
    - `nav.app-nav` `aria-label="Main"`, each link an `Icon` plus a `<span>` label (`AppShell.tsx:26-32`). The icons are hidden by CSS (`.nav-link .icon { display: none; }`, `frontend/src/styles/layout.css:9`), so only the text labels show.
  - `main.app-main.page-frame#main` with `tabIndex={-1}` (`AppShell.tsx:34`).
- Masthead styling (`frontend/src/styles/layout.css:2-11`):
  - header: centered column, wordmark 3.4rem in `--font-heading` (`layout.css:2,4`);
  - a 3 px double rule under the header (`layout.css:3`);
  - the date line has a 1 px top rule and italic 0.9rem text (`layout.css:5`);
  - nav: 0.95rem, all-small-caps, letter-spacing 0.1em (`layout.css:6`); the nav and date line use `--font-body` (`layout.css:7`);
  - links use `--muted`; hover `--hover` background; the current link uses `--accent` and weight 600 (`layout.css:8-11`).
- Compact digest header: only when `data-screen="digest"` (`/digests/:id`) the header becomes one wrapped row with space-between, wordmark 1.9rem, and the date line hidden (`layout.css:51-54`). The Latest screen keeps the full masthead even when it shows a digest (test: `frontend/src/App.test.tsx:63-69`).
- Below 900 px container width, every screen gets the compact treatment: header padding 0.6rem, wordmark 1.7rem, date line hidden, nav on one row (`nowrap`) at 0.82rem (`layout.css:55-61`). Below 640 px the nav link padding shrinks again (`layout.css:72`).

### Skip link
- Hidden off-screen at `left: -9999px`; on focus it appears at 1rem/1rem with `--surface` background (`frontend/src/styles/base.css:11-12`).
- Activation runs `useJump('main')`, which moves focus to `main` (see §3, `useJump`). Test: `frontend/src/App.test.tsx:70-78`.

### Document titles (`useDocumentTitle`)
- The hook sets `document.title = \`${title} · CatchUp\`` in an effect (`frontend/src/components/useDocumentTitle.ts:3-7`).

  | Screen | Title | Where |
  |---|---|---|
  | Latest, no digest or loading | "Latest · CatchUp" | `Home.tsx:149` |
  | Latest showing digest N | "Latest · No. N · CatchUp" | `Home.tsx:149` |
  | Sources | "Sources · CatchUp" | `Sources.tsx:120` |
  | History | "History · CatchUp" | `History.tsx:16` |
  | Bookmarks | "Bookmarks · CatchUp" | `Bookmarks.tsx:16` |
  | Settings | "Settings · CatchUp" | `Settings.tsx:52` |
  | Saved digest N | "No. N · {shortDate} · CatchUp", for example "No. 3 · 3 Oct 2026 · CatchUp" | `DigestView.tsx:15-16` |
  | Saved digest loading or error | "Digest · CatchUp" | `DigestView.tsx:15-16` |

- Static fallback `<title>CatchUp</title>` (`frontend/index.html:12`); the offline page is "CatchUp isn't running" (`frontend/public/offline.html:6`).
- Test of five screen titles: `frontend/src/App.test.tsx:12-25`.

---

## 2. Screens

### 2.1 Latest (`frontend/src/pages/Home.tsx`, 347 lines)

#### Data loading
- On mount, five requests run in parallel with `Promise.allSettled` (`Home.tsx:162-184`):
  1. `/settings/model`
  2. `/sources`
  3. `/digests/latest`
  4. `/digest-runs/active`
  5. `/settings/preferences`
- `modelReady` is `key_set`, or `true` when the settings request fails (`Home.tsx:172`).
- `showImages` defaults to `true` and `topItems` to `0` when preferences fail (`Home.tsx:176-177`).
- A failed `/digests/latest` sets `latestLoadError` (`Home.tsx:178`). A failure of settings, sources, or the active run sets `pageDetailsError` (`Home.tsx:179-180`).
- An active run is polled every 1000 ms at `/digest-runs/{id}` (`Home.tsx:186-200`). A poll failure sets the error "Could not check digest progress"; the next successful poll clears it (`Home.tsx:193-197`).
- When a run reaches `succeeded` with a `digest_id` newer than the shown digest, the page fetches `/digests/{id}` and replaces the shown digest in place (`Home.tsx:202-216`).

#### Derived states
- `firstRun = modelReady === false` (`Home.tsx:239`).
- `running`: the run status is `queued`, `collecting`, `summarizing`, or `grouping` (`Home.tsx:32,240`).
- `noSources`: the model is ready, `/sources` returned an empty list, and there is no run (`Home.tsx:241`).
- `checkedSources`: sources whose kind is not `capture` ("Saved from browser"); used for every visible source count (`Home.tsx:242`).
- `state` is `first-run`, else the run status, else `idle` (`Home.tsx:243`).
- `configurationError`: a failed run whose `error_kind` is one of `auth_failed`, `insufficient_balance`, `model_not_configured`, `connection_failed`, `reasoning_rejected` (`Home.tsx:33,244`).

#### Top-level render branches (`Home.tsx:254-346`)
1. **Loading:** `section.page.page-generate` with a `PageHead` titled "Loading…" (`Home.tsx:255`).
2. **A digest exists** (any saved digest): `DigestArticle` (§2.5) with `className="page-home"` and the run bar passed as `before` (`Home.tsx:256-286`). No rail.
3. **No digest yet:** the "Generate screen", `section.page.page-generate` (`Home.tsx:287-344`).
- The persistent run `StatusRegion` is rendered after either branch (`Home.tsx:345`).

#### Branch 3: Generate screen (no saved digest)
- `PageHead` title "Generate digest", class `hero` (`Home.tsx:288-292`). Lede by state:
  - first run: "Check the sources you follow and summarize what is new since your last digest." (`Home.tsx:289`);
  - sources not loaded: "Check your sources and summarize everything new since your last digest." (`Home.tsx:290`);
  - otherwise: "Check your N sources and summarize everything new since your last digest." (`Home.tsx:291`).
- `div.hero-actions` (`Home.tsx:293-308`):
  - **First run:** primary large link "Set up your model" to `/settings` (receives focus moves, `ref={setupRef}`); a native-`disabled` "Generate digest" button with `aria-describedby="generate-why"`; and the visible reason "Available once a model is set up and a source is added." (`Home.tsx:294-297`).
  - **No sources:** primary large link "Add sources" to `/sources`; disabled "Generate digest"; reason "Available once a source is added." (`Home.tsx:298-301`).
  - **Otherwise:** one large `Button` (`Home.tsx:302-306`):
    - label "Generating…" while running, "Try again" after a failure, else "Generate digest";
    - variant `primary` when running, idle, or failed without a configuration error; otherwise `secondary`;
    - `aria-disabled` while running or while the model state is unknown; `generate()` returns early while running (`Home.tsx:219`).
- Alerts, in order (`Home.tsx:310-320`):
  - "Could not load the latest digest" (error) with a "View History" link (`Home.tsx:310-311`);
  - "Could not load some page details" (error) (`Home.tsx:312-313`);
  - start or poll errors (error). The titles are "Could not start digest", "Could not resume digest run" and "Could not check digest progress" (`Home.tsx:196,227-235,314`);
  - "Could not load the new digest" (error) with a "View digest" link to `/digests/{id}` (`Home.tsx:315-317`);
  - first run only: info alert "Set up your model first." with the body "CatchUp summarizes with your own AI model. Add a provider and key in Settings, then add a few sources." and a ghost "Add sources" link (`Home.tsx:318-320`).
- Run content, non-compact (`Home.tsx:321-322`), see "Run states" below.
- Rail (`Home.tsx:323-343`):
  - **First run:** box "Getting started" with an ordered list (`.rail-steps`, decimal): "Set up your model" (link), "Add a few sources" (link), "Generate your first digest" (text) (`Home.tsx:324-327`).
  - **Otherwise, once sources load:** box "Your sources":
    - a large number (`.rail-big`): the count of non-capture sources;
    - a meta line "N podcasts · N YouTube · N websites · N X accounts", plus " · N Bilibili uploaders" only when there is at least one;
    - a "Manage sources" link (`Home.tsx:329-338`).
  - **Always:** box "How it works": "Each digest covers everything new since the previous one. Podcasts and videos are summarized only from transcripts or captions." (`Home.tsx:340-342`).

#### Branch 2: Latest with a digest — the run bar (`Home.tsx:257-285`)
- `section.run-bar` `aria-label="Digest run"`, rendered inside the digest article before its headline (`DigestArticle.tsx:224`).
- `div.run-bar-actions`:
  - **First run:** primary large "Set up your model" link; disabled "Generate digest" with `aria-describedby="home-model-why"`; reason "Available once a model is set up and a source is added." (`Home.tsx:259-262`).
  - **No sources:** primary large "Add sources" link; disabled "Generate digest"; reason "Available once a source is added." (`Home.tsx:263-266`).
  - **Otherwise:**
    - when there is a configuration error, a primary (normal-size) "Check settings" link to `/settings` comes first (`Home.tsx:268`);
    - then the large Generate button, with the same label, variant, and `aria-disabled` rules as on the Generate screen (`Home.tsx:269-272`). After a successful run or a no-new-content run it is `secondary`.
  - When sources have loaded: `p.hero-meta` "N sources · Manage sources" (link). N excludes the capture source (`Home.tsx:274-275`).
- Below the actions:
  - alerts "Could not load some page details", the start or poll error, and "Could not load the new digest" with a "View digest" link (`Home.tsx:277-283`);
  - compact run content (`Home.tsx:284`).
- The "Could not load the latest digest" alert exists only on the Generate screen (`Home.tsx:310`).

#### Run states (`RunStateContent`, `Home.tsx:65-129`)
- **Active** (`queued`, `collecting`, `summarizing`, `grouping`) (`Home.tsx:68-84`):
  - `Stepper` with three steps: "Checking sources", "Summarizing", "Grouping topics". `queued` maps to the first step (`Home.tsx:75-76`; `frontend/src/components/ui.tsx:89-100`).
  - `Progress` bar and label, by phase (`Home.tsx:69-80`):
    - while collecting with `context_total > 0`: "Linked pages read: X of Y";
    - while queued or collecting: "Sources checked: X of Y", where X is `source_checks.length` and Y is `sources_total`;
    - otherwise: "Items summarized: X of Y".
  - Source checks list with the label "Sources": an `h2` on the Generate screen, a `p` in the run bar (`Home.tsx:37,81`).
  - Non-compact: wrapped in `section.card.run-card` `aria-label="Digest run"`. Compact: no wrapper (`Home.tsx:83`).
  - Active runs still render on first run (`Home.tsx:68-86`; test `Home.test.tsx:1394`).
- **First run, ended run:** nothing is rendered (`Home.tsx:86`).
- **Succeeded / No new content** (`Home.tsx:89-107`):
  - Titles: "Your digest is ready" / "No new content".
  - Success details (`Home.tsx:25-31,92-94`):
    - the saved item count, split when Creator updates are part of it, for example "16 items (14 summarized, 2 in Creator updates)", or "N items in Creator updates";
    - then " · N sources" when `sources_total > 0`;
    - then " · Tokens: X in / Y out" or "Tokens: not reported" (`frontend/src/components/format.ts:39-42`).
  - No-new-content details: "Nothing new since your last digest · Tokens: …" (`Home.tsx:95`).
  - Compact layout: one line, "{title} · {details}" (`Home.tsx:97`).
  - Non-compact layout (`Home.tsx:98-106`):
    - a `result-head` with a circular icon (`check` or `info`), an `h2.result-title`, and `p.result-meta`;
    - "Loading the new digest…" while the new digest loads;
    - wrapped in `section.card.result-card.result-ok|result-none`.
  - Then the held notes and the "Needs attention" list (`Home.tsx:103`).
- **Failed** (`Home.tsx:109-127`):
  - error `Alert` titled "Digest generation failed", with the run's `error_message` or "Digest generation failed. Try again." It uses `announce={false}`, so it has no `role="alert"` (`Home.tsx:120-124`; `ui.tsx:73`);
  - only on the Generate screen with a configuration error, the alert carries a primary "Check settings" link (`Home.tsx:121-122`);
  - details (`Home.tsx:110-113`): when `items_total > 0`, "X of Y items were summarized before the error. No digest was saved; all Y items stay pending and those summaries are reused next time."; otherwise "No digest was saved."; then " · Tokens: …" (`Home.tsx:115`);
  - "N X posts read" when the run billed X reads (`Home.tsx:116`);
  - the "Needs attention" list (`Home.tsx:117`).
- **Interrupted runs:** no state of their own. On startup the backend marks unfinished runs `failed` with `error_kind = "interrupted"` and the message "The run was interrupted. Generate again to retry pending items." (`backend/src/catchup/digest/runner.py:188-195`). The UI shows them as a failed run: "Digest generation failed", the message, and a primary "Try again" (`interrupted` is not in `configErrors`). Test with zero items: `frontend/src/pages/Home.test.tsx:1164-1170`.
- **Held-back items** (`HeldNotes`, `Home.tsx:54-63`): a `ul.held-notes` of shaded rows, each shown only when non-zero:
  - "N items waiting for transcripts or captions";
  - "N videos deferred to the next run";
  - "N X posts read";
  - "N X account(s) has/have posts waiting for the next run".
- **Per-source outcomes** (`SourceChecks`, `Home.tsx:35-52`):
  - one row per check: the source title, then a status `Chip`;
  - chip labels and tones: "New items" (ok), "No new items" (neutral), "Failed" (error), "Waits for the next run" (neutral), "Rate limited · try later" (warn, replaces the label when `rate_limited`); any other status is shown raw;
  - a warn "Possible gap" chip with the `title` "Older items may have dropped off the feed between checks.";
  - the error text under the row, unless rate limited.
  - During a run every check is listed. After a run only failed or possible-gap checks are listed, under "Needs attention" (`Home.tsx:88`).
- **Status region text** (`Home.tsx:246-252`):
  - "Checking sources, X of Y" (queued or collecting);
  - "Summarizing, X of Y" (summarizing or grouping);
  - "Digest ready: {saved items}";
  - "No new content";
  - "Digest generation failed: {message}".
  - This text is in `p.sr-only[role=status]#run-status` (`ui.tsx:108-110`).

#### Focus moves on Latest
- When the first digest replaces the Generate screen while its Generate has focus, focus goes to the run-bar Generate (`Home.tsx:208,151-155`).
- When a new digest replaces the shown one while focus is inside `.item-actions` or `.digest-limit`, focus goes to the run-bar Generate (`Home.tsx:209`).
- When starting a run returns `model_not_configured` while Generate has focus, focus goes to "Set up your model" (`Home.tsx:230-234`).

#### Control count (approximate)
- Generate screen:
  - 1–2 action controls;
  - 0–2 alert links;
  - rail links: 2 on first run, 1 otherwise.
- Latest with a digest:
  - run bar: 1–3 controls (setup/add/check link plus Generate) and the "Manage sources" link;
  - the digest's controls (§2.5).

### 2.2 Sources (`frontend/src/pages/Sources.tsx`, 354 lines)
- Data: `GET /sources` on mount (`Sources.tsx:168-175`). The backend orders sources by id (`backend/src/catchup/api/sources.py:331`).
- Heading: `PageHead` "Sources", lede "Blogs, podcasts, YouTube channels, and social profiles you follow." (`Sources.tsx:269`).

#### Add and preview flow
- **Add form** (`form.add-form.card`, `noValidate`) (`Sources.tsx:270-285`):
  - label "Website or feed URL";
  - `input#url` `type="url"` with the placeholder "https://example.com";
  - button "Preview": primary, or secondary while a preview is open; `aria-disabled` while previewing;
  - a field error with an alert icon (`role="alert"`, `#url-error`);
  - the hint "Paste a page address. CatchUp looks for its feed and shows a preview before saving." (`#url-hint`);
  - `aria-invalid` and `aria-describedby` link the error and the hint (`Sources.tsx:279-280`).
- **While previewing:** a second submit does nothing (`Sources.tsx:179`), and the status says "Loading the preview…" (`Sources.tsx:21,182`). Editing the address cancels the pending answer, clears the preview and errors, and removes the loading message (`Sources.tsx:273-278`). Answers for an outdated address are dropped through `previewRequest` (`Sources.tsx:180,188,191`).
- **X token form** appears in place when the preview error is `x_token_required` (`Sources.tsx:192,286-297`):
  - label "X API token" with a password input;
  - the hint "Paste your own Bearer token. How to get one." The link goes to `https://github.com/Zhuoang2/catchup#x-accounts`;
  - primary "Save and preview".
  - It saves via `PUT /settings/x`, then previews the same address again (`Sources.tsx:199-239`).
- **Page error:** `p.field-error[role=alert]` (`Sources.tsx:298`).
- **Visible status:** `<p role="status">`, not visually hidden. It holds "Loading the preview…", "Source saved." or "X token saved." (`Sources.tsx:219,229,252,299`).
- **Error messages** (`Sources.tsx:23-62`):
  - one message per API code, for example "No supported feed was found at this URL." and "Protected X accounts cannot be followed.";
  - rate limit: "Rate limited — try again later (about N seconds).";
  - HTTP-status messages for 401/403, 404/410, 5xx, and others;
  - "The site's feed is temporarily unavailable (HTTP N). Try again later.";
  - non-API errors: "Could not connect to CatchUp."
- **Preview card** (`SourcePreview`, `Sources.tsx:64-102`), `section.preview-card` `aria-label="Source preview"`:
  - heading: an `h2` with the preview title, focusable with `tabIndex=-1`, plus a `KindBadge`;
  - a `dl` with:
    - "Account @username" for X;
    - "Feed {url}" for kinds other than Bilibili;
    - "Site {url}";
  - a method line with an icon, by kind:
    - podcast: "Transcripts published by the show";
    - Bilibili: "Subtitles read through your RSSHub; videos without subtitles are listed without summaries";
    - X: "Posts read through the X API with your token";
    - YouTube with captions on: "Captions fetched from YouTube on this computer";
    - YouTube with captions off: "Caption fetching is off; videos will be listed without summaries" with a "Change in Settings" link;
    - other kinds: "Article text from the feed and linked pages";
  - Bilibili notice: "Bilibili's user agreement does not allow automated access; your RSSHub makes those requests." (`Sources.tsx:85-87`);
  - follow-the-whole-feed notice: "CatchUp will follow the whole show, not only this episode." for a podcast, else "CatchUp will follow the whole site's feed, not only this page." (`Sources.tsx:88-91`);
  - `h3` "Recent entries", then a list of entry links with "d MMM" dates (`Sources.tsx:92-98`);
  - actions: primary "Confirm source" and ghost "Cancel" (`Sources.tsx:99-100`).
- **Confirm** posts `/sources` with the preview's `feed_url`, clears the preview and the URL, focuses the address field, refreshes the list, and announces "Source saved." (`Sources.tsx:241-254`).

#### List
- Heading `h2.section-label` "Your sources" with a count, focusable with `tabIndex=-1`, shown only when there is at least one source (`Sources.tsx:302-304`).
- Loading text: "Loading sources…" (`Sources.tsx:305`).
- **Empty state** (`Sources.tsx:305-310`):
  - a `sources` icon;
  - a focusable `h2` "No sources yet";
  - "Paste the address of something you follow. CatchUp finds its feed for you.";
  - a pill list of four examples: "A blog or news site", "A podcast feed or Apple Podcasts link", "A YouTube channel", "A Bluesky or Mastodon profile".
- **Row** (`li.source-row`, `Sources.tsx:323-334`):
  - a square kind icon;
  - the title with a `KindBadge` (visible kind text);
  - under the title:
    - capture (Saved from browser): "N page(s) waiting" (`Sources.tsx:326,352-354`);
    - X and Bilibili: `site_url`;
    - other kinds: `feed_url`, shown in full with a `title` attribute (`Sources.tsx:327-328`);
  - `SourceStatus` for every kind except capture (`Sources.tsx:104-117`):
    - chip "New items" (ok), "No new items" (neutral), "Failed" (error), "Waits for the next run" (neutral), "Rate limited · try later" (warn), or "Never checked" (neutral) when unchecked;
    - an optional warn "Possible gap" chip with an explanatory `title`;
    - the last check time (`shortDateTime`);
  - a "Delete" button. Its classes are `btn btn-ghost btn-sm btn-danger` and its accessible name is `aria-label="Delete {title}"` (`Sources.tsx:330-333`). Every row has one, including capture.
- **Kinds and names** (`frontend/src/components/ui.tsx:43-47`): feed "Website feed", podcast "Podcast", youtube "YouTube channel", capture "Saved from browser", x "X account", bilibili "Bilibili uploader".
- **Delete confirmation (inline)** (`Sources.tsx:312-322`):
  - the row becomes `li.source-row.source-confirm` with an `--error-soft` background and `role="group"` `aria-label="Confirm deletion"`;
  - text "**Delete {title}?** Saved digests will remain available.";
  - a danger-solid small "Delete" and a ghost small "Cancel".
  - Focus goes to Cancel when the confirmation opens (`Sources.tsx:152`).
  - Cancel returns focus to that row's Delete (`Sources.tsx:153-156,318-320`).
  - After a deletion, focus goes to the "Your sources" heading, or to the empty-state heading (`Sources.tsx:159-164,263`).
  - A refresh failure after a deletion reads "Could not refresh sources. …" (`Sources.tsx:264-265`).
- **Rail** (`Sources.tsx:336-348`):
  - box "What you can add", a list of five:
    - "Blogs and news sites with a feed";
    - "Podcasts — summarized from published transcripts";
    - "YouTube channels — captions are opt-in in Settings";
    - "Bilibili uploaders — through an RSSHub you run";
    - "Bluesky and Mastodon profiles";
  - its meta line: "Apple Podcasts links work too; CatchUp finds the show's feed.";
  - box "Checks", only when sources exist: "Sources are checked when you generate a digest. "Possible gap" means older items may have dropped off the feed between checks."
  - X accounts appear in neither the rail list nor the empty-state examples.
- **Control count at rest:** URL input, Preview, and one Delete per source. With a preview open, add Confirm and Cancel, the feed and site links, and the entry links.

### 2.3 History (`frontend/src/pages/History.tsx`, 78 lines)
- `GET /digests` once (`History.tsx:21-35`).
- `PageHead` "History", lede "Every digest you have generated, newest first.", and a `p.history-links` containing the link "Bookmarks" (`History.tsx:38-40`). `.history-links` has no CSS rule (§4).
- Loading text "Loading digests…"; error text in `p[role=alert]` (`History.tsx:41-42`).
- Empty state (`History.tsx:43-47`):
  - a `history` icon;
  - `h2` "No saved digests yet";
  - "Generate your first digest and it will appear here.";
  - a primary link "Generate a digest" to `/`.
- List `ol.history-list`; each row is one `Link.history-link` to `/digests/{id}` (`History.tsx:48-67`) containing:
  - a dark date block, `aria-hidden`, with the day number and the short month (built from `new Date(created_at)`);
  - the title "No. N · " (accent color) followed by `<time>` "{long date} · {HH:MM}";
  - the topic titles joined with " · ", carrying the digest's `lang` (single line, ellipsis); "Creator updates only" or "No topics" when there are none;
  - counts "N items · N sources".
- Rail, shown after loading and when there is no error (`History.tsx:68-76`):
  - box "Archive", only when digests exist: a big count and "digests · N items in total";
  - box "Kept as saved": "A saved digest never changes, even if a source is deleted later."
- Controls: the Bookmarks link and one link per digest, or the empty-state link.

### 2.4 Bookmarks (`frontend/src/pages/Bookmarks.tsx`, 64 lines)
- `GET /bookmarks` and `/settings/preferences` (images only; `top_items` is not read) (`Bookmarks.tsx:22-35`).
- `PageHead` "Bookmarks", lede "Items you bookmarked, newest first. They stay when their source is deleted.", and the back link "← All digests" to `/digests` (`Bookmarks.tsx:40-42`).
- A visually hidden `role="status"` for the item-action results (`Bookmarks.tsx:43`).
- Loading text "Loading bookmarks…"; error in `p[role=alert]` (`Bookmarks.tsx:44-45`).
- Empty state, without an icon (`Bookmarks.tsx:46-50`): `h2` "No bookmarks yet", "Bookmark an item in a digest to keep it here.", and a primary link "Open the latest digest" to `/`.
- List `ol.bookmark-list`; each entry is an `article.item` containing (`Bookmarks.tsx:51-62`):
  - `ItemContent` with an `h2` title (`headingLevel={2}`) and the digest's language;
  - the link "From No. N · {shortDate}" to the digest;
  - `ItemActions`, whose `onChange` updates the entry in place. An unbookmarked entry stays listed (`Bookmarks.tsx:36-38`).
- No rail; never limited by "Items to show".

### 2.5 Digest view (`frontend/src/pages/DigestView.tsx`, 41 lines, and `frontend/src/components/DigestArticle.tsx`, 284 lines)

#### DigestView
- Fetches `/digests/{id}` and `/settings/preferences`. When preferences fail, it falls back to `{ show_images: true, top_items: 0 }` (`DigestView.tsx:17-33`).
- Loading: `PageHead` "Loading digest…" (`DigestView.tsx:38`).
- Error (`DigestView.tsx:34-37`): `PageHead` "Could not load digest", the message in `p[role=alert]`, and the back link "← All digests".
- Success: `DigestArticle` with `headEnd` = the back link "← All digests" (`DigestView.tsx:39-40`).

#### DigestArticle (shared by Latest and DigestView)
- Root: `section.page.page-digest` (plus `page-home` on Latest). It contains, in order (`DigestArticle.tsx:223-283`):
  - `before` (the Latest run bar);
  - a visually hidden `role="status"` for item and limit announcements (`DigestArticle.tsx:225`);
  - `PageHead.digest-head`:
    - eyebrow "Digest · No. N";
    - `h1` "{long date}" plus a muted span " · HH:MM" (`DigestArticle.tsx:226-227`);
    - meta line "N items · N sources · {model_id} · Tokens: X in / Y out" (`DigestArticle.tsx:228-229`);
    - for a digest with only Creator updates: "Nothing could be summarized this time. Here is what your sources published." (`DigestArticle.tsx:230-232`);
    - the limit line and its button (below);
    - `headEnd`.
- **Table of contents** (`DigestArticle.tsx:243-251`):
  - shown only when the number of sections (topics plus Creator updates) is greater than 1;
  - `nav.toc` `aria-label="In this digest"` with the visible label "In this digest" and an `ol` of in-page links (`IndexLink`, which uses `useJump`);
  - each entry has a `span.toc-count`, hidden by `.toc-count { display: none; }` (`frontend/src/styles/components.css:112`);
  - a "Creator updates" entry when that section exists.
- **Topics** (`DigestArticle.tsx:253-261`): each topic is a `SectionRow` with:
  - id `t{index}`, `tabIndex=-1`, `aria-labelledby`;
  - an `h2.topic-title` and `p.topic-overview`, both with `lang` (`frontend/src/components/ui.tsx:12-23`);
  - `div.items` holding one `article.item` per item.
- **Item** (`ItemContent`, `DigestArticle.tsx:178-202`):
  - meta line (italic, muted): a `KindIcon` (icon plus a visually hidden "{kind name}: "), the source name, "·", and `<time>` `shortDateTime` (for example "20 Nov 2026, 10:00") (`DigestArticle.tsx:160-162,183-184`);
  - `h3` (`h2` on Bookmarks) title link with `target="_blank"` `rel="noopener noreferrer"`, an external icon, and visually hidden " (opens the original)" (`DigestArticle.tsx:185-188`);
  - "Summary unavailable", or `div.item-body` containing (`DigestArticle.tsx:189-200`):
    - `SummaryText`: paragraphs, with "- " lines rendered as `ul.points` with square accent bullets, carrying `lang` (`ui.tsx:112-127`; `components.css:141-143`);
    - images, when on (below);
    - "Also read: " with links (new tab) separated by " · ".
- **Images** (`ItemImages`, `DigestArticle.tsx:164-176`):
  - images with an empty or missing `alt` are dropped;
  - each image is a `figure` with `img alt=""`, `loading="lazy"`, `decoding="async"`, `referrerPolicy="no-referrer"`, and a `figcaption` holding the image text, with `lang`;
  - an image that fails to load is removed together with its caption (`onError`);
  - CSS: a flex-wrap row, at most 320 px tall, at most 100% wide, `object-fit: contain`, with a 1 px border (`components.css:136-139`).
- **Item actions** (`ItemActions`, `DigestArticle.tsx:37-153`):
  - Ghost small toggle "Bookmark", with `aria-pressed`, a check icon when pressed, and a visually hidden " {title}" (`DigestArticle.tsx:114-117`).
  - Ghost small toggle "Like", built the same way (`DigestArticle.tsx:118-121`).
  - "Feedback", only for items with a summary: `aria-expanded`, `aria-controls`, and visually hidden " on {title}". When feedback is saved, "Rated good" or "Rated poor" follows it (`DigestArticle.tsx:122-126`).
  - While a toggle is being saved it is `aria-disabled` and ignores clicks (`DigestArticle.tsx:95,115,119`).
  - Results are announced through the digest status region: "Bookmarked.", "Bookmark removed.", "Liked.", "Like removed.", "Feedback saved.", "Feedback removed." (`DigestArticle.tsx:87,104-106`).
  - Errors appear as `p.item-error[role=alert]` (`DigestArticle.tsx:127`).
  - Pressed style: a `--border-strong` border, and `--fg` text when not busy (`components.css:119-120`).
- **Feedback panel** (`DigestArticle.tsx:128-151`), `div.feedback-panel` `role="group"` `aria-label="Feedback on {title}"`:
  - a fieldset with the legend "How was this summary?" and radios "Good" and "Poor";
  - the label "Note (optional)", a textarea with `maxLength=500`, and the hint "Only kept in CatchUp. Up to 500 characters.";
  - the error "Choose Good or Poor." (`role="alert"`, linked to the radios, which are marked `aria-invalid`) (`DigestArticle.tsx:143`);
  - buttons: primary small "Save feedback", ghost "Remove feedback" (only when feedback is saved), and ghost "Cancel".
  - When the panel closes, focus returns to Feedback (`DigestArticle.tsx:51-60`).
- **Creator updates** (`DigestArticle.tsx:262-280`), `section.creator#creator` with `tabIndex=-1`:
  - `h2` "Creator updates" and the lede "New from sources you follow, listed without a summary because no transcript or captions were available.";
  - one `section.creator-group` (`aria-label` = the source name) per source, with an `h3` showing the kind icon and name;
  - a list of items, each with a title link (new tab, external icon), the time, and `ReasonLabel`;
  - reasons (`ui.tsx:57-68`):
    - "Caption fetching is off";
    - "This video has no captions";
    - "Blocked by YouTube";
    - "Captions could not be fetched";
    - "No transcript within N days";
    - "No subtitles from RSSHub";
    - any other reason is shown raw;
  - Creator update items have no controls.
- **"Items to show" limit** (`DigestArticle.tsx:207-239`; `frontend/src/components/topItems.ts:3-12`):
  - `shownItemIds` returns `null` (show all) when the limit is ≤ 0, when there are no more topic items than the limit, or when no item has a numeric `importance`;
  - ranking: `importance` when it is a number, else 0 when the summary is unavailable, else 3; sorted by rank descending, then by reading position;
  - topics with no shown item are dropped from the body and from the table of contents;
  - Creator updates are not counted and always show;
  - when limited, `div.digest-limit` shows the text "Showing the N most important of the M items in topics." and a ghost small button "Show all M". After activation the text reads "Showing all M items in topics." and the button "Show the N most important";
  - the button is `aria-describedby="digest-limit-note"`, and each toggle announces the new line through the status region;
  - the state is keyed by digest id, so a newly opened or newly arrived digest starts limited (`DigestArticle.tsx:208-211`);
  - the headline count keeps the full `item_count` (`DigestArticle.tsx:228`).
- **Control count:** per topic item, the title link plus 2–3 action buttons plus any "Also read" links; per Creator item, one link; one TOC link per section; and the limit button when limited.

### 2.6 Settings (`frontend/src/pages/Settings.tsx`, 597 lines)

#### Loading and page head
- Loads `/settings/model` and `/settings/preferences` together (`Settings.tsx:113-147`). The browser list (`/settings/extension-tokens`, `Settings.tsx:149-155`) and the X token state (`/settings/x`, `Settings.tsx:157-163`) load separately.
- `PageHead` "Settings", with a lede that depends on whether a key is saved (`Settings.tsx:411-413`):
  - saved: "Your model, digest language, YouTube options, browser extension, and X accounts.";
  - not saved: "Three quick steps, plus optional X accounts and a browser extension. Your key stays on this computer, encrypted."
- Load error: an error `Alert` "Could not load settings" at the top (`Settings.tsx:414`). While loading: "Loading settings…" (`Settings.tsx:415`).
- Sections use `SettingsSection` (`Settings.tsx:42-49`):
  - an `h2.settings-title` with an `aria-hidden` step number box and a visually hidden "Step N: ";
  - a 3 px top rule;
  - title in columns 1–3 and content in columns 4–9 (`layout.css:21,40-41`).
- There is no rail on Settings.

#### Sections, in order
1. **Model provider** (inside `form.settings-form`; `Settings.tsx:416-469`)
   - `p.note` with an info icon: "Content will be sent to your configured model provider." It sits in the margin, columns 10–12 (`layout.css:42`).
   - **Provider** select: "OpenAI-compatible" or "Anthropic". Choosing an unsaved provider resets the base URL to `https://api.deepseek.com` or `https://api.anthropic.com`, the model list, Reasoning, and the key (`Settings.tsx:22-25,351-362,418-423`).
   - **Base URL** text input, `required` (`Settings.tsx:424-427`).
   - **API key** password input (`Settings.tsx:428-440`):
     - when a key is saved, the line "✓ Saved key ending in `xxxx`" appears above the input;
     - placeholder "Paste a new key to replace it" or "Paste your API key";
     - hints:
       - after switching provider: "Enter an API key for this provider.";
       - key saved: "Leave empty to keep the saved key. Testing a new key saves it.";
       - no key: "Stored encrypted on this computer. It is never shown again."
   - Row with the "Test connection" button and an inline `role="status"` success message (`Settings.tsx:441-445`).
   - Field errors for Base URL or API key (`role="alert"`), and a group error `#model-error` (`role="alert"`) (`Settings.tsx:446-449`).
   - **Model** select (`Settings.tsx:450-459`):
     - `disabled` until models are listed;
     - placeholder option "Test the connection to list models".
   - **Reasoning** select (`Settings.tsx:460-468`):
     - options "Provider default", "Low", and also "Off" for OpenAI-compatible only;
     - hint "Less reasoning makes digests faster and cheaper. Summaries and topics may be less careful."
   - **Test flow** (`Settings.tsx:298-330`): a successful test saves the configuration automatically. Messages:
     - "Connection succeeded. Saved key ending in xxxx with model M." or "Connection succeeded. Saved model M.";
     - plus " Choose another model to change it." when the first listed model replaced the selection;
     - "Connection succeeded, but the provider listed no models. Nothing was saved.";
     - "Connection succeeded, but nothing was saved. …".
   - **Auto-saves** while the provider, base URL, and key match the saved ones: a model choice ("Saved model X.") and a reasoning choice ("Saved reasoning: {label}."). Saves are queued in order (`Settings.tsx:274-296,332-349`).
   - **Error copy** (`Settings.tsx:27-40`):
     - `auth_failed`: "The provider rejected the API key.";
     - `connection_failed`: "Could not reach the model provider. Check the base URL.";
     - `insufficient_balance`, `rate_limited`, and `provider_error` messages;
     - `secret_not_configured`: "Set CATCHUP_SECRET_KEY on the server before saving an API key."
2. **Digest** (`Settings.tsx:470-517`)
   - **Digest language** select: "English", "简体中文" (`lang="zh-Hans"`), "Same as original", "Other". Hint: "Topic titles and summaries are written in this language. Item titles stay as published." (`Settings.tsx:471-478`).
   - **Other language** text input, `maxLength=40`, `required`, shown only for "Other" (`Settings.tsx:479-485`).
   - **Linked pages** select (`Settings.tsx:486-498`):
     - options:
       - "Off — no linked pages or author replies";
       - "Shallow — up to N pages per item";
       - "Normal — up to N pages per item";
       - "Deep — up to N pages per item";
     - the numbers come from `link_depth_pages`;
     - note: "Each page read adds time to a run, and up to 3,000 characters to that item's summary request (6,000 at Deep, and up to 4,000 for author replies), which uses more tokens. A run makes at most N page requests (M at Deep), robots.txt files included."
   - **Items to show** select: "All items" (0), and "The 5 / 10 / 20 / 30 most important". Note: "Each summary also rates how important its item is, from 1 to 5. A digest with more items in its topics than this shows only the most important ones, with a button that shows the rest. Creator updates are always shown, and digests saved before ratings show every item." (`Settings.tsx:499-511`).
   - **Switch** "Show images from source sites", with the note "Opening a digest loads its images from the sites that published them." (`Settings.tsx:512-516`).
3. **YouTube** (`Settings.tsx:518-526`)
   - **Switch** "Fetch captions locally".
   - The risk note directly under it (`.risk`, warn background, left rule): "Fetches captions from YouTube from this computer. YouTube's Terms of Service do not allow automated access, so turn this on only if you accept that risk. When off, new videos are listed under Creator updates without a summary."
   - **Switch** "Skip Shorts".
- **Save bar** (`div.save-bar`, the last child of the form; `Settings.tsx:527-530`):
  - primary "Save";
  - an inline `role="status"` message: "Settings saved." (ok style), or a red message such as "Settings were not saved. Check the {field} field." or "The model settings were saved, but the Digest and YouTube settings were not. …" (`Settings.tsx:393-403`);
  - a non-field error as `p.field-error[role=alert]`.
  - Save sends `PUT /settings/model`, then `PUT /settings/preferences` (`Settings.tsx:364-404`).
  - Layout: sticky at the bottom, with a full-row `--bg` background (`layout.css:46-50`).
4. **Browser extension** (outside the settings form, rendered after loading; `Settings.tsx:532-560`)
   - Its own form: "Browser name" text input (default "Chrome", `maxLength=60`, `required`) and the secondary button "Connect a browser" (`Settings.tsx:533-538`).
   - After connecting (`Settings.tsx:539-547`):
     - "Connection token": a read-only input and a "Copy" button;
     - the note "Paste this into the CatchUp extension's options. It is shown only once.";
     - Copy results: "Copied." or "Copy failed. Select the token and copy it." On failure the field is focused and selected (`Settings.tsx:231-242`).
   - Status regions: one `role="status"` with `aria-label="Copy result"`, one for "{name} connected." / "{name} disconnected.", plus an error alert (`Settings.tsx:548-550`).
   - `h3` "Connected browsers" (focusable), then a plain `ul` (`Settings.tsx:551-559`). Each browser shows the bold name, "Connected {time}", "Last used: {time | Never}", and a ghost "Disconnect" button (`aria-label="Disconnect {name}"`).
5. **X accounts** (outside the form, rendered after loading; `Settings.tsx:561-595`)
   - Form (`Settings.tsx:562-580`):
     - "X API token" password input;
     - "✓ Saved token ending in `xxxx`" when a token is saved;
     - the hint "Your own X developer App's Bearer token is stored encrypted on this computer.";
     - buttons "Save X token" (secondary submit), "Test X token" (secondary), and "Remove X token" (ghost).
   - Note: "X API reads are billed to your X developer account. You can set a spending limit in the X console." The link goes to the README anchor (`Settings.tsx:581-582`).
   - "Delete all X data" (danger) opens an inline confirmation, `role="group"` `aria-label="Confirm X data deletion"` (`Settings.tsx:583-592`):
     - text "Delete all X data? This removes your X token, followed X accounts, and their items in saved digests. Pages saved from X with the extension stay.";
     - buttons danger-solid "Delete X data" and ghost "Cancel".
     - The result reads "Deleted N X digest items, N digests, and N X accounts." (`Settings.tsx:209-211`).
   - X messages: "X token saved.", "X token works.", "X token removed." in an inline `role="status"` (`Settings.tsx:175,186,196,594`).
- **Focus moves** (`Settings.tsx:103-111`):
  - "Delete all X data" → Cancel;
  - Cancel → "Delete all X data";
  - after the deletion → the X accounts heading;
  - after a Disconnect → the "Connected browsers" heading.
- **Control count:**
  - always present: 20
    - Model provider: Provider, Base URL, API key, Test connection, Model, Reasoning
    - Digest: Digest language, Linked pages, Items to show, the images switch
    - YouTube: two switches
    - Save
    - Browser extension: Browser name, Connect a browser
    - X accounts: the token input, Save, Test, Remove, "Delete all X data"
  - conditional:
    - Other language;
    - the connection token field and Copy;
    - one Disconnect per browser;
    - the two confirmation buttons.

---

## 3. Shared UI pieces

### `frontend/src/components/ui.tsx` (127 lines)
- `PageHead({ title, lede, children, className, eyebrow })`: `header.page-head` containing an optional `p.eyebrow`, an `h1.page-title`, an optional `p.lede`, and the children (`ui.tsx:4-10`).
- `SectionRow({ title, overview, note, children, className, id, lang })`: `section.topic` with `tabIndex=-1` when it has an id, `aria-labelledby` or `aria-label`, an `h2.topic-title`, an optional overview, the children, and an optional `aside.note` (`ui.tsx:12-23`). The `note` prop is not used by any caller.
- `Rail`: `aside.rail` `aria-label="About this page"` (`ui.tsx:25-27`).
- `Button` and `buttonClass` (`ui.tsx:29-35`):
  - variants: `primary`, `secondary` (default), `ghost`, `danger`, `danger-solid`;
  - sizes: `sm`, `lg`;
  - `buttonClass` styles a `Link` and supports only primary, secondary, and ghost.
- `Chip`: tones `ok`, `neutral`, `warn`, `error`; optional `title` (`ui.tsx:37-41`).
- `kindNames`, `KindBadge` (visible text badge with an icon), and `KindIcon` (icon plus visually hidden "{name}: ") (`ui.tsx:43-55`).
- `reasons` and `ReasonLabel` (`ui.tsx:57-68`).
- `Alert({ tone: 'info'|'error', title, children, actions, announce })` (`ui.tsx:70-76`):
  - an icon, a bold title, a paragraph, and optional actions;
  - `role="alert"` only when `tone === 'error'` and `announce` is true.
- `Switch`: a visually hidden native checkbox with `role="switch"`, a decorative track, and a label span; optional `describedBy` and `disabled` (`ui.tsx:78-87`).
- `Stepper`: `ol.stepper` `aria-label="Run progress"`, three steps (`ui.tsx:89-100`):
  - the current step has `aria-current="step"`;
  - a visually hidden state "(done)", "(in progress)", or "(next)";
  - done steps show a check icon, other steps their number.
- `Progress`: a native `<progress>` with `aria-labelledby` its visible label; `max` falls back to 1 when 0 (`ui.tsx:102-106`).
- `StatusRegion`: `p.sr-only[role=status]#run-status` (`ui.tsx:108-110`).
- `SummaryText`: splits the text into paragraph and list blocks; paragraphs use inline `white-space: pre-line` (`ui.tsx:112-127`; the only inline style in the app).

### `frontend/src/components/Icon.tsx` (25 lines)
- 15 inline SVG icons on a 24-unit grid: `generate`, `sources`, `history`, `settings`, `podcast`, `youtube`, `feed`, `capture`, `x`, `bilibili`, `external`, `check`, `alert`, `info`, `clock` (`Icon.tsx:1-20`).
- All are stroked with `currentColor`, stroke width 1.8, and `aria-hidden="true"` (`Icon.tsx:22-25`).
- `clock` is not used by any screen (grep finds no `name="clock"`).

### `frontend/src/components/format.ts` (42 lines)
- Every formatter uses the `en-GB` locale:
  - `longDate`, for example "Tuesday, 6 October 2026";
  - `shortTime` "HH:MM";
  - `shortDateTime`, for example "20 Nov 2026, 10:00";
  - `shortDate` "3 Oct 2026";
  - `dateTime` = long date plus time (`format.ts:6-33`).
- `parseDate` treats date-only values as local midnight (`format.ts:1-4`).
- `localDateISO` (`format.ts:26-29`).
- `plural(n, word)` adds an "s" when n ≠ 1 (`format.ts:35-37`).
- `tokenTotals` returns "Tokens: X in / Y out" with en-US digit grouping, or "Tokens: not reported" (`format.ts:39-42`).

### `frontend/src/components/lang.ts` (32 lines)
- `digestLang(language)` maps the saved digest language to a BCP 47 `lang` value:
  - a name table covering English and native names, for example "简体中文" → `zh-Hans` and "日本語" → `ja` (`lang.ts:1-17`);
  - canonical tags accepted for 12 primary subtags (`lang.ts:18,25-27`);
  - `original`, empty, or unknown values → `undefined` (no `lang`) (`lang.ts:20-31`).

### `frontend/src/components/topItems.ts` (12 lines)
- `shownItemIds(topics, limit)` returns either a `Set` of the item ids to show, or `null` to show everything. Rules are in §2.5 (`topItems.ts:3-12`).

### `frontend/src/components/useJump.ts` (12 lines)
- Prevents default navigation, then finds the element by id.
- Calls `scrollIntoView({ behavior: 'auto' })` under `prefers-reduced-motion: reduce`, otherwise `'smooth'`.
- Then calls `focus({ preventScroll: true })` (`useJump.ts:3-12`).
- Used by the skip link (`AppShell.tsx:16`) and the TOC links (`DigestArticle.tsx:155-158`).

### `frontend/src/components/useDocumentTitle.ts` (7 lines)
- See §1.

### `frontend/src/api/client.ts` (33 lines)
- `request<T>(path, options)` fetches `/api{path}`. On a non-OK response it throws `ApiError(code, message, status, retryAfter, httpStatus)` from the body's `error` object; the fallback message is "Request failed (N)". A 204 response returns `undefined` (`client.ts:14-33`).

---

## 4. Styling

### Files and sizes

| File | Lines | Bytes | Rule blocks (`{`) |
|---|---|---|---|
| `frontend/src/styles/tokens.css` | 67 | 1,860 | 3 |
| `frontend/src/styles/base.css` | 15 | 1,216 | 15 |
| `frontend/src/styles/layout.css` | 82 | 6,537 | 74 |
| `frontend/src/styles/components.css` | 194 | 16,156 | 193 |

- Most rules are on a single line. The exceptions are the `@container` blocks and the save-bar rule (`layout.css:47-50`). `components.css:1` reads: "Component rules follow the C7 cascade; structural grid rules live in layout.css."
- No CSS library, no CSS modules, and no web fonts (`frontend/package.json:11-28` lists only `react`, `react-dom`, and `react-router-dom` as runtime dependencies).

### Design tokens (`frontend/src/styles/tokens.css`)
- **Colors**: light values on `:root` (`tokens.css:1-24`); dark values under `@media (prefers-color-scheme: dark)` (`tokens.css:42-66`). There is no manual theme switch, no `data-theme` attribute, and no `color-scheme` declaration in the app stylesheets. `offline.html:9` declares `color-scheme: light dark`.

  | Token | Light | Dark |
  |---|---|---|
  | `--bg` | `#f4f0e6` | `#161513` |
  | `--surface` | `#f8f5ed` | `#1c1b18` |
  | `--fg` | `#151412` | `#ece7dc` |
  | `--muted` | `#4a4741` | `#b8b2a5` |
  | `--subtle` | `#66625a` | `#8c8679` |
  | `--border` | `#d4cdbd` | `#33302a` |
  | `--border-strong` | `#151412` | `#ece7dc` |
  | `--hover` | `#ebe5d7` | `#24221e` |
  | `--accent` | `#8a1c14` | `#e0796d` |
  | `--accent-fg` | `#fbf7ef` | `#161513` |
  | `--accent-soft` | `#efdcd5` | `#3a211d` |
  | `--link` | `#151412` | `#ece7dc` |
  | `--ok` / `--ok-soft` | `#1e6b34` / `#e2f0e5` | `#7fd08f` / `#1a2b1e` |
  | `--warn` / `--warn-soft` | `#6b5e00` / `#f1ecc8` | `#d9c25a` / `#2f2b16` |
  | `--error` / `--error-soft` | `#a34200` / `#fbe3d6` | `#ffa65e` / `#3a2418` |
  | `--error-border` | `#a34200` | `#ffa65e` |
  | `--neutral-soft` | `#e9e3d5` | `#24221e` |
  | `--info-soft` | `#ece6d8` | `#22201c` |
  | `--disabled` | `#dcd9d0` | `#33322f` |
  | `--nav-active` | `transparent` | (not redefined) |

- **Fonts** (`tokens.css:25-27`): all system faces, no bundled fonts.
  - `--font-body`: "Iowan Old Style", "Hoefler Text", Georgia, then CJK serif and sans fallbacks (Songti SC, STSong, Noto Serif CJK SC, Source Han Serif SC, PingFang SC, Hiragino Sans GB, Noto Sans CJK SC, Microsoft YaHei), then serif.
  - `--font-heading`: "Big Caslon", "Baskerville", "Hoefler Text", Georgia, then the same fallbacks.
  - `--cjk`: a sans-only CJK stack.
  - Inputs use `system-ui, sans-serif` (`components.css:31`).
- **Sizes** (`tokens.css:28-32`): `--text: 16.5px` (body line-height 1.6, `base.css:4`), `--title-size: 2.4rem`, `--title-tracking: -0.02em`, `--topic-size: 1.65rem` (topic titles in a section row are overridden to 1.45rem, `components.css:114`), `--heading-weight: 700`.
- **Radii** (`tokens.css:33-34`): `--radius: 0` and `--radius-sm: 0`. The switch track, step dots, the result icon, and the empty-state example pills use 999px or 50% literals (`components.css:66-67,74,85,98`).
- **Spacing and widths** (`tokens.css:35-39`):
  - `--gap: 1rem`, `--gutter: 1.5rem`;
  - `--margin: 2rem`, set to 1rem below 900 px (`layout.css:56`);
  - `--content: 64rem`, `--page: 78rem`.
- **Tokens defined but never referenced** with `var()` in base, layout, or components: `--accent-fg`, `--accent-soft`, `--cjk`, `--content`, `--gap`, `--heading-weight`, `--nav-active`. `--accent-fg` is checked by the contrast test (§5).
- **Color literals outside tokens**: the switch thumb `#fff`, and its shadow `rgba(0, 0, 0, .25)` (`components.css:67,69`).

### Base (`frontend/src/styles/base.css`)
- `.app` (`base.css:4`):
  - `container-type: inline-size`, so every `@container` query measures the app's width;
  - `min-height: 100vh`, the `--bg` background, the body font, and `overflow-wrap: anywhere`.
- Margin and list resets scoped to `.app` (`base.css:5-6`).
- Links use `--link` with a 2 px underline offset (`base.css:7`).
- Focus ring: `:focus-visible` gets a 2 px `--accent` outline with a 2 px offset (`base.css:8`).
- Placeholders use `--muted` (`base.css:9`).
- `.sr-only` (`base.css:10`); the skip link (`base.css:11-12`).
- Icon sizes `.icon` (1.15em) and `.icon-sm` (1em) (`base.css:13-14`).
- Reduced motion (`base.css:15`).

### Layout and the 12-column grid (`frontend/src/styles/layout.css`)
- **Container:** `.page-frame` is `max-width: var(--page)` (78rem), centered, with `padding-inline: var(--margin)`. The header and `main` both use it (`layout.css:1`; `AppShell.tsx:23,34`).
- **Page grid:** `.page` is `grid-template-columns: repeat(12, minmax(0, 1fr))` with `column-gap: var(--gutter)` and `row-gap: 1.75rem` (`layout.css:13`).
  - Every direct child spans columns 1–8 by default (`layout.css:14`).
  - `.page-head` spans 1 to -1 (`layout.css:15`).
- **Rail:** columns 9 to -1, rows 2 to span 20, with a left rule and `--gutter` padding (`layout.css:37`).
- **Digest page** (`layout.css:16-20`):
  - the head is a subgrid with a bottom rule;
  - `.digest-layout` and `.digest-body` are `display: contents`, so the TOC and the topics are grid children of the page;
  - the TOC spans the full width;
  - the Latest run bar spans the full width (`layout.css:18`).
- **Section rows** (`.topic`, `.creator`, `.settings-section`): full width, `subgrid`, with a 3 px `--fg` top rule (`layout.css:21`).
  - A topic's title and overview, and the Creator title and lede, take columns 1–3 (`layout.css:22`).
  - `.items` takes columns 4 to -1 and rows 1 to span 3, as its own 9-column grid (`layout.css:23`).
  - Every item spans all 9 columns, and items after the first get a 1 px top rule (`layout.css:24-25`).
- **Above 1100 px** (`@container (width > 1100px)`, `layout.css:26-32`): each item is a subgrid with rows `auto auto 1fr`.
  - The meta line, title, and actions take item columns 1–3 in rows 1, 2, and 3.
  - The body or "Summary unavailable" takes item columns 4 to -1 across every row.
- **Creator updates** (`layout.css:33-36`): a 1 px top rule, or 3 px when the digest has only Creator updates. Groups span 3 columns; every group of the form 3n+1 starts at column 4.
- **Settings** (`layout.css:38-50`):
  - the form is a full-width subgrid;
  - each section's title takes columns 1–3, its other children columns 4–9, and its `.note` columns 10–12 (rows 1–2, with a left rule);
  - switches are `justify-self: start`;
  - the save bar takes columns 4–9, sticky at `bottom: 0`, `z-index: 1`, with a `--bg` background extended across the row by `box-shadow: 0 0 0 100vmax` and `clip-path`;
  - `:root:has(.save-bar) { scroll-padding-bottom: 5rem; }` (`layout.css:46`).
- **Compact header** for `/digests/:id`: `layout.css:51-54` (§1).
- **At 900 px and below** (`@container (max-width: 900px)`, `layout.css:55-70`):
  - the header is compact on every screen;
  - `.page` becomes one column, and every child spans the full width;
  - topics, Creator updates, and settings sections become one column;
  - the note and risk lose their left rule;
  - the rail moves below the content with a top rule;
  - topic items stack in one column.
- **At 640 px and below** (`@container (max-width: 640px)`, `layout.css:71-82`):
  - nav padding shrinks;
  - the stepper turns vertical, without connector lines;
  - source rows become two columns (icon plus content), with the status and Delete under the title;
  - `.input-row` stacks;
  - history rows become two columns, with the counts under the title.
- Breakpoint summary: 1100 px (items side by side), 900 px (single column and compact header), 640 px (stacked rows). No `@media` width query exists; the only `@media` rules are the color-scheme rule (`tokens.css:42`) and the reduced-motion rule (`base.css:15`).

### Component classes (`frontend/src/styles/components.css`)
- Class names with rules, grouped by area:
  - **Page head and type:** `page-head`, `page-title`, `lede`, `eyebrow`, `section-label`, `count`, `title-time`, `digest-meta`, `digest-limit`, `digest-note`, `tokens`
  - **Icons:** `icon-xs`, `icon-empty`, `icon-result`
  - **Containers:** `card`, `preview-card`, `empty-state`, `examples`, `notice`, `note`, `risk`
  - **Buttons:** `btn`, `btn-primary`, `btn-secondary`, `btn-ghost`, `btn-danger`, `btn-danger-solid`, `btn-lg`, `btn-sm`
  - **Form fields:** `input`, `field`, `field-row`, `input-row`, `field-label`, `field-hint`, `field-error`, `inline-msg`, `msg-ok`, `msg-error`, `key-saved`, `switch`, `switch-track`
  - **Chips and badges:** `chip`, `chip-ok`, `chip-neutral`, `chip-warn`, `chip-error`, `badge`, `badge-kind`, `reason`, `reason-blocked`, `reason-captions_failed`
  - **Alerts:** `alert`, `alert-info`, `alert-error`, `alert-actions`, `actions`
  - **Home and run:** `hero`, `hero-actions`, `hero-meta`, `run-bar`, `run-bar-actions`, `result-head`, `result-title`, `result-meta`, `result-ok`, `result-none`, `held-notes`, `add-form`, `page-generate`
  - **Run progress:** `stepper`, `step`, `step-dot`, `is-done`, `is-current`, `progress-row`, `progress`, `progress-label`, `check-list`, `check-row`, `check-title`, `check-status`, `check-error`
  - **Table of contents:** `toc`, `toc-title`, `toc-count`, `back-link`
  - **Digest items:** `topic-title`, `topic-overview`, `items`, `item`, `item-actions`, `feedback-state`, `feedback-panel`, `item-error`, `item-meta`, `item-title`, `summary`, `item-body`, `item-images`, `also-read`, `points`, `summary-unavailable`
  - **Creator updates:** `creator-group`, `creator-source`, `creator-list`, `creator-item`, `creator-meta`, `creator-lede`
  - **Bookmarks:** `bookmark-list`, `bookmark-from`
  - **Sources:** `source-row`, `source-icon`, `source-main`, `source-title`, `source-feed`, `source-status`, `source-time`, `source-confirm`, `confirm-text`, `source-list`, `preview-head`, `preview-urls`, `preview-title`, `preview-method`, `is-muted`, `entry-list`
  - **Settings:** `settings-form`, `settings-title`, `step-num`, `save-bar`
  - **Rail:** `rail`, `rail-box`, `rail-title`, `rail-big`, `rail-meta`, `rail-list`, `rail-steps`
  - **History:** `history-list`, `history-link`, `history-date`, `history-day`, `history-month`, `history-main`, `history-title`, `edition`, `history-topics`, `history-counts`
- In total, 171 distinct class selectors appear across the three non-token files.
- Rules with no markup: `.preview-method.is-muted` (`components.css:62`); no TSX source sets `is-muted`.
- Classes in markup with no rule in any stylesheet: `digest-head`, `history-links`, `history-row`, `page-bookmarks`, `page-history`, `page-sources`, `result-card`, `run-card`, `select`, `switch-label`, `toc-creator`, and `kind-{kind}` (from `KindBadge`, `ui.tsx:49`). `run-card` and `result-card` also carry `.card`, which `.page-generate .card` restyles as a top rule (`components.css:103`).
- **Visual conventions**, as written in the CSS:
  - small caps for the eyebrow, section labels, chips, badges, the TOC title, the rail titles, history months, and primary buttons (`components.css:9,18,178,189`; `layout.css:6`);
  - rules instead of boxes for the add form and run cards on the Generate screen (`components.css:103`), and for the source, check, and history lists (`components.css:93-94,152,184`);
  - boxed surfaces for `.preview-card`, `.card`, and `.alert` (`components.css:16,52,163`);
  - error alerts use a 4 px left `--error-border` (`components.css:54`).
- Style coverage helper: `frontend/scripts/check-style-coverage.py:1-84` reports class names that have rules in the archived C7 prototype cascade but none in the owned stylesheets, with an allow-list of 11 prototype-only selectors and their reasons (`check-style-coverage.py:20-32`). It is not run in `.github/workflows/ci.yml`, whose frontend job runs `npm ci`, `npm test -- --run`, and `npm run build` (`ci.yml:29-46`).

---

## 5. Accessibility mechanics

### Live regions and status announcements
- No `aria-live` attribute exists in the app; every announcement uses `role="status"` or `role="alert"`.
- Status regions by screen:
  - **Latest:** the run `StatusRegion` (`Home.tsx:345`; `ui.tsx:108-110`). When a digest is shown, the digest's own `p.sr-only[role=status]` carries item and limit results (`DigestArticle.tsx:225`).
  - **Saved digest:** the same digest status region.
  - **Bookmarks:** a visually hidden status (`Bookmarks.tsx:43`).
  - **Sources:** one visible `<p role="status">` (`Sources.tsx:299`).
  - **Settings:** five status regions:
    - the model group message (`Settings.tsx:443`);
    - the save bar (`Settings.tsx:528`);
    - "Copy result" (`Settings.tsx:548`);
    - the browser message (`Settings.tsx:550`);
    - the X message (`Settings.tsx:594`).
- Empty status regions are taken out of layout with `.app [role="status"]:empty { position: absolute; }` (`components.css:41`); a test checks that the rule does not hide them (`frontend/src/styles/tokens.test.ts:6-11`).
- Alerts (`role="alert"`):
  - error `Alert`s by default, except the failed-run alert (`announce={false}`, `Home.tsx:120`);
  - field errors on Sources and Settings;
  - item action errors and the "Choose Good or Poor." message (`DigestArticle.tsx:127,143`);
  - load errors on History, Bookmarks, and DigestView.
- The `role` and `aria-*` attribute counts per file (from a grep of non-test TSX) are largest in `Settings.tsx`: 10 `aria-describedby`, 7 `role="alert"`, 5 `aria-invalid`, 5 `role="status"`.

### Focus moves
- Skip link → `main` (`AppShell.tsx:16,22,34`). TOC link → the topic or Creator section, which has `tabIndex=-1` (`DigestArticle.tsx:155-158`; `ui.tsx:16`).
- Latest: Generate or "Set up your model" (§2.1, `Home.tsx:151-155,208-209,230-233`).
- Feedback panel close → Feedback (`DigestArticle.tsx:51-60`).
- Sources (`Sources.tsx:144-164,230,235,250,301`):
  - preview heading or address field after "Save and preview";
  - address field after Confirm or Cancel;
  - Delete → Cancel → Delete;
  - after a deletion → the list heading or the empty heading.
- Settings: X and browser targets (`Settings.tsx:103-111`); a failed copy focuses and selects the token field (`Settings.tsx:238-239`).

### ARIA usage
- `aria-current="page"` on the nav (`AppShell.tsx:29`) and `aria-current="step"` on the stepper (`ui.tsx:95`).
- `aria-pressed` on Bookmark and Like; `aria-expanded` and `aria-controls` on Feedback (`DigestArticle.tsx:114-124`).
- `aria-disabled` (busy, still focusable):
  - Generate (`Home.tsx:270,304`);
  - Preview and "Save and preview" (`Sources.tsx:282,296`);
  - item toggles and feedback buttons (`DigestArticle.tsx:115,119,145,147`).
- Native `disabled`: Generate on first run and with no sources (`Home.tsx:261,265,296,300`), and the Model select before a test (`Settings.tsx:454`).
- `aria-describedby` and `aria-invalid` link hints and errors to their fields (`Sources.tsx:279-280,289-290`; `Settings.tsx:426-434,452-453,461,473,481-482,487,500,567-569`). `Switch` `describedBy` links the images note and the caption risk note (`Settings.tsx:512-520`).
- Busy buttons look like disabled buttons through `.btn[aria-disabled="true"]` and `.btn-primary[aria-disabled="true"]` (`components.css:20-23`).
- Hidden text: the "Step N: " prefixes on Settings headings (`Settings.tsx:47`); kind names in item meta (`ui.tsx:53`); " (opens the original)" (`DigestArticle.tsx:187,272`); item titles inside control names (`DigestArticle.tsx:116,120,124`).
- `lang` is set on topic titles, overviews, summaries, image captions, TOC entries, and History topic previews (`ui.tsx:19-20,123`; `DigestArticle.tsx:157,173`; `History.tsx:59`). Item titles keep the page language. `index.html:2` and `offline.html:2` declare `lang="en"`.
- Landmarks:
  - `header`, `nav` "Main", and `main`;
  - `aside` "About this page" (the rail);
  - `nav` "In this digest";
  - `section`s labelled "Digest run", "Source preview", and by topic headings.

### Reduced motion
- `@media (prefers-reduced-motion: reduce) { .app * { transition: none !important; scroll-behavior: auto !important; } }` (`base.css:15`).
- `useJump` uses `behavior: 'auto'` under that preference (`useJump.ts:8-9`).
- The only transitions are on the switch track and thumb, 0.15s (`components.css:66-67`).

### Contrast tests (`frontend/src/styles/tokens.test.ts`, 381 lines)
- `validateTokens` parses the light and dark blocks of `tokens.css` and checks, per theme (`tokens.test.ts:49-80`):
  - at least 4.5:1 for `--fg`, `--muted`, `--subtle`, `--accent`, and `--link` on `--bg` and on `--surface`;
  - at least 4.5:1 for `--accent-fg` on `--accent`, `--ok/--warn/--error` on their `-soft` backgrounds, `--muted` on `--neutral-soft`, `--muted` on `--hover`, and `--fg` on `--hover`;
  - at least 3:1 for `--muted` on `--disabled`;
  - hue differences of at least 20° between `--error`/`--warn`, `--error`/`--accent`, and `--warn`/`--accent`;
  - `--error-border` equals `--error`.
- A mutation test rejects the old `--subtle: #77736a` (`tokens.test.ts:87-90`).
- The same file also pins these CSS structures:
  - empty status regions (`:6-11`);
  - full feed URLs (`:93-99`);
  - History hover contrast (`:101-107`);
  - disabled, busy, danger, and hover button rules (`:109-145`);
  - the sticky save bar and its scroll padding (`:147-159`);
  - the run bar (`:161-176`);
  - pressed versus busy item buttons (`:180-188`);
  - item placement only above 1100 px (`:272-313`);
  - no vertical rules on items (`:315-331`);
  - image bounds (`:333-346`);
  - wrapping (`:354-374`);
  - the preview entry date (`:376-381`).

### axe tests
- `expectAccessible(container)` runs `vitest-axe` with the `color-contrast` rule disabled, because jsdom cannot paint; it expects no violations (`frontend/src/test/accessibility.ts:1-8`).
- `await expectAccessible` calls per file:

  | File | Calls |
  |---|---|
  | `Home.test.tsx` | 33 |
  | `Settings.test.tsx` | 29 |
  | `Sources.test.tsx` | 17 |
  | `DigestArticle.test.tsx` | 11 |
  | `DigestView.test.tsx` | 9 |
  | `ui.test.tsx` | 8 |
  | `App.test.tsx` | 2 |
  | `History.test.tsx` | 2 |
  | `Bookmarks.test.tsx` | 1 |

---

## 6. PWA and assets

- `frontend/index.html` (18 lines):
  - `lang="en"` and a viewport meta;
  - `<link rel="manifest" href="/manifest.webmanifest">`;
  - `apple-touch-icon` `/icon-1024.png`;
  - icons `/icon.svg` (SVG) and `/icon-192.png` (192×192 PNG);
  - two `theme-color` metas, `#f4f0e6` (light) and `#161513` (dark), by `prefers-color-scheme`;
  - title "CatchUp".
  - (`index.html:1-18`)
- `frontend/public/manifest.webmanifest` (15 lines):
  - name and short_name "CatchUp";
  - `start_url` and `scope` "/";
  - `display: standalone`;
  - `background_color` `#f4f0e6` and `theme_color` `#151412`;
  - four icons: 192 (any), 512 (any), 512 maskable, 1024 (any).
- Icons:
  - `icon-192.png` 192×192, `icon-512.png` 512×512, `icon-maskable-512.png` 512×512, and `icon-1024.png` 1024×1024, all 8-bit RGB PNGs (`file` output);
  - `icon.svg` is a `#151412` square on `#f4f0e6` with two light horizontal bars (`frontend/public/icon.svg:1`);
  - all are generated by `frontend/scripts/make-icons.py` (64 lines, standard library only, "Draw the C7 mark", `make-icons.py:1`).
- `frontend/public/sw.js` (43 lines):
  - cache `catchup-offline-v1`;
  - install: caches `/offline.html` with `cache: 'no-cache'`, then calls `skipWaiting`;
  - activate: deletes the other caches, then calls `clients.claim`;
  - fetch: handles only `mode === 'navigate'`. It serves the network response, or the cached `offline.html` when the network fails. After an OK navigation it refreshes the cached offline page in the background.
  - Nothing else is cached.
  - (`sw.js:1-43`)
- `frontend/public/offline.html` (38 lines): a self-contained page with inline CSS that mirrors a subset of the tokens in both themes (`offline.html:9-14`). It contains:
  - an inline `data:` SVG favicon;
  - the brand "CatchUp";
  - `h1` "CatchUp isn't running";
  - "Start it, then reload this window.";
  - a code block `docker compose up -d`;
  - the hint "Or, from a source checkout: `uv run catchup serve`";
  - a "Reload" button that calls `location.reload()` (`offline.html:28-37`).
- Registration happens only in production builds (`main.tsx:8-11`).
- Tests: `frontend/src/sw.test.ts` (6 tests) and `frontend/src/install.test.ts` (7 tests: icon grid legibility at 16 px, the declared icons, manifest dimensions, byte-identical regeneration, offline page commands, the Reload button, and the embedded icon).
- Existing screenshots of the app: `assets/alpha/home-latest.png` (2420×1000), `run-progress.png`, `sources-preview.png`, and `extension-popup.png`. They were last committed 2026-11-04 (`ba6842c`) and are embedded in `docs/alpha-release.md:28-34`, so they predate the images, captions, bookmarks, provider, reasoning, linked-pages, and items-to-show changes.

---

## 7. Specs

### `openspec/specs/user-interface/spec.md` (560 lines): 21 requirements, 91 scenarios
- Purpose: "Defines how CatchUp's interface presents its screens and states: a newspaper-style layout that reads well in both themes and at any window width, one clear action per state, and behavior that works for keyboard and screen-reader users." (`spec.md:4`)

| # | Requirement (line) | Gist | Scenarios |
|---|---|---|---|
| 1 | One grid for masthead, navigation, and content (8) | Shared container; 12 columns wide; single column below 900 px; no horizontal scroll at 320 px; unbroken text wraps | 3 |
| 2 | Themes follow the system with accessible contrast (23) | Light/dark from the OS; text 4.5:1, control boundaries 3:1; distinct error/warn/accent hues; never color alone | 2 |
| 3 | Digest reading layout (34) | Masthead (full on Latest, compact from History); headline with edition, date, time; counts, model, tokens; index when more than one section; item contents; side-by-side above 1100 px, stacked from 901 to 1100 px, one column at 900 px and below; ≤40 CJK or 80 Latin characters per line at 1440 px | 9 |
| 4 | Readable Creator updates (86) | Grouped by source with kind; title link, time, sentence-case reason | 1 |
| 5 | One primary action per state (93) | First run → Set up your model; no sources → Add sources; ready → Generate; configuration error → Check settings; failed → Try again; preview → Confirm source; none when nothing needs doing | 3 |
| 6 | Side information reflects the state (116) | Rail on Sources, History, and Latest without a digest; getting started on first run; no archive count when empty; no rail when Latest shows a digest | 2 |
| 7 | Sources show their kind and confirm deletion inline (132) | Visible kind text; full feed URL; last outcome and time; X/Bilibili addresses; "N pages waiting"; inline delete confirmation | 3 |
| 8 | Settings explain risk and keep secrets out of view (147) | Groups: Model provider, Digest, YouTube, plus Browser extension and X; last-4 text for secrets; risk note tied to the captions toggle; toggle hit area | 1 |
| 9 | Keyboard and screen-reader support (157) | Skip link and index move focus; `lang`; one run status region; focus rules on digest replacement; named progress; linked errors; reduced motion; per-screen titles | 6 |
| 10 | Main screen shows the latest digest (192) | Newest digest on `/`; run bar contents; "needs attention" rule; digest stays visible during and after runs; nav name "Latest" | 8 |
| 11 | Show chosen images from their source sites (234) | Under the summary; lazy loading, no referrer; caption under the image, read once; ≤320 px; hide on error; Settings toggle; local and formula images never shown | 8 |
| 12 | Connect a browser in Settings (279) | "Connect a browser"; token shown once with Copy; list with Disconnect; announce the copy result | 1 |
| 13 | Ask for the X token where it is needed (291) | Token form in place on Sources; Settings X group with Test, Remove, and "Delete all X data" with inline confirmation and a billing note | 2 |
| 14 | Show Settings save results at Save (304) | Result in the save bar status; field-bound errors and which fields they belong to; partial-save message; load error at the top | 5 |
| 15 | Keep focus and announcements when content changes in place (336) | Busy Generate stays focusable; the list of focus targets for removed controls; pre-existing empty status regions with no visible space | 7 |
| 16 | Show preview progress, and only the current address's preview (380) | Busy Preview; "Loading the preview…"; editing cancels; stale answers ignored | 3 |
| 17 | Choose linked pages in Settings (397) | Off/Shallow/Normal/Deep labels with server numbers; note text; saved by Save | 4 |
| 18 | Bookmark, like, and give feedback on digest items (421) | Toggles with check mark and border; Feedback panel contents and validation; focus returns; busy behavior; announcement strings; fits at 320 px | 8 |
| 19 | Bookmarks screen (474) | Reached from History; entry contents; stays listed after unbookmarking; empty text; title; History marked current | 4 |
| 20 | Choose how many items a digest shows (502) | "Items to show" options and note; saved by Save; server refuses other values | 3 |
| 21 | Show only the most important items (519) | Ranking rules; topics and index pruned; Creator updates excluded; "Showing…" line and Show all / Show the N most important; starts limited; full when unrated, short, unreadable, or on Bookmarks | 8 |

### Requirements in other specs that constrain what a screen shows
- **digest-generation** (`openspec/specs/digest-generation/spec.md`):
  - "Show run progress and per-source outcomes" (19): stage; sources checked out of a total fixed at the start; items summarized; linked pages read out of a total from the start of the context pass; outcomes as they arrive.
  - "No digest when nothing is new" (85): the no-new-content message, the attention sources, and the held-back counts.
  - "Require model setup before generating" (141).
  - "Recover from interrupted runs" (148): unfinished runs are marked failed on startup, and their items stay pending.
  - "Creator updates" (214): the section's contents and the six reasons.
  - "Report model token usage" (272): the run view and the saved digest show totals, or "not reported"; no prices.
  - "Use related context in summaries" (283) and "Choose important images in summaries" (302): the sources of "Also read" and of the images.
  - "Rate each item's importance" (432): the 1–5 rating used by "Items to show".
- **digest-history** (`openspec/specs/digest-history/spec.md`):
  - "List saved digests" (8): the History row fields, and "Creator updates only".
  - "Reopen a saved digest" (19): what a saved digest shows, unchanged since it was saved.
  - "Open the latest digest" (55).
  - "Saved digests keep their images" (70).
  - "Bookmark, like, and rate digest items" (77).
  - "List bookmarked items" (135).
  - "Saved digests keep each item's importance" (150).
- **model-settings** (`openspec/specs/model-settings/spec.md`):
  - "Test the connection and list models" (8).
  - "Save the model settings after a successful test" (163): the auto-save and its message rules, and where results appear.
  - "Choose the provider in Settings" (251): the Provider select, the default URLs, and the reset behavior.
  - "Choose reasoning in Settings" (327): the options, the hint text, and the immediate-save rule.
- **browser-extension** (`openspec/specs/browser-extension/spec.md`): "Connect a browser to CatchUp" (8), the Settings side of the connection. The popup requirements (23–151) cover the extension's own UI.
- **source-management** (`openspec/specs/source-management/spec.md`):
  - "Preview a source from a pasted URL" (8);
  - "Explain unsupported and duplicate sources" (72): the error reasons and the HTTP-status wording;
  - "Confirm and save a source" (115);
  - "List and delete sources" (126);
  - "A built-in source for pages saved from the browser" (205).
- **x-accounts** (`openspec/specs/x-accounts/spec.md`):
  - "Store the user's X API token" (39): save, replace, remove, and test in Settings; last four characters only;
  - "Preview an X account" (64);
  - "Delete all X data" (191): what deletion removes, and the confirmation text about pages saved with the extension.
- **bilibili-uploaders** (`openspec/specs/bilibili-uploaders/spec.md`):
  - "Preview and follow a Bilibili uploader" (67);
  - "Show Bilibili uploaders by their space address" (129).
- **transcripts** (`openspec/specs/transcripts/spec.md`):
  - "Opt in to fetching YouTube captions locally" (104): off by default, and the description must state the Terms of Service conflict;
  - "Record why a transcript is unavailable" (172);
  - "Skip YouTube Shorts by default" (199).
- **content-collection** (`openspec/specs/content-collection/spec.md`):
  - "Flag possible gaps" (89): what "Possible gap" means;
  - "Choose how many linked pages a run reads" (340): the levels behind the Linked pages select.
- **local-deployment** (`openspec/specs/local-deployment/spec.md`):
  - "Installable as an app" (69): the manifest, the icons, and the 1024 px Safari icon;
  - "Offline page when the server is not running" (88).
- Requirement and scenario totals per spec (count of `### Requirement:` and `#### Scenario:` headings):

  | Spec | Requirements | Scenarios |
  |---|---|---|
  | user-interface | 21 | 91 |
  | digest-generation | 24 | 79 |
  | content-collection | 14 | 73 |
  | model-settings | 13 | 66 |
  | local-deployment | 12 | 33 |
  | source-management | 9 | 38 |
  | transcripts | 9 | 33 |
  | x-accounts | 9 | 32 |
  | digest-history | 8 | 27 |
  | browser-extension | 7 | 32 |
  | bilibili-uploaders | 7 | 23 |

---

## 8. History of UI changes

### The October redesign: `openspec/changes/archive/2026-10-14-redesign-ui-ux/`
- **Chosen direction:** "C7 · Front page grid", chosen by the user on 2026-10-06 after two prototype rounds and an independent design review (`proposal.md:7`; `prototypes/README.md:5`).
  - The prototypes are static HTML, with 12 directions: a, b, c, c2–c7, c3b, d, e (`prototypes/directions/`).
  - C7's cascade is `shared/base.css` → `c.css` → `c3.css` → `c3b.css` → `c7.css` (`design.md:30`).
- **Proposal 1 was adopted** (`design.md:53-63`): port C7's CSS as four hand-written stylesheets plus small React components, with no runtime dependencies.
  - Rejected Proposal 2: CSS Modules, Radix UI primitives, and `vite-plugin-pwa` with precaching.
  - Reasons recorded: contrast and focus would need re-verifying; a stale-shell risk; about 7 dependencies; a modal dialog instead of the inline confirmation.
- **Non-goals** (`design.md:45-49`): no manual theme switch, web fonts, or UI or CSS libraries; no offline app use; no Firefox installation.
- **Decisions D1–D8** (`design.md:51-252`):
  - D2: tokens, fonts, and visual rules. Rules instead of boxes for run results, the add form, source rows, and history rows. A 3 px rule above each topic and settings section, and a double rule under the masthead (`design.md:106-111`).
  - D3: the component set.
  - D4: page states and the primary action per state (`design.md:145-156`). The table then listed "View digest" as primary after success; "View digest" was later removed (see below).
  - D5: accessibility mechanics and document titles. The title was then "Generate · CatchUp"; it later became "Latest".
  - D6: snapshot fields (language, source kind).
  - D7: manifest, icons, `sw.js`, and the offline page.
  - D8: tests and parity screenshots.
- **The design review** (`design-review-c7.md`, 253 lines) was produced on 2026-10-06 with the `design:design-critique` and `design:accessibility-review` skills against `c7.html` (`design-review-c7.md:3`).
  - Main findings (`design-review-c7.md:19-29`):
    - the newspaper chrome came before reading;
    - the asymmetric 6+3 item grid broke with long summaries;
    - the rail showed real data on first-run and empty screens;
    - three accessibility gaps: the skip link and TOC did not move focus, Chinese text had no `lang`, and run completion was not announced.
  - "What works well" (`design-review-c7.md:173-182`): the editorial hierarchy, CJK and Latin typesetting, landmarks, focus rings, and no overflow at 420 px.
  - The resolution section (`design-review-c7.md:195-253`) lists every applied change:
    - a compact masthead on the digest and on narrow windows;
    - one primary action per state;
    - a state-aware rail;
    - token fixes (`--subtle` `#66625a`, the error hue);
    - small caps instead of lowercase;
    - `lang`, focus moves, and a single status region.
- **Principles carried into the code:**
  - the shared `.page-frame`;
  - the 12-column grid with subgrid section rows;
  - a rail in columns 9–12;
  - system serif stacks with CJK fallbacks;
  - small caps;
  - zero radii;
  - rules over boxes;
  - strict AA tokens tested in code;
  - an offline-only service worker.

### Later archived changes that changed the web UI (name, archive date, what they added)
- `2026-10-16-guard-digest-item-layout-css`: test-only. It extended the CSS structure guards in `tokens.test.ts` to all owned stylesheets; no CSS change.
- `2026-10-16-improve-single-item-topics` (Digest view and Latest): one row per item on wide windows; the long/short item widths and the 140-character threshold were removed. Placement is scoped above 1100 px (`016abfd`, `1b99faa`).
- `2026-10-16-show-latest-digest-on-home` (Latest):
  - `/` shows the newest digest with a run bar, and the digest is replaced in place after a run;
  - "View digest" was removed;
  - no rail when a digest is shown;
  - the nav item was renamed "Latest";
  - `DigestArticle` was extracted and shared with DigestView (`9f961bb`, `4f4a30d`, `7abab91`).
- `2026-10-18-add-browser-tab-icon` (all): `index.html` declares `icon.svg` and `icon-192.png`.
- `2026-10-18-improve-feed-discovery-errors` (Sources): HTTP-status-specific preview errors and "feed temporarily unavailable".
- `2026-10-18-show-attention-sources-after-run` (Latest): after a run, only failed or possible-gap sources are listed, under "Needs attention".
- `2026-10-19-add-item-images` (Digest, Latest, Settings): chosen images under summaries; the Settings switch "Show images from source sites".
- `2026-10-19-add-linked-pages-and-author-replies` (Digest, Latest): the "Also read" line and linked-page progress in the run.
- `2026-10-19-cover-error-bound-and-run-bar-test-gaps`: tests only.
- `2026-10-19-polish-titles-ci-and-offline-icon` (offline page): an inline `data:` SVG icon.
- `2026-10-20-fix-flaky-frontend-tests`: tests only (`waitFor`, title reset in setup).
- `2026-10-24-add-browser-extension` (Settings, Sources, Latest):
  - the Settings group "Browser extension";
  - the "Saved from browser" source kind, with "N pages waiting";
  - capture sources excluded from the counts on Latest.
- `2026-11-03-add-x-accounts` (Sources, Settings, Latest):
  - the X kind and the in-place X token form on Sources;
  - the Settings "X accounts" group with "Delete all X data";
  - X read counts in the run results.
- `2026-11-03-wrap-long-titles` (all): `overflow-wrap: anywhere` on `.app`; the Sources method line is wrapped in a span.
- `2026-11-08-save-model-after-test` (Settings): a successful test auto-saves, and model choices save in order.
- `2026-11-15-fix-focus-and-result-messages` (Settings, Sources, Latest):
  - the partial-save message;
  - busy Generate uses `aria-disabled`;
  - focus targets after in-place changes;
  - status regions present before their messages.
- `2026-11-18-fix-source-preview-and-image-hosts` (Sources, Digest): busy Preview, "Loading the preview…", stale answers ignored; local-network image addresses filtered.
- `2026-11-21-improve-context-pass-speed-and-progress` (Latest): the sources total fixed at the run's start; the linked-page progress line from the start of the context pass.
- `2026-11-22-improve-digest-image-captions` (Digest): a visible `figcaption` under each image, read once by assistive technology; formula images excluded.
- `2026-11-22-improve-small-icon-legibility` (PWA assets): all icon files redrawn on a 16 px grid.
- `2026-11-24-add-anthropic-provider` (Settings): the Provider select (OpenAI-compatible / Anthropic).
- `2026-11-24-add-bilibili-sources` (Sources, Latest): the Bilibili kind, badge, icon, space address, the "No subtitles from RSSHub" reason, and the rail count.
- `2026-11-25-add-link-depth-setting` (Settings): the "Linked pages" select (Off/Shallow/Normal) and its note.
- `2026-11-25-add-reasoning-setting` (Settings, Latest): the Reasoning select; `reasoning_rejected` counted as a configuration error ("Check settings").
- `2026-11-25-improve-topic-grouping`: no frontend commit. Its `design.md:22` cites `DigestArticle.tsx` only to describe the index; the change is in the grouping prompt and limits.
- `2026-11-26-add-deep-link-level` (Settings): the "Deep" option and the Deep numbers in the note.
- `2026-11-26-add-item-bookmarks-and-feedback` (Digest, Latest, History, new Bookmarks screen): Bookmark, Like, and Feedback controls with the feedback panel; the `/bookmarks` route linked from History; History marked current there.
- `2026-11-27-add-top-items-limit` (Settings, Digest, Latest): the "Items to show" select; the limited reading line with "Show all M" / "Show the N most important".
- `2026-10-21-refuse-cross-site-writes` and `2026-11-03-refuse-framing` mention frontend paths in their documents, but have no frontend commit. `frontend/src/api/client.ts` was last changed on 2026-10-18 (`4ff7056`). Both are backend changes: refusing cross-site writes, and framing headers.
- `git log --no-merges -- frontend/src frontend/public frontend/index.html` lists 142 commits from 2026-10-02 to 2026-11-27. Since 2026-10-06 ("Port C7 design tokens and layout foundation", `a50b92c`) the stylesheets have been edited incrementally; no change since the redesign has replaced the token set or the grid.

---

## 9. Tests

### Setup
- vitest with the `jsdom` environment and the setup file `./src/test/setup.ts`. `TZ=America/Los_Angeles` is pinned in the config (`frontend/vite.config.ts:11-16`).
- `setup.ts` (`frontend/src/test/setup.ts:1-16`):
  - registers the `@testing-library/jest-dom/vitest` matchers and `vitest-axe/extend-expect`;
  - resets `document.title` before each test and runs `cleanup` after each;
  - stubs `HTMLCanvasElement.prototype.getContext` for axe;
  - throws if the time zone is not `America/Los_Angeles`.
- `accessibility.ts`: axe without `color-contrast` (§5).
- `limitedDigest.ts`: a fixture digest No. 7 with three topics, 8 topic items of mixed importance, and 2 Creator updates; plus `unrated()` (`frontend/src/test/limitedDigest.ts:1-32`).
- Dev dependencies (`frontend/package.json:16-28`):
  - `@testing-library/jest-dom` ^6, `@testing-library/react` ^16;
  - `vitest` ^4.1.12, `jsdom` ^26, `axe-core` ^4.14, `vitest-axe` ^0.1.0;
  - `vite` ^8.3.5, `typescript` ^7.0.2, `@vitejs/plugin-react` ^6.1.1.
- CI (`.github/workflows/ci.yml:29-46`): the frontend job runs `npm ci`, `npm test -- --run`, and `npm run build`. `build` is `tsc --noEmit && vite build` (`package.json:8`).

### Test files and declaration counts
- Counts are lines starting with `it(`/`test(` and with `it.each`. `it.each` expands to several tests at run time.
- `node_modules` is absent in the worktree, so the suite was not run here. The last recorded run is **400 tests in 16 files**, after the #9 review commit (`docs/process/test-report-add-top-items-limit.md:314`). The final Droid run before that commit recorded 399 (`test-report-add-top-items-limit.md:250-251`).

| File | Lines | `it(` | `it.each` | `describe` |
|---|---|---|---|---|
| `frontend/src/pages/Settings.test.tsx` | 1556 | 80 | 3 | 8 (items to show, linked pages, model settings, results and focus, saving after a model test, reasoning, saving model choices, X accounts) |
| `frontend/src/pages/Home.test.tsx` | 1448 | 55 | 18 | 0 |
| `frontend/src/pages/Sources.test.tsx` | 750 | 29 | 5 | 1 |
| `frontend/src/components/DigestArticle.test.tsx` | 544 | 34 | 0 | 0 |
| `frontend/src/pages/DigestView.test.tsx` | 438 | 17 | 3 | 0 |
| `frontend/src/styles/tokens.test.ts` | 381 | 19 | 1 | 1 |
| `frontend/src/install.test.ts` | 237 | 7 | 0 | 1 |
| `frontend/src/pages/Bookmarks.test.tsx` | 133 | 6 | 0 | 0 |
| `frontend/src/sw.test.ts` | 128 | 6 | 0 | 1 |
| `frontend/src/components/ui.test.tsx` | 94 | 8 | 0 | 1 |
| `frontend/src/App.test.tsx` | 84 | 6 | 1 | 1 |
| `frontend/src/pages/History.test.tsx` | 64 | 2 | 1 | 0 |
| `frontend/src/components/lang.test.ts` | 42 | 1 | 4 | 0 |
| `frontend/src/components/topItems.test.ts` | 36 | 4 | 0 | 0 |
| `frontend/src/components/format.test.ts` | 11 | 2 | 0 | 0 |
| `frontend/src/test/setup.test.ts` | 9 | 2 | 0 | 0 |

- Tests select by role and text (for example `getByRole('navigation', { name: 'Main' })`, `App.test.tsx:36`). jsdom does no layout, so the CSS-dependent requirements (breakpoints, widths, the 40/80 characters per line, no horizontal scroll) are covered by the CSS-parsing tests in `tokens.test.ts` and by the live checks recorded in each change's test report, not by DOM tests.
- Python checks under `frontend/scripts/`:
  - `test_check_style_coverage.py` (45 lines);
  - `test_review_report.py` (42 lines), which asserts content of `docs/process/test-report-redesign-ui-ux.md` (`test_review_report.py:5-15`).

---

## Not covered
- Rendered appearance is described from the CSS here; the screenshots in `screenshots/before/` and `research.md` show it.
- The browser extension popup UI (`extension/`) is out of scope.
