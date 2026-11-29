# Test report: polish-main-screens (#11)

## Implementation by Factory Droid

Date: 2026-11-28. Tool: Factory Droid; model identifier not exposed in this run.
Branch: `polish-main-screens`. Starting commit: `f876d0b`.

The user approved the plan before this run. Implementation and test choices
below were made by Droid within that plan, not separately approved by the user.
Groups 1–7 were executed in order with `openspec-apply-change` and `tdd`.

| Group | Commit | Scope |
| --- | --- | --- |
| 1 | `a66a2d8` | Chinese text, digest head, index, item actions, native control theme. |
| 2 | `2e4af64` | Latest masthead, results, attention groups and source disclosure. |
| 3 | `01f3c4e` | First-run and no-source guidance. |
| 4 | `ed8c3ba` | Source errors, gap explanation, X token notice, row styling. |
| 5 | `0794e78` | Settings hierarchy, save scope, inline confirmations and focus. |
| 6 | `7d291bd` | History bookmark count, Bookmarks wording/icon, links back. |
| 7 | This report's commit | Final checks, this report and the AI usage log. |

Proposal, design, spec deltas, decision log, requirements-changes log, and the
change's research/demo/prototype/screenshot/review evidence were not edited.
No dependency, package manifest, lockfile, extension implementation, run,
collection, grouping, or context-pass code changed. Backend implementation
changed only `list_sources`, adding `last_error`.

### Environment and isolation

- Backend commands ran in `backend/` with `uv run --offline`. Python 3.12.13,
  pytest 9.1.1. The first uv run created the worktree environment from 62
  cached locked packages; no explicit install command or download was used.
- Frontend and extension commands used Node 22.17.1 via
  `PATH="$HOME/.nvm/versions/node/v22.17.1/bin:$PATH"`.
- `npm ci --offline --no-audit --no-fund` succeeded in both `frontend/`
  (124 packages) and `extension/` (120 packages), using the local cache.
- Tests used existing mocked browser fetches, local test databases and
  backend `client`/`respx` fixtures. No real provider, feed, X account,
  credential, or network-dependent test was used.
- All existing accessibility checks were retained. New DOM accessibility
  checks use the existing `expectAccessible` helper. CSS checks are structural,
  not measurements or claims about browser rendering.

### Final commands and actual results

Each command ran in the directory indicated. The JavaScript commands used
the Node PATH above. All commands below exited 0.

| Directory | Command | Result |
| --- | --- | --- |
| `backend/` | `uv run --offline pytest` | **1459 passed, 2 warnings in 44.21s**, 1459 collected. |
| `frontend/` | `npm test -- --run` | **458 passed in 16 files**, duration 8.89s. |
| `frontend/` | `npm run build` | `tsc --noEmit && vite build`; **43 modules transformed**, built in **215ms**. |
| `extension/` | `npm test -- --run` | **169 passed in 7 files**, duration 4.50s. |
| `extension/` | `npm run build` | `tsc --noEmit && vite build && node scripts/check-build.mjs`; **10 modules transformed**, built in **146ms**, build check passed. |
| Root | `DO_NOT_TRACK=1 openspec validate polish-main-screens --strict` | `Change 'polish-main-screens' is valid`. |
| Root | `git diff --check` | No output; passed. Also checked staged diffs before commits. |

Build output:

```text
frontend:
dist/index.html                   0.82 kB | gzip:   0.41 kB
dist/assets/index-B-N2oJ0E.css     23.47 kB | gzip:   5.77 kB
dist/assets/index-BU1uaBMx.js     337.01 kB | gzip: 102.43 kB

extension:
dist/popup.html                    0.45 kB | gzip: 0.29 kB
dist/icon-192.png                  0.52 kB
dist/readability-LICENSE.md        0.55 kB
dist/options.html                  0.76 kB | gzip: 0.42 kB
dist/readability.js               89.98 kB
dist/assets/options-CUZyiacw.css    1.48 kB | gzip: 0.72 kB
dist/assets/popup-DKe_ziKL.css      2.03 kB | gzip: 0.86 kB
dist/assets/options-0axhCIRv.js     2.06 kB | gzip: 0.98 kB
dist/assets/popup-DUKAg8vm.js      14.21 kB | gzip: 5.29 kB
```

The two backend warnings are from the existing
`test_usage_of_the_wrong_shape_is_not_counted` cases
`[seven-3-expected0]` and `[seven-three-expected2]`:
Pydantic warns about the intentionally invalid string `input_tokens='seven'`
where an integer is expected. No test failed.

### Observed red → green evidence

| Group | Before implementation | After implementation |
| --- | --- | --- |
| 1 | Selected language/article/CSS checks: **22 failed, 75 passed**. All new cases and the four approved changed tests failed on missing behavior. | Full frontend **418 passed**. |
| 2 | Selected Home/CSS checks: **30 failed, 114 passed**. New result, grouping, disclosure and masthead checks failed. | Full frontend **430 passed**. |
| 3 | Home: **7 failed, 113 passed**. New guidance tests and affected approved cases failed on old wording/rail. | Full frontend **433 passed**. |
| 4 | Backend new parametrized test: **3 failed**, each `KeyError: 'last_error'`. Sources/CSS: **9 failed, 83 passed**. | Full backend **1459 passed, 2 warnings in 46.03s**; full frontend **442 passed**. |
| 5 | Settings/CSS: **20 failed, 106 passed**. All nine new cases failed; remaining failures were approved changed tests or the approved helper's callers. | Full frontend **451 passed**. |
| 6 | History/Bookmarks/DigestView: **7 failed, 33 passed**, all seven new parameter cases failed. | Full frontend **458 passed**. |

During group 5 test drafting, the new save-scope test referred to a
`saveBar` helper scoped inside another describe block. After implementation
reached that assertion it failed with `ReferenceError`; changed only this
new test to locate the save bar through Save. Also corrected the drafted
confirmation label and full spending-note expectation to design D7's exact
text. No unlisted existing test failed or was changed, and no plan
contradiction or access blocker was found.

### New tests, scenarios and mutation coverage

Names below are test templates; parameter suffixes are noted where relevant.
Scenario names refer to this change's `user-interface` delta unless another
capability is named. A dash means no named mutation was specified for that
test, not that a mutation was attempted and survived.

#### Group 1

| File / new test | Scenario or design verification | Mutations |
| --- | --- | --- |
| `components/lang.test.ts`: `textLang marks text that is mostly Han characters, without kana, as Chinese: %s` | Chinese title in an English digest. Eight specified Han/Latin/kana/empty examples. | L1, L2 |
| `components/DigestArticle.test.tsx`: `marks Chinese item titles and source names without the screen-reader suffix` | Chinese title in an English digest, including Creator updates and unmarked English suffix. | L3 |
| Same: `counts shown items in the index and says how many a trimmed topic hides` | Limited digest; Show all. Counts before/after expanding, Creator counts, singular hidden line. | I1, I2 |
| Same: `says "2 more items in this topic are hidden." for a topic that hides two` | Limited digest, plural hidden count with topItems 3. | I2 |
| Same: `folds the index into one line in a narrow window` | Index on a phone; closed details, four links, no-matchMedia fallback. | I3 |
| Same: `puts the limit line in the meta row` | Digest reading layout, D4 meta placement. | — |
| `styles/tokens.test.ts`: `shows item action buttons with a border at rest, and Feedback pressed while open` | Bookmark, like, and give feedback on digest items; D4 CSS. | — |
| Same: `shows index counts` | Limited digest/index visibility. | C1 |
| Same: `places the hidden-items line under the items` | D4 full-grid placement outside container queries. | — |
| Same: `gives Creator updates the topic-title face` | D4 heading typography. | — |
| Same: `lets native controls follow the theme` | D4 native control color-scheme and accent. | — |

#### Groups 2 and 3

All Home tests are in `pages/Home.test.tsx`.

| New test | Scenario or design verification | Mutations |
| --- | --- | --- |
| `names the new digest in the run result without a source count` | Every source fine after a run; exact edition/item/token line and status. | G6 |
| `says that none of the sources could be checked when every check failed` | No source could be checked; grouped errors and existing digest retained. | — |
| `says "Your source could not be checked" for a single failed source` | No source could be checked, singular wording. | — |
| `keeps the usual no-new-content line when some checks succeeded` | No source could be checked does not apply to partial failures; attention status. | G2 |
| `groups sources that failed with the same error and explains a possible gap (rate limited: %s)` | Some sources need attention after a run; Run finishes with sources that need attention. Two variants, same/different errors, gaps, ungrouped rate limits, source-based count. | G1, G3, G5, G7 |
| `links a failed X account to Settings` | Failed X account; shared error group with X and feed sources. | — |
| `lists only the sources that need attention during a run, with every source behind a disclosure (gap: %s)` | Every checked source shown during a run. Gap/no-gap variants, closed disclosure, all named outcomes. | G4 |
| `marks Chinese source names in the run's checks` | Chinese title/source language support, D5. | — |
| `uses normal-size actions in the run bar` | Digest ready / One primary action per state, D1. | — |
| `styles/tokens.test.ts`: `gives Latest the compact masthead when it shows a digest` | Same digest in both places; paired Latest/saved digest selectors. | M1 |
| `titles the first run "Set up CatchUp" with one guidance block` | First run; Getting started without duplicate Alert. | F2 |
| `titles the no-sources state and marks the model step done` | Model set up, no source yet; model marked done without link. | F1 |
| `words the ready lede without a last digest` | No digest yet; known and unreadable source-list variants. | — |

#### Group 4

| File / new test | Scenario or design verification | Mutations |
| --- | --- | --- |
| `backend/tests/test_sources_api.py`: `test_source_list_exposes_last_check_error` | `source-management`: Last check failed; Last check rate limited or fine. 503, 429 and successful check cases. | S1 |
| `pages/Sources.test.tsx`: `shows the last check's error, with a Settings link for an X account` | Failed source shows why; no link for feed; no invented error for missing last_error. | S2 |
| Same: `explains a possible gap in the row` | Possible gap explained. | — |
| Same: `asks for an X token without marking the address invalid` | Token asked in place; X token asked for; `x-accounts` No token yet. Focus, notice description, no address error and button variants. | S3, S4 |
| Same: `marks a Chinese source title` | Chinese title/source language support, D5. | — |
| Same: `lists X accounts among the supported kinds` | D6 supported kinds and empty-source examples. | — |
| `styles/tokens.test.ts`: `lets the phone rules for source status and time win` | D6 phone cascade specificity. | S5 |
| Same: `keeps status chips out of small caps` | D6 source/status readability. | — |
| Same: `keeps a source row's Delete neutral until hovered or focused` | Sources show their kind and confirm deletion inline; D6 neutral/danger and disabled-hover guard. | — |
| Same: `shows a row's kind as quiet text` | D6 quiet badge with hidden icon. | — |

#### Group 5

| File / new test | Scenario or design verification | Mutations |
| --- | --- | --- |
| `pages/Settings.test.tsx`: `numbers only the three setup steps and groups the optional connections` | Optional connections, h2/h3/h4 hierarchy and scope line. | T5 |
| Same: `says what saves when` | Settings explain risk and keep secrets out of view; `model-settings` Choose reasoning in Settings. Saved configuration then typed key; both descriptions and Save scope. | T6 |
| Same: `shows Test X token once a token is typed or saved, and Remove X token only once one is saved` | No X token saved; typed and saved states. | T1 |
| Same: `confirms Remove X token in place and moves focus` | Remove the X token; Remove the X token with the keyboard. Cancel sends nothing; confirmation DELETE, announcement, token-field focus. | T2, T3 |
| Same: `confirms Disconnect in place and moves focus` | Disconnect asks first; Disconnect with the keyboard. Cancel sends nothing and returns focus; confirmed DELETE focuses heading. | T4 |
| Same: `says when no browser is connected` | No browser connected. | — |
| Same: `shows a browser's dates on one line` | D7 browser line, used/never-used cases and local time in America/Los_Angeles. | — |
| Same: `names the spending-limit link for where it leads` | D7 truthful README link label. | — |
| `styles/tokens.test.ts`: `keeps buttons in settings sections as wide as their labels` | D7 direct-child button placement. | — |

#### Group 6

| File / new test | Scenario or design verification | Mutations |
| --- | --- | --- |
| `pages/History.test.tsx`: `counts bookmarks in the side information (%i)` | Bookmarks counted on History; four and one, count/label/link in rail. | H2 |
| Same: `invites a first bookmark` | Bookmarks counted on History, zero-state guidance and link. | — |
| Same: `lists digests when bookmarks cannot be loaded` | D8 independent requests; no bookmark box or alert on bookmark failure, digests retained. | H1 |
| `pages/Bookmarks.test.tsx`: `links back to History and says the order` | Back to History; No bookmarks; precise bookmarked-order lede and icon. | — |
| `pages/DigestView.test.tsx`: `links back to History (load error: %s)` | Same digest in both places; both loaded and load-error links. | — |

### Every changed existing test and why

Only the following task-authorized tests changed. All unrelated assertions
and existing `expectAccessible` calls were retained. No existing backend,
Sources, Bookmarks, DigestView, extension, or stylesheet test body changed.
Adding new tests to those files is listed above.

| File | Existing test | Change and reason / scenario |
| --- | --- | --- |
| `components/DigestArticle.test.tsx` | `starts from the saved marks` | Rated good → Rated: Good, saved feedback label (I4). |
| Same | `saves rating and note together and returns focus to Feedback` | Same new saved rating label; save/focus behavior preserved. |
| Same | `shows the saved rating's own word` | Rated poor → Rated: Poor; saved feedback label. |
| Same | `shows only the most important items in their topics` | Gamma 3 → Gamma 3 of 4, Limited digest index count. |
| `pages/Home.test.tsx` | `keeps every checked source under a compact Sources label while collecting` | Needs attention label and all-source queries inside disclosure, Every checked source shown during a run. |
| Same | `keeps all three checks under Sources during a %s collecting run` | Variant-aware attention heading and three named checks inside disclosure, same scenario. |
| Same | `shows %s progress and named source outcomes` | Scope repeated names/outcomes to attention list, same scenario; progress unchanged. |
| Same | `shows %s in the %s layout with %s` | Success names edition in compact layout and omits redundant source count, Digest ready. |
| Same | `shows a saved result, held notes and checks without a new primary action` | New edition/item/token line, Some sources need attention after a run; held notes unchanged. |
| Same | `shows a pending first digest without an action, then handles %s` | Edition title and result without source count, Run saves a new digest. |
| Same | `swaps the %s article after a run, retaining status and focus` | Add source-based attention suffix, Run finishes with sources that need attention; identity/focus checks retained. |
| Same | `announces %i saved items (%i summarized, %i in Creator updates)` | Same suffix and edition result without source count; saved item totals retained. |
| Same | `shows no primary action after a no-new-content run, with rate limit and held counts` | Single rate-limited failure now says Your source could not be checked, No source could be checked. |
| Same | `keeps saved pages out of visible source counts but allows capture-only runs` | Ready lede says summarize what is new, No digest yet; counts/actions retained. |
| Same | `does not invent source counts when the source list cannot be read` | Same source-count-free lede change, No digest yet; error checks retained. |
| Same | `puts model setup first with a visible disabled Generate and a state-aware rail: %s` | Removed Alert no longer supplies Add sources link, First run. |
| `App.test.tsx` | `keeps the full masthead and current Latest navigation on the main screen` | Renamed only to `keeps the masthead date in the markup and current Latest navigation on the main screen`; assertions unchanged, Same digest in both places. |
| `pages/Settings.test.tsx` | `copies the one-time token and disconnects its browser` | New never-used browser line and explicit Disconnect confirmation, Disconnect asks first. |
| Same | `keeps empty save, browser, and X status regions on the page without child nodes` | Unnumbered optional headings; live-region emptiness assertions unchanged, Optional connections. |
| Same | `moves focus through X deletion and announces counts in the existing status region` | X accounts heading no longer numbered; Delete all behavior unchanged. |
| Same | `focuses Connected browsers after Disconnect and keeps the browser status region` | Confirm Disconnect before awaiting success; heading focus/status identity retained. |
| Same | `loads a saved token without putting it in the field` | Exact spending-note/link text from D7; masked/empty field and accessibility checks retained. |
| Same | `saves, tests, and removes the token without touching model settings` | Confirm Remove X token before awaiting removal, Remove the X token; request isolation retained. |
| Same | `reports rejected tokens and remains accessible` | Type a synthetic token so Test X token exists, No X token saved; rejection/accessibility checks retained. |
| Same | `connects by Enter without saving the model and shows a token only until reload` | Two Last used: Never queries → never used, D7 browser line; one-time token checks retained. |
| Same | `links invalid model configuration %s to %s` | Description token list must contain alert id, allowing new model-hint; field/error checks retained. |
| Same | `shows the saved Reasoning after the Model select with its hint` | Add conditional timing sentence, model-settings Saved choice is shown. |
| Same | `Test connection clears the save bar after a %s error` | Compare against Save plus new scope line rather than Save alone, preventing a vacuous assertion. |
| `pages/History.test.tsx` | `shows saved digests with time, item and source counts and detail links` | Exact-once check restricted to /digests because independent /bookmarks request was added, D8; all saved digest/accessibility checks retained. |

Settings helper `expectNoBottomAlert` changed only its lookup from
"Step 5: X accounts" to "X accounts" (Optional connections). Its three existing
callers, whose own bodies did not change, are:

- `reports a save failure in the model group and keeps the entered key`;
- `shows test errors without a field in the model group, not at the bottom`;
- `reports a failed Reasoning save in the model group`.

### Named mutations: all 31 detected

Each mutation was applied **alone**, its prescribed test selection exited 1
with an assertion or missing required rendered element, then it was explicitly
edited back. After **every** restoration, the complete `git diff` output
matched the exact pre-mutation output. No mutation remains.

| Mutation | Deliberate defect | Observed failure in named tests |
| --- | --- | --- |
| L1 | Han comparison uses at least as many instead of more. | `textLang marks…`: 2 failed (AB 中文 and empty input). |
| L2 | Ignore kana. | `textLang marks…`: Japanese case failed. |
| L3 | Put title lang on link, including English suffix. | Chinese title/source-span test failed. |
| I1 | Index only shows shown count. | Shown/index/hidden-count test failed. |
| I2 | Hidden line uses total topic count. | Both hidden-count tests failed. |
| I3 | Narrow-window hook always false. | Phone index fold test failed. |
| I4 | Restore Rated good. | `starts from the saved marks` failed. |
| C1 | Hide toc-count again. | `shows index counts` failed. |
| G1 | Group every failure regardless of error. | Both grouped-error variants failed. |
| G2 | Use some-failed rather than all-failed. | Usual partial-success no-new-content test failed. |
| G3 | X Settings link on every failed entry. | Both grouped-error variants failed. |
| G4 | Omit possible gap from active attention. | Active attention gap variant failed (no-gap variant passed). |
| G5 | Announce grouped-entry count instead of source count. | Both grouped-error variants failed. |
| G6 | Keep source count in success result. | Exact new-digest result-line test failed. |
| G7 | Group rate-limited failures. | Rate-limited grouped-error variant failed (ordinary variant passed). |
| M1 | Remove Latest :has(.page-digest) selectors. | Compact Latest masthead CSS test failed. |
| F1 | Show Your sources in no-source rail. | No-sources title/done-step test failed. |
| F2 | Restore duplicate first-run Alert. | First-run one-guidance-block test failed. |
| S1 | Expose rate-limited last_error. | 429 backend case failed; 503 and successful cases passed. |
| S2 | X link on every failed source row. | Last-error/X-link test failed. |
| S3 | x_token_required marks address invalid again. | X token notice/address-validity test failed. |
| S4 | Preview remains primary in token flow. | Same X token notice test failed. |
| S5 | Phone rules use bare status/time selectors again. | Phone source cascade test failed. |
| T1 | Always show Test X token. | Typed/saved X button visibility test failed. |
| T2 | Remove X token immediately. | Inline remove/focus test failed on missing confirmation. |
| T3 | After removal, focus X heading. | Inline remove/focus test failed, expected token field. |
| T4 | Disconnect Cancel focuses heading. | Inline Disconnect/focus test failed, expected row button. |
| T5 | Restore step numbers 4 and 5. | Optional connection heading test failed. |
| T6 | Hints always say saved immediately. | Save-timing test failed after typing a key. |
| H1 | Combine digests and bookmarks request failures. | Independent bookmark-failure test failed, Archive missing. |
| H2 | Always say bookmarked items. | One-bookmark case failed; four-bookmark case passed. |

The final full suites above ran after all mutations were restored.

### Checks not performed, for Claude Code at review

- **Docker build and smoke: not performed.** No Docker command was run.
- **Live browser check: not performed.** No server was started; port 8800
  and the user's instance were not touched.
- **Design Goals measurements: not performed.** No claimed post-change
  positions, line lengths, overflow measurements or visual acceptance.
- **After screenshots: not performed.**
- Independent Claude Code code/spec review remains to be done.
- No push, merge, tag, PR, archive, or external-platform write was performed.

No implementation blocker or unresolved failing check remains. Review-only
Docker/live/measurement/screenshot evidence is deliberately not claimed.
