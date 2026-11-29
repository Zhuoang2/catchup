# Proposal

## Why

Issue #11 asks to prototype the main screens with AI tools, review them, and polish them. Since the October redesign (C7), 28 changes have added features to the screens one at a time. An independent review of the current app (`design-review-current.md`) found 25 problems, all confirmed against the code. The largest: reading starts late on the screen people read most, a run's result can misreport, failures give no next step, and Settings mixes four ways of saving. The user chose Proposal 1 of `design.md` on 2026-11-28: polish inside the C7 system, with decisions U1–U7 as recommended. It has to merge before the feature freeze on 2026-12-03.

## What Changes

- **Latest.** The compact masthead whenever a digest is shown (U1). Generate at normal size in the run bar. The run's result names the new digest ("Digest No. 13 is ready") and drops the source count. A run where no source could be checked says so after "No new content". Sources that failed with the same error share one entry, a failed X account links to Settings, and a possible gap explains itself. During a run only the sources that need attention are listed, with "Show every source (N)" (U2). The status announcement says how many sources need attention. First run and "no sources yet" get their own titles and one guidance block, without zero counts.
- **Digests.** The "Items to show" line sits in the meta row. Index counts are visible, with "N of M" for a trimmed topic, and a trimmed topic ends with a line saying how many items are hidden. At 640 px and narrower the index folds into one line. Bookmark, Like, and Feedback show a border at rest, Feedback looks pressed while its panel is open, and a saved rating reads "Rated: Good". Native controls follow the theme, and "Creator updates" uses the topic heading face.
- **Chinese text.** Item titles and source names written mostly in Chinese characters, with no Japanese kana, are marked as Chinese (U4).
- **Sources.** A failed source shows its last check's error, and a failed X account links to Settings (U3; `GET /api/sources` adds the error). A possible gap is explained in the row. The kind reads as quiet text, status chips are in sentence case, and Delete is neutral until its confirmation. Pasting an X address without a token shows a notice instead of an error, and Preview stops being primary while the token form is open. The phone layout bug is fixed, and X accounts are listed among the supported kinds.
- **Settings.** Three numbered steps, then "Optional connections" (Browser extension, X accounts). Save says which groups it covers, and Model and Reasoning say when a choice is saved: at once while the saved configuration is unchanged, otherwise by the next test or by Save. "Test X token" appears once a token is saved or typed, and "Remove X token" only once one is saved. Remove X token and Disconnect confirm in place (U6). The browser list is readable and says when no browser is connected. Buttons are no wider than their labels. The spending-limit link says where it goes.
- **History and Bookmarks.** History's side information shows the number of bookmarked items with a link (U5). Bookmarks and saved digests link back with "← History". Bookmarks gets an empty-state icon.
- **Evidence.** Before and after screenshots, the review, and both prototypes stay in the change folder as the course's UI/UX prototyping record.

## Capabilities

### New Capabilities

### Modified Capabilities
- `user-interface`: "Digest reading layout", "One primary action per state", "Side information reflects the state", "Sources show their kind and confirm deletion inline", "Settings explain risk and keep secrets out of view", "Keyboard and screen-reader support", "Main screen shows the latest digest", "Connect a browser in Settings", "Ask for the X token where it is needed", "Keep focus and announcements when content changes in place", "Bookmark, like, and give feedback on digest items", "Bookmarks screen", and "Show only the most important items".
- `source-management`: "List and delete sources" also returns the last check's error.
- `model-settings`: "Choose reasoning in Settings": the Reasoning hint also says when a choice is saved.
- `x-accounts`: "Preview an X account": the missing-token reason is worded as a need, so the Sources page can show it as a notice.

## Impact

- **Frontend:** `frontend/src/pages/Home.tsx`, `Sources.tsx`, `Settings.tsx`, `History.tsx`, `Bookmarks.tsx`, `DigestView.tsx`; `frontend/src/components/DigestArticle.tsx`, `ui.tsx`, `Icon.tsx`, `lang.ts`; the four stylesheets in `frontend/src/styles/`; and their tests.
- **Specs:** 13 requirements of `user-interface` and one each of `source-management`, `model-settings`, and `x-accounts`.
- **Backend:** one added field in `list_sources` (`backend/src/catchup/api/sources.py`) and its test. No migration, no new dependency, no change to how runs collect, summarize, or group.
- **Docs:** the test report, the AI usage log, D-047, and the requirements-changes row. README screenshots and texts are unaffected; the final report (#18) will use the after screenshots.
- **Risk:** many existing frontend tests pin strings that change on purpose. Each changed test is named in `tasks.md`.
