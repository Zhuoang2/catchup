# Research: the main screens as they are today (#11)

- Date: 2026-11-28
- Query: How do the main screens (Latest with its run states, Sources, History, Bookmarks, a saved digest, Settings) look and behave today, after the October redesign and the 28 later changes that touched the UI? What do the specs require of them, and how are they tested?
- Git ref: `main` @ `ed172a4`
- Change: `polish-main-screens`
- Issue: [#11](https://github.com/Zhuoang2/catchup/issues/11) "UI/UX prototype and polish": "Prototype the main screens (sources, generate with progress, digest reading, history) with AI tools, review them, then polish. Record the iterations as UI/UX prototyping evidence for the course."
- Appendix: `ui-inventory.md`, a complete inventory of the UI code with `path:line` references. This document summarizes it and adds what the rendered screens show.

## Summary

The interface is the "C7 · Front page grid" direction chosen on 2026-10-06 in `redesign-ui-ux` (#24): a newspaper-style masthead, a 12-column grid with subgrid section rows, system serif fonts with CJK fallbacks, small caps for labels, zero radii, rules instead of boxes, and light and dark themes that follow the system. Since then 28 archived changes have added to it one feature at a time: the latest digest on the main screen, run progress and attention sources, images and captions, linked pages, the browser extension and X groups in Settings, the provider and reasoning settings, bookmarks, likes and feedback, and "Items to show". No change since the redesign has replaced the token set or the grid (`ui-inventory.md` §8).

There are six routes and four navigation items (Latest, Sources, History, Settings). Bookmarks is reached from a link on History. Latest has two layouts: a "Generate digest" screen with a side rail while no digest exists, and the newest digest with a run bar above it once one does. The styling is four hand-written stylesheets (358 lines) with tested AA tokens. `user-interface` has 21 requirements and 91 scenarios. The frontend has 400 tests in 16 files, with axe checks in 9 of them.

The screenshots in `screenshots/before/` show every main screen and state at 1440 px, most at 390 px, the main screen at 1024 px, and three screens in the dark theme.

## How the screenshots were made

- **Instance.** A throwaway container built from `main` `ed172a4` on port 8811, with its own volume, and a second empty one on port 8812 for the empty states and the run in progress. Both were separate from the user's instance on port 8800.
- **Data.** Invented, so no real site, account, or model key was used:
  - eight sources inserted into the database, one of each common kind: four website feeds (one in Chinese), a podcast, a YouTube channel, a social profile, and an X account; their hosts end in `.example`;
  - 28 items in three batches, with pre-written summaries and importance ratings, plus one page saved through the extension API;
  - a stub OpenAI-compatible model on the host (`stub-model-large`) that returns those summaries and topic groupings;
  - three digests over four days, four bookmarks, two likes, one Good and one Poor rating, and "Items to show" set to 10.
- **Check outcomes.** The invented hosts do not resolve, so every check really fails. For the screenshots after a run, the demo script replaced those failures with plausible outcomes (new items, no new items, one possible gap). The X account's failure ("X token needed") is real. `08-latest-no-new-content-390` keeps the real failures.
- **Capture.** Headless Chrome driven through the DevTools protocol, with real device emulation (`mobile: true` at 390 px) and `prefers-color-scheme` emulation. Each shot is a full page unless the name says otherwise. No shot has horizontal overflow: `scrollWidth - clientWidth` was 0 for every page.
- **Files.** The PNGs are stored with a 128-color palette, 3.3 MB in total. The scripts (`demo/`) can reproduce them and take the matching "after" set.

| File | Screen and state |
|---|---|
| `01-latest-first-run-1440`, `-390` | Latest, no model yet |
| `02-sources-empty-1440`, `03-history-empty-1440` | Sources and History with nothing saved |
| `04-settings-empty-1440`, `-390` | Settings before a key is saved |
| `05-latest-no-sources-1440`, `-390` | Latest, model set, no sources |
| `06-latest-running-1440`, `-390` | A run in progress (viewport only) |
| `07-latest-run-finished-1440` | Latest right after a successful run |
| `08-latest-no-new-content-390` | Latest right after a run with nothing new |
| `10-latest-1440`, `-1024`, `-390`, `-1440-dark`, `-390-dark` | Latest showing the newest digest (15 items in 6 topics, limited to 10; 2 Creator updates) |
| `11-sources-1440`, `-390` | Sources with nine rows |
| `12-history-1440`, `-390` | History with three digests |
| `13-bookmarks-1440`, `-390` | Bookmarks with four items |
| `14-digest-no1-1440`, `-390` | A saved digest opened from History |
| `15-settings-1440`, `-390`, `-1440-dark` | Settings with a saved key and a connected browser |
| `20-feedback-open-1440`, `-390` | The feedback panel open (viewport) |
| `21-show-all-1440` | "Show all 15" activated |
| `22-sources-delete-confirm-1440`, `-390` | Inline delete confirmation (viewport) |
| `23-sources-preview-error-1440` | A preview that fails (viewport) |
| `24-sources-x-needs-token-1440`, `-390` | An X address pasted without a token (viewport) |

## Detailed findings

### App shell
- Routes: `/` Latest, `/sources`, `/settings`, `/digests` History, `/bookmarks`, `/digests/:id`. There is no catch-all route (`frontend/src/App.tsx:10-24`).
- The masthead holds the wordmark, today's date, and the navigation (`frontend/src/components/AppShell.tsx:21-35`). It is compact (one row, no date) on `/digests/:id` and on every screen below 900 px (`frontend/src/styles/layout.css:51-61`). On Latest at 1440 px it ends at about 178 px from the top (`10-latest-1440`).
- History is marked current on History, on a saved digest, and on Bookmarks (`AppShell.tsx:29`).
- Document titles: "Latest · No. N · CatchUp", "Sources · CatchUp", "No. N · {date} · CatchUp", and so on (`ui-inventory.md` §1).

### Latest (`frontend/src/pages/Home.tsx`, 347 lines)
- Without a saved digest, the page is a "Generate digest" headline, one action row, alerts, the run card, and a rail ("Getting started" on first run, otherwise "Your sources" with counts by kind, and "How it works") (`Home.tsx:287-344`; `01-latest-first-run-1440`, `05-latest-no-sources-1440`).
- With a digest, the page is the digest itself, with a run bar above its headline: the Generate button and "N sources · Manage sources" (`Home.tsx:256-286`; `10-latest-1440`). There is no rail.
- The primary action changes by state: "Set up your model", "Add sources", "Generate digest", "Check settings", or "Try again". After a successful run or one with nothing new, Generate turns secondary (`Home.tsx:259-272,302-306`; `07-latest-run-finished-1440`).
- While running, the run bar shows a three-step stepper, a progress bar with "Sources checked", "Linked pages read", or "Items summarized: X of Y", and every source's check outcome. The shown digest stays below (`Home.tsx:65-84`; `06-latest-running-1440`).
- After a run in the same visit, one line reads "Your digest is ready · 5 items · 8 sources · Tokens: …" or "No new content · Nothing new since your last digest · Tokens: 0 in / 0 out", then shaded held-back notes ("1 item waiting for transcripts or captions"), then "Needs attention" with only failed or possible-gap sources (`Home.tsx:86-107`; `07-latest-run-finished-1440`, `08-latest-no-new-content-390`).
- After a reload, the run bar shows only Generate and the source count. The outcome of the last run is not shown again (`10-latest-1440`).
- One screen-reader status region announces run progress and results (`Home.tsx:246-252,345`).

### The digest (`frontend/src/components/DigestArticle.tsx`, 284 lines; shared by Latest and `/digests/:id`)
- Head: the eyebrow "Digest · No. N", the date and time as the `h1`, a meta line "N items · N sources · {model} · Tokens: X in / Y out", and the "Items to show" line with "Show all M" (`DigestArticle.tsx:226-239`). On Latest the masthead date and the headline date are the same day in the screenshots (`10-latest-1440`).
- "In this digest" lists the topics and "Creator updates" as in-page links. Item counts per entry exist in the markup but are hidden by CSS (`DigestArticle.tsx:243-251`; `frontend/src/styles/components.css:112`).
- Each topic is a row with its title and overview in columns 1–3 and its items in columns 4–12. Above 1100 px each item puts its meta line, title, and actions in the first three item columns and its summary in the rest; from 901 to 1100 px they stack; at 900 px and below everything is one column (`layout.css:21-32,55-70`; `10-latest-1440`, `10-latest-1024`, `10-latest-390`).
- Item actions are three small ghost buttons, "Bookmark", "Like", and "Feedback". Pressed toggles get a border and a check mark, and "Rated good" or "Rated poor" follows Feedback once a rating is saved. In the 1440 screenshot the actions of one item wrap onto two lines when both toggles are pressed (`DigestArticle.tsx:114-126`; `10-latest-1440`).
- The feedback panel opens under the actions, inside the item's left columns: Good and Poor radios, an optional note of up to 500 characters, and "Save feedback", "Remove feedback", and "Cancel" (`DigestArticle.tsx:128-151`; `20-feedback-open-1440`).
- With "Items to show" set, topics with no shown item are dropped, and "Show all M" shows the rest in place (`frontend/src/components/topItems.ts:3-12`; `10-latest-1440` shows 10 of 15, and "Cities and design" shows 1 of its 2 items; `21-show-all-1440`).
- Creator updates come last: one group per source, with the title link, the time, and a reason chip such as "Caption fetching is off" or "No transcript within 7 days" (`DigestArticle.tsx:262-280`).
- Rendered page heights for the newest digest (15 items, 10 shown): 2,696 px at 1440, 3,492 px at 1024, and 5,465 px at 390 (`10-latest-*`).

### Sources (`frontend/src/pages/Sources.tsx`, 354 lines)
- An add form ("Website or feed URL", Preview), a status line, the list "Your sources N", and a rail "What you can add" and "Checks" (`Sources.tsx:269-348`; `11-sources-1440`).
- Each row shows a kind icon, the name, a kind badge with its own icon, the full feed URL, the last check outcome as a chip with its time, and "Delete". The "Saved from browser" row shows "N pages waiting" and has no outcome (`Sources.tsx:323-334`).
- The reason for a failed check is not shown in the list; the X row in `11-sources-1440` shows only "Failed".
- At 390 px each row stacks the outcome and time right-aligned under the URL, and Delete left-aligned under them (`layout.css:71-82`; `11-sources-390`).
- Deleting asks inline: the row turns into "Delete {name}? Saved digests will remain available." with Delete and Cancel (`22-sources-delete-confirm-1440`).
- A failed preview shows the error under the field, for example "Could not fetch the source. Check the URL and try again." An X address without a token shows "X token needed." and an X token form in place (`23-sources-preview-error-1440`, `24-sources-x-needs-token-1440`).
- X accounts are not listed in the rail's "What you can add" or in the empty-state examples (`Sources.tsx:305-310,336-348`).

### History and Bookmarks (`History.tsx`, 78 lines; `Bookmarks.tsx`, 64 lines)
- History lists digests newest first: a dark date block, "No. N · {long date} · {time}", the topic titles on one line with an ellipsis, and "N items · N sources". Its rail shows the total count and "Kept as saved". A "Bookmarks" text link sits under the lede (`History.tsx:38-76`; `12-history-1440`).
- Bookmarks lists bookmarked items newest first, each with its meta line, title, summary, "From No. N · {date}", and the same three actions. It has no rail; at 1440 px the right third of the page is empty (`Bookmarks.tsx:40-62`; `13-bookmarks-1440`).

### Settings (`frontend/src/pages/Settings.tsx`, 597 lines)
- Five numbered sections: 1 Model provider, 2 Digest, 3 YouTube, 4 Browser extension, 5 X accounts (`Settings.tsx:416-595`; `15-settings-1440`).
- Sections 1–3 are one form with one "Save" at the end, in a sticky save bar. A successful connection test, a model choice, and a reasoning choice save on their own. Sections 4 and 5 have their own buttons ("Connect a browser"; "Save X token", "Test X token", "Remove X token", "Delete all X data") and are outside the form (`Settings.tsx:274-296,364-404,532-595`).
- About 20 controls are always present (`ui-inventory.md` §2.6). The help notes under Linked pages and Items to show are three and four lines long at 1440 px (`15-settings-1440`).
- A connected browser is one line of running text: the name, "Connected {time}", "Last used: {time}", and "Disconnect" (`Settings.tsx:551-559`; `15-settings-1440`).
- "Skip Shorts" is shown and enabled while "Fetch captions locally" is off (`15-settings-1440`).
- The page is 2,334 px tall at 1440 and 2,977 px at 390 (`15-settings-*`).

### Shared components and styling
- `frontend/src/components/ui.tsx` (127 lines) provides the page head, section row, rail, buttons (primary, secondary, ghost, danger, danger-solid; small and large), chips, kind badges, alerts, the switch, the stepper, progress, and the status region. `Icon.tsx` has 15 stroked icons (`ui-inventory.md` §3).
- Stylesheets: `tokens.css` 67 lines, `base.css` 15, `layout.css` 82, `components.css` 194. Seven tokens are defined but never used, and eleven class names in the markup have no rule (`ui-inventory.md` §4).
- Breakpoints are container queries on the app's width: 1100 px (items side by side), 900 px (one column, compact masthead), and 640 px (stacked rows) (`layout.css:26,55,71`).
- Buttons and labels in small caps with letter spacing: primary buttons, chips, badges, section labels, the index label, and rail titles (`components.css:9,18,178,189`).

### Accessibility mechanics
- A skip link and index links move focus; `lang` is set on digest text; one run status region; `aria-pressed` and `aria-expanded` on item actions; busy buttons use `aria-disabled`; focus targets are defined for every control that disappears (`ui-inventory.md` §5).
- `frontend/src/styles/tokens.test.ts` checks every text and background token pair for 4.5:1 in both themes, plus hue differences between error, warning, and accent. axe runs in 9 test files with the contrast rule off, because jsdom cannot paint (`frontend/src/test/accessibility.ts:1-8`).

### PWA
- A manifest, icons drawn on a 16 px grid, a service worker that only serves an offline page, and the offline page itself (`ui-inventory.md` §6).

## Code References
- `frontend/src/App.tsx:10-24` — routes.
- `frontend/src/components/AppShell.tsx:7-35` — navigation, masthead, current item.
- `frontend/src/pages/Home.tsx:65-129` — run states; `:256-286` the run bar; `:287-344` the Generate screen.
- `frontend/src/components/DigestArticle.tsx:37-153` — item actions and the feedback panel; `:207-239` the limit; `:243-251` the index; `:262-280` Creator updates.
- `frontend/src/pages/Sources.tsx:269-348` — add form, rows, delete confirmation, rail.
- `frontend/src/pages/History.tsx:38-76`, `frontend/src/pages/Bookmarks.tsx:40-62`.
- `frontend/src/pages/Settings.tsx:416-595` — the five sections and the save bar.
- `frontend/src/components/ui.tsx:4-127` — shared components.
- `frontend/src/styles/tokens.css:1-66`, `layout.css:1-82`, `components.css:1-194`.
- `frontend/src/styles/tokens.test.ts` — token contrast and CSS structure tests.

## Current Specs
- `user-interface` (21 requirements, 91 scenarios) governs every screen. The requirements most likely to be touched by a polish change:
  - "One grid for masthead, navigation, and content" (3 scenarios);
  - "Digest reading layout" (9), including the masthead rule (full on Latest, compact from History), the index, the 1100/900 px layouts, and the 40 CJK or 80 Latin characters per line at 1440 px;
  - "One primary action per state" (3);
  - "Side information reflects the state" (2): rails on Sources, History, and Latest without a digest, none when Latest shows a digest;
  - "Sources show their kind and confirm deletion inline" (3);
  - "Settings explain risk and keep secrets out of view" (1);
  - "Main screen shows the latest digest" (8): the run bar contents and the "Needs attention" rule;
  - "Show Settings save results at Save" (5);
  - "Bookmark, like, and give feedback on digest items" (8), including that the controls fit at 320 px;
  - "Bookmarks screen" (4);
  - "Show only the most important items" (8).
- Other specs fix what some screens must contain: `digest-generation` "Show run progress and per-source outcomes" and "No digest when nothing is new"; `digest-history` "List saved digests"; `model-settings` "Save the model settings after a successful test" and "Choose reasoning in Settings"; `transcripts` "Opt in to fetching YouTube captions locally", whose description must state the Terms of Service conflict; `x-accounts` "Delete all X data"; `source-management` "Explain unsupported and duplicate sources". Details are in `ui-inventory.md` §7.

## Related History
- `openspec/changes/archive/2026-10-14-redesign-ui-ux/`: the first round of prototypes (12 static HTML directions), the design brief, and the design review of C7 (`design-review-c7.md`, made with the `design:design-critique` and `design:accessibility-review` skills). Its non-goals still stand in the code: no manual theme switch, no web fonts, no UI or CSS libraries (`design.md:45-49`).
- `work/user-feedback.md` F1 (2026-10-17): the user found the full per-source list after a run unnecessary; `2026-10-18-show-attention-sources-after-run` reduced it to failed and possible-gap sources.
- The 28 later changes that touched the UI are listed in `ui-inventory.md` §8. The alpha report's screenshots (`assets/alpha/`, 2026-11-04) predate images, captions, bookmarks, the provider and reasoning settings, linked pages, and "Items to show".
