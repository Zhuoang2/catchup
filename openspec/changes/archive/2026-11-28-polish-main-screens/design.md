# Design

## Context

- **Request.** Issue #11: prototype the main screens with AI tools, review them, then polish, and keep the iterations as the course's UI/UX prototyping evidence.
- **Inputs in this folder.**
  - `research.md`: the screens today, with 36 screenshots in `screenshots/before/` taken from invented demo data (`demo/`).
  - `ui-inventory.md`: the UI code, with `path:line` references.
  - `design-review-current.md`: an independent review with the `design:design-critique` and `design:accessibility-review` skills (18 UX and 7 accessibility findings), and Claude Code's verification of each (none rejected).
  - `prototypes/p1/` and `prototypes/p2/`: the two proposals as CSS and JavaScript injected into the running app; their screenshots are in `screenshots/p1/`, `screenshots/p2/`, and `screenshots/compare/`.
- **Choice.** On 2026-11-28 the user chose Proposal 1, polish inside the C7 system, with U1–U7 as recommended. This document is that plan; Proposal 2 is recorded under "Alternatives considered".
- **Where the code is.**
  - Latest: `frontend/src/pages/Home.tsx`. The run bar is built at `:256-286`, the Generate screen at `:287-344`, run states in `RunStateContent` (`:65-129`) and `SourceChecks` (`:35-52`), and the status text at `:246-252`. Home already loads `/sources` (`:166`), but its `Source` type keeps only `kind` (`:23`).
  - Digests: `frontend/src/components/DigestArticle.tsx` (head `:226-241`, index `:243-251`, topics `:253-261`, Creator updates `:262-280`, item content `:178-202`, item actions `:113-153`), shared by Latest and `frontend/src/pages/DigestView.tsx`, and by `frontend/src/pages/Bookmarks.tsx` for item content and actions.
  - Sources: `frontend/src/pages/Sources.tsx` (status `:104-117`, preview and X token flow `:177-239`, rows `:312-334`, rail `:336-348`); the list API is `list_sources` in `backend/src/catchup/api/sources.py:329-351`, which already reads each source's latest `SourceCheck`.
  - Settings: `frontend/src/pages/Settings.tsx` (`SettingsSection` `:42-49`, X handlers `:165-198`, browser handlers `:244-252`, the page `:410-597`).
  - History: `frontend/src/pages/History.tsx`.
  - Styles: `frontend/src/styles/layout.css` (compact header `:51-54`, the 640 px rules `:71-82`) and `components.css` (small caps `:9`, chips and badges `:44-49`, buttons `:17-28`, index count `:112`, source rows `:152-160`).
- **Specs beyond `user-interface`.** `model-settings` "Choose reasoning in Settings" fixes the Reasoning hint's text (`openspec/specs/model-settings/spec.md:329`), and `x-accounts` "Preview an X account" requires the page to report "X token needed" (`openspec/specs/x-accounts/spec.md:73,86`). Both get a delta here (D6, D7).
- **Tests that pin text this change alters.** Listed per group in `tasks.md`. The largest are `frontend/src/pages/Home.test.tsx` (result lines, "Check your", the compact "Sources" label), `Sources.test.tsx` (the X token flow), `Settings.test.tsx` (step numbers, X buttons, Disconnect), `DigestArticle.test.tsx` and `DigestView.test.tsx` ("Rated good", index counts, "← All digests").

## Goals / Non-Goals

**Goals:**
- Address every confirmed finding of `design-review-current.md`, except those listed under D10 with a reason.
- Acceptance targets, measured on the demo instance with `demo/measure.mjs` (today → Proposal 1 prototype):
  - the first topic of the newest digest starts within 450 px of the top in a 1440×900 window (562 → 430 px);
  - the first item title starts within 844 px in a 390×844 phone window (922 → 665 px);
  - no screen scrolls horizontally at 320 px.
- Keep the C7 look: tokens, grid, fonts, rules, small caps for labels.
- Keep the evidence: before and after screenshots, the review, and both prototypes.

**Non-Goals:**
- New features, a new use for likes (U7), and the browser extension's popup.
- A manual theme switch, web fonts, or UI libraries (October non-goals).
- Changes to how runs collect, summarize, group, or deliver items; no migration.

## Decisions

### D1. Latest: masthead and run bar (U1; UX-1)
- The compact masthead applies on Latest whenever it shows a digest. The rules at `layout.css:51-54` apply to `.app[data-screen="digest"]` and to `.app[data-screen="latest"]:has(.page-digest)`. The markup does not change: the date line is still rendered and hidden by CSS, as on a saved digest. The Generate screen keeps the full masthead.
- In the run bar, Generate, "Set up your model", and "Add sources" use the normal button size, not `lg` (`Home.tsx:260,264,269-270`). The Generate screen keeps `lg`.
- Less space above and below the run bar, as in the prototype (added in fix round 1: without it the first topic started at 455 px): `layout.css` gains `.app[data-screen="latest"]:has(.page-digest) .app-main { padding-top: 1.1rem; }` after the compact masthead rules, and the `.run-bar` rule in `components.css` changes `padding-bottom: 1rem` to `padding-bottom: .8rem`. A saved digest's page keeps its spacing.

### D2. Run results and sources that need attention (U2; UX-2, UX-3, UX-4, A11Y-2, A11Y-6)
- **Result line after a saved digest.** Compact: "Digest No. <digest_id> is ready · <saved items> · <tokens>", where `<saved items>` is today's `savedItems(run)` and `<tokens>` is `tokenTotals`. The source count is no longer in this line. Non-compact (the Generate screen before the first digest appears): the title "Digest No. <digest_id> is ready" and the meta "<saved items> · <tokens>". A succeeded run without a `digest_id` (the server always sets one; older test fixtures do not) keeps the title "Your digest is ready", and the compact line then starts "Your digest is ready · ".
- **No new content.** As today, "No new content · Nothing new since your last digest · <tokens>". When the run has at least one source check and every check's status is `failed`, the details read "None of your N sources could be checked" (N = the number of checks), or "Your source could not be checked" when N is 1, in place of "Nothing new since your last digest". A rate-limited check has the status `failed`, so a run whose every check was rate limited also reads this way: none of those checks happened.
- **Grouped errors.** In the attention list, failed checks that are not rate limited and have the same non-empty `error` text form one entry when there are two or more of them: the source titles joined with ", " as the entry's title, one "Failed" chip, and the error once. The entry sits where its first source would. Every other check keeps its own entry.
- **Possible gap.** An entry with a possible gap adds the line "Older items may have dropped off the feed between checks." (`span.check-note`, muted, not the error color). The chip keeps its `title`.
- **X fix link.** Home's `Source` type becomes `{ id: number; kind: string }`. A failed entry that is not rate limited and whose source (by `source_id`) is an X account adds a link "Check the X token in Settings" to `/settings`, after the error. A rate-limited X account shows "Rate limited · try later" without the link, as on Sources (D6). In a grouped entry the link appears once.
- **During a run.** The progress label and stepper do not change. The list shows only the checks that need attention so far (failed, rate limited, or possible gap) under the label "Needs attention", when there are any. It is followed by a `<details>` with the summary "Show every source (N)", where N is the number of checks so far, which lists every check with its outcome, as today's list does: its chips and its error, without the X fix link and the possible-gap line, which the list above already shows. Nothing is shown before the first check. The non-compact run card on the Generate screen follows the same rule.
- **Status region** (`Home.tsx:246-252`):
  - succeeded: "Digest ready: <saved items>", plus " · 1 source needs attention" or " · N sources need attention" when N attention entries were found (counted per source, not per grouped entry);
  - no new content: "No new content", plus the same suffix; when every check failed, "No new content. None of your N sources could be checked." (or "No new content. Your source could not be checked."), without the suffix;
  - other states: unchanged.

### D3. First run and no sources (UX-11)
- **First run.** The Generate screen's title becomes "Set up CatchUp", with the lede "CatchUp checks the sources you follow and summarizes what is new with your own AI model." The info alert "Set up your model first." (`Home.tsx:318-320`) is removed; the rail's "Getting started" steps remain the only guidance block.
- **No sources yet.** The title becomes "Add your first sources", with the lede "Add a blog, podcast, channel, or profile you follow. Each digest then covers what is new since the previous one." The rail shows "Getting started" instead of "Your sources": step 1 reads "Set up your model" with a check icon and a visually hidden " (done)", and is not a link; steps 2 and 3 are as on first run.
- **Ready, no digest yet.** The title stays "Generate digest". The lede becomes "Check your N sources and summarize what is new.", or "Check your sources and summarize what is new." while the list is unknown.
- Document titles and the primary actions do not change.

### D4. Digest head, index, and items (UX-1, UX-8, UX-9, UX-15, UX-17)
- **Meta row.** `DigestArticle` wraps `p.digest-meta` and the limit block in `div.digest-meta-row` (flex, wrapping, baseline-aligned). The limit's texts, its button, its `id="digest-limit-note"`, and its behavior do not change.
- **Index counts.** `.toc-count` is shown (`components.css:112` loses `display: none`), in `--subtle`. For a topic, it reads the number of shown items, or "N of M" when the topic shows N of its M items. Creator updates keep their count.
- **Trimmed topics.** A topic that shows fewer than its items ends with `p.topic-more`, the last child of its `section.topic`, after `.items`: "1 more item in this topic is hidden." or "N more items in this topic are hidden.". `layout.css` places it in the items' columns with `.topic > .topic-more { grid-column: 4 / -1; }`; the rule at 900 px and below already stacks it.
- **Phone index.** A hook `useNarrowWindow()` (new, `frontend/src/components/useNarrowWindow.ts`) returns `window.matchMedia('(max-width: 640px)').matches` and follows its `change` events, subscribing with `addEventListener('change', …)` only when the list has it; without `matchMedia` it returns false. When it is true and the index is shown, the index's list sits in a `<details className="toc-fold">` whose `<summary className="toc-title">` reads "In this digest · N sections" (N = topics shown plus Creator updates), closed by default. Otherwise the index is as today.
- **Item actions.** In `.item-actions`, ghost buttons get a 1 px `--border` border at rest. Pressed toggles keep the check mark and get `--border-strong`. Feedback with `aria-expanded="true"` looks pressed (`--border-strong` and `--hover`). The rating label becomes "Rated: Good" or "Rated: Poor" (`DigestArticle.tsx:125`). Spacing keeps the three buttons on one line in the 1440 px item column; the rating label may wrap below them. The live check measures it.
- **Creator updates heading.** `.creator > .creator-title` gets the topic-title face: `font: 600 1.45rem/1.3 var(--font-heading)`.
- **Native controls.** `base.css` declares `color-scheme: light dark` on `html`, and `accent-color: var(--accent)` on `.app`.

### D5. Chinese item titles and source names (U4; A11Y-1)
- `textLang(text: string): 'zh' | undefined` in `frontend/src/components/lang.ts` returns `'zh'` when the text has no Hiragana or Katakana and has more Han characters than Latin letters (Unicode script properties `\p{Script=Han}`, `\p{Script=Latin}`, `\p{Script=Hiragana}`, `\p{Script=Katakana}`); otherwise `undefined`.
- It sets `lang` on a span around the text only, never on an element that also holds English screen-reader text such as " (opens the original)":
  - `ItemContent`: the source name, and the title text inside the title link;
  - Creator updates: each group's source name, and each item's title text;
  - the run's check entries on Latest: each source title (in a grouped entry, each name);
  - Sources rows: the title text.
- Generated text keeps `digestLang` (topic titles, overviews, summaries, captions, index entries).

### D6. Sources (U3; UX-3, UX-7, UX-10, UX-13, UX-16, A11Y-4, A11Y-6)
- **API.** `list_sources` adds `"last_error"`: the latest check's `error` when its status is `failed` and `is_rate_limited(last)` is false; otherwise `None`, including sources never checked. No other field changes.
- **Rows.**
  - The `Source` type gains `last_error: string | null`.
  - Under the address, a failed row that is not rate limited and has a `last_error` shows `p.source-error`: "Last check: <last_error>". For an X account, a link "Check the X token in Settings" to `/settings` follows.
  - A row with a possible gap shows `p.source-note`: "Older items may have dropped off the feed between checks."
  - The kind badge in a row reads as quiet text: no tint, no small caps, no icon; the row's icon tile stays. The markup keeps `KindBadge`; `components.css` restyles `.source-title .badge-kind` (no background or padding, `font-variant-caps: normal`) and hides its `.icon`. The preview card's badge does not change.
  - Status chips lose small caps everywhere (`.chip` leaves the rule at `components.css:9`).
  - A row's Delete is a ghost button in `--muted` that turns `--error` on hover and on keyboard focus; the confirmation's Delete stays danger-solid. The hover rule keeps `:not(:disabled):not([aria-disabled="true"])`, as every button hover rule must (`tokens.test.ts`, `does not restyle disabled buttons on hover`), and the `:focus-visible` rule is separate: `.source-row .btn-danger { color: var(--muted) !important; }`, `.source-row .btn-danger:not(:disabled):not([aria-disabled="true"]):hover { color: var(--error) !important; }`, and `.source-row .btn-danger:focus-visible { color: var(--error) !important; }`.
- **X token flow.** When a preview answers `x_token_required`:
  - the address gets no field error and is not marked invalid;
  - the token form opens with `p#source-x-token-notice`: "Following X accounts needs your own X API token. Reads are billed to your X developer account.", listed first in the token field's `aria-describedby`;
  - focus moves to the token field;
  - Preview is secondary while the form is open (`variant={preview || needsXToken ? 'secondary' : 'primary'}`).

  Other errors, and errors after "Save and preview", are unchanged. The API's message stays "X token needed." (the extension popup shows it); `x-accounts` "Preview an X account" now words the reason as a need, so the page may show it as this notice.
- **Phone layout.** The rules in `@container (max-width: 640px)` for the status and the time use `.source-row .source-status` and `.source-row .source-time`, so they win over `components.css:158-159`.
- **Supported kinds.** The rail list gains "X accounts — with your own X API token", after the Bluesky line. The empty state's examples gain "An X account".

### D7. Settings (U6; UX-5, UX-6, A11Y-3, A11Y-5)
- **Groups.**
  - `SettingsSection` gets optional `number` and `level` (2 or 3) props.
  - Steps 1–3 stay numbered `h2` sections.
  - The Browser extension and X accounts sections are rendered inside `section.settings-optional`, which starts with an `h2` "Optional connections" and the line "These act as soon as you use them. Save does not include them." Their headings become unnumbered `h3`s, without "Step N: ".
  - The wrapper spans the page grid as a subgrid (`.page-settings > .settings-optional { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; }`), so its sections keep the title and content columns. Its heading and line span the full width (`.settings-optional > h2, .settings-optional > p { grid-column: 1 / -1; }`), and at 900 px and below they stack like the sections' children.
  - The "Connected browsers" heading becomes an `h4`, under the Browser extension `h3`.
- **What saves when** (with the `model-settings` delta).
  - The Model select gets `p#model-hint`, in its `aria-describedby`. The Reasoning hint keeps its sentence and adds a second one. Both say "Saved as soon as you choose." while a choice would be saved right away, and "Saved by the next successful test or by Save." otherwise. A choice is saved right away while no new key is typed and the provider and base URL are the saved ones (`Settings.tsx:335`), and for Reasoning also while a model is saved (`:345`).
  - The save bar shows "Saves the Model provider, Digest, and YouTube settings." next to Save.
- **X buttons.**
  - "Test X token" shows when a token is saved or the field has text, because Test also checks a typed token (`Settings.tsx:179-187`).
  - "Remove X token" shows only when a token is saved. It opens an inline confirmation: "Remove the X token? X accounts are not checked until you save a token again." with danger-solid "Remove X token" and ghost "Cancel".
  - Focus: Remove → Cancel; Cancel → "Remove X token"; after the removal → the X token field.
  - "Delete all X data" is unchanged.
- **Disconnect.**
  - Disconnect turns that browser's row into a confirmation (`role="group"`, `aria-label="Confirm disconnection"`): "Disconnect <name>? The extension stops working until you connect it again." with danger-solid "Disconnect" and ghost "Cancel".
  - Focus: Disconnect → Cancel; Cancel → that browser's Disconnect; after it succeeds → the "Connected browsers" heading, as today.
- **Browser list.** Each row is the name, then the line "Connected <date> · last used <date>" (or "· never used"), then Disconnect. With no browser, the list area says "No browser connected yet."
- **Button width.** A button that is a direct child of a settings section sits at the start of its column (`justify-self: start`), so "Delete all X data" is as wide as its label.
- **Spending limit.** The note reads "X API reads are billed to your X developer account, and you can set a spending limit in the X console. See how to set a spending limit." The link is "how to set a spending limit" and keeps its README target.

### D8. History, Bookmarks, and links back (U5; UX-12, UX-16)
- **History.** History also requests `/bookmarks`, after `/digests` and independently of it: a failure only hides the new box. Its rail gains a "Bookmarks" box after "Archive":
  - with bookmarks: the count in `.rail-big`, "bookmarked item" or "bookmarked items" in `.rail-meta`, and a link "Open Bookmarks" to `/bookmarks`;
  - with none: "Bookmark an item in a digest to keep it here." and the same link.

  The "Bookmarks" link under the lede stays.
- **Bookmarks.** The lede becomes "Items you bookmarked, most recently bookmarked first. They stay when their source is deleted." The back link becomes "← History". The empty state gets an icon: a new `bookmark` icon in `Icon.tsx` (`<path d="M6 4h12v16l-6-4-6 4z"/>`).
- **Saved digests.** DigestView's back links read "← History" (`DigestView.tsx:36,40`).

### D9. Decisions for the user (settled at the choice of Proposal 1)
- **U1:** the compact masthead on Latest whenever it shows a digest (D1).
- **U2:** during a run, only the sources that need attention, with "Show every source (N)" (D2).
- **U3:** the last check's error on Sources, from `GET /api/sources` (D6).
- **U4:** `lang="zh"` for item titles and source names that are mostly Han characters without kana (D5). This reverses the October decision that item titles carry no `lang` (`openspec/changes/archive/2026-10-14-redesign-ui-ux/design.md`, D4) for these strings only.
- **U5:** Bookmarks in History's side information, and "← History" (D8). The navigation keeps four items.
- **U6:** inline confirmation for Disconnect and for Remove X token (D7).
- **U7:** no new use for likes. Ratings keep feeding the summary-quality evaluation (#10).

### D10. Not changed, and why
- **UX-14, long lines from 901 to 1100 px.** Capping the summary width contradicts "Digest reading layout", which requires every summary at 900 px and wider to end at the content's right edge. The finding is low and the target AAA; a later change can revisit it with the user.
- **Linked pages and Items to show notes (UX-18).** "Choose linked pages in Settings" and "Choose how many items a digest shows" fix their content, and a disclosure would hide that content from the field's description. They stay as they are.
- **"Your sources 9" against "8 sources" (UX-18).** The built-in "Saved from browser" row is a listed source; only its count differs. Left as is.
- **Changed from the prototype.**
  - "Skip Shorts" is not disabled while caption fetching is off, because Shorts are skipped before captions are considered (`backend/src/catchup/digest/runner.py:89-93`).
  - "Test X token" stays available for a typed token (D7).
  - The X token notice is read with the focused field instead of the error.
  - The run result keeps its token totals, which "Report model token usage" in `digest-generation` requires.
- **Not verifiable on the demo instance, unchanged by this plan:** a configuration-error run, a source preview card, images, a Creator-updates-only digest. The review after implementation checks them with added demo data.

## Alternatives considered
- **Proposal 2, a reading-first restructure** (`prototypes/p2/`): a sticky side column on digests with the run, the limit, and the index; topic titles above their items; icon-only item actions; Settings tabs with a Save per tab; Sources as a table without the feed address; the compact masthead everywhere. It starts reading higher on wide windows (215 px against 430 px) and shortens Settings to one group at a time. Rejected for now: it leaves the C7 broadsheet the user chose in October, icon-only actions lose their visible labels and their tooltips do not work on touch, tabs hide settings and split Save into four, the table drops the full feed address that "Sources show their kind and confirm deletion inline" requires, the phone gains less than Proposal 1 (711 px against 665 px), and about 15 requirements and most of the two largest test files would change five days before the freeze.
- **Shortening the Settings notes behind "Limits"** (in the Proposal 1 prototype): see D10.

## Risks / Trade-offs
- **[Many existing tests change]** → Each group names the existing tests it may change and why; everything else stays. The review compares the changed assertions with the spec delta.
- **[`:has()` in the masthead rule]** → Supported by current Chrome, Edge, Safari, and Firefox. The build's CSS minifier wraps the selector list in `:is()`, so an older browser drops only the Latest part and keeps the saved digest's compact masthead. jsdom does not apply CSS, so the rule is pinned by a CSS structure test and checked live, including the switch from "Loading…" (full masthead) to the digest (compact).
- **[`matchMedia` versus the container query]** → `.app` is the container and spans the window, so 640 px of window equals 640 px of container, apart from a scrollbar. The live check covers 390 px and 700 px.
- **[Grouped errors hide which source failed first]** → Every name stays in the entry; the error text is the same by construction.
- **[Script detection of Chinese]** → A title in Japanese kanji without kana would be marked Chinese; such titles are rare among the sources CatchUp follows, and they are read better than with the English voice.
- **[Wider Latest page at 1440]** → The compact masthead changes the main screen's first impression; the date stays in the digest's headline.

## Testing
- **Seams** (agreed for D-016's test-first rule):
  - `Home` with the mocked `request` of `Home.test.tsx`, for D1–D3;
  - `DigestArticle` and `DigestView` with their fixtures (`frontend/src/test/limitedDigest.ts`), for D4 and D5;
  - `textLang` in `lang.test.ts`;
  - `Sources` with its mocked `request`, for D6;
  - `Settings` with its mocked `request`, for D7;
  - `History` and `Bookmarks` with their mocks, for D8;
  - CSS structure tests in `frontend/src/styles/tokens.test.ts`, which read the stylesheets, for the rules jsdom cannot apply;
  - `backend/tests/test_sources_api.py` with its `client` fixture and `SourceCheck` rows, for the API field.
- **Every changed page test keeps or adds `expectAccessible`.**
- **Named mutations** are listed in `tasks.md`; each must fail the tests named for it.
- **Review (Claude Code):**
  - `/code-review high` on the diff and the spec sub-agent;
  - full checks;
  - `scripts/docker-smoke.sh`;
  - a live check on a fresh volume with the demo data (`demo/README.md`) on a port other than 8800: the measurements of "Goals" with `demo/measure.mjs`, the "after" screenshots with `demo/shoot.mjs` into `screenshots/after/`, a keyboard pass through the new confirmations and the phone index, and no horizontal scroll at 320 px.

## Rollout
- No migration. The API field is additive; the browser extension does not read the source list.
- The user's instance on port 8800 is not rebuilt unless the user asks.
- The release notes for 1.0.0 gain one line under "Reading", and the final report (#18) uses the after screenshots.
- To undo, revert the merge; no stored data changes.

## Measurements (demo data, `demo/measure.mjs`)

| | Today | Proposal 1 prototype | Proposal 2 prototype |
|---|---|---|---|
| First topic, 1440×900 | 562 px (62%) | 430 px (48%) | 215 px (24%) |
| First item title, 390×844 | 922 px | 665 px | 711 px |
| Latest page height at 1440 (15 items, 10 shown) | 2,696 px | 2,668 px | 2,934 px |
| Settings page height at 1440 | 2,334 px | 2,486 px | 997 px on the Model tab |
| Sources page height at 390 (9 rows) | 2,749 px | 2,065 px | 2,106 px |
