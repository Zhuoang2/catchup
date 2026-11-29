# Design review: CatchUp web app as it is today (issue #11, "review them" step)

- **Reviewer:** an independent Claude Code sub-agent (Claude Opus 5.5) that had not seen the design discussion, using the `design:design-critique` and `design:accessibility-review` skills. Claude Code checked every finding afterwards; see "Verification by Claude Code" at the end.
- **Date:** 2026-11-28.
- **App:** `main` `ed172a4`, demo data (invented hosts, stub model `stub-model-large`). Failed source checks caused by the invented hosts are treated as data, not as UI defects. What the UI *does* with a failure is in scope.
- **Standard:** WCAG 2.1 AA is the target. WCAG 2.2 and AAA items are listed separately under "Beyond the target".
- **Method:**
  - Read every screenshot in `screenshots/before/`, cropped where needed (the crops were not kept).
  - Read the code inventory (`ui-inventory.md`), the code at `ed172a4`, `openspec/specs/user-interface/spec.md`, the October C7 review and `design.md`, and user feedback F1.
  - Measured the running instance at `http://127.0.0.1:8811` with headless Chrome, using GET page loads only:
    - element positions;
    - target sizes;
    - real Tab and Enter key presses;
    - computed styles, `lang` and headings;
    - overflow at 320 px;
    - characters per line.
  - Extra captures are in `screenshots/review/`. The measurement scripts were not kept.
  - The only clicks were to open the Feedback panel and to open a delete confirmation. No data was changed.
- **Evidence tags:**
  - **[M]**: measured in the running app;
  - **[S]**: seen in a screenshot;
  - **[C]**: read in the code;
  - **[J]**: judgment.
- **Severity:**
  - **high**: misleads or slows the main task (reading a digest, running one) on every use;
  - **medium**: noticeable friction or confusion, or an AA failure with limited reach;
  - **low**: polish.
- **Code paths** are relative to the repository root. **Screenshot names** are in `screenshots/before/` unless they start with `r-`, which are in `screenshots/review/`.

---

## Summary: the 5 most important findings

1. **UX-1 (high): reading starts late on Latest, the screen people read most.**
   - Latest keeps the full masthead and stacks the run bar, the digest head, the "Items to show" line and the index above the first topic.
   - At 1440×900 the first topic starts at 562 px (62% of the window). At 1280×720 it starts at 78%.
   - On a 390×844 phone the first item title starts at 922 px, below the first screen.
   - The same digest opened from History starts at 336 px.
   - The October goal was "first topic within 50% of a 900 px window". It is now missed on the main screen.
2. **UX-2 (high): the run result misreports and duplicates.**
   - A run in which every source check failed is headed "No new content · Nothing new since your last digest". The real problem is in 8 identical red rows below it.
   - After a successful run, the run bar repeats the headline's counts and tokens with a different "sources" number ("8 sources" checked against "5 sources" in the digest).
   - The screen-reader status says "No new content" and never mentions the failures (A11Y-2).
3. **UX-5 / UX-6 (medium): Settings has four save behaviours on one page and shows controls that cannot do anything.**
   - The four behaviours:
     - a successful test saves the model settings;
     - Model and Reasoning save as soon as they change;
     - the Save button saves the rest of the first three sections;
     - Browser extension and X accounts act immediately.
   - All five sections are numbered as "steps", although two of them are optional.
   - "Test X token", "Remove X token" and "Delete all X data" show even when nothing is saved.
   - "Delete all X data" is a 580 px wide target.
   - "Remove X token" and "Disconnect" act without confirmation.
4. **UX-7 / UX-8 / UX-9 (medium): the digest's own controls are hard to read.**
   - Bookmark, Like and Feedback look like grey labels until they are pressed.
   - Like and Feedback have no visible result anywhere in the app.
   - "Items to show" trims topics without saying where. The head shows three different counts (17, 15, 10), and a trimmed topic looks complete.
   - On Sources, status chips and kind badges are visually identical.
5. **A11Y-1 (medium, WCAG 3.1.2 Language of Parts): Chinese item titles and source names are marked as English.**
   - Examples: "旧城更新里的步行街实验" and "城市与设计". They inherit `lang="en"`, so screen readers read them with the English voice.
   - This follows a deliberate October decision (item titles have no `lang` because the feed language is not stored). The digest-language setting that `lang` relies on only covers generated text.

Overall, the C7 foundation is still sound:
- the editorial layout at 1101 px and wider;
- strict AA contrast in both themes;
- visible focus everywhere;
- working skip and index links;
- no horizontal scroll at 320 px.

Most problems come from features that were added one at a time onto the run bar, the digest head and Settings.

---

## 1. Overall impression

At 1440 px the app still reads like a calm broadsheet. The left column holds the topic title and overview, the right column the summaries, and the reading measure (75–81 characters) is good. The dark theme is careful.

The first two seconds on Latest are spent on chrome before reading begins:
- the 3.4 rem wordmark;
- the date line;
- the navigation;
- a large black "Generate digest" button;
- then a 2.4 rem date headline, a technical metadata line (model id, token counts) and the "Showing the 10 most important…" line.

The eye lands on the wordmark, then on the Generate button, then on the date. The content comes fourth.

The biggest opportunity is to treat Latest as a reading screen with a slim run control, not as a home page with a digest attached.

---

## 2. Screen by screen

### Latest: first run (`01-latest-first-run-1440.png`, `-390`)
- **What the eye lands on:** the black "SET UP YOUR MODEL" button. That is the correct primary action. There is one primary action, and Generate is disabled with a visible reason.
- **What is wrong:**
  - The title "Generate digest" names an action that is impossible here.
  - The same instruction appears three times: the reason line, an info alert and the "Getting started" rail.
  - The alert's only action is "Add sources", which is step 2 (UX-11).
  - On a phone, these stack into about 600 px of guidance.

### Latest: model set, no sources (`05-latest-no-sources-1440.png`, `-390`)
- The primary action "ADD SOURCES" is clear.
- The lede reads "Check your 0 sources and summarize everything new since your last digest" although there is no source and no last digest.
- The main column is empty, and the rail shows a large "0" (in Big Caslon it looks like the letter O) and "0 podcasts · 0 YouTube · 0 websites · 0 X accounts" (UX-11).

### Latest: run in progress (`06-latest-running-1440.png`, `-390`)
- The stepper, progress bar and label work well.
- Every checked source is listed. With 8 sources the run bar is about 560 px tall at 1440, and the digest headline drops to about 840 px. On a phone the run takes the whole first screen (UX-4).
- At 0 of 6 the progress track is almost invisible (A11Y-7).
- "X token needed" has no link to a fix (UX-3).

### Latest: right after a successful run (`07-latest-run-finished-1440.png`)
- Generate correctly drops to secondary.
- The result line "Your digest is ready · 5 items · 8 sources · Tokens: 2,387 in / 482 out" sits right above "5 items · 5 sources · stub-model-large · Tokens: 2,387 in / 482 out" (UX-2).
- Only the failed source is listed, as F1 asked.

### Latest: run with nothing new (`08-latest-no-new-content-390.png`)
- All 8 checks failed with the same message, yet the heading says "No new content · Nothing new since your last digest · Tokens: 0 in / 0 out".
- The 8 identical rows fill about 520 px of a 844 px phone screen (UX-2).

### Latest: showing the newest digest (`10-latest-1440.png`, `-1024`, `-390`, dark)
- **What works:** good topic scanning; the summary column has the same width for every item; Creator updates sit clearly at the end.
- **What does not:**
  - reading starts late (UX-1);
  - item controls have weak affordance (UX-8);
  - the "Items to show" signposting is missing (UX-9).
- **At 1024:** items stack under the title, and summary lines reach 91–99 characters (UX-14).
- **At 390:** one column, readable. But the index wraps to four rows, and the first item title is below the first screen.

### Sources (`11-sources-*`, `02`, `22`, `23`, `24`)
- **What works:**
  - The add form is clear: label, field, Preview, hint.
  - The delete confirmation inline in the row is very good: focus moves to Cancel, and the row says "Saved digests will remain available."
- **What does not:**
  - In the list, nine orange "Delete" labels and tinted kind badges compete with the status chips, and they look the same as those chips (UX-7).
  - A failed source shows "FAILED" with no reason (UX-3).
  - In the X-token flow, two primary buttons show at once and a valid address is shown as an error (UX-10).
  - On a phone, rows are about 215 px tall, with the status on the right and Delete on the left. This is caused by a CSS cascade bug (UX-13).

### History (`12-history-*`, `03-history-empty-1440.png`)
- **What works:** whole-row links; "No. N" in the accent colour; topic previews; a rail with the archive count. This is the most coherent screen.
- **What does not:**
  - Bookmarks is reached only through a plain "Bookmarks" link under the lede (UX-12).
  - On a phone, each row shows the date twice (the date block and the long date), which wraps the title to two lines.

### Bookmarks (`13-bookmarks-*`)
- Each entry is clear, with a "From No. N" link.
- "Newest first" refers to the bookmark time, which is not shown. Item dates appear out of order (24 Nov above 27 Nov).
- The back link says "← All digests" while the navigation says History (UX-12).
- At 1440 there is no rail, so a third of the width is empty. That is acceptable.

### Saved digest (`14-digest-no1-*`)
- Same reading layout as Latest, with a compact one-row masthead. Reading starts at 37% of a 900 px window. This is what Latest should feel like.
- On a phone, the compact header is left-aligned and wraps (94 px tall), while Latest's header is centred (86 px).

### Settings (`15-settings-*`, `04-settings-empty-*`, `r-settings-*`)
- Sections 1–3 are well built:
  - labelled fields;
  - the saved key shown as text;
  - the risk note right under the captions switch;
  - the privacy note in the margin;
  - a sticky Save bar.
- The page as a whole is long: about 2,330 px at 1440 and about 2,980 px on a phone.
- It mixes save models (UX-5) and shows irrelevant or oversized destructive controls (UX-6).
- The Linked pages and Items to show notes are three-line technical paragraphs (UX-18).

---

## 3. UX findings

### UX-1 · high · Latest with a digest, all widths: reading starts late
- **Evidence:**
  - Measurements [M]:

    | Window | First topic | First summary line | First item title |
    |---|---|---|---|
    | 1440×900, Latest | 562 px (62%) | 579 px | |
    | 1280×720, Latest | 562 px (78%) | | |
    | 1024×768, Latest | 625 px (81%) | 707 px | |
    | 390×844, Latest | | | 922 px, below the first screen |
    | 1440×900, saved digest No. 1 | 336 px (37%) | | |
    | 390×844, saved digest No. 1 | | | 661 px |

  - Screenshots [S]: `10-latest-1440.png`, `10-latest-390.png`, `14-digest-no1-1440.png`.
  - Code [C]:
    - `frontend/src/styles/layout.css:51-54` gives the compact header only to `data-screen="digest"`;
    - the run bar is built at `frontend/src/pages/Home.tsx:257-285`;
    - the head, meta and limit lines are at `frontend/src/components/DigestArticle.tsx:226-239`.
  - October goal: "the first digest topic starts within 50% of a 900 px viewport" (`openspec/changes/archive/2026-10-14-redesign-ui-ux/design.md`, Goals).
- **Problem:**
  - Above the first topic sit:
    - the 180 px masthead;
    - the 96 px run bar;
    - a head with an eyebrow, a 2.4 rem date, metadata, and the limit line with its button;
    - a 7-entry index.
  - The screen opened most often has the most chrome. The less-used History route gets the compact header.
  - On a phone the reader sees no item at all without scrolling.
- **Direction:**
  - Use the compact masthead on Latest whenever a digest is shown, and keep the full masthead only for the no-digest Generate screen.
  - Merge the limit line into the meta row.
- **Status:** needs your decision. The spec "Digest reading layout" requires "the full masthead with today's date on the main screen".

### UX-2 · high · Latest after a run: the result line misreports and duplicates
- **Evidence:**
  - Screenshots [S]:
    - `08-latest-no-new-content-390.png`: all 8 sources "FAILED" ("The source host could not be resolved."), yet the heading is "No new content · Nothing new since your last digest · Tokens: 0 in / 0 out";
    - `07-latest-run-finished-1440.png`: "Your digest is ready · 5 items · 8 sources · Tokens: 2,387 in / 482 out" directly above "5 items · 5 sources · stub-model-large · Tokens: 2,387 in / 482 out".
  - Code [C]:
    - the title and details come from `frontend/src/pages/Home.tsx:89-97`;
    - `run.sources_total` counts the sources checked, while `digest.source_count` counts the sources with saved items (`frontend/src/components/DigestArticle.tsx:228`);
    - the list is built at `Home.tsx:88`, one row per check (`Home.tsx:37-51`).
- **Problem:**
  - (a) When no source could be checked, "nothing new" is false reassurance. The likely single cause, such as being offline, is spread over N identical rows, and 8 rows fill most of a phone screen. F1 asked for a short run bar after a run, and this case brings the long list back.
  - (b) After success, the run bar repeats the headline's numbers with a conflicting "sources" count. "Your digest is ready" does not say that the digest below is the new one, and nothing marks it as new except "No. 3".
- **Direction:**
  - When all checks failed, or several failed with the same error, lead with that ("Couldn't reach any of your 8 sources: check your connection") and collapse identical errors into one row that lists the source names.
  - After success, reduce the result to one line that points at the digest ("No. 3 is ready below · 1 source needs attention"). Leave the counts to the headline, or label them "8 checked · 5 with new items".

### UX-3 · medium · Latest run bar and Sources: failures have no way forward
- **Evidence:**
  - Screenshots [S]:
    - `06`, `07`, `08`: "@devrel_daily · FAILED · X token needed", with no link;
    - `11-sources-1440.png`: "@devrel_daily … FAILED" with no reason.
  - Code [C]:
    - the run bar prints the raw error only (`frontend/src/pages/Home.tsx:50`);
    - `SourceStatus` shows only the chip and the time (`frontend/src/pages/Sources.tsx:104-117`).
  - Measurement [M]: `GET /api/sources` returns `last_check_status` and `http_status`, but no error text.
  - Spec: "Each source's last outcome stays available on the Sources screen" (`openspec/specs/user-interface/spec.md:199`).
- **Problem:**
  - After the run bar is gone, for example after a reload, the Sources page cannot say why a source failed.
  - Where a reason is shown, it does not lead to the fix. The X token is entered in Settings › X accounts, or in the token form on Sources.
- **Direction:**
  - Store and show the last error on Sources rows.
  - For known causes, add a fix link: X token → Settings › X accounts; rejected key → Settings › Model provider.

### UX-4 · medium · Latest during a run: the progress list grows with every source
- **Evidence:**
  - Screenshots [S]: `06-latest-running-1440.png` (8 rows; the digest headline at about 840 px); `06-latest-running-390.png` (the run takes the whole screen).
  - Code [C]: `frontend/src/pages/Home.tsx:81`.
  - Spec: "Every checked source shown during a run" (`openspec/specs/user-interface/spec.md:224-226`).
- **Problem:**
  - Most rows say "NEW ITEMS" or "NO NEW ITEMS". F1 found that information unnecessary after a run, and during a run it mostly adds scrolling.
  - With 20 or 30 sources the run bar becomes a page of its own.
- **Direction:** show the counts ("6 of 8 checked · 1 failed") plus only the problem rows, with a "Show every source" disclosure.
- **Status:** needs your decision, because the spec requires listing every checked source.

### UX-5 · medium · Settings: four save behaviours and five numbered steps
- **Evidence:**
  - Screenshots [S]: `15-settings-1440.png`, `04-settings-empty-1440.png`, `r-settings-scrolled-1440.png`.
  - Code [C]:
    - auto-save on test, on Model and on Reasoning: `frontend/src/pages/Settings.tsx:274-349`;
    - Save covers Provider, Base URL, key, Digest and YouTube: `Settings.tsx:364-404,527`;
    - Browser extension and X act immediately, outside the form: `Settings.tsx:532-595`;
    - numbered headings: `Settings.tsx:42-49`;
    - lede "Three quick steps, plus optional X accounts and a browser extension": `Settings.tsx:413`.
  - Measurement [M]: the headings read "Step 4: Browser extension" and "Step 5: X accounts".
- **Problem:**
  - Users cannot tell what is already saved (Model, Reasoning), what waits for Save (language, linked pages, items to show, the three switches), and what happens at once (connect, X token).
  - Save sits between steps 3 and 4, so sections 4–5 look as if they were not covered.
  - "Step 5" suggests that optional features are a required sequence, which contradicts the lede.
- **Direction:**
  - Number only the three setup steps, and present Browser extension and X accounts as one separate "Optional connections" group below the Save bar.
  - Say next to Model and Reasoning that they save immediately, or make them follow Save like the other fields.

### UX-6 · medium · Settings: irrelevant controls and inconsistent removals
- **Evidence:**
  - Screenshots [S]:
    - `04-settings-empty-1440.png`, `15-settings-1440.png`: "Test X token" and "Remove X token" are enabled with no token saved; "Delete all X data" shows when no X data exists;
    - `04-settings-empty-1440.png`: the "Connected browsers" heading has nothing under it.
  - Measurement [M]: "Delete all X data" is 580×41 px with its text centred. Every child of a settings section stretches across columns 4–9 (`frontend/src/styles/layout.css:41`), and `.btn` centres its content (`frontend/src/styles/components.css:17`).
  - Code [C]:
    - "Remove X token" and "Disconnect" act at once (`frontend/src/pages/Settings.tsx:190-198,244-252`);
    - source deletion and "Delete all X data" confirm inline (`Sources.tsx:312-322`, `Settings.tsx:583-592`).
- **Problem:**
  - Controls that cannot do anything add reading and invite error messages.
  - A destructive button as wide as the column is easy to trigger by clicking blank space. C7's review fixed the same problem for switches (its U7).
  - Removals behave three different ways: confirm, immediate, and immediate without a danger colour.
- **Direction:**
  - Show Test and Remove only when a token is saved, and Delete all X data only when X data exists. Give the browser list an empty line ("No browser connected yet").
  - Add `justify-self: start` for buttons in settings sections.
  - Choose one rule for removals: an inline confirmation or Undo.

### UX-7 · medium · Sources list: status and kind look the same, and Delete is the loudest element
- **Evidence:**
  - Screenshots [S]: `11-sources-1440.png`, `11-sources-390.png`.
  - Code [C]:
    - `.chip` and `.badge` share small caps, size and padding (`frontend/src/styles/components.css:9,44`);
    - `.chip-neutral` and `.badge-kind` are both `--muted` on `--neutral-soft` (`components.css:46,49`), so "NO NEW ITEMS" and "WEBSITE FEED" are identical;
    - Delete uses `--error` (`components.css:27`);
    - the kind appears twice per row, as an icon tile and as a badge with the same icon (`frontend/src/pages/Sources.tsx:325-326`).
- **Problem:**
  - When scanning for a broken source, status does not stand out from category.
  - Nine orange "Delete" labels pull the eye to the column needed least often.
- **Direction:**
  - Show the kind as quiet muted text after the URL and drop the duplicate icon. Keep tinted chips for status only.
  - Make Delete a neutral ghost button that turns red in the confirmation.

### UX-8 · medium · Digest items: controls look like labels, and Like and Feedback have no visible result
- **Evidence:**
  - Screenshots [S]: `10-latest-1440.png`, `20-feedback-open-1440.png`, `20-feedback-open-390.png`.
  - Code [C]:
    - ghost buttons are muted text with no border at rest (`frontend/src/styles/components.css:25`);
    - the controls are built at `frontend/src/components/DigestArticle.tsx:113-126`.
  - Spec `digest-history`: marks "MUST NOT change what later runs collect, summarize, or group".
- **Problem:**
  - Unpressed Bookmark, Like and Feedback read as small grey labels, and they only gain a box when pressed.
  - "Like" and "Feedback" both sound like rating the item.
  - Nothing in the UI uses likes or ratings (no list, no filter), so the user never sees a result.
  - At 1440 "Rated good" wraps onto its own line under the buttons.
  - Feedback looks the same whether its panel is open or closed.
  - The feedback panel's radio buttons are unstyled browser defaults (blue).
- **Direction:**
  - Give the buttons a visible resting affordance (a hairline border or an icon), and show the open state on Feedback.
  - Rename Feedback to "Rate summary".
  - Either surface likes and ratings somewhere (for example a filter on Bookmarks), or say in the hint what they are kept for.
- **Status:** the purpose of Like needs your decision.

### UX-9 · medium · Digest head and topics: "Items to show" trims without saying where
- **Evidence:**
  - Screenshots [S]:
    - `10-latest-1440.png`: "17 items · 8 sources · …", then "Showing the 10 most important of the 15 items in topics. Show all 15";
    - `21-show-all-1440.png`: the expanded state.
  - Code [C]:
    - the limit is built at `frontend/src/components/DigestArticle.tsx:212-239`;
    - the index counts are in the markup but hidden (`frontend/src/styles/components.css:112`), a deliberate C7 choice (`openspec/changes/archive/2026-10-14-redesign-ui-ux/tasks.md:213`).
  - Spec "Show only the most important items": "each index entry MUST count the topic's shown items". This is satisfied only in hidden markup.
- **Problem:**
  - Two lines show three different numbers (17, 15, 10).
  - A reader inside a topic cannot tell that it was trimmed.
  - A topic with no shown item disappears from the index entirely.
  - The only control is at the top of the page.
- **Direction:**
  - Show "N more in this topic" at the end of a trimmed topic, or visible index counts such as "Web platform 2/3".
  - Word the line from the reader's side ("Showing 10 of 15 summaries · Show all").

### UX-10 · medium · Sources, X address without a token: two primary buttons and an error for a valid address
- **Evidence:**
  - Screenshots [S]: `24-sources-x-needs-token-1440.png`, `-390`.
  - Code [C]:
    - Preview stays primary while no preview is open (`frontend/src/pages/Sources.tsx:281`);
    - "Save and preview" is primary (`Sources.tsx:296`);
    - `x_token_required` sets the field error, so the URL gets `aria-invalid` and `role="alert"` (`Sources.tsx:192-193,278-280`);
    - the copy is "X token needed." (`Sources.tsx:29`).
- **Problem:**
  - Two black primary buttons break the spec's "one primary action per state".
  - A correct address is shown as an error, with an orange border and an alert icon, although what is missing is a token.
  - The message does not say why a token is needed or that reads are billed.
- **Direction:**
  - Make Preview secondary while the token form is open.
  - Show the token step as an info notice rather than an error ("Following X accounts needs your own X API token. Reads are billed to your X developer account."), without marking the URL invalid.

### UX-11 · medium · Latest, first run and no sources: repeated guidance, contradicting copy
- **Evidence:**
  - Screenshots [S]:
    - `01-latest-first-run-1440.png`, `-390`: three versions of one instruction, and the alert action "Add sources";
    - `05-latest-no-sources-1440.png`: "Check your 0 sources…", an empty main column, and a rail with "0" and zero counts.
  - Code [C]:
    - the alert and its action: `frontend/src/pages/Home.tsx:318-320`;
    - the lede: `Home.tsx:288-291`;
    - the rail: `Home.tsx:329-336`.
- **Problem:**
  - The user reads the same instruction three times, and on a phone it fills a screen.
  - Zero counts and "your last digest" do not fit a user who has neither.
  - The alert's only action skips step 1.
- **Direction:**
  - Keep one guidance block per state: the rail steps, or the alert, not both.
  - Title the setup states for what they are ("Set up CatchUp", "Add your first sources").
  - Drop the zero counts from the rail when there are no sources.

### UX-12 · low · History and Bookmarks: Bookmarks is hard to find, and its order and naming are unclear
- **Evidence:**
  - Screenshots [S]: `12-history-1440.png`, `13-bookmarks-1440.png`.
  - Code [C]:
    - Bookmarks is not in the navigation (`frontend/src/components/AppShell.tsx:7-12`);
    - the Bookmarks lede and back link: `frontend/src/pages/Bookmarks.tsx:40-41`;
    - the list is ordered by bookmark time, which is never shown (`backend/src/catchup/api/marks.py:25`);
    - "From No. N" links to the top of the digest, not to the item (`Bookmarks.tsx:56-58`).
- **Problem:**
  - The only way in is a plain link on History.
  - "All digests" is another name for History.
  - "Newest first" looks wrong, because the dates the user sees are item dates.
- **Direction:**
  - Make Bookmarks reachable from the digest (for example a link after bookmarking), or add it to the navigation.
  - Say "Most recently bookmarked first", or show the bookmark date.
  - Label the back link "← History".

### UX-13 · low · Sources at phone width: misaligned rows (CSS cascade bug)
- **Evidence:**
  - Screenshots [S]: `11-sources-390.png`, where the chip and time are right-aligned and Delete is left-aligned.
  - Code [C]:
    - `@container (max-width: 640px)` sets `.source-status { justify-content: flex-start }` and `.source-time { text-align: left }` (`frontend/src/styles/layout.css:76-77`);
    - later rules of the same specificity in `frontend/src/styles/components.css:158-159` override them, because `components.css` is imported after `layout.css` (`frontend/src/main.tsx:3-6`).
- **Problem:** the eye zig-zags across each row, and each row is about 215 px tall, so 9 sources take about two phone screens.
- **Direction:** raise the specificity of the container rules, or move them after the component rules. Consider putting the time and Delete on one line.

### UX-14 · low · Latest and saved digest, 901–1100 px: long lines
- **Evidence:**
  - Measurement [M], longest full line of a summary:

    | Window | Characters per line |
    |---|---|
    | 1440 | 75–81 |
    | 1101 | 65–71 |
    | 1100 | 99–107 |
    | 1024 | 91–99 |
    | 901 | 81–87 |

  - Screenshot [S]: `10-latest-1024.png`.
  - Code [C]: the side-by-side layout applies only above 1100 px (`frontend/src/styles/layout.css:26-32`).
- **Problem:** laptop-sized or split-screen windows read at about 100 characters per line. The spec sets 80 only at 1440, and WCAG 1.4.8 (AAA) asks for 80.
- **Direction:** cap `.item-body` at about 70ch in the stacked range.

### UX-15 · low · All screens: typography has drifted since C7
- **Evidence:**
  - The "Creator updates" heading computes to Iowan Old Style 700 at 24.75 px, while topic titles are Big Caslon 600 at 23.2 px [M]. `.creator-title` has only a grid rule (`frontend/src/styles/layout.css:22`) and no type rule [C]. See `10-latest-1440.png` (bottom).
  - Chinese item titles render visibly lighter than Latin titles in the same list [S]: "旧城更新里的步行街实验" in `10-latest-1440.png`, "地铁站口的十分钟" in `14-digest-no1-1440.png`. This depends on the installed fonts.
  - Primary buttons use small caps and secondary buttons sentence case, so the same Generate button changes face after a run (`07` against `10`) [S].
  - In the configuration-error state, the primary "Check settings" is normal size beside a large secondary "Try again" (`frontend/src/pages/Home.tsx:268-272`) [C]. This state was not seen in a screenshot.
- **Direction:**
  - Give `.creator-title` the topic-title rule.
  - Check the CJK heading weight on macOS and Windows.
  - Make the primary button of a pair at least as large as the secondary one.

### UX-16 · low · Sources, History, Bookmarks and Settings: empty states differ
- **Evidence:**
  - Screenshots [S]:
    - `02-sources-empty-1440.png`: icon, dashed box, and rounded example pills that look clickable but are not;
    - `03-history-empty-1440.png`: icon, dashed box and a primary button;
    - Settings: the empty "Connected browsers" heading;
    - Latest with no sources: a blank main column.
  - Code [C]:
    - Bookmarks has no icon (`frontend/src/pages/Bookmarks.tsx:46-50`);
    - the lists of supported kinds disagree:
      - the Sources empty state lists no X or Bilibili (`frontend/src/pages/Sources.tsx:309-310`);
      - the rail lists Bilibili but not X (`Sources.tsx:337-343`);
      - the lede says "social profiles".
- **Direction:**
  - Use one empty-state pattern: left-aligned on the C7 grid, an optional icon, one action.
  - Use one list of supported kinds for the lede, the rail and the empty state.

### UX-17 · low · Dark theme: native controls stay light
- **Evidence:**
  - Screenshot: `r-feedback-open-1440-dark.png` (white "Poor" radio, blue "Good").
  - Measurement [M]: computed `color-scheme` is `normal`.
  - Code [C]: `frontend/src/styles/tokens.css:42` switches only the tokens, and the radios have no `accent-color` (`frontend/src/styles/components.css:123-124`).
- **Direction:** declare `color-scheme: light dark` on `:root`, and `accent-color: var(--accent)`.
- **Not verified:** whether native `select` popups and scrollbars are also affected.

### UX-18 · low · All screens: copy

| Where | Now | Problem | Direction |
|---|---|---|---|
| Latest with no sources, lede (`frontend/src/pages/Home.tsx:291`) | "Check your 0 sources and summarize everything new since your last digest." | 0 sources, no last digest | "Add a source to start. Each digest covers what is new since the previous one." |
| Latest first run, lede (`Home.tsx:289`) | "…what is new since your last digest." | No last digest exists | "CatchUp checks the sources you follow and summarizes what is new." |
| Run result when all checks failed (`Home.tsx:91,95`) | "No new content · Nothing new since your last digest" | False reassurance | See UX-2 |
| Check error (backend message shown raw, `Home.tsx:50`) | "The source host could not be resolved." | Technical wording, and no next step | "Couldn't reach this site. Check your internet connection." |
| X token on Sources and in run rows (`frontend/src/pages/Sources.tsx:29`) | "X token needed." | Terse, and shown as an error | "Add your X API token to follow X accounts." See UX-10 |
| Source counts (`Sources.tsx:303` against `Home.tsx:274`) | "Your sources 9" against "8 sources" | "Saved from browser" counted in one place only | Count it the same way everywhere, or say "8 sources + pages saved from the browser" |
| Back link (`frontend/src/pages/Bookmarks.tsx:41`, `frontend/src/pages/DigestView.tsx:36,40`) | "← All digests" | The navigation calls it History | "← History" |
| Bookmarks lede (`Bookmarks.tsx:40`) | "newest first" | The bookmark time is not shown | "Most recently bookmarked first." |
| Linked pages note (`frontend/src/pages/Settings.tsx:494-497`) | Character counts, request limits, robots.txt | Too technical for the choice it supports | "Reading linked pages makes summaries more complete; runs take longer and use more tokens." Move the numbers into a details disclosure |
| Items to show note (`Settings.tsx:508-510`) | Three sentences about 1–5 ratings | Explains the mechanism, not the effect | "Long digests show their most important items first, with a button to show the rest. Creator updates are always shown." |
| Feedback state (`frontend/src/components/DigestArticle.tsx:125`) | "Rated good" | Lower case, while the radio says "Good" | "Rated: Good" |
| Browser list (`Settings.tsx:552-557`) | "Chrome on this Mac Connected 27 Nov 2026, 23:38 Last used: 27 Nov 2026, 23:38" | Runs together with no separators | "Chrome on this Mac · connected 27 Nov, 23:38 · last used 27 Nov, 23:38" |
| X billing note (`Settings.tsx:582`) | Link text "spending limit in the X console" | Goes to the CatchUp README | See A11Y-3 |
| Rail counts (`Home.tsx:333`) | "N websites" | The kind is called "Website feed" elsewhere | Use one name |

---

## 4. Consistency across screens

| Element | Inconsistency | Findings |
|---|---|---|
| Masthead | Full on Latest (the most-read screen); compact on a saved digest; on a phone, centred on Latest and left-aligned and wrapped on a saved digest | UX-1, UX-15 |
| Chips and badges | Status chips and kind badges are styled the same; neutral chips and kind badges are pixel-identical | UX-7 |
| Destructive actions | Source Delete: orange, confirms. Delete all X data: orange, confirms, 580 px wide. Remove X token and Disconnect: grey, immediate | UX-6, UX-7 |
| Primary buttons | Small caps for primary, sentence case otherwise, so the same control changes face; two primaries in the X-token flow; a smaller primary beside a larger secondary for configuration errors | UX-10, UX-15 |
| Save models | Settings: auto-save on test, on Model and on Reasoning; a Save button; immediate actions for the browser extension and X | UX-5 |
| Links against buttons | "Manage sources", "Bookmarks", "← All digests" are text links; "Show all 15", Bookmark, Like and Feedback are ghost buttons that look like bold text; the first-run alert's "Add sources" is a link styled as a ghost button | UX-8, UX-11 |
| Empty states | Dashed and centred with an icon (Sources, History); dashed without an icon (Bookmarks); a bare heading (Connected browsers); a blank column (Latest with no sources) | UX-16 |
| Rails | Present on Sources, History and the Generate screen; absent on Latest with a digest, on Bookmarks and on Settings. These follow the spec, but Bookmarks leaves a third of the width empty | (spec'd) |
| Naming | History / "All digests"; "websites" / "Website feed"; "Your sources 9" / "8 sources"; "Like" / "Feedback" / "Rated" | UX-12, UX-18 |
| Supported kinds | The lede, rail and empty state each list a different set | UX-16 |
| Headings | "Creator updates" uses a different face and weight from topic titles | UX-15 |

---

## 5. Accessibility audit (WCAG 2.1 AA)

### Summary

| | Count |
|---|---|
| Failures against 2.1 A or AA | 3: A11Y-1 (3.1.2, AA), A11Y-2 (4.1.3, AA), A11Y-3 (2.4.4, A) |
| Advisory items within 2.1 | 4: A11Y-4 to A11Y-7 |
| By severity | 0 high, 2 medium, 5 low |

The baseline is strong. The criteria checked and passed are listed after the findings.

### Findings

#### Perceivable

| # | Issue | WCAG | Severity | Screen and state | Evidence | Direction |
|---|---|---|---|---|---|---|
| A11Y-1 | Chinese item titles, source names and Creator update titles inherit `lang="en"`, so screen readers read them with the English voice | 3.1.2 Language of Parts | medium | Latest, saved digest, Bookmarks, Sources, run bar | [M] `旧城更新里的步行街实验` and `城市与设计`: nearest `lang` is `en`. [C] No `lang` on the item title or meta (`frontend/src/components/DigestArticle.tsx:183-188`). Deliberate in `design.md` D4 ("Item titles have no `lang`"), because the feed language is not stored | Tag text that is clearly in Han script with `lang="zh"` (a Unicode script check), or store the feed's language when the source is collected |
| A11Y-7 | The progress track is 1.12:1 (light) and 1.15:1 (dark) against the page, so at 0% the bar is almost invisible | 1.4.11 Non-text Contrast | low (passes) | Latest, during a run | [S] `06-latest-running-1440.png`. [C] `frontend/src/styles/components.css:89-91` | Passes, because the visible label "Items summarized: X of Y" carries the same information. Optionally give the track a 1 px `--muted` outline |

#### Operable

| # | Issue | WCAG | Severity | Screen and state | Evidence | Direction |
|---|---|---|---|---|---|---|
| A11Y-3 | The link "spending limit in the X console" goes to the CatchUp README, not to X | 2.4.4 Link Purpose (In Context) | low | Settings › X accounts | [C] `frontend/src/pages/Settings.tsx:582` | Rename it ("how to set a spending limit") or link to the X developer console |
| A11Y-5 | Optional sections are announced as "Step 4: Browser extension" and "Step 5: X accounts". On Latest the run result has no heading (the compact view uses `p.section-label`), so heading navigation skips it | 2.4.6 Headings and Labels (advisory) | low | Settings; Latest after a run | [M] heading texts. [C] `Settings.tsx:46-47`; `frontend/src/pages/Home.tsx:37,97` | Number only the setup steps (UX-5). Give the run result a heading, even a visually small one |

#### Understandable

| # | Issue | WCAG | Severity | Screen and state | Evidence | Direction |
|---|---|---|---|---|---|---|
| A11Y-4 | A valid X address is marked `aria-invalid="true"` and announced as an alert ("X token needed."), although the missing piece is the token | 3.3.1 / 3.3.3 (advisory: misidentified error) | low | Sources, X address without a token | [C] `frontend/src/pages/Sources.tsx:192-193,278-280`. [S] `24-sources-x-needs-token-1440.png` | Do not mark the URL invalid. Announce the token step as a status, and move focus to the token field |
| A11Y-6 | "Possible gap" is explained only in a `title` tooltip on Latest, which keyboard and touch users cannot open. On Sources the rail explains it on wide windows only, and on a phone the explanation is at the end of the page | 3.3.2 / 1.3.1 (advisory) | low | Latest run bar; Sources | [C] `frontend/src/pages/Home.tsx:47-48`; `Sources.tsx:112-113,345-346` | Put a short visible explanation next to the chip, or link to it |

#### Robust

| # | Issue | WCAG | Severity | Screen and state | Evidence | Direction |
|---|---|---|---|---|---|---|
| A11Y-2 | The run-end status is "No new content" or "Digest ready: N items" and never mentions failed sources. In state `08` a screen-reader user hears "No new content" while all 8 checks failed | 4.1.3 Status Messages | medium | Latest after a run | [C] `frontend/src/pages/Home.tsx:246-252` | Append "· N sources need attention", and lead with the all-failed message from UX-2 |

### Colour contrast (computed from the tokens; the same values are on screen)

| Element | Light | Dark | Required | Pass? |
|---|---|---|---|---|
| Body text (`--fg` on `--bg`) | 16.2 | 14.8 | 4.5 | ✅ |
| Navigation links, ghost buttons, item meta (`--muted` on `--bg`) | 8.13 | 8.65 | 4.5 | ✅ |
| Feed URL, check time, history counts, upcoming step (`--subtle` on `--bg`) | 5.33 | 5.04 | 4.5 | ✅ |
| Chip "New items" (`--ok` on `--ok-soft`) | 5.56 | 8.04 | 4.5 | ✅ |
| Chip "Possible gap" and "Rate limited" (`--warn` on `--warn-soft`) | 5.45 | 7.99 | 4.5 | ✅ |
| Chip "Failed" (`--error` on `--error-soft`) | 5.11 | 7.52 | 4.5 | ✅ |
| Neutral chip, kind badge, reason label (`--muted` on `--neutral-soft`) | 7.23 | 7.52 | 4.5 | ✅ |
| Check errors, field errors, Delete (`--error` on `--bg`) | 5.53 | 9.44 | 4.5 | ✅ |
| Solid Delete button (`--surface` on `--error`) | 5.78 | 8.91 | 4.5 | ✅ |
| Cancel in the delete confirmation (`--muted` on `--error-soft`) | 7.52 | 6.88 | 4.5 | ✅ |
| Eyebrow, index title, rail titles, edition number (`--accent` on `--bg`) | 8.18 | 6.19 | 4.5 | ✅ |
| Done stepper step (`--ok` on `--bg`) | 5.75 | 9.84 | 4.5 | ✅ |
| Risk note (`--fg` on `--warn-soft`) | 15.4 | 11.5 | 4.5 | ✅ |
| Focus ring (`--accent` on `--bg`) | 8.18 | 6.19 | 3.0 | ✅ |
| Focus ring on the delete-confirmation row (`--accent` on `--error-soft`) | 7.56 | 4.93 | 3.0 | ✅ |
| Switch off boundary (`--muted` ring) | 8.13 | 8.65 | 3.0 | ✅ |
| Progress fill against track | 7.27 | 5.39 | 3.0 | ✅ |
| Progress track against page | 1.12 | 1.15 | 3.0 | ⚠ passes through the text label (A11Y-7) |

Readability, not a contrast failure: chips, badges, the eyebrow and the index title use `all-small-caps` at 0.78–0.86 em, which makes the glyphs about 10 px tall [J]. Status chips carry important information at that size. C7's review moved reason labels to sentence case for the same reason, and the same could be considered for status chips.

### Keyboard navigation [M] (real Tab and Enter presses in headless Chrome)

| Screen | Tab order | Focus visible | Notes |
|---|---|---|---|
| All screens | Skip link → wordmark → 4 navigation links → page content | ✅ 2 px accent outline, and `:focus-visible` matched on every stop | Enter on the skip link moves focus to `main`; the next Tab lands on Generate |
| Latest | Generate → Manage sources → Show all 15 → 7 index links → for each item: title link, Bookmark, Like, Feedback | ✅ | Enter on an index link moves focus to that section (`#t1`). Ten items mean 40 stops before Creator updates; the index makes this bearable |
| Sources | URL → Preview → one Delete per row | ✅ | Opening a delete confirmation moves focus to Cancel (seen in `22-sources-delete-confirm-*`) |
| Settings | Provider → Base URL → API key → Test → Model → Reasoning → Language → Linked pages → Items to show → 3 switches → Save → Browser name → Connect → Disconnect → X token → Save X token → Test X token → Remove X token → the billing-note link → Delete all X data | ✅ The switch ring is drawn on the track | One small detour: focus goes from "Remove X token" up to the margin-note link, then down to "Delete all X data" |
| Saved digest | ← All digests → index → items | ✅ | |

### Screen reader (from the DOM; no real screen reader was used)

| Element | Announced as | Issue |
|---|---|---|
| Landmarks | banner, navigation "Main", main, complementary "About this page", navigation "In this digest", sections named by topic | ✅ |
| Digest headings | h1 date → h2 topic (with `lang`) → h3 item title → h2 Creator updates → h3 source ("Podcast: Build Small") | ✅ The kind prefix is good |
| Chinese item title | "旧城更新里的步行街实验 (opens the original)", read in English | ❌ A11Y-1 |
| Item controls | "Bookmark Running a 7B model…", pressed / not pressed; "Feedback on …", expanded / collapsed | ✅ Names include the item, and the visible label comes first (2.5.3) |
| Run end | "No new content" | ❌ Failures are left out (A11Y-2) |
| Settings headings | "Step 4: Browser extension" | ⚠ A11Y-5 |
| X address without a token | URL "invalid entry", alert "X token needed." | ⚠ A11Y-4 |

### Criteria checked and passed

| Criterion | Result |
|---|---|
| 1.3.1 Info and Relationships | Landmarks, headings, labelled fields, `fieldset` and `legend`, the stepper with "(done)", "(in progress)", "(next)" |
| 1.4.1 Use of Color | Pressed states add a check mark and a border; every chip has text; errors have an icon and text |
| 1.4.3 Contrast (Minimum) | All text pairs in both themes (table above) |
| 1.4.10 Reflow | No horizontal scroll at 320 px [M] on Latest, Latest with Feedback open, Latest with Show all, saved digest, Sources, Sources with the delete confirmation open, History, Bookmarks and Settings |
| 1.4.11 Non-text Contrast | Input borders, the switch ring and the focus ring |
| 2.1.1 Keyboard | Every control is a native button, link or field |
| 2.3.3 Animation from Interactions (AAA) and 2.2.2 Pause, Stop, Hide | The only motion is the switch transition and smooth scrolling, and both stop under `prefers-reduced-motion` (`frontend/src/styles/base.css:15`, `frontend/src/components/useJump.ts`) |
| 2.4.1 Bypass Blocks | Skip link verified |
| 2.4.2 Page Titled | A title per screen ("Latest · No. 3 · CatchUp", "No. 1 · 24 Nov 2026 · CatchUp", …) |
| 2.4.3 Focus Order | Logical |
| 2.4.7 Focus Visible | Verified on every stop |
| 3.3.1 / 3.3.2 Error identification and labels | On Sources and Settings, fields carry `aria-invalid` and `aria-describedby` |
| 4.1.2 Name, Role, Value | `aria-pressed` and `aria-expanded` on item controls; `role="switch"` |

### Beyond the target (WCAG 2.2 AA and AAA; for information)

- **2.5.8 Target Size (Minimum), 2.2 AA** [M]:
  - Smallest targets:
    - the Feedback radio labels, 55–61×22 px;
    - standalone text links: "Bookmarks" on History (83×22), "Manage sources" (117×22), "From No. N · date" (about 20 px tall).
  - Everything else is at least 24 px: the navigation is 28 px on a phone and 32 px on a desktop; item buttons and Delete are 32 px; fields are 39–41 px.
  - Most small targets probably pass through the spacing or inline exceptions. The radios are the clearest gap.
- **2.5.5 Target Size (Enhanced), AAA, 44 px:** almost every control fails (navigation 28–32 px, item buttons 32, Delete 32, fields 39–41). Only History rows and the wordmark pass.
- **2.4.11 Focus Not Obscured (Minimum), 2.2 AA:**
  - The sticky Save bar covers about 75 px at the bottom of a phone screen (`r-settings-viewport-390.png`).
  - `scroll-padding-bottom: 5rem` (`frontend/src/styles/layout.css:46`) should keep focused fields clear.
  - Not verified field by field.
- **1.4.8 Visual Presentation, AAA:** lines of 91–107 characters at 901–1100 px (UX-14).

---

## 6. What works well and should be kept

- **The C7 section-row layout at 1101 px and wider:**
  - the topic title and a one-line overview on the left, uniform summaries on the right;
  - 75–81 characters per line at 1440 [M];
  - topics are quick to scan, and the 3 px rules give each topic a clear start.
- **One primary action per state, mostly respected:**
  - first run → Set up your model;
  - no sources → Add sources;
  - ready → Generate;
  - after success → no primary action.
  - Disabled Generate always has a visible reason.
- **F1 is addressed:** after a clean run, the run bar is one line, and only the sources that need attention are listed.
- **Accessibility mechanics:**
  - strict AA contrast in both themes;
  - a visible focus ring on every stop;
  - the skip link and index links move focus [M];
  - one run status region;
  - `aria-pressed` and `aria-expanded`;
  - control names that include the item title;
  - errors linked to their fields;
  - reduced motion respected;
  - no horizontal scroll at 320 px anywhere [M].
- **The inline delete confirmation on Sources:** it stays in place, moves focus to Cancel and says "Saved digests will remain available."
- **Settings sections 1–3:**
  - the saved key shown as text ("Saved key ending in 0000");
  - the YouTube Terms of Service risk note directly under its switch;
  - the privacy note in the margin;
  - a sticky Save bar.
- **Creator updates:** grouped by source with the kind, sentence-case reasons ("No transcript within 7 days"), and an honest lede.
- **History:** whole-row links with the edition number, date and time, and a topic preview. It is the most coherent screen.
- **The dark theme:** carefully tuned tokens, an inverted primary button, and chips at 7.5–8:1.
- **The tone of the copy is calm and specific**, for example "Podcasts and videos are summarized only from transcripts or captions." UX-18 is about specific strings, not the voice.

---

## 7. Could not verify

- Behaviour with a real screen reader (VoiceOver or NVDA). The screen-reader table is derived from the DOM.
- States that were not in the screenshots and could not be produced without changing data:
  - a failed run (interrupted, or a configuration error with "Check settings");
  - a rate-limited source;
  - a successful source preview card;
  - Bilibili and YouTube with captions on;
  - item images;
  - a digest with only Creator updates;
  - "Other language";
  - the browser connection token and Copy;
  - a saved X token and the X deletion confirmation;
  - partial-save messages;
  - the offline page.
  - The configuration-error button sizes (UX-15) come from the code only.
- Font rendering on Windows and Linux, including the CJK heading weight.
- Native `select` popups and scrollbars in the dark theme.
- 200% browser zoom (approximated by the 320 px reflow check) and 1.4.12 Text Spacing.
- Whether the sticky Save bar ever hides a focused field (2.4.11).

---

## 8. Priority recommendations

1. **Make Latest a reading screen.**
   - Use the compact masthead when a digest is shown (UX-1; needs your decision, because the spec requires the full masthead).
   - Reduce the run result to one honest line, with an explicit all-failed case and grouped identical errors (UX-2).
   - Include failures in the status announcement (A11Y-2).
   - Decide whether a run should list every source (UX-4).
2. **Give failures a next step.** Keep the last error on Sources rows and link known causes to their fix in Settings (UX-3, UX-10, A11Y-4).
3. **Simplify Settings.**
   - Use three numbered steps plus an "Optional connections" group, and say what saves when (UX-5).
   - Hide controls that cannot act, fix the 580 px Delete target, and use one rule for removals (UX-6).
4. **Clarify the digest controls.** Give item buttons a resting affordance, give Like and Feedback a clear purpose (UX-8), show where "Items to show" trimmed (UX-9), and separate status chips from kind labels on Sources (UX-7).
5. **Mark the language of Chinese titles and source names** (A11Y-1), and fix the small items: the link purpose (A11Y-3), the phone cascade bug (UX-13), the line length at 901–1100 px (UX-14), the Creator heading face (UX-15), `color-scheme` (UX-17), and the copy list (UX-18).

---

## Verification by Claude Code (2026-11-28)

Every finding was checked against the code at `ed172a4`, the specs, or the screenshots before it was used. None was rejected. Three need a decision by the user, because the fix changes a spec requirement or reverses an earlier decision; one is partly outside this change.

| Finding | Result | How it was checked |
|---|---|---|
| UX-1 | Confirmed; **needs a decision** | The first topic rule is at about 565 px in `10-latest-1440`; `openspec/specs/user-interface/spec.md:36` requires the full masthead on the main screen; the October goal of 50% of a 900 px window is in the archived `design.md:39` |
| UX-2 | Confirmed | (a) `08-latest-no-new-content-390`; (b) the run bar prints `run.sources_total` (`frontend/src/pages/Home.tsx:93`) and the headline prints `digest.source_count` (`frontend/src/components/DigestArticle.tsx:228`) |
| UX-3 | Confirmed; the fix needs a small backend change | `GET /api/sources` returns `last_check_status` and `http_status` but no error text (checked on the demo instance) |
| UX-4 | Confirmed; **needs a decision** | The scenario "Every checked source shown during a run" (`spec.md:224-226`) |
| UX-5 | Confirmed | Auto-saves at `Settings.tsx:274-349`; the form Save at `:364-404`; sections 4–5 outside the form at `:532-595`; numbered headings at `:42-49` |
| UX-6 | Confirmed | "Test X token" and "Remove X token" render unconditionally (`Settings.tsx:576-578`); `removeX` and `disconnectBrowser` act at once (`:190-198`, `:244-252`) |
| UX-7 | Confirmed | `.chip-neutral` and `.badge-kind` are both `--muted` on `--neutral-soft` (`components.css:46,49`) and share one size and caps rule (`:9,44`) |
| UX-8 | Confirmed; the purpose of Like is outside this change | Ghost buttons have no resting border (`components.css:25`). Ratings are kept for the summary-quality evaluation (#10), as decided in `add-item-bookmarks-and-feedback` (#8); this change does not give likes a new use |
| UX-9 | Confirmed, and it is also a spec gap | `spec.md:524` says "each index entry MUST count the topic's shown items", but `.toc-count { display: none; }` (`components.css:112`) hides the count from sight and from assistive technology |
| UX-10 | Confirmed | Preview stays primary (`Sources.tsx:281`) beside the primary "Save and preview" (`:296`); `x_token_required` is a field error (`:192-193`) |
| UX-11 | Confirmed | The lede and alert at `Home.tsx:288-291,318-320`; the rail counts at `:329-336` |
| UX-12 | Confirmed; where Bookmarks is reached from **needs a decision** | `AppShell.tsx:7-12`; `Bookmarks.tsx:40-41` |
| UX-13 | Confirmed | `layout.css:76-77` and `components.css:158-159` have the same specificity, and `components.css` loads last (`main.tsx:3-6`); container queries add no specificity |
| UX-14 | Confirmed from the screenshot | `10-latest-1024` shows lines of about 95 characters; the side-by-side layout starts above 1100 px (`layout.css:26`) |
| UX-15 | Confirmed for the Creator heading and the button faces | `.creator-title` has only a grid rule (`layout.css:22`). The CJK weight depends on installed fonts and was not checked further |
| UX-16 | Confirmed | `Sources.tsx:305-310,336-348`; `Bookmarks.tsx:46-50` |
| UX-17 | Confirmed | No `color-scheme` or `accent-color` in the stylesheets |
| UX-18 | Confirmed | Each string is at the cited line |
| A11Y-1 | Confirmed; **needs a decision** | Item titles carry no `lang` (`DigestArticle.tsx:183-188`), as decided in October (archived `design.md`, D4) |
| A11Y-2 | Confirmed | The status text at `Home.tsx:246-252` never mentions failed checks |
| A11Y-3 | Confirmed | The link at `Settings.tsx:582` goes to the README |
| A11Y-4 | Confirmed | Same code as UX-10 |
| A11Y-5 | Confirmed | `Settings.tsx:46-47`; the compact run result uses `p.section-label` (`Home.tsx:37`) |
| A11Y-6 | Confirmed | The explanation is only a `title` on Latest (`Home.tsx:47-48`) |
| A11Y-7 | Confirmed; passes 1.4.11 through its text label | `components.css:89-91` |
