# Tasks

Implementer notes:
- **Read first.** Read `proposal.md`, `design.md` (Context, D1–D10, Testing), and the four spec deltas under `specs/`. `prototypes/p1/` shows the intended look as CSS and JavaScript injected into the running app; it is a reference, not code to copy. Where `design.md` and the prototype differ, `design.md` wins (D10 lists the differences). If something looks wrong or contradictory, stop and report instead of redesigning.
- **Work test-first with the `tdd` skill** (D-016). For each group, first write its tests, run them, and watch them fail as the task says. Then change the code. The seams are listed in design "Testing", and they count as agreed.
- **Test rules.**
  - No real network. Frontend tests use the mocked `request` and fixtures of each test file; the backend test uses the `client` fixture and `respx` as `backend/tests/test_sources_api.py` already does.
  - Change no existing test, except the ones a task names under "Existing tests that may change", and in those only the expected text, label, element, or list structure that the group's decision changes. Keep every other assertion, including `expectAccessible`. Name each changed existing test in the group's commit message and in the test report. Adding imports, fixtures, and small helpers to a test file is allowed.
  - CSS structure tests read the stylesheets with `readFileSync`, and use the helpers already in `frontend/src/styles/tokens.test.ts` (`layoutRules`, `properties`).
  - For each named mutation, apply it alone, run the named tests, record the result, and restore the code exactly. Compare with `git diff` after restoring.
- **Environment.**
  - Backend: run commands in `backend/` with `uv run --offline`, without installing new packages.
  - Frontend: use Node 22.17.1 with `export PATH="$HOME/.nvm/versions/node/v22.17.1/bin:$PATH"`. Then run `npm ci --offline --no-audit --no-fund` in `frontend/`, and again in `extension/`. Both install the locked packages from the local npm cache. If either fails, stop and report. Do not download packages, and do not change `package.json` or `package-lock.json`.
  - Prefix every OpenSpec command with `DO_NOT_TRACK=1`.
- **Out of scope:**
  - the backend except `list_sources` in `backend/src/catchup/api/sources.py` and its test (the API's "X token needed." message stays);
  - the extension, runs, collection, grouping, and the context pass;
  - "Linked pages" and "Items to show" notes in Settings, line length from 901 to 1100 px, and the "Your sources" count (design D10);
  - `prototypes/`, `demo/`, `screenshots/`, `research.md`, `ui-inventory.md`, and `design-review-current.md` in the change folder.
- **Do not edit** `proposal.md`, `design.md`, the spec deltas, `docs/process/decision-log.md`, or `docs/process/requirements-changes.md`. Claude Code wrote D-047 and the requirements row with the plan.
- **Do not** run `docker build`, `scripts/docker-smoke.sh`, `docker system prune`, or any other Docker command, and do not touch port 8800. Claude Code runs the Docker smoke, the live check, the measurements, and the after screenshots at review. Do not push, tag, or open a PR. Never write keys, tokens, or secrets anywhere.
- **Commits.** Commit after each task group.

## 1. Chinese text, the digest head, the index, and item actions (user-interface; design D4, D5)

- [x] 1.1 Write failing tests:
  - in `frontend/src/components/lang.test.ts`, `textLang marks text that is mostly Han characters, without kana, as Chinese` (new; "Chinese title in an English digest"), an `it.each` over these texts and results:
    - `旧城更新里的步行街实验` → `'zh'`;
    - `城市与设计` → `'zh'`;
    - `AI 工具与网页开发` → `'zh'`;
    - `Rust 2.0 发布` → `undefined`;
    - `AB 中文` → `undefined` (as many Latin letters as Han characters);
    - `東京の地下鉄` → `undefined` (kana);
    - `Field Notes` → `undefined`;
    - `''` → `undefined`;
  - in `frontend/src/components/DigestArticle.test.tsx`:
    - `marks Chinese item titles and source names without the screen-reader suffix` (new; "Chinese title in an English digest"). An English digest has one topic with the items "旧城更新里的步行街实验" from the source "城市与设计" and "Rust 2.0 发布" from the source "Field Notes", and one Creator update group "城市播客" with the item "第一集". Expect:
      - among the elements outside the item's buttons, the ones whose text is exactly "旧城更新里的步行街实验", "城市与设计", "城市播客", and "第一集" have `lang="zh"` (the Bookmark and Like buttons repeat the title in screen-reader text and are left out);
      - the element with " (opens the original)" inside the first title's link has no ancestor with `lang="zh"`;
      - the elements with the text "Rust 2.0 发布" and "Field Notes", outside the item's buttons, have no `lang` attribute and no ancestor inside the article with one;
    - `counts shown items in the index and says how many a trimmed topic hides` (new; "Limited digest", "Show all"). Use `limitedDigest` with `topItems={5}`. Expect:
      - the index entries read "Alpha 2", "Gamma 3 of 4", and "Creator updates 2" (link text, a space, then the `.toc-count` text);
      - the Gamma section's last element is a `p.topic-more` reading "1 more item in this topic is hidden.", and Alpha has no `.topic-more`;
      - after activating "Show all 8", there is no `.topic-more`, and the entries read "Alpha 2", "Beta 2", "Gamma 4", and "Creator updates 2";
    - `says "2 more items in this topic are hidden." for a topic that hides two` (new): `limitedDigest` with `topItems={3}` (A2, C1, and C2 are shown, so Gamma hides C3 and C4); the Gamma section's `.topic-more` reads "2 more items in this topic are hidden.";
    - `folds the index into one line in a narrow window` (new; "Index on a phone"). Stub `window.matchMedia` with `vi.stubGlobal`, with an object that has `matches`, `addEventListener`, and `removeEventListener`, so that `'(max-width: 640px)'` matches (jsdom has no `matchMedia`). Render `limitedDigest` without a limit. Expect:
      - the index holds a `details` element that is not open;
      - its `summary` reads "In this digest · 4 sections";
      - the four entry links are inside the `details`.

      Then, without the stub, no `summary` exists, and the index starts with "In this digest";
    - `puts the limit line in the meta row` (new): with `limitedDigest` and `topItems={5}`, `.digest-meta-row` contains both `.digest-meta` and `.digest-limit`.
  - in `frontend/src/styles/tokens.test.ts`:
    - `shows item action buttons with a border at rest, and Feedback pressed while open` (new; "Bookmark, like, and give feedback on digest items"). `components.css` has a rule for `.item-actions .btn-ghost` with `border: 1px solid var(--border)`, and a rule for `.item-actions .btn[aria-expanded="true"]` with `border-color: var(--border-strong)`;
    - `shows index counts` (new): no rule for `.toc-count` contains `display: none`;
    - `places the hidden-items line under the items` (new): `layoutRules(layout.css)` has `.topic > .topic-more` with `grid-column: 4 / -1` outside any container query;
    - `gives Creator updates the topic-title face` (new): a rule for `.creator > .creator-title` sets `font: 600 1.45rem/1.3 var(--font-heading)`;
    - `lets native controls follow the theme` (new): `base.css` sets `color-scheme: light dark` on `html`, and `accent-color: var(--accent)` on `.app`.

  Existing tests that may change, all in `DigestArticle.test.tsx`: `starts from the saved marks` and `saves rating and note together and returns focus to Feedback` ("Rated good" becomes "Rated: Good"), `shows the saved rating's own word` ("Rated poor" becomes "Rated: Poor"), and `shows only the most important items in their topics` (the index entry "Gamma 3" becomes "Gamma 3 of 4"). These are the only existing tests of this group that change.

  Verify: every new test fails (`textLang` does not exist; there are no `lang="zh"`, no visible counts, no `.topic-more`, no fold, and no `.digest-meta-row`; the CSS rules are missing), and the four changed tests fail on the old label or count.
- [x] 1.2 Implement design D4 and D5:
  - `textLang` in `frontend/src/components/lang.ts`;
  - `useNarrowWindow` in `frontend/src/components/useNarrowWindow.ts` (new);
  - in `frontend/src/components/DigestArticle.tsx`: the meta row, the index counts and fold, `.topic-more`, "Rated: Good" and "Rated: Poor", and `lang` spans in `ItemContent` and Creator updates;
  - the CSS in `frontend/src/styles/components.css` and `base.css`.

  Verify: the tests from 1.1 pass, and `npm test -- --run` passes in `frontend/`. Mutations L1–L3, I1–I4, and C1 each fail the tests named for them:
  - L1: `textLang` counts "at least as many" Han characters instead of "more" → `textLang marks…` (`AB 中文`);
  - L2: `textLang` ignores kana → `textLang marks…` (`東京の地下鉄`);
  - L3: `lang` moves from the title span to the title link → `marks Chinese item titles and source names without the screen-reader suffix`;
  - I1: the index count shows only the number of shown items → `counts shown items in the index…`;
  - I2: `.topic-more` counts the topic's items instead of the hidden ones → `counts shown items in the index…` and `says "2 more items…"`;
  - I3: `useNarrowWindow` always returns false → `folds the index into one line in a narrow window`;
  - I4: "Rated: Good" goes back to "Rated good" → `starts from the saved marks`;
  - C1: `.toc-count { display: none; }` comes back → `shows index counts`.

## 2. Latest: the masthead, the run bar, and run results (user-interface; design D1, D2)

- [x] 2.1 Write failing tests in `frontend/src/pages/Home.test.tsx`, with its mocked `request` and runs:
  - `names the new digest in the run result without a source count` (new; "Every source fine after a run"). A run that succeeded with `digest_id` 13, `digest_item_count` 16, `digest_update_count` 2, `sources_total` 3, `prompt_tokens` 1200, `completion_tokens` 300, and three checks with new items or no new items. Expect:
    - the run bar's `.result-meta` reads exactly "Digest No. 13 is ready · 16 items (14 summarized, 2 in Creator updates) · Tokens: 1,200 in / 300 out";
    - the run bar has no check list and no "Needs attention";
    - the status region reads "Digest ready: 16 items (14 summarized, 2 in Creator updates)";
  - `says that none of the sources could be checked when every check failed` (new; "No source could be checked"). A no-new-content run over a shown digest, with checks for "Alpha", "Beta", and "Gamma", all failed with "The source host could not be resolved.". Expect:
    - `.result-meta` reads "No new content · None of your 3 sources could be checked · Tokens: 0 in / 0 out";
    - exactly one `.check-row`, whose `.check-title` reads "Alpha, Beta, Gamma", and the error appears once;
    - the status region reads "No new content. None of your 3 sources could be checked.";
    - the digest stays shown;
  - `says "Your source could not be checked" for a single failed source` (new): the same with one check; `.result-meta` reads "No new content · Your source could not be checked · Tokens: 0 in / 0 out";
  - `keeps the usual no-new-content line when some checks succeeded` (new): checks "Alpha" failed with an error and "Beta" with no new items. `.result-meta` reads "No new content · Nothing new since your last digest · Tokens: 0 in / 0 out", and the status region reads "No new content · 1 source needs attention";
  - `groups sources that failed with the same error and explains a possible gap` (new; "Some sources need attention after a run"). A succeeded run with these checks:
    - "A" failed with "E1";
    - "B" failed with "E1";
    - "C" failed with "E2";
    - "D" new items with a possible gap.

    Expect, in order:
    - one entry "A, B" with "E1" once;
    - one entry "C" with "E2";
    - one entry "D" with "Possible gap" and "Older items may have dropped off the feed between checks.";
    - no link named "Check the X token in Settings";
    - the status region reads "Digest ready: … · 4 sources need attention", with the saved items in place of "…".

    A second case adds the checks "E" and "F", both failed and rate limited with the same error: they stay two entries, each "Rate limited · try later" without the error, and the status region reads "Digest ready: … · 6 sources need attention";
  - `links a failed X account to Settings` (new; "Failed X account"). `/sources` answers `[{ id: 5, kind: 'x' }, { id: 6, kind: 'feed' }]`. A no-new-content run has checks for source 5 ("@devrel") and source 6 ("Blog"), both failed with "X token needed". The single entry "@devrel, Blog" shows one link named "Check the X token in Settings", leading to `/settings`;
  - `lists only the sources that need attention during a run, with every source behind a disclosure` (new; "Every checked source shown during a run"). A collecting run has checks "A" with new items, "B" with no new items, and "C" with no new items and a possible gap. Expect:
    - "Needs attention" lists only "C";
    - a closed `details` whose `summary` reads "Show every source (3)" holds all three with their outcomes;
    - with only "A" and "B" checked, there is no "Needs attention", and the summary reads "Show every source (2)";
  - `marks Chinese source names in the run's checks` (new): a failed check for "城市与设计" with an error; its name is in an element with `lang="zh"`;
  - `uses normal-size actions in the run bar` (new): with a shown digest, the run bar's Generate has no `btn-lg` class; on the Generate screen, Generate has `btn-lg`.

  In `frontend/src/styles/tokens.test.ts`, add `gives Latest the compact masthead when it shows a digest` (new; "Same digest in both places"). `layoutRules(layout.css)` has rules whose selector lists include `.app[data-screen="latest"]:has(.page-digest) .app-header` (with `flex-direction: row`) and `.app[data-screen="latest"]:has(.page-digest) .masthead-line` (with `display: none`), each next to its `.app[data-screen="digest"]` counterpart.

  Existing tests that may change, only for the result line, the status text, the attention list and disclosure, or the label "Sources":
  - in `Home.test.tsx`:
    - `keeps every checked source under a compact Sources label while collecting` (the label reads "Needs attention"; the three checks are inside the "Show every source (3)" disclosure);
    - `keeps all three checks under Sources during a %s collecting run` (no "Sources" heading: "Needs attention" for the attention variant, none for the fine one; the three checks are inside the disclosure);
    - `shows %s progress and named source outcomes` (the names, "Failed", and "Possible gap" now appear in the attention list and in the disclosure; query them inside the "Needs attention" list);
    - `shows %s in the %s layout with %s` (succeeded rows: "Digest No. 4 is ready" in the compact layout, and the result line has no "3 sources");
    - `shows a saved result, held notes and checks without a new primary action` (the result line "Digest No. 4 is ready · 2 items (1 summarized, 1 in Creator updates) · Tokens: 10 in / 5 out");
    - `shows a pending first digest without an action, then handles %s` (the title "Digest No. 8 is ready"; no "· 3 sources");
    - `swaps the %s article after a run, retaining status and focus` (the status gains " · 2 sources need attention");
    - `announces %i saved items (%i summarized, %i in Creator updates)` (the status gains " · 2 sources need attention"; the result line reads "Digest No. 8 is ready · <saved items> · Tokens…");
    - `shows no primary action after a no-new-content run, with rate limit and held counts` ("Nothing new since your last digest" becomes "Your source could not be checked", because its only check failed with a rate limit);
  - in `frontend/src/App.test.tsx`, `keeps the full masthead and current Latest navigation on the main screen` is renamed `keeps the masthead date in the markup and current Latest navigation on the main screen`; its assertions stay.

  Every other existing test of `Home.test.tsx` and `tokens.test.ts` passes unchanged; if one fails, stop and report.

  Verify: every new test fails.
- [x] 2.2 Implement design D1 and D2 in `frontend/src/pages/Home.tsx` and the CSS in `frontend/src/styles/layout.css` and `components.css`.

  Verify: the tests from 2.1 pass, and `npm test -- --run` passes in `frontend/`. Mutations G1–G7 and M1 each fail the tests named for them:
  - G1: grouping ignores the error text and groups every failed check → `groups sources that failed with the same error…`;
  - G2: "none could be checked" uses "some check failed" instead of "every check failed" → `keeps the usual no-new-content line when some checks succeeded`;
  - G3: the X link is shown for every failed entry → `groups sources that failed with the same error…`;
  - G4: during a run, the attention list leaves out a possible gap → `lists only the sources that need attention during a run…`;
  - G5: the status suffix counts entries instead of sources → `groups sources that failed with the same error…` (it would say 3);
  - G6: the success line keeps " · 3 sources" → `names the new digest in the run result without a source count`;
  - G7: grouping also groups rate-limited checks → `groups sources that failed with the same error…` (the "E" and "F" checks);
  - M1: the `:has(.page-digest)` selectors are removed → `gives Latest the compact masthead when it shows a digest`.

## 3. First run and no sources (user-interface; design D3)

- [x] 3.1 Write failing tests in `frontend/src/pages/Home.test.tsx`:
  - `titles the first run "Set up CatchUp" with one guidance block` (new; "First run"). With no model and no digest, expect:
    - the `h1` reads "Set up CatchUp";
    - the lede reads "CatchUp checks the sources you follow and summarizes what is new with your own AI model.";
    - no element contains "Set up your model first.";
    - the rail's "Getting started" list has the links "Set up your model" and "Add a few sources";
  - `titles the no-sources state and marks the model step done` (new; "Model set up, no source yet"). With a model, `/sources` answering `[]`, and no digest, expect:
    - the `h1` reads "Add your first sources";
    - the lede reads "Add a blog, podcast, channel, or profile you follow. Each digest then covers what is new since the previous one.";
    - the rail has "Getting started" and no "Your sources";
    - its first step reads "Set up your model (done)" and is not a link;
    - "Add a few sources" is a link to `/sources`;
  - `words the ready lede without a last digest` (new): with three sources and no digest, the lede reads "Check your 3 sources and summarize what is new."; when `/sources` fails, it reads "Check your sources and summarize what is new.".

  Existing tests that may change, only for the title, the lede, the removed alert, or the rail, all in `Home.test.tsx`:
  - `keeps saved pages out of visible source counts but allows capture-only runs` (the lede);
  - `does not invent source counts when the source list cannot be read` (the lede);
  - `puts model setup first with a visible disabled Generate and a state-aware rail: %s` (the removed alert held the only "Add sources" link on first run, so expect `queryByRole('link', { name: 'Add sources' })` to be null there).

  Verify: the new tests fail.
- [x] 3.2 Implement design D3 in `frontend/src/pages/Home.tsx`.

  Verify: the tests pass, and `npm test -- --run` passes in `frontend/`. Mutations F1 and F2 each fail the tests named for them:
  - F1: the no-sources rail shows "Your sources" again → `titles the no-sources state…`;
  - F2: the first-run alert comes back → `titles the first run "Set up CatchUp"…`.

## 4. Sources and the last check's error (source-management, user-interface; design D5, D6)

- [x] 4.1 Write failing tests:
  - in `backend/tests/test_sources_api.py`, `test_source_list_exposes_last_check_error` (new; "Last check failed", "Last check rate limited or fine"). Follow `test_source_list_exposes_check_rate_limit`, parametrized over `(status, http_status, error, expected)`:
    - `("failed", 503, "The source could not be fetched.", "The source could not be fetched.")`;
    - `("failed", 429, "The source is rate limiting requests. Try again later.", None)`;
    - `("new_items", 200, None, None)`.

    After adding the `SourceCheck`, `client.get("/api/sources").json()[0]["last_error"] == expected`;
  - in `frontend/src/pages/Sources.test.tsx`:
    - `shows the last check's error, with a Settings link for an X account` (new; "Failed source shows why"). The list has a website feed that failed with `last_error` "The source could not be fetched." and an X account that failed with `last_error` "X token needed". Expect:
      - the feed's row reads "Last check: The source could not be fetched." and has no link named "Check the X token in Settings";
      - the X row reads "Last check: X token needed" and has that link, leading to `/settings`;
      - a failed row without `last_error` shows no "Last check:";
    - `explains a possible gap in the row` (new; "Possible gap explained"): a row with `possible_gap` reads "Older items may have dropped off the feed between checks.";
    - `asks for an X token without marking the address invalid` (new; "Token asked in place", "X token asked for"). The preview rejects with `x_token_required`. Expect:
      - the address has no `aria-invalid`, and no alert contains "X token needed.";
      - the token form starts with "Following X accounts needs your own X API token. Reads are billed to your X developer account.";
      - the token field has focus, and its `aria-describedby` starts with `source-x-token-notice`;
      - Preview has the class `btn-secondary`, and "Save and preview" has `btn-primary`;
      - the page passes `expectAccessible`;
    - `marks a Chinese source title` (new): a source titled "城市与设计"; its title text is in an element with `lang="zh"`;
    - `lists X accounts among the supported kinds` (new): the rail lists "X accounts — with your own X API token", and with no sources, the examples include "An X account";
  - in `frontend/src/styles/tokens.test.ts`:
    - `lets the phone rules for source status and time win` (new): inside `@container (max-width: 640px)`, `layoutRules` finds `.source-row .source-status` with `justify-content: flex-start`, and `.source-row .source-time` with `text-align: left`;
    - `keeps status chips out of small caps` (new): the selector list of the rule with `font-variant-caps: all-small-caps` in `components.css` does not include `.chip`;
    - `keeps a source row's Delete neutral until hovered or focused` (new): the Delete style for source rows uses `var(--muted)` at rest and `var(--error)` on `:hover` and `:focus-visible`; the hover rule keeps `:not(:disabled):not([aria-disabled="true"])` (design D6);
    - `shows a row's kind as quiet text` (new): `components.css` has a rule for `.source-title .badge-kind` with `font-variant-caps: normal` and `background: none`, and one for `.source-title .badge-kind .icon` with `display: none`.

  Existing tests that may change: none. The X token tests in `Sources.test.tsx` do not assert the address error, so they pass unchanged; if one fails, stop and report.

  Verify: the backend test fails with `KeyError: 'last_error'`; the new frontend tests fail.
- [x] 4.2 Implement design D6 (and D5's `lang` on Sources titles):
  - in `backend/src/catchup/api/sources.py` `list_sources`: `last_error`;
  - in `frontend/src/pages/Sources.tsx`: the rows, the X token flow, and the rail and empty-state lists;
  - in `frontend/src/styles/layout.css` and `components.css`: the CSS.

  Verify: `uv run --offline pytest` passes in `backend/`, and `npm test -- --run` passes in `frontend/`. Mutations S1–S5 each fail the tests named for them:
  - S1: `last_error` keeps a rate-limited error → `test_source_list_exposes_last_check_error` (the 429 case);
  - S2: the Settings link is shown on every failed row → `shows the last check's error…`;
  - S3: `x_token_required` sets the field error again → `asks for an X token without marking the address invalid`;
  - S4: Preview stays primary while the token form is open → the same test;
  - S5: the phone rules go back to `.source-status` and `.source-time` → `lets the phone rules for source status and time win`.

## 5. Settings (user-interface; design D7)

- [x] 5.1 Write failing tests in `frontend/src/pages/Settings.test.tsx`:
  - `numbers only the three setup steps and groups the optional connections` (new; "Optional connections"). Expect:
    - the `h2` headings "Step 1: Model provider", "Step 2: Digest", "Step 3: YouTube", and "Optional connections", in that order;
    - the line "These act as soon as you use them. Save does not include them.";
    - the `h3` headings "Browser extension" and "X accounts", without "Step", and the `h4` heading "Connected browsers";
  - `says what saves when` (new; "Settings explain risk and keep secrets out of view", and the `model-settings` delta "Choose reasoning in Settings"):
    - with the saved configuration and an empty key field, the Model select's description includes "Saved as soon as you choose.", and the Reasoning hint reads "Less reasoning makes digests faster and cheaper. Summaries and topics may be less careful. Saved as soon as you choose.";
    - after typing in "API key", both end with "Saved by the next successful test or by Save.";
    - the save bar contains "Saves the Model provider, Digest, and YouTube settings.";
  - `shows Test X token once a token is typed or saved, and Remove X token only once one is saved` (new; "No X token saved"):
    - with no saved token and an empty field, neither button exists;
    - after typing in "X API token", "Test X token" exists and "Remove X token" does not;
    - with a saved token, both exist;
  - `confirms Remove X token in place and moves focus` (new; "Remove the X token", "Remove the X token with the keyboard"). With a saved token:
    - "Remove X token" shows "Remove the X token? X accounts are not checked until you save a token again." and focuses Cancel;
    - Cancel focuses "Remove X token" and sends nothing;
    - confirming sends `DELETE /settings/x`, announces "X token removed.", and focuses the X API token field;
  - `confirms Disconnect in place and moves focus` (new; "Disconnect asks first", "Disconnect with the keyboard"). With the browser "Chrome on this Mac":
    - Disconnect shows "Disconnect Chrome on this Mac? The extension stops working until you connect it again." and focuses Cancel;
    - Cancel focuses "Disconnect Chrome on this Mac" and sends nothing;
    - confirming sends the DELETE and focuses the "Connected browsers" heading;
  - `says when no browser is connected` (new; "No browser connected"): with no browser, "No browser connected yet." is shown;
  - `shows a browser's dates on one line` (new): the row of a browser connected and last used at `2026-11-20T10:00:00Z` contains the text "Connected 20 Nov 2026, 02:00 · last used 20 Nov 2026, 02:00", and the row of one never used contains "Connected 20 Nov 2026, 02:00 · never used" (read with `toHaveTextContent` on the row, because the dates are `<time>` elements; the tests run in `America/Los_Angeles`);
  - `names the spending-limit link for where it leads` (new): a link named "how to set a spending limit".

  In `frontend/src/styles/tokens.test.ts`, add `keeps buttons in settings sections as wide as their labels` (new): `layoutRules(layout.css)` has a rule for `.settings-section > .btn` with `justify-self: start`.

  Existing tests that may change, only for the headings, the X buttons' visibility, the confirmation steps, the browser line, or the note text:
  - `copies the one-time token and disconnects its browser`;
  - `keeps empty save, browser, and X status regions on the page without child nodes`;
  - `moves focus through X deletion and announces counts in the existing status region`;
  - `focuses Connected browsers after Disconnect and keeps the browser status region`;
  - `loads a saved token without putting it in the field`;
  - `saves, tests, and removes the token without touching model settings`;
  - `reports rejected tokens and remains accessible` (type a token so that "Test X token" appears);
  - the helper `expectNoBottomAlert` (the heading "Step 5: X accounts" becomes "X accounts"), used by `reports a save failure in the model group and keeps the entered key`, `shows test errors without a field in the model group, not at the bottom`, and `reports a failed Reasoning save in the model group`;
  - `connects by Enter without saving the model and shows a token only until reload` (`/Last used: Never/` becomes `/never used/`, twice);
  - `links invalid model configuration %s to %s` (the Model select's `aria-describedby` also holds `model-hint`; check that it contains the alert's id);
  - `shows the saved Reasoning after the Model select with its hint` (the hint gains its second sentence);
  - `Test connection clears the save bar after a %s error` (`not.toBe('Save')` can no longer fail once the bar holds the scope line; compare with "SaveSaves the Model provider, Digest, and YouTube settings." instead).

  Verify: the new tests fail.
- [x] 5.2 Implement design D7 in `frontend/src/pages/Settings.tsx`, and the CSS in `layout.css` and `components.css`.

  Verify: the tests pass, and `npm test -- --run` passes in `frontend/`. Mutations T1–T6 each fail the tests named for them:
  - T1: "Test X token" is always shown → `shows Test X token once a token is typed or saved…`;
  - T2: "Remove X token" removes at once → `confirms Remove X token in place…`;
  - T3: after the removal, focus goes to the X accounts heading → `confirms Remove X token in place…`;
  - T4: Cancel in the Disconnect confirmation focuses the "Connected browsers" heading → `confirms Disconnect in place…`;
  - T5: the optional sections get step numbers 4 and 5 again → `numbers only the three setup steps…`;
  - T6: the hints always say "Saved as soon as you choose." → `says what saves when`.

## 6. History, Bookmarks, and links back (user-interface; design D8)

- [x] 6.1 Write failing tests:
  - in `frontend/src/pages/History.test.tsx`:
    - `counts bookmarks in the side information` (new; "Bookmarks counted on History"). With `/bookmarks` answering four entries, the rail has the box "Bookmarks" with "4", "bookmarked items", and a link "Open Bookmarks" to `/bookmarks`; with one entry, it reads "bookmarked item";
    - `invites a first bookmark` (new): with `/bookmarks` answering `[]`, the box reads "Bookmark an item in a digest to keep it here." with the same link;
    - `lists digests when bookmarks cannot be loaded` (new): with `/bookmarks` rejecting, `/api/bookmarks` was requested, the digests are listed, no alert is shown, and the "Bookmarks" box is absent;
  - in `frontend/src/pages/Bookmarks.test.tsx`, `links back to History and says the order` (new; "Back to History"):
    - the link "← History" leads to `/digests`;
    - the lede reads "Items you bookmarked, most recently bookmarked first. They stay when their source is deleted.";
    - with no bookmarks, the empty state has an `svg.icon-empty`;
  - in `frontend/src/pages/DigestView.test.tsx`, `links back to History` (new; "Same digest in both places"): both the loaded digest and the load error show a link "← History" to `/digests`.

  Existing tests that may change: in `History.test.tsx`, `shows saved digests with time, item and source counts and detail links`, only because History now also requests `/bookmarks`: `toHaveBeenCalledExactlyOnceWith('/api/digests', undefined)` becomes a check that `/api/digests` was requested exactly once. History requests `/digests` before `/bookmarks`, because `shows empty history and request errors` answers with `mockResolvedValueOnce`.

  Verify: the new tests fail.
- [x] 6.2 Implement design D8:
  - `frontend/src/pages/History.tsx`;
  - `frontend/src/pages/Bookmarks.tsx`;
  - `frontend/src/pages/DigestView.tsx`;
  - the `bookmark` icon in `frontend/src/components/Icon.tsx`.

  Verify: the tests pass, and `npm test -- --run` passes in `frontend/`. Mutations H1 and H2 each fail the tests named for them:
  - H1: one request failure for digests and bookmarks together → `lists digests when bookmarks cannot be loaded`;
  - H2: the box always says "bookmarked items" → `counts bookmarks in the side information`.

## 7. Checks and report

- [x] 7.1 Run the full checks:
  - `uv run --offline pytest` in `backend/` (record the count);
  - `npm test -- --run` and `npm run build` in `frontend/` and in `extension/`, with Node 22.17.1 (record the counts);
  - `DO_NOT_TRACK=1 openspec validate polish-main-screens --strict`;
  - `git diff --check`.

  Do not run `docker build`, `scripts/docker-smoke.sh`, or any Docker command, and do not touch port 8800: Claude Code runs the Docker smoke, the live check, the measurements, and the after screenshots at review.

  Write the commands and their real results to `docs/process/test-report-polish-main-screens.md`:
  - each new or changed test, the spec scenario it covers, and the mutations it kills;
  - every changed existing test, with what changed and why;
  - mutations L1–L3, I1–I4, C1, G1–G7, M1, F1–F2, S1–S5, T1–T6, and H1–H2, with their results;
  - the Docker smoke, the live check, the measurements of design "Goals", and the after screenshots, listed as not performed (Claude Code does them at review).

  Add your entry to `docs/process/ai-usage-log.md` after the latest entry, with a faithful prompt excerpt. Leave out the session id; Claude Code adds it at review.

  Verify: every command that ran passes, and the report has the actual numbers.

## 8. Fix round 1 (review findings; design D1, D2, D4, D6, D7, D8; user-interface "Main screen shows the latest digest", "Digest reading layout", "Settings explain risk and keep secrets out of view", "Connect a browser in Settings", "Side information reflects the state", "Sources show their kind and confirm deletion inline"; model-settings "Choose reasoning in Settings")

Claude Code's review found two behaviour defects on Latest, one plan gap (design D1 left out the prototype's spacing, so the first topic started at 455 px instead of within 450 px), and spec and design conditions that no test pins. The behaviour of everything else stays as it is.

Rules for this group:
- Change existing tests only where this group says so. Tests that this change added in groups 1–6 may be extended where this group says so.
- Use the helpers already in each test file: `mockPage`, `check`, `run`, `digest`, and `runStatus` in `Home.test.tsx`; `mockModelProvider` and `connections` (inside `describe('optional connections and save scope')`) in `Settings.test.tsx`; `layoutRules`, `splitSelectors`, and `properties` in `tokens.test.ts`; `saved` and `page` in `Sources.test.tsx`.
- Keep `expectAccessible` in every test that has it, and add it to each new page test.

- [x] 8.1 Write these tests first. The first three fail today; record their failures. The others pass today, because they pin behaviour that is already right; record that they passed, and their mutations in 8.3 show that they can fail.
  - **Fail today:**
    - `frontend/src/pages/Home.test.tsx`, new test `does not send a rate-limited X account to Settings`. `mockPage({ latest: digest, sources: [{ id: 5, kind: 'x' }, { id: 6, kind: 'x' }], run: { ...run, status: 'no_new_content', prompt_tokens: 0, completion_tokens: 0, source_checks: [check(5, '@devrel', 'failed', 'X is rate limiting requests.', false, true), check(6, '@writer', 'failed', 'X token needed')] } })`. In the region "Digest run", the `.check-row` elements' `.check-title` texts are `['@devrel', '@writer']`. The first row has the text "Rate limited · try later", no "X is rate limiting requests.", and no link named "Check the X token in Settings". The second row has that link, with `href` `/settings`.
    - `Home.test.tsx`, new test `keeps the disclosure's list to each source's outcome`. `mockPage({ latest: digest, sources: [{ id: 5, kind: 'x' }, { id: 2, kind: 'feed' }], run: { ...run, source_checks: [check(5, '@devrel', 'failed', 'X token needed'), check(2, 'Blog', 'new_items', null, true)] } })` (a collecting run). The list after the label "Needs attention" (its `nextElementSibling`) has one link "Check the X token in Settings" and the text "Older items may have dropped off the feed between checks.", in an element with class `check-note` and without class `check-error`. Inside the `details` element: the text "Failed", "X token needed", "New items", and "Possible gap"; no link "Check the X token in Settings"; and not the text "Older items may have dropped off the feed between checks.".
    - `frontend/src/styles/tokens.test.ts`, new test `tightens the space around the run bar on Latest`. In `layout.css`, read with `layoutRules`, a rule outside any container query whose `splitSelectors(rule.selector)` include `.app[data-screen="latest"]:has(.page-digest) .app-main` has `padding-top: 1.1rem`. In `components.css`, the rule whose selector is exactly `.run-bar` has `padding-bottom: .8rem`.
  - **Pass today (Home):**
    - `Home.test.tsx`, `links a failed X account to Settings` (allowed change): also expect the row to have the text "Failed", and `within(row).getAllByText('X token needed')` to have length 1.
    - `Home.test.tsx`, new test `counts one source that needs attention after a saved digest`. Above `digest` (`latest: digest`), a `succeeded` run with `digest_id: 4`, `digest_item_count: 5`, `digest_update_count: 0`, and the checks `check(1, 'A', 'failed', 'E1')`, `check(2, 'B', 'new_items', null)`, `check(3, 'C', 'no_new_items', null)`. `runStatus().textContent` is `'Digest ready: 5 items · 1 source needs attention'`.
    - `Home.test.tsx`, `offers %s / %s guidance while keeping a saved digest` (allowed change): also expect the link named by `primary` not to have the class `btn-lg`. (The ready state's Generate is already checked by `uses normal-size actions in the run bar`.)
    - `Home.test.tsx`, new test `shows no source list before the first check`. A `queued` run (`{ ...run, status: 'queued', source_checks: [] }`) above `digest`: the region "Digest run" has no `details` element and no text "Needs attention".
    - `Home.test.tsx`, new test `keeps the usual no-new-content line when a run has no source checks`. `mockPage({ latest: digest, run: { ...run, status: 'no_new_content', source_checks: [], prompt_tokens: 0, completion_tokens: 0 } })`: in the region "Digest run", the `.result-meta` text is `'No new content · Nothing new since your last digest · Tokens: 0 in / 0 out'`, and `runStatus().textContent` is `'No new content'`.
    - `Home.test.tsx`, new test `does not group failed sources without an error`. A `no_new_content` run with `check(1, 'A', 'failed', null)`, `check(2, 'B', 'failed', null)`, and `check(3, 'C', 'no_new_items', null)`: the `.check-row` titles are `['A', 'B']`.
    - `Home.test.tsx`, new test `links only a failed X account to Settings`. `mockPage({ latest: digest, sources: [{ id: 5, kind: 'x' }], run: … })` with a `succeeded` run with `digest_id: 4`, `digest_item_count: 2`, `digest_update_count: 0`, and `check(5, '@devrel', 'new_items', null, true)`: the row "@devrel" is listed (it has a possible gap), and the region has no link "Check the X token in Settings".
  - **Pass today (digest, CSS, Settings, History, Sources):**
    - `frontend/src/pages/Settings.test.tsx`, `links invalid model configuration %s to %s` (allowed change; it is the one existing test this change loosened beyond its decision). For the `Base URL` row, check `aria-describedby` exactly again: `toHaveAttribute('aria-describedby', alert.id)`. For the `Model` row, keep the `split(' ')` and `toContain(alert.id)` check. This is a restored assertion; it passes today.
    - `frontend/src/components/DigestArticle.test.tsx`, new test `folds the index when the window narrows`. Declare `let changed: () => void = () => {}`, then stub `matchMedia` with `vi.stubGlobal` so that every call returns the same object `list = { matches: false, addEventListener: vi.fn((_: string, listener: () => void) => { changed = listener }), removeEventListener: vi.fn() }` (`npm run build` type-checks test files). Render `limitedDigest`: the navigation "In this digest" has no `details` element. Then set `list.matches = true` and call `changed()` inside `act`: the navigation now has a `details` element, and exactly one element with class `toc-title`, which is that `details` element's `summary`. Call `vi.unstubAllGlobals()` at the end.
    - `tokens.test.ts`, `shows item action buttons with a border at rest, and Feedback pressed while open` (added in group 1; extend it): the rule `.item-actions .btn[aria-expanded="true"]` also has `background: var(--hover)`.
    - `tokens.test.ts`, new test `keeps the optional connections on the settings grid`. In `layout.css`, outside any container query: the rule whose selector is exactly `.page-settings > .settings-optional` has `grid-column: 1 / -1`, `display: grid`, and `grid-template-columns: subgrid`; and a rule whose `splitSelectors` include both `.settings-optional > h2` and `.settings-optional > p` has `grid-column: 1 / -1`.
    - `Settings.test.tsx`, new test `says a choice waits for a test or Save while the provider or address is not the saved one` (spec "Settings explain risk and keep secrets out of view"; model-settings "Choose reasoning in Settings"). With the default mocks, wait for "API key". Change "Base URL" to `https://other.example/v1`: the Model select's accessible description is `'Saved by the next successful test or by Save.'`, and Reasoning's is `'Less reasoning makes digests faster and cheaper. Summaries and topics may be less careful. Saved by the next successful test or by Save.'`. Change "Base URL" back to `https://api.deepseek.com`: both say "Saved as soon as you choose." again. Change "Provider" to `anthropic`: both say "Saved by the next successful test or by Save.".
    - `Settings.test.tsx`, new test `says Reasoning waits for a test or Save until a model is saved`. `mockModelProvider({ saved: { base_url: 'https://api.deepseek.com', model_id: '', key_set: true, api_key_last4: '1234' } })`: the Model select's accessible description is `'Saved as soon as you choose.'`, and Reasoning's ends with `'Saved by the next successful test or by Save.'`.
    - `Settings.test.tsx`, `confirms Disconnect in place and moves focus` (added in group 5; extend it): after the first click on "Disconnect Chrome on this Mac", `screen.getByRole('group', { name: 'Confirm disconnection' })` contains the text "Disconnect Chrome on this Mac? The extension stops working until you connect it again.".
    - `Settings.test.tsx`, new test `returns focus to the Disconnect of the browser whose confirmation closed`, inside `describe('optional connections and save scope')`. `connections(false, [chrome, { ...chrome, id: 2, name: 'Firefox' }])`. Click "Disconnect Firefox": "Cancel" has focus; click it: "Disconnect Firefox" has focus. Then click "Disconnect Chrome on this Mac": "Cancel" has focus; click it: "Disconnect Chrome on this Mac" has focus. No `DELETE` was sent.
    - `frontend/src/pages/History.test.tsx`, new test `puts the Bookmarks box after Archive`. `/api/digests` answers one saved digest and `/api/bookmarks` answers one entry (`[{ id: 1 }]` is enough; History only counts them). After "Archive" appears and the "Bookmarks" heading appears, the texts of `container.querySelectorAll('.rail .rail-title')` are `['Archive', 'Bookmarks', 'Kept as saved']`.
    - `frontend/src/pages/Sources.test.tsx`, `shows the last check's error, with a Settings link for an X account` (added in group 4; extend it): add the row `{ ...saved, id: 5, title: 'Fine writer', kind: 'x', last_check_status: 'new_items', possible_gap: false, last_error: null }`; its row (found by the button "Delete Fine writer") has no link "Check the X token in Settings" and no text "Last check:".

- [x] 8.2 Implement:
  - in `frontend/src/pages/Home.tsx`, `SourceChecks`: `failedX` also requires `!check.rate_limited`; a new prop `notes = true`, and with `notes={false}` the entry leaves out the X fix link and the possible-gap line, and keeps its chips and its error. The "Show every source (N)" disclosure passes `notes={false}` (design D2);
  - in `frontend/src/styles/layout.css`, after the compact masthead rules, add `.app[data-screen="latest"]:has(.page-digest) .app-main { padding-top: 1.1rem; }`; in `frontend/src/styles/components.css`, the `.run-bar` rule's `padding-bottom: 1rem` becomes `padding-bottom: .8rem` (design D1).

  Verify: every test from 8.1 passes; `npm test -- --run` and `npm run build` pass in `frontend/`.
- [x] 8.3 Run these mutations one at a time, record which tests fail, and restore each exactly (afterwards `git diff` shows only the 8.1 and 8.2 changes):
  - **V1:** `failedX` without `!check.rate_limited`. Expect `does not send a rate-limited X account to Settings` to fail.
  - **V2:** the disclosure passes `notes={true}`. Expect `keeps the disclosure's list to each source's outcome` to fail.
  - **V3:** the `.app-main` rule for Latest removed. Expect `tightens the space around the run bar on Latest` to fail.
  - **V4:** `.run-bar` back to `padding-bottom: 1rem`. Expect `tightens the space around the run bar on Latest` to fail.
  - **V5:** in the run bar, `buttonClass('primary')` for "Set up your model" becomes `buttonClass('primary', 'lg')`. Expect `offers %s / %s guidance while keeping a saved digest` to fail (its first row). Then, separately, the same for "Add sources" (its second row).
  - **V6:** `{run.source_checks.length > 0 && <details` becomes `{<details`. Expect `shows no source list before the first check` to fail.
  - **V7:** in `uncheckedSources`, `checks.length && ` removed. Expect `keeps the usual no-new-content line when a run has no source checks` to fail.
  - **V8:** in `groupedChecks`, the condition without `&& check.error`, and the map key `check.error ?? ''`. Expect `does not group failed sources without an error` to fail.
  - **V9:** in `failedX`, `check.status === 'failed'` becomes `true`. Expect `links only a failed X account to Settings` to fail.
  - **V10:** the possible-gap line's class `check-note` becomes `check-error`. Expect `keeps the disclosure's list to each source's outcome` to fail.
  - **V11:** in the status line's succeeded branch, `${attentionSuffix}` becomes `${attentionCount > 1 ? attentionSuffix : ''}`. Expect `counts one source that needs attention after a saved digest` to fail.
  - **V12:** in `useNarrowWindow`, `list.addEventListener('change', update)` removed. Expect `folds the index when the window narrows` to fail.
  - **V13:** in `DigestArticle`, `<p className="toc-title">In this digest</p>` also rendered before the folded `details`. Expect `folds the index when the window narrows` to fail.
  - **V14:** `background: var(--hover)` removed from `.item-actions .btn[aria-expanded="true"]`. Expect `shows item action buttons with a border at rest, and Feedback pressed while open` to fail.
  - **V15:** the `.page-settings > .settings-optional` rule removed. Expect `keeps the optional connections on the settings grid` to fail.
  - **V16:** `const savesChoice = !key`. Expect `says a choice waits for a test or Save while the provider or address is not the saved one` to fail.
  - **V17:** Reasoning's hint uses `saveTiming(savesChoice)`. Expect `says Reasoning waits for a test or Save until a model is saved` to fail.
  - **V18:** `<div role="group" aria-label="Confirm disconnection">` becomes `<div>`. Expect `confirms Disconnect in place and moves focus` to fail.
  - **V19:** Disconnect's `onClick` sets `disconnectReturn.current ??= browser.id` in place of `disconnectReturn.current = browser.id` (it remembers only the first browser whose confirmation opened). Expect `returns focus to the Disconnect of the browser whose confirmation closed` to fail. (Giving every row's Disconnect `ref={disconnectRef}` is equivalent: React points a shared object ref at the button that Cancel just remounted. Record it as equivalent; do not run it as a mutation.)
  - **V20:** in Disconnect's `onClick`, `focusNext.current = 'disconnectCancel'` runs only `if (disconnectReturn.current === null)`, checked before `disconnectReturn.current = browser.id`. Expect `returns focus to the Disconnect of the browser whose confirmation closed` to fail.
  - **V21:** History renders the Bookmarks box before the Archive box. Expect `puts the Bookmarks box after Archive` to fail.
  - **V22:** in `Sources.tsx`, the X link moves out of `p.source-error` and shows for every X row. Expect `shows the last check's error, with a Settings link for an X account` to fail.
  - **V23:** Base URL's `aria-describedby` becomes `'base-error key-hint'` while it has an error. Expect `links invalid model configuration %s to %s` (its `Base URL` row) to fail; `names the Anthropic address in the invalid-URL message` and `links a connection failure to the base URL instead of the key` fail too, and the report lists all three.
- [x] 8.4 Run every check from 7.1 again (backend, frontend, extension, `DO_NOT_TRACK=1 openspec validate polish-main-screens --strict`, `git diff --check`). Add a "Fix round 1" section to `docs/process/test-report-polish-main-screens.md` with the red results, the tests that passed at once, the mutation results, every existing test changed and why, and the counts. Add a Droid entry for this round after the latest entry in `docs/process/ai-usage-log.md`, with a faithful excerpt of the prompt and no session id. Commit.
