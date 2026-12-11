# AI Tool Usage Log

Real usage records for the technical spec, alpha reflection, and final report. Each entry: date, tool/model, purpose, prompt (verbatim or faithful excerpt), outcome, problems, adjustment. The user often wrote prompts in Chinese; those prompts are quoted here in English translation.

## 2026-10-28 — X accounts fix round 3 (Factory Droid; model not exposed in this session)

- Prompt (faithful excerpt of the request): "Implement tasks 8.1–8.7 in order on branch `add-x-accounts`. Read the 'Fix round 3' passages of design.md and amended lines in specs/x-accounts/spec.md. Use TDD: each new behavior must first fail; tests marked guard (already green) must instead fail under their named mutation where one is specified. Run, record, and revert each named mutation. For 8.2, re-derive the X-host rule as one refusal in `safe_fetch`, not another caller guard. Prevent hanging tests: any mock route that could be overcalled needs a `side_effect` that fails on the extra call; never hold a lock outside a `with` block. Check off and commit after each task. Do not edit proposal.md, design.md, or spec deltas; do not push, tag, or open a PR. Prefix every OpenSpec CLI command `DO_NOT_TRACK=1`."
- Outcome: Refused non-ASCII X tokens, centralized X-host refusal at the fetch boundary, rejected malformed timeline pages without clearing gaps, serialized X confirmation with deletion, displayed billed reads on failed runs, pinned the never-posted gap start time, and disclosed the split-thread reply limit. Final checks: **772 backend tests, 96% coverage**, **256 frontend tests**, **112 extension tests**, both builds, local Docker smoke, strict OpenSpec validation. See `test-report-add-x-accounts.md`.
- Problems / adjustment: The first article-text test passed vacuously because the fixture blocked DNS; changed it to resolve X to a mocked public address and fail on a request. An initial focused test command used a nonexistent filename and was rerun with the correct one. Each of the three named mutations failed its test and was reverted. No live X token, provider call, push, or published image.

## 2026-10-28 — X accounts fix round 2 (Factory Droid, GPT-6 Sol)

- Prompt (faithful excerpt): "Implement OpenSpec add-x-accounts (#41) fix round 2, the last round, using the amended plan in commit 555053c. ... Read the parts of design.md marked 'Fix round 2' (the bullet near the top, D3, and D5) and tasks.md group 7. Complete 7.1-7.5 in order with the tdd skill: every check must go red first, through a failing test, except the checks marked 'guard (already green)', which must instead fail under their named mutation. No test may hang: give any mocked X route that could be called more often than expected a side_effect that fails the test on the extra call. Run each named mutation, record its result, and revert it. ... Check off each task only after its verification passes, and commit after each task. Do not edit proposal.md, design.md, or the spec deltas. Do not push, tag, or open a PR. If a task is blocked or the plan looks wrong, stop and report instead of improvising."
- Outcome: Replaced the empty-page stop with a 40-page phase cap, normalized fully qualified X hosts in backend and extension, returned 422 for an unparseable feed confirm, and pinned missing-secret and title-only suspension behavior. Final checks: **754 backend tests, 96% coverage**, **254 frontend tests**, **111 extension tests**, both builds, local Docker smoke, strict OpenSpec validation. See `test-report-add-x-accounts.md`.
- Problems / adjustment: An old empty-page test could hang under a pagination change, so its replacement mocks fail on extra requests. The 40-page tests failed safely on request 41 before the cap; guards failed under named mutations and passed after reversion. The plan's causes matched the observed failures. No live X token, provider calls, push, or published Docker image.

## 2026-10-28 — X accounts fix round 1 (Factory Droid; model not exposed in this session)

- Prompt (faithful excerpt of the fix-round request): "Implement OpenSpec change `add-x-accounts` (#41), fix round 1, using the amended plan in commit `218af0d`. Work in the new checkout ... Complete `tasks.md` 6.1–6.8 in order, using TDD: observe each new behavior red before implementation; checks marked guard (already green) must fail under their named mutation. Run every named mutation, record the failure, and revert it. Check off and commit after each task. For 6.1, re-derive `read_phase` from D5's gap invariant ... Do not edit `proposal.md`, `design.md`, or spec deltas; do not push, tag, or open a PR. Prefix every OpenSpec CLI command with `DO_NOT_TRACK=1`."
- Outcome: Fixed gap completion, X API response handling, X host recognition, preview invalidation, secret errors, and popup guidance; added six mutation-proven guards. Full checks: **737 backend tests, 96% coverage**, **254 frontend tests**, **107 extension tests**, both builds, local Docker smoke, strict OpenSpec validation. See `test-report-add-x-accounts.md`.
- Problems / adjustment: The first complete-read check timed out on an empty page with a continuation; the invariant-driven rewrite treats the empty page as terminal. Adjusted an orphan test fixture to make both X digest items truly orphaned, and corrected a processing-order expectation and optional mock route. The causes matched the approved plan, so no new diagnosis was needed. All mutations were reverted, with no live credentials or provider calls.

## 2026-10-27 — X accounts implementation (Factory Droid; model not exposed in this session)

- Prompt (faithful excerpt): "Implement OpenSpec change `add-x-accounts` (#41) using `openspec-apply-change` and `tdd`. Work through `tasks.md` groups 1–5 in order; group 0 was already complete. Write failing tests before implementation, check off each task only after its verification passes, and commit after each group. Prefix every OpenSpec CLI command with `DO_NOT_TRACK=1`. Do not edit `proposal.md`, `design.md`, or spec deltas; do not push, tag, or open a PR."
- Outcome: Added encrypted X token settings and extension-first-token permission, fixed-host X API client, follow/preview/confirm, budgeted digest collection and gaps, X UI, deletion of derived digest data, extension Follow and inline token prompt, and README policy/cost guidance. Four implementation-group commits, followed by docs/checks. Final checks: **706 backend tests, 96% coverage**, **254 frontend tests**, **104 extension tests**, two builds, local Docker smoke, strict OpenSpec validation. See `test-report-add-x-accounts.md`.
- Problems / adjustment: Installed missing extension test dependencies with `npm ci`; selected Python 3.12 because an unchanged test cannot be collected by Python 3.11. Adjusted the prompt section's ARIA name after a duplicate-label test failure. Docker `npm ci` reported three existing audit findings; this feature did not update dependencies. Tests used invented X fixtures; no token or live provider was contacted.

## 2026-10-07 — UI redesign final review fixes (Factory Droid, GPT-6 Sol)

- Prompt (faithful excerpt): "Implement tasks 13.1 through 13.12 in order: use diagnosing-bugs for 13.1-13.6 (show the failing check first, then fix, keep the regression test) and tdd for 13.7-13.11 ... check off a task only after its verification passes; commit after each task; do not edit proposal.md, design.md, specs/, or prototypes/; add no runtime dependencies; keep tests free of real network and real sleeps; never push, tag, or open a PR."
- Outcome: Corrected run/digest snapshot counts, source-load and first-source states, one-time run failure announcement, per-screen titles, offline-page refresh, URL wrapping, hover contrast, copy and digest navigation. Strengthened tests were mutation-checked. Eleven task commits plus the final checks/report commit; 357 backend tests (96% coverage), 117 frontend tests, build, strict OpenSpec validation and local Docker build/smoke passed. See `test-report-redesign-ui-ux.md` for red checks and full results.
- Problems / adjustment: This worktree lacked Vitest; installed locked frontend dependencies with `npm ci`. A first digest-title fixture mixed route id 7 with returned id 3; aligned them. A report unittest initially expected the prior four script tests rather than five after adding itself; corrected the assertion. The root-level unittest discover found zero tests; reran from `frontend/`. No external provider/feed was used in tests and no code was published.

## 2026-10-06 — UI redesign review fixes (Factory Droid)

- Prompt (faithful excerpt): "Implement approved review fixes 10.1–10.8 in order ... verify and commit after each task ... use the effective C7 cascade ... do not edit plans, specs or prototypes, add runtime dependencies, make real network calls or sleeps in tests, or push."
- Outcome: Replaced per-digest History requests with constant-query list previews, mapped saved languages to BCP-47, kept Generate responsive across independent request failures, scoped form errors, restored delete focus, ported missing C7 rules, and aligned date/markup/offline styling. Final results: 354 backend tests (96% coverage), 79 frontend tests (41 axe scans), build, strict OpenSpec validation, and local Docker build/smoke passed. Details and unperformed manual checks are in `test-report-redesign-ui-ux.md`.
- Problems / adjustment: This worktree needed `npm ci` and a locked backend environment. A Generate test initially asserted token text as a whole node and another waited on an always-visible heading; both were corrected to wait for the relevant rendered state. A real 320 px check found the fourth nav link overflowing by 2 px because the narrow padding rule lost to a more specific rule; matching specificity removed the overflow. An audit listed nine residual prototype-only/generic classes rather than treating them as unported live styles. No provider, feed or production deployment was contacted.

## 2026-10-06 — UI redesign implementation (Factory Droid)

- Prompt (faithful excerpt): "Implement all 14 tasks, 1.1–9.1, for OpenSpec `redesign-ui-ux` ... verify each task before checking it and commit after each task group ... do not edit proposal.md, design.md, spec deltas, or prototypes; do not push, tag, or open a PR." After two stops on plan contradictions, the user approved the corrections in `e77e098` and `e05dada` and instructed Droid to stop only for genuinely blocking contradictions, choosing the design/prototype-consistent reading for minor ambiguities.
- Outcome: Added snapshot migration and API fields, the C7 token system and shared React shell, redesigned Digest/History/Generate/Sources/Settings, install assets and offline-only service worker, plus tests and Docker smoke. Each of groups 1–8 was committed after its checks; the full results and remaining manual review are in `test-report-redesign-ui-ux.md`. The final automated run passed 352 backend tests (96% coverage), 56 frontend tests, build, strict validation, and Docker build/smoke.
- Problems / adjustment: Installed locked frontend dependencies after Vitest was missing. Replaced a Vitest-incompatible raw CSS import with a filesystem read; jsdom cannot paint for axe contrast, so token contrast is tested numerically. Fixed Sources confirmation list semantics after axe flagged `role="group"` on an `li`. The first Docker smoke attempt exposed unreadable 600-mode static files in the non-root image; set public text assets to 644, rebuilt, and reran green. Browser spot checks covered the first-run layout, narrow Settings/Sources, and the real offline fallback, but the full visual parity and native install review remain for Claude.

## 2026-10-05 — Podcast and video sources, manual-test fixes (Factory Droid)

- Prompt (faithful excerpt): "Manual-test round for add-podcast-and-video-sources ... two new commits ... track choice ... pull the branch's latest commit first, then implement tasks 9.1-9.2 in order ... no real network in tests, no real sleeps ... commit once after group 9."
- Outcome: Starting worktree was already clean at `fd95f85`; no remote branch existed to pull. Replaced first-generated-track guessing with the pinned YouTube library's player caption JSON and default audio/caption indices, falling back to ordered public track heuristics when metadata is invalid or missing. Offline fakes reproduce the 21-track auto-dub case. Full checks: 349 backend tests at 96% coverage, 35 frontend tests, build, strict OpenSpec validation, Docker build and smoke passed.
- Adjustment: Installed the missing backend and frontend dependencies from their lockfiles. No test required live YouTube or model access; the manual observations came from the user's review.

## 2026-10-05 — Podcast and video sources, review round 1 (Factory Droid)

- Prompt (faithful excerpt): "Implement review fixes 8.1–8.7 on `add-podcast-and-video-sources` in task order ... use offline tests ... one group-8 commit ... Docker verification ... stop if D12 conflicts with earlier decisions; do not edit planning artifacts, push, tag, or open a PR."
- Outcome: Shared-link-safe episode identity and transcript matching, post-parse DTD entity screening, transcript/caption joining, lossless text splitting, redirect-hop spacing, ordered summary rendering and exact-name Creator updates grouping. Final checks: 342 backend tests with 96% coverage, 35 frontend tests, build, strict validation, Docker build and smoke passed. The full results are in `test-report-add-podcast-and-video-sources.md`.
- What failed / adjustment: Vitest was absent in this worktree; `npm ci` installed the locked dependencies. The first full backend run found an old call-count assertion that assumed oversized unspaced words fail before reaching the fake model; updated it for the new hard-split behavior and reran the suite green. Tests used fixture feeds, fake transports and model clients, with no live provider calls or real sleeps.

## 2026-10-05 — Podcast and video sources, group 1 (Factory Droid, GPT-6 Sol)

- Prompt (faithful excerpt): "Implement OpenSpec change add-podcast-and-video-sources using the openspec-apply-change skill ... work through tasks.md in order and check off each task only after its verification passes ... commit after each task group ... no real network or model providers in tests ... do not edit planning artifacts."
- Outcome: Added migration 0002 with an upgrade/downgrade regression test, pinned transcript and XML dependencies, and added validated environment settings. Backend 240 tests, frontend 22 tests, and frontend build passed. No external services were called in tests.
- What failed / adjustment: The first downgrade test failed because SQLite rebuilt a parent table while foreign keys were enabled and child rows existed. Using native SQLite `DROP COLUMN` through Alembic batch mode preserved the referenced rows; the second test passed. The removed item cap's runner call temporarily uses the new override or fallback budget until long-text handling is implemented in group 6.

## 2026-10-05 — Podcast and video sources, group 2 (Factory Droid, GPT-6 Sol)

- Prompt: Same user request as group 1, with particular emphasis on offline tests, transcript-status selection and group commits.
- Outcome: Added configurable 32 MiB feed fetches while keeping articles at 5 MiB and the cache at 5 MiB per entry; classified feeds by YouTube host or majority audio enclosures; showed source kinds in preview; resolved Apple Podcasts pages through a mocked iTunes lookup. The interim runner excludes items awaiting transcripts so a partially implemented change cannot summarize descriptions. Full checks: 257 backend tests, 25 frontend tests and frontend build passed.
- Problems / adjustment: The first patch for the safe-fetch test missed its context; reapplied only that test. Confirmed that pending audio and video would otherwise reach the old summary path before the later selection task, so restricted the interim summary query to transcript-ready items.

## 2026-10-05 — Podcast and video sources, group 3 (Factory Droid, GPT-6 Sol)

- Prompt: Same user request as groups 1–2, with the reviewer requirement to keep lxml recovery hardened and never log fetched content.
- Outcome: Added multi-candidate parsing with feedparser fallback, format conversion, and per-check podcast resolution with up to two safe fetches. A transcript replaces cached summaries; missing ones stay waiting. Full checks: 272 backend tests, 25 frontend tests, and frontend build passed.
- What failed / adjustment: A focused experiment showed libxml expands an internal entity in an attribute even with `resolve_entities=False`. The hardened candidate parser now declines DTD-bearing documents; feedparser's non-expanding single-candidate fallback remains available. Added a regression test for the attribute case.

## 2026-10-05 — Podcast and video sources, group 4 (Factory Droid, GPT-6 Sol)

- Prompt: Same user request, especially "selection is decided by transcript_status as in design.md D7, and expiry statuses are written only in the save transaction."
- Outcome: Added status-driven selection and atomic delivery, Creator updates snapshots and history API, and wait/deferred counts in the run view. Full checks passed: 278 backend tests, 28 frontend tests, frontend build. A further three backend cases confirmed expiry despite failed feed checks (9 focused cases passed).
- What failed / adjustment: The first grouping test tried to create two sources with the same feed URL and SQLite rejected the duplicate. Changed the test fixture to reuse a source for multiple items, as the product does.

## 2026-10-05 — Podcast and video sources, group 5 (Factory Droid, GPT-6 Sol)

- Prompt: Same user request, emphasizing no real YouTube calls in tests, injected spacing and clocks, and never logging fetched content.
- Outcome: Added optional caption preferences and UI warnings, Shorts baseline rules, a spaced requests client with original-language track choice and exception mapping, a per-run capped caption pass, and supported-sources documentation. After updating the tests for the new caption pass, 310 backend tests, 29 frontend tests, frontend build, and README/config variable cross-check passed.
- What failed / adjustment: Two earlier Creator updates tests expected unfetched YouTube videos to remain deferred even with caption fetching off. With the real pass enabled, those videos correctly become `captions_off`; the tests now expect that state. A separate waiting/deferred test uses caption opt-in and a cap of one to exercise the intended held-item path.

## 2026-10-05 — Podcast and video sources, group 6 (Factory Droid, GPT-6 Sol)

- Prompt: Same user request, including updating existing model fakes instead of weakening assertions and logging no fetched content.
- Outcome: Added strict context-window metadata parsing and caching, complete-text part/combine summaries and transcript key points, and thread-safe token accounting through the run, digest API and UI. Full checks passed: 327 backend tests, 34 frontend tests, and frontend build.
- Adjustment: The old truncation test was updated to assert both halves of the original input reach part prompts, rather than accepting a cut-off suffix. Existing model fakes were updated to return structured model metadata and usage totals.

## 2026-10-05 — Podcast and video sources, group 7 (Factory Droid, GPT-6 Sol)

- Prompt: Same user request; "Docker is running on this machine, so run the docker build and scripts/docker-smoke.sh in task 7.1; never push, tag, or open a PR."
- Outcome: 327 backend tests passed at 96% statement coverage; 34 frontend tests and build passed; strict OpenSpec validation, local Docker build and all eight smoke checks passed. Results and the omitted live-source/provider checks are in `test-report-add-podcast-and-video-sources.md`.
- Adjustment: The existing Docker smoke script's exact preference JSON assertion needed the two new fields. Updated the assertion without dropping the restart and saved-language checks, then built and ran the smoke test successfully. No remote actions were taken.

## 2026-10-04 — Docker packaging implementation (Factory Droid, GPT-6 Sol)

- Purpose: Implement `add-docker-packaging` (#7), groups 1–4, on a branch from main.
- Prompt (faithful excerpt): "Implement OpenSpec change add-docker-packaging ... using the openspec-apply-change skill ... check off each task only after its verification passes. Commit after each task group. Do not edit proposal.md, design.md, or the spec deltas ... pytest makes no real network calls, uses no real API key, writes nothing outside temp dirs, and uses no real sleeps; Docker checks use only local images, throwaway volumes, and loopback ports."
- Outcome: Self-contained package, local Docker/Compose deployment, smoke script, CI and release workflow definitions, and user guide. Four group commits; 206 backend and 22 frontend tests, frontend build, smoke, wheel check, both-architecture local build, actionlint and strict validation passed. No image pushed or tag created.
- Problems / adjustment: The local `actionlint` executable was missing, so Homebrew installed it before linting. A deliberately broken image health URL proved the smoke script rejects unhealthy containers. The source `.env.example` sets a relative data path; the Docker guide instead generates a secret-only `.env` so `/data` remains the persistent location. Real-key and GHCR checks remain for review.

### Reviewer follow-up (Factory Droid, GPT-6 Sol)

- Prompt (faithful excerpt): "Reviewer findings ... three small fixes ... Data directory must not depend on the container's working directory ... keep localhost and 127.0.0.1 in CATCHUP_ALLOWED_HOSTS ... latest exists only after the first vX.Y.Z tag ... commit once."
- Outcome: Compose pins `/data` and `/app/frontend` even when `.env` supplies relative paths; the standalone Docker example pins `/data`. Documentation now explains health-check hosts and available image tags. A temporary `.env` confirmed Compose's precedence; fresh Docker smoke, 206 pytest cases, actionlint, and strict OpenSpec validation passed.
- Adjustment: The first Docker guide only warned against a relative data path; the review identified that deployment should enforce the persistent path rather than depend on that warning or the container's current directory.

## 2026-10-04 — Source reliability implementation (Factory Droid, GPT-6 Sol)

- Purpose: Implement OpenSpec change `improve-source-reliability`, groups 1–4, on a branch from main.
- Prompt (user, faithful excerpt): "Implement OpenSpec change improve-source-reliability (GitHub issue #3) using the openspec-apply-change skill ... Work through ... tasks.md in order (groups 1-4) and check off each task only after its verification passes. Commit after each task group. Do not edit proposal.md, design.md, or the spec deltas ... no real network, no real API key, no writes outside pytest temp dirs, no real sleeps in tests."
- Outcome: Descriptive User-Agent and bounded rate-limit retry, preview feed cache, per-run host spacing, clear rate-limit responses/UI, docs and test mapping. Four group commits; 197 backend and 22 frontend tests pass, build and strict validation pass. No live sources or model were used.
- What failed / adjustment: `parsedate_to_datetime` returned a naive date for asctime; interpreted that format as UTC. A fake sleep test caught an unnecessary zero-second sleep. The earlier end-to-end test expected confirm to fetch again; corrected its request count to four after caching. Default sleeps were intercepted in the test fixture, while timing assertions use fake clocks and sleeps.

## 2026-10-01 — Product discussion and proposal (Codex)

- Tool: Codex.
- Purpose: Product discussion, scope narrowing, proposal drafting and polishing, limited competitor research, workflow figure.
- Outcome: Proposal text (`docs/proposal.md`), handoff document (`docs/handoff.md`), workflow figure (`assets/catchup-workflow.png`).
- Note: The original conversation memory (`../work/agent-memory.md`, outside this repo) mixes in unrelated tool records and outdated ideas, so the handoff distilled only the relevant parts. Detailed prompts from that phase are not reproduced here.

## 2026-10-01 — Making the planning skills OpenSpec-aware (Claude Code, Opus 5.5)

- Purpose: Fit the user's existing RePPIT skills (research → proposal → plan) into an OpenSpec workflow without writing every document twice.
- Prompt (user, translated from Chinese): "I think we can manage the project with OpenSpec. For every update, you first research, then propose, then plan. After planning, Droid implements, and finally you review. What do you think?"
- Outcome: The three global skills now detect an OpenSpec project with `openspec list --json` (non-null `root`) and write into `openspec/changes/<name>/` (`research.md`, `design.md`, `proposal.md`, spec deltas, `tasks.md`). Projects without OpenSpec keep the old `research/`, `proposals/`, `plans/` paths. Originals are backed up outside the repo.
- Verification: In a throwaway project, `openspec list --json` returned `root: null` without OpenSpec and a path with it. An extra `research.md` in a change folder did not break `openspec validate`.
- Adjustment / lesson: The skills read each artifact's rules from `openspec instructions <artifact>` at run time instead of copying OpenSpec's formats, so they survive OpenSpec upgrades. A worktree pitfall turned up during testing: Droid's worktree starts from the last commit, so plans must be committed before hand-off. This is now a step in the plan skill.

## 2026-10-01 — Codex → Claude Code handoff prompt (Claude Code, Opus 5.5)

- Purpose: Transfer the project from Codex to Claude Code.
- Prompt (user, translated from Chinese):

  > Please take over the CatchUp project. First read CLAUDE.md, docs/handoff.md, docs/proposal.md, and the Final Project Description in the project folder to understand the product idea and the course requirements. Also read ~/.codex/AGENTS.md on this machine.
  > The original Final Project Description is authoritative for the course requirements; the course summary in the handoff file is for reference only. If you find conflicts between the materials, point them out explicitly.
  > The confirmed product direction does not need another brainstorm. Distinguish confirmed requirements, later features, and undecided technical details. First restate your understanding briefly; then, given the course deliverables and deadlines, propose a recommended technical approach and a phased implementation plan, and then move the core flow forward. Ask me only about key open items that really affect the implementation.
  > During development, keep the requirement changes, design decisions, test results, and real examples of AI tool use, prompt adjustments, and successes or failures, to build up material for the technical spec, the alpha release, and the final report.

- What worked: The prompt named the source of truth for course rules (the original brief over the handoff summary). It separated confirmed requirements from open decisions and told the agent not to reopen settled questions.
- Outcome so far: Claude compared the handoff's course summary with the brief and listed the differences in its reply. It initialized git and OpenSpec, merged the project instruction files, and created these process logs.

## 2026-10-01 — Source feasibility research (Claude Code subagent, Opus 5.5)

- Purpose: Before recommending supported sources, verify current (2025–2026) facts instead of relying on model memory.
- Prompt (excerpt): "I need CURRENT (2025–2026) facts, verified with web search / official docs / GitHub issues, not memory… return a concise summary… with a source URL for each claim and an explicit 'unverified' marker where you couldn't confirm."
- Outcome (findings that changed the plan):
  - YouTube channel RSS still exists but returned intermittent 404/500 in live tests (1 of 3 channels stable). Public reports of 404s start around 2025-12, worse from datacenter IPs. Feeds list only the latest 15 uploads.
  - `youtube-transcript-api` 1.2.4 (2026-01) has had no release for 8 months. Its README says YouTube blocks most cloud-provider IPs, and an open issue reports PO-token failures. The YouTube Data API can download captions only for videos the caller can edit.
  - `<podcast:transcript>` adoption is low: a small 2026 sample found it on 8.8% of episodes across 8 AI podcasts. Apple's transcripts have no public API. An Apple Podcasts URL resolves to its RSS feed via the no-auth iTunes Lookup API (verified live).
  - feedparser 6.0.14 and trafilatura 2.2.0 are both released July 2026 and maintained. trafilatura includes feed autodiscovery.
- Lesson: Verifying first changed the plan. Blogs/RSS become the reliable first source type. YouTube is best-effort, likely to fail on a cloud-hosted demo. Podcast coverage will be thin unless transcription is added later. The prompt's demand for URLs and "unverified" markers made the report easy to check.

## 2026-10-02 — First RePPIT cycle for `add-core-digest-flow` (Claude Code, Opus 5.5)

- Purpose: Research → two proposals → plan for the core flow, run through the OpenSpec-aware RePPIT skills.
- Research: Two parallel subagents verified current DeepSeek API facts and library behavior. Findings that shaped the design:
  - DeepSeek retired and renamed models in September 2026, so model IDs are not hard-coded.
  - JSON mode can return empty content, so empty responses are retried.
  - feedparser has no entry-id fallback and no timeout.
  - `trafilatura.find_feed_urls` returns article links, not feed URLs.
- Proposals: Proposal 1 (item ledger) vs Proposal 2 (per-source time checkpoints). The user asked how "new vs old" is decided, so Claude explained it with a worked table of runs, and the explanation went into `design.md`. The user then rejected a proposed 50-item cap and asked for a future "top N" feature; both changes are logged in `requirements-changes.md`. The user chose Proposal 1.
- Plan: proposal.md, five spec deltas (model-settings, source-management, content-collection, digest-generation, digest-history), the final design.md, and 22 tasks in tasks.md. `openspec validate --strict` passes.
- Lesson: The user's clarifying question exposed that "new content" was explained only abstractly. A concrete run-by-run example made the semantics reviewable, and it became a spec requirement with scenarios.

## 2026-10-02 — First Droid hand-off: task group 1 of `add-core-digest-flow` (Factory Droid, GPT-6 Sol)

- Purpose: First implementation by Factory Droid, limited to group 1 (scaffolding and CI) as a trial before handing over the remaining 17 tasks.
- Command: `droid exec --auto medium -w add-core-digest-flow -o json "<prompt>"`
- Prompt (verbatim):

  > Implement ONLY task group 1 (tasks 1.1 to 1.5) of OpenSpec change add-core-digest-flow using the openspec-apply-change skill. Read openspec/changes/add-core-digest-flow/proposal.md, design.md, specs/ and tasks.md first. Work through tasks 1.1-1.5 in order and check off each task in tasks.md only after its verification passes. Do not start group 2. Do not edit proposal.md, design.md, or the spec deltas. Commit when group 1 is done. If a task is blocked or the plan looks wrong, stop and report instead of improvising. At the end, report: what you did per task, the exact verification commands you ran and their results, any deviations from the plan, and the branch/worktree path.

- Prompt adjustment vs the template in the plan skill: Scope was narrowed to one group ("ONLY", "Do not start group 2"). The prompt adds an explicit reading list and a required end-of-run report (per-task summary, the exact verification commands and results, deviations, worktree path) so the review can check claims instead of trusting them.
- Outcome (Droid's report): commit `0da6d26`, 5/22 tasks checked, 4 backend + 1 frontend tests passing, `openspec validate --strict` passing. It reported its own failure (an SPA fallback route shadowed an API route) and its fix, and it upgraded Vitest to clear two `npm audit` advisories. It also added its own entry to this log, as `AGENTS.md` instructs; that entry is kept below.
- Cost: 29 turns, ~4.4 minutes, 242,373 Factory credits (from the `droid exec` JSON result).

### Droid's own record of group 1 (Factory Droid, GPT-6 Sol)

- Purpose: Implement only tasks 1.1–1.5, the application scaffold, migration, UI routes, static serving, documentation, and CI.
- Prompt (user, excerpt): "Implement ONLY task group 1 (tasks 1.1 to 1.5) of OpenSpec change add-core-digest-flow using the openspec-apply-change skill. ... Work through tasks 1.1-1.5 in order and check off each task in tasks.md only after its verification passes. Do not start group 2. ... Commit when group 1 is done."
- Outcome: Backend health/error tests, SQLite/Alembic startup test, frontend navigation test/build, SPA/API isolation test, development setup, and CI. Four backend and one frontend tests pass locally. No real key or live network is needed for the tests.
- What failed: A first static fallback route shadowed a test-added API endpoint (one backend test failed). Changed the fallback to serve only 404 responses outside `/api`, then all four tests passed. The initial `npm ci` reported two moderate Vitest dev-dependency advisories; upgrading to patched Vitest 4.1.11 cleared `npm audit` while tests and build still passed.
- Adjustment: Checked each task's stated verification before updating its checkbox. Left application features in later groups unimplemented.

### Claude Code review of group 1 (Opus 5.5)

- Method: Claude did not trust the report. It checked out the branch in a separate worktree, re-ran every verification command, compared the migration against the models (`alembic.autogenerate.compare_metadata`, no drift), tested multi-threaded SQLite access, and read every non-generated file.
- Confirmed: all of Droid's stated test and build results reproduced, and `npm audit` showed 0 vulnerabilities.
- Findings that Droid's own checks missed:
  1. [must] Two tests built the app from environment settings, so running the suite created `backend/data/catchup.sqlite3`. It would also migrate a user's real database if `CATCHUP_DATA_DIR` were set. Reproduced by running pytest in a clean checkout.
  2. [must] `openai` was pinned to `<3` (locked 2.54.0) although 3.x is current. This was caught before any client code was written against the old major.
  3. [should] `AppError` lived in `main.py`, which would cause circular imports once routers import it.
  4. [should] Mutual foreign keys between `digest_runs` and `digests`; SQLAlchemy warns this may become an error.
  5. [optional] Vite 6 / TypeScript 5.8 instead of the current Vite 8 / TypeScript 7.
- Lesson: Every task's "Verify" line passed, yet finding 1 was still a real defect. Verification lines check what the plan names, not side effects such as files written outside the test sandbox. Future plans should state "tests must not touch real data or the network" as a verifiable criterion, not only as a note. Findings were sent back to the same Droid session (`droid exec -s`).

### Droid's record of the review fixes (Factory Droid, GPT-6 Sol)

- Purpose: Correct issues found in review of the scaffold before starting group 2.
- Prompt (user, excerpt): "Code review of your group 1 commit 0da6d26 found issues. Fix them on branch add-core-digest-flow, still within group 1 (do not start group 2): ... Tests must never touch a real data dir ... Change to openai>=3,<4 ... Move AppError ... make digest_runs.digest_id a plain nullable integer ... [optional] Upgrade [Vite and TypeScript] only if npm test, npm run build and npm audit stay clean."
- Outcome: Test applications use a temporary data directory; a sentinel-directory test detects accidental writes to the configured location. OpenAI 3 is locked, shared errors are independent of the app module, and the digest table cycle is removed. The optional frontend upgrade passed tests, build, and audit.
- What failed / adjustment: No checks failed in this round. Added regression tests for the two database issues, and updated the Node requirement in the README to match Vite 8.

### Claude Code re-verification of the fixes (Opus 5.5)

- Re-ran everything in a fresh worktree of commit `5441843`:
  - 6 backend tests pass, also with `-W error::sqlalchemy.exc.SAWarning`, and no `backend/data` is created.
  - `openai` 3.24.0 is locked; `Base.metadata.sorted_tables` raises no warning.
  - Vite 8.3.2, TypeScript 7.0.2, plugin-react 6.1.1: frontend test and build pass, `npm audit` reports 0 vulnerabilities.
  - `openspec validate --strict` passes.
- Remaining weakness: The new sentinel test builds its settings before setting `CATCHUP_DATA_DIR`, so it passes regardless and would not catch a future test that calls `create_app()` without settings. The original bug is fixed. An autouse fixture that points every test at a temporary data dir is added to the next hand-off instead.
- Cost: the session counter went from 29 to 41 turns and from 242,373 to 371,518 credits, so the fix run cost ~129K credits (see the cost note under groups 2–3).

## 2026-10-03 — Model settings implementation (Factory Droid, GPT-6 Sol)

- Purpose: Implement tasks 2.1–2.4 and the carried-over test sandbox fix.
- Prompt (user, excerpt): "Implement ONLY task groups 2 and 3 (tasks 2.1-2.4 and 3.1-3.4) ... Replace it with an autouse fixture ... tests make no real network calls ... never read a real API key, and never write outside pytest temp dirs. Check off each task only after its verification passes. Commit after group 2 and again after group 3."
- Outcome: The autouse fixture redirects app data to per-test temp dirs, removes the instance secret, and rejects unmocked DNS/connect calls. Added Fernet protection, a model client, settings APIs and a language picker UI.
- What failed / adjustment: The first frontend run lacked dependencies (`npm ci` fixed it). Vitest 4 did not automatically clean up DOM trees between tests (three queries failed), so explicit Testing Library cleanup was added. OpenAI 3 uses httpx2, so a test-only transport bridge sends its requests through respx's httpx router without network calls.

## 2026-10-03 — Source management implementation (Factory Droid, GPT-6 Sol)

- Purpose: Implement tasks 3.1–3.4, with no work on content collection or generation.
- Prompt: The same user prompt above requested group 3, offline tests, checking each task only after verification, and a second commit.
- Outcome: Safe fetching with DNS and redirect checks, timeouts and a 5 MB cap; feed parsing, HTML discovery and bounded same-origin probing; source preview/confirm/list/delete with first-add baseline and pending marking; and a Sources page. Tests use fixture bytes, respx and patched DNS.
- What failed / adjustment: A safe-fetch test revealed that Python's `is_global` alone allows multicast; explicit multicast and other reserved-address checks fixed it. Two respx tests matched a generic route before the specific feed route; registering the specific route first fixed their failures. The probing budget was shared across candidate requests and their redirects so redirects cannot exceed eight requests or leave the origin. Final review also tightened group 2's provider URL validation to reject embedded credentials rather than echoing them in settings or connection errors.

## 2026-10-03 — Groups 2–3 of `add-core-digest-flow` (Factory Droid, GPT-6 Sol) and review (Claude Code, Opus 5.5)

- Hand-off prompt changes after the group 1 lesson:
  - Rules moved from notes into verification criteria: "Rules for every task, treated as verification criteria (not just notes): tests make no real network calls …, never read a real API key, and never write outside pytest temp dirs."
  - The carried-over sentinel-test fix comes first.
  - Commit per group, and a required report of deviations and uncertainties.
- Droid's result: commits `54a5cd3` (group 2) and `74ea0c5` (group 3); 76 backend + 9 frontend tests; 13/22 tasks. The new autouse fixture blocks DNS and socket connections for every test. Cost: ~10 minutes; the session counter rose from 41 to 109 turns and from 371,518 to 1,518,203 credits, so this run cost ~1.15M credits (see the cost note below).
- Claude's review:
  - Method: re-ran everything in a separate worktree (76 + 9 tests, 94% backend coverage, build, audit 0) and read all source files. Hypotheses were then checked with small experiments instead of being reported as guesses: the SDK default timeout, IP-classification edge cases, a `text/plain` CSRF attempt, and a foreign Host header.
  - Findings:
    1. [must, security] The stored API key was reused when the base URL changed. With no Host check (a foreign Host returned 200), a DNS-rebinding page could repoint the provider and receive the key. **The root cause was Claude's own design text** ("missing fields fall back to stored values"), not Droid's code.
    2. [must] `safe_fetch` had a per-read timeout but no total deadline, so a slow-drip server could hold a request open.
    3. [must] The model client inherited the SDK default read timeout of 600 s (verified), so a connection test could hang for 10 minutes.
    4. [should] `httpx2` was imported but not declared; an empty `choices` list would crash; NAT64 `64:ff9b::7f00:1` passed the address guard.
  - Ruled out by experiment: simple CSRF (FastAPI rejected a `text/plain` body with 422).
- Process: Claude amended the spec (two new requirements), design (D9, D4 additions), and tasks (2.5, 3.5) on the branch, logged the requirement change, and sent the fixes back to the same Droid session.
- Lesson: Reviewing only against the plan would have missed finding 1, because the code matched the design. A short threat-model pass ("who can reach this API, and what can they make it do?") belongs in every review of a security-relevant group.

## 2026-10-03 — D9 and D4 review fixes (Factory Droid, GPT-6 Sol)

- Purpose: Implement only tasks 2.5 and 3.5 after review amended the plan.
- Prompt (user, excerpt): "The main finding is a security issue whose root cause was the original design text, not your code: the stored API key could be sent to a changed base_url, and with no Host check a DNS-rebinding page could exploit that. Implement ONLY tasks 2.5 and 3.5, then stop ... no real network, no real key, no writes outside pytest temp dirs."
- Outcome: Reject changed provider URLs without a new key, enforce an environment-configured Host allowlist, pass explicit model-call timeouts, retry empty choices, declare httpx2, enforce a 30-second fetch deadline, and check NAT64's embedded IPv4 address. Added offline tests with a fake provider, respx and a fake clock.
- What failed / adjustment: The focused backend tests passed on the first run. The initial full frontend command could not find Vitest in this fresh worktree; `npm ci` installed the locked dependencies, then tests and build passed. Local Host tests use a default-only configuration; other tests add TestClient's synthetic `testserver` Host through the autouse fixture without broadening the production default.
- Fix result: Droid commit `571daca` (tasks 2.5, 3.5). Claude re-verified it in a fresh worktree:
  - 95 backend tests at 94% coverage, 9 frontend tests, build passing, `openspec validate --strict` passing.
  - Experiments: a foreign Host header now gets 400, while `127.0.0.1` and the Vite dev proxy host `localhost:5173` still work. `httpx2` is declared.
- **Cost note (correction):** `droid exec -s` reports the session's **cumulative** turns and credits; the turn counts rise 29 → 41 → 109 → 128. Per-run costs:

  | Run | Credits |
  | --- | --- |
  | Group 1 | ~242K |
  | Group 1 fixes | ~129K |
  | Groups 2–3 | ~1.15M |
  | Fixes 2.5/3.5 | ~417K |
  | **Total so far** | **~1.94M** |

  Resuming one long session also makes every later call re-read a growing context. For group 4 onward, a fresh session per group is cheaper; the OpenSpec files already carry the needed context.

## 2026-10-03 — Content collection implementation (Factory Droid, GPT-6 Sol)

- Purpose: Implement only task 4.1, including safe article extraction and per-source check outcomes.
- Prompt (user, faithful excerpt): "Implement ONLY task group 4 (task 4.1, content collection), using the openspec-apply-change skill ... source_checks.http_status must be recorded ... secondary link match must ignore links equal to the source's feed_url ... possible-gap flag applies only to a successful check of a source that already has recorded items ... no real network ... Commit once at the end."
- Outcome: Added `check_source(session, source, run_id, settings)`, first-sight recording and gap detection, HTTP status on check failures, and article extraction with feed fallback. Confirm-time pending entries also use the same extractor so the first digest has full text when available. Offline tests cover all content-collection scenarios.
- What failed / adjustment: No tests failed. The course brief file named in `AGENTS.md` was absent in this worktree; task 4.1 did not depend on it. During implementation, noticed confirm-time pending entries would otherwise bypass extraction; reused the extraction helper there and adjusted existing test fixtures to supply sufficiently long feed text where article fetching is not under test. No real key or live network was used.
- Verification: `uv run pytest` (112 passing before the last gap-edge test); final `uv run pytest --cov=catchup --cov-report=term` (113 passing, 95% overall, 100% collection); `npm test -- --run` (9 passing); `npm run build` and `openspec validate add-core-digest-flow --strict` passed.

## 2026-10-03 — Group 4 in a fresh Droid session (Factory Droid, GPT-6 Sol) and review (Claude Code, Opus 5.5)

- Change in approach: a new `droid exec` session instead of resuming the long one (`-s`), to stop paying for an ever-growing context. Because the new session had no memory, the prompt carried the context explicitly:
  - a reading list (AGENTS.md, the relevant design decisions and spec, and the existing modules to reuse)
  - four reviewer notes that anticipated pitfalls found while reading earlier code: HTTP status missing from `FetchError`; linkless entries carrying the feed URL as their link; the exact gap rule; extraction only via `safe_fetch`
  - an explicit boundary: expose `check_source` for the runner; build no runner, API, or UI
- Result: commit `0eedcd6`, 16/24 tasks, 113 backend tests. Every content-collection scenario is mapped to a test in `review-notes.md`.
- Cost: 27 turns, ~4 minutes, **~252K credits**. That is about the same as group 1, versus ~1.15M for groups 2–3 in the resumed session. Fresh sessions plus an explicit context prompt worked better on cost, without losing quality.
- Review: no required fixes; one trade-off recorded (synchronous article extraction). The only discrepancy was reported coverage of 95% vs 94% reproduced.
- Lesson: Putting the pitfalls into the prompt in advance prevented a fix round. All four notes were handled correctly on the first pass.

## 2026-10-03 — Digest generation group 5 (Factory Droid, GPT-6 Sol)

- Purpose: Implement only tasks 5.1–5.4: summaries, topic grouping, run lifecycle, API, and Generate page.
- Prompt (faithful excerpt): "Runner thread and stage-1 workers must never share a SQLAlchemy session ... Put the model-client factory on app.state ... Read digest_language once at run start ... POST /api/digest-runs: 409 model_not_configured ... 409 run_active ... collecting-stage progress ... no real network, no real API key, no writes outside pytest temp dirs, and no fixed sleeps in tests. ... Commit after each of 5.1-5.2 and 5.3-5.4."
- Outcome: Added four-way model-only summary workers, validated topic refs with batching/merge, short-transaction run persistence with startup recovery, progress API, and polling UI. Summaries are reused only in the matching language; saved digest and delivery are atomic. Tests map all digest-generation scenarios in `review-notes.md`. Committed the first pair of tasks separately from the runner/UI pair.
- What failed / adjustment: No focused or full checks failed. `npm ci` was needed in the fresh worktree. Strengthened a concurrent fake to route responses by item title rather than scheduling order, and changed fatal-error handling not to wait for unrelated model workers. No real model or feed was contacted.

## 2026-10-03 — Group 5 (Factory Droid, fresh session) and review (Claude Code, Opus 5.5)

- Prompt: a fresh session again, this time with **nine reviewer notes written before any code existed**. Among them:
  - session isolation between threads
  - the model-client factory on `app.state` so the background thread is testable
  - a synchronous entry point so tests need no sleeps
  - the language-keyed summary cache
  - the error policy per error type
  - one-transaction save
  - collecting-stage progress, carried over from the group 4 review
- Result: commits `89bdc02`, `51fe105`; 20/24 tasks; 130 backend + 15 frontend tests. Every digest-generation scenario is mapped to tests. Cost: 36 turns, ~5.4 minutes, ~341K credits.
- Review: no required fixes. Three low-severity items are carried into the next hand-off instead of paying for a separate fix session.
- Lesson: Anticipating the design pitfalls of the hardest group in the prompt again avoided a fix round. Folding low-severity findings into the next group's prompt is cheaper than an immediate fix session.

## 2026-10-03 — Digest history group 6 (Factory Droid, GPT-6 Sol)

- Purpose: Implement tasks 6.1–6.2 and three carried-over group 5 review fixes, without starting group 7.
- Prompt (faithful excerpt): "Implement ONLY task group 6 (tasks 6.1-6.2, digest history) plus three carried-over review items, using the openspec-apply-change skill ... Read digests only from the snapshot tables ... The restart test must create a second app on the same data dir ... no real network, no real API key, no writes outside pytest temp dirs, no fixed sleeps in tests. ... Commit once at the end."
- Outcome: Snapshot-backed history API and reader UI with ordered topics/items and safe links; runner logs unexpected failures with exception text redacted, localizes the fallback topic, and skips items deleted mid-run. Automated coverage includes deletion, restart, language variants, and an all-items-deleted case. Final checks: 142 backend and 19 frontend tests, build and strict OpenSpec validation pass.
- What failed / adjustment: A frontend test expected `getByText('Blog')` to match text split around a date element; it was changed to assert against the containing item. A UTC test expected `+00:00` while FastAPI emitted `Z`; the assertion was corrected. No live model, key, or network was used.

## 2026-10-03 — Group 6 (Factory Droid, fresh session) and review (Claude Code, Opus 5.5)

- Prompt: group 6 tasks plus the three carried-over group 5 findings, each with a required test (for example, a `caplog` test proving the decrypted key never appears in logs).
- Result: commit `083c9df`, 22/24 tasks, 142 backend + 19 frontend tests. Cost: 31 turns, ~3.7 minutes, ~289K credits.
- Review: no required fixes. Reading the code across endpoints, rather than only the new endpoint, found an inconsistency that no per-group test could catch: one endpoint normalized SQLite's naive datetimes to UTC and another did not. Carried into group 7 with one model-layer fix.

## 2026-10-03 — Integration and report group 7 (Factory Droid, GPT-6 Sol)

- Purpose: Finish tasks 7.1–7.2 and fix the two findings carried over from group 6.
- Prompt (faithful excerpt): "Implement task group 7 (7.1 end-to-end API test, 7.2 test report) plus two carried-over review items, using the openspec-apply-change skill ... Fix [timestamp handling] once at the model layer ... keep only http/https entry links ... [test] configure with a mocked provider, preview and confirm a fixture feed, run, digest saved, second run no_new_content, the feed gains one entry ... citations come from stored data ... no real network, no real API key, no writes outside pytest temp dirs, no fixed sleeps in tests."
- Outcome: UTC model type and feed-link guard with regression tests; complete three-run API integration test; report mapping all 48 spec scenarios to tests, with 95% backend statement coverage. Full backend 147 passed, frontend 19 passed, build and strict OpenSpec validation passed.
- What failed / adjustment: Initial integration test injected a model object rather than a factory into the settings dependency; the test failed before any feed work, then passed after changing the override to return a factory. Frontend tests initially could not find Vitest in this new worktree; `npm ci` installed the lockfile dependencies and the suite passed. No real feed/provider check was attempted, per the review hand-off.

## 2026-10-03 — Group 7 (Factory Droid, fresh session) and review (Claude Code, Opus 5.5)

- Prompt: the carried-over fixes come first, so the end-to-end test and the report cover the final code. The test report must map every spec scenario and list any scenario without a test explicitly instead of hiding it.
- Result: commit `65f058a`, 24/24 tasks, 147 backend + 19 frontend tests, test report with 48/48 scenarios mapped. Cost: 29 turns, ~4.2 minutes, ~317K credits.
- Review: Claude did not trust the mapping table. A script checked that every scenario is named and that every cited test exists (57/57). No required fixes.
- Implementation totals for the change: ~3.14M Factory credits across 9 Droid runs. The resumed long session (groups 1–3 plus fixes) cost ~1.94M; the four fresh-session groups (4–7) cost ~1.20M together.

## 2026-10-03 — Manual verification with real DeepSeek and public sources (Claude Code, Opus 5.5, with the user)

- Claude ran the app locally and drove the UI in the built-in browser. The user typed their own DeepSeek key into Settings; Claude never handled it.
- Run 1 failed. Claude did not guess at the cause:
  1. It read the stored run and item state from the database (read-only): 4 of 11 summaries and the grouping call were empty.
  2. It confirmed in DeepSeek's docs that thinking mode is on by default.
  3. It tested the hypothesis with an uncommitted local change that raised the budgets. Run 2 succeeded.
- This was the most valuable test of the change. A design assumption (512-token summaries) passed 147 mocked tests but broke against the real provider's default behavior. Real sources also showed untitled social posts, a misleading notice, and metadata-heavy summaries.
- Process: findings became spec requirements and tasks 8.1–8.4 on the branch, then went to a fresh Droid session (user's choice). Larger issues (Reddit link posts, rate limiting, a thinking toggle) were deferred to the next change.
- Lesson: Mocked tests verify the contract we imagined. One short real run per change against the real provider and real sources is necessary, and it should happen before the plan is considered done.

## 2026-10-03 — Group 8 manual-verification fixes (Factory Droid, GPT-6 Sol)

- Purpose: Implement only tasks 8.1–8.4 after the real-source/DeepSeek review, without repeating live verification.
- Prompt (user, faithful excerpt): "Implement ONLY group 8, using the openspec-apply-change skill, then stop. ... Use exactly the budgets in design.md D3. ... titles from the plain text. ... Follow the new rule in D5 exactly. ... prompt wording only; keep 'json' and the example output; keep the language instruction. ... no real network, no real API key, no writes outside pytest temp dirs, no fixed sleeps. ... Commit once at the end."
- Outcome: Raised model output budgets, derived readable titles from untitled posts without changing the identity fallback, limited the whole-site notice to articles and deeper-page origin probes, and added substance-focused summary prompt rules. Added six backend tests (153 total); mapped all 52 spec scenarios. Backend/frontend tests, build, and strict validation passed using offline fixtures, mocks, and fake clients.
- What failed / adjustment: The first title test expected truncation too early; corrected its expected word-boundary title. An initial mapping audit counted table headers; restricted it to actual spec names, then 52/52 mapped with 85 valid backend references. `npm ci` was needed in this new worktree before frontend tests. Real-provider output quality remains for reviewer/user re-test, not inferred from prompt assertions.

## 2026-10-03 — Group 8 (Factory Droid, fresh session), review, and re-test (Claude Code, Opus 5.5)

- Droid: commit `d2d2d94`, 28/28 tasks, 153 backend + 19 frontend tests. Cost: 31 turns, ~3 minutes, ~263K credits.
- Review: Claude re-ran everything and re-audited the report by script (52/52 scenarios, 64 cited tests exist). Code matched design D3/D5.
- Re-test on real sources with the user's stored key:
  - Every manual-test finding was confirmed fixed (titles, notice, metadata-free summaries, budgets).
  - The "delete a source keeps old digests" scenario was confirmed on real data.
  - One new real-world issue: confirming a Reddit source right after preview gets rate-limited. Deferred.
- Correction: Claude had reported "6 topics" for run 2; a recount showed 5. Fixed in the test report.
- Final implementation cost for the change: ~3.40M Factory credits across 10 Droid runs.
- Archive (user approved the merge): `openspec archive add-core-digest-flow -y` merged the deltas into five main specs (32 requirements; `openspec validate --specs --strict` passes; no placeholder Purposes). It moved the change to `openspec/changes/archive/2026-10-03-add-core-digest-flow/`. The README was updated from "scaffold" wording to the current state.

## 2026-10-04 — `improve-source-reliability`: research, scope change, implementation, review (Claude Code, Opus 5.5; Factory Droid, GPT-6 Sol)

- **Research changed the scope.** A subagent asked to verify Reddit's RSS structure and rate-limit rules found that Reddit will stop all RSS on 2026-11-13. Claude confirmed this against the TechCrunch report before relying on it. The user then dropped the Reddit link-post extractor (#2, closed) and kept only generic fetch reliability.
- Proposals: in-process handling (chosen) vs persistent cooldowns. The user asked for both proposals' downsides before deciding; Claude listed six for each.
- Droid, fresh session, with seven reviewer notes anticipating pitfalls (backward-compatible `safe_fetch`, no real sleeps, locks, cache key = final URL, one shared message prefix, `AppError` details, UA contact validation):
  - 9/9 tasks, 4 commits, 197 backend + 22 frontend tests
  - 58 turns, ~6.6 minutes, ~590K credits
- Review: no required fixes; two low-severity notes recorded.
- Live check without a model key:
  - a real server saw the CatchUp User-Agent
  - Reddit preview → immediate confirm succeeded with 0 extra feed requests; this step had failed before the change
- Lesson: Asking a research subagent to verify the current external rules, not just the data format, surfaced a platform shutdown that made half of the planned work obsolete. Checking it before planning saved implementing a feature with a six-week lifespan.
- Archive (user approved the merge): `openspec archive improve-source-reliability -y` added 5 requirements to the main specs (`source-management` now 8, `content-collection` now 8; strict validation passes). It moved the change to `openspec/changes/archive/2026-10-04-improve-source-reliability/`.
- **Process slip (merge):** the user approved "archive, wait for CI, then merge". To avoid polling CI, Claude ran `gh pr merge --merge --auto`. The repository has no branch protection or required checks, so GitHub merged immediately instead of waiting (merge commit `bd127f3` at 08:36:05Z). Claude checked right away: both CI runs for the merged head `a7c5efa` had completed successfully at about the same time, so the merged code was the tested code. The slip was reported to the user as it happened.
  - Lesson: `--auto` only waits when the branch requires status checks. Either require the CI checks on `main` or merge only after reading a green status.

## 2026-10-05 — `add-docker-packaging`: review and real Docker run (Claude Code, Opus 5.5; Factory Droid, GPT-6 Sol)

- Droid, fresh session, with eight reviewer notes:
  - `env.py` becomes importable
  - `Settings` defaults
  - venv location and a matching Python path
  - `tsc` needs test files in the build context
  - chown `/data` before `VOLUME`
  - no curl or jq
  - keep the CI job names that branch protection requires
  - never push or tag

  Result: 11/11 tasks, 206 backend tests, an image of 407 MiB, ~510K credits. A small fix round cost ~139K.
- Droid itself flagged a possible data-loss path: an `.env` with `CATCHUP_DATA_DIR=./data` overriding `/data`. **Claude tested it instead of accepting or dismissing it.** The database still landed on `/data`, but only because the image has no `WORKDIR` (cwd `/`). The verdict was downgraded from "must" to "should", and the fix still went in: compose pins the variable, and `docker run` docs pass `-e`. Lesson: test a claimed risk before ranking it. Here the reasoning was right about the fragility and wrong about the current impact.
- Real run on the user's Mac, following the README literally:
  - healthy in 5 s, loopback-only port
  - the user entered their key; a Chinese digest was generated in ~30 s
  - data identical across restart and container recreation, and the stored key still decrypted
- Archive (user approved the merge and a `v0.1.0` release): `openspec archive add-docker-packaging -y` created the main spec `local-deployment` (7 requirements). The change moved to `openspec/changes/archive/2026-10-04-add-docker-packaging/`.

## 2026-10-05 — Merge and first release `v0.1.0` (Claude Code, Opus 5.5)

- The first CI run on PR #20 failed because `astral-sh/setup-uv@v10` does not exist (only full version tags). Claude checked every action reference against the GitHub API, found only this one missing, and pinned `v10.2.0` itself as a one-line fix.
- Auto-merge was refused at first because the repository did not allow it. This also explains why PR #19 merged immediately: with no required checks, `--auto` falls back to a direct merge. With the user's approval, Claude enabled auto-merge and made `docker` a required check (D-012). Claude then checked the check-run timestamps to confirm the merge happened only after CI passed.
- With the user's approval, Claude published release `v0.1.0` at `b5fec1a` with release notes (highlights, run instructions, known limitations). The first attempt failed because a release target must be a full SHA, not a short one.
- Lesson: Every remote assumption failed once and needed a check against the live service: action tag aliases, repository merge settings, and release target formats. Local linting does not cover them.
- Post-merge check (2026-10-05): the release workflows succeeded. An anonymous registry query showed the package is public with all four tags. Both architectures are present, and the published image passed the smoke test. Claude almost misread the image labels: a local `compose --build` had tagged its own build with the published name. Lesson: before inspecting a "published" image, remove any local tag with the same name.

## 2026-10-04 — `add-podcast-and-video-sources`: merge decision and supplementary research (Claude Code, Opus 5.5, with a general-purpose subagent)

- Prompts (user, verbatim, with English translations):
  - "Also, your point 1, long-transcript truncation, is important; handle it in the plan as well."
  - "Oh, don't merge yet. Try other ways of handling YouTube videos. For Bilibili videos I used a speech-to-text model to get captions of what is said, then had an AI summarize them. Can this pipeline work on YouTube?"
  - "OK, I understand. Then let's merge #5 and #6 first and start the supplementary research."

  The research covered `<podcast:transcript>` formats, iTunes Lookup, DeepSeek context and output limits, and token counts for the 3.6-hour sample under different processing approaches.
- Claude renamed the change folder, moved #5 to In Progress on the board, and ran `/reppit-research` in OpenSpec mode. A background subagent fetched the podcast namespace spec, six real transcript feeds, five feeds without transcripts, feedparser behavior, iTunes Lookup, and adoption statistics. In parallel, Claude read the code path and ran the current `discover()` live against podcast URLs.
- Claude re-checked the two subagent findings that affect the design before writing them down:
  - Feed sizes against the 5 MB fetch limit: The Daily's full archive is 20.3 MB, and The Vergecast fails on main today.
  - feedparser keeping only the last `<podcast:transcript>` tag: 4 tags in the raw XML, 1 returned.
- Token counts: Claude first asked to download DeepSeek's 1.9 MB offline tokenizer. The user asked "Why do you need to know the token count?" Claude explained that they decide between a single call and chunking, and pointed out that `deepseek-flash`'s 1M-token context makes exact counts unnecessary. With the user's agreement, it used DeepSeek's documented character ratios instead: about 51k tokens for the 3.6-hour sample. Lesson: check the limit that drives the decision before asking for precise measurements.
- Speech-to-text facts were recorded as context only. No audio was downloaded. YouTube's terms forbid downloading, and the handoff does not commit to transcription.
- Date correction: entries above dated 2026-10-05 actually happened on 2026-10-04 (local time, per commit timestamps).

## 2026-10-05 — `add-podcast-and-video-sources`: proposals, amendments, and plan (Claude Code, Opus 5.5)

- `/reppit-proposal` produced two proposals in `design.md` (`be46efb`):
  - P1: transcripts in `content_text`; a single call with a chunking fallback; global YouTube settings; no speech-to-text.
  - P2: a digest-time provider chain; always chunked; speech-to-text for podcast audio through a user-supplied key; ffmpeg in the image.

  Claude recommended P1.
- The user chose P1 and, before planning, sent five amendments (verbatim excerpts, with English translations):
  - "Turn 'not summarized (no captions)' into a positive 'Creator updates' section after the topic summaries … grouped by creator / show … no model call."
  - "Fix the contradiction between 'late transcripts' and 'no repeats' … a podcast item without a transcript stays out of digests and waits up to 7 days … every item appears in exactly one digest."
  - "Do not hard-code the single-call limit … derive it from the `context_window` returned by `/models`; fall back to 60,000 characters."
  - "It has no SSRF risk, but it bypasses safe_fetch's spacing and rate limiting … fetch videos one by one with the same host spacer; cap the videos per run; record and show 'blocked by YouTube' separately from 'the video has no captions'."
  - "Prefer captions in the video's original language (manual > auto), never YouTube's machine-translated captions; the model handles the summary language."
- **What the amendments fixed.** The user found a real flaw in Claude's design: "listed once" and "re-checked for 7 days" contradicted each other under the existing delivered/pending states. Claude had also left the single-call budget as a fixed number that suited only large-context models. Lesson: when a design adds a waiting state, walk through an item's full lifecycle across several runs before proposing it.
- **What Claude added while revising, and the user accepted:**
  - a fifth reason, `captions_failed`
  - stopping caption requests after the first block
  - resolving transcripts in the run's check phase instead of at confirm (confirming 5 videos would otherwise take 15+ s)
  - renaming the override to `CATCHUP_SINGLE_CALL_CHARS`, because `.env.example` hard-codes `CATCHUP_MAX_ITEM_CHARS=20000`, and copied configs would silently override the derived budget
- **Before writing the budget design,** Claude checked DeepSeek's List Models docs: `context_window` and `max_output_tokens` are documented. The live response is still to be verified in review.
- **`/reppit-plan` output:**
  - `proposal.md`
  - deltas for `source-management`, `content-collection`, `digest-generation`, `model-settings`, and a new `transcripts` capability
  - the final `design.md` (D1–D11)
  - `tasks.md` (7 groups, 21 tasks)

  `openspec validate --strict` passes.
- **A drafting slip, caught before validation:** spec wording used "MAY" and "may" for normative rules, which the OpenSpec instructions forbid. Claude rewrote the sentences with SHALL/MUST.
- **Independent plan review.** The user asked: "Open another conversation to review your plan; don't accept its suggestions wholesale; verify them against its answers, and change things only once a problem is confirmed". Claude ran a fresh general-purpose subagent with no access to the planning conversation. Its instructions were to report only evidence-backed problems, without editing files.
  - The reviewer reported 20 findings: 1 blocker, 5 major, 14 minor or unverified.
- **Claude's verification of each finding:**
  - Code reads:
    - `api/sources.py:90` (confirm's cache-miss fetch, missing from the plan's call sites)
    - `models.py:38` (the table is `model_config`, not `model_configs`)
    - `api/runs.py:11` (the route is `/api/digest-runs`)
    - `feed_cache.py:12` (50 cached bodies × 32 MB)
    - `Settings.tsx:83` (a preferences save sends only `digest_language`)
    - `safe_fetch.py:111` (`trust_env=False`)
    - `summarize.py:53` (a stale cached summary would be reused)
    - the test fakes' locations
  - Experiments in the scratchpad:
    - lxml without `recover` rejects a feed containing `&nbsp;`; with `recover=True` it finds the transcript tag
    - leading whitespace before `<?xml` fails
    - youtube-transcript-api 1.2.4's `TranscriptList.build` indexes YouTube JSON directly, so a format change raises a plain `KeyError`
- **Accepted (17, all confirmed). The main fixes:**
  - Expiry is computed in memory, written only in the save transaction, and `no_transcript` is included in selection. Before, a run failing after expiry could strand an episode forever.
  - YouTube captions moved to a separate pass after all checks, oldest first, keyed by `identity_key`. Before, a deferred video that dropped out of its channel's 15-entry feed was never handled.
  - Every podcast status without a transcript now expires.
  - Catch-all error containment per item. Before, an unexpected library error would fail every future run.
  - lxml `recover=True` with a feedparser fallback.
  - confirm uses the feed limit, and the cache skips bodies over 5 MB.
  - A stricter podcast classification (iTunes metadata or a majority of audio enclosures), never downgraded.
  - Selection keyed by status; strict context-window parsing.
  - Optional preference fields; `trust_env=False`.
  - Wait days stored on the digest, with a `digest-history` delta added.
  - Spec wording fixes; the original-language rule relaxed to best effort without an auto-generated track.
- **Not adopted:**
  - Cutting token usage and the long-transcript format as "not requested": both were part of Proposal 1, which the user chose. This finding was factually wrong.
  - A lower fallback than 60,000 characters: the user set that value; small local models are documented instead.
- **Raised with the user instead of changed:** whether newly uploaded videos without auto-captions yet deserve a grace period (unverified; it would change the user's "list once immediately" rule).
- Lesson: the reviewer's highest-value findings were lifecycle bugs across runs and failure paths, which the planner had walked only on the happy path. Checking every claim also caught one wrong claim, which would have removed agreed scope.
- **Second review round.** The user replied "Add the waiting period, then have the review conversation check again". Claude added `caption_wait`/`unplayable_wait` with `CATCHUP_CAPTION_WAIT_HOURS` (default 24). Reading the library source (1.2.4) showed why both cases must wait:
  - `TranscriptsDisabled` is raised whenever `captionTracks` is missing, so uploader-disabled and not-yet-generated captions cannot be told apart.
  - Upcoming premieres raise `VideoUnplayable`.
- **The re-review found no blockers.**
  - It confirmed 16 earlier findings resolved and reported 2 major and 6 minor new findings.
  - Claude verified the main one by experiment: feedparser maps `itunes:author` to `author`, so iTunes metadata cannot be detected from its output. Live Substack feeds (astralcodexten.com, noahpinion.blog) declare the iTunes namespace and `itunes:author`/`owner`/`block` with zero audio enclosures, so under the planned "iTunes metadata" rule these newsletters would have become permanent podcasts, with every post sent to Creator updates.
  - The fix goes further than the reviewer's suggestion: classification uses only the share of audio enclosures, and non-audio entries of a podcast source are handled as text (`text` status). A misclassification therefore cannot hide text posts.
- **The other findings, applied after checking against the plan text:**
  - D8 step 2 now specifies what happens to wait, NULL, and `captions_off` items when the cap or a block is hit.
  - A false "every status is in the summarize or creator-update set" sentence was corrected.
  - The order "oldest" is defined as `discovered_at`, then `id` (all entries of one check share one timestamp, `collection.py:64`).
  - The waiting and deferred message texts are defined.
  - The feedparser fallback now applies after any lxml failure.
  - Toggle edge cases are documented, and `captions_off` items are fetched again once the setting is on.
  - The cap-starvation risk is noted.
- Lesson: a reviewer's "suspected, could not verify" item (Substack) turned out to be the most consequential once checked live. Unverified findings deserve a quick experiment, not a dismissal.

## 2026-10-05 — `add-podcast-and-video-sources`: implementation review and fix round (Claude Code, Opus 5.5; Factory Droid, fresh session `72e07ca6`)

- **Droid's first pass:**
  - 21/21 tasks in 7 commits, ~2.19M credits.
  - Claude re-ran everything in a separate worktree: 327 backend tests (96% coverage), 34 frontend tests, the build, `openspec validate --strict`, and the Docker build plus smoke test (8/8), all matching Droid's report.
  - Live checks:
    - The Vergecast (6.2 MB) previews as a podcast.
    - Apple show and episode URLs resolve, with the whole-show notice.
    - astralcodexten.com stays a feed.
    - A YouTube channel is recognized.
    - A Buzzsprout VTT transcript converts to 35,559 characters with speakers.
    - Captions for `s7d2d8FhevU` come back at 172,818 characters, with the spacer called before each of the library's 3 requests.
- **Droid's own deviation, tested rather than assumed.** Droid skipped lxml for any document with a DOCTYPE, claiming libxml expands attribute entities even with `resolve_entities=False`. Claude's experiment confirmed it (`url="https://h/&x;.vtt"` → `EXPANDED`). This was a security gap the plan had missed.
- **Code review: Claude plus an independent subagent.** The subagent had to prove each bug with a script. Claude re-ran every proof and checked the most consequential one against 10 live podcast feeds:
  - **Shared links:** The Daily has 64 entries with 1 distinct `<link>`, and a Captivate show has 121 with 1. The v0.1 link dedup therefore recorded only the first episode, ever, and the new transcript matching gave episodes a sibling's transcript.
  - CJK transcripts without whitespace failed to split.
  - `SummaryText` dropped lines.
  - Word-level JSON and caption snippets became one word per paragraph.
  - A UTF-16 feed bypassed the DOCTYPE byte check.
  - Nits: redirect spacing, language matching, the namespace prefix, part size, 3-digit hours, group order.
- **Fix round.** With the user's approval, Claude added D12, task group 8, and spec rules (shared links; transcript ownership; internal DTD entities) on the branch (`ab40245`), then resumed the same Droid session with the evidence. Droid's fix (`c89fa23`, ~0.82M credits; the reported credits are cumulative) passes 342 backend and 35 frontend tests. Claude re-verified:
  - The reviewer's scripts now give the correct results.
  - A live preview and confirm of The Daily via the Apple URL records all 64 episodes (5 pending, 59 baseline); before the fix, only 1.
  - A live check phase gives The Daily `waiting` (no tags) and Buzzsprout `found` (35,559 characters).
  - Docker smoke 8/8.
- **A reviewer script misled once.** The public-DOCTYPE script inserted a second DOCTYPE into a fixture that already had one, so it reported 1 candidate. Reading the script resolved it: the fixture alone yields 4. Lesson: when a proof disagrees with a passing test, read the proof too.

## 2026-10-05 — `add-podcast-and-video-sources`: manual test with the user (Claude Code, Opus 5.5; Factory Droid session `72e07ca6`)

- **Setup.** The image was built from the branch and run on `127.0.0.1:8000` with a throwaway volume. The user entered their DeepSeek key in Settings; Claude never handled it.
- **Results:**
  - Buzzsprout: a 35k-character transcript was summarized as an overview plus 6 key points, in zh-Hans.
  - The Daily (added through its Apple URL): 64 episodes recorded, and 5 waiting for transcripts.
  - Token totals of 8,663/1,893 matched the DeepSeek usage page (checked by the user).
  - The live `/models` response gave `context_window` 1,048,576, which closed the plan's only open question.
  - With captions off, a Creator-updates-only digest listed the Google for Developers video with `captions_off`; the Short did not appear.
- **YouTube RSS outage.** Every channel's `feeds/videos.xml` returned 404 for more than 40 minutes, with any User-Agent. This is the intermittent outage noted in #6.
  - For the captions-on step, with the user's choice ("option B"), Claude reset the already delivered test video to `to_fetch` in the throwaway database, which simulates a new upload. The caption fetch and summary then ran for real.
- **The test found two defects:**
  - **Wrong caption language.** CatchUp summarized **Arabic** captions of an English video. YouTube had listed an auto-generated track for each of 20 auto-dub languages, Arabic first, which refuted the plan's unverified assumption that "the first auto-generated track is the original".
    - Claude inspected the player data: `audioTracks[defaultAudioTrackIndex]` is `en-US.4` (dubs are `.10`), and its `defaultCaptionTrackIndex` points at the manual English track.
    - The user approved the revised rule (YouTube's default-audio caption, then public heuristics, never a guess). Claude planned it (`fd95f85`, task group 9), and Droid implemented it (`1ce6342`, ~0.48M credits).
    - The retest picked the 893-character manual English track. The summary now uses the original name "Journal Receipts" instead of a translated one.
  - **Misleading token display.** Runs without model calls showed "Tokens: not reported". Claude fixed it directly as a small change with tests and a spec scenario (`40ff3d2`); the retest shows 0/0.
- **Follow-ups (not in this change):**
  - A 404 on a declared feed is reported as "The declared feed could not be parsed" (pre-existing). Filed as a new issue.
  - One confirm returned 422 and could not be reproduced. The cache was verified with a stable feed; the likely cause is the YouTube 404 flapping.
- Lesson: an assumption the plan explicitly marked "unverified" failed in the first real test. Marking it made the cause quick to find. Testing with a real multi-language video earlier, during research, would have caught it before implementation.

## 2026-10-05 to 2026-10-06 — `redesign-ui-ux`: research, design brief, and prototype rounds (Claude Code, Opus 5.5, with the user)

- **Kickoff.** After D-014 (local web app, installable as a PWA), the user asked: "I think the next step could be designing the UI and UX first. What do you think?"
  - `/reppit-research` documented the frontend as it is: five pages, about 620 lines, a 4-line stylesheet, every state and API shape, and how FastAPI serves `dist/`.
  - It also checked the PWA facts: Chrome install criteria; localhost counts as a secure context; Safari "Add to Dock"; no Firefox install on macOS; `.webmanifest` MIME type in the published image.
  - Claude then wrote `design-brief.md` for Claude Design (claude.ai/design), with real zh-Hans sample content from the manual test.
- **Claude Design was unavailable.** The user reported: "My account doesn't seem to have the Design feature; any recommendation among these plugins?"
  - Claude recommended the Design plugin for critique and accessibility later, and HTML prototypes now.
  - The user installed the plugin on claude.ai. Its skills did not load into the running session, so it was deferred to a new session.
- **Round 1.** The user asked: "OK, make five; start the prototypes".
  - Claude built a shared renderer (`shared/data.js`, `render.js`, `base.css`): all six screens and 22 states, with a control bar for direction, screen, state, theme, and a 420 px width, using container queries.
  - It built five direction stylesheets: A quiet reader, B focused workspace, C morning briefing, D soft cards, E native desktop.
  - A token contrast script found 4 AA misses, which were fixed.
  - Invented article titles were replaced with labeled placeholders.
- **The user chose C:** "I prefer C, the morning-briefing newspaper style". Via a question, the user decided:
  - error color separate from the brand red
  - a masthead with date and edition number
  - two body-font versions to compare (C2)
- **The user asked for more variants:** "They feel about the same; redesign a few versions using C as the template".
  - Claude built C3 Broadsheet, C4 Salmon paper, C5 Tabloid, and C6 Swiss grid.
  - It fixed narrow-window navigation, which vanished in the C family, and disabled-button specificity.
  - It also fixed its own contrast script, which merged dark-theme variables in the wrong cascade order.
- **"C3 does look good, but something feels off"**. Claude diagnosed six causes from a full-size screenshot:
  - two-column splits of short summaries
  - justified mixed CJK/Latin text stretching letter spacing
  - a CJK drop cap
  - three typefaces, including a system sans inherited from C
  - about eight horizontal rules in the first screen
  - a web-style TOC sidebar

  The fix was C3b.
- **"C3b's body is a different width from everything else; learn from newspaper websites"**.
  - nytimes.com was blocked in the browser pane, and the hidden pane could not take screenshots, so Claude measured layouts with JavaScript instead:
    - Guardian front: a 1300 px container, 16×60 px columns, a 20 px gap, a 3-column section-title column, and 1 px column rules.
    - Guardian article: a 220 px meta column, a 620 px (8-column) centre column that is aligned, not centered, and a 4-column rail.
    - FT: a 1228 px container, a centered logo, and left-aligned sections.
  - The result is C7: one container, 12 columns, topic section rows with the title in columns 1–3 and newspaper columns of items.
- **"These parts not being centered doesn't look good, does it?"**, about Settings.
  - Claude kept the grid alignment rather than centering, which would reintroduce C3b's misaligned edges.
  - It filled the width the way newspaper sites do: a 4-column rail with a rule on Generate, Sources, and History, and Settings as section rows with margin notes.
- **The user settled:** "OK, go with C7 for now; commit the prototypes".
- **Failures and lessons:**
  - A hash-only navigation does not reload the page, so CSS edits looked unapplied twice. Claude switched the preview server to `Cache-Control: no-store`, reloaded explicitly, and confirmed computed styles before concluding anything.
  - The contrast script initially got the CSS cascade wrong. Re-deriving the merge order from CSS specificity found two more misses.
  - Measuring real sites with JavaScript produced concrete numbers (container, columns, column widths) that a screenshot alone would not. Those numbers settled the "centered or aligned" question.
- **Design plugin review of C7 (2026-10-06).** The user asked: "In a new session, have the Design plugin run a design critique and an accessibility check on C7; check the results when it finishes".
  - In the new session the plugin skills loaded. Claude ran them through an independent subagent (`design:design-critique`, then `design:accessibility-review`) that had no access to the design discussion. The plugin's own MCP connectors (Figma, Notion, …) needed authorization and were not used.
  - **Findings:** 0 critical, 12 major critique findings, and 15 WCAG 2.1 AA issues (7 major, 8 minor), each with a measurement or a CSS selector.
  - **Claude's verification** re-measured the key ones and confirmed them all: `--subtle` 4.15:1; switch track 1.24:1; error ≈ warn; the first topic at 70% of the viewport; "No. 3" vs "No. 1"; no `lang` on Chinese text; scroll without focus; a live region that disappears; dates a day early.
  - **Own errors the review exposed:**
    - Claude's earlier contrast script had used 3:1 for informative `--subtle` text.
    - Its own "error separate from brand red" fix had made error nearly identical to warn.
    - Its margin-note placement put the YouTube risk note about 550 px from its toggle. The reviewer was right to reverse this.
  - **The user approved the fix plan:** "OK, change it according to this plan".
  - **Fixes applied** to the shared renderer and the C-family styles (listed in `openspec/changes/redesign-ui-ux/design-review-c7.md`, "Resolution"). They were re-verified by measurement:
    - the first topic now starts at 45% of the viewport
    - the narrow header shrank from 250 to 113 px
    - focus moves to `#main` and `#t0`
    - 12 `lang="zh-Hans"` elements
    - the switch hit area is 220×26 px
    - a single primary action per Generate state
    - strict contrast passes in both themes
- **Proposal and plan (2026-10-06).** `/reppit-proposal` compared two approaches. P1 ported the prototype CSS with a minimal service worker; P2 used CSS Modules, Radix, and a Workbox precache. Before proposing, Claude found that saved digests lack a language and item source kinds (`models.py:128-161`), which C7 needs for `lang` and kind icons, so both proposals included migration `0003`.
  - The user replied: "Choose Proposal 1, following your recommendations; commit, then start /reppit-plan".
  - `/reppit-plan` wrote `proposal.md`, three spec deltas (new `user-interface`; modified `local-deployment` and `digest-history`), the final `design.md` (D1–D8, with the effective C7 token table extracted programmatically from the prototype cascade), and `tasks.md` (9 groups, 14 tasks). `openspec validate --strict` passes.
- **Droid run 1 stopped on the plan (2026-10-06).** After the user approved the plan ("No problem, go ahead"), Claude committed it (`3fe19a6`) and launched Factory Droid in a fresh session (`droid exec --auto medium -w redesign-ui-ux`), telling it to stop and report if the plan looked contradictory.
  - Droid read the artifacts and stopped after 6 turns, with no files changed. It reported two contradictions: task 2.2's ≥ 20° hue test fails on the D2 colors (accent vs error 17.3° light, 15.1° dark), and task 5.1 required exactly one primary button in every Generate state while D4 gives No new content none.
  - **Claude's verification:** both confirmed by computing the hues and reading `render.js generate()`. Both were Claude's planning errors: the 20° threshold had not been checked against the token values, and the spec said "exactly one" while the design table had a state with none. Claude also found a third issue Droid would hit next: `tokens.css` had to hold "exactly the D2 table", but the prototype also uses `--error-border` and non-color tokens, and the switch thumb has an `rgba()` shadow outside the allowed exceptions.
  - The user chose to shift the error color (option A over lowering the threshold) and approved the other two fixes: "Choose A; change 2 and 3 per your proposal; then resume Droid".
  - **Lesson:** every numeric check written into a plan is now computed against the planned values before the plan is handed off.
  - **Droid run 2 (same session) stopped again** before task 1.1: the manifest and `index.html` `theme-color` values must be literal colors, which the "no color literals outside `tokens.css`" rule forbade. Confirmed. Before resuming, Claude re-computed every numeric check in the plan (all contrast pairs in both themes, the hue gaps, the `#77736a` failure case), checked that every cited spec scenario exists, and that `vitest-axe` accepts vitest 4. It then scoped the rule to the app's stylesheets and components, listed the files that must mirror the tokens literally (offline page, manifest, meta tags, icon script and icons, tests), and stated the meta tag values.
- **Droid run 3 and the implementation review (2026-10-06/07).** Resumed in the same session with the clarified plan and the instruction to stop only for genuine blockers. Droid implemented all 14 tasks in 9 commits (about 49 minutes, 155 turns; about 2.39M credits cumulative for the session) and wrote a test report that explicitly listed what it had not verified (the visual parity matrix, a keyboard pass, browser install UI).
  - **Claude's review** in a separate worktree re-ran every check (352 backend tests at 96%, 56 frontend tests, the build, strict validation). It seeded a throwaway database with the prototype's sample data and compared the app with the prototype in the browser pane by measuring computed styles and positions instead of reading small screenshots. It drove live state changes by updating the run in the database while the page polled. Layout and copy matched closely; the first topic starts at 40% of a 900 px viewport and the narrow header is 94 px.
  - **Independent review subagent** (general-purpose, read-only): 17 findings. Claude verified all of them in code or in the browser and rejected none. The must-fix was that `lang` was set from the raw language setting, so "Same as original" produced `lang="original"`; Claude's own seed data used only Chinese and had missed it. The others included all-or-nothing loading on Generate and History, field errors attached to the wrong inputs, focus lost in the inline delete confirmation (also found by Claude), unported prototype rules, and lost Generate test coverage. Claude added two of its own: the offline page did not match the prototype, and the digest index lacked counts.
  - **Lesson:** the porting instruction "merge the five-file cascade" lost later overrides; the fix round asks for a mechanical class-coverage check against the prototype instead of trusting the port by eye.
  - The user chose to extend the list endpoint and keep the prototype's disabled primary button while running: "A: choose A1; B: as you recommend; after the changes, resume Droid". The user also pointed out that Claude's replies had drifted into English ("The output has turned into English again"); Claude saved this as a standing rule.
  - **Fix round (2026-10-07).** Droid implemented tasks 10.1–10.8 in 8 commits (about 15 minutes, 264 turns; about 4.32M credits cumulative for the session); 354 backend and 79 frontend tests pass. Claude re-checked in a fresh worktree and in the browser:
    - History issues one request.
    - A digest saved with "Same as original" has no `lang` attribute.
    - Focus moves to Cancel when the delete confirmation opens and returns to the row's Delete button on Cancel.
    - At 320 px all four nav links fit with no overflow.
    - The topic title (23.2 px) and the nav font now match the prototype.
    - The offline page, served by the worker with the server stopped, now has the C7 serif, centered style.
  - **Claude's own review error:** Claude had asked for visible per-section counts in the digest index. Droid noted that the C7 cascade hides `.toc-count` (`c3b.css:25`). Claude had compared `textContent`, which includes hidden elements, and misread the prototype. Claude restored the hidden rule (`d47fbf8`) and corrected task 10.7.
  - An offline check that first failed was a test artifact: Claude had deleted the worker's cache by hand earlier. A fresh origin (`127.0.0.1`) passed.
- **Adding `tdd` and `diagnosing-bugs` to the workflow (2026-10-07).** The user compared the project flow with a reference flow (`/opsx:propose` → `/opsx:apply` with `/tdd` per task → `/code-review` → `/opsx:archive`, and `/diagnosing-bugs` for bugs). They pasted an installation note, saying "I think we can add these two skills to our flow".
  - Claude read both skills from GitHub before installing. It found one conflict with unattended Droid runs: `tdd` requires confirming test seams with the user. Claude resolved it in the `AGENTS.md` rule: the seams named in each task's verification count as agreed.
  - The pasted note said the skills would land in `.factory/skills/`. The installer actually used `.agents/skills/` plus symlinks for Claude Code. Claude checked Factory's documentation, which lists `<repo>/.agents/skills/**/SKILL.md` as a Droid skill location.
  - Recorded as D-016.
- **Choosing the review tools (2026-10-07).** The user pasted a comparison of Matt Pocock's `/code-review` (two axes: standards and spec) with Anthropic's `/code-review` plugin and the hosted Code Review service, and asked whether to install Pocock's version. Claude read that skill's `SKILL.md` and advised against installing it, for these reasons:
  - Its name collides with the built-in skill.
  - The repository has no coding-standards file.
  - It needs a separate setup step.
  - The existing review sub-agent already checked against the spec; the actual gap was that the fix round had no code review at all.

  The comparison's concern that Anthropic's tool reads only `CLAUDE.md` did not apply, because `CLAUDE.md` is a symlink to `AGENTS.md`. The user agreed: "OK, review the fix round with these steps and write it into AGENTS.md". The step is now in `AGENTS.md` and recorded under D-016.
- **First use of the fixed review step: reviewing the fix round of `redesign-ui-ux` (2026-10-07).**
  - **The two reviews of `88b5b7d..f4f726e`:**
    - Claude Code's built-in `/code-review` at high effort reported 9 findings, all low severity. The top ones: a successful poll cleared the startup load error; the delete and the list refresh shared one catch; `lang` ignored language tags typed into "Other".
    - An independent spec sub-agent quoted the plan line for each of its 7 findings. It also confirmed group 10 by running probes: it put old behavior back into the code and saw the tests fail. The probes also showed one hollow test (the Creator-updates kind-label check passed even with the old code), a stale test report, and a timezone-dependent test.
  - **Claude's verification:** 12 findings confirmed, 2 judged no change, and 1 overlapping between the two reviews. The 2 with no change:
    - A failed model-settings read assumes a model is configured. Droid had documented this choice, and it is acceptable once the error stays visible.
    - The "No topics" fallback is unreachable, because the runner saves no digest without topics or Creator updates.
  - **Own error:** Claude's task 10.7 had told Droid to keep the long date on the hero "Last digest" line, but the prototype uses the short format there. It is corrected in 11.5.
  - **Decision and fix round:** the user approved, and agreed to show "Your sources" only when sources exist and to focus the "No sources yet" heading after the last delete: "OK; the heading as you suggest; after the changes, resume Droid".
    - Before the fix round, Claude merged `main` into the branch so that Droid's worktree has the new skills and rules. Both conflicts were text appended at the end of the process logs, and both sides were kept.
    - Task group 11 names the seam for each task. It assigns `diagnosing-bugs` to the four bugs and `tdd` to the rest.
  - **Droid fix round 2, first stop (2026-10-07).** Droid fixed 11.1–11.3 with the `diagnosing-bugs` loop. For each one it reported the failing check it saw before the fix, its ranked causes, and the confirmed cause; for example, "Startup alert disappeared after two successful poll ticks", caused by a shared error state that the poll cleared. It then stopped at 11.4. The reason: 10.2 maps "Japanese" case-insensitively to `ja`, while 11.4 named `japanese` as an example that must not map. This was Claude's error in choosing the negative example; the intent was that the language-tag path must not accept unknown 8-letter subtags. Claude replaced the example with `abcdefgh` and resumed Droid.
- **Fixed review step on group 11, and reviewer fixes (2026-10-07).**
  - **The review.** Group 11 was reviewed with both parts of the step.
    - `/code-review` reported 3 findings.
    - The independent spec sub-agent reported 7, after re-introducing each old behavior in a copy of the repository. Every group 11 test failed as it should.
    - Claude verified all of them. The real ones were a race in the digest list that returns a 500 (the sub-agent reproduced it), a names table that answered for `constructor`, an untested error path in `digestLang`, an untested focus branch, stale report sentences, a D5 note missing, and a POSIX-only `TZ=` prefix. Three were judged no change: a stale load alert until reload, hypotheses missing from commit messages, and an extra wording test.
  - **The fixes.** The user chose to have Claude fix them directly rather than run Droid again: "Fix it yourself, then review it following the process". The session's Droid credits stood at about 6.9M.
    - Claude worked test-first, recorded as task group 12. The race test failed with `KeyError` before the fix. For guards that already existed, Claude removed the guard temporarily to show the test fails without it.
    - One new focus test was flaky (1 of 3 runs failed). Claude made it wait for focus and confirmed it: 5 of 5 runs pass, and 3 of 3 runs fail with the mutation in place.
  - **The review of Claude's own fixes, with the same step.**
    - `/code-review` reported 3 low findings.
    - The spec sub-agent confirmed all five fixes by mutation and found only nits. The timezone pin did not hold under `--pool=threads`, and two test cases could never fail.
    - Claude fixed these as well. `src/test/setup.ts` now throws unless the zone is pinned. Lowercasing became locale-independent, shown by a test that emulates Turkish case rules and failed first. The cases that could never fail were removed.
- **Final review of the whole change (2026-10-07).** The user asked for another review before manual testing: "Review it again". Claude reviewed the whole change (`main...HEAD`) rather than only the last commit, with both parts of the fixed review step.
  - **Findings.** `/code-review` reported 7 findings. The independent spec sub-agent went requirement by requirement and re-introduced broken behavior to see whether tests fail; it reported 11. Claude verified all of them, and after removing duplicates, 15 remained, none rejected. The most notable:
    - "Digest ready: N items" left out Creator updates, because run `items_total` counts only summarized inputs.
    - Sources showed a made-up empty state when loading failed.
    - The cached offline page could never update, because the cache name is constant and `sw.js` does not change.
    - Every screen had the same document title.
    - A run failure was announced twice.
    - In the dark theme, `--subtle` on `--hover` is 4.39:1.
    - About a dozen behaviors could be broken without any test failing.
  - **Decisions.** Two findings were contradictions in Claude's plan, which the user decided: "A and B as you recommend; hand it to a new Droid session".
    - The spec asked for the full feed URL while the design said 2 lines; full URLs were chosen.
    - Generate had no state for a configured model with no sources; "Add sources" becomes the primary action.
  - **Hand-off.** Claude wrote task group 13 with context for a new implementer and the seam for each task. The fix round goes to a new Droid session: the previous session's cumulative usage was about 6.9M credits, so a fresh session avoids re-sending that long context on every turn.
- **Fixed review step on group 13, and reviewer fixes (2026-10-08).** The fresh Droid session (`b81cc6fa`) finished group 13 in 12 commits, using about 1.42M credits, compared with about 6.9M accumulated by the previous long session. Its report listed a failing check for every task.
  - **The review.**
    - `/code-review` reported 4 low findings.
    - The spec sub-agent re-introduced broken behavior for each task. It confirmed that the production code matched the amended spec and design, with no missing items and nothing extra. It found five test gaps, a service-worker structure in which a throwing `waitUntil` could replace a real response, and a hover rule that restyled disabled buttons.
    - Claude verified all of them. One `/code-review` finding (a cheap extra lookup per poll) was judged no change.
  - **The fixes.** The user again chose a direct fix: "Fix it yourself, then review it following the process". Claude wrote the tests first and saw 5 fail.
    - While fixing the service worker, the new test failed for a test-environment reason: Node's `Request` rejects relative URLs, while a worker resolves them against its own location. Claude fixed the fake context, not the production code.
    - Claude first wrote the mutation checks with `git checkout` to restore files, then noticed that this would wipe its own uncommitted fixes. It switched to a script that restores each file from an in-memory copy.
    - Every mutation failed its test.
  - **Review of these fixes with the same step.** `/code-review` reported 2 low findings. The spec sub-agent tested `sw.js` in a real Chromium service worker: the relative `Request` resolved correctly, the no-cache refresh revalidated even under `max-age=3600`, a 404 passed through, and the offline page appeared with the server stopped. It re-introduced about 20 broken behaviors, and each made a test fail. Its only findings were two nits: the refresh test did not pin the cache name, and a note was misdated. Claude fixed these together with the install request, which was not yet no-cache. The new install test failed first.
- **Automated end-to-end check before the manual test (2026-10-13).** The user asked: "Can we test automatically first? I can store the DeepSeek key somewhere".
  - Claude explained that it will not read or submit a real third-party API key, even from a file. Instead it proposed two layers:
    - a fully automated run with a local OpenAI-compatible stand-in model;
    - a later real-model run in which the user pastes the key into Settings once, and Claude drives the rest.
  - Claude wrote the stand-in, built the image, ran the smoke test, and drove the whole flow in the browser pane against real public feeds. The steps were first run, settings, three kinds of source, generate, digest, no new content, history and delete, narrow dark theme, Simplified Chinese with the saved snapshot kept, and offline and recovery. Every step passed (see the test report).
  - **What went wrong along the way:**
    - The review worktree under `/private/tmp` had lost its `.git` file to macOS temporary-file cleanup. All work was committed, so Claude pruned the worktree and recreated it.
    - The browser pane's accessibility listing showed the nav links without names, and service-worker registration failed when the pane opened the URL directly. Claude checked both rather than reporting them as bugs. The links' accessible names are covered by the jsdom tests. The worker registered normally when the pane attached through a launch configuration.
- **Real model run, visual check, and a manual-test fix (2026-10-13).**
  - **The real model run.** The user first reported "The key is filled in", but the container's settings still pointed at the stand-in. The logs showed a successful connection test and no save. Claude told the user what it saw instead of assuming success. After the user saved, Claude generated a real digest through the UI.
  - **The visual check.** The user asked: "Check it visually first". Claude reviewed screenshots of every screen and found two issues.
    - Settings' Save button was below the fold, which was the cause of the missed save.
    - Single-item topics leave a third of the row empty.
  - **The user's decision:** "Fix item 2 yourself; file item 1 as an issue". Claude wrote the failing tests first, made the save bar sticky, and checked it in screenshots. The first version let text in other columns show beside the bar, so Claude extended the background across the row.
- **Ready-count wording, a date-dependent test, and merge approval (2026-10-14).**
  - The user asked: "Why does the progress bar show 14 items for 3 sources?" Claude read the run's data and explained that 14 = 10 + 4 summarized items, while 2 YouTube videos went to Creator updates.
  - The user then said: "Change the completion text, and then the merge is approved." They also raised a new need: the main screen should show the latest digest instead of sending users to History. That need is handled as a separate change after this merge.
  - Claude changed the text test-first. While running the full suite, it found a pre-existing date-dependent test failure. Following `diagnosing-bugs`, it reproduced the failure on the committed code, confirmed the cause (fixture dates against the 7-day first-add window), and pinned the clock. A shifted-clock probe found no other such test.

## 2026-10-15 — Documenting the pre-commit hook setup (Claude Code, Opus 5.5)

- Prompt (faithful excerpt): "`.githooks/pre-commit` ... only runs when `git config core.hooksPath .githooks` is set ... Add a short setup step to README.md ... and a one-line note in AGENTS.md ... telling developers and agents to run `git config core.hooksPath .githooks` after cloning ... do not change the hook itself ... small change: lean path."
- Problem: the requested relative path conflicted with commit `72cb2b0`, which enables the hook with an absolute path so that worktrees on branches created before the hook still run it. Claude checked `redesign-ui-ux` (since merged in #26): its branch has no `.githooks/pre-commit`, so with a relative path a worktree on it would skip the hook silently. Because worktrees share the clone's `.git/config`, the command is needed once per clone, not once per worktree.
- Adjustment: Claude asked before editing. The user chose the absolute path `git config core.hooksPath "$PWD/.githooks"`, and a direct commit instead of an OpenSpec change, since a developer setup note has no product requirement to put in a spec delta.
- Outcome: setup step added to the README development setup section and a one-line note to the `AGENTS.md` Commands section. The hook is unchanged.

## 2026-10-14 to 2026-10-15 — Technical spec (Claude Code, Opus 5.5, with an independent review subagent)

- Prompts (verbatim, with translations):
  - "I will merge after CI passes; first open the issue, then write the technical spec".
  - The user shared the course's project description, the spec template, and an editable copy: "Here are CS146S Final Project Description and CS146S Aut26 Technical Spec template and a copy of Technical Spec template, which you can edit directly".
  - "Are these success metrics required by the template?", then "OK, write it into the doc with this table".
  - After the doc check: "Change it as suggested, and pin the table header too".
  - After merging #26: "Have the review agent look over the PDF; are there any problems?", then "Do items 1–5 as you proposed, remove the code formatting for item 6, and do the cleanup too", and "Tighten the row heights too, then do a final check".
- Outcome: a two-page spec in the template's order (Architecture, API Design, Technical Stack, Business Context Summary, Agent Readiness), submitted on Gradescope on 2026-10-15. `docs/technical-spec.md` matches the submitted document word for word; the figure is `assets/catchup-architecture.png`, rendered from `assets/catchup-architecture.html`; the submitted PDF is in the project root.
- Process:
  - Claude drafted the text in Markdown and checked each claim against the code. The success-metric targets were Claude's proposal; the user confirmed them unchanged.
  - An independent subagent that had not seen the drafting reviewed three times: once before the template rewrite, once on the template version, and once on the exported PDF. Claude verified each finding against the code or the PDF before changing anything.
  - Round 2 had 13 findings: 10 fixed, 2 partly adopted, 1 rejected, and 1 left to the user (the user kept the "A week of 10+ sources" wording). The most serious one was a wrong claim: the model client makes up to 3 attempts, not 3 retries (`llm/client.py`, `range(3)`).
  - Round 3 found no blockers. Its main finding was that the figure's labels were too small to read in print at 75% width, so the figure and both tables were widened to the full text width.
- Problems and adjustments:
  - The built-in browser was not signed in, and Claude did not sign in for the user; it edited the doc as an anonymous editor. Text went in through a pasted HTML fragment with inline styles that match the template. The first pastes needed fixes: zero list margins, no heading indent, black code text, and left-aligned table cells.
  - A cross-origin hand-off of the figure from a local page into the Docs tab was blocked by the permission classifier, and Claude did not work around it. Anonymous editors cannot upload images ("You must sign in to upload images"), so the user inserted the figure and Claude resized it.
  - Fitting two pages in Docs' own layout took several rounds, because Chrome's preview underestimated the length. Claude reserved the figure's height with a same-height placeholder and used a 9.5 pt body, 1.52/1.9 cm margins, and wording trims. One fact, "one run at a time", now appears only in the figure and the API table.
  - Three times, text meant for a dialog or input box went into the document because the box did not have focus: "[F]" at the end, "9.5" before the figure, and a phrase in front of a heading. Each was caught, either from the screen or by comparing the exported text's length, and undone or replaced. Afterwards Claude checked which element had focus, the dialog's field values, and the document length before every edit.
  - A direct edit in the doc had brought back "retried up to 3 times". Claude flagged it with the code reference instead of reverting it, and the user approved the fix.
  - Claude's replies drifted into English after long English tool output and subagent reports. The user pointed it out twice ("Why are the replies in English again?" and "You used English again.").
  - The user saw a "red" table column. It was Claude's own selection, shown as a collaborator highlight; the exported HTML confirmed that the cells have no background colour.

## 2026-10-16 — `show-latest-digest-on-home` (#27): research, proposals, and plan (Claude Code, Opus 5.5, with two Explore subagents)

- Prompts (translated from Chinese):
  - "It's merged; start the research for #27."
  - After the two proposals: "Where did Generate go in Proposal 1?"
  - "Choose Proposal 1, use Latest for the navigation, and do #25 separately."
- Research:
  - Claude read the Generate, DigestView, History, App, and AppShell code and the three related specs itself.
  - Two read-only Explore subagents covered the backend digest and run endpoints, and the layout CSS and frontend tests.
  - Claude spot-checked their key claims against the code before writing `research.md`: list ordering, `/active` returning `null`, the SPA fallback, the grid rules, the status region, and the test names and lines.
  - The research found that the main screen never loads digest content, that the reading layout is an unexported component with its own `h1`, that the two screens use different grid splits, and that there is no latest-digest endpoint.
- Proposals: (1) `/` becomes the latest digest under a compact run bar; (2) Generate stays, with the digest embedded below. The user's question showed that Proposal 1 had not said where Generate goes. Claude answered with a text mock-up of the run bar in each state, and noted that generating from other screens still means going back to `/`.
- Plan:
  - `proposal.md`, the spec deltas (`user-interface`: one requirement added and four modified; `digest-history`: one added), the final `design.md` (D1–D8), and a `tasks.md` in five groups, with failing-first tests named in each task.
  - The two lessons from the redesign became verification items: the test count must not drop when `Generate.test.tsx` moves, and the status region must not remount.
  - `openspec validate --strict` passes. D-017 and a requirements-changes row record the decision.
- Problems / adjustment: the first proposal summary described the run bar only in prose, which left the user unsure where Generate went. Claude now includes a layout sketch whenever a proposal moves or removes a control.

## 2026-10-15 to 2026-10-16 — Latest digest on Home (Factory Droid, GPT-6 Sol)

- Prompt (faithful excerpt): "Implement OpenSpec change show-latest-digest-on-home using the openspec-apply-change skill. Work through ... tasks.md in order, completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail, then implement until they pass. ... Commit after each task group. Do not push, tag, or open a PR."
- Outcome: Added the one-request latest digest endpoint, shared digest reading article, Home layout and in-place digest replacement, Latest navigation and documentation. Four implementation group commits and a final checks/report commit. Full results and omitted live checks are in `test-report-show-latest-digest-on-home.md`.
- Problems / adjustment: The new API tests initially returned 422 as expected; frontend dependencies were missing and installed from the lockfile. During the page rename, obsolete last-digest link/date tests were replaced with no-link and in-place article checks, while the existing run-state tests were retained. The style audit alone did not inspect the new run-bar selectors, so a failing CSS rule test was added before styling. No external provider or feed was contacted in tests, and no code was pushed.
- Review fixes (2026-10-16): Claude Code asked Droid to implement review tasks 6.1–6.9 in order, reproduce bugs first, use `tdd` for tests and styling, commit each task, and leave planning artifacts untouched. After Droid stopped because a purely structural refactor could not have a failing behavior test, Claude Code amended 6.7 (commit c5c9fbd) to use the existing Home tests as its safety net and asked Droid to continue. Regression tests reproduced stale alerts, duplicate first-digest actions, mismatched error text, and an overlapping-fetch race before fixes. Stronger success tests required the article to load; a Home/History comparison checked identical reading markup. The shared run-state refactor kept 49 Home tests green. A CSS test failed before the redundant and double rules were removed. The backend timestamp-order test passed immediately because the API already sorted correctly. Removing `.hero-last` made the style audit fail against an archived prototype; Droid documented the prototype-only exception rather than restoring dead app CSS. Final checks: 362 backend tests (96% coverage), 152 frontend tests, build, style audit, strict OpenSpec validation, and local Docker build passed. Live browser and real-run checks remain for review; no push, tag, or PR was made.
- Review fixes, round 2 (2026-10-16): Claude Code's review found the first-run regression and stale alert races; Droid reproduced and fixed them, strengthened mutation-sensitive tests, separated startup errors, and passed 362 backend tests, 159 frontend tests (58 axe scans), build, style audit, strict validation, and local Docker build.
- Review fixes, round 3 (2026-10-16): Claude Code asked Droid to fix the higher-id error race and empty queued-source labels, then refactor and recheck; failing-first tests reproduced both bugs, and 362 backend tests, 162 frontend tests (58 axe scans), build, style audit, strict validation, and Docker build passed.

## 2026-10-16 — `show-latest-digest-on-home` (#27): review of the Droid run and three fix rounds (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `21b6d3aa`)

- Process: the fixed review step (D-016) ran after every Droid run.
  - `/code-review` on the run's diff.
  - An independent spec subagent that had not seen the design discussion. The same agent was resumed each round, so it could check earlier findings.
  - Claude verified every finding with a probe test, a mutation, or the code before anything changed.
  - Live checks ran on a local review instance with a stub model and public feeds.
- Round 1 (groups 1–5):
  - 9 findings were confirmed and none rejected. Examples: a stale startup error re-announced after the swap, a leftover "View digest" in the first-digest card, three success tests that passed in the fetch-error state, an in-flight swap dropped by a new run, and a spec scenario that ignored the back link.
  - Live checks passed: the in-place swap kept focus, made no `focus()` calls and no scroll, and announced once; the 1440/900/420 px layouts were fine.
  - Claude asked four questions. The user replied "As you recommend" (translated). Claude amended design D3/D5/D7 and the "Same digest in both places" scenario, and added task group 6.
- Prompt to Droid (faithful excerpt): "Implement 6.1-6.9 in order with the openspec-apply-change skill: diagnosing-bugs for 6.1-6.4 and tdd for 6.5-6.8, always writing the failing test first. Check off each task only after its verification passes. … If a task is blocked or the plan looks wrong, stop and report instead of improvising."
- Problem: Droid stopped at 6.7, a pure refactor that the plan had put under `tdd`'s red-first rule. Droid was right, and the plan was Claude's error.
  - Adjustment: Claude marked 6.7 as `tdd`'s refactor step, with the existing tests as its safety net (commit c5c9fbd), and resumed Droid.
  - Later plans label refactor tasks explicitly (7.6, 8.3).
- Round 2 (group 6):
  - The 6.7 refactor had changed first-run behavior while all 49 Home tests passed; a probe test showed it.
  - The spec subagent's mutations showed that one 6.4 test could not detect the regression it named.
  - Also found: a stale-alert race, the no-digest success card left without coverage, and a lost second startup error.
  - Droid's log entry attributed Claude's prompts to the user. Claude corrected it.
  - The user replied "As you recommend" (translated) → group 7.
- Round 3 (group 7): mutations confirmed each fix, and four low items remained. The user chose "As you recommend, one more small round" (translated) → group 8.
- Round 4 (group 8):
  - Mutations and failing-first runs confirmed both fixes. A probe of zero-check runs in both layouts found no regression.
  - One optional item remains: a mutable Set held in `useState`. Both reviewers rated it low, and it was left as is.
  - Live checks passed: no empty "Sources" label while checking, and a real run swapped No. 2 for No. 3 in place.
- Lessons:
  - Before a refactor, check that its safety net still covers the code being moved. Here, 6.5 had weakened it.
  - A verification claim counts only if the test fails under a mutation of the fix. The spec subagent now mutation-tests the claims.

## 2026-10-16 — `improve-single-item-topics` (#25): research, proposals, and plan (Claude Code, Opus 5.5, with two Explore subagents)

- Prompts (translated from Chinese):
  - "Delete the remote branch, then start the research for #25."
  - "Start the proposals."
  - "Choose Proposal 1, do G separately, start the plan."
- Research:
  - Claude read the reading-layout CSS, `DigestArticle`, the width-class tests, and the specs itself.
  - Two read-only Explore subagents covered the grouping pipeline, and the redesign's design records, prototypes, and test report. Claude spot-checked their key citations against the files.
  - Claude also measured the two real Chinese digests in the user's local e2e instance at 1440 px, read-only through the built-in browser.
  - The measurement changed the problem statement. The empty right third is not limited to single-item topics: every long item that is not followed by a short item leaves it, and nearly every real summary is over the 140-character cut-off. As a result, 14 of 16 rows in one digest ended 302 px short of the edge.
- Proposals:
  - (1) the item title beside its summary, one row per item
  - (2) long items across the full width, with two text columns
  - Option G: a grouping prompt for fewer, broader topics
  - Each came with a layout sketch, since both move content. While checking the numbers, Claude corrected the narrow-window widths (190 px just above 900 px).
- Plan:
  - `proposal.md`, a `user-interface` delta (the "Digest reading layout" requirement modified, and "Single-item topic" and "Narrow window" scenarios added), the final `design.md` (D1–D6), and a `tasks.md` in three groups with failing-first tests.
  - The user's choices were recorded as D-018. Option G became issue #32.
- Problem / adjustment: the first draft of the spec capped summary lines at "about 50 characters of mixed text". Pure English lines at that width hold about 75 characters, so the rule would have failed on English digests. Claude split the rule: at most 40 Chinese or 80 Latin characters per line at 1440 px.

## 2026-10-16 — `improve-single-item-topics` implementation (Factory Droid, GPT-6 Sol; session `92a71026`)

- Prompt (faithful excerpt): "Implement OpenSpec change improve-single-item-topics using the openspec-apply-change skill. Work through ... tasks.md in order, completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail, then implement until they pass. Check off each task only after its verification passes. ... Commit after each task group. Do not push, tag, or open a PR."
- Outcome: Removed length-based item classes, made every item a full-width subgrid row with its heading beside its summary on wide windows, and documented two archived prototype-only selectors. The first version **did not preserve one-column stacking below 900 px**: its wide child placements overrode the narrow reset, causing overlap at 420 and 900 px; review task 4.1 fixes this. The DOM/CSS tests and style audit failed before their corresponding initial fixes. Three task-group commits; **362 backend tests** at **96% coverage**, **164 frontend tests** with **58 axe scans**, build, style audit, strict OpenSpec validation, and local Docker build passed, but did not catch the overlap. See `test-report-improve-single-item-topics.md` for commands and omitted manual measurements.
- Problems / adjustment: Installed locked dependencies in this new worktree. The prototype audit rejected the removed classes until they were explicitly allow-listed with reasons. A console-based axe counting probe printed no markers under Vitest output capture, so a temporary test-helper probe counted scans in a temp directory; the helper was restored before committing. Tests used no external feed or provider; the Docker build resolved base-image metadata but did not push an image.
- Review fixes, round 1: Claude Code's review found the narrow overlap in a browser (420 and 900 px). Droid then wrote a block-aware CSS test that failed against the old rules, moved the side-by-side rules above 1100 px, retained removed-rule guards, simplified the item map, and reran 362 backend tests (96% coverage), 164 frontend tests (58 axe scans), build, audit, validation, and Docker build; an intermediate Docker build failed only while the temporary scan-counting probe remained in its context.

## 2026-10-16 — `improve-single-item-topics` (#25): review and one fix round (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `92a71026`)

- **Process.** The fixed review step (D-016) ran after each Droid run:
  - `/code-review` on the run's diff.
  - An independent spec subagent. It rendered the real markup with the app CSS in headless Chrome and mutation-tested the CSS assertions.
  - Live checks on a read-only review build. A small proxy served the branch build and forwarded only GET requests to the user's local e2e instance, so the real Chinese digests No. 3 and No. 4 could be measured without changing them. The English stub digests came from a local data copy.
- **Round 1 (groups 1–3).**
  - The wide layout worked: every summary ended at x = 1312 at 1440 px, 580 px wide, with at most 35 CJK and 75 Latin characters per line.
  - At 420 and 900 px, however, every item's title was painted over its summary. Both reviewers found this independently.
    - Cause: the narrow reset `.items > .item > *` had lower specificity than the wide placements, and container queries add none.
    - The CSS test had only checked that the reset's text existed, so it passed.
  - The live check also showed that titles wrapped to 4–5 lines in the 191 px heading column just above 900 px.
  - The user decided: "Move the breakpoint to 1100 px; fix it together with the spec results" (translated).
  - Claude amended D1 and D4: all side-by-side rules moved into one `@container (width > 1100px)` block, so no reset is needed. Claude also amended the spec delta (a "Medium window" scenario), D-018, and the requirements row, and added task group 4.
- **Prompt to Droid** (faithful excerpt): "Read those passages and group 4's notes first. Then implement 4.1-4.4 in order: diagnosing-bugs for 4.1, tdd for 4.2, and 4.3 as a refactor step with no red test. … If something is blocked or the plan looks wrong, stop and report."
- **Round 2 (group 4).**
  - Live checks at 1440, 1101, 1100, 1000, 900, and 420 px passed: no overlap, and every summary ends at the content edge.
  - Mutations confirmed that the new block-aware CSS test catches the cascade conflict.
  - Remaining issues:
    - Claude fixed three wording errors in the plan: the 900 px boundary in the spec, a broken list in the proposal, and a usage-log line that credited the test, not the review, with finding the overlap.
    - Two low test gaps (no guard against a heading/summary rule, and a guard that reads only `layout.css`) went to issue #33. The user replied "Approve the merge; record the two test gaps as an issue" (translated).
- **Lessons:**
  - A CSS assertion that matches rule text cannot show that a rule wins the cascade. Responsive layouts need a rendered check, or a structure that avoids competing rules.
  - Service workers on review builds cache old CSS. Claude unregistered them before each live check.

## 2026-10-16 — `fix-new-source-check-outcome` (#31): research and lean plan (Claude Code, Opus 5.5, with one Explore subagent)

- Prompts (translated from Chinese):
  - "Start the research for #31."
  - After the research: "Use opsx."
- **Research.**
  - Claude read the confirm, collection, and runner code itself.
  - A read-only Explore subagent covered the UI labels, the API shapes, the specs, the tests, and the docs. Claude spot-checked its key citations.
  - The research found three things:
    - the run's check counts only entries it sees for the first time, while the run digests every pending item
    - the run JSON carries only the status
    - an existing end-to-end test, `test_core_flow.py:77-84`, asserts the contradictory pair: 2 items, and "no new items"
- **Lean plan.** The user chose the `/opsx:propose` path (the `openspec-propose` skill). Before writing, Claude asked two questions, because the answer changes what users see. The user chose:
  - "New items" means the run includes something from that source.
  - The labels stay as they are, with no count.
- **Artifacts.**
  - `proposal.md`.
  - A `content-collection` delta: the redefined outcomes, and four new scenarios.
  - A short `design.md`: the outcome is finalized in the runner after item selection.
  - A two-group `tasks.md` with failing-first runner tests.
  - D-019 and a requirements row record the decision.
- **Problem / adjustment.** The `/opsx:propose` command maps to the `openspec-propose` skill; the first attempt to invoke it under the command's name failed.

## 2026-10-16 — `fix-new-source-check-outcome` implementation (Factory Droid, GPT-6 Sol; session `ec0f2c13`)

- Prompt (faithful excerpt): "Implement OpenSpec change fix-new-source-check-outcome using the openspec-apply-change skill. Work through ... tasks.md in order, completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail, then implement until they pass. Check off each task only after its verification passes. Do not edit proposal.md, design.md, or the spec deltas. Commit after each task group. Do not push, tag, or open a PR."
- Outcome: Reproduced nine outcome mismatches with failing tests, then finalized each successful source's status and item count after selection and before summarizing; failed checks stay failed. First-run, carry-over, waiting, skipped Short, Creator-update, empty-run, multi-source, and timing cases are covered. Group 1 committed separately. Full backend coverage, frontend tests/build, strict validation, and a local Docker build passed; actual numbers and the unperformed manual check are in `test-report-fix-new-source-check-outcome.md`.
- Problems / adjustment: The first red run revealed a test indexing typo; corrected it before implementation. Parallel summary calls initially made the before-summary observation test record twice; guarded the observation with a lock. Installed locked dependencies in the new worktree (`uv run` and `npm ci`). Tests did not use a live feed or provider; no remote publication was performed.
- Review fixes, round 1: Reproduced both deleted-source races before replacing ORM row mutations with missing-row-tolerant updates; strengthened the held-episode test and proved it fails without finalization.

## 2026-10-16 — `fix-new-source-check-outcome` (#31): review and one fix round (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `ec0f2c13`)

- **Process.** The fixed review step (D-016) ran after each Droid run:
  - `/code-review` on the run's diff.
  - An independent spec subagent, which mutation-tested the runner change in a scratch copy and probed a source deletion with an SQLAlchemy hook.
  - Live checks on a fresh local instance from the branch: a stub model and public feeds added through the API.
- **Round 1 (groups 1–2).**
  - Live checks passed:
    - A newly added Python Insider reported "New items" on its first run, with its item in that digest, and "No new items" on the next.
    - Adding Rust Blog showed "Rust Blog · New items" in the run bar next to its item.
  - Spec subagent findings:
    - Deleting a source between item selection and the outcome update failed the whole run, with `AttributeError` or `StaleDataError`.
    - The held-podcast test passed even without the fix.
    - Droid's log entry named the Claude Code session id instead of its own.
    - A coverage count was off by one.
  - Claude's own finding (a source added mid-run gets items but no outcome) was judged consistent with the new meaning and needed no change.
  - The user replied "As you recommend, one more small round" (translated). Claude added a D1 bullet on deleted sources and task group 3.
- **Prompt to Droid** (faithful excerpt): "Read those first. Then implement 3.1-3.3 in order: diagnosing-bugs for 3.1, tdd for 3.2. Write the failing test first where a task asks for one. … If something is blocked or the plan looks wrong, stop and report."
- **Round 2 (group 3).**
  - The fix uses bulk `UPDATE` by id, so a deleted row is skipped.
  - The subagent's deletion probe passes, and the two new tests failed against the previous runner.
  - Two defensive guards survive mutation, but they are equivalent mutants.
  - On the restarted instance:
    - adding Ruby News gave "New items" with its item in the digest
    - deleting a source during a run no longer failed the run
  - The user approved the merge: "Approve auto-merge, and delete the remote branch after merging" (translated).
- **Lesson.** A stub that already produces the expected outcome makes a regression test vacuous. The test should set up the opposite of what the fix produces, as task 3.2 did.

## 2026-10-16 — `guard-digest-item-layout-css` (#33): lean plan (Claude Code, Opus 5.5)

- Prompt (translated from Chinese): "Move #16 to Done and close it, then start #33."
- **Housekeeping.** Claude closed #16 (the technical spec, submitted on 2026-10-15) with a note pointing to the final text and the PDF, and moved it to Done.
- **Path.** #33 only adds tests, so Claude used the lean path (`/opsx:propose`, the `openspec-propose` skill) with `skip_specs: true` and no design document.
- **Before writing,** Claude checked every owned style file for item-child rules and vertical borders, so that the guards would pass on today's CSS.
- **Plan.**
  - The placement guard and a new vertical-rule guard now read `base.css`, `layout.css`, and `components.css`, the style-audit `OWNED` list.
  - Each guard's red step is a named, temporary CSS mutation. These include the two mutations that the #25 spec subagent found passing every test.

## 2026-10-16 — `guard-digest-item-layout-css` implementation (Factory Droid, GPT-6 Sol; session `2ca2b998`)

- Prompt (faithful excerpt): "Implement OpenSpec change guard-digest-item-layout-css using the openspec-apply-change skill. Work through ... tasks.md in order with the tdd skill. These guards must pass on today's CSS, so each red step is the named temporary CSS mutation in the task: apply it, watch the test fail, revert it, watch it pass, and never commit a mutation. Name each mutation and its result in the commit message. Check off each task only after its verification passes. Do not edit proposal.md. Commit after the task group. Do not push, tag, or open a PR."
- Outcome: Extended the placement guard to all three owned CSS files with file-and-selector diagnostics and added a vertical-border guard. All six named CSS mutations failed their guard and passed again after reversal. Full frontend checks passed: 165 tests in 13 files, TypeScript/Vite build (41 modules), and style coverage (0 uncovered prototype selectors). The red/green table and check results are in `test-report-guard-digest-item-layout-css.md`.
- Problems / adjustment: The fresh worktree lacked frontend dependencies, so installed them from the lockfile with `npm ci` (0 reported vulnerabilities). Kept all mutations temporary; no CSS or runtime files changed in the final diff. No browser geometry check was performed.
- Review fixes, round 1: After review exposed selector and shorthand gaps, broadened both guards, rechecked all six original and six new red/green mutations plus three green-only edits, and reran the full frontend and style checks.

## 2026-10-16 — `guard-digest-item-layout-css` (#33): review and one fix round (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `2ca2b998`)

- **Process.** After each Droid run, Claude ran `/code-review` and an independent spec subagent. The subagent verified every named mutation in a scratch copy and tried its own. No browser check was needed, because the change only adds tests.
- **Round 1 (group 1).**
  - The guards matched the plan's exact list and caught all six named mutations.
  - Both reviewers found that they matched exact selector strings, a few property names, and only classes at the start of a selector. As a result, `p.summary`, `grid-area`, `border-left-style`, `.items>.item`, and `.topic .item` slipped through, and `.item:hover .badge` caused a false positive.
  - Droid's log entry again named the Claude Code session id instead of its own (as in #31).
  - The user replied "As you recommend, one more small round" (translated). Claude amended the proposal: match the rightmost compound of each selector, including `:is()` and `:where()`, and whole property families. Claude also added task group 2.
- **Prompt to Droid** (faithful excerpt): "Each red step is a named temporary CSS mutation: apply it, watch the test fail, revert it, watch it pass. Also check the listed false-positive edits stay green, and never commit a mutation. Record every mutation and its result in the commit message."
- **Round 2 (group 2).**
  - All 12 violation mutations failed, and the 3 false-positive edits stayed green. The subagent reproduced the 15-row table.
  - The remaining low cases (logical border properties, nested pseudo-classes, and a few universal or attribute selectors) were recorded as known limits in the test report.
  - The user replied "As you recommend; approve auto-merge, and delete the remote branch after merging" (translated).
- **Lesson.** Droid reads Claude Code's session id from its environment when it writes its log entry. Future prompts should give Droid its own session id, or Claude should correct the entry at review.

## 2026-10-17 to 2026-10-18 — User testing feedback, issues, and the `add-browser-tab-icon` (#37) lean plan (Claude Code, Opus 5.5)

- **Context.** Claude rebuilt the local e2e container from `main` (e2e8aa4) so the user could try the merged changes. The data volume and the instance secret were reused, and the secret was never printed or written.
- **Feedback** (prompts translated from Chinese, with screenshots):
  - "The part in the red box doesn't feel necessary; record it for now" (the run bar's per-source list)
  - "We need an icon, record it too" (the tab showed a globe)
  - "Is Bilibili supported now?"
  - "This site isn't supported either, I don't know why" (`spaces.ac.cn`)
  - "Twitter accounts don't work"
  - "Oh, that's the second version's extension work, right?"
- **Investigation.** Claude answered each from the code or by reproduction:
  - The tab icon: `index.html` declares no `<link rel="icon">`, and `/favicon.ico` falls back to HTML.
  - `spaces.ac.cn`: the home page answers HTTP 403, while `/feed` works; discovery never probes `/feed` after a failed page fetch.
  - X: deliberately unsupported since 2026-10-02, and tied to the future browser extension.
  - Bilibili: no support, and RSSHub is the only workaround.
  - The items were kept in a local list until the user finished testing.
- **Decisions** (the user's choices to three questions):
  - The run bar lists only sources that need attention.
  - The tab reuses the existing icon.
  - The fixes are three lean changes done in turn.
- **Issues opened:** #37 (tab icon), #38 (run bar), #39 (page refused, together with #23), #40 (Bilibili), #41 (X).
- **#37 lean plan.**
  - The `openspec-propose` skill was not loaded in this session, so Claude followed the project's `.claude/skills/openspec-propose/SKILL.md` by hand.
  - It wrote a `local-deployment` delta (a browser-tab icon in "Installable as an app"), a proposal, and three test-first tasks.
  - Task 1.3 tells Droid to log its own `session_id`, not `CLAUDE_CODE_*`. This answers the wrong session id found in #31 and #33.

## 2026-10-18 — `add-browser-tab-icon` implementation (Factory Droid, GPT-6 Sol; session `09928c2f`)

- Prompt (faithful excerpt): "Implement OpenSpec change add-browser-tab-icon using the openspec-apply-change skill. Work through ... tasks.md in order, completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail, then implement until they pass. Check off each task only after its verification passes. Do not edit proposal.md or the spec deltas. Commit after the task group. Do not push, tag, or open a PR."
- Outcome: Added a failing HTML/asset test, then declared the existing SVG and 192 × 192 PNG as browser-tab icons. The focused test first failed with 1 failure and 3 passes; afterward the full frontend suite passed (166 tests in 13 files), as did the TypeScript/Vite build (41 modules), built-HTML link assertions, and strict OpenSpec validation. See `test-report-add-browser-tab-icon.md` for commands and the unperformed browser check.
- Problems / adjustment: This fresh worktree lacked frontend dependencies; `npm ci` installed the locked packages. A supplemental exact-string built-HTML assertion expected `>` instead of Vite's preserved `/>`; the attribute-aware assertion passed on rerun. No app-in-browser visual check was performed. No icon artwork, manifest, service worker, or backend fallback was changed.

## 2026-10-18 — `add-browser-tab-icon` (#37): review (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `09928c2f`)

- **Process.**
  - `/code-review` of the diff.
  - An independent spec subagent, which ran 16 mutations of the new test in a scratch copy: 14 failed, and the 2 harmless edits passed.
  - A live check of the branch build, served read-only against the local instance: both `<link rel="icon">` tags are present, and `/icon.svg` and `/icon-192.png` come back as `image/svg+xml` and `image/png`.
- **Findings.**
  - Nothing blocks the merge.
  - Two low items are left for a follow-up issue on icon polish: the offline page (`public/offline.html`) has no icon, and the service worker does not cache the icon files; and the icon's bars are about 0.6 px wide at 16 px.
  - Droid left out its session id, as the plan allowed when unknown. Claude added `09928c2f` from the `droid exec` output: Droid cannot read the id it is about to report, so Claude fills it in at review from now on.
- The user replied "As you recommend; approve auto-merge, and delete the remote branch after merging" (translated).

## 2026-10-18 — `improve-feed-discovery-errors` (#39, #23): lean plan (Claude Code, Opus 5.5)

- Prompts (translated from Chinese): "What are #39 and #23?", then "Start, write the lean plan first."
- **Investigation.** Claude traced both issues to `discover`:
  - A failed page fetch propagates before any probing (#39).
  - The declared-feed loop turns HTTP failures into `not_a_feed` (#23).
  - It also traced why no status reaches the user: `_fetch_error` passes only `retry_after`, and the Sources page maps each code to one fixed message.
- **Plan** (the `openspec-propose` skill, now loaded):
  - A `source-management` delta that modifies "Preview a source from a pasted URL" and "Explain unsupported and duplicate sources", with three new scenarios.
  - A short design. D1: probing after an HTTP page failure. D2: a new `feed_unavailable` code, and the precedence rules for mixed failures. D3: `http_status` in the error payload. D4: a table of messages.
  - Four test-first task groups.
- **Adjustment.** The Droid task now says to leave the session id out of its log entry; Claude adds it at review, because Droid cannot read the id it is about to report (seen in #37).

## 2026-10-18 — `improve-feed-discovery-errors` implementation (Factory Droid, GPT-6 Sol; session `b045bd00`)

- Prompt (faithful excerpt): "Implement OpenSpec change improve-feed-discovery-errors using the openspec-apply-change skill. Work through openspec/changes/improve-feed-discovery-errors/tasks.md in order, completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail, then implement until they pass. Check off each task only after its verification passes. Do not edit proposal.md, design.md, or the spec deltas. Commit after each task group. Do not push, tag, or open a PR. If a task is blocked or the plan looks wrong, stop and report instead of improvising."
- Outcome: On HTTP page errors, discovery probes the existing bounded same-origin feed locations and retains the page error if none succeeds. Declared HTTP-failed feeds and confirm-time HTTP feed failures report `feed_unavailable`. The API includes `http_status`, and the Sources page explains actual statuses. Three implementation group commits; final checks passed: **384 backend tests** at **96%** statement coverage, **173 frontend tests**, frontend build, strict OpenSpec validation, and local Docker build. See `test-report-improve-feed-discovery-errors.md`.
- Problems / adjustment: Installed locked backend dependencies on the first `uv run` and frontend dependencies with `npm ci` after Vitest was missing. The first discovery rerun caught a mistaken assertion of eight root-path requests: `_probes("https://site.example/")` returns eight URLs, but the origin check skips `https://site.example.rss`, leaving seven requests. The expectation was corrected and the suite passed. No live `spaces.ac.cn` check was performed; no key, external feed, or hosted service was used in tests. No push, tag, or PR.

## 2026-10-18 — `improve-feed-discovery-errors` fix round 1 (Factory Droid, GPT-6 Sol; session `b045bd00`)

- Prompt (faithful excerpt): "Fix round 1 for OpenSpec change improve-feed-discovery-errors, in this worktree on branch improve-feed-discovery-errors. Review of your first run found confirmed bugs and test gaps. The plan was amended in commit 873720c: design.md D1-D4 and Risks, two new scenarios in specs/source-management/spec.md, and task group 5 in tasks.md. Use the openspec-apply-change skill and work through tasks 5.1-5.7 in order. Use the diagnosing-bugs skill for 5.1-5.2 and tdd for the rest: write each check first and watch it fail. Check off each task only after its verification passes. Do not edit proposal.md, design.md, or the spec deltas. Commit after each pair of test and fix tasks (5.1-5.2, 5.3-5.4, 5.5-5.6) and after 5.7. Do not push. If a task is blocked or the plan looks wrong, stop and report instead of improvising."
- Outcome: Reproduced declared-feed timeout misclassification and Apple feed probing, then corrected declared-candidate error precedence and isolated Apple lookup feed failures. Limited API `http_status` and Sources-page status messages to HTTP errors (400+). Four commits including this report; **402 backend tests** at **96%** statement coverage (1,850/1,923), **182 frontend tests**, frontend build, strict OpenSpec validation, and local Docker build passed. See `test-report-improve-feed-discovery-errors.md`.
- Problems / adjustment: A first Apple regression test failed on an unmocked probe rather than the expected behavior; supplied a mocked fallback and disabled the all-called assertion for the feed route that must not be requested. Discovery red run: 9 failures; API: 2; frontend: 3. Cases that were already correct are recorded separately in the test report. The first-run coverage difference of one statement was due to the presence of `frontend/dist`, not an arithmetic error; compare runs under the same build condition. The live `spaces.ac.cn` preview was not tested, and nothing was pushed.

## 2026-10-18 — `improve-feed-discovery-errors` fix round 2 (Factory Droid, GPT-6 Sol; session `b045bd00`)

- Prompt (faithful excerpt): "Fix round 2 for OpenSpec change improve-feed-discovery-errors, in this worktree on branch improve-feed-discovery-errors. The second review found no wrong behavior, but 11 of 45 mutations survived, the HTTP-error bound is copied in five places, and two statements in the report are wrong. The plan was amended in commit c51c9c9 … Use the openspec-apply-change skill and work through tasks 6.1-6.4 in order. For 6.1, the red step for each test is the named temporary mutation: see the test pass, apply the mutation and see it fail, then revert it. 6.2 is a tdd refactor step. Check off each task only after its verification passes. Do not edit proposal.md, design.md, or the spec deltas. Commit after 6.1, 6.2, and 6.3-6.4. Do not push."
- Outcome: Added boundary and precedence tests at the discovery, Sources API, and Sources-page seams. Ten named temporary mutations caused eleven focused failures (two orders for one case), and each targeted check passed again after restoration. Consolidated backend HTTP status classification and the feed-unavailable message without changing behavior. Corrected the probe explanation, coverage build-condition comparison, already-passing tests, and known limits in the process report. Final checks: **411 backend tests** at **96%** statement coverage (1,854/1,926, with `frontend/dist`), **183 frontend tests**, frontend build, and strict OpenSpec validation passed. See `test-report-improve-feed-discovery-errors.md`.
- Problems / adjustment: No implementation check failed unexpectedly. The first documentation `rg` green check used an overescaped probe pattern and failed despite correct content; simplified the search terms and reran it successfully. Docker was not rebuilt, as packaging did not change. The live `spaces.ac.cn` preview remains untested, and nothing was pushed.

## 2026-10-18 — `improve-feed-discovery-errors` (#39, #23): review and two fix rounds (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `b045bd00`)

- **Process, after each of the three Droid runs.**
  - `/code-review` of the run's diff.
  - The spec subagent: the same agent in every round, running mutation tests in its own worktree.
  - Claude reran every check.
  - A live check on a local instance built from the branch. It previewed `https://spaces.ac.cn/` and one of its articles, httpbin 403/404/503/418, an Apple Podcasts show, a YouTube channel, and a blog.
- **Run 1.** The live check passed: the `spaces.ac.cn` home page now finds `/feed`. Both reviews confirmed two bugs, which a probe script reproduced:
  - A declared feed that timed out, redirected without `Location`, or exceeded the size limit was still reported as "could not be parsed".
  - Errors raised after a 200 or 302 response put that status into `http_status`, so the UI said "The site answered HTTP 200".

  The spec subagent also found:
  - a 404 on the feed URL from Apple's lookup started probing, and could preview an unrelated feed on the same host;
  - surviving mutations;
  - a coverage figure that was one statement off.
- **Fix round 1.** The user replied "As you recommend, one more fix round" (translated). Claude amended D1–D4, added two scenarios and task group 5, and extended the requirements row (`873720c`). Droid's four commits fixed all three bugs, and the probe script now returns the expected codes.
- **Fix round 2.** The second review found no wrong behavior, but:
  - 11 of 45 mutations survived;
  - the 400 bound was copied in five places;
  - two report statements were wrong.

  Claude had asked Droid to "correct" the first-run coverage figure to 1,838. In fact 1,838 and 1,839 are both right: backend coverage covers one more statement when `frontend/dist` exists. That was Claude's error. The user replied "As you recommend, one more small fix round" (translated). Claude made amendment `c51c9c9`:
  - the spec's MUST now names rate limits and blocked addresses as exceptions;
  - D2 "One bound";
  - two more known limits;
  - task group 6, whose red steps are named temporary mutations, because the code was already correct.

  Droid's three commits passed: 411 backend and 183 frontend tests, and 96% coverage (1,854/1,926 with `frontend/dist`). The refactor behaved the same as before on 10 concrete inputs.
- **Plan error.** Task 6.2's check `grep -n ">= 400" backend/src/catchup` lacks `-r`, so it cannot pass as written. Droid ran `rg -n` instead and did not flag it.
- **Left open.**
  - Five mutations still survive at the final commit. The main one: with two declared feeds, 404 and then over the size limit, dropping the loop's status guard would lose the 404. They are recorded in issue #44.
  - The four known limits are in the test report:
    - a redirect to another origin defeats probing;
    - a pasted feed URL with an HTTP error is reported as a page error;
    - failures that will not recover still say "Try again later";
    - HTTP errors from Apple's lookup are named as the site's.
- **Log corrections by Claude.**
  - Added session `b045bd00` to Droid's three entries, from the `droid exec` output.
  - Replaced the fix-round-2 prompt excerpt, a paraphrase that was never sent, with an excerpt of the prompt actually sent, and added the model.
- The user replied "As you recommend; approve auto-merge, and delete the remote branch after merging" (translated).

## 2026-10-18 — `show-attention-sources-after-run` (#38): lean plan (Claude Code, Opus 5.5)

- Prompt (translated from Chinese): "Start, write the lean plan for #38 first."
- **Investigation.**
  - `RunStateContent` in `frontend/src/pages/Home.tsx` passes every source check to `SourceChecks` in all run states.
  - Two spec requirements ask for "each source's check outcome" after a run: `user-interface`, "Main screen shows the latest digest", and `digest-generation`, "No digest when nothing is new".
  - The Sources page already shows each source's last outcome, including "Rate limited" and "Possible gap".
- **Plan** (the `openspec-propose` skill):
  - a proposal;
  - deltas for both requirements, with three new scenarios (every source fine, some need attention, every checked source shown during a run);
  - no design document;
  - one test-first task group on the rendered main screen, and a checks-and-report group.
- **Choices made during planning,** for the user to confirm:
  - the shortened list is labeled "Needs attention";
  - the rule also applies to the result card shown when no digest has been saved yet.

## 2026-10-18 — `show-attention-sources-after-run` implementation (Factory Droid, GPT-6 Sol; session `892a201e`)

- Prompt (faithful excerpt): "Implement OpenSpec change show-attention-sources-after-run using the openspec-apply-change skill. Work through openspec/changes/show-attention-sources-after-run/tasks.md in order, completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail, then implement until they pass. Check off each task only after its verification passes. Do not edit proposal.md or the spec deltas. Commit after each task group. Do not push, tag, or open a PR. If a task is blocked or the plan looks wrong, stop and report instead of improvising."
- Outcome: The main screen now lists only failed or possible-gap checks after succeeded, no-new-content, and failed runs, in both layouts. Active runs still list every check. Eight ended-run test variants failed before implementation and passed afterward; two active-run guards passed before and after. Final checks passed: **193 frontend tests**, TypeScript/Vite build, **411 backend tests**, and strict OpenSpec validation. See `test-report-show-attention-sources-after-run.md`.
- Problems / adjustment: Vitest was missing in this worktree, so `npm ci` installed locked dependencies before the red run. The backend run installed its worktree environment. No existing after-run fixture needed changing. A real run on a local instance was not performed; nothing was pushed.

## 2026-10-18 — `show-attention-sources-after-run` fix round 1 (Factory Droid, GPT-6 Sol; session `892a201e`)

- Prompt (faithful excerpt): "Fix round 1 for OpenSpec change show-attention-sources-after-run, in this worktree on branch show-attention-sources-after-run. Review found no wrong behavior, but ten surviving mutations, four near-identical test blocks, and a spec line that rate-limited rows did not meet. The plan was amended in commit 8720357: one sentence in specs/user-interface/spec.md and task group 3 in tasks.md. Use the openspec-apply-change skill and work through tasks 3.1-3.3 in order. Change only frontend/src/pages/Home.test.tsx and the docs; do not change Home.tsx. For each new check, the red step is the named temporary mutation: see the check pass, apply the mutation and see it fail, then revert it. Check off each task only after its verification passes. Do not edit proposal.md or the spec deltas. Commit after 3.2 and after 3.3. Do not push. If a task is blocked or the plan looks wrong, stop and report instead of improvising."
- Outcome: Replaced four duplicated test blocks with a 12-row ended-run table, then added compact active-run and rate-limit error checks. Nine temporary mutations of `Home.tsx` each caused a focused failure and were reverted. **199 frontend tests**, TypeScript/Vite build, and strict OpenSpec validation passed. The fix-round table and real command results are in `test-report-show-attention-sources-after-run.md`.
- Problems / adjustment: No behavior fix was needed; temporary mutations exercised missing test sensitivity without committing changes to `Home.tsx`. The full backend suite and a live local run were not repeated because this round only changed frontend tests and docs. No push, tag, or PR.

## 2026-10-18 — `show-attention-sources-after-run` (#38): review and one fix round (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `892a201e`)

- **Process, after each Droid run:**
  - `/code-review` of the run's diff.
  - The spec subagent, with mutation tests in its own worktree.
  - Claude reran the checks.
  - After run 1, a live check on a local instance built from the branch, with a stub model and three public feeds:
    - Claude pointed Rust Blog at an address that answers 404, and replaced Ruby News's recorded items so that its next check flags a possible gap.
    - First run: digest No. 1 was saved, and the run bar listed only Rust Blog ("Failed") and Ruby News ("Possible gap") under "Needs attention".
    - Second run: no new content, and only Rust Blog was listed.
    - Third run: Rust Blog's feed URL was restored. No source list was shown, and No. 1 stayed visible.
    - The Sources page still showed every source's last outcome.
- **Run 1.** The behavior was correct in every ended state and both layouts. The spec subagent reproduced Droid's red-first result (8 failed, 61 passed).
  - **Spec wording.** Both reviews found that the new spec line "with its error when it has one" does not fit rate-limited rows: they show "Rate limited · try later" in place of the error text, as before.
  - **Test gaps.** 10 of 37 mutations survived. The main gap: the no-digest result card was tested only for a succeeded run, not for no new content or a failed run.
  - **Duplication.** Four test blocks were near-identical.
- **Fix round 1.** The user replied "OK" (translated) to a test-only round. Claude:
  - reworded the spec line, so that a rate-limited source is shown as rate limited in place of its error;
  - added task group 3 (`8720357`): one 12-row table (status × layout × variant), plus two more tests, each red step a named temporary mutation.

  Droid's two commits left `Home.tsx` unchanged, and 199 frontend tests passed. All earlier survivors are now killed, except one mutation that is equivalent in practice.
- **Not taken.** The suggestion to add `|| check.rate_limited` to the filter. Rate-limited checks are always recorded as `failed`.
- **Left open (low).** The restructured table dropped three assertions that the old blocks had: the "Your digest is ready" title in the compact bar, the "Digest generation failed" title, and the row order (which the spec does not require). Four mutations of these survive. The plan's "one shared set of assertions" left them out, not Droid.
- **Log corrections by Claude.** Added session `892a201e` to Droid's two entries, from the `droid exec` output.
- The user replied "As you recommend; approve auto-merge, and delete the remote branch after merging" (translated).

## 2026-10-19 — Round-2 user feedback, issues #47–#49, and the `keep-feed-text-when-extraction-misses` (#47) lean plan (Claude Code, Opus 5.5)

- **Prompts (translated from Chinese).**
  - The user sent a screenshot of a digest item: "This summary makes no sense. If the entry has other links, we should open them and check whether they relate to the entry and need to be summarized together. For a Twitter post, we should look at whether the author said something in the comments and interacted with followers. And if an entry has a very important image, we should show it in our digest."
  - Then: "For F7, let you decide for now; later we could let users choose how deep the link exploration goes. F8 we can start now, because many blogs have comment sections where the author interacts. For F9, let the model decide, and let's first try loading images directly from the source site."
  - Then two answers to AskUserQuestion: fix F6 on its own first, and split F7–F9 into two changes.
- **Investigation.** Claude read the item from the user's local instance read-only, and reproduced the extraction locally from the saved page:
  - The 250-character feed text was replaced by trafilatura's extraction of the sidebar (310 characters).
  - trafilatura's default, `favor_recall`, and `favor_precision` settings all gave the same result.
- **Issues.**
  - #47: the bug, which is this change.
  - #48: linked pages and the author's replies in comments.
  - #49: important images.
  - A comment on #41 for X replies.
- **Plan** (the `openspec-propose` skill):
  - a `content-collection` delta, with two new scenarios;
  - a short design: D1 is the coverage rule, at least 60% of the feed's distinct words of 3 or more characters found in the extracted text, which was checked against the real case (1 of 27 words, 4%); D2 is what is stored; D3 lists the alternatives;
  - one test-first task group, and a checks-and-report group.

## 2026-10-19 — `keep-feed-text-when-extraction-misses` implementation (Factory Droid, GPT-6 Sol; session `b4abec56`)

- Prompt (faithful excerpt): "Implement OpenSpec change keep-feed-text-when-extraction-misses using the openspec-apply-change skill. Work through openspec/changes/keep-feed-text-when-extraction-misses/tasks.md in order, completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail, then implement until they pass. Check off each task only after its verification passes. Do not edit proposal.md, design.md, or the spec deltas. Commit after each task group. Do not push, tag, or open a PR."
- Outcome: A short website-feed description survives when an article extraction misses its words; a covered excerpt still uses the extracted article alone. Four focused checks failed before the fix and passed afterward. Final checks passed: **421 backend tests**, **95% `collection.py` coverage**, **96% total backend coverage**, frontend build, and strict OpenSpec validation. Commands and counts are recorded in `test-report-keep-feed-text-when-extraction-misses.md`.
- Problems / adjustment: Frontend build initially failed because `tsc` was absent in this fresh worktree; `npm ci` installed the locked packages and the build then passed. The #47 post was not checked in a live local instance; no live feed or model provider was used in tests. No push, tag, or PR was made.

## 2026-10-19 — `keep-feed-text-when-extraction-misses` fix round 1 (Factory Droid, GPT-6 Sol; session `b4abec56`)

- Prompt (faithful excerpt): "Fix round 1 for OpenSpec change keep-feed-text-when-extraction-misses, in this worktree on branch keep-feed-text-when-extraction-misses. Review found no wrong behavior, but some decisions in design D1 are not pinned by tests. The plan was amended in commit f1cab32: task group 3 in tasks.md. Use the openspec-apply-change skill and work through tasks 3.1-3.2 in order. Change only backend/tests/test_collection.py and the docs; do not change collection.py. For each new test, the red step is the named temporary mutation: see the test pass, apply the mutation and see it fail, then revert it. Check off each task only after its verification passes. ... Commit after 3.1 and after 3.2. Do not push."
- Outcome: Five new tests pin CJK runs, distinct words, case on the extracted side, trimmed extracted text, and a pending podcast text-post re-check. Each passed, failed under its named temporary mutation, and passed after restoration. The full backend suite passed **426 tests** with `collection.py` at **99% statement coverage**; frontend build and strict OpenSpec validation passed. See `test-report-keep-feed-text-when-extraction-misses.md` for the mutation table and command results.
- Problems / adjustment: No behavior defect was found. The pending podcast text-post path was reached with the existing podcast feed fixture and a pending prior item. Every production-code mutation was reverted; no live feed or model was used, and the #47 local manual run remains unperformed. No push, tag, or PR was made.

## 2026-10-19 — `keep-feed-text-when-extraction-misses` (#47): review and one fix round (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `b4abec56`)

- **Authorization.** The user approved this plan as part of an overnight queue: "I'm going to sleep; prepare a few tasks that don't need my review and complete them one after another" (translated). Two AskUserQuestion answers set the terms: "merge automatically once the review passes", and the task list, starting with #47. Claude ran the fixed review step itself and merged without the user's per-PR approval, as authorized for that night.
- **Process, after each Droid run:**
  - `/code-review` of the run's diff.
  - The spec subagent, with mutation tests in its own worktree.
  - Claude reran the checks.
- **Live check, after run 1.** The branch's `article_text` was run on real feeds:
  - The #47 post, `simonwillison.net/2026/Oct/18/llm-tools-datasette/`, is now stored as its 254-character release note, a blank line, then the sidebar.
  - 11 other short entries from Python Insider and Simon Willison were judged covered and kept only the extracted text, as before.
- **Run 1.** No wrong behavior.
  - The spec subagent reproduced the red result: 4 failed, 74 passed.
  - It found that three D1 decisions were not pinned: CJK runs (an ASCII-only word pattern survived, which would bring #47 back for Chinese feeds), distinct counting, and the strip. The podcast text-post caller was also untested.
  - Code review found three low items, all design choices, which were left as they are: substring matching can overcount short words; sidebar noise reaches the model unlabeled; no test runs the real extractor on a missed page.
- **Fix round 1.** Claude decided on a test-only round (`f1cab32`, task group 3), with five tests, each red step a named mutation. Droid's two commits left `collection.py` unchanged.
  - 426 backend tests passed, and `collection.py` coverage is 99%.
  - The spec subagent's 21 mutations were all killed.
- **Log corrections by Claude.** Added session `b4abec56` to Droid's two entries, from the `droid exec` output.

## 2026-10-19 — `polish-titles-ci-and-offline-icon` (#15, #21, #43 part 1): lean plan (Claude Code, Opus 5.5)

- Prompt: part of the overnight queue the user authorized (see the #47 review entry). The queue's third task was "three small fixes: #15 double ellipsis, #21 no release build for docs-only pushes, #43 part 1 icon on the offline page; not the 16 px redesign".
- **Investigation.**
  - `_entry_title` appends "…" after a cut, without trimming dots (`sources/feeds.py:106-117`).
  - The `Dockerfile` copies only `frontend/` and `backend/`.
  - GitHub's workflow syntax reference says path filters are not evaluated for tag pushes, so a `paths-ignore` on `push` keeps `v*.*.*` releases building (checked on 2026-10-19).
  - The service worker precaches only `/offline.html`, so its icon must be inline.
- **Plan** (the `openspec-propose` skill):
  - deltas for `content-collection`, "Readable titles for untitled entries" (one ellipsis), and `local-deployment`, "Offline page when the server is not running" (an inline tab icon);
  - no design document;
  - four task groups: titles, `release.yml`, the offline icon, and checks.

## 2026-10-19 — `polish-titles-ci-and-offline-icon` implementation (Factory Droid, GPT-6 Sol; session `ce72fabf`)

- Prompt (faithful excerpt): "Implement OpenSpec change polish-titles-ci-and-offline-icon using the openspec-apply-change skill. Work through openspec/changes/polish-titles-ci-and-offline-icon/tasks.md in order, completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail, then implement until they pass. Check off each task only after its verification passes. Do not edit proposal.md or the spec deltas. Commit after each task group. Do not push, tag, or open a PR. If a task is blocked or the plan looks wrong, stop and report instead of improvising."
- Outcome: Removed existing dots and ellipsis characters before appending the one truncation ellipsis; kept short text and existing hockey titles unchanged. Added release `paths-ignore` without changing tags or other workflows. Embedded the exact SVG artwork in the offline page as a data URI. Three implementation group commits; final checks passed: **414 backend tests at 96% statement coverage**, **200 frontend tests**, frontend build, actionlint, and strict OpenSpec validation. See `test-report-polish-titles-ci-and-offline-icon.md`.
- Problems / adjustment: The title red run had two expected failures and two passing guards; the offline icon red run had one expected failure and four passing guards. The release trigger check failed first on missing filters, then passed with all four patterns and unchanged branch/tag selectors. Installed locked frontend dependencies with `npm ci`. The first icon build found `Buffer` unavailable to TypeScript in tests; used `TextDecoder`/`atob` instead and reran the checks successfully. No live GitHub push or browser-offline rendering check was attempted; nothing was published.

## 2026-10-19 — `polish-titles-ci-and-offline-icon` fix round 1 (Factory Droid, GPT-6 Sol; session `ce72fabf`)

- Prompt (faithful excerpts from the two user requests): "Fix round 1 for OpenSpec change polish-titles-ci-and-offline-icon ... work through tasks 5.1-5.4 in order. Use tdd: behavior changes get a failing test first; checks of already-correct behavior use the named temporary mutation as their red step ... Commit after 5.2, after 5.3, and after 5.4. Do not push. If a task is blocked or the plan looks wrong, stop and report instead of improvising." Follow-up: "the 100-dots case is now an already-passing guard, checked after 5.2 with the named mutation 'skip the strip after the fallback 80-character cut'. Your uncommitted tests ... are still in the worktree. Continue tasks 5.1-5.4 ... Record the plan amendment and your stop in the fix-round log entry."
- Outcome: Cut titles now strip CJK full stops, fullwidth dots, and midline ellipses alongside ASCII dots. A punctuation-only word-boundary cut falls back to an 80-character cut. A frontend test guards against extra icon-file references in offline HTML. New tests and the temporary mutations confirmed the edge cases and pins. Final checks: **421 backend tests**, **96% statement coverage**, **200 frontend tests**, frontend build, `actionlint`, and strict OpenSpec validation. See `test-report-polish-titles-ci-and-offline-icon.md`.
- Problems / adjustment: The initial plan called the already-passing 100-dots case a red-first failure. Droid stopped with the new tests uncommitted rather than inventing a mutation. The user amended task 5.1 in `6b317a8` to make it a guard with a named mutation; after resuming, that mutation failed as expected and was reverted. Locked frontend dependencies needed `npm ci` because Vitest was missing. A temporary `<img src="/icon.svg">` was also reverted after the offline test detected it. No real feed or model was called; no push, tag, or PR.

## 2026-10-19 — `polish-titles-ci-and-offline-icon` fix round 2 (Factory Droid, GPT-6 Sol; session `ce72fabf`)

- Prompt (faithful excerpt): "Fix round 2 (tests only) for OpenSpec change polish-titles-ci-and-offline-icon, in this worktree. The re-review found four surviving mutations in _entry_title. Commit 2fdb4d2 adds task group 6 to tasks.md. Work through tasks 6.1-6.2 in order: change only backend/tests/test_discovery.py and the docs, do not change feeds.py; for each new test the red step is the named temporary mutation (see it pass, apply the mutation and see it fail, then revert it). Check off each task only after its verification passes. Commit after 6.1 and after 6.2. Do not push."
- Outcome: Added four title tests for the word boundary, an 81-character cut, and fallback stripping of CJK full stops and spaces. Each passed before its named temporary mutation, failed under it, and passed again after all mutations were reverted. **425 backend tests** passed at **96%** statement coverage; strict OpenSpec validation passed. No runtime or frontend file was changed. See `test-report-polish-titles-ci-and-offline-icon.md`.
- Problems / adjustment: One mutation (trimming the full 81-character text before cutting) caused `IndexError` rather than an incorrect title, confirming that the new test detects that mutation. The previous resume prompt called the amendment commit "1c…", but the actual amendment commit was **`6b317a8`**; the fix-round-1 report and log used the correct id. No push, tag, or PR.

## 2026-10-19 — `polish-titles-ci-and-offline-icon` (#15, #21, #43 part 1): review and two fix rounds (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `ce72fabf`)

- **Authorization:** part of the overnight queue the user authorized (see the #47 review entry): merge once the review passes.
- **Process, after each Droid run:**
  - `/code-review`.
  - The spec subagent, with mutation tests in its own worktree.
  - Claude reran the checks: `actionlint`, backend, and frontend.
  - After fix round 2, Claude applied the four named mutations itself, in memory, and all four were killed.
- **Run 1.** All three parts matched the plan. The review found:
  - CJK full stops ("。。。") still gave a double ellipsis;
  - a derived title could collapse to a bare "…" when the cut text was only dots;
  - the identity keys of id-less entries change with their derived titles;
  - the "space before the dots" case and the "no other icon request" check on the offline page were untested.
- **Fix round 1.** Claude amended the delta and added task group 5 (`f1ae089`): the CJK dots, and a fallback cut at 80 characters when nothing is left.
  - Droid stopped at 5.1 and reported that the 100-dots case already passed, so it could not be red first. That was Claude's plan error, amended in `6b317a8`.
  - Claude's resume prompt named that commit wrongly, as "1c…", and Droid's fix-round-2 entry corrects it.
- **Fix round 2** (tests only, `2fdb4d2`) pinned four survivors: the normal word-boundary cut, which was never tested before; a text of exactly 81 characters ending in dots; and the fallback's strip of CJK full stops and of spaces.
- **Known limits,** in the test report:
  - id-less entries may be collected once more after the upgrade;
  - `release.yml` has no committed test;
  - a text whose first 80 characters are only dots and spaces still gives a bare "…";
  - the 16 px icon legibility, #43 part 2, stays open.
- **Merging.** `origin/main` (with #47) was merged into the branch. Conflicts in the AI usage log and the requirements log were resolved by putting the main entries first. After the merge, 440 backend and 200 frontend tests passed.
- **Log corrections by Claude:** session `ce72fabf` was added to Droid's three entries.

## 2026-10-19 — `cover-error-bound-and-run-bar-test-gaps` (#44): lean plan (Claude Code, Opus 5.5)

- Prompt: part of the overnight queue the user authorized (see the #47 review entry). The queue's second task was "fill test gaps: #44's remaining four mutations, plus the title and order gaps left by the #38 review".
- **Plan** (the `openspec-propose` skill, `skip_specs: true`, no design document):
  - **Group 1:** backend and frontend tests for #44 items 1–4: mixed declared-feed failures, a 307 without `Location`, status 600, and the `feed_unavailable` message text.
  - **Group 2:** a per-status result-title assertion in the 12-row ended-run table of `Home.test.tsx`.
  - Each red step is a named temporary mutation, because the code is already correct.
- **Left out on purpose:** the row order of the attention list, because the spec does not require an order; and #44 item 5, the plan wording.

## 2026-10-19 — `cover-error-bound-and-run-bar-test-gaps` implementation (Factory Droid, GPT-6 Sol; session `8cae9cf3`)

- Prompt (faithful excerpt): "Implement OpenSpec change cover-error-bound-and-run-bar-test-gaps using the openspec-apply-change skill. Work through openspec/changes/cover-error-bound-and-run-bar-test-gaps/tasks.md in order, using the tdd skill. The runtime code is already correct, so the red step for each new check is the named temporary mutation in tasks.md: see the check pass, apply the mutation and see it fail, then revert it. Change only test files and docs. Check off each task only after its verification passes. Do not edit proposal.md. Commit after each task group. Do not push, tag, or open a PR."
- Outcome: Added backend discovery and preview checks, a frontend preview-status row, and result-title assertions in the 12-row ended-run table. Each named runtime mutation produced a failing check, and each was reverted. Committed the two test groups separately and recorded the results in `test-report-cover-error-bound-and-run-bar-test-gaps.md`.
- Problems / adjustment: The first focused green run had three test-fixture failures because a 100-byte feed limit was smaller than the declaring HTML page and an unused `respx` fallback route was required to be called. Increased the limit to 512 bytes with a 1,024-byte candidate response and permitted the fallback route to be unused. In the API mutation check, removed an extra call-count assertion so the red result specifically checked the requested missing `http_status` key. No runtime behavior was changed.
- Outcome (final checks): frontend TypeScript/Vite build passed; backend **416 passed**, **96%** statement coverage; frontend **200 passed** in 13 files; strict OpenSpec validation passed. No real-network, live-feed, or model-generation test was run.

## 2026-10-19 — `cover-error-bound-and-run-bar-test-gaps` (#44): review (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `8cae9cf3`)

- **Authorization:** part of the overnight queue the user authorized (see the #47 review entry): merge once the review passes.
- **Process.**
  - `/code-review` of the run's diff.
  - The spec subagent: every named mutation, plus two extra ones, in its own worktree.
  - Claude reran the checks.
  - Then Claude merged `origin/main` (with #47) into the branch, and the checks passed again: 431 backend and 200 frontend tests.
- **Findings.**
  - All checks exist as tasks.md asks, and no runtime code changed. No mutation survives at the final commit.
  - **A wrong premise, in Claude's plan.** Issue #44 item 1 and the proposal said every existing test declares only one failing feed. In fact, two existing precedence rows already declare two failing feeds, and they killed the declared-guard mutation before this change. The spec subagent showed 2 failures at the base commit. So the two new tests add a scenario, but they did not close a real gap. The B21 survivor in the #39 review came from a narrower variant of that mutation.
  - Two documentation fixes by Claude: the mutation table's first row now gives the full-suite count, and Droid's log entry now uses the log's usual labels and has session `8cae9cf3`.
- **CI and merge.** The PR's frontend CI job failed once, in `Sources.test.tsx`, "removes a deleted row before refresh and reports a refresh failure". This change did not touch that test, and it passed 10 of 10 local runs. It is recorded in #52.
  - The overnight rule stopped the merge, and Claude disabled auto-merge.
  - In the morning the user replied "Rerun #51's CI, and merge it once it passes" (translated).
  - By then the branch conflicted with `main`, because #53 had merged. Claude merged `origin/main` again, putting the #53 log entries first, and pushed. That push started a new CI run.

## 2026-10-19 — `add-linked-pages-and-author-replies` (#48) and `add-item-images` (#49): research, proposals, and plans (Claude Code, Opus 5.5, with three research and fact-check subagents)

- **Research**, run during the overnight queue the user authorized:
  - Two subagents wrote each change's `research.md` from the code and from read-only fetches of the user's four sources. They covered links per entry, comment elements, author markers, image elements, and image hosts' headers.
  - The #48 research agent did not fetch The Verge's pages, because its robots.txt disallows Claude agents.
- **Proposals.**
  - Claude wrote two proposals each into `design.md`.
  - A fact-check subagent compared every claim with the research and the code, and fixed wrong line numbers and quotes.
  - Claude fixed the design gaps the fact-check flagged:
    - reusing the page that `article_text` drops;
    - an inconsistency inside Proposal 2;
    - the stepper and spec references;
    - where preferences live;
    - a risk that contradicted "each item appears in at most one digest".
- **Prompts** (translated from Chinese): "1. I think it can fetch, and at most more than three links; later we can give users the option to choose deep or shallow crawling. 2. I think it can pick more than one image if there are many important ones. Rerun #51's CI, and merge it once it passes."
- **Plans** (the `reppit-plan` skill):
  - **#48**, Proposal 1:
    - 8 links per item and 60 context fetches per run by default;
    - robots.txt for context fetches only; Hacker News links kept; PDFs skipped; author replies on by default;
    - a context pass in the run, an `item_contexts` table, `used` refs, "Also read", and a progress label;
    - seven task groups.
  - **#49**, Proposal 1: up to 3 images per item, and a "Show images from source sites" setting; it follows #48 (migration `0005`); five task groups.
  - Decision log entries D-020 and D-021.
  - The follow-up issue #54 for the depth setting.

## 2026-10-19 — `add-linked-pages-and-author-replies` implementation (Factory Droid, GPT-6 Sol; session `3fe020ef`)

- Prompt (faithful excerpt): "Implement OpenSpec change add-linked-pages-and-author-replies using the openspec-apply-change skill. Work through openspec/changes/add-linked-pages-and-author-replies/tasks.md in order, completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail, then implement until they pass. Check off each task only after its verification passes. Do not edit proposal.md, design.md, or the spec deltas, and do not touch openspec/changes/add-item-images (a later change). Commit after each task group. Do not push, tag, or open a PR."
- Outcome: Parsed and stored entry links/comments, migrated item and digest context, added bounded robots-aware context gathering and author replies, summarized and validated used refs, snapshotted "Also read" links, rendered progress and citations, and documented settings. Seven groups were verified with red-first checks and group commits. The final build, 485 backend tests (96% coverage), 205 frontend tests, strict OpenSpec validation, and local Docker build passed; see `test-report-add-linked-pages-and-author-replies.md`.
- Problems / adjustment: The worktree lacked frontend packages; `npm ci` installed them. A zero-budget regression caught an item marked `none` after robots.txt exhausted its fetch allowance; the implementation now leaves it eligible for a later run. A nested-comment fixture needed valid HTML, an unused robots route needed `assert_all_called=False`, and a UI test needed native `<progress>` `value`/`max` rather than ARIA attributes. No live feeds, real model, or manual token comparison was performed.

## 2026-10-19 — `add-linked-pages-and-author-replies` fix round 1 (Factory Droid, GPT-6 Sol; session `3fe020ef`)

- Prompt (faithful excerpt): "Complete the approved fix-round tasks 8.1–8.8 for linked-page context and author replies ... use diagnosing-bugs for 8.1–8.4, tdd thereafter, a commit after each task, and explicit `route.call_count == 0` assertions for routes that must not be requested ... Do not edit the planning artifacts or `add-item-images`; do not push or open a PR." The amended design, deltas and tasks from `e22776e` governed this pass.
- Outcome: Fixed link segmentation, redirect filtering, atomic per-item budget recovery, per-fetch progress, deleted-item tolerance, sibling author replies, summary-cache invalidation and context-aware prompting. Added mutation-sensitive regressions and corrected test organization and docs. Seven task commits preceded the final documentation task. Full checks: 512 backend tests at 96% statement coverage, 206 frontend tests, frontend build and strict OpenSpec validation passed. The mutation results and limitations are in `test-report-add-linked-pages-and-author-replies.md`.
- Problems / adjustment: A sibling fixture with a reply link passed before the fix, so the link was removed to reproduce the real structure. A short linked-page fixture did not extract text, so it was lengthened to expose cache reuse. An existing two-run disabled-comments test passed under the named mutation, so a fresh first-run test was added; the original intra-pass spacing test likewise passed with a new run-local spacer, so a collection-to-context clock check was added. A feed input cap was masked by an independent output cap, so the input test isolated the latter. Unrequested routes were explicitly mocked and asserted uncalled. No live feed/model or Docker run was performed.

## 2026-10-19 — `add-linked-pages-and-author-replies` fix round 2 (Factory Droid, GPT-6 Sol; session `3fe020ef`)

- Prompt (faithful excerpt): "Fix round 2 for OpenSpec change add-linked-pages-and-author-replies, in this worktree. The re-review found that round 1's rollback on budget exhaustion (task 8.2, a plan error) leaves a cut-off item without any context in a successful run ... Use the openspec-apply-change skill and work through tasks 9.1-9.5 in order. Use diagnosing-bugs for 9.1-9.3 and tdd for the rest: behavior changes get a failing test first; pins use the named temporary mutation as their red step ... assert route.call_count == 0 for anything that must not be requested ... Commit after each task. Do not push."
- Outcome: Changed budget cutoffs to retain gathered rows for the same run's summary, limited author-comment anchor lookup to its own markup, and deduplicated stored linked pages by final URL. Seven remaining branch behaviors were pinned against temporary mutations, and round-1's model label and process reports were corrected. The full checks passed: 525 backend tests at 96% statement coverage, 206 frontend tests, frontend build, and strict OpenSpec validation. Details and mutation results are in `test-report-add-linked-pages-and-author-replies.md`.
- Problems / adjustment: The previous rollback and its tests were based on a mistaken assumption that a delivered item would be gathered in the next run. Replaced those assertions with a successful two-item digest reproduction that checks the model prompt and saved Also read. The no-row cache test was green before mutation and failed when summary clearing became unconditional. All seven named survivor mutations failed their focused checks and were reverted. Tests used mocked DNS/network and fake model responses; no live feed/model or Docker run was performed.

## 2026-10-19 — `add-linked-pages-and-author-replies` (#48): review and two fix rounds (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `3fe020ef`)

- **Prompts** (translated from Chinese): "No problem, commit the plan and then start Droid". After each review, "As you recommend, one more fix round" (twice). Finally, "As you recommend; approve auto-merge, and delete the remote branch after merging".
- **Process, after each of the three Droid runs:**
  - `/code-review`.
  - The same spec subagent: 106, then 141, then 147 mutations in its own worktrees.
  - Claude reran the checks.
  - A live check on a local instance built from the branch, with a context-aware stub model (it returns the refs it was given) on the real Simon Willison and Terry Tao feeds.
- **Run 1 live check.**
  - Run: 38 of 40 context fetches; the progress label read "Linked pages read: 11 of 40".
  - `llm-tools-datasette`: it read the GitHub release, `pydantic/httpx2`, and the LLM 0.33 changelog, and skipped the tag pages.
  - Terry Tao's own reply was stored.
  - "Also read" appeared under the summaries.
  - The layout at 1440, 1000, and 420 px matched #25.
- **Run 1 findings.**
  - **Confirmed live:**
    - Terry Tao's real theme lists replies in `ul.children` after the parent comment, so the reply lost the comment it answers.
    - Prefix link rules dropped `/archives/N` articles. This was Claude's design D2.
    - A link redirecting to `/login/` was stored.
    - YouTube watch pages added only boilerplate.
  - **From the spec subagent:**
    - budget exhaustion marked items done;
    - a deleted source failed the run;
    - cached summaries ignored new context;
    - the "only a link" prompt rule conflicted with context;
    - `gather.fetch()` swallowed respx's unmocked-request error, so "not requested" claims were unenforced;
    - a new test had absorbed another test's assertions;
    - 26 mutations survived.
- **Fix round 1** (`e22776e`, task group 8).
  - The user agreed that a cached summary is redone when new context arrives.
  - Claude made a plan error: it rolled back an item cut off by the budget.
- **Fix round 2** (`35bcaf8`, task group 9).
  - The spec subagent showed that the rollback made a cut-off item lose all context in a successful run, because the run summarizes every pending item.
  - The user agreed to keep partial context instead.
  - Round 2 also scoped the reply-anchor lookup, and deduplicated links by final URL.
- **The final review.** No high or medium findings. 139 of 147 mutations are killed; the 8 survivors do not change any item's status, stored rows, or summary.
  - **Live check with a budget of 12:** the run succeeded; items 1–3 kept their pages and showed "Also read"; the items not reached were summarized without context.
  - **Final checks:** 525 backend tests, 206 frontend tests, the build, and strict validation all pass.
- **Not checked:** a real model's summary quality and token cost with context. It needs the user's model.
- **Log corrections by Claude.** Session `3fe020ef` was added to Droid's three entries. Claude also corrected a stale D4 sentence (`8401282`).

## 2026-10-19 — `add-item-images` implementation (Factory Droid, GPT-6 Sol; session `46e2d019`)

- Prompt (faithful excerpt): "Implement OpenSpec change add-item-images using the openspec-apply-change skill. Its prerequisite, add-linked-pages-and-author-replies (#48), is merged into main ... Work through ... tasks.md in order, completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail, then implement until they pass. Check off each task only after its verification passes. Do not edit proposal.md, design.md, or the spec deltas. Commit after each task group. Do not push, tag, or open a PR."
- Outcome: Parsed and stored feed image candidates without fetching images; the summary call chose and stored images; saved digests retain them after source deletion; the reading layout shows them with lazy/no-referrer loading, hides failed images, and obeys a default-on privacy setting. Four implementation groups were committed after red-first tests and verification. Final results: 540 backend tests at 96% coverage, 216 frontend tests, frontend build, strict OpenSpec validation, and local Docker build passed. See `test-report-add-item-images.md`.
- Problems / adjustment: The worktree needed `uv run` to create a backend environment and `npm ci` to install frontend dependencies. A snapshot test identified that the API had no `images` field even though the model choice was stored; added the snapshot copy and API serialization. Frontend startup tests exposed that rendering the digest before the preference resolves could request images despite the off setting; the page now waits for both requests. An error-event refinement exposed an empty image block after the last failed image, which now disappears. Final checks were rerun after the refinement. No live feed, provider, or browser layout check was performed.
- Follow-up before handoff: An offline runner/API regression found that a failed resummary after context invalidation copied stale `summary_images` into an unavailable digest item. Ranked causes: snapshot copy without checking current result (confirmed), API fallback (rejected), cached-summary reuse (rejected). The snapshot now requires a successful summary. Reran final checks: 541 backend tests at 96%, 216 frontend tests, strict validation, Docker build.

## 2026-10-19 — `add-item-images` fix round 1 (Factory Droid, GPT-6 Sol; session `46e2d019`)

- Prompt (faithful excerpts): "Fix round 1 for OpenSpec change add-item-images ... Read the amended ... design.md ... tasks.md group 6. Using the openspec-apply-change skill, work through tasks 6.1-6.9 in order: test-first with the tdd skill (diagnosing-bugs for 6.1), with a named temporary mutation as the red step wherever the task asks for one ... Commit after each task." Follow-up: "Your report on 6.4 was right: feedparser's sanitizer removes data-src and srcset. The user chose to record it as a known limit instead ... Continue fix round 1 with tasks 6.5-6.9 in order ... In the 6.9 report, include the 6.4 stop and the user's decision."
- Outcome: Reset figure margin, quoted and collapsed untrusted image descriptions, aligned model prompt examples/language, kept URL queries distinct during deduplication, and strengthened long-transcript, parser, runner, and stored-off frontend coverage. The README now gives image and provider privacy behavior together. New checks passed against real code and failed under every named temporary mutation. Final checks: 555 backend tests at 96% coverage, 219 frontend tests, frontend build, and strict validation passed. No real feeds, provider, image requests, or browser layout checks were performed.
- Problem / adjustment: The first 6.4 collector change still failed four lazy-image cases because feedparser strips both attributes. Turning off sanitization also preserved scripts, so Droid reverted the unfinished edit and stopped. The user chose to drop 6.4 and record the limit; Claude Code amended the plan accordingly (`1c92dd1`). Implementation then resumed at 6.5. No push, tag, PR, or archive was performed.

## 2026-10-19 — `add-item-images` fix round 2 (Factory Droid, GPT-6 Sol; session `46e2d019`)

- Prompt (faithful excerpt): "Fix round 2 for OpenSpec change add-item-images: tests only, after a second review. Commit c710f48 adds tasks.md group 7 (7.1-7.7). The design is unchanged and no source change is expected. ... Each item is a test with a named temporary mutation as its red step: see the test pass, apply the mutation and see it fail, then revert it. If a new test fails against the current code, stop and report it as a bug, using diagnosing-bugs. ... Commit c710f48 also corrected one sentence in your fix-round-1 log entry (who amended the plan); keep that correction."
- Outcome: Strengthened long-transcript prompt routing, split-combine image handling, no-image prompt bytes, Chinese alt/caption readability, fragment-first deduplication, and the eight-image cap fixture. Each of the six tests passed on the current code, failed under its named mutation, and passed after reversion. Full checks passed: 559 backend tests at 96% coverage, 219 frontend tests, frontend build, and strict OpenSpec validation. Details are in `test-report-add-item-images.md`.
- Problems / adjustment: The review found the round-1 6.3 test would pass with the article prompt; 7.1 now checks transcript-specific instructions and the `Transcript:` user heading. No unmutated baseline test failed, and no product code changed. No live-source/provider, browser layout, or Docker check was run in this round.

## 2026-10-19 — `add-item-images` (#49): review and two fix rounds (Claude Code, Opus 5.5, with spec-review subagents; Factory Droid session `46e2d019`)

- **Prompts** (translated from Chinese): "No problem, commit the plan and then start Droid". When the first spec subagent stopped on a rate limit: "Retry". After the run-1 review: "As you recommend, one more fix round". When Droid stopped at 6.4, the user chose "Don't do it; record it as a known limit". After the fix-round-1 review: "As you recommend, one more small fix round". Finally, "As you recommend; approve auto-merge, and delete the remote branch after merging".
- **Process, after each of the three Droid runs:**
  - `/code-review`.
  - A spec subagent with mutations in its own worktree: 68 mutations for run 1 (a fresh agent, after the first one stopped on a rate limit and could not be resumed), 57 for fix round 1 (a new agent), and 8 for fix round 2 (the same agent, resumed).
  - Claude reran the checks.
  - A live check on a local instance built from the branch, with a stub model that returns the image refs it was given, on the real Simon Willison and The Verge feeds.
- **Run 1 live check.**
  - The Verge items got one or two images each, after the summary, with lazy loading, async decoding, no referrer, and alt text.
  - At most 320 px tall, and no overflow at 1440, 900, or 420 px.
  - With the setting off, Home and a saved digest had no `img` and made no image request.
  - Lazy images never load in the hidden in-app browser pane; a control lazy image failed the same way, so this is the environment, not the change.
- **Run 1 findings.**
  - **Confirmed live:** the browser's default figure margin indented every image by 40 px, so images did not line up with the summary, and two did not fit in one row.
  - **From the code review:**
    - the duplicate check ignored the query string, so `?id=1` and `?id=2` collapsed;
    - the long-transcript example alt "Video thumbnail" invited choosing the thumbnail;
    - `data-src` and `srcset` images were missed;
    - feed alt text was quoted without escaping, so a line break could forge a candidate line.
  - **From the spec subagent:** 14 surviving mutations (parser filters and order, the long-transcript prompt, the source-name fallback, a stored "off" in Settings, and rendering before the preference arrives), and a wrong red-first count. Claude confirmed the count by running the 4.1 tests against the code before 4.1: 4 failed, not 3.
- **Fix round 1** (`9e3725e`, task group 6).
  - The user agreed to exact-URL duplicates, `data-src` and `srcset`, and alt text in the summary's language. Before the amendment, Claude compared both duplicate rules on four saved real feeds: the candidates were identical.
  - Droid stopped at 6.4 and reported that feedparser's sanitizer removes `data-src` and `srcset`. Claude confirmed it, and the user chose to record it as a known limit (`1c92dd1`).
  - **Live re-test:** figures now start at the summary's edge (x = 732 at 1440 px), two images share a row at 900 px, images fill the column at 420 px, and the dark theme is fine.
- **Fix round 2** (`c710f48`, task group 7, tests only). The spec subagent showed that the round-1 long-transcript test passed even with the article prompt. Claude reproduced that mutation before planning the round.
- **The final review.** No high or medium findings. Every named mutation is killed. Remaining survivors: CSS overrides that a text check cannot see (the margin was checked live), and scheme normalization in the duplicate check. The final code review found only two log errors, corrected below.
  - **Final checks:** 559 backend tests, 219 frontend tests, the build, and strict validation all pass.
  - **Known limits** (design D1): the `/avatar/` path rule, channel images with another query string, website entries with audio, sizes with units, and `data-src`/`srcset`. Exact-URL duplicates may also keep two sizes of the same image; none of the four sampled feeds has such a pair.
- **After the merge approval.** CI's `docker` job failed: `scripts/docker-smoke.sh` expected the old preferences dict, without `show_images`. The reviews had checked only `docker build`, never the smoke script. Claude reproduced the failure locally, added the key to both expected dicts, and reran the script: all 11 checks passed. Review checks for a change that adds a preference now need the Docker smoke script too.
- **Not checked:** a real model's image choices and their token cost. It needs the user's model.
- **Log corrections by Claude.** Session `46e2d019` was added to Droid's three entries. In the fix-round-1 entry, Claude corrected who amended the plan (`c710f48`). In the fix-round-2 entry, it named the model, and replaced a paraphrase quoted as the prompt with the prompt's actual text.

## 2026-10-20 — `fix-flaky-frontend-tests` (#52): lean plan (Claude Code, Opus 5.5)

- **Prompts** (translated from Chinese). The user chose "Fix #52 first, then prepare the Alpha (recommended)", and approved the plan with "No problem, commit the plan and then start Droid".
- **Diagnosis before the plan.**
  - Ten assertions read `document.title` or `document.activeElement` synchronously, right after an async wait. Both are set in `useEffect`. A wait on the DOM can return before React runs the passive effect. This matches the CI failure on PR #51 (`Sources.test.tsx:268`, where focus was still on `<body>`), and the local `DigestView.test.tsx:185` failure.
  - 40 stressed runs of those test files (8 in parallel, 5 rounds) all passed, so the timing flakes could not be reproduced on demand.
  - The icon test runs `python3 scripts/make-icons.py`, which takes 0.42 s alone, under the default 5 s timeout. With 6 parallel full-suite runs, it timed out in 18 of 18 runs.
- **Plan** (the `openspec-propose` skill, `skip_specs: true`, no design document):
  - Wrap the ten assertions in `await waitFor(...)`. Ten others are already safe and are left alone, each with its reason in the proposal.
  - Give the icon test a 30 s timeout.
  - Each red step is a named temporary mutation that delays the effect by 50 ms, which makes the race certain. The icon fix is checked with the same 6-parallel load, and a final stress check runs 18 full suites.
- **Left out on purpose:** moving the effects to `useLayoutEffect`. That would change runtime code for a test-timing problem.

## 2026-10-20 — `fix-flaky-frontend-tests` (#52): implementation (Factory Droid, GPT-6 Sol; session `c7e365e1`)

- **Prompt (faithful excerpt):** "Implement OpenSpec change fix-flaky-frontend-tests (issue #52) using the openspec-apply-change skill. It is tests only: read openspec/changes/fix-flaky-frontend-tests/proposal.md and tasks.md (no spec deltas, no design). Work through tasks.md in order with the tdd skill. The flakes cannot be reproduced on demand, so each red step is the named temporary mutation in the task: apply it and see the current assertion fail, change the test and see it pass with the mutation applied, then revert the mutation and see it pass again. Check off each task only after its verification passes. Do not change runtime code, and do not edit proposal.md. Commit after each task. Do not push, tag, or open a PR. If a task is blocked or the plan looks wrong, stop and report instead of improvising."
- **Outcome:** Updated eight title assertions and two deletion-focus assertions to wait for the effect-driven state; gave the icon subprocess test a 30 s timeout. Under the 50 ms title mutation, eight targeted test cases failed in the full two-file run, another failed in isolation, and the unchanged-title-on-error case remained green even in isolation; under the focus mutation both targeted cases failed. Changed tests passed under each mutation and after reversion. Before the icon timeout, all 6 parallel full runs failed at 5000 ms; after it, all 6 passed. Three more rounds of six all passed. Final results: 219 frontend tests, 559 backend tests, build, and strict validation passed. See `test-report-fix-flaky-frontend-tests.md`.
- **Problems / adjustment:** Installed locked frontend and backend dependencies in the new worktree. In the full mutated title run, `Home.test.tsx:130` passed because an earlier test left the same title; it failed when isolated. `Home.test.tsx:406` also passed with the original assertion in isolation under the mutation: its fake-timer advance and error wait let the unchanged title settle. The artificial delay made the otherwise safe `DigestView.test.tsx:139` fail from a prior test's pending title update, so it was left unchanged and verified after the mutation was reverted. No runtime mutations were committed, and no external actions were taken.

## 2026-10-20 — `fix-flaky-frontend-tests` (#52): fix round 1 (Factory Droid, GPT-6 Sol; session `c7e365e1`)

- **Prompt (faithful excerpt):** "Fix round 1 for OpenSpec change fix-flaky-frontend-tests, after review. Commit 093f975 adds tasks.md group 4 (4.1-4.4) and corrects one reason in proposal.md. Using the openspec-apply-change skill, work through 4.1-4.4 in order with the tdd skill: see each named red step fail before the change, then pass after it. Tests only: do not change runtime code. Check off each task only after its verification passes, and commit after each task. Do not edit proposal.md. Do not push, tag, or open a PR. If a task is blocked or the plan looks wrong (for example, if the setInterval spy does not work with the fake timers), stop and report instead of improvising."
- **Outcome:** Added a two-test title-isolation check and reset the document title before each test; waited for the 1000 ms poll interval in 14 Home test definitions; restored the synchronous assertion for a title that does not change. Corrected the test report's `ui.test.tsx` reason and added the two safe `App.test.tsx` assertions. Final frontend suite: 221 tests in 14 files; 18/18 parallel full runs, frontend build, and strict validation passed. See `test-report-fix-flaky-frontend-tests.md`.
- **Problems / adjustment:** The second isolation test failed first with the prior test's title. The poll spy initially saw only Testing Library's 50 ms interval; waiting for Home's 1000 ms interval made the temporary assertion pass. A first helper draft restored the spy before the temporary assertion checked its call history, making that extra assertion fail despite the wait passing; moved restoration after the assertion for the red/green probe, then removed the probe and kept restoration inside the helper. No runtime code changed; backend checks and coverage were not repeated in this tests-only round.

## 2026-10-20 — `fix-flaky-frontend-tests` (#52): fix round 2 (Factory Droid, GPT-6 Sol; session `c7e365e1`)

- **Prompt (faithful excerpt):** "Fix round 2 for OpenSpec change fix-flaky-frontend-tests, after a second review. Commit dd68b83 adds tasks.md group 5 (5.1-5.2) and marks one sentence of 4.2 as wrong (a plan error by Claude, not yours). Using the openspec-apply-change skill, work through 5.1-5.2 in order with the tdd skill, following the red step exactly as written, including recording whether the temporary assertion fails or passes on the current code. Tests only: do not change runtime code. Check off each task only after its verification passes, and commit after each task. Do not edit proposal.md. Do not push, tag, or open a PR. If a task is blocked or the plan looks wrong, stop and report instead of improvising."
- **Outcome:** Added a fresh poll-interval watcher around the second Generate click in four Home test definitions (five cases). The temporary assertion **passed before the change** in its isolated run, as the plan allowed, and passed after the new wait. The Home suite passed all 80 tests. Three stress rounds passed 6/6 each; final frontend suite passed 221 tests in 14 files, build and strict validation passed. See `test-report-fix-flaky-frontend-tests.md`.
- **Problems / adjustment:** The 4.2 plan incorrectly assumed later advances always had an interval, overlooking a new run started after the old one ended. The second watcher fixes that case without modifying runtime code. The temporary probe was removed after recording both outcomes. Backend checks and coverage were not repeated in this tests-only round.

## 2026-10-20 — `fix-flaky-frontend-tests` (#52): review and two fix rounds (Claude Code, Opus 5.5, with one spec-review subagent; Factory Droid session `c7e365e1`)

- **Prompts** (translated from Chinese): "No problem, commit the plan and then start Droid". After each of the first two reviews, "As you recommend, one more small fix round" (twice). Finally, "As you recommend; approve auto-merge, and delete the remote branch after merging".
- **Process, after each of the three Droid runs:**
  - `/code-review`.
  - The same spec subagent, resumed each time, with mutations in its own worktree.
  - Claude ran 3 rounds of 6 parallel full frontend suites on the branch: 18 of 18 passed after each run (219, then 221 tests).
- **Run 1 review.** All ten assertions were wrapped correctly. Both reviews found that `document.title` carried over between tests, so a title check could pass on a title left by an earlier test.
  - The spec subagent built a harness that holds React's passive effects back by 50 ms outside `act`. With it, 9–11 Home poll tests failed: they advanced the fake clock before the poll interval, registered in an effect, existed.
  - Claude confirmed this without the harness: right after the `findBy`, `vi.getTimerCount()` was 0 in 3 of 3 runs.
  - The spec subagent also showed that the plan's reason for `ui.test.tsx:60` was wrong: focus is set in a click handler. Claude corrected the proposal (`093f975`).
- **Fix round 1** (`093f975`, task group 4). The title is reset before each test. The poll tests wait for the 1000 ms interval: they spy on `window.setInterval`, because `waitFor` registers its own timers. The unneeded wait at `Home.test.tsx:406` was undone.
- **Fix round 2** (`dd68b83`, task group 5). Claude's plan sentence "later advances do not need it" was wrong: a second run started by a Generate click registers its interval only after the start request resolves, outside `act`. The harness still failed 4 of 80 Home cases in every run. Round 2 added a second wait in the four definitions.
- **The final review.** No findings. Under the harness, Home passed 80 of 80 in 4 runs, and the full suite 221 of 221. A mutation in which run 2 registers no interval fails all five targeted cases at the helper.
- **Not changed:** runtime code. The only remaining note is theoretical: `Sources.test.tsx:266–267` check the DOM right after waiting on a fetch count, and a 30 ms delay still passed.
- **Log correction by Claude:** session `c7e365e1` was added to Droid's three entries.

## 2026-10-20 — `add-browser-extension` (#58): research and two proposals, overnight (Claude Code, Opus 5.5, with five subagents)

- **Prompt** (translated from Chinese): "I'm going to sleep. I think tonight you can start on the extension part. What do you think?" Claude proposed research and two proposals only, docs only, with no code, no merges, and no release, and the user did not object.
- **Process:**
  - Four parallel research subagents: the API and the server's protections; the data model and the item pipeline; the specs and docs; and external facts on Chrome MV3, Firefox, Safari, and X.
  - A fifth subagent fact-checked both documents. It found about 15 errors, all corrected. Five were design claims that would have failed with today's code, for example: captured items would never be summarized (`select_pending` summarizes null-status items only on feed sources); a built-in captures source would fail its check on every run; and X's `t.co` links are disallowed by robots.txt.
  - Claude probed a throwaway instance. A cross-site form POST to `POST /api/digest-runs` reached `start_run`, while JSON, PUT, and DELETE routes were blocked.
- **Outcome:** `research.md` and `design.md` (Proposal 1, click to capture; Proposal 2, a logged-in collector), with the X API as context for #41. The user chose Proposal 1, and asked to fix the cross-site hole first (#59).

## 2026-10-20 — `refuse-cross-site-writes` (#59): lean plan (Claude Code, Opus 5.5)

- **Prompts** (translated from Chinese): "As you recommend, choose Proposal 1, fix the security issue first." Then, approving the plan: "No problem, commit the plan and then start Droid".
- **Plan** (the `openspec-propose` skill):
  - A middleware after the host check refuses writes whose `Origin` does not match `Host`, or whose `Sec-Fetch-Site` is `cross-site` or `same-site`.
  - The FastAPI floor rises to 0.132.
  - An ADDED `model-settings` requirement, with five scenarios. D-022 records the alternatives.
  - Tasks: a 16-case test matrix, with a configured model for the run case, named mutations for the accepted cases, and the Docker smoke script. The script is included because #49's review missed it.

## 2026-10-20 — `refuse-cross-site-writes` (#59): implementation (Factory Droid, GPT-6 Sol; session `7290d852`)

- **Prompt (faithful excerpt):** "Implement OpenSpec change refuse-cross-site-writes (issue #59) using the openspec-apply-change skill. Work through openspec/changes/refuse-cross-site-writes/tasks.md in order, completing each task test-first with the tdd skill: write the task's checks as failing tests and watch them fail, then implement until they pass; for checks that already pass, use the named temporary mutation as the red step and revert it. Check off each task only after its verification passes. Do not edit proposal.md, design.md, or the spec delta. Commit after each task group. Do not push, tag, or open a PR. If a task is blocked or the plan looks wrong, stop and report instead of improvising."
- **Outcome:** Added a Host-ordered HTTP write guard for foreign Origin and Fetch Metadata, raised the FastAPI floor, and documented the browser/proxy rule. Before the guard, 10 new refusal assertions failed and 10 acceptance/order cases passed; all 20 passed with the guard. Each of the four named temporary mutations failed its target tests, then passed again after reversion. A stale-lock red check failed before `uv lock` updated the metadata. Full results: 579 backend tests at 96% coverage, 221 frontend tests, build, strict validation, and local image build/smoke passed. See `test-report-refuse-cross-site-writes.md`.
- **Problems / adjustment:** The new worktree had no frontend packages, so the first build could not find `tsc`; `npm ci` installed locked dependencies, then build/tests passed. The first preview test's red phase hit the autouse DNS block instead of its mocked feed; injected a public DNS answer for every host (the network stays blocked, because `socket.connect` is still patched; corrected at review). With the guard, `respx` initially required the intentionally uncalled route to have been called; set `assert_all_called=False` and asserted `route.call_count == 0` explicitly. No live feed or provider call, browser-origin live check, push, tag, or PR.

## 2026-10-21 — `refuse-cross-site-writes` (#59): review, a meta-review of fix rounds, and new stop rules (Claude Code, Opus 5.5, with two sub-agents; Factory Droid session `7290d852`)

- **Prompts** (translated from Chinese):
  - The user asked for one more review first: "because I worry that with these round-after-round fixes we don't know if we're really fixing problems, or one patch is patching another patch, and the next patch patches that one, stacking up layer on layer".
  - After the meta-review, the user chose these options:
    - "I add the small changes, then merge (recommended)";
    - "Write them into the process (recommended)";
    - "Open a low-priority issue (recommended)".
  - Finally: "As you recommend, approve auto-merge, and rebuild the container after merging".
- **Review of Droid run 1:**
  - `/code-review` found one low item: `request.headers["host"]` relies on the middleware order.
  - The spec sub-agent ran 25 mutations. It found no high item. It found:
    - the host-order test could not fail;
    - own-origin POST and DELETE were untested;
    - the `except` branch and the default-port rule were untested;
    - three doc sentences.
  - **Claude's live check:**
    - Pages on another site and on another local port sent a form POST and a `no-cors` fetch. All four got 403, and no run started.
    - The real UI's save, preview, confirm, Generate, and delete all worked.
- **Meta-review.** A fresh sub-agent classified about 75 fix-round items across #48, #49, and #52:
  - 18 real defects;
  - 6 corrections of Claude's plan errors, plus 1 dropped task;
  - about 45 test-only pins;
  - 2 churn.

  Its verdict: "partly justified". Real patch on patch was rare, but test code piled up under mutation pressure. It found vestigial flags left in `context/gather.py` by #48's rollback and revert, and Claude confirmed them in the code.

  For #59: no second Droid round. Add the order test, the two Origin cases, and one method-parametrised test. Skip the `.get("host")` hardening and the 422 test, as patch on patch.
- **Outcome:**
  - Claude added those tests in its review commit. Each was proved by a named mutation, and all four were killed.
  - It corrected README ("including its port"), one design sentence, and one log sentence.
  - It wrote the stop rules into `AGENTS.md` as D-023.
  - It opened #60 for the cleanup.
  - Backend: 585 tests pass.

## 2026-10-21 — `add-browser-extension` (#58): plan, with a fresh-eyes check (Claude Code, Opus 5.5, with one sub-agent)

- **Prompts** (translated from Chinese):
  - "Let's start on the browser extension first."
  - The user answered four plan questions:
    - "Chrome and Edge (recommended)";
    - "Popup (recommended)";
    - "Copy a connection token (recommended)";
    - "Support it, reading only the author's own replies (recommended)".
  - Then: "Approve the plan, commit, and start Droid".
- **Plan** (the `reppit-plan` skill):
  - `proposal.md`;
  - a new `browser-extension` capability, and deltas to six existing capabilities;
  - the final `design.md`, D1–D11, with Proposal 2 under Alternatives;
  - `tasks.md`: 8 groups, 16 tasks, test-first, with named seams.
- **The fresh-eyes check (D-023).** A sub-agent that had seen only the code and the plan found 12 real problems. Claude verified the most expensive ones in the code, or by running them, before correcting the plan:
  - `chrome.scripting.executeScript` serializes its function, so helpers outside it are lost in the tab, while jsdom tests that call the function directly still pass;
  - jsdom has no `innerText`, an empty `currentSrc`, and a `textContent` that runs paragraphs together (Claude ran a probe);
  - the Settings page is one `<form>`, and `Button` sets no `type`, so a new section inside it would submit the model form;
  - the token step must run before the middleware's check for write methods, or the extension's `GET` requests fail;
  - the context pass stops when the fetch budget runs out, so captured replies would be lost;
  - finding the waiting item by its key broke on a third save;
  - Vite mirrors HTML source paths.
- **Outcome:**
  - All 12 were folded into the design (D1, D3, D4, D6–D9), the tasks, and two spec lines.
  - The plan validates with `--strict`.
  - D-024 and a requirements row were added.

## 2026-10-21 — `add-browser-extension` (#58): implementation (Factory Droid, model not exposed in this session; session `c93671cc`)

- **Prompt (faithful excerpt):** "Implement OpenSpec change `add-browser-extension` (issue #58) in `tasks.md` order, using the `openspec-apply-change` and `tdd` skills. Write failing checks before implementation; perform, observe, and revert named temporary mutations. Check off tasks only after verification, and commit after each task group. Do not edit the change's proposal, design, or spec deltas; do not push, tag, or open a PR. Stop and report rather than improvising if blocked or if the plan is wrong."
- **Outcome:** Completed all eight task groups: scoped connection tokens, saved-page API and digest integration, app UI, separate MV3 popup/options package with Follow and Add flows, generic/X extractors, CI and guide. Group commits were made in order. Final checks: 623 backend tests at 96% coverage, 229 frontend tests, 43 extension tests, both builds, strict OpenSpec validation and local Docker build/smoke passed. Details and remaining live checks are in `test-report-add-browser-extension.md`.
- **Problems / adjustment:** The first backend test run used Python 3.11 and could not collect an unchanged Python 3.12 f-string test; selected Python 3.12 for the worktree. npm's peer resolver crashed generating the extension lockfile, so generated it once with `--legacy-peer-deps` and confirmed plain `npm ci` works. The generic extractor's module-scope-helper mutation failed in serialized tests and was reverted. A new quoted-status fixture found that the X extractor was checking only the first status link, so matching any link fixed it. No live browser, real X post or remote publish was attempted.

## 2026-10-21 — `add-browser-extension` (#58): fix round 1 (Factory Droid, model not exposed in this session; session `c93671cc`)

- **Prompt (faithful excerpt):** "Implement OpenSpec `add-browser-extension` (#58) fix round 1 using the amended plan (`85e0625`, corrected `135d323`). Read D12, the new page-without-an-article spec scenario, and `tasks.md` group 9. Complete 9.1–9.8 in order, using `diagnosing-bugs` for 9.1, 9.3 and 9.4, and `tdd` for the others. Every check must go red first, through a failing test or a named temporary mutation that is reverted. Install `@mozilla/readability` using `npm install --save-exact`. Verify and commit each task; do not edit proposal, design or spec deltas; do not push, tag or open a PR."
- **Outcome:** Fixed a budget-related lost-reply path, case-sensitive waiting-page lookup, proxy Bearer handling and capture field caps. Added Mozilla Readability reader view with generic fallback, X profile-link identity, clear popup errors and token-based light/dark styling; made Home, context and migration tests mutation-sensitive and corrected the Settings lede. Eight task commits and a fix-round test report. Final checks: 634 backend tests with 96% coverage, 233 frontend tests, 84 extension tests, both builds, local Docker build/smoke and strict OpenSpec validation passed. A fresh-profile local browser check observed the first-run lede and zero axe violations; the real unpacked extension and a logged-in X page remain for manual review.
- **Problems / adjustment:** The first 9.4 build failed because the isolated jsdom tab test lacked `@types/jsdom`; installed the dev-only test types and confirmed `npm ci`. A first attempt at the kind-label expression failed TypeScript parsing, so simplified it before re-running the suite. Readability 0.6.0 was probed against an invented page before implementation: its result kept the article and omitted the sidebar/sponsor. Named mutations exposed tests that had previously passed without checking their claimed behavior; all were reverted. No remote publish or authenticated X test was attempted.

## 2026-10-21 — `add-browser-extension` (#58): fix round 2 (Factory Droid, model not exposed in this session; session `c93671cc`)

- **Prompt (faithful excerpt from the continuation request):** "Implement fix round 2 of OpenSpec `add-browser-extension` (#58), following amendment `192da37` (design D13 and tasks 10.1–10.3). This is the last Droid round for this change: change only what group 10 names. Complete tasks 10.1, 10.2, 10.3 in order, using `diagnosing-bugs` for 10.1 and `tdd` for 10.2. Observe every specified red test before fixing; for 10.1 also observe the named mutation fail and revert it. Check off each task only after verification and commit after each task. ... Do not run Docker; Claude Code will do that in review. Do not push, tag, or open a PR. Stop and report if blocked or if the plan proves wrong—particularly if the prescribed fixture does not make current code return the banner text."
- **Outcome:** Reproduced the sponsor-banner selection on the invented 121-character short post; fixed it with a fresh Readability clone at the 100-character threshold. Preserved filtered image metadata in saved captures so the digest prompt describes an image as “in the post.” Two task commits preceded the final documentation commit. Backend 634 tests at 96% coverage, extension 86 tests, extension build and strict OpenSpec validation passed.
- **Problems / adjustment:** The first patch for the extractor did not match the actual source context, so reread the file and applied the same planned rule to its existing type declaration. Both short-post tests failed with the banner before implementation, failed again under the named 200-character mutation, and passed after reversion. Both backend metadata checks failed first and passed after the fix. No Docker, frontend rerun, real X page, or remote publish in this round.

## 2026-10-22 — `add-browser-extension` (#58): review, two fix rounds, an independent review, and the user's manual check (Claude Code, Opus 5.5, with sub-agents; Factory Droid session `c93671cc`)

- **Prompts** (translated from Chinese):
  - After the first review, the user answered: "Use Mozilla Readability (recommended)" and "Add simple styling this time (recommended)".
  - After the fix-round-1 review: "One more small Droid round, then you test by hand (recommended)".
  - Before testing: "Have the review conversation review it once; after the review I'll test". The user then chose "Record it as a known limit, and open an issue later (recommended)" and "Write it in the README (recommended)".
  - During the check: "Step 4 can't find the extension", then "It doesn't load only on this page".
  - After the check: "I did it all, and the flow you described works. But we still don't support following personal X accounts? I don't want users to only add one page or one post to a digest, because the user can read that post or page directly." The user then chose to follow X accounts with "a dedicated X adapter: when a user wants to follow an X creator, the extension asks for their API key", and "Merge as usual (recommended)".
- **Process, after each of the three Droid runs:**
  - `/code-review`;
  - a spec sub-agent with mutations on the changed lines;
  - Claude verified every finding, and ran live checks: real pages saved locally, a local instance with a stub model, and `scripts/docker-smoke.sh`.
  - Before each fix round, a fresh-eyes sub-agent checked the new task group. Before fix round 1 it found 10 false assumptions, mostly tests that could not fail; before fix round 2 it found 4.
- **The first review.** Nine `/code-review` findings, all confirmed, and fixed in round 1 (D12).
  - The two most serious showed up only in the live check. The context pass stopped at the first item without replies once the fetch budget ran out, so a saved page lost its author replies. And on a page with no `<article>`, the generic extractor saved a blog's sidebar, sponsor block, and year list.
- **Fix round 1 (D12, group 9).** The user chose Mozilla Readability and styling.
  - The fix-round-1 review found two real defects:
    - Readability chose a sponsor banner over a short post;
    - round 1's own alt-text cap dropped saved images' origin, so the prompt called them "image" instead of "in the post".
- **Fix round 2 (D13, group 10), declared the last round.** Both defects were fixed, and seven real pages extract correctly.
  - Claude's review commit added one leftover check: the page's own document is unchanged.
- **The independent review.** The sub-agent that proposed D-023 reviewed the whole change.
  - **Security:** no defect.
  - **Two cases of one round patching another:** round 2 put back what round 1 narrowed; round 2's second Readability parse tuned round 1's thresholds.
  - **Short pages:** still save sponsor text. Claude reproduced it. A probed "strict attempt only" rule fixed it, but lost a release link, so it went to #62 with the user's decision, instead of a third round.
  - **Linked pages of saved pages:** the server's later reads of them are now in README.
- **The manual check (user, 2026-10-22).** All steps passed:
  - follow;
  - add an article;
  - an X post with the author's reply;
  - a digest run;
  - disconnect.

  The extension was hard to find in Chrome's puzzle-piece menu on sites it cannot read before a click, so README now says to pin it.
- **Not changed:** the extractor rewrite and hidden text (#62). Following X accounts with the user's own X API key (#41) is the next change, per the user's decision.

## 2026-10-24 — `add-x-accounts` (#41): research, two proposals, and plan, with a fresh-eyes check (Claude Code, Opus 5.5, with five sub-agents)

- **Prompts** (translated from Chinese):
  - "Rebuild the 8800 container first, then start #41."
  - "Start on the two proposals."
  - The user answered four questions:
    - "Proposal 1: paste an app token (recommended)";
    - replies to other people's posts: "Skip (recommended)";
    - "The extension asks you to paste it in place (recommended)";
    - "200 posts, about $1 (recommended)".
  - "Approve the plan; commit, then write the probe script."
- **Research** (the `reppit-research` skill). Four sub-agents worked in parallel: the source pipeline and limits; key storage and the extension; specs and docs; and external X API facts from docs.x.com, the OpenAPI spec, and the policies.
  - Claude checked the code facts.
  - Claude also checked the policy clauses on credentials in the downloaded pages.
  - One sub-agent claim was not in the source ("requiring users to register their own apps could result in enforcement"). It was written down as unaddressed.
- **Proposals** (the `reppit-proposal` skill):
  - Proposal 1: an app-only Bearer token, pasted once.
  - Proposal 2: Sign in with X (OAuth 2.0 with PKCE), with a following-list picker.
  - Claude checked the OpenAPI spec, and corrected one claim: the following list also accepts an app-only token.
- **Plan** (the `reppit-plan` skill):
  - `proposal.md`;
  - a new `x-accounts` capability, and deltas to seven capabilities;
  - `design.md`, D1–D12;
  - `tasks.md`: a probe group run by Claude and the user, then five groups for Droid.
- **The fresh-eyes check (D-023).** A sub-agent that saw only the code and the plan reported 15 issues. Claude verified them against the code, and folded in 14:
  - a deferred account must keep its `last_check_at`, or it would be read last again;
  - the migration's downgrade must use `recreate="never"`, which the sub-agent proved with a probe;
  - the preview must not show `x:user:<id>`;
  - tests that already pass are marked as guards;
  - `CATCHUP_X_READS_PER_RUN` needs a parser that accepts 0.

  One was not taken: the author's replies to commenters in their own thread are kept, as the user chose.
- **Outcome.** The plan validates with `--strict`. Decision D-025 and a requirements row were added. The X field names will be settled by a probe that the user runs with their own token. Claude never handles it.

## 2026-10-27 to 2026-11-03 — `add-x-accounts` (#41): review of the implementation and three fix rounds, an independent review, a system review, and the user's live check (Claude Code, Opus 5.5, with sub-agents; Factory Droid session `87abb68b`)

- **Prompts** (translated from Chinese):
  - "OK, start Droid."
  - After the first review: "As you suggest, one more fix round." After the fix-round-1 review, the user chose "Droid fixes one more small round (recommended)".
  - "I'll run it tomorrow in the daytime. First open a new review conversation to review the current system, and see whether there are problems." After that review, the user chose "Droid fixes one more round, all of it (recommended)", and "Record it as a known limit (recommended)" for author replies lost when the read limit splits a thread.
  - After the fix-round-3 review: "You fix them in the review commit (recommended)".
  - During the live check: "The run finished. There are four points: the layout in the first picture is not good; 178 linked pages read is a lot, and generating takes a while, is there a way to improve the experience; Tibo shows no new items; the images used in the digest feel meaningless." The user then chose "You fix it now and rebuild 8801 (recommended)" and "Open an issue for each, do them later (recommended)".
  - "I'll test tomorrow. First open a code-review session to check our current system, and see whether issues are needed." The user chose "Create all (recommended)", "You do them in the review commit (recommended)", and "Follow the RFC, write it into an issue (recommended)".
  - "Deleted it, go check."
- **Process, after the implementation and each fix round** (D-016, D-023):
  - `/code-review` on the round's diff;
  - a spec sub-agent with mutations on the changed lines (44, then 29, 20, and 24 mutations);
  - Claude verified every finding with the code or a probe, ran all suites, `openspec validate --strict`, and `scripts/docker-smoke.sh`;
  - before each fix round, a fresh-eyes sub-agent checked the new task group. It found 8, 3, and 6 false assumptions, such as checks the test network block made vacuous, a mutation a rewrite would make equivalent, and a lock test that could hang the suite.
- **What the rounds fixed:**
  - **Fix round 1:** a stale gap after reading every page, which would re-read and re-bill posts; partial `errors` next to data; suspended accounts shown as not found (found in X's developer forum, not its docs); a cached preview confirmable after the token was removed or X data deleted; Test answering 500; other x.com hosts reaching feed discovery.
  - **Fix round 2:** fix round 1's "an empty page ends a phase" rule (Claude's plan error) could skip posts for good; a 40-page cap replaced it. Trailing-dot hosts, and a 500 for an unparsable feed address.
  - **The independent review** (a sub-agent asked to look for one patch patching another): the rule against requesting x.com lived in three callers while `safe_fetch` still followed redirects to x.com; fix round 3 moved it into one refusal in `safe_fetch`, and removed the callers' guards. Also a non-ASCII token that broke every run, answers without `meta` that cleared a gap, confirm racing "Delete all X data", and a failed run hiding billed reads.
  - **Claude's review commits** (with the user's approval, recorded in D-025 as exceptions to D-023): an unparsable redirect target; failed-run notes; the billing note's layout and the danger button's background, both seen in the live check; `secure_delete` on every connection; the hook's token patterns; the token error's field.
- **The system review.** Three sub-agents reviewed the whole branch: backend pipeline, security and deployment, frontend and extension. Claude checked each item, and with the user's approval filed #64–#76, and added comments to #60, #64, and #65. The most serious: one malformed URL in a feed fails every run (#66), grouping errors block later digests (#67), and DNS rebinding past `safe_fetch`'s address check (#68).
- **The live check** (the user's own token, on a test instance holding a copy of their data). It covered:
  - saving and testing the token;
  - following an account, and refusing `help.x.com`;
  - reading new posts, with the author's thread reply used in the summary;
  - clearing delivered text;
  - "Delete all X data", checked count by count, and by a byte search of the database files.

  Claude never saw or handled the token.
- **Problems:**
  - **The shell cwd reset between commands,** so every command used absolute paths.
  - **The review worktree under `/private/tmp` was partly cleaned** after three days. Every change was committed, so the worktree was recreated from the branch.
  - **A zsh loop did not split a label list,** so the first attempt to create the system-review issues failed before creating any. It was rerun with comma-separated labels.
- **Not changed:** `&amp;` in titles was not observed; the provider's non-JSON 200 answer that failed one live run is the same bug class as #67.

## 2026-11-03 — `update-frontend-dev-deps` (#75): lean plan, overnight (Claude Code, Opus 5.5, as a planning sub-agent)

- **Prompts** (translated from Chinese): "I'm going to sleep. Arrange tonight's tasks yourself, for example fix the issues that are open now." Then: "You can open worktrees yourself and let sub-conversations do the work; you only accept the results." This is the third of the three lean changes that Claude gave one planning sub-agent.
- **Checks before the plan** (read-only, at `8faaed6`):
  - `npm audit` in `frontend/` reported 1 high (`vite` 8.3.0–8.3.2) and 2 moderate (`@vitest/mocker` ≤ 4.1.11, and `vitest` through it), and `--omit=dev` reported 0;
  - the extension's audit reported 0;
  - the registry's newest versions were `vite` 8.3.5 and `vitest` 4.1.12 on 4.x.
  - A dry run of `npm install --package-lock-only` on a copy of the two files, outside the repository, changed only packages in the `vite` and `vitest` trees, and its audit reported 0.
- **Plan** (the `openspec-propose` skill, `skip_specs: true`, no design document): raise the two caret floors to `^8.3.5` and `^4.1.12`; a red `npm audit` baseline; checks that only those trees changed, a clean `npm ci`, the same test count, a dev-server request, and the Docker smoke.
- **Left out on purpose:** `vitest` 5, a major upgrade, and the extension's floors, whose lockfile already resolves the fixed versions.
- **Outcome.** The plan validates with `--strict`. Claude reviews it before Droid runs.

## 2026-11-03 — `update-frontend-dev-deps` (#75): implementation, overnight (Claude Code, Claude Opus 5.5, as an implementer sub-agent in place of Factory Droid)

- **Why not Droid:** Factory Droid's login had expired, so Claude Code (a Claude Opus 5.5 sub-agent) implemented `tasks.md` under the same rules. Claude reviews the work independently afterwards.
- **Prompt (faithful excerpt):** "You are the implementer for one small OpenSpec change in CatchUp ... The project's usual implementer (Factory Droid) is unavailable tonight because its login expired; you replace it, under the same rules. ... Follow `.claude/skills/openspec-apply-change/SKILL.md`. Work through `tasks.md` in order. For a dependency update the 'red' step is the plan's baseline (`npm audit` reporting the advisories before the change); record what you observe. Use `npm` only from the public npm registry, only in `frontend/`, and only for the packages the plan names; do not change `extension/` or backend dependencies. ... If a check fails, or the plan looks wrong, stop and report instead of improvising. Do not edit `proposal.md` or `design.md`. Check off each task only after its verification passes. ... Docker: you may build the image named in the plan and run `scripts/docker-smoke.sh` on it; remove it afterwards. ... Do not push, tag, or open a PR. ... Every OpenSpec CLI call MUST be prefixed with `DO_NOT_TRACK=1`. Do not use any API key or token."
- **Outcome:**
  - The red baseline matched the plan: `npm audit` exited 1 with 3 vulnerabilities (1 high in `vite` 8.3.2, 2 moderate in `@vitest/mocker` 4.1.11 and `vitest` through it), and `--omit=dev` reported 0.
  - After `npm install --save-dev vite@^8.3.5 vitest@^4.1.12`, `package.json` had two changed lines and `npm audit` reported 0.
  - 29 lockfile entries changed, none added or removed, all in the `vite` and `vitest` trees.
  - A clean `npm ci` passed. Frontend tests stayed at 259 in 14 files, and the dev server served `index.html` on port 5199 and was stopped.
  - Full checks: backend 776 tests, extension 112 tests, the frontend build, the Docker build and smoke (11 PASS), and strict OpenSpec validation passed. The image was removed afterwards. See `test-report-update-frontend-dev-deps.md`.
- **Problems / adjustment:** `npm explain` reads the installed tree, so for the 14 `@rolldown/binding-*` packages for other platforms it reported `No dependencies found`. For those, I checked the new lockfile instead: each binding is listed only in `rolldown`'s `optionalDependencies`, and `npm explain rolldown` shows that `rolldown` comes only through `vite`. In the first draft of the report I miscounted the installed and not-installed packages (16/13 instead of 15/14). I recounted from the lockfile comparison and corrected the draft before committing. No live browser check with the backend.

## 2026-11-03 — `wrap-long-titles` (#74): lean plan, overnight (Claude Code, Opus 5.5, as a planning sub-agent)

- **Prompts** (translated from Chinese): "I'm going to sleep. Arrange tonight's tasks yourself, for example fix the issues that are open now." Then: "You can open worktrees yourself and let sub-conversations do the work; you only accept the results." This is the second of the three lean changes that Claude gave one planning sub-agent.
- **Root or selectors.** #74 suggested `overflow-wrap: anywhere` on the app and popup roots. The sub-agent kept that, because unbroken text also reaches host-name source titles, fetch errors, and summaries, not only the six selectors in the issue. It then surveyed every flex rule against the markup, because `anywhere` lowers every element's min-content width. Two rows put two texts on one flex line, and their short text would break inside a word at 320 px: the preview's entry date ("3 Oct"), and the YouTube preview's "Change in Settings" link. The plan gives the date `flex: none`, and wraps the method text and the link in one `<span>`, as `.risk` already does.
- **Plan** (the `openspec-propose` skill): `proposal.md`; a MODIFIED `user-interface` requirement with a new scenario; `design.md` D1–D3; `tasks.md` with CSS-text checks, a DOM check for the `<span>`, three named guard mutations, and the 320 px browser check left to Claude's review.
- **Outcome.** The plan validates with `--strict`. Claude reviews it before Droid runs.

## 2026-11-03 — `wrap-long-titles` (#74): implementation, overnight (Claude Code, Opus 5.5, as an implementing sub-agent in place of Factory Droid)

- **Why not Droid.** Factory Droid's login had expired, so Claude gave the implementation to a Claude Code sub-agent (Claude Opus 5.5) under Droid's rules. Claude reviews the result independently.
- **Prompt (faithful excerpt):** "You are the implementer for one small OpenSpec change in CatchUp ... The project's usual implementer (Factory Droid) is unavailable tonight because its login expired; you replace it, under the same rules. ... Follow `.claude/skills/openspec-apply-change/SKILL.md` and, for each task, `.claude/skills/tdd/SKILL.md` (read both first). Work through `tasks.md` in order. Test-first (D-016): write each task's checks as failing tests, run them and see them fail for the reason the task states, then implement until they pass. A check marked "guard (already green)" must instead fail under its named mutation ... Named mutations: apply each, run the named test, record the result, and revert it. Leave none in place. If a check is green before the change (other than a guard), or the plan looks wrong, stop and report instead of improvising. Do not edit `proposal.md`, `design.md`, or the spec delta. ... Commits: commit after each task group ... Do not push, tag, or open a PR. ... Every OpenSpec CLI call MUST be prefixed with `DO_NOT_TRACK=1`. Do not contact any network service except what Docker needs to build the image; do not use any API key or token."
- **Outcome.** `overflow-wrap: anywhere` on `.app` and on the popup's `body`; `flex: none` on `.entry-list time`; the YouTube method line's text and "Change in Settings" link in one `<span>`. Six new tests: four in the frontend, two in the extension. Every non-guard check failed first for the reason the task states, and each of G1–G3 failed its guard and was reverted. Final checks: **776 backend tests**, **263 frontend tests**, **114 extension tests**, both builds, local Docker build and smoke, and strict OpenSpec validation. Two group commits, then a docs commit. See `test-report-wrap-long-titles.md`.
- **Decisions / adjustment:**
  - Task 1.1's guard (check 2) matches "selector contains" on each comma-separated part (`splitSelectors`), and reads values in lower case. The popup tests parse `popup.css` with a short regex after stripping comments, because the frontend helpers live in another package.
  - The `<span>` wraps the method text for every source kind, as task 1.2 says, not only when captions are off.
  - The backend suite ran with `UV_OFFLINE=1` and `-q -p no:cacheprovider`, so that uv made no network request and pytest left no cache in the checkout.
  - The 320 px and popup browser checks were not run. A Playwright Chromium was installed locally, but the plan lists these checks as left to Claude's review.
  - Nothing failed unexpectedly; the plan needed no change.

## 2026-11-03 — `refuse-framing` (#69): lean plan, overnight (Claude Code, Opus 5.5, as a planning sub-agent)

- **Prompts** (translated from Chinese): "I'm going to sleep. Arrange tonight's tasks yourself, for example fix the issues that are open now." Then: "You can open worktrees yourself and let sub-conversations do the work; you only accept the results." Claude gave one planning sub-agent three small issues (#69, #74, #75), one lean change each, from `main` at `8faaed6`.
- **Probe before the plan.** On a temporary dist, with a test-only route that raises, a header middleware registered last in `create_app` reached every response, including the SPA fallback, `/offline.html`, `/sw.js`, the host and cross-site refusals, and the 404. The one exception was the unhandled 500, which Starlette's `ServerErrorMiddleware` writes outside the app's middleware. A handler for `Exception` gave that 500 the headers, kept its body, and `TestClient` still raised the exception.
- **Plan** (the `openspec-propose` skill):
  - an ADDED `model-settings` requirement next to D-022, with four scenarios;
  - `design.md` D1–D5: the middleware registered last, the same plain 500 with the headers, `DENY` and `'none'`, the service worker and offline page, and the Docker smoke;
  - `tasks.md`: a 15-check test file with four named mutations, the smoke with a red run on an image from `8faaed6`, a README sentence, and the checks.
- **Decided on the way:** the smoke checks the headers, because it is the only check that runs the shipped image with the real `offline.html` and `sw.js`. A fuller Content Security Policy stays out: digest images load from any source site.
- **Outcome.** The plan validates with `--strict`. Claude reviews it before Droid runs.

## 2026-11-03 — `refuse-framing` (#69): implementation, overnight (Claude Code, a Claude Opus 5.5 sub-agent, in place of Factory Droid)

- **Tool and model:** the implementer was Claude Code, a Claude Opus 5.5 sub-agent, because Factory Droid's login had expired. It worked under Droid's rules, in its own worktree on branch `refuse-framing`, from the plan commits `ba56851` and `6cec3a2`.
- **Prompt (faithful excerpt):** "You are the implementer for one small OpenSpec change in CatchUp ... The project's usual implementer (Factory Droid) is unavailable tonight because its login expired; you replace it, under the same rules. ... Follow `.claude/skills/openspec-apply-change/SKILL.md` and, for each task, `.claude/skills/tdd/SKILL.md` (read both first). Work through `tasks.md` in order. Test-first (D-016): write each task's checks as failing tests, run them and see them fail for the reason the task states, then implement until they pass. A check marked "guard (already green)" must instead fail under its named mutation ... Named mutations: apply each, run the named test, record the result, and revert it. Leave none in place. If a check is green before the change (other than a guard), or the plan looks wrong, stop and report instead of improvising. Do not edit `proposal.md`, `design.md`, or the spec delta. ... Docker: you may build images named in the plan ... and run `scripts/docker-smoke.sh` on them. Remove the images you built afterwards. Touch no other container, image, or volume ... Commits: commit after each task group ... Do not push, tag, or open a PR. ... Every OpenSpec CLI call MUST be prefixed with `DO_NOT_TRACK=1`. Do not contact any network service except what Docker needs to build images; do not use any API key or token."
- **Outcome:** a `refuse_framing` middleware registered last in `create_app`, and a handler for `Exception` that keeps the plain "Internal Server Error" 500 and adds the headers. `test_framing.py` has 15 checks. Before the middleware, 14 failed at the header assertion with every status, type, and body guard passing, and check 15 passed. Each of M1–M4 failed exactly its planned checks and was reverted. The new smoke failed on an image from `8faaed6` with `('/api/health', 'X-Frame-Options', None)`, and passed on the branch image. Final checks: 791 backend tests at 96% coverage (`main.py` 100%), 259 frontend tests, 112 extension tests, the frontend build, the Docker build and smoke, and strict validation all passed. Both images were removed afterwards. See `test-report-refuse-framing.md`.
- **Decided on the way:**
  - The tests compare the whole JSON body, including the message, for checks 8–12, and the media type and exact body for checks 2 and 6, where the plan named only the code or the status. This follows the spec's "same status, content type, and body".
  - Each test asserts status, type, and body before the header helper, so the red run also shows that those guards passed.
  - In the smoke, one small `assert_refuses_framing(path, response)` helper serves both `request()` and the file loop, instead of four repeated assertions.
  - The README paragraph is rewrapped from the new sentence to its end.
- **Problems / adjustment:** none in the implementation; every red step failed for the reason the plan gave. The manual checks (a frame on another local port in Chrome, and the installed app with CatchUp running and stopped) were not performed; they are left for the review. No push, tag, or PR.

## 2026-11-03 — `isolate-source-check-failures` (#66): lean plan, overnight (Claude Code, Opus 5.5)

- **Prompt** (translated from Chinese): "I'm going to sleep. Arrange tonight's tasks yourself, for example fix the issues that are open now." Then, mid-turn: "You can open worktrees yourself and let sub-conversations do the work; you only accept the results."
- **What Claude did.** Chose #66 first (labelled `priority:next`, and found to fail every run). Wrote a lean OpenSpec change with the `openspec-propose` skill, from facts verified during the system review: unguarded `urljoin`/`urlsplit` on feed text, `httpx.InvalidURL` escaping `safe_fetch`, no per-source guard in the run, and deletion during a check. Design: one parsing helper, one guard per source in the runner, and a guard per item in the caption pass, rather than a `try` at each call site.
- **Outcome.** The change validates with `--strict`. A fresh-eyes sub-agent checks the task groups before Droid runs (D-023).

## 2026-11-03 — `isolate-source-check-failures` (#66): implementation, overnight (Claude Code, a Claude Opus 5.5 sub-agent, in place of Factory Droid)

- **Why this tool:** Factory Droid's login had expired, so Claude Code started a Claude Opus 5.5 sub-agent as the implementer, under Droid's rules. Claude Code reviews the result separately.
- **Prompt (faithful excerpt):** "You are the implementer for one small OpenSpec change in CatchUp ... The project's usual implementer (Factory Droid) is unavailable tonight; you replace it, under the same rules. The user is asleep and asked for open issues to be fixed overnight; Claude (your parent) will review your work independently afterwards. ... Follow `.claude/skills/openspec-apply-change/SKILL.md` and, for each task, `.claude/skills/tdd/SKILL.md` ... Work through `tasks.md` in order. Test-first (D-016): write each task's checks as failing tests, run them and see them fail for the reason the task states, then implement until they pass. Checks marked "guard (already green)" must instead fail under their named mutation. Named mutations: apply each, run the named test, record the result (which test failed and how), and revert it. ... If a check turns out to be green before the change (other than a guard), or the plan looks wrong, stop and report instead of improvising. Do not edit `proposal.md`, `design.md`, or the spec delta. ... Commit after each task group ... Do not push, tag, or open a PR. ... Every OpenSpec CLI call MUST be prefixed with `DO_NOT_TRACK=1`. Do not contact any network service except what Docker needs to build the image; do not use any API key or token."
- **Outcome:** Completed task groups 1–3 with one commit per group. A new `net/urls.py` (`join_url`, `split_url`) is used where feeds, saved pages, discovery, and linked pages parse addresses; `safe_fetch` maps `httpx.InvalidURL` to `invalid_url`; `check_one_source` keeps an unexpected error with its source (or skips a deleted one); and `caption_pass` loads and guards each item. Every non-guard check failed first for the reason its task names, the guard failed under its mutation, and all four named mutations failed their tests and were reverted. Final checks: **802 backend tests, 97% coverage**, **259 frontend tests**, **112 extension tests**, frontend build, local Docker build/smoke, and strict OpenSpec validation. See `test-report-isolate-source-check-failures.md`.
- **Problems / adjustment:**
  - **The first red run of the 1.2 run test** failed on respx's "some routes were not called" at the end of the mock block, which hid the failed run. The mock now allows uncalled routes, and the test asserts the run status before the route counts.
  - **The preview check for `https://public.example/a\x7fb`** went into `test_safe_fetch.py`, because the DNS fixture in `test_sources_api.py` answers `public.example` with `127.0.0.1`, which would give `blocked_address` instead.
  - **One extra mutation,** not named in the plan, showed that the caption test's "skipped without an error" assertion fails when the deleted-item skip is removed.
  - **The plan held:** no check was green before its change except the planned guard, so nothing was stopped or redesigned.
  - **No live feed, model, X token, push, or published image.** Docker was used only to build and smoke-test a local image, which was removed afterwards.

## 2026-11-03 — `recover-from-model-errors` (#67): lean plan, overnight (Claude Code, Opus 5.5, as a planning sub-agent)

- **Prompts** (translated from Chinese): "I'm going to sleep. Arrange tonight's tasks yourself, for example fix the issues that are open now." Then: "You can open worktrees yourself and let sub-conversations do the work; you only accept the results." The overnight session gave this sub-agent issue #67 with its verified facts, and these rules: the lean path, test-first tasks, no contact with model providers, and no edits near #66's runner lines.
- **Probes before the plan** (D-023), through `httpx2.MockTransport`, with no provider contacted:
  - The OpenAI SDK 3.24.0 returns a `str` for a `text/plain` or `text/html` 200 answer, and a `list` for JSON `[]`. `{"choices": [{}]}`, `{"choices": "busy"}`, and a string `usage` also crash `chat()`. 502 and 504 are `APIStatusError`s.
  - A throwaway prototype of the whole plan, in the scratchpad, not in the repository:
    - exactly five existing runner tests use a `ProviderError` to fail a run at grouping;
    - a keyword `context_window` broke a sixth test's stub, so the plan passes it positionally;
    - the two planned run tests were red on main and green on the prototype.
- **Plan** (the `openspec-propose` skill):
  - `proposal.md`;
  - a `digest-generation` delta, with two modified requirements and one added;
  - `design.md`, D1–D4: the retry set, reading answers without assuming their shape, the "Other" fallback inside `group_items`, and the grouping budget from the context window;
  - `tasks.md`: four groups, with guards and named mutations.
- **Left out on purpose:** `list_models` with a non-JSON answer (the Settings test), showing the fallback in the run, and splitting the merge call.
- **Outcome.** `openspec validate --strict` passes. The plan waits for the overnight session's review and a fresh-eyes check before Factory Droid runs.

## 2026-11-03 — `recover-from-model-errors` (#67): implementation, overnight (Claude Code, Opus 5.5, as the implementer sub-agent in place of Factory Droid)

- **Why Claude Code implemented it:** Factory Droid's login had expired, and the user was asleep. The overnight session gave the implementation to a Claude Opus 5.5 sub-agent under Droid's rules. Claude Code reviews the run independently afterwards.
- **Prompt (faithful excerpt):** "You are the implementer for one OpenSpec change in CatchUp … The project's usual implementer (Factory Droid) is unavailable tonight because its login expired; you replace it, under the same rules. … Follow `.claude/skills/openspec-apply-change/SKILL.md` and, for each task, `.claude/skills/tdd/SKILL.md` … Work through `tasks.md` in order. Test-first (D-016): write each task's checks as failing tests, run them and see them fail for the reason the task states, then implement until they pass. A check marked 'guard (already green)' must instead fail under its named mutation; a guard with no named mutation only has to pass. Named mutations: apply each, run the named test, record the result, and revert it. Leave none in place. If a check is green before the change (other than a guard), or the plan looks wrong or contradictory, stop and report instead of improvising. … Commit after each task group … Do not push, tag, or open a PR. … Every OpenSpec CLI call MUST be prefixed with `DO_NOT_TRACK=1`. Never contact a model provider; do not contact any network service except what Docker needs to build the image; do not use any real API key or token." After an API rate limit interrupted the run, the continuation said: "First confirm with `git log`, `git status`, and `tasks.md` which tasks are checked off and committed, and that no mutation is left in place. Then finish the remaining tasks (group 4 …)."
- **Outcome:**
  - Three group commits: `e1ebd2e` (retry 502/504, invalid JSON, and answers that are not chat completions; read answers and the model list without assuming their shape), `9783cf0` (one "Other" topic when grouping stays unusable after retries), and `8ef6301` (grouping budget and batches from the context window). The test report and these logs were added in a fourth commit.
  - Every non-guard check was red first, for the reason the task states. Each guard and named mutation failed its named check and was reverted. Details are in `test-report-recover-from-model-errors.md`.
  - Final checks: 832 backend tests at 97% coverage, 259 frontend tests, 112 extension tests, both builds, local Docker build and smoke (the image was removed afterwards), and `openspec validate --strict`.
- **Problems / adjustment:**
  - A short SDK probe ran before group 1 (D-023), and it confirmed the plan's claims about `models.list()`.
  - To see a red run test's error kind, its assertion message was changed temporarily; the file was then restored from a copy.
  - macOS has no `timeout` command, so the suite ran without it. No test hung.
  - A zsh pipeline hid the smoke script's exit code, so the smoke ran again with its exit code captured. It returned 0.
  - An API rate limit stopped the sub-agent after the checks had run. On resuming, it confirmed the commits, the checkboxes, and the absence of mutations from `git log`, `git status`, `tasks.md`, and the committed source, then ran the full check sequence again in order.
  - No live provider check was attempted. Claude Code does it at review.

## 2026-11-04 — `recover-from-model-errors` (#67): fix round 1, overnight (Claude Code, Opus 5.5, as the implementer sub-agent in place of Factory Droid)

- **Prompt (faithful excerpt):** "Fix round 1 for #67: please implement the new task group 5 in the same checkout, under the same rules as before (test-first with the tdd skill, red first except guards, run and revert each named mutation, commit after the group, no push, DO_NOT_TRACK=1 on every OpenSpec call, Docker only for your own `catchup:model-errors-local` image). Why: an independent review found that the grouping fallback also caught plain `ProviderError` from HTTP status errors, so a run where every model call fails (a wrong model ID answering 404, or a 5xx outage) succeeded and delivered every item as 'summary unavailable' for good … Read first: `git diff a18a45f..7241578` …, the 'Fix round 1' bullet in `design.md` D3, the amended lines and the new scenario … and `tasks.md` group 5 (5.1–5.4). … Then rerun the checks of task 4.1 in order (including the Docker smoke), add the 'Fix round 1' section to the test report and your AI usage log entry for this round …"
- **Outcome:**
  - A new `InvalidAnswer(ProviderError)` marks answers that stay unusable after retries, and the grouping fallback catches only that error. A run in which every model call answers 500 or 404 now fails as `provider_error`, saves no digest, and keeps its items pending with no stored summary.
  - The three test gaps from the review are guarded: `data` not a list, a string completion count, and 501.
  - Every non-guard check was red first, and every named mutation failed its check and was reverted (see the fix-round-1 section of `test-report-recover-from-model-errors.md`).
  - Checks: 840 backend tests at 97% coverage, 259 frontend tests, 112 extension tests, both builds, local Docker build and smoke (the image was removed afterwards), and `openspec validate --strict`.
- **Problems / adjustment:**
  - None blocked the round.
  - The plan expected implementing 5.2 to break checks 2 and 3 of 2.2, and it did. They were then moved to `InvalidAnswer`, as task 5.2 says.
  - One mutation's failure mode, an assertion rather than a `TypeError`, was confirmed by running it on its own, with the file restored from a copy afterwards.

## 2026-11-04 — Merging the five overnight fixes and rebuilding the user's instance (Claude Code, Opus 5.5)

- **Prompts** (translated from Chinese): "As you suggested, open the PRs one at a time and merge them", with the answer "Open them all; merge method: merge" for auto-merge on all five. Later, several times: "Has the merge finished?" Then: "OK, back up first, then rebuild 8800."
- **Outcome:**
  - PRs #78–#82 merged in the proposed order (#75 → #74 → #69 → #66 → #67), each with all checks green. Before opening each PR, Claude merged the previous branch into the next one locally, so each PR showed only its own change once its predecessor merged. Conflicts in the shared process logs were resolved by keeping both sides. The five issues were closed and moved to Done; the branches and worktrees were removed.
  - The user's own instance was rebuilt from `main` at `f832bb4`. Its data volume was first copied to a backup and compared byte for byte (same SHA-256, `integrity_check` ok). The new image passed `scripts/docker-smoke.sh` (12/12) before the old container was stopped, and the stored secret key was passed to the new container without being printed. The database migrated to `0007_x_accounts`; sources, digests, and the saved model key were intact.
  - The user then ran one digest with their DeepSeek model: it succeeded with 50 items from all 4 sources (one YouTube feed answered 404 and was marked failed) in 10 topics, with no grouping fallback. This is the post-merge live check recorded in the #66 and #67 test reports.
- **Problems / adjustment:**
  - Claude did not notice that PR #79 had merged, because no merge event arrived, and the user had to ask. Following the rule not to poll CI, Claude now checks a PR's state once each time the user asks.
  - A container name kept from an earlier rebuild was already taken. Claude kept that container and gave the stopped one a new name instead of deleting anything.
  - Opening the backup read-only failed on a read-only mount until SQLite's `immutable=1` was used.
  - In one reply Claude said the digest had 11 topics; the database showed 10, and the reply was corrected.
  - Later that day Docker Desktop had quit, so the instance showed its offline page. Claude restarted Docker and the container; the container has no restart policy.

## 2026-11-04 — Alpha release document (#17) (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents; Claude reviewed only)

- **Prompts** (translated from Chinese):
  - Claude first asked three questions about the submission format in a dialog; the user declined the dialog and wrote instead: "Tell me how to test on the rebuilt 8800. As for the Alpha, you can open a new worktree for it; you only do the review. Here are the project's requirements and the Alpha's requirements", with links to the course's two documents.
  - After the first review: "As you suggested, add the Priority field and use 8810 for the screenshots. Also, Docker for testing doesn't seem to be running."
  - On a settings problem found while taking screenshots: "I think it could save automatically after the test."
- **Brief to the drafting sub-agent (faithful excerpt):** "Do not invent anything. If a claim cannot be checked, leave it out or flag it in your report. … Re-derive numbers yourself", with the course text saved from the two documents, the facts already established (the board is private and has no Priority field), and outputs: the document, a priority proposal, a screenshot plan, and a fact-check file mapping each claim to its evidence.
- **Outcome:**
  - `docs/alpha-release.md` in four rounds, with five screenshots, and a PDF built from it for submission (Markdown rendered to HTML with a print stylesheet, printed by Playwright's Chromium). Test counts were re-run for it (885 backend tests at 97% coverage, 263 frontend, 114 extension), and `coverage-summary.md` gained a row for `f832bb4`.
  - The user approved the proposed priorities. Claude added a Priority field (High / Medium / Low) to the project board, set it on all 24 open issues (6 High, 10 Medium, 8 Low), and added labels to the six unlabeled ones.
  - Screenshots came from a throwaway instance on port 8810 with English digests, where the user entered their own model key. A second sub-agent took four of them with Playwright and started one digest run; the user took the board screenshot.
- **Reviews:**
  - An independent sub-agent reviewed the first draft against the course text and the repository: 1 blocker (the board link is private), 5 major (priority not recorded in the task system, about 4 pages instead of 1–2, unexplained internal shorthand, "every change now gets a live check" overstated, "I approve every merge" contradicted by overnight queues), and 13 minor (dates, attributions, wording). Claude checked each against the logs, test reports, and `gh`; all were confirmed and fixed.
  - Claude reviewed each revision and every image. A final independent review of the complete document with its images found no blocker and confirmed every number, date, and quote. Its 3 major findings: the screenshots in a 2×2 grid would print at about 3 pt, the length was still about 3.5 pages, and the backlog section did not say where each task's description is. Its minor findings included a second known security gap recorded on #65, a YouTube sentence that misread the README, and Droid credited with all implementation. Claude verified them; the user chose a PDF submission (images cropped for print) and retook the board screenshot.
- **Problems / adjustment:**
  - The first draft followed the guideline's structure but read like an internal report: decision ids, file names, and testing terms throughout. The revision brief asked for plain language and a length budget per section.
  - The drafting sub-agent narrowed two requested edits where the evidence did not support Claude's wording (which fixes had a late live check, and "agents wrote most of the code", which commit trailers cannot show). Claude agreed with both.
  - The user's first settings on 8810 were tested but never saved (the server log shows two test calls and no save), so the Generate button stayed disabled. The screenshot sub-agent stopped and reported instead of working around it; the user saved again. The user's suggestion, saving automatically after a successful test, is to be filed as an issue after the alpha is submitted, so the document's issue counts stay true.
  - Branded Chrome no longer loads unpacked extensions, so the popup was opened in Playwright's own Chromium through the DevTools protocol (equivalent to clicking the toolbar icon) and then placed over a separate capture of the article page. The caption says the image is a composite.

## 2026-11-04 — Alpha document: the final PDF, the merge, and a review against the course text (#17) (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents; Claude reviewed only)

- **Prompts** (translated from Chinese):
  - "As you suggested, submit a PDF; I'll retake the board screenshot."
  - "Is the rule 3 pages? If I follow your suggestion, how do I take the screenshot?"
  - "OK, push, open the PR and merge; no tag. Then have another session review this PDF against the requirements."
- **Outcome:**
  - Claude answered from the saved course text: the guideline says "Aim for approximately 1-2 pages" and marks screenshots as important, so 3 pages was Claude's compromise, not a rule. After measuring the user's first board screenshot, Claude withdrew its earlier advice to zoom the browser to 125%. Hiding the empty Linked pull requests column and keeping 12 rows was enough.
  - The user retook the board screenshot: the header and the first 12 of the 24 open tasks. The drafting sub-agent moved it up in the Backlog section, trimmed about 60 words, and built a 3-page PDF. Claude reviewed each page and each trim. PR #83 merged with all checks green.
  - A fresh review sub-agent read only the course text, the PDF, and the repository, not the drafts or fact-check notes. It checked 26 claims and found none wrong. It raised 2 major findings: the priorities of 12 open tasks were visible nowhere a grader could see, because the board is private; and a plain `docker compose up -d` pulls `latest`, which is still v0.1.0 from October, so a grader following the README would get an older app than the screenshots show. Its minor findings were about wording for non-technical readers, the missing "accelerated" point, repetition, the #64 wording, and the Droid model.
  - Claude checked each finding against `compose.yaml`, `release.yml`, `gh release list`, the decision log, this log, and issue #64. Claude confirmed both majors and every minor; two minors were not applied (see below). The drafting sub-agent confirmed with `docker manifest inspect` that `latest` and `0.1.0` have the same digest and that `edge` is published.
  - The follow-up commit lists the priorities of the tasks not in the screenshot and says how to run the alpha. It also fixes the README's stale "Until the first release" paragraph and applies the confirmed minors; the PDF stays at 3 pages.
- **Problems / adjustment:**
  - The review caught a paraphrase that misstated D-023, which two earlier reviews missed. The insight said "not by more simulated tests", but the decision log contrasts the real defects with "about 45 … test-only pins driven by mutation testing". The quote is now followed by that contrast.
  - Two minors were not applied: cropping the page strip beside the extension popup (the caption already says the image is a composite) and linking every #n (the header explains them).
  - To stay at 3 pages, the drafting sub-agent removed the #25 layout-test example and tightened the line spacing. The board screenshot prints at about 5.7 pt, smaller than the other screenshots; the same next tasks are listed as text.
  - The user had decided against a release tag before the install finding. Claude raised it once more, because tagging v0.2.0 would make `latest` match the alpha; the user kept the decision ("No tag; have the review session check it again", translated).
  - The same review agent then re-checked the revision: no blocker or major, and every earlier finding handled or deliberately skipped. Its six remaining minors were confirmed and applied: "Every feature or fix is a planned change" overstated the process (a pre-commit hook landed outside any change, 72cb2b0, and #37 and #38 were features with one-step plans); a verb was missing; the order after the removed #25 example; the 49-minute sentence now says it was Droid's first pass, followed by review fix rounds; a paragraph split across pages; and an overloaded sentence. It also corrected two phrases in this entry.

## 2026-11-05 — Filing #85 and cleaning up after the alpha (Claude Code, Opus 5.5)

- **Prompts** (translated from Chinese): "Submitted. Open the issue, then clean up." Then, after Claude listed what else could go: "Clean up as you suggested."
- **Outcome:**
  - Claude filed #85 from the user's idea of 2026-11-04: save the model settings automatically after a successful test. The issue traces the cause in `Settings.tsx`, lists the points to decide, and says when it is done. It is labeled `type:feature` and `area:ui`, and is on the board as Todo, Medium. #17 was closed and moved to Done.
  - Cleanup:
    - First, Claude removed the alpha's own resources: the screenshot instance (container and volume), its worktree, and the two merged alpha branches, local and remote.
    - After the user approved the list, Claude also removed:
      - two stopped old containers of the user's instance (the containers only, not the data volume);
      - three older backup volumes;
      - 17 old CatchUp images;
      - the Docker build cache (19.25 GB) and the Playwright browser cache (926 MB);
      - one merged local branch.
    - Kept:
      - the user's running instance and its volume;
      - the newest backup volume, with the matching image, for a rollback;
      - another project's containers.
    - The running instance answered its health check afterwards.
- **Problems / adjustment:** none.

## 2026-11-06 — `save-model-after-test` (#85): plan (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): "Let's start on #85." After the plan: "OK, commit the plan, then start running Droid."
- **Outcome:**
  - Claude read the Settings page, the settings API, the `model-settings` and `user-interface` specs, and the Settings tests. It chose the lean path, a one-step plan, because the change touches one page and no backend code.
  - The plan has these parts:
    - a proposal;
    - a `model-settings` delta: one modified requirement and one added requirement, with 11 scenarios;
    - design D1–D5, including a table of the exact texts;
    - three task groups, test first, with the mocked `fetch` as the seam.
  - D-026 records the decision.
  - Claude settled the four points that the issue left open:
    - A new key replaces the saved key, and the message and the key hint say so.
    - The fallback model is saved, and a later model choice saves too, but only while the fields match the saved settings.
    - Only the model group saves automatically; **Save** is unchanged.
    - The explicit-save alternative is recorded in D-026.
  - D-023 fresh-eyes check: a sub-agent that saw only the plan and the code checked it, with short vitest probes. It confirmed every claim about the current code. It found 10 problems in the tasks, including these:
    - four tests would already pass before the change;
    - one assertion would match both the status text and the saved-key line;
    - an always-present alert would break six existing tests that query an unnamed alert;
    - the spec said errors are announced through the status region, while the design used an alert;
    - the ordered-save test could pass with a broken queue, and it chose a model that was not listed;
    - a model change during a test could leave the menu showing a model that was not saved.

    Claude checked each problem against the code and folded all 10 into the plan.
- **Problems / adjustment:**
  - The first task list asked tests that cannot fail before the change to fail first. Those tests are now marked as guard tests, and the tasks name the mutation that must make each one fail.
  - The first guard on model choices used two conditions that are always set together, so one of them could not be tested. The guard now relies on `savedBaseUrl`, which starts as null.
  - Droid's first run stopped before writing any code. The plan asked that removing a `savedBaseUrl !== null` check make test 2.1.4 fail. But `baseUrl.trim() === savedBaseUrl` is already false when `savedBaseUrl` is null, so that mutation is equivalent. Claude confirmed this and dropped the redundant check from D3. It then named two mutations that do make 2.1.4 fail: setting `savedBaseUrl` after a load that reports no saved key, and setting it after a failed save. Claude then ran Droid again.

## 2026-11-06 — `save-model-after-test` (#85): implementation (Factory Droid, GPT-6.1 Sol)

- **Session:** `420b5b68-fba4-4561-b55c-449e73d2a830` (run 2). Run 1 (`1ccaa6a3-b1c8-47e7-80cc-ca3cabdc78fc`) stopped before coding; see the planning entry above.

- **Prompt excerpt:** "Implement OpenSpec change save-model-after-test using the openspec-apply-change skill. Work through openspec/changes/save-model-after-test/tasks.md in order and check off each task only after its verification passes. Do not edit proposal.md, design.md, or the spec deltas. Commit after each task group. If a task is blocked or the plan looks wrong, stop and report instead of improvising. When you run the OpenSpec CLI, prefix it with DO_NOT_TRACK=1." The prompt also identified `cd2dc16` as the correction to the previous equivalent mutation.
- **Outcome:** Used `openspec-apply-change` and `tdd`. Added 16 fetch-boundary/UI tests and updated the two existing tests named by the plan. Observed group 1 red (11 failures, including the two updated tests) and group 2 red (three failures); the guard tests passed before implementation. Implemented separate automatic model PUTs after successful tests, saved-state guards, ordered model-choice saves, persistent model status, local error alerts, and the key hint. All six required mutations failed their targeted tests and were restored, including both corrected unsaved-state mutations. Group 1 and group 2 were committed separately as `953f8cf` and `92804ce`. Planning artifacts were unchanged apart from verified task checkboxes.
- **Validation:** 279 frontend tests, 885 backend tests on Python 3.12, TypeScript/Vite build, strict OpenSpec validation with `DO_NOT_TRACK=1`, and local Docker build/smoke passed. Results and all delta scenarios are mapped in `test-report-save-model-after-test.md`; the coverage summary is updated without claiming a new percentage measurement.
- **Problems / adjustment:** `uv run pytest` initially chose Python 3.11.4 and stopped during collection on an existing f-string requiring Python 3.12. Reran with the installed Python 3.12 interpreter (`UV_PYTHON=3.12 uv run pytest`), matching Docker, without changing backend files. No plan change was needed. The live stub-provider/browser flow and independent Claude Code review remain for review, as the plan specifies; no user instance was touched.

## 2026-11-06 — `save-model-after-test` (#85): review (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompt** (translated from Chinese): "OK, commit the plan, then start running Droid." The review follows the D-016 and D-023 steps in `AGENTS.md`.
- **Outcome:**
  - **Bugs.** `/code-review` (high) found no real defect and raised 6 findings: 2 edge cases around the order of saves, 2 UX points, 1 issue that existed before, and 1 simplification.
  - **Spec.** An independent spec reviewer, which had not seen the design discussion, checked the diff against the spec delta, D1–D5, and the tasks. It found no missing or wrong behavior. It ran 42 mutations: the 6 guard mutations from the tasks were all killed, and 7 survivors were real test gaps.
  - **Checks by Claude.** Claude re-ran the frontend suite (279), the build, the backend suite (885), the Docker build, and the smoke script.
  - **Live check.** Claude ran a throwaway container with a stub provider and fake keys, and did not touch port 8800. A rejected key saved nothing. A test alone saved the settings, and Home offered Generate. A model choice was kept after a reload.
  - **Review commit.** Claude added the 5 most useful missing tests: a choice after first setup (the exact case in #85), a selected model listed second, the no-models message in the status region, no suffix with a single model, and a stale status after a failed choice. Each was verified by a named mutation that now fails. The rest are recorded in the test report.
- **Problems / adjustment:**
  - The first frontend run after `npm ci` had one failure whose name was not captured. Thirteen later runs passed, 8 of them under 4× parallel load, so it is recorded as an unidentified flake.
  - The task list's guard tests all started from a saved key. The core case of #85, a fresh instance, was therefore covered only by the live check until the review test was added. Next time, the plan will name the starting state (saved or not) for each test of a stateful guard.

## 2026-11-08 — `save-model-after-test` (#85): merge, cleanup, and rebuilding the user's instance (Claude Code, Opus 5.5)

- **Prompts** (translated from Chinese): "Approved. Open the PR and merge, with auto-merge." Then: "Has it merged?" Then: "OK, back up first, then rebuild 8800." Then: "OK, delete the old image and the old backup volume."
- **Outcome:**
  - Claude archived the change (`2026-11-08-save-model-after-test`; `model-settings` gained 1 requirement and changed 1) and pushed the branch. It opened PR #86 with `Closes #85` and turned on auto-merge (merge method). The PR merged after 8 of 8 checks passed (`d034789`). The issue closed, and the board moved it to Done on its own.
  - Claude removed the review container, its volume, two review images, the launch configurations, both worktrees, and the local and remote branch.
  - Claude rebuilt the user's instance on port 8800 from a clean checkout of `d034789`:
    - The smoke script passed 12 of 12.
    - The volume was backed up to `catchup-e2e-bak-f832bb4`. Its checksum matched, and its integrity check passed: 4 sources, 174 items, 7 digests, 10 runs.
    - The new container reuses the volume, and the secret was passed from the old container without being shown.
    - The model, sources, digests, and preferences were unchanged, and the new key hint was in the served page.
    - The old container stays stopped for rollback. No migration was needed, because the merge changed no backend code.
  - On the user's request, Claude deleted the older rollback image and backup volume.
- **Problems / adjustment:** The first backup copy failed, because the image runs as a non-root user. Claude reran it as root. Opening the copy read-only failed because the database uses WAL, so the integrity check used SQLite's `immutable=1`.

## 2026-11-09 — `pin-fetch-connections` (#68): plan (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): "Which issue next?" After Claude recommended #68, then #13, then #71/#72, then #14/#10: "OK, in your order, #68 first." After the plan: "OK, commit the plan, then start running Droid."
- **Outcome:**
  - Claude read `safe_fetch`, its callers, its tests and `conftest.py`, the `source-management` spec, and the residual-risk note in the first design. All fetches that user content can steer go through `safe_fetch`. YouTube captions, the X API client, and the model client are out of scope.
  - Claude chose the lean path. The change touches one module.
  - Before writing the plan, Claude probed `httpx` 0.28.1, `httpcore` 1.0.9, and `respx` 0.23.1 without network access. The probe used loopback sockets and fakes. It found:
    - the network backend can be replaced only through a private attribute of the transport's pool;
    - TLS keeps the host name when the connection goes to an IP;
    - a `FetchError` raised in the backend comes out unchanged;
    - a raw `OSError` raised by an override is not mapped to an `httpx` error;
    - `respx` intercepts before the backend, so the existing tests cannot test the fix.
  - The plan has these parts:
    - a proposal;
    - a `source-management` delta: one modified requirement and one new scenario;
    - design D1–D4: a connect-time check in an `httpcore` backend, one shared address rule, the wiring, and the test seams;
    - two task groups, test first.
  - D-027 records the decision.
  - D-023 fresh-eyes check: a sub-agent that saw only the plan and the code built a throwaway prototype of D1–D3 and the tests outside the repository. With the prototype, the full suite passed 890 tests, and mutations M1–M5 failed the tests the plan named. It confirmed every library claim in the design. It found 7 problems:
    - the fake connection had no default behavior, so three tests would fail from a mock error before the change;
    - no test checked that certificates are still verified, so `verify=False` would pass every test;
    - one test's expected failure reason was wrong;
    - two mutation entries were incomplete;
    - a check step built the frontend for a backend test that does not need it;
    - mixed answers at connect time had no test;
    - one file count in the design was wrong.

    Claude confirmed each problem against the code or with a probe. It folded all 7 into the plan: a default fake that raises `OSError`, a certificate check in the TLS test with mutation M7, a seventh test for mixed answers, and corrected wording. A NAT64 answer at connect time stays untested as marginal.
- **Problems / adjustment:** The project's `openspec-propose` skill did not load in this session, so Claude followed the same steps with the OpenSpec CLI directly.

## 2026-11-09 — `pin-fetch-connections` (#68): implementation (Factory Droid, GPT-6.1 Sol)

- **Session:** `b593dcba-83c0-4be2-8411-e70e247a996b` (run 1; 171 turns, about 7 minutes).
- **Prompt excerpt:** "Implement OpenSpec change pin-fetch-connections using the openspec-apply-change skill. Work through openspec/changes/pin-fetch-connections/tasks.md in order and check off each task only after its verification passes. Do not edit proposal.md, design.md, or the spec deltas. Commit after each task group. If a task is blocked or the plan looks wrong, stop and report instead of improvising." Also: "When you run the OpenSpec CLI, prefix it with DO_NOT_TRACK=1. Run backend commands with Python 3.12, as Docker does (for example UV_PYTHON=3.12 uv run pytest). Do not use the real network in tests or probes."
- **Outcome:** Used `openspec-apply-change`, `tdd`, and `diagnosing-bugs`. A fresh read-only Droid preflight saw only code and tasks and found no concrete contradictions; network-free probes checked the installed libraries' error mapping, private backend wiring, `FetchError` propagation, and `respx` interception. All seven new tests failed before implementation for their specified reasons, while all 51 existing fetch tests passed unchanged. Added the shared address rule, connect-time checking/fallback through `httpcore.SyncBackend`, and client factory. Group 1 was committed as `933a98c`. Updated only the Fetching line in the technical spec, plus required process evidence and verified task checkboxes; proposal, design, spec deltas, callers, dependencies, frontend, and extension were not changed.
- **Diagnosis:** Ranked hypotheses were (1) unchecked hostname delegation, (2) a faulty pre-request address rule, and (3) exception translation hiding refusals. The tests and probes confirmed (1) and rejected (2) and (3): the default backend received the hostname after the address check, leaving its later DNS answer unchecked.
- **Validation:** Python 3.12.13 backend suite **892 passed**, fetch suite **58 passed**, all seven required mutations failed their named tests and were restored, strict OpenSpec validation passed with `DO_NOT_TRACK=1`, and the local Docker build/smoke passed **12/12 checks**. Tests and probes made no external network requests or real sleeps. The scenario mapping, actual commands, mutation results, and unperformed public-network live check are in `test-report-pin-fetch-connections.md`; the coverage summary records counts without a new percentage claim.
- **Problems / adjustment:** The first mutation harness patch lost indentation and failed collection; a later inverse patch matched the shared helper instead of the backend and caused recursion in subsequent runs. Corrected only the harness anchors, observed a green baseline, and reran all seven mutations with exact source comparison after every restoration. These invalid attempts are recorded, not counted as mutation evidence. No task-plan change or production workaround was needed. Dependencies installed entirely from the local cache. Claude Code's independent review and public-feed live check remain for review; no user instance was touched.

## 2026-11-09 — `pin-fetch-connections` (#68): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompt** (translated from Chinese): "OK, commit the plan, then start running Droid." The review follows the D-016 and D-023 steps in `AGENTS.md`.
- **Outcome:**
  - **Bugs.** `/code-review` (high) found no real defect and raised 5 findings:
    - the private wiring would fail open if `httpx` renamed the attribute;
    - an `assert` that `python -O` removes;
    - the last connect error hides an earlier timeout;
    - each answer gets the full connect timeout, as before the change;
    - a duplicated test helper.

    Claude checked each one. All are recorded, not fixed.
  - **Spec.** An independent spec reviewer, which had not seen the design discussion, checked the diff against the spec delta, D1–D4, and the tasks. It found no missing or wrong behavior. It ran M1–M7 (all killed, as the test report says) and 28 mutations of its own. Four survivors were real test gaps:
    - checking one DNS answer but connecting to a later one;
    - trying the next answer after a refusal;
    - passing the connect timeout to the connection;
    - checking the address before the fetch budget and host spacing.

    The plan had claimed that existing tests protect the last point. They did not.
  - **Checks by Claude.** Claude re-ran the backend suite (892), strict validation, the Docker build, and the smoke script (12 of 12).
  - **Live check.** Claude ran a throwaway container from the review image on port 8787, not 8800. These previews worked: Simon Willison's feed over HTTPS, the same site from an `http://` address that redirects, and a WordPress feed found from its home page. `http://127.0.0.1/` and `http://localhost:8000/` were refused as not allowed. The container logs had no errors.
  - **Review commit.** Claude added 3 tests (about 40 lines) for the four gaps. Each was verified by a named mutation that now fails (A20, A21, A12, A9, A26). Claude also corrected the false claim in `design.md` and added a review section to the test report.
- **Problems / adjustment:**
  - At first, Claude expected the rebinding test to kill "check one answer, connect to a later one". Running the mutation showed that it does not: the test's fake DNS has only two phases. A three-phase test now covers it.
  - Next time, a plan that names a security invariant ("connect only to the checked address") will include a test that tells the checked lookup apart from any later lookup.
- **Merge decision** (2026-11-12, translated from Chinese): "Approved; turn on auto-merge; add it." "Add it" refers to the runtime check that Claude had offered and advised against. On the user's decision, Claude added it in its review commit, about 3 source lines and one test, verified by mutation G1. This is an exception to D-023, recorded in D-027 and in the test report.

## 2026-11-12 — `pin-fetch-connections` (#68): merge, rebuilding the user's instance, and cleanup (Claude Code, Opus 5.5)

- **Prompts** (translated from Chinese): "Continue." Then: "OK, rebuild 8800." Then: "OK, delete the old rollback, then start on #13."
- **Outcome:**
  - PR #87 merged by auto-merge after 8 of 8 checks (`064d3a9`). The issue closed, and the board moved it to Done on its own. Claude removed the review worktree and both copies of the branch.
  - Claude rebuilt port 8800 from a clean checkout of `064d3a9`:
    - the smoke script passed 12 of 12;
    - the volume was backed up to `catchup-e2e-bak-d034789`, with a matching checksum and a passing integrity check;
    - the secret was passed from the old container without being shown.
  - Claude verified the rebuilt instance:
    - the model, sources, digests, and preferences were unchanged;
    - a preview of a feed not yet added worked over HTTPS and through an `http://` redirect, and saved nothing;
    - `http://127.0.0.1/` was refused.
  - On the user's request, Claude deleted the superseded rollback: the stopped container, its image, and its backup volume.
- **Problems / adjustment:** After the first "Continue.", the auto-mode permission check refused the command that stops 8800, because the message did not clearly approve a rebuild. Nothing had run. Claude asked, and the user approved the rebuild explicitly.

## 2026-11-13 — Clean-install test and `fix-install-guide` plan (#13) (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese): "OK, start running the install test." The user had first asked why so much would be downloaded, and confirmed that everything would be deleted afterwards. After the findings: "Go with all your recommendations, write the plan." After the plan: "OK, commit the plan, then start running Droid."
- **Outcome:**
  - **Install test.** A fresh sub-agent followed only the README:
    - a source build with Docker Compose on the host;
    - the development setup on a clean `debian:12` container with its Python 3.11;
    - the README's backup and restore commands.

    The published `latest` image was checked from registry metadata only, to save about 420 MB.
  - **Results.** The app installed and ran both ways. The agent found 1 blocker, 3 major problems, and 6 minor ones:
    - the tests cannot run on Python 3.11;
    - the frontend gives a 404 until the backend restarts;
    - the default image is v0.1.0, and a source build was tagged as the published `latest`;
    - restore fails on its own.

    Claude checked the code behind the blocker and the 404, opened the instance in a browser (the first-run screen was correct), and deleted every resource the test created.
  - **Plan.** Before planning, Claude probed Docker Compose and uv locally, without downloads:
    - `COMPOSE_FILE` is read from `.env`;
    - an override tags only its own image name;
    - `docker compose create` creates the volume;
    - `up --build` with no build section silently reuses a local tag;
    - `uv lock` after raising `requires-python` removes only `tomli`.

    The plan has a proposal, a `local-deployment` delta (2 added requirements, 8 scenarios), design D1–D8, and three task groups. D-028 records the decisions. The v0.2.0 tag waits for the user's confirmation after the merge.
- **Problems / adjustment:**
  - The sub-agent could not write its report file, so Claude saved the report from its message.
  - A console error about the service worker also appeared on 8800, so Claude traced it to the in-app browser and did not count it.
  - Claude's first draft of the design said that `up --build` without a build section warns. A probe showed that it does not, and the risk text now says so.
  - D-023 fresh-eyes check. A sub-agent that saw only the plan and the code re-probed Compose and the lock refreshes in throwaway copies, and removed everything it created afterwards. It found 10 problems:
    - the expected `uv.lock` diff was incomplete, and "offline fails" holds only with an empty cache;
    - setting `HOME` and `DOCKER_CONFIG` on one line expands to the wrong path, and the README blocks contain single quotes, so `bash -c` cannot wrap them;
    - Docker builds still resolve base image tags online;
    - a source-build restore on a new machine needs a clone, because `create` builds the image;
    - checking a preference value cannot show that the restore emptied the volume first;
    - this machine's default Node.js (v20.19.0) is below the new minimum;
    - the README task left out three design points, and two spec requirements had no test;
    - several checks were brittle: hard-wrapped text, a `umask` count, and `ls -l` modes on macOS;
    - the order of the version bump and the lock refresh;
    - the plan must be committed before Droid starts.

    Claude confirmed each one against the code or the probe output and folded all 10 into the plan. Changes include a block-file runner, a marker file, `npm` under Node 22, `stat` modes, and a clone for new-machine source restores.
  - **Droid run 1 stopped in task 3.1** (session `5cd1f291-2e10-4652-930a-0bde79bc8df3`). Groups 1 and 2 were committed. In 3.1, both `.env` commands passed. The run then stopped for two reasons:
    - **The plan's network rule was incomplete.** It allowed only base-image tag resolution during Docker builds. Droid checked this with a `--network none` build, which failed: after the version bump, the Dockerfile's `npm ci` needs the npm registry and `uv sync` needs PyPI for `hatchling`. Earlier builds had used the network the same way, unnoticed. Droid stopped and reported instead of working around it. This was an error in Claude's plan.
    - **A deletion was refused.** Droid's cleanup of its temporary directory needed more than `--auto medium`, so the run ended.

    Claude deleted the temporary directory and confirmed that no Compose container, volume, network, or `catchup:local` image was left. The 8800 instance was not touched.
  - **Adjustment.** Claude told the user about the extra downloads (the frontend packages, about 108 MB unpacked, and `hatchling`). The user approved: "OK, make the changes as you said, then continue running Droid." Claude kept `--auto medium`, because a higher level would also allow pushing. In `tasks.md`:
    - Docker builds may reach Docker Hub, GHCR, PyPI, and the npm registry;
    - Droid deletes nothing except with `docker compose down -v`, and lists what is left for Claude to remove at review;
    - the new-machine restore check keeps the image. The missing-image path is covered by the design probe and the review re-run.

    The design's Context now names the build downloads. Droid then resumed the same session.

## 2026-11-13, `fix-install-guide` (#13): implementation (Factory Droid, GPT-6.1 Sol)

- **Session:** `5cd1f291-2e10-4652-930a-0bde79bc8df3`. Run 1 stopped in task 3.1 after about 5 minutes. The resumed run took 154 turns and about 5.5 minutes.
- **Prompt excerpts:** "Implement OpenSpec change fix-install-guide using the openspec-apply-change skill. Work through openspec/changes/fix-install-guide/tasks.md in order and check off each task only after its verification passes." Also: "Do not edit proposal.md, design.md, or the spec deltas. Commit after each task group." The resume prompt said: "Continue with task 3.1 from the start, with a new clone of the branch at its current head, then do task 3.2" and "Docker builds may now reach Docker Hub, GHCR, PyPI, and the npm registry; build normally, without an offline build first."
- **Workflow and outcome:** Used `openspec-apply-change`, `tdd`, and `diagnosing-bugs`. Added configuration tests and observed all three fail on the expected assertions before changing metadata. Updated Python minimum, version fields, locks, and Compose files in `c61386f`. Added six failing README checks plus the already-passing CI Node-major guard, then fixed only the two installation sections and the User-Agent example in `36608fd`. Locks refreshed offline, with only the allowed changes. No application code, dependency ranges, Dockerfile, CI, or spec planning artifacts were edited.
- **Diagnosis:** Ranked metadata/instruction drift first, dependency incompatibility second, and an application defect third. The observed failures and passing suites after metadata/documentation-only changes confirmed drift. A temporary lock-comparison checker initially removed compatible cp311-abi3 wheels from its expected data; correcting the checker confirmed the actual lock diff was allowed.
- **Earlier stop:** Task 3.1's offline Docker preflight failed because the original plan allowed base-image lookup but not dependency downloads needed by `npm ci` and `hatchling`. Droid stopped rather than enabling unapproved networking. Cleanup was then refused by the permission gate. Claude Code removed the earlier temporary directory and committed the network/cleanup correction in `ce01211`; Droid did not edit the plan.
- **Resumed verification:** Started 3.1 again from a fresh local clone of `ce01211`, with an isolated home and `readme-check` Compose project. Exact README blocks ran in separate shells. Both secrets were private and silent; source build left the published tag untouched; health matched; backup/restore recovered the preference and removed visible/hidden post-backup markers; the new-volume restore passed while keeping the image as instructed. Frontend-before-backend startup returned 200 HTML. One extra post-stop port-bind assertion was overstrict for TCP TIME_WAIT; shutdown logs, process exit, and a refused connection confirmed the backend was stopped, without changing application code.
- **Final checks:** Python 3.12.13; local npm under Node v22.17.1. Backend **906 passed**, frontend **281 passed** plus production build, extension **114 passed**, strict OpenSpec validation passed, and the existing Docker smoke script passed all **12** checks. Non-Docker installs used caches, with no external networking in tests. The report maps all eight scenarios and explicitly leaves the clean Debian/minimum-version review re-run unperformed.
- **Cleanup handoff:** Brought down only the `readme-check` project with `docker compose down -v` and stopped the temporary backend. The existing smoke script cleaned up its own resources. No manual host-file or image deletion was attempted in the resumed run. Full paths for the retained temporary directories and generated checkout files, plus both local image tags/IDs, are in `test-report-fix-install-guide.md`. Protected resources were untouched; no push, release tag, or publication was performed.

## 2026-11-14 — `fix-install-guide` (#13): review of the implementation and the fix-round plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese): before the review, about the downloads for the clean re-run: "Yes, delete it all after testing." After the findings and Claude's fix plan: "Yes."
- **Outcome:**
  - **Claude's checks.** Claude removed what Droid had listed for removal: the temporary directory and the `catchup:local` image. Then:
    - the Docker smoke script passed 12 of 12;
    - the backend suite passed 906;
    - strict validation passed.

    `/code-review` (high) reported 8 findings. Claude confirmed three by probe:
    - a failed backup truncates the previous backup to 0 bytes and keeps its old mode;
    - an empty archive fails in `tarfile` only after the restore has emptied the volume;
    - appending a line to a `.env` without a final newline merges it into the secret.
  - **Spec review.** An independent sub-agent checked the diff against the plan, using stub commands and no Docker. It found 15 items. Of its 44 mutations of the new tests, 23 were caught and 21 survived. The survivors are text checks that do not look at the command blocks.
  - **Clean-install re-run.** A fresh sub-agent followed only the new README, on `debian:12` with Node.js 22.12.0 and with Docker on the host. It ran the restore in a new shell and the new-machine restore with neither the image nor the volume present. It found:
    - **a blocker:** with no `.python-version`, uv downloaded Python 3.15.2. `pydantic-core` has no wheel for 3.15, so `uv sync` failed;
    - **major:** the development secret was empty when `python3` was missing. The restore wiped the volume and started CatchUp empty when the backup was missing. "Make a backup first" overwrote the backup to restore.
    - **minor:** among others, a health check right after `up -d` failed, and a misleading "pull access denied" message appeared.

    Everything it created was removed.
  - **Classification (D-023).**
    - **Defects:** the data-loss paths in backup and restore, the Python choice, the empty or replaced secret, `--wait`, the pull message, the `COMPOSE_FILE` append, and the order of the note for existing users.
    - **Plan errors (Claude's):** D1 said uv fetches 3.12. Every check had set `UV_PYTHON=3.12`, which hid the problem. Task 3.1 ran only success paths. The design gave wrong lock-diff numbers.
    - **Recorded, not fixed:** the text-only test gaps.
    - **Rejected:** a concern about `docs/alpha-release.md`. It points to the alpha commit, whose `compose.yaml` still has `build: .`.
  - **Fix plan.** Claude added `.python-version` 3.12 and moved secrets to `openssl` with `set -C`. Backups get timestamped files, written through a `.partial` file. The restore checks the whole archive with `tarfile.data_filter` before it stops or empties anything. All blocks use `set -e` subshells and `up -d --wait`, and the override gets `pull_policy: never`. The plan has 3 new scenarios and task group 4. Before the plan, Claude probed `pull_policy` with a throwaway `FROM scratch` image. With `never`, a missing image is built without a pull attempt. With `build`, the image is rebuilt on every `create`.
- **Problems / adjustment:**
  - The clean re-run sub-agent broke two rules. During the failing `uv sync`, `maturin` downloaded a Rust toolchain into the throwaway container, which was not an approved download. The agent also sent one read-only health request to the user's 8800 instance. Claude reported both to the user. The container was deleted, and nothing on 8800 changed.
  - A sub-agent's probes found the Python problem that Claude's own probes had not shown, because they had always set `UV_PYTHON=3.12`.
  - **D-023 fresh-eyes check of group 4.** A sub-agent that saw only the plan and the code built the planned blocks and ran them against a throwaway Compose project from the local image, offline, in bash, zsh, and dash. It removed everything it created afterwards. It found 12 problems. The most serious was that the planned archive check let some truncated backups through. A cut inside the second member's header read as a shorter valid archive, so the restore emptied the volume and started CatchUp empty, with exit 0. Claude reproduced it: 43 of 2899 cut lengths passed the plain stream check, and none passed the corrected check, which reads the gzip stream to its end. Other problems:
    - with `COMPOSE_PROJECT_NAME` set, Compose finds the project from any directory, so a block needs `docker compose config -q` first;
    - three existing assertions contradicted the new design;
    - task 4.3 cloned the branch before anything said to commit;
    - task 4.3.1 could not show the effect of `.python-version` on this Mac without a download;
    - `#` comment lines and `!` inside double quotes break blocks pasted into interactive zsh or bash;
    - one planned check already passed;
    - two markers were not named;
    - the `COMPOSE_FILE` lines needed their own block, and could create a 644 `.env` without a secret;
    - the recovery note conflicted with the spec;
    - there were wording problems, and `openssl` was missing from the prerequisites.

    Claude folded all 12 into the design and the tasks.

## 2026-11-14, `fix-install-guide` (#13): fix round 1 (Factory Droid; model identifier unavailable)

- **Session:** `5cd1f291-2e10-4652-930a-0bde79bc8df3`, resumed (the implementation's session). 268 turns, about 13 minutes.
- **Prompt (faithful excerpt):** Implement the revised tasks 4.1–4.4 in order, test-first with the tdd skill. Check off tasks only after their verification passes; commit 4.1/4.2 before 4.3, and commit after group 4. Do not edit the proposal, design, or spec deltas. Never send requests to port 8800; retain temporary files and images for review cleanup.
- **Classification and diagnosis:** This round addresses real behavior defects and errors in the earlier plan, not the recorded marginal text-test survivors. Ranked causes: unsafe shell ordering, unconstrained uv interpreter selection, then wrong Compose lifecycle assumptions. The revised tests and live probes confirmed those causes. Re-derived secret creation and backup/restore commands from their invariants instead of layering patches over unsafe ordering; no application code changed.
- **Test first:** Replaced the three contradictory assertions, added block-local tests, and observed **11 assertion failures, 10 passes** before implementation. Guards mark already-correct masks, CI Node major, and paste safety. Added the Python pin and pull policy; rewrote only the approved README sections. A new test regex initially missed the valid `.env)` terminator; corrected the checker. All **21 installation cases**, **917 backend tests**, and **114 extension tests** passed before committing 4.1/4.2 as `1374516`.
- **Committed re-run:** Two fresh local clones of `1374516`, raw blocks saved and run in separate shells with isolated HOME. Without `UV_PYTHON`, install/run used **3.12.13**; an offline dry-run without the pin selected **3.14.6**. Both secret paths were private/silent, refused repeats unchanged, and made no file without OpenSSL. COMPOSE_FILE setup refused a missing environment, was idempotent, and preserved a non-newline-terminated file. Immediate health after `--wait` passed.
- **Failure and recovery checks:** Two timestamped backups were mode 600 in a mode-700 directory. Wrong-directory backup failures with and without a project variable preserved both hashes. Missing and half-length archives left the service running with preferences and markers unchanged. The exact README validator rejected **all 2,391 truncated lengths** and accepted the full archive in one network-disabled container. Making a third backup did not overwrite the first two; restoring the first recovered its preferences and removed visible/hidden markers. New-machine restore refused populated data without stopping the service; after `down -v`, the second clone restored correctly, without a pull-denied message or rebuild.
- **Final verification:** Python **3.12.13**, local npm under Node **22.17.1**. Backend **917 passed**, frontend **281 passed** plus build, extension **114 passed**, strict OpenSpec validation and all **12 Docker smoke checks** passed. No external networking in tests. Report updated with all eleven scenarios, actual hashes/results, and placeholders replacing old absolute paths. An initial report path-scan also caught a non-path slash-separated phrase; it was rewritten before saving. No further clean-Debian/exact-minimum run was performed by Droid after the fixes.
- **Handoff:** Both readme-check installations are down, and no development backend was started. The existing smoke script cleaned up its resources. No manual host-file/directory/image deletion, no port-8800 request, no protected-resource changes, and no prune/push/release occurred. Temporary verification helpers and fixtures remain under one temporary root, with both local images, for Claude Code to remove using the full paths in the final message. No planning artifact was edited; task checkboxes were updated only after verification.

## 2026-11-14 — `fix-install-guide` (#13): review of fix round 1 and the plan for fix round 2 (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese): the user approved the second fix round with "Yes, do it as the second Droid fix round."
- **Outcome:**
  - **Claude's checks.** Claude removed what Droid had listed for removal: the temporary directories and the `catchup:local` image. Then the backend suite passed 917, strict validation passed, and the Docker smoke script passed 12 of 12. `/code-review` (high) on the round's diff reported 8 minor findings. Among them: the development secret command hides a missing `.env.example`, nothing says what to do with a leftover `.partial` file, and the README says both that Python need not be installed and that `python3` must be.
  - **Spec review.** An independent sub-agent checked the round's diff against the plan with stub commands, in bash 3.2, zsh 5.9, dash, and a simulated interactive zsh paste. It found no defect in the changed blocks. The README's archive check rejected every cut length of two real archives. Mutations of the new tests left five meaningful gaps: the secret blocks' `&&` and single `>` redirect, the `COMPOSE_FILE` block's `>>`, the subshell parentheses, the backup step order, and identical archive checks in both restore blocks.
  - **Clean-install re-run.** A fresh sub-agent followed only the README, on `debian:12` (with `UV_PYTHON` unset) and with Docker on the host. Every documented step worked: uv chose Python 3.12.16, 917 backend and 281 frontend tests passed, the secret was written once, backups never replaced each other, and every damaged backup was refused before anything stopped. It found two major problems, which Claude reproduced with probes:
    - **A rebuild breaks the backup.** With Docker Desktop's containerd image store, a rebuild with no source changes gives `catchup:local` a new ID and removes the old one. The running container still names the old ID, so the backup stopped CatchUp and then failed with "No such image". Probe: after a no-change rebuild of a throwaway image, the old ID was gone, and the image name from `{{.Config.Image}}` still worked.
    - **A subdirectory switches to the published image.** From `backend/`, Compose finds `../compose.yaml` but does not read `COMPOSE_FILE` from `../.env`. `docker compose config -q` still passes, so a block's final start would replace a source build with the published image. Probe with a dummy project: the root resolved `catchup:local`, the subdirectory resolved the published name.

    It also found minor problems: no backup before an upgrade, the wrong order for existing source-build users, missing `curl`, `ca-certificates`, and `apt update` on a minimal Debian, a raw traceback for a rejected backup, no commands for the new-machine file modes, and the published start command placed before the source-build step.
  - **Classification (D-023).** The two major problems and the unclear error after `docker compose down` are defects in behavior, so a second Droid round is allowed. It is the last one. Recorded, not fixed: editing the tracked `compose.yaml` to expose CatchUp, `[ -s .env ]` checking only that the file is not empty, a `create` in the new-machine block that can recreate a stopped container after `.env` changed, identical-archive-check tests, wording nits, and two overstated lines in the test report.
  - **Fix plan.** Because round 1 had already patched the backup and restore blocks, Claude re-derived them from five invariants (design D5): run only in the installation directory, use names that survive a rebuild, check before changing anything, fail safe, and paste safely. Each block now starts with a check for `compose.yaml` and `.env` in the current directory, stops with a message when there is no container, and uses `{{.Config.Image}}`. The backup finds its names before it stops CatchUp. The plan adds two scenarios, "Backup after a rebuild" and "Commands outside the installation directory", and task group 5. Task 5.3 runs the changed blocks with Docker on this Mac only, including a rebuild followed by a backup, every data block from a subdirectory, and the upgrade of a checkout from before this change.
- **Problems / adjustment:**
  - **D-023 fresh-eyes check of group 5.** A sub-agent that saw only the plan and the code rebuilt the 5.1 checks on a README copy written from the design. It ran the planned blocks with a stub `docker` in bash, zsh, dash, and interactive bash and zsh, and probed Compose and git with a throwaway image and project. It found no blocker, three problems that needed fixing, and five nits. Claude checked each one and folded seven into the plan:
    - comparing the secret and `COMPOSE_FILE` blocks after collapsing whitespace missed line-break mutations that change their meaning. Joining `set -C` with the next line still matched, but wrote an empty secret. The tasks now compare the blocks line by line;
    - in task 5.3, backups A and B held the same preference, so the check after `docker compose down` could not fail. Each backup now gets its own value, with a marker;
    - the network rule did not cover the builds in group 5, so Droid might have stopped or tried an offline build. The builds may now use the four registries;
    - with a bind mount at `/data`, the volume name is empty, and the backup would fail only after stopping CatchUp. The blocks now stop first with a message, and the README says they work only with the named volume;
    - smaller fixes: the order check on the existing-users note, two contradictions in the design's wording, and a deletion rule that named an unused project.

    Rejected: the uncommitted session line in `ai-usage-log.md`. Claude added it, and it is part of this plan commit. Recorded, not fixed: the source upgrade block, run from a subdirectory, still switches to the published image. The README warns about this in its text.

## 2026-11-14, `fix-install-guide` (#13): fix round 2 (Factory Droid, GPT-6.1 Sol)

- **Session:** `5cd1f291-2e10-4652-930a-0bde79bc8df3`, resumed. 406 turns, about 15 minutes.
- **Prompt excerpt:** "Continue OpenSpec change fix-install-guide with fix round 2: task group 5 in openspec/changes/fix-install-guide/tasks.md (plan commit 6bce12a)." Also: "Work test-first with the tdd skill: write the 5.1 tests and watch them fail, then make the 5.2 changes." The prompt, written by Claude Code, required a commit before 5.3 and after group 5, no edits to proposal/design/spec deltas, restricted build networking, no removal except the named projects' Compose down commands, no protected-resource/port-8800 access, and no prune/push/tag/release.
- **Context and diagnosis:** Re-read the revised design and spec, especially the review findings and D5 invariants I1–I5. Ranked causes: stale image IDs after a rebuild; parent-directory Compose discovery without the source override; successful but empty container lookup after `down`. Predictions were that a configured image name, explicit current-directory guard, and non-empty container/volume checks would preserve backups and refuse unsafe contexts. The tests and live checks confirmed those causes. This last round implements the approved behavior defects/plan corrections, not the recorded marginal survivors.
- **Test first / commit:** At the agreed file-reading seam, replaced broad secret/config checks with line-by-line expected commands, changed block selectors to unique commands, checked subshells and the full D5 order, and added the private-file/prerequisite/upgrade checks. Observed **8 failed, 17 passed** before README edits, all assertion failures. Guards identify already-passing Docker-secret/config/subshell cases. Re-derived all three data blocks from D5, preserving the one-line Python commands exactly; changed only the two approved README sections, without changing headings. Then **25 installation cases**, **921 backend tests**, **114 extension tests** under Node 22.17.1, and strict validation passed. Committed 5.1/5.2 as **`e6c05e5`** before cloning.
- **Live checks:** Three fresh local clones; raw blocks saved separately and run in new shells with isolated homes. Development secret refused a missing example, preserved all defaults, was silent/private, refused repeats unchanged, and wrote nothing without OpenSSL. Docker used the containerd image store. A no-change rebuild really removed the old image ID while the container still named it; backup B nevertheless succeeded by configured image name. Restoring A recovered its complete preference response and removed visible/hidden markers. Six subdirectory attempts (three blocks, project variable set/unset) refused before changing service, image, data, or backup files. After `down`, backup/restore gave the clear no-container message; after `create`, restore B reused the volume and recovered B rather than A or the third state.
- **New machine / legacy upgrade:** In an empty second home, the new private-files block changed copied `.env` from 644 to 600 and made the backups directory 700. New-machine restore recovered A, then was brought down with its volume. The third clone started at `064d3a9`; its old source build intentionally created the published-name local tag. Backup, local fast-forward `git pull`, COMPOSE_FILE setup, then build succeeded, switched to `catchup:local`, and preserved all preferences. Both named projects were brought down with volumes; no development backend was started. The legacy local tag is retained for review, not removed.
- **Problems / adjustment:** The temporary extractor initially matched both source-start blocks; selecting the standalone command fixed that before a start ran. Full container inspections initially saved generated test environment values in private temporary logs. Redacted the runtime environments in all **24** such logs, scanned evidence logs to confirm no generated secret values remained, and changed the helper to request only safe fields. No secret value was printed. No README command failed unexpectedly, so no additional README commit/reclone cycle was needed.
- **Final checks and handoff:** Backend **921 passed**, frontend **281 passed** plus build, extension **114 passed**, strict OpenSpec validation and all **12** existing Docker smoke checks passed. Local Python **3.12.13**, Node **22.17.1**, npm **10.9.2**. Tests offline; Docker builds used the approved allowance. No Debian/exact-minimum rerun this round. Report now maps all **13 scenarios**, records actual image/container IDs, hashes and results, and uses placeholders for every local path. Verification trees, homes, fixtures, helpers/logs, and the three image tags remain for Claude Code cleanup, with full paths in the final message. Only the required task checkboxes changed in planning files.

## 2026-11-14 — `fix-install-guide` (#13): review of fix round 2 (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese): while Droid ran, the user said, "OK, we'll talk once Droid finishes."
- **Outcome:**
  - **Claude's checks.** Claude removed what Droid had listed: the temporary tree and `catchup:local`. It kept a copy of the evidence without secrets. Then it ran the README's `docker image rm ghcr.io/zhuoang2/catchup:latest` on the tag that task 5.3 item 8 had built. Before that, it checked that the tag carried the `readme-old` Compose label and no release labels. The command exited 0. The backend suite passed 921, strict validation passed, and a new image passed the Docker smoke script 12 of 12. Claude's own mutation showed that a backup path inside the checkout passed every test.
    `/code-review` (high) on the round's diff reported 9 findings. Among them:
    - the no-container message, which leads `docker run` users to an empty backup;
    - the unguarded source upgrade block;
    - guard tests that check only prefixes;
    - the untested `backup=` line;
    - the report's mapping;
    - Droid's log entry, which attributes Claude's prompt to the user.
  - **Spec review.** An independent sub-agent found that the README met every requirement of the round, with no extra behavior. 195 stub runs of the changed blocks, in five shell modes, all matched the design. Of 63 mutations, 48 were caught and 15 survived. The 8 that mattered were:
    - each guard without its `exit 1`. A stub run showed that a backup from `backend/` then ran through to the final start;
    - the `backup=` line moved after the stop, which let a backup replace an earlier one;
    - the deletion of prose: the subdirectory warning, the published-image-only note, and the two notes to back up first.

    It also found that the report's mapping for "Backup after a rebuild" cited a backup made before an upgrade.
  - **Targeted re-run.** A fresh sub-agent followed only the README with Docker on this Mac. All six scenarios passed:
    - a no-change rebuild, then a backup. The old image ID was gone, and the backup still worked;
    - a restore after the rebuild;
    - the three data blocks from `backend/`;
    - `docker compose down`, then the suggested `create` and a restore;
    - the documented upgrade of a checkout at `064d3a9`.

    From the text, it found that a user who started CatchUp with the README's `docker run` command would get "run docker compose create" from the backup. That command creates a new, empty volume, so the backup would archive nothing. Claude confirmed with a probe that Compose does not see a `docker run` container and that `create` then adds a second volume. The round's new message had introduced this path.
  - **Classification (D-023).** No new Droid round. Fixed in Claude's review commit, with 46 lines added and 14 removed in the README and the tests. That is above D-023's guideline of about 30 lines, so Claude asked the user before committing. The user replied (translated from Chinese): "Yes, commit it as you said." The fixes:
    - the no-container message now names the `docker compose down` case, and the text says the blocks need a Compose installation;
    - the source upgrade block gets the installation-directory guard;
    - the tests require every guard line to end with `exit 1; }`, and the `backup=` line before the stop;
    - smaller fixes: the report's mapping, a one-line apt command, and the note on what `create` leaves behind.

    13 named mutations now fail the tests; before the change, all 7 that applied passed them.
  - **Recorded, not fixed:**
    - the prose-only survivors;
    - the `chmod`/`mkdir` block run outside the installation (it still creates the backups directory), and `mkdir -m` not changing an existing directory's mode;
    - the `docker run` volume name differing from Compose's;
    - no command for backing up `.env`;
    - a no-change rebuild keeping the old container. The blocks no longer depend on its image ID.
- **Problems / adjustment:**
  - Droid's log entry said "The user required" for rules that Claude's prompt set. Claude corrected it and added the session line.
  - Claude's first mutation run after adding the upgrade guard mutated the wrong blocks. The guard's first occurrence had moved to the upgrade block. Claude fixed the indices, asserted four occurrences, and ran the mutations again. All were caught.
  - The re-run sub-agent asked why the ID of `catchup:fix-install-guide-local` changed during its run. Claude's own rebuild for the smoke check had changed it.

## 2026-11-15 — `fix-install-guide` (#13): merge, release v0.2.0, and cleanup (Claude Code, Opus 5.5)

- **Prompts** (translated from Chinese):
  - "Yes, merge it."
  - "I merged it manually."
  - "Yes, publish v0.2.0 with this draft."
  - "Yes, check the release workflow and the images."
  - "Don't rebuild for now; continue with #71/#72."
- **Outcome:**
  - **Archive and PR.** Claude archived the change as `2026-11-14-fix-install-guide` (`6be77e2`). `local-deployment` gained two requirements, and strict validation of all specs passed. The two `requirements-changes.md` rows now say the change was archived. Claude pushed the branch and opened PR #88 with "Closes #13".
  - **Merge.** The app refused to turn on auto-merge from this session, because the PR's repository did not match the session's folders. The user merged PR #88 by hand (`2f456cd`) after 8 of 8 checks passed. The issue closed, and the board moved it to Done on its own.
  - **Cleanup.** Claude removed:
    - both review worktrees;
    - the local and remote branch;
    - the `catchup:fix-install-guide-local` image;
    - the review's scratch directories.

    The 8800 instance and its rollback objects were not touched.
  - **Release.** On the user's confirmation, Claude tagged `v0.2.0` on the merge commit. It used a lightweight tag, as `v0.1.0` is. Claude then created the GitHub release, with notes that summarize the 30 pull requests since v0.1.0, the upgrade steps, and the known limitations. The release workflow succeeded in 47 seconds. One read-only check with `docker buildx imagetools inspect`, which pulls nothing, showed:
    - `0.2.0`, `0.2`, and `latest` have the same digest;
    - each is built for `linux/amd64` and `linux/arm64`;
    - each carries the revision `2f456cd` and the version `0.2.0`.
  - **8800.** It was not rebuilt. The release changes no application code, and the user chose to wait.
- **Problems / adjustment:**
  - A safety check refused `rm -rf "$SP3/$d"`, because a variable as the target could expand to `/`. Nothing ran. Claude used the form the check suggested, `"${SP3:?}/${d:?}"`.
  - Before showing the release notes, Claude checked the README's description of the extension. The draft's note on content behind a login now says that the extension saves only what is visible in the user's own tab when they press Add.

## 2026-11-15 — `fix-focus-and-result-messages` (#71, #72): plan (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): "Don't rebuild for now; continue with #71/#72." After the plan: "Yes, commit the plan and then start Droid."
- **Outcome:**
  - **One lean change.** Claude planned both issues as one lean change, because they touch the same pages.
  - **Checked against the code.** Claude checked each finding against `main` at `2f456cd`. The issues' line numbers were from 2026-11-01, and several had moved; the design lists the current ones. The project's `openspec-propose` skill was not loaded in this session, so Claude followed its steps with the OpenSpec CLI.
  - **Found while checking.** Save before a test sends an empty model, because the disabled Model select is skipped by form validation. When the second Save request fails, the stored key is not shown as saved. Disconnect also drops focus.
  - **Plan.** It has 3 new requirements with 15 scenarios, in `user-interface` and `browser-extension`, and 5 task groups. The design records D-029 and its rejected alternatives.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the plan and the code probed the plan's assumptions in the frontend's jsdom, with temporary test files that it then deleted. It found 3 blockers, 7 problems that needed fixing, and 6 nits. Claude checked each one against the code and folded all of them in:
    - **blockers:** the popup's status-line test passed with the old code, because re-appending the same node keeps its identity, so the test now also uses a `MutationObserver`. A planned test for the button while page details load could not be written, because the page shows only "Loading…" then. The list of assertions to replace named four checks on always-disabled buttons, against the plan's own rule;
    - **jsdom:** jsdom keeps focus on a disabled button, so the busy-button tests now also check that the button is not `disabled`;
    - **layout:** empty status regions still add a grid or flex gap, so a CSS rule takes them out of the layout;
    - **popup styles:** the popup's position-based selectors had to move to the new content container;
    - **missing details:** the class, icon, and role of the "not saved" note, a test setup for the Other language field, clearing the save bar on Test connection, and a duplicate alert at the old error element;
    - **missed cases:** two more places where focus fell to the page, after `model_not_configured` and while Sources repeats the preview.

## 2026-11-15, `fix-focus-and-result-messages` (#71, #72): implementation (Factory Droid, GPT-6.1 Sol for the completion run)

- **Sessions:** Claude Code started three runs. Run 1 failed at once, before a session started, because the branch was still checked out in the main checkout. Run 2 (`658e003f-400e-4c85-980a-d6381cbf45c4`, 31 turns, about 33 seconds) stopped before editing anything: the plan's deletion rule forbade the cleanup trap in `scripts/docker-smoke.sh`. Run 3 (`c139ed76-a845-40f8-9dc9-da08d1d1b415`) added a clarification that the script's own cleanup is allowed. It ran about 6 minutes, committed groups 1–4 and task 5.1, and ended at task 5.2 with "insufficient permission" for the smoke script. The resumed session took 152 turns and about 2.3 minutes for tasks 5.2 and 5.3. The excerpts below were written by Droid; Claude Code added this line and corrected the attribution at review.
- Prompt (faithful excerpt): "Implement OpenSpec change fix-focus-and-result-messages using the openspec-apply-change skill. Work through openspec/changes/fix-focus-and-result-messages/tasks.md in order and check off each task only after its verification passes. Work test-first with the tdd skill: in each group, write the tests first and watch them fail on an assertion (except the tests marked guard), then change the code. Do not edit proposal.md, design.md, or the spec deltas. Commit after each task group." The request also required Node 22, restricted network access, no manual deletion, no traffic to port 8800, and no push, tag, or release.
- Completion prompt (faithful excerpt): "Claude Code ran task 5.2 for you in this worktree at ba4e93f: 'docker build -t catchup:fix-focus-local .' passed, and 'scripts/docker-smoke.sh catchup:fix-focus-local' passed all 12 checks ... Its own cleanup left no container or volume. Do not run docker build or the smoke script again. Check off 5.2 and record in the report that Claude Code ran it ... Then do task 5.3 exactly as tasks.md says ... and commit group 5, including the 5.1 checkbox already changed in tasks.md."
- Outcome: Implemented Settings save-bar results, linked field errors and partial-save state, persistent frontend/popup status regions, focus handoffs, and guarded focusable busy controls. Groups 1–4 each committed after verification. Red runs produced **14**, **11**, **4**, and **17** assertion failures respectively; final checks passed **922 backend**, **303 frontend**, and **131 extension** tests, both builds, and strict OpenSpec validation. Claude Code supplied the successful Docker build and **12-check smoke** result at `ba4e93f`; the completion run recorded it without rerunning Docker. See `test-report-fix-focus-and-result-messages.md` for commands, guards, scenario mapping, ranked causes, and review limits.
- Problems / adjustment: Installed missing locked Node dependencies under Node 22.17.1 and created the Python 3.12.13 backend environment from the offline uv cache. Corrected an initial CSS test matcher TypeError and reran red before implementation; corrected an Element/HTMLElement test-helper type caught by the first frontend build. Droid's earlier local Docker build passed, but its smoke attempt was blocked at the configured permission level; Claude Code ran the build and smoke itself and gave Droid the results, instead of raising Droid's permissions. Real keyboard and screen-reader checks remain for review. No manual deletion, protected-resource changes, provider requests, or publication; generated paths and the local image are listed for review cleanup.

## 2026-11-15 — `fix-focus-and-result-messages` (#71, #72): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): after the review report, "Yes, make the review commit as you said." After Claude reported the larger size and the new source change, "Yes, commit at this size."
- **Outcome:**
  - **Droid runs.** Run 1 failed because Claude had left the branch checked out in the main checkout; Claude switched that checkout back to `main`. Run 2 stopped on the plan's deletion rule, which Claude had worded too broadly: it also forbade the smoke script's own cleanup. Claude clarified the rule in run 3's prompt, and fixed the wording in `tasks.md` in this commit. Run 3 ended at the smoke script, because `--auto medium` refuses its `docker rm -f` trap. Claude kept that level, built the image and ran the smoke script itself at `ba4e93f` (12 of 12, no leftovers), and resumed the session to record it and do task 5.3.
  - **Claude's checks.** Claude moved Droid's worktree into its review scratchpad. The move broke the backend's editable `.venv`, so Claude recreated it from the offline uv cache. Backend 922, frontend 303, and extension 131 tests passed, and both builds and strict validation passed.
  - **Live keyboard check.** Claude served the built frontend with a stub API (no real data, keys, or network) in its built-in browser, and used only the keyboard. Every check matched the design:
    - Home: busy Generate keeps focus and has `aria-disabled`; a second Enter sends no second request; after the first digest, focus is on run-bar Generate;
    - Settings: Save with no model names the Model field and marks the select; a missing instance secret shows once at Save; Test connection clears the save bar; Delete all X data and Disconnect put focus where the design says; empty status regions take no space;
    - Sources: the X token form stays while the preview repeats; then focus moves to the preview heading, and to the empty address field after Confirm or Cancel, with the results in the status region that was already there.
  - **`/code-review` (high)** reported 8 findings: Droid's log entry placed among the 2026-10-28 entries; the report and the log saying the user supplied Claude's smoke result; the missing session line; the `tasks.md` deletion note; an `error` state set for Save errors without a field, which never renders; the save-bar alert's icon touching its text; `aria-disabled="false"` on the idle Generate button; and the popup resetting an Add button that a new view had already replaced.
  - **Spec review.** An independent sub-agent found every requirement implemented, with no wrong behavior. Of 80 mutations, 69 were caught. Five survivors mattered:
    - the busy-Add test could not fail. It counted requests right after the second click, before the async handler would send one;
    - nothing tested that a model choice clears the save bar, that a successful Save removes an old alert, that `model_not_configured` moves focus in the run-bar layout, or that the popup status line stays attached through the X token prompt.

    It also found that a model choice cleared Test connection's field errors, such as a rejected key. No requirement asks for that; Claude confirmed it in the code.
  - **Flaky focus tests.** While Claude checked the review commit, the new Disconnect focus test failed once in four full frontend runs, and passed alone. The page moved focus in a `useEffect`. React Testing Library's `findBy*` can return after the content changes but before that effect runs, and the test then checks focus at once. A probe confirmed it: with `useEffect`, 2 of 200 runs found the text before the focus moved; with `useLayoutEffect`, none of 200 did. 12 new focus assertions in this change follow that pattern. In a browser, the effect runs right after the paint, so users were not affected.
  - **Classification (D-023).** No item needs another Droid round. Claude's review commit:
    - `chooseModel` clears only the save bar's results (one source line). A Model field error from Save cannot exist while the Model select is enabled, so no extra branch is needed;
    - the focus effects in Settings, Home, and Sources use `useLayoutEffect` (six source lines), so focus moves in the same commit as the content. This fixes all 12 assertions at the cause instead of wrapping each in `waitFor`. Claude rebuilt the frontend and repeated the keyboard checks for those three pages; all passed;
    - tests for the five survivors. The busy-Add test now waits 20 ms before counting. 7 named mutations now fail the tests;
    - this entry; Droid's entry moved to the end, with its sessions and corrected attribution; the report's attribution, mapping, and a section on these additions; the `tasks.md` deletion note.

    The test changes add about 50 lines, above D-023's guideline of about 30, and the source changes grew from one line to seven, so Claude asked the user before committing. The user replied (translated from Chinese): "Yes, commit at this size."
  - **Recorded, not fixed:**
    - the save-bar alert's icon touching its text. The old form-wide error and six other `field-error` paragraphs with an icon look the same, so it needs one fix for all of them, outside this change;
    - the unused `error` state for Save errors without a field, `aria-disabled="false"` on the idle button, and the reset of a replaced Add button. None changes what the user sees or hears;
    - the popup status line's colour changed, because the old colour came from a position-based selector that matched it by accident;
    - the marginal or equivalent mutation survivors;
    - an older Settings copy test (`selects the token and announces copy failure when clipboard is rejected`, from `cde27f3`) failed once when two test files ran in parallel, and passed three times alone. Its status region is always on the page, so `findByRole` can return before the text arrives.
- **Problems / adjustment:**
  - Claude's summary of the review proposed adding `inline-msg` to the save-bar alert. Checking the other alerts showed the gap is missing everywhere, so Claude left it for a separate fix.
  - Claude's first mutation script matched two places in `Settings.tsx`, because `save()` and `testConnection()` start with the same lines. Its count check stopped it before any change; Claude anchored the mutation on `event.preventDefault()` and ran it again.
  - Five anonymous Docker volumes created earlier that day, before the first run, and one from 2026-11-13 were not created by these runs. Claude did not delete them, because their source was unknown.

## 2026-11-16 — `fix-robots-errors-and-late-items` (#76, #70): plan (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): "Yes, start writing the lean proposal for #76 + #70." This followed Claude's suggestion to fix the two issues in parallel with the user's own source test (#14), because both are backend-only and their fixes were already decided. After reviewing the plan, the user approved it: "Yes, commit the plan and then start running Droid."
- **Outcome:**
  - **One lean change.** Claude planned both issues as one lean change, because both are small defects in the linked-page pass from the same system review.
  - **Checked against the code.** Claude checked both issues against `main` at `3b3713e`. The issue line numbers for the runner had moved; the design lists the current ones.
  - **Probe before planning.** In a scratch worktree, Claude:
    - put the planned robots rule into `robots.py` and ran the backend suite. Only `test_failed_robots_request_allows`, which pins the old rule, failed (921 passed);
    - reproduced #70. A page saved through `POST /api/captures` while the pass fetched a linked page was delivered in that run, without context;
    - added the planned id cutoff. The page then waited, and the next run read its link and delivered it with its context.
  - **Plan.**
    - Two modified requirements, in `content-collection` and `digest-generation`, with four new scenarios.
    - Three task groups, with 9 named mutations.
    - D-030 and its rejected alternatives.

    A robots.txt that cannot be read refuses its origin for the run. 4xx answers keep today's meaning: 401 and 403 refuse, the others allow. A run summarizes only items up to the highest id recorded before its pass.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the plan and the code:
    - wrote every planned test in its own scratch worktree, and checked each failure's status code;
    - applied both fixes and ran all 9 mutations: each failed its named tests;
    - checked every line reference.

    It found 2 problems and 5 notes. Claude checked each one against the code or the test setup, and folded all of them into the plan:
    - **respx:** `assert_all_called` defaults to `True`. Three tests that expect a route not to be called would have failed with a mock error after the fix;
    - **swallowed assert:** an `assert` inside a respx side effect is swallowed by the pass's `except Exception`. The late-page test now records the capture's status and checks it after the run;
    - **notes:**
      - the test rules now name both existing robots tests that change;
      - `Retry-After` must stay above 10 seconds, because the test setup makes `safe_fetch`'s sleep raise;
      - the late-page test copies the token call instead of calling a helper that seeds again, and imports `DigestItem`;
      - the proposal no longer lists a test file that no task changes, and the tasks tell Droid not to edit the decision log or the requirements table;
      - the spec says "origin" instead of "site", because robots rules are kept per scheme, host, and port.
- **Problems / adjustment:**
  - The sub-agent once ran `uv run python -c` in the main checkout's `backend/` by mistake. uv reinstalled the editable package in that checkout's `.venv`. No tracked file changed.

## 2026-11-16, `fix-robots-errors-and-late-items` (#76, #70): implementation (Factory Droid, GPT-6.1 Sol)

- **Sessions:** one Droid session, `c6ce6410-675a-4199-810c-934abfd8c519`. Run 1 (about 7.8 minutes) committed groups 1 and 2, then stopped at task 3.1, because `--auto medium` refuses `scripts/docker-smoke.sh`; Droid then removed its worktree. Claude Code built the image and ran the smoke script itself in a replacement worktree at `5d17e70`, and resumed the same session there for group 3 (168 turns, about 2.9 minutes). The excerpts below were written by Droid; Claude Code added this line and corrected the attribution at review.
- **Prompt (faithful excerpts):** "Implement OpenSpec change fix-robots-errors-and-late-items using the openspec-apply-change skill. Work through openspec/changes/fix-robots-errors-and-late-items/tasks.md in order and check off each task only after its verification passes. Work test-first with the tdd skill ... Run every named mutation, restore the code after each, and record the results ... Commit after each task group." On resumption: "Your previous run ended in task 3.1: running scripts/docker-smoke.sh needed more than --auto medium, which we keep ... Do not run docker build or the smoke script again, and do not remove the catchup:fix-robots-local image ... Run 'uv run pytest' in backend/ and 'DO_NOT_TRACK=1 openspec validate fix-robots-errors-and-late-items --strict' again, and record their real results."
- **Outcome:** Run 1 committed the robots refusal rule and README sentence in `5d22465`, then the pre-context item cutoff in `5d17e70`. Tests were written first: robots checks initially had 13 behavior failures; the late-capture check initially found two items in the first digest instead of one. All R1–R5 and L1–L4 mutations failed their named tests and were restored individually. The restored focused suites passed. The resumed full backend suite passed **938 tests in 27.80s**; strict OpenSpec validation passed. Scenario mappings, actual commands, and mutation failures are in `test-report-fix-robots-errors-and-late-items.md`.
- **Problems / adjustment:** Run 1 stopped at the Docker smoke step because its permission level was insufficient; its worktree was later removed, and group 3 documentation still needed to be written. Claude Code then built `catchup:fix-robots-local` and ran the unchanged smoke script at `5d17e70` in the replacement worktree, passing all 12 checks with no container or volume left behind, and gave Droid these results in the resume prompt. Droid recorded those as Claude Code's results rather than rerunning them. The image remains for Claude Code's live check and later removal. Fresh preflights and library probes supported the implementation; the design's known SQLite rowid-reuse limit stayed out of scope. The live check remains **not performed**. No plans or spec deltas changed, nothing was deleted in the resumed run, no request went to port 8800, and no push, tag, release, or Docker prune was performed.

## 2026-11-16 — `fix-robots-errors-and-late-items` (#76, #70): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): after the plan, "OK, commit the plan and start Droid." After the review report, which asked whether to narrow the spec wording (A) or run a second Droid round (B), "Yes, go with A, and open the follow-up issue too."
- **Outcome:**
  - **Droid runs.** Run 1 stopped at task 3.1, because `--auto medium` refuses the smoke script, and Droid removed its worktree. Claude kept that level, created a replacement worktree at `5d17e70`, built `catchup:fix-robots-local`, and ran `scripts/docker-smoke.sh` there (12 of 12, no leftovers). Claude then resumed the session with `droid exec -s <session> --cwd <worktree>` to write group 3.
  - **Claude's checks.** Before the review edits, 938 backend tests passed and strict validation passed. The source diff matches D1 and D2, one change in each file.
  - **Live check (#70).** A container from the branch image on a local port (not 8800), a local stub model, and a public feed. Claude saved a page through `POST /api/captures` while run 1 read linked pages. Run 1 delivered 5 feed items without it, and the page stayed waiting. Run 2 delivered it with its link read: `context_status` `gathered`, one context row, one digest entry.
  - **`/code-review` (high)** reported 5 findings: the report and Droid's log entry saying the user supplied Claude's Docker results; the missing session id; a 136-character rule line; late items not named in a "no new content" outcome; and a DNS test that is weak on its own. Claude confirmed the first two, recorded the long line as churn, and rejected the last two (a design Non-Goal; the suite pins the rule as a whole).
  - **Spec review.** An independent sub-agent found no defect in the code. Of 24 new mutations, 16 were caught; it also reran Droid's 9 on the full suite. Its findings, all checked by Claude against the code:
    - a README known-limit bullet still described the old #70 behavior (D-023 b);
    - a link that redirects into a refused origin is still fetched, and the robots cache key is the origin as written (`SITE.example`, `:443`). Both predate this change, but the spec delta said "MUST NOT fetch any page from that origin";
    - M15 and N2 survived: no test checked that a network-error refusal is cached, or that the late page is left out before the summary stage;
    - this report listed absolute local paths, and design D1 misstated what RFC 9309 says about oversized robots.txt.
  - **Classification (D-023).** No (a) item, so no second Droid round. The user chose to narrow the spec instead of fixing the redirect and key cases now, because that means changing `safe_fetch`. Claude opened #90 for them and added it to the board. Claude's review commit:
    - the spec delta and the README sentence now say what the code does: no context fetch starts from a URL on a refused origin, and redirects are not checked; design Risks names #90;
    - design D1 quotes RFC 9309 section 2.5 and calls the oversized refusal a fail-closed choice;
    - the README bullet and the phrases in `extension/src/test/docs.test.ts`;
    - tests: a second link to the unreachable site with one robots request (kills M15); `items_total == 1` and no summary after run 1 (kills N2); 400 and 499 allow cases (kill M2 and M6, which also survived). About 10 test lines;
    - the report's attribution, its local paths, and a review section; Droid's session line and attribution in its log entry; this entry.

    With these edits, 940 backend tests passed and strict validation passed.
  - **Recorded, not fixed:** the long rule line; N1 (marginal: items recorded during the caption pass wait one run); N3 and N5 (equivalent); M1 (status 399).
- **Problems / adjustment:**
  - Claude's live-check driver first used `/api/runs`, which does not exist (404); the run endpoints are under `/api/digest-runs`. On the rerun, adding the feed again returned 422 because the source already existed, so the driver now skips it when a feed source is present.
  - A scripted test edit matched two test functions with the same lines; Claude scoped the replacement to the target function.
  - Claude did not run the extension test suite locally: the review worktree has no `node_modules`, and installing them needs a download. Claude checked the changed phrases with an equivalent script; CI runs the suite.
  - Claude's first review report to the user said that every mutation other than M15, N1, N2, and N3 was caught. M1, M2, M6, and N5 had also survived. Claude corrected this in its next report and added the 400 and 499 cases.

## 2026-11-16 — `refactor-context-fetch-budget-and-robots` (#90, #60): plan (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): asked which issues could be fixed in parallel with the user's own source test (#14), the user chose Claude's suggestion: "Yes, start writing the lean proposal for #90 + #60." After reviewing the plan, the user approved it: "Yes, commit the plan, then start running Droid."
- **Outcome:**
  - **One lean change.** #90 (robots.txt for redirect targets, and one cache entry per origin) has to change `gather.fetch` and `safe_fetch`, the same code that #60 asked to clean up. Claude planned both together, so that the code is changed once (D-023). The scope is #60 parts 1 and 2. Part 3 (a frontend test helper) and the items in the 2026-11-01 comment on #60 stay out.
  - **Checked against the code.** Claude checked every fact in both issues against `main` at `9d6866a`. The line numbers in #60 predate #76 and #70; the design lists the current ones.
  - **Probes.** Claude probed `urlsplit` and `httpx.URL` normalization, `RobotFileParser.can_fetch`, lxml element hashing, and lxml's parse errors. The last one found a latent bug: `comments.py` names `html.ParserError`, which does not exist, so an empty post page raises `AttributeError` instead of falling back to the comment feed.
  - **Plan.**
    - One modified requirement in `content-collection`, with three new scenarios.
    - Five task groups, with 17 named mutations.
    - D-031 and its rejected alternatives.

    `safe_fetch` gets an optional per-request check, which the linked-page pass uses for robots.txt on every request. Origins are compared with the host's case and the default port ignored. One `BudgetExhausted` error replaces three budget signals. `author_replies` fetches the comment feed through a function. Group 5 tells Droid not to run Docker, because the smoke script stopped the last two runs at `--auto medium`; Claude runs it at review.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the plan and the code wrote every planned test and a sketch of the design in its own scratch worktree. With the sketch, the full suite passed (956), and it ran every named mutation. It reported 1 blocking problem, 2 should-fix problems, and 9 notes. Claude checked each one against the code or with a probe, and folded them into the plan:
    - **blocking:** in respx 0.23.1, a route without a port matches every port, so the planned separate-origins test would fail even with a correct fix. The test now registers the `:8443` route first, and the test rules say so;
    - **should-fix:**
      - a module-level import of the new error would stop all 62 existing `safe_fetch` tests from being collected before the fix. The new tests import it themselves;
      - mutation O3 had a reading that survived. The test now calls `allowed` twice;
    - **notes:**
      - a second edge case in the progress counter, now described in D3;
      - one constructor for the budget error;
      - a wrong line reference;
      - the test that catches C3;
      - a second parse error: one unparseable feed entry loses all of an item's replies. It is now in D4, with a test;
      - an IPv6 bracket test;
      - the grep check's wording;
      - an extraction rule that no test can tell apart. It is recorded as equivalent;
      - committing the plan before Droid runs.
- **Problems / adjustment:**
  - Claude's first draft said the separate-origins test would pass before the fix. Working through the `:80` call showed that it fails; Claude corrected it before the sub-agent ran, and the sub-agent then found the respx port problem behind it.

## 2026-11-16 — `refactor-context-fetch-budget-and-robots` (#90, #60): implementation (Factory Droid, GPT-6.1 Sol)

- **Session:** one Droid run, `0145b95b-2bab-4b6b-bbc6-02b9c31aecd4` (229 turns, about 12.3 minutes). It finished all five groups without stopping. Droid then removed its worktree and kept the branch. The excerpts below were written by Droid; Claude Code added this line at review.
- **Prompt excerpt:** “Implement OpenSpec change refactor-context-fetch-budget-and-robots using the openspec-apply-change skill. Work through openspec/changes/refactor-context-fetch-budget-and-robots/tasks.md in order and check off each task only after its verification passes. Work test-first with the tdd skill: in each group, write the tests first and watch them fail for the reason tasks.md states, then change the code. Run every named mutation (S1-S4, O1-O4, G1-G4, C1-C5) alone, restore the code after each, and record the real results in the test report. Do not edit proposal.md, design.md, or the spec deltas. Commit after each task group. If a task is blocked, a stated red or green expectation does not hold, or the plan looks wrong, stop and report instead of improvising.”
- **Constraints followed in the implementation:** prefix OpenSpec calls with `DO_NOT_TRACK=1`; no dependency installation, Docker build/smoke, Docker cleanup, requests to port 8800, or remote Git/platform writes. The new tests mock HTTP/DNS and use virtual clocks. The unchanged full suite includes its existing loopback-only socket regression.
- **Outcome:** activated `openspec-apply-change` and `tdd`, read the required context, and followed all five groups in order. Group red checks matched the plan: 6, 5, 3, and 4 expected failures, respectively; the three-spellings gather guard was already green after group 2. Added per-request robots checks, normalized robots origins, one budget exception, per-item budget handling, lazy comment-feed fallback, parser-error fixes, and set membership. Groups 1–4 were committed separately as `668e404`, `b6e8f6a`, `00c2627`, and `ebbdd11`; group 5 commits the final report and process evidence.
- **Verification:** final `uv run pytest` passed **958 tests in 29.75s**. Strict OpenSpec validation passed. All **17 named mutations** failed the required tests in **18 isolated runs** (both O3 forms), and the code was restored. The test report maps all 13 requirement scenarios to tests and records the actual red/green and mutation results. The 2,000-comment serial timing median changed from **0.112295s** with list membership to **0.034083s** with set membership.
- **Problems / adjustment:** the worktree had no installed environment, so Droid reused the existing Python environment with syncing and network downloads disabled, and set `PYTHONPATH` to the worktree source. An initial O1 patch was rejected before any source changed; the corrected patch then produced the expected failure. An initial after-change timing overlapped narrow tests, so Droid repeated it without concurrent tests and recorded both measurements. The timing scratch script ran through `/dev/stdin`, leaving no outside file to delete. No plan change or unexpected test result required improvisation.
- **Left for review:** Claude Code runs the Docker build/smoke and the two-instance live comparison. Droid did not claim those checks as passed and did not archive the change.

## 2026-11-16 — `refactor-context-fetch-budget-and-robots` (#90, #60): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): after the review report, which asked about the review commit, the merge, and #60, "Yes, commit and merge; keep #60 open and leave a comment."
- **Outcome:**
  - **Droid run.** One run finished all five groups (session line in Droid's entry). Group 5 told Droid not to run Docker, so the run did not stop at the smoke script this time.
  - **Claude's checks.** 958 backend tests passed, and strict validation passed. Claude built the branch image and ran `scripts/docker-smoke.sh` (12 of 12, no leftovers).
  - **Live comparison.** Claude built a second image from a clean `main` worktree, and ran one digest on each image: fresh volumes, local ports (not 8800), a local stub model, and the same public feed. Both runs gave 5 items and "Linked pages read: 20 of 22". All 45 stored context rows were identical.
  - **`/code-review` (high)** reported 5 findings: the missing session id; `RobotsCache.allowed` raising on a URL without a host; a dead `except BudgetExhausted: raise`; a feed-entry parse that catches only `ParserError`; a closure defined per item. Claude confirmed the first and third, recorded the second (latent, because `safe_fetch` checks the address first) and the fifth (churn), and rejected the fourth with a probe (feedparser removes the declaration that would raise `ValueError`).
  - **Spec review.** An independent sub-agent found no defect. It re-ran the planned red stages, and they matched Droid's report. Of 36 new mutations, 23 were caught. Four survivors were real test gaps:
    - an error raised by the robots check treated as a refusal (S8);
    - the old in-loop budget `break` (G8);
    - a refusal on the last unit turned into `BudgetExhausted` (G9);
    - the robots check skipped on a retry and on the hops after it (S7).
  - **Classification (D-023).** No (a) or (b) item, so no second Droid round. Claude's review commit:
    - one assertion in an existing test, a parametrized test with two cases, and one `safe_fetch` test. About 30 test lines; S7, S8, G8, and G9 now fail them;
    - the dead re-raise removed (two source lines);
    - design D3 now covers the post page and captured-reply items, and the Non-Goals name one IPv6 address written two ways;
    - the report's review section; Droid's session line; this entry.

    With these edits, 961 backend tests passed and strict validation passed.
  - **Recorded, not fixed:** S5 and S12 (deadline reset or over-shifted: marginal); C8 (an entry without a summary, older than this change); the INFO log for robots refusals; the equivalent survivors.
- **Problems / adjustment:**
  - Claude's first probe for the `ValueError` finding used `lxml` directly. A second probe through feedparser showed the case cannot happen, so the finding was rejected instead of fixed.

## 2026-11-17 — `finish-fix-round-cleanup` (#60): plan (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): asked again which issues could be fixed in parallel with the user's own source test (#14), the user chose Claude's suggestion: "Yes, start writing the lean proposal for the rest of #60." After reviewing the plan, the user approved it: "Yes, commit the plan, then start running Droid."
- **Outcome:**
  - **One lean change, no spec delta** (`skip_specs: true`). It covers what PR #92 left of #60: part 3 (a poll helper in `Home.test.tsx`) and the 2026-11-01 comment (three rules no test protects, and a source check that loads every past item in full).
  - **Checked against the code.** Claude checked every fact against `main` at `6ee13dd`. The line numbers in #60 are stale, and the design lists the current ones. There are 19 poll steps, not 20: the twentieth `watchPollTimer()` match is its definition.
  - **Probes.**
    - Mutation probe in a scratch worktree: removing the caption pass's summary clearing (Y1), `part.used = part.used or …` (U1), and removing the text path's summary clearing (P1) each passed the full suite (961 tests).
    - SQLAlchemy: an `Item` `"load"` event fires once per full row loaded; a column `select` fires none. This is the seam for the two load tests.
    - Frontend: with Node 22.17.1, `npm ci --offline` installed the locked packages from the local npm cache, and `Home.test.tsx` passed 99 tests, so Droid can run the frontend checks without downloading anything.
  - **Plan.**
    - D1: a column query for keys and links, and full rows only for pending podcast episodes whose transcript status is `to_fetch`, `waiting`, or empty, queried after the kind upgrade.
    - D2: one pin test each for Y1, U1, and P1.
    - D3: `watchPollTimer()` returns `advancePoll(ms = 1000)`.
    - Four task groups, mutations M1–M6, Y1, U1, P1, and a before/after strength check (F1) for the frontend refactor. Group 4 tells Droid not to run Docker; Claude runs the smoke script and a live comparison at review.
    - D-032 and its rejected alternatives.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the plan and the code wrote every planned test, applied sketches of D1 and D3 in its own scratch worktree, and ran every named mutation. It found no blocking problem. Claude checked each finding against the code or with a probe, and folded them into the plan:
    - **should-fix:**
      - the website-source load test must use a feed entry without an audio enclosure: with one, the check upgrades the source to a podcast and then rightly loads the pending item;
      - mutation M4 (dropping the `NULL` part of the filter) survived, because no test covers a website source upgraded to a podcast. The plan adds `test_feed_upgraded_to_podcast_resolves_pending_item` and mutation M6 (querying before the upgrade). Claude ran the test: it passes on `main` and on the D1 sketch, and fails under M4;
      - design's description of the Y1 test was reversed: the item must be discovered less than `caption_wait_hours` ago, or the caption pass skips it;
    - **notes:** a frontend strength check that changed the poll interval cannot fail differently before and after the refactor, so it was replaced with removing the time advance; an ambiguous second frontend check was dropped; several line references were corrected.
- **Problems / adjustment:**
  - Two of Claude's own probe files first failed to run (one had no imports, one lacked the `client` fixture). Claude moved the probes into the existing test module temporarily, and removed them and the scratch worktree afterwards.

## 2026-11-17 — `finish-fix-round-cleanup` (#60): implementation (Factory Droid, GPT-6.1 Sol)

- **Session:** one Droid run, `bbeb74f3-91ed-4d7a-ba9e-7a1ed5da0d38` (140 turns, about 7.9 minutes). It finished all four groups without stopping. Droid then removed its worktree and kept the branch. The excerpts below were written by Droid; Claude Code added this line at review.
- **Prompt excerpt:** “Implement OpenSpec change finish-fix-round-cleanup using the openspec-apply-change skill. Work through openspec/changes/finish-fix-round-cleanup/tasks.md in order and check off each task only after its verification passes. Work test-first with the tdd skill: in each group, write the tests first and watch them fail, or pass, as tasks.md states, then change the code. Run every named mutation (M1-M6, Y1, U1, P1) and the F1 before/after check alone, restore the code after each, and record the real results in the test report. Do not edit proposal.md or design.md. Commit after each task group. If a task is blocked, a stated red or green expectation does not hold, or the plan looks wrong, stop and report instead of improvising.”
- **Constraints followed:** all OpenSpec commands use `DO_NOT_TRACK=1`; frontend uses Node 22.17.1 and `npm ci --offline --no-audit --no-fund`. Locked backend packages were installed offline from cache, without adding dependencies. No package/lock changes, real external network requests in tests, Docker build/smoke or cleanup, requests to port 8800, or remote writes. Proposal, design, decision log, and requirements-change log were not edited.
- **Outcome:** activated `openspec-apply-change` and `tdd`, read the required context, and followed all four groups in order. Group 1's two load tests failed exactly as planned while the upgrade guard passed; narrowed collection queries then passed. Added three green-on-current-code pins with no retained production changes. Consolidated only the 19 Home poll steps. Groups 1–3 were committed as `505c107`, `5a9d6a6`, and `1fda293`; group 4 records final verification and process evidence.
- **Verification:** all nine isolated backend mutations M1–M6/Y1/U1/P1 failed their required tests and were restored. M5 failed three existing possible-gap tests, all named in the report. F1 before/after each failed the same 12 Home tests (87 passed); both restorations matched the pre-mutation file exactly. Home passed all 99 tests before and after refactoring. Final backend suite: **967 passed** (six new tests); frontend: **307 passed in 14 files**; TypeScript/Vite build and strict OpenSpec validation passed. The report is `docs/process/test-report-finish-fix-round-cleanup.md`.
- **Problems / adjustment:** no blocked task, unexpected red/green result, or plan adjustment. The worktree lacked installed dependencies, so the existing locked packages were installed from local caches with network access disabled. The offline frontend install succeeded (124 packages). The content-search equivalent of the timer-advance count found exactly one occurrence, inside the helper. All observed failures were the requested test-first or mutation checks.
- **Left for review:** Claude Code's independent review, Docker build/smoke, and main/branch live comparison with two runs per instance. These were not performed or claimed as passed. The change was not archived.

## 2026-11-17 — `finish-fix-round-cleanup` (#60): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): after the review report, which asked whether to commit the review edits, archive the change, and open a PR that closes #60, "Yes, commit and open a PR."
- **Outcome:**
  - **Droid run.** One run finished all four groups (session line in Droid's entry). The offline frontend install worked, so Droid ran the frontend checks itself this time.
  - **Claude's checks.** 967 backend tests and 307 frontend tests (Node 22) passed; the build and strict validation passed. Claude built the branch image and ran `scripts/docker-smoke.sh` (12 of 12, no leftovers).
  - **Live comparison.** Claude built a second image from a clean `main` worktree, and ran two digests on each image: fresh volumes, local ports (not 8800), a local stub model, and the same podcast feed with transcripts plus the same website feed. Run payloads, all 181 stored items, and all 6 source-check rows were identical.
  - **`/code-review` (high)** reported 6 findings. Claude confirmed two (the missing session id; the Y1 test's weak summary assertion), recorded two (an older fake-timer gap in `Home.test.tsx`; an untyped `by_key`), and rejected two that design D1 intends.
  - **Spec review.** An independent sub-agent found no defect and no behavior change. It re-ran every named mutation and the F1 check, compared old and new `check_source` on 5,000 random scenarios with no difference, and ran 23 extra mutations, of which 13 were caught. Claude re-ran the three survivors that matter (A8, A12, A13) on the full suite: all three passed it.
  - **Classification (D-023).** No (a) or (b) item, so no Droid fix round. Claude's review commit:
    - `test_first_check_fetches_transcript_for_confirmed_episode` (A8: the first check after adding a podcast fetches the transcript of a pending `to_fetch` episode);
    - `test_check_leaves_other_sources_items_alone` (A12, A13: another source's episode with the same guid is neither updated nor treated as known);
    - the Y1 test now asserts the new summary;
    - the report's review section; Droid's session line; this entry.

    About 35 test lines. With these edits, 969 backend tests passed; A8, A12, A13, and Y1 each fail a test.
  - **Recorded, not fixed:** A2 and A14 (extra rows loaded, no change in results); the equivalent survivors; 7 poll-helper tests that pass without the time advance (`shouldAdvanceTime`, older than this change).
- **Problems / adjustment:**
  - Claude's first comparison run called `/api/runs`, which does not exist (the route is `/api/digest-runs`); both instances were removed and the comparison was run again on fresh volumes.
  - The sub-agent wrote one scratch file outside its worktree (`/tmp/ignore`, a copy of the old `collection.py`). Claude checked it and deleted it.

## 2026-11-17 — `fix-source-preview-and-image-hosts` (#73, #65): plan (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): asked again which issues could be fixed in parallel with the user's own source test (#14), the user chose Claude's suggestion: "Yes, start writing the lean proposal for #73 + #65." After reviewing the plan, the user approved it: "Yes, commit the plan, then start running Droid."
- **Outcome:**
  - **One lean change with three spec deltas.** It covers #73 (Sources page and popup previews) and the security comment on #65 (digest images on local addresses). The rest of #65 waits for the user's source test.
  - **Checked against the code.** Claude checked every fact against `main` at `866be0d`, and traced every place that writes or reads stored images: candidates are written in four places, all through `filter_image_urls`, and saved digests are read only by `_serialize_digest`.
  - **Probes.**
    - Python 3.12.13: `urlsplit` keeps numeric host forms (`2130706433`, `0x7f.1`, `127.1`), percent-encoded and full-width hosts, and trailing dots as text; `ipaddress` treats IPv4-mapped addresses by their IPv4 address.
    - A script of the planned host rule matched the expected result on all 50 rows of the test table.
    - Node 22.17.1 with `npm ci --offline` installed the extension's locked packages from the local npm cache.
  - **Plan.**
    - D1: a request counter and a busy state on the Sources page;
    - D2: a view counter and a busy Follow button in the popup;
    - D3: one public-address rule shared with `safe_fetch`, and an image-address check in five steps, with no DNS lookups;
    - D4: stored images are filtered when a digest is read.
    - Five task groups and named mutations H1–H10, F1–F8, and P1–P6. Group 5 tells Droid not to run Docker.
    - D-033 and its rejected alternatives.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the plan and the code wrote a prototype of every group in a scratch worktree: backend 1,022, frontend 311, and extension 135 tests passed, and it then restored the worktree. Claude checked each finding before changing the plan:
    - **blocking:** a backslash bypassed the rule. For `http://192.168.1.1\@cdn.example.com/a.png`, `urlsplit` reports the host `cdn.example.com`, but Node's WHATWG parser, which browsers share, requests `192.168.1.1`. Claude reproduced both. The rule now refuses any address with a backslash (rows, mutation H10, and a spec scenario);
    - **should-fix:**
      - every NAT64 address is also `reserved`, so H7 must fail the public NAT64 row, not the private one;
      - one popup test passed on the old code; it now asserts the busy state first (P6);
      - the busy guard must come after `preventDefault()`, or the browser submits the form natively (F7);
      - `saveXAndPreview` also needs the stale check after its repeated preview (F8);
    - **minor:** IPv6 literals are recognized by the bracket in `netloc`, line references, and three test setup traps.
- **Problems / adjustment:**
  - Claude's own 50-row probe did not include backslash forms, because it compared the rule with `urlsplit` rather than with a browser's parser. The fresh-eyes check, which compared with Node's `new URL()`, found the bypass. For the next host or URL rule, the probe compares with the WHATWG parser directly.

## 2026-11-17 — `fix-source-preview-and-image-hosts` (#73, #65): implementation (Factory Droid, GPT-6.1 Sol)

- **Session:** one Droid run, `8c04f894-b65d-48bc-9886-aa10e55bea08` (263 turns, about 8.2 minutes). It finished all five groups without stopping. Droid then removed its worktree and kept the branch. The excerpts below were written by Droid; Claude Code added this line at review.
- **Prompt excerpt:** "Implement OpenSpec change fix-source-preview-and-image-hosts using the openspec-apply-change skill. Work through openspec/changes/fix-source-preview-and-image-hosts/tasks.md in order and check off each task only after its verification passes. Work test-first with the tdd skill: in each group, write the tests first and watch them fail as tasks.md states, then change the code. Run every named mutation (H1-H10, F1-F8, P1-P6) alone, restore the code after each, and record the real results in the test report." The prompt also required `DO_NOT_TRACK=1` for every OpenSpec call, no Docker/smoke run, no edits to planning artifacts or spec deltas, a commit after each group, no push, and stopping if an expected red/green result did not hold.
- **Outcome:** Implemented the five groups in order with `openspec-apply-change`, `tdd`, and `diagnosing-bugs`. Shared the public-IP rule with fetches; refused local, ambiguous numeric, non-ASCII, and backslash image addresses without DNS; filtered stored digest images only in responses; added focusable busy/progress behavior and request/view invalidation to Sources and the popup. Added 65 test cases without changing existing test behavior. Committed each verified task group locally.
- **Verification:** All required red runs failed as specified, while existing Sources/popup tests passed. All 24 named mutations failed the required tests individually and were restored byte-for-byte, comparing `git diff` after each. Final checks passed: backend 1,025; frontend 312; extension 135; both builds; strict OpenSpec validation. Actual commands, hypotheses, confirmed causes, and individual mutation results are in `docs/process/test-report-fix-source-preview-and-image-hosts.md`.
- **Problems / adjustment:** No unexpected red/green result or plan blocker occurred, so no implementation-plan adjustment was made. The F7 mutation deliberately exposed native form submission (including jsdom's unimplemented `requestSubmit` warning), and the required assertion caught it. Offline locked npm installs succeeded under Node 22.17.1. Docker build, smoke, and live browser/network checks were not performed, as directed; Claude Code performs those at review. No push, PR, archive, or external-platform write was made.

## 2026-11-18 — `fix-source-preview-and-image-hosts` (#73, #65): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): after the review report, which asked about a one-line fix, more local names, and the popup's status wording, "Yes, do all three as you suggest; commit and open a PR."
- **Outcome:**
  - **Droid run.** One run finished all five groups (session line in Droid's entry).
  - **Claude's checks.** Backend 1,025, frontend 312, and extension 135 tests passed; both builds and strict validation passed. Claude built the branch image and ran `scripts/docker-smoke.sh` (12 of 12, no leftovers).
  - **Live checks.** Images from `main` and from the branch, on fresh volumes and local ports (not 8800):
    - **Saved images.** With the same saved digests, `main`'s API returned local image addresses and its digest page requested `127.0.0.1:9` and `localhost:9`. The branch returned and requested only the public image. Claude did not open `main`'s digest with a `192.168.1.1` image in a browser, because it would have contacted a device on the user's network.
    - **Sources preview.** With a slow address (`httpbin.org/delay/5`) changed to a fast feed before it answered, `main` showed the slow address's error beside the new preview. The branch showed progress, then only the new preview.
    - The popup was not checked live; its tests cover it.
  - **`/code-review` (high)** reported 6 findings. Claude confirmed three, each with a mutation:
    - two test gaps around a token save that finishes after the address changed;
    - a typed token left in the page's state after such a save (fixed, one line).

    Claude rejected one (the busy guard reads render state; React renders between discrete events) and recorded two as churn.
  - **Spec review.** An independent sub-agent found no defect. It re-ran all 24 named mutations and compared the image rule with Node's WHATWG parser on 531,873 generated addresses, finding no address the rule keeps that a browser would send to this computer or a local network. Of its 30 extra mutations, 18 survived; Claude reproduced the 11 real test gaps and closed them, and recorded the marginal and equivalent ones. It raised two points for the user: more local names, and the popup's status line while the page is saved during a preview.
  - **Classification (D-023).** One small (a) item (the typed token), fixed in Claude's review commit at the user's request; the rest are (c) test gaps and two spec decisions. No Droid fix round. Claude's review commit:
    - one line in `Sources.tsx`, and the suffixes `localdomain`, `intranet`, `private`, `corp`, and `home` in `public_hosts.py`;
    - nine table rows, one `it.each` test, seven assertions and three steps in existing tests, and one feed-test image (56 test lines, more than the usual 30; each addition is verified by a named mutation);
    - the content-collection and browser-extension spec wording, design notes, D-033, and the requirements row;
    - the report's review section; Droid's session line; this entry.

    With these edits, backend 1,034, frontend 314, and extension 135 tests passed.
- **Problems / adjustment:**
  - Claude's first browser attempts to replace the address clicked the field's label, and then used a select-all shortcut that the browser pane ignored, so the address was not replaced or was appended to. Claude reloaded the page and replaced the address by triple-clicking the input; only that run is reported.
  - A shell loop meant to start the two containers relied on word splitting, which zsh does not do; the commands were written out one by one.

## 2026-11-19 — Shipping section in `AGENTS.md` (D-035) (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese): "Check all my current Claude Code conversations. Which steps do you think I should automate?" Later, after Claude proposed two skills whose shared steps live in the user's dotfiles and whose project-specific steps live in each project's `AGENTS.md`: "Do it here." Merge approval, 2026-11-20: "Merge CS146S."
- **Outcome:**
  - Sub-agents read the user's Claude Code transcripts from 2026-09-27 to 2026-11-17. For this project they counted the repeated go-aheads listed in D-035, and they extracted the commands Claude actually ran after plan approval and after merge approval.
  - Claude wrote the "Shipping" section of `AGENTS.md` from those commands and the existing D-016 and D-023 rules, and recorded D-035. The section names the board's project, field, and option IDs, which Claude checked with `gh project field-list`.
- **Problems / adjustment:**
  - The workflow section says Claude runs `openspec archive` after the user approves the merge. In practice Claude archived on the branch before opening the PR, so the archive commit is reviewed in the PR. The Shipping section writes down that practice.
  - A first draft had three problems that a dry run by an independent sub-agent found, replaying #90/#60 and #73/#65 through the draft:
    - its sample merge question offered auto-merge by default, although since 2026-11-15 the user merged each PR by hand;
    - it would have posted a comment on every issue that stays open, including #65, where the user had declined one;
    - fix rounds would have used `droid exec -w` while the review worktree held the branch, which fails.
    The section now enables auto-merge and posts those comments only when the user asks, and resumes fix rounds in the review worktree. The dry run also added the review housekeeping list and the board item-id lookup (`--limit 200`).
  - The decision was first numbered D-034. The branch for #62 (`merge-extension-page-extractors`, merged in PR #95) already used D-034, so this one is D-035. Before the PR, Claude merged `main` into this branch; the decision log and this log kept both sides' entries in order.

## 2026-11-19 — `merge-extension-page-extractors` (#62): plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After #73 merged, the user chose #62: "Yes, start writing the lean proposal for #62."
  - Claude asked to save real pages before planning, because the main rule had to be checked on them. It listed each page's address, file name, and size. The user approved: "Yes, download them by this list."
  - After reviewing the plan, the user approved it: "Yes, commit the plan, then start running Droid."
- **Outcome:**
  - **Terms first.** A sub-agent read the terms of the three sites, and Claude checked the quoted lines:
    - simonwillison.net states no terms;
    - Terry Tao's About page allows copying "reasonable portions";
    - the WordPress.com terms were last updated on 2026-11-09;
    - blog.python.org is under CC BY-NC-SA 3.0.

    The 11 pages (1.27 MB) were then saved one every 4 seconds, with a generic user agent, outside the repository. They are deleted after the change merges.
  - **Reproduced on `main` `0fcb3f0`.** All 11 real pages kept their main text. In-memory variants of simonwillison.net pages with short bodies did not:
    - one saved only the "Sponsored by" banner;
    - others saved the sidebar and its "Sponsor me" promo.

    The real release note lost its GitHub link in both Readability modes. The cause is that Readability chooses the note body (its `blogmark-body` class adds weight) and does not merge the title row beside it. It is not caused by the strict mode that #62 had suspected.
  - **Probes.**
    - Readability's attempts with each flag set.
    - Three `linkDensityModifier` values on 16 pages: 0.3 keeps short link posts and bare release notes, and adds no sponsor text.
    - jsdom's computed style on live and cloned documents.
    - A census in the built-in browser of what the stylesheets hide on four live pages: 24 ms for 2,702 elements.
    - A candidate extractor compared with `main` on 27 pages.
  - **Plan.**
    - D1: one injected `extractPage()`;
    - D2: a visible copy of the page;
    - D3: Readability's strict first attempt with the modifier, then the page's main region;
    - D4: one walk, with one rule for each field;
    - D5: the title link, matched by equality with the title's forms;
    - D6: one popup chain;
    - D7: the README.

    Four task groups, mutations E1–E16, U1, U2, and R1, and six invented fixtures committed with the plan. Group 4 tells Droid not to run Docker. D-034 and its rejected alternatives.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the plan and the code built a prototype of every group in a scratch worktree. It got 44 extractor tests, then 160 extension tests, and a passing build, and every named mutation was killed. Claude reproduced each finding before changing the plan:
    - **should-fix:**
      - "moving" the old cases would leave an empty test file, which fails vitest; the tasks now copy them;
      - natural line wrapping of the README sentence would break the docs test; the tasks now give the exact lines;
      - the header exclusion and the site-name cut of the title rule had no test; P17, E15, and E16 were added;
      - the fixtures had to be committed before Droid's worktree is made;
    - **minor:** a line range, wording, and six mutations without a test, which are recorded as survivors.
- **Problems / adjustment:**
  - **The terms sub-agent saved the three home pages** besides the terms pages. That was outside its instructions. Claude deleted the copies and told the user. Next time, the prompt names the only files it may write.
  - **Claude's first title-link rule** ("text inside the title, at least half its length") matched the quote page loosely and would fail for short release names. It was replaced by equality with the title's forms before the plan was written.
  - **Three of Claude's first invented fixtures did not reproduce the real mechanism:**
    - the link post passed on `main`;
    - the release row was merged;
    - the date sat inside Readability's content.

    They were rebuilt from the real pages' structure (link density, the `blogmark-body` class, a body `div` beside the header), and each was checked to fail on `main` before it went into the plan.
  - **Two shell commands failed before the download:**
    - zsh read `--proto =https` as an expansion;
    - curl 8.2.1 does not accept `--rate 1/4s`.

    They were corrected to `'=https'` and `15/m`.

## 2026-11-20 — `merge-extension-page-extractors` (#62): implementation (Factory Droid, GPT-6.1 Sol)

- **Session:** one Droid run, `3fd34d45-cda3-4863-ae16-c2cc04c0bb13` (231 turns, about 8.8 minutes). It finished all four groups without stopping; Droid then removed its worktree and kept the branch. The excerpts below were written by Droid; Claude Code added this line at review.
- **Prompt excerpt:** "Implement OpenSpec change merge-extension-page-extractors using the openspec-apply-change skill. Work through openspec/changes/merge-extension-page-extractors/tasks.md in order and check off each task only after its verification passes. Work test-first with the tdd skill: in each group, write the tests first and watch them fail as tasks.md states, then change the code. Run every named mutation (E1-E16, U1, U2, R1) alone, restore the code after each, compare with git diff, and record the real results in the test report."
- **Additional constraints followed:** Node 22.17.1; extension dependencies installed only with `npm ci --offline --no-audit --no-fund`; every OpenSpec CLI call prefixed with `DO_NOT_TRACK=1`; protected planning artifacts, fixtures, dependencies, and decision/requirements logs left unchanged. One commit per task group; no push, tag, PR, Docker build, or Docker smoke run.
- **Outcome:** Activated `openspec-apply-change` and `tdd`. Two fresh, read-only Droid preflights checked code against the task groups without the design discussion and found no concrete false assumptions; group 1's reviewer highlighted preserving P13's fixture setup. A short jsdom/Readability probe checked live visibility and strict parsing behavior. Added `extractPage` and 46 direct/serialized extractor tests, migrated popup injection and its tests, removed the old extractors and tests, and made the two specified README changes with the revised contract test.
- **Evidence:** All expected reds were observed before production edits: missing module, 9 changed/new popup failures with 80 other cases passing, and the README contract failure. Each of E1–E16, U1, U2, and R1 was applied alone and killed by every required named case; source and `git diff` matched exactly after each restoration. Final extension checks passed: 7 files / 162 tests, TypeScript and production build with artifact checks, and strict OpenSpec validation. Full case mappings and counts are in `docs/process/test-report-merge-extension-page-extractors.md`.
- **Problems / adjustment:** The first `claude -p` preflight could not authenticate because its OAuth session had expired; read-only Droid workers replaced it. The initial mutation harness supplied partial-line patch context, which was rejected before tests or source changes; it was corrected to full-line hunks. Whitespace on copied test blank lines was removed after an initial diff check. No expected red/green result differed from the plan, and no plan or scope adjustment was made.
- **Review still needed:** Claude Code's independent code/spec review, Docker build/smoke, real-page extractor comparison, and live visibility census were not performed here. Recorded survivors X3, X5, X8–X11 were not tested. No session identifier is included in this entry.

## 2026-11-20 — `merge-extension-page-extractors` (#62): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): after the review report, the user asked "What do you propose?". After Claude's proposal, the user replied: "Yes, do it as you suggest; commit and open a PR."
- **Outcome:**
  - **Droid run.** One run finished all four groups (session line in Droid's entry).
  - **Claude's checks.**
    - Extension 162 tests, the build, and strict validation passed.
    - Claude built the branch image and ran `scripts/docker-smoke.sh`: 12 of 12.
    - The branch's `extractPage` matched the planned candidate on all 27 pages: the 11 saved real pages, the variants, the invented cases, and the fixtures.
    - On two live pages in the built-in browser, the extractor left out stylesheet-hidden text, such as share buttons, "Cancel reply", and the mobile date line at 1280 px. It left the pages unchanged, and took 2 ms and 23 ms.
  - **`/code-review` (high)** reported 6 findings: one confirmed defect (an empty title made an image-only link the title link), one rejected, and four recorded.
  - **Spec review.** An independent sub-agent re-ran all 19 named mutations (all killed). Claude reproduced every finding:
    - two confirmed defects: the empty title, and a hidden link whose content is an element saved as an empty link;
    - a spec sentence that claimed more than the code does: short pages are protected only from blocks that are an `aside` or are named by class or id. Claude probed five block shapes;
    - "sidebars" in the title-link rule meaning only `aside`;
    - a low-severity throw when the `body` is hidden;
    - one test gap (M31), and several marginal or equivalent survivors.
  - **Classification (D-023).**
    - **Two small (a) items**, fixed in Claude's review commit at the user's choice, with no Droid fix round: 2 source lines and 17 test lines, each verified by a named mutation (K1–K3).
    - **A wording decision**: the spec names the blocks it covers, and README keeps a narrower known limit (R2).
    - **Recorded:** the hidden-`body` case and the marginal survivors.
  - **Claude's review commit:**
    - `page.ts` and `page.test.ts`;
    - the README bullet and the docs test;
    - the spec wording, and notes in the design and proposal;
    - D-034 and the requirements row;
    - the report's review section, Droid's session line, and this entry.
- **Problems / adjustment:**
  - **A JavaScript snippet for the browser check.** It first had to be exported from the TypeScript source with types stripped. Joining its lines into one would have broken automatic semicolon insertion, so it was pasted with its line breaks.
  - **The browser pane's width.** When hidden, the pane first ran at width 0, so the page used its mobile layout. The desktop check was repeated at an emulated 1280 px width, and the emulation was reset afterwards.

## 2026-11-20 — `improve-context-pass-speed-and-progress` (#64): plan (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese):
  - After #62 merged, the user chose #64: "Yes, start writing the lean proposal for #64."
  - After reviewing the plan, the user approved it: "Yes, commit the plan, then start running Droid."
- **Outcome:**
  - **Checked on `main` `64973c0`.** Claude traced the five problems in #64 and its comment of 2026-11-02 to lines in the code:
    - the total sums every candidate link, post page, and captured reply;
    - pages are read one item and one request at a time, and `HostSpacer` holds one lock for all hosts while it sleeps;
    - a followed source is saved as "No new items" and rewritten only after the context pass;
    - `sources_total` is counted at each request;
    - no run records stage durations, and the app's INFO log lines reach no handler.
  - **Probes** with the backend's locked environment:
    - P1: trafilatura 2.3.0 and lxml 6.1.3 gave identical output on 200 invented pages, sequentially and with 4 and 16 threads;
    - P2: respx 0.23.1 counted 40 requests from 4 threads, with a measured peak of 4 in flight;
    - P3: an unlocked budget list overshot its limit in 163 of 200 trials.
  - **Plan.**
    - D1: a `stage_seconds` JSON column;
    - D2: a stored `sources_total`, with migration `0008_run_progress`;
    - D3: a total of the pages read plus those the remaining limit can still pay for, with robots.txt counted;
    - D4: up to 4 items at once, each in its own thread and session, with locks per host, per origin, and for the budget;
    - D5: "New items" for held items as soon as the check is saved;
    - D6: the README.

    Seven task groups, mutations D1, D2, N1, N2, M1, H1–H4, S1, S2, R1, R2, B1, T1–T7, W1–W3, Doc, and F1. Group 7 tells Droid not to run Docker. D-036 and its rejected alternatives.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the plan and the code reported 14 findings, with probes in a scratch copy (`monkeypatch` with `raising=False`, `shutdown(cancel_futures=True)`, reassigning a JSON column, the Alembic batch backfill, and a 4-worker prototype that peaked at 4 in 25 of 25 trials). Claude checked each one before changing the plan; 13 were confirmed and applied to `tasks.md`:
    - four `test_db.py` checks pin the head revision `0007`, and the migration file list needs `0008`;
    - two more existing tests pin the old total;
    - the autouse fixture turns `HostSpacer`'s sleep into a no-op, so the spacing tests pass a real sleep;
    - the held-item tests use `stub_outcomes`, because `stub_collection` does not set the source's status;
    - the lock wording in the concurrency test was ambiguous;
    - several planned red tests pass today and are now marked as guards;
    - smaller items: imports inside tests, an `entered` event, the cases for T2, reading `CONTEXT_WORKERS` at run time, and the one-worker tests named.

    The 14th (no planning entry in this log yet) was not a defect: this entry is written when the plan is committed.
- **Problems / adjustment:**
  - **Claude's first draft named the wrong test file** in the proposal's Impact (`test_digest_stages.py`). It was replaced by `test_db.py` and `test_readme_context.py`.
  - **Two lines of the first design draft were unclear:** a question left in the Risks section, and the browser check's wording. They were rewritten before the fresh-eyes check.
  - **Several tests that Claude first planned as red already pass on `main`.** Claude found some of them, and the fresh-eyes check found the rest. They stay in the plan as guards for the new code.
  - **The decision was first numbered D-035.** PR #96 (the Shipping section) took D-035 on `main` after the plan was written, so Claude merged `main` into the branch and renumbered this change's decision to D-036 before Droid started.

## 2026-11-20 — `improve-context-pass-speed-and-progress` (#64): implementation, stop and resume (Factory Droid, GPT-6.1 Sol)

- **Session:** one Droid session, `cab4e6dd-1712-426e-b00a-5e6b25fb87cf`, in two parts: 206 turns (about 8.6 minutes) until the stop at T4, then 342 turns (about 7.4 minutes) after it was resumed with `-s`. Claude Code added this line at review.
- **Prompt as run (faithful excerpt):** "Implement OpenSpec change improve-context-pass-speed-and-progress (issue #64) using the openspec-apply-change skill. Do all task groups 1-7 in openspec/changes/improve-context-pass-speed-and-progress/tasks.md, in order. Before starting, read AGENTS.md, then the change's proposal.md, design.md, specs/digest-generation/spec.md, specs/content-collection/spec.md, and the whole of tasks.md, including its implementer notes. Work test-first with the tdd skill: in each group, write the tests first and watch them fail, or pass, exactly as tasks.md states, then change the code. Check off a task only after its verification passes. Run every named mutation ... alone, restore the code after each by editing the file back, confirm the restore with git diff, and record the real results in the test report that task 7.2 names." The prompt required offline backend tests and frontend dependencies, Node 22.17.1, no package changes, no protected plan/spec/log edits, separate group commits, no destructive Git commands or hook bypass, and no Docker, port 8800, publishing, or secret handling. "If an expected red or green result does not hold, or a task is blocked, or the plan looks wrong, stop and report with the diagnosing-bugs skill's ranked hypotheses instead of improvising."
- **First part:** Read all required context and activated openspec-apply-change and tdd. Completed and committed groups 1–3 separately: `7060a4c` (stage timing/counts), `8aa1c41` (held items), `ef3af2b` (thread-safe requests). Group 4's tests observed their specified red/green outcomes; its initial implementation passed 55 context tests and 1063 backend tests. It was left uncommitted when T4 survived unexpectedly.
- **Initial failure:** T4's four named tests (five parametrized cases) all passed after removing the exhaustion drop. The mutation batch mistakenly continued through T5–T7 before results were inspected; T7's edit caused an indentation error and was not a valid kill. All edits were restored, with each file's diff matching its pre-mutation baseline.
- **Diagnosis / amendment:** Activated diagnosing-bugs and stopped implementation. Ranked hypotheses: (1) persisted-total assertions cannot see an uncommitted in-progress entry, (2) exhausted-budget calculation masks remaining queued reads, (3) the edit missed its handler. Inspection supported 1 and 2 and ruled out 3. Claude Code agreed with the first hypothesis and committed `ae04f15`, adding the next-item progress-commit test to tasks.md. That test confirmed the stale in-progress entry: it passes with the drop and fails with `(2, 1)` under T4.
- **Resumed prompt (faithful excerpt):** "Continue OpenSpec change improve-context-pass-speed-and-progress (issue #64) in this worktree, from where you stopped at group 4. Your uncommitted group-4 work is still here. Claude Code reviewed your stop report, agreed with your first hypothesis, and committed ae04f15, which changes only openspec/changes/improve-context-pass-speed-and-progress/tasks.md ... Write the new test ... Finish 4.2 ... Re-run T4 with the new test. Retry T7 with a mutation that is valid Python ... Commit group 4, then do groups 5, 6, and 7 in order, test-first with the tdd skill, using the openspec-apply-change skill, exactly as tasks.md states ... write one Droid entry ... that covers both parts of this session ... Inspect each mutation's result before running the next." The same offline, no-package-change, Node, Docker/live-instance, protected-file and Git restrictions remained in force.
- **Resumed implementation:** Added the approved test and completed group 4 (`0581da4`), the four-item context pool and README (`b061e03`), and the run bar condition (`99b187a`). Group 5's two expected red tests failed (peak 1 and missing README phrase); its three guards passed before implementation. The existing budget-order test then observed `["gathered", "none"]` rather than `["gathered", None]`; only its worker count was pinned to one, as allowed by 5.2. The other named order-dependent example passed unchanged, including all final repetitions. The replacement frontend test failed on the old source-count condition, then passed with unchanged status text and accessibility.
- **Final mutations:** Every named mutation was run in isolation and restored by editing, with git diff compared after every restore. D1, D2, N1, N2, M1, H1–H4, S1, S2, R1, R2, T1–T7, W1–W3, pooled R1, Doc and F1 were killed by assertions on valid attempts. T4's original four tests still passed while its approved new test failed; T7's valid retry failed with total 2 versus done 1. B1 survived as expected and is recorded as lock review plus design probe P3 evidence, not a deterministic test kill. Resumed mutation results were inspected before the next mutation.
- **Final verification:** Backend `uv run --offline pytest`: 1068 passed in 29.75 s. The five-file concurrency set passed five consecutive times, 240 tests each (12.08, 11.86, 12.13, 12.09 and 12.42 s). Node 22.17.1 and offline npm ci used unchanged package manifests: frontend 314 tests passed in 14 files; TypeScript/Vite production build passed. Strict OpenSpec validation and git diff --check passed.
- **Evidence / limits:** `docs/process/test-report-improve-context-pass-speed-and-progress.md` preserves the stop and records every actual red/green and mutation result, the worker pin, and final command output summaries. Group 7 completes the evidence and task checkboxes in its own commit. No packages were added/upgraded, no protected planning artifacts changed, and no Docker, port 8800, live-instance, push, merge, tag or PR action was taken. Docker smoke, the benchmark and the browser check remain for Claude Code's review.

## 2026-11-20 — `improve-context-pass-speed-and-progress` (#64): fix round 1 (Factory Droid, GPT-6.1 Sol)

- **Session:** the same session, `cab4e6dd-1712-426e-b00a-5e6b25fb87cf`, resumed a second time in Claude Code's review worktree: 449 turns, about 7.0 minutes. Claude Code added this line at review, and set the model in the heading from the session's first entry.
- **Prompt as run (faithful excerpt):** Implement only group 8, Fix round 1, per plan commits `0483756` and `cd96580`, in the review worktree because the old worktree was removed. Write the 8.1 tests first and observe 12 failures and two passing port cases; implement 8.2; verify its named tests, three affected files and full backend. Run O1–O4 individually, inspect each result before the next, edit back without restore commands, and confirm each reversal with git diff. Repeat every task-7.1 command, append Fix round 1 evidence, add a separate Droid log entry, check tasks only after verification and commit group 8. The prompt retained offline testing/dependencies, Node 22.17.1, protected planning files, no Docker/port 8800/publishing/secrets, and immediate diagnosis/stop on unexpected outcomes.
- **Tool / process:** Factory Droid with openspec-apply-change, tdd and diagnosing-bugs. Used the approved origin/reachable-read and digest execution seams. Re-derived the changed units from zero-cost refused reads and deletion-safe display updates. No Claude review entry for this change existed in this log, so this separate round entry follows the original Droid entry, which is preserved.
- **Reproduction / ranked hypotheses:** The 14 new cases returned exactly 12 failed and 2 passed before production changes. Ranked causes were (1) URL validity assumptions in progress estimation, predicting fetch-compatible validation plus zero-cost refusal counting would fix address cases; (2) ORM row-count enforcement after deletion, predicting explicit updates would tolerate missing rows; (3) request-budget accounting, less likely because failures preceded requests. Traces and the green checks confirmed 1 and 2; O1/O4 reintroduced the respective failures. Normal read-budget behavior, eligibility and new_count were preserved.
- **Outcome:** Added only six test functions (14 cases); origin validation, zero-cost refused-read accounting before verdict, and explicit non-synchronizing check/source updates fixed both behavior defects. New cases: 14 passed. Three affected test files: 180 passed. Full backend before mutations: 1082 passed. After reversing O4, the deletion test and all five unchanged group-2 held-item guards passed. No existing test was edited.
- **Mutations / retries:** O1 killed (7 failed, 2 passed); O2 and O3 each killed (2 failed); O4 killed (1 failed, StaleDataError). Each mutation was applied alone, inspected before the next, edited back, and its git diff compared exactly with the pre-mutation diff. No unexpected red/green, invalid mutation attempt or implementation retry occurred.
- **Final verification:** Task 7.1 repeated: backend 1082 passed in 32.27 s; five consecutive concurrency sets each passed 254 tests (12.21, 12.51, 12.92, 12.70, 13.23 s). Offline npm ci installed 124 locked packages under Node 22.17.1; frontend 314 passed in 14 files; TypeScript/Vite build passed (40 modules). Strict OpenSpec validation and whitespace checks passed. Existing npm deprecation warning was non-fatal. Full commands, red/green evidence and O1–O4 results are in the report's Fix round 1 section.
- **Limits:** Group 8 only, one group commit, checkbox-only task edits. No dependency/manifest/lock change, protected planning/log edit, temporary helper, Docker, port 8800, container/volume action, push, merge, tag or PR. Extension, Docker smoke, live/browser and benchmark checks were not run; review remains with Claude Code.

## 2026-11-20 — `improve-context-pass-speed-and-progress` (#64): review (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - The plan approval ("Yes, commit the plan, then start running Droid") covered the Droid runs, the review, and the fix round.
  - Claude's merge-ready report asked: "Handle item 1 as recommended, then approve the merge and finish by the list above?" The user replied: "OK." Item 1 was the wording fix for the total while several items are read at the same time.
- **Outcome:**
  - **Before Droid.** `main` had moved to `c67703a`: PR #96 took D-035. Claude merged `main` into the branch and renumbered this change's decision to D-036.
  - **Droid's stop at T4.** Claude checked Droid's first hypothesis in a scratch copy: a new test passed on Droid's code and failed with `(2, 1)` under T4. Claude added it to task 4.1 (`ae04f15`), and resumed the session.
  - **Checks.** Backend 1082, frontend 314, and extension 168 tests passed, with both builds and strict validation. `scripts/docker-smoke.sh` passed 12 of 12, on the image built after Droid's run and again after the fix round.
  - **Benchmark.** An offline benchmark ran the same invented workload (50 items, 178 links, limit 60, 0.3–2.0 s latency) through `main` and the branch. The context pass went from 75.6 s to 19.2 s, the bar ended at 31 of 31 instead of 32 of 178, and at most 4 requests were in flight, with requests to one host at least 1 s apart.
  - **Browser check.** On a scratch container on port 8864, with an injected active run, the run bar read "Linked pages read: 7 of 20" while one of three sources was still unchecked.
  - **Review findings.**
    - `/code-review` (high) found one defect: a malformed address failed the run.
    - The independent spec sub-agent re-ran every named mutation, and the results matched the report. It confirmed that defect and found a second one: a source deleted during `_show_held_items` failed the run. It also found the total's overshoot while several reads are in progress, which is left to the user, and a wording gap in the report. Claude reproduced each finding before planning changes.
  - **Fix round 1.** Claude wrote group 8 and tried its tests and fixes in a scratch copy. A fresh sub-agent confirmed it and found four wording errors, which were fixed before Droid ran. Claude then re-ran O1–O4 on Droid's commit. A second `/code-review` found one nit (X hosts), which is recorded.
- **Problems / adjustment:**
  - **Claude's own T4 verification in the plan could not fail.** In the four tests it named, no progress commit followed the cut read. Next time, a mutation's named test is run against a prototype before the plan is committed.
  - **The plan did not say what `reachable_reads` does with an address that `safe_fetch` refuses.** Claude found it while Droid was still running, by reading the code. The fix-round tests came from that probe.
  - **A zsh variable with several test ids ran no tests,** because zsh does not split words. The O1 run was repeated with an array.

## 2026-11-22 — `improve-small-icon-legibility` (#43, part 2): plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After #64 merged, the user chose four issues to plan at the same time: "Start #43, #12, #40, and #65 in parallel."
  - After reviewing the four plans, the user decided: "#43: option A; #12: everything as recommended, network approved; #40: Proposal 1; #65: everything as recommended."
- **Outcome:**
  - **Checked on `main` `795c5e7`.** A planning sub-agent traced the blur: the bars of `icon.svg` are 38/1024 high, about 0.6 px at 16 px, and the square's edges fall on half pixels (2.56 px and 13.44 px). The extension's build copies `icon-192.png`, so its toolbar icon uses the same drawing.
  - **Three options were rendered** with the local headless Chrome 157 at 16 px and 32 px, on 1x and 2x screens, on light and dark tabs. Today's icon has 12 colors at 16 px; option A has 2.
  - **Browser choice of icons.** Chromium's `favicon_handler.cc` gives an SVG without `sizes` the same desktop score as an ideal size, and downloads the next candidate only if it scores higher, so the 32 px PNG proposed in #43 would never be used. Claude read the scoring code itself.
  - **Plan.** Option A of D1: every icon file drawn from one rule on a 16 × 16 grid by `make-icons.py`, the offline page's inline copy updated, two new tests in `install.test.ts`, and mutations G1–G6. Group 2 tells Droid not to run Docker. D-039.
  - **D-023 fresh-eyes check.** A sub-agent that saw only `tasks.md` and the code prototyped both tests and every mutation in a scratch worktree. Claude checked each finding before changing the plan; four were confirmed and applied:
    - the frontend has no `@types/node`, so `node:zlib` needs one line in `src/test/node-fs.d.ts`, or `npm run build` fails;
    - G5 named a variable the new code need not keep, so the mutation stopped the generator and was never applied;
    - one `expect` per pixel took about 5 s, Vitest's default timeout, so the tests compare in loops;
    - the PNG reader also requires interlace method 0.
- **Problems / adjustment:**
  - **The first draft said the extension's toolbar icon would become sharp.** That holds only for averaging over 16 × 16 blocks: Chrome 157 drawing the new 192 px PNG in `<img width=16>` still gave 7 colors. The design, the spec delta, the proposal, and D-039 now say it was not checked.

## 2026-11-22 — `improve-small-icon-legibility` (#43, part 2): implementation (Factory Droid, GPT-6.1 Sol)

- **Prompt as run (faithful excerpt):** "Implement OpenSpec change improve-small-icon-legibility (issue #43) in this worktree, on branch improve-small-icon-legibility. Claude Code committed the approved plan in fae68c8; the user approved it on 2026-11-22." "Do task groups 1 and 2 in order, using the openspec-apply-change skill and the tdd skill: write each task's tests first, run them, and watch each fail for the reason the task gives before you change the code; check a task off only after its verification passes; run each named mutation alone, inspect its result before the next, restore the code after each by editing the file back, and confirm the restore with git diff." The prompt selected option A, restricted icon generation to `frontend/scripts/make-icons.py`, required offline checks, Node 22.17.1, unchanged dependencies/locks, telemetry-disabled OpenSpec calls and separate group commits, prohibited protected plan/spec/log edits, destructive Git commands, Docker, port 8800, publishing and secrets, and required stopping with ranked diagnosis on unexpected results.
- **Tool / process:** Factory Droid with `openspec-apply-change` and `tdd`. Read the project context, approved proposal, design, full tasks and spec delta. Used the agreed real-file, DOMParser and inflateSync seams. Added only the two specified tests with a shared literal design pattern and the one-line `node:zlib` declaration; existing tests stayed unchanged.
- **Red → green:** Before artwork edits, the install suite returned exactly **2 failed, 5 passed**: SVG edge 164 had remainder 36 modulo 64; the first PNG mismatch was `icon-192.png`, block (2, 2), pixel (24, 24). Implemented the approved generator geometry, preserving the maskable box, regenerated all five files with the script, and changed only the offline icon's encoded href. The asset suite then passed **7 tests**, including byte-identical regeneration and offline embedding; it passed again after all mutations were restored.
- **Mutations:** Ran G1–G6 separately, inspected each failure, edited back, regenerated where applicable, and checked the restored asset/generator diff after each. Every named mutation was killed by its named assertion: G1 edge 397, G2 edge 398, G3 edge 164, G4 pattern mismatch with valid grid edges, G5 successfully regenerated thin PNG bars (first wrong pixel (60, 79), block (5, 6)), and G6 stale offline SVG equality. Each selected run had **1 failed, 6 skipped**. No invalid mutation or unexpected red/green occurred; no prompt adjustment was needed.
- **Verification / outcome:** Group 1 committed as `0df57ec` after frontend **316 tests / 14 files**, extension **168 tests / 7 files**, and both builds passed. Task 2.1 repeated both suites and builds: frontend **316 passed** (21.81 s), extension **168 passed** (11.96 s), TypeScript/Vite passed with **40 / 10 modules**, and the extension build check passed. Backend `uv run --offline pytest`: **1082 passed in 124.73 s**. That command automatically created its environment using 60 cached packages and built the local project; no separate backend install was run and no dependency or lockfile changed. Strict OpenSpec validation and `git diff --check` passed. Both required npm installs succeeded offline under Node 22.17.1; their existing deprecation warning was non-fatal.
- **Evidence / limits:** Commands, actual red/green results and all six mutation outcomes are in `docs/process/test-report-improve-small-icon-legibility.md`; group 2 records the report, this entry and final task completion. No protected planning artifact or decision/requirements log changed, and no temporary helper file was created. Docker smoke and the live/container/rendering checks remain unperformed for Claude Code review. No Docker, port 8800, push, merge, tag or PR action was taken. The session line is left to Claude Code.
- **Session:** `e32f4478-9215-41f2-b81c-e09f343362e7`, 145 turns, about 7.4 minutes. Claude Code added this line at review.

## 2026-11-22 — `improve-small-icon-legibility` (#43, part 2): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese):
  - The plan approval ("#43: option A; ...") covered Droid's run and this review.
  - Claude's merge-ready report asked: "Leave decision 1 unfixed as recommended, then approve #43's merge and finish by the list above?" The user replied: "OK, #43: not fixing, as recommended; merge approved." Decision 1 was the maskable icon's bars, 1 px off center.
- **Outcome:**
  - **Checks** on `f4b7f16`: backend 1082, frontend 316, extension 168, both builds, strict validation, `git diff --check`, and `scripts/docker-smoke.sh` 12 of 12 on `catchup:fix43-local`.
  - **Live check** on port 8843 with a fresh volume: the served icons and offline page matched the repository, and headless Chrome 157 drew the served `/icon.svg` with exactly two colors at 16 px and 32 px, on 1x and 2x, matching the planned pattern (`main`'s icon: 12 colors at 16 px).
  - **`/code-review` (high):** one nit, the maskable icon's bars 1 px off center; not fixed.
  - **Spec sub-agent:** no behavior defect; G1–G6 matched Droid's report. One test gap (F1) fixed in Claude's review commit: the SVG test now refuses elements and attributes it does not model, proved with mutations E1–E3 in a `git archive` export. Two pre-existing notes on the maskable icon (F2, F3) recorded, not fixed.
- **Problems / adjustment:**
  - **The planned SVG test modelled geometry only.** The plan's own red and green results held, but three render-changing edits passed it. Next time, a test that models a file format also refuses what it does not model.

## 2026-11-22 — `improve-digest-image-captions` (#65): plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After #64 merged, the user chose four issues to plan at the same time: "Start #43, #12, #40, and #65 in parallel."
  - After reviewing the four plans, the user decided: "#43: option A; #12: everything as recommended, network approved; #40: Proposal 1; #65: everything as recommended."
- **Outcome:**
  - **Checked on `main` `795c5e7`.** The summary's image text is only the `alt` attribute. Terence Tao's feed (read on 2026-11-22) shows formulas as `s0.wp.com/latex.php?latex=…` with `class="latex"`, the LaTeX source as `alt`, and no size. The extension and X report no image sizes, and `_dimension` reads only integers. Stored candidates and reused summaries would bypass a collection-time rule, so the plan filters again before the summary call and when a saved digest is read.
  - **Probes:** feedparser 6.0.14 keeps `width`, `height`, `class`, and `style` and drops `srcset`; `dom-accessibility-api` 0.5.16 and 0.6.3 do not name a `<figure>` from its `<figcaption>`, and give `<img alt="">` the role `presentation`; axe 4.14 reports no violation for an empty `alt` with a caption.
  - **Plan.** D1–D8: usually one image, at most 3; a stated width or height under 100 px is dropped; the stored `alt` is shown as a caption, old digests included; `<figure>` with `<img alt="">` and `<figcaption lang>`; three formula address rules. Four code groups and a checks group, with mutations C1–C6, S1–S4, R1, R2, H1, P1–P5, and U1–U5; the last group tells Droid not to run Docker. D-040. The user chose the recommendation for D1–D5. The #94 proposal had said the rest of #65 waits for #14; the user chose to do it now.
  - **D-023 fresh-eyes check.** A sub-agent that saw only `tasks.md` and the code prototyped all four code groups in a scratch worktree (1,112 backend and 318 frontend tests passed) and ran all 23 named mutations; each failed its named test. Claude checked each finding before changing the plan; five were confirmed and applied:
    - the images-off test passed on today's code, so it now first shows that a caption appears;
    - the runner test's "no `latex.php` in the message" could never fail, because the message lists no addresses, so it now checks the formula's `alt` and names the candidate exactly;
    - the imports that existing test files need, the directory the `grep` check runs from, and the test names for U1–U5.
- **Problems / adjustment:**
  - **Two of Claude's planned red results did not hold** (the images-off test and the address check). The prototype run caught both before Droid.

## 2026-11-22 — `improve-digest-image-captions` (#65): implementation (Factory Droid, GPT-6.1 Sol)

- **Prompt as run (faithful excerpt):** "Implement OpenSpec change improve-digest-image-captions (issue #65) in this worktree, on branch improve-digest-image-captions. Claude Code committed the approved plan in 1bc7959; the user approved it on 2026-11-22." "Do task groups 1 to 5 in order, using the openspec-apply-change skill and the tdd skill" and "write each task's tests first, run them, and watch each fail for the reason the task gives before you change the code"; "run each named mutation alone, inspect its result before the next, restore the code after each by editing the file back, and confirm the restore with git diff". The prompt chose the recommended D1–D5 options, forbade feed/web fetches, package/version changes, protected plan/spec/log edits, Docker and port 8800, publishing, destructive Git commands, hook bypass and secret handling. It required offline backend/npm checks, Node 22.17.1, one commit per group, a test report, and an immediate diagnostic stop on unexpected outcomes. Claude Code adds the session details at review.
- **Tool / process:** Read AGENTS.md, handoff/proposal context and every approved change artifact. Activated openspec-apply-change and tdd. OpenSpec reported spec-driven, ready, 0/10 tasks complete. Used the approved seams and Claude's recorded fresh-eyes probes. All tests used invented fixtures, no real feed/page/image or model request.
- **Test-first evidence:** Group 1's direct tests had 18 expected failures and 9 passes, and its caller tests both failed. Group 2's three tests failed for missing stored-candidate helper, old formula offered as I1, and saved formula served. Group 3's new rule and changed example failed, while the other six selected image tests passed. Group 4's four new tests and four affected existing cases failed (8 failed, 125 passed), then all 133 tests across the three affected files passed. No unexpected red/green outcome or implementation retry occurred.
- **Outcome / commits:** Group 1 `55834c4` excludes formulas and either stated side under 100; group 2 `babe238` refilters legacy candidates and excludes saved formulas without rewriting snapshots; group 3 `c5807bb` uses the exact approved caption prompt and examples, preserving no-image prompts, the cap of 3 and fallback; group 4 `6abefd2` shows text once as a language-tagged caption, omits blank text, removes failed figures and wraps captions. Group 5 records the checks, mutation evidence and final checkbox.
- **Mutations:** All 23, C1–C6, S1–S4, R1–R2, H1, P1–P5 and U1–U5, were killed by their named tests. Each was run alone, inspected before the next, edited back and confirmed against its exact pre-mutation git diff. No survivors, invalid attempts, or residual mutations. The report gives individual commands, counts and failure causes.
- **Final verification:** `uv run --offline pytest`: 1112 passed in 67.35s. Under Node 22.17.1, frontend 318 tests passed in 14 files and TypeScript/Vite build passed (40 modules); unchanged extension suite 168 tests passed in 7 files and TypeScript/Vite/build-content checks passed (10 modules). Strict OpenSpec validation returned "Change 'improve-digest-image-captions' is valid"; git diff --check passed. Offline npm ci succeeded in both directories with only the existing non-fatal whatwg-encoding deprecation warning.
- **Evidence / limits:** Full red/green results, test mapping, 23 mutation results and exact final checks are in `docs/process/test-report-improve-digest-image-captions.md`. No package or lock changes, stored-row rewrite, temporary helper, Docker, port 8800, container/volume action, push, merge, tag, PR or archive. Docker smoke and D5's feed comparison and live/browser checks remain explicitly for Claude Code's review; real-model image quality is the user's post-merge check. No stop diagnosis was needed.
- **Session:** `bb540958-2b83-4ff1-9501-a511a04bdbc1`, 274 turns, about 13.4 minutes. Claude Code added this line at review.

## 2026-11-22 — `improve-digest-image-captions` (#65): fix round 1 (Factory Droid, GPT-6.1 Sol)

- **Prompt as run (faithful excerpt):** "Fix round 1 for OpenSpec change improve-digest-image-captions (issue #65)." The previous worktree was removed, and this run resumed in Claude Code's review worktree on the same branch. "Claude Code's review confirmed two defects and one untested spec rule, and committed a new task group in 7757205, with wording fixes in 80494ac"; "Do only group 6, using the openspec-apply-change skill and the tdd skill". The prompt required exactly the specified red/green tests, M1–M3 one at a time with inspected results and saved-diff restore comparisons, all task-5.1 checks repeated, a Fix round 1 report section, one separate Droid log entry without session details, verified checkboxes and one group commit. Offline testing/install, Node 22.17.1, protected planning artifacts, no package changes, no Docker/port 8800/publishing/destructive Git commands/hook bypass/secrets, and immediate diagnosis/stop on unexpected outcomes remained mandatory.
- **Tool / reproduction:** Read AGENTS.md and group 6 first, then the named code and required change context. Used openspec-apply-change, tdd and diagnosing-bugs at the approved formula helper, feed parser and DigestArticle seams. The backend reproduction returned exactly 2 failures (new dotted codecogs rows) and 14 passes, including the new thumbnail guard. The saved-image regression failed with the specified undefined.trim TypeError.
- **Ranked hypotheses / confirmed causes:** (1) literal hostname comparison retains the trailing dot, predicting normalization fixes both formula rows; (2) unchecked saved JSON violates the assumed alt string type, predicting a runtime guard skips missing/null values and retains the chart; (3) broader upstream parsing/rendering defects would leave these regressions failing after the local fixes. The two-line fix, green checks, and M1/M2 confirmed 1 and 2; 3 was not supported. The approved fixtures already isolate both failures, so no additional probe, debug log or temporary helper was needed.
- **Outcome:** Added only two formula table rows, one media-thumbnail guard and one saved-image regression. Changed only hostname normalization in `is_formula_image` and the caption type guard in `ItemImages`; no other component logic changed. Named backend tests: 16 passed; named frontend test: 1 passed. Affected backend files: 121 passed; DigestArticle file: 14 passed. Groups 1–5, their tests except the explicitly allowed two added table rows, and their evidence are preserved.
- **Mutations:** M1 killed, 2 failed and 13 passed; M2 killed, 1 failed and 13 skipped with the same TypeError; M3 killed, 1 failed because the small thumbnail remained. Each ran alone, its result was inspected before the next, and the edited-back code's full git diff matched the baseline saved before that mutation. No survivor, invalid attempt, unexpected red/green result or implementation retry.
- **Final verification:** Backend `uv run --offline pytest`: 1115 passed in 33.59s. Under Node 22.17.1, frontend 319 passed in 14 files and TypeScript/Vite build passed (40 modules); extension 168 passed in 7 files and TypeScript/Vite/build-content checks passed (10 modules). Strict OpenSpec validation returned "Change 'improve-digest-image-captions' is valid"; git diff --check passed. Both offline npm ci installs succeeded, with only the existing non-fatal whatwg-encoding deprecation warning.
- **Evidence / limits:** The test report's new Fix round 1 section records actual red/green commands, ranked diagnosis, each mutation/restore result and final counts. Group 6 is one commit with checkbox-only task edits. No manifest/lock/package version change, stored-row rewrite, protected plan/spec/log edit, real feed/page/image/model fetch, Docker command, port 8800 or container/volume action, push, merge, tag, PR or archive. Docker smoke and live checks remain for Claude Code's review.
- **Session:** the same session, `bb540958-2b83-4ff1-9501-a511a04bdbc1`, resumed in Claude Code's review worktree: 360 turns, about 4.1 minutes. Claude Code added this line at review.

## 2026-11-22 — `improve-digest-image-captions` (#65): review (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - The plan approval ("#65: everything as recommended") covered Droid's runs, this review, and the fix round.
  - Claude's merge-ready report asked whether to accept decision 1 as recommended and approve the merge, together with two items for #12 and #40: "Handle all three as recommended?" The user replied: "OK." Decision 1 was the fallback captions' language, accepted as a known limit.
- **Outcome:**
  - **Checks:** backend 1112, then 1115 after the fix round; frontend 318, then 319; extension 168; both builds; strict validation; `git diff --check`; `scripts/docker-smoke.sh` 12 of 12 on images built before and after the fix round.
  - **Feed comparison (D5 step 1):** Terence Tao's feed had 10 formula candidates among 11 on `main` and none on the branch, with its one real image kept; Simon Willison's 19 candidates were the same on both.
  - **Browser check (D5 step 2)** on port 8865 with a stub model: visible captions under the images at 1280 px and 375 px, read once by assistive technology; a failed image disappears with its caption; no images or captions with images turned off.
  - **`/code-review` (high):** no findings, on the first run and on the fix round.
  - **Spec sub-agent:** all 23 named mutations matched. Two behavior defects (a saved image without `alt` text broke the page; a trailing-dot formula host was kept) and one untested spec rule (`media:thumbnail` sizes) went into fix round 1, checked by a fresh sub-agent before Droid ran. One decision for the user: fallback captions carry the digest's language.
- **Problems / adjustment:**
  - **The plan's guard trusted the saved data's shape.** `alt` had always been written as a string, so the plan called `trim()` directly. A reading view now checks the type of saved fields before using them.

## 2026-11-22 — `add-anthropic-provider` (#12): plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After #64 merged, the user chose four issues to plan at the same time: "Start #43, #12, #40, and #65 in parallel."
  - After reviewing the four plans, the user decided: "#43: option A; #12: everything as recommended, network approved; #40: Proposal 1; #65: everything as recommended."
- **Outcome:**
  - **Checked on `main` `795c5e7`.** Summaries and grouping call only `chat_json()`; the runner and the settings test also call `list_models()`, `usage_totals()`, and `close()`; errors cross the boundary as the `ModelError` subclasses of `llm/client.py`.
  - **Anthropic facts** come from Claude Code's `claude-api` reference (bundled with Claude Code 2.1.330, model table cached 2026-11-03) and from the source of `anthropic` 1.13.0 in the local uv cache, read without installing it. Claude checked the model IDs and prices, the default model, the fallback model list, the rule against OpenAI-compatible shims, and the SDK version that first sends API version `2026-10-21` (2.0.0) against the reference.
  - **Plan.** A separate `AnthropicModelClient` behind the existing interface, a provider column (migration `0009_model_provider`), a Provider select in Settings, and README provider docs, in four task groups with mutations A1–A10, P1–P6, and F1–F4. The implementer notes tell Droid not to run Docker. D-037. The user chose the recommendation for U1–U6.
  - **Dependency.** With the user's approval for the network, Claude added `anthropic>=1.13,<2` to `backend/pyproject.toml` and locked it at 1.13.0 (`anthropic-1.13.0-py3-none-any.whl`, 1,958,595 bytes, and `docstring_parser-0.18.0-py3-none-any.whl`, 22,484 bytes, per PyPI's metadata on 2026-11-22), committed with the plan, because Droid works offline.
  - **D-023 fresh-eyes check.** A sub-agent that saw only `tasks.md` and the code prototyped the adapter against `httpx2.MockTransport` with the cached SDK and ran every named mutation. Claude reproduced the key SDK behavior before changing the plan, and applied these:
    - SDK 1.13.0's typed `ModelInfo` turns `"12"` into 12 and `true` into 1, and a 200 HTML page raises `AttributeError`, so `list_models()` reads each page as raw JSON through `with_raw_response` (Claude's choice; the spec is unchanged);
    - usage counts in the tests use words, because the SDK also converts digit strings;
    - four `test_db.py` checks pin the head revision `0008`, and one settings test compares the whole answer, so the plan now allows those edits;
    - the exhaustion tests count calls, so A3 is caught;
    - exact request bodies for the provider tests, `"index": 0` on stream events, a new `httpx2.Client` inside the test factory (the SDK's `close()` closes it), the expected usage `(40, 20)`, README checks that ignore line wrapping, error tests for `list_models()`, `max_retries=0`, and the spend-limit `error_code`.
- **Problems / adjustment:**
  - **The first plan read the model list through the typed SDK call**, which could not meet the spec's "Invalid value" scenario. The fresh-eyes probe found it; reading raw JSON also keeps a wrong base URL from turning the Settings test into a server error.
  - **The plan forbade changing existing tests that the new migration and field must change.** The allowed edits are now listed.
  - **`uv run --no-project --with anthropic==1.13.0` did not work offline,** because the uv cache has the wheel but not PyPI's index. The sub-agent used the unpacked cache instead.
  - **Droid's first run stopped at once (session `f6a7abdc-b016-4ce6-a56d-a65a90bb84be`, 32 turns, about 0.7 minutes), as its stop rule says.** Task 2.2 required every test file of 2.1, including the README tests, and the full suite to pass, but task 2.3 writes the README. Claude confirmed the contradiction and changed only the two verification lines: 2.2 now leaves out `tests/test_readme_providers.py`, and 2.3 runs it and then the full suite. The fresh-eyes check had not caught it, because it checked each test against the code, not the order of the green checks.

## 2026-11-22 — `add-anthropic-provider` (#12): implementation, stop and resume (Factory Droid, GPT-6.1 Sol)

- **Prompt as run (verbatim opening, then a summary):** "Implement OpenSpec change add-anthropic-provider (issue #12) in this worktree, on branch add-anthropic-provider. Claude Code committed the approved plan in 2ca7990; the user approved it on 2026-11-22." Summary: Implement OpenSpec `add-anthropic-provider` (#12), all four groups of `openspec/changes/add-anthropic-provider/tasks.md` in order, using openspec-apply-change and tdd. Read AGENTS, the handoff/proposal and all change artifacts first; use the user's recommended U1–U6 choices. Write the agreed tests first and observe the specified failures, implement, then check off tasks only after their verification passes. Run every A1–A10, P1–P6, Doc and F1–F4 mutation alone, inspect each result before the next, restore by file editing and confirm each restore with git diff. Keep backend testing and dependency installation offline, use Node 22.17.1, change no dependencies or protected plan/spec/log files, and commit each group. No Docker, port 8800, live model API, real credentials, destructive Git commands, hook bypass, push, merge, tag or PR. Stop with diagnosing-bugs and ranked hypotheses if an expected red/green result does not hold.
- **Tool / model:** Factory Droid with openspec-apply-change, tdd and diagnosing-bugs. The runtime did not expose an authoritative model name to Droid here; Claude Code set the model in the heading from Droid's own fix-round entry of the same session. This single entry covers both parts of the implementation session and the earlier no-change session.
- **Earlier no-change session / ordering correction:** Session `f6a7abdc-b016-4ce6-a56d-a65a90bb84be` stopped before changing files because task 2.2 required the README test to pass before 2.3 wrote the README. Claude Code confirmed the contradiction and committed `410df93`, changing only those two verification lines. The implementation session started from the beginning on that corrected plan, after approved plan commit `2ca7990`.
- **First part:** The SDK version probe printed `1.13.0`; a MockTransport HTML-stream probe raised the expected `AssertionError` from `get_final_message()`, and its temporary script was removed. New client tests failed collection before implementation. Client tests then passed 48 cases, the unchanged OpenAI-compatible client passed 44, and the full backend passed 1130. Group 1 committed as `4c9710e`. Group 2 observed the missing factory/module, provider-column/field, arity, validation, key-rule, context-window and README failures; the six focused non-README files passed 133 cases, the full suite excluding README passed 1146, README/context/install checks passed 28, then all 1147 backend tests passed. Group 2 committed as `d351a00`. Group 3's new/updated Settings checks first reported 18 failed and 44 passed as expected.
- **Initial failure / stop:** The first group-3 green attempt reported 61 passed and 1 failed. An extra assertion in the new-provider test used `screen.getByText(/Saved key ending in/)`, which matched both the successful connection status and the saved-key hint. Droid stopped with group 3 uncommitted and 3.2 unchecked instead of changing the test on its own.
- **Diagnosis / amendment:** Activated diagnosing-bugs. Ranked hypotheses: (1) ambiguous selector matching two legitimate elements, (2) duplicate page rendering, (3) stale asynchronous key/status state. The failure's two elements supported the first cause. Claude Code agreed and authorized only the one-line replacement `expect(document.getElementById('key-saved')).toHaveTextContent('Saved key ending in 7d2e')`, following existing tests. No requirement or production-code change was needed for this failure.
- **Resumed prompt (faithful excerpt, condensed):** Continue from the group-3 stop, change only the ambiguous assertion to the approved `key-saved` assertion, rerun task 3.2, then F1–F4 one at a time with inspected results and exact restores. Commit group 3, then complete group 4 in order. Preserve both stops, their causes and the approved one-line fix in the report and this single log entry; leave session id/turns/minutes to Claude Code. All prior scope, offline, dependency, Docker, secret and Git restrictions remain.
- **Resumed implementation:** Applied exactly the approved assertion change. Task 3.2 then passed 321 tests in 14 files and the TypeScript/Vite build. F1–F4 each failed the expected tests and were restored, after which the Settings file passed all 62 tests. Group 3 committed as `afa3cc7`, with the stop, ranked diagnosis and confirmed selector cause in its commit message.
- **Final mutations:** A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, P1, P2, P3, P4, P5, P6, Doc, F1, F2, F3 and F4 were all caught. Each was applied and inspected alone, edited back, and its restore checked against the pre-mutation diff/baseline. A7 failed all 48 mocked client cases, including the host-environment isolation check; no network request escaped MockTransport. The first Doc restore misplaced a blank line; the diff exposed it and it was edited back exactly before proceeding. There were no mutation survivors. The test report records every failing test and count.
- **Final verification:** Task 4.1: backend `uv run --offline pytest`, **1147 passed** in 48.98s, with two intentional malformed-usage Pydantic warnings. Frontend `npm test -- --run`, **321 passed in 14 files** (8.55s); `npm run build` passed TypeScript and Vite (40 modules). Extension offline npm ci added 120 locked packages, `npm test -- --run` passed **168 tests in 7 files** (2.55s), and `npm run build` passed TypeScript, Vite (10 modules) and its build checker. Node was 22.17.1. Strict OpenSpec validation and git diff --check passed. Existing npm `whatwg-encoding` deprecation warnings were non-fatal.
- **Evidence / limits:** `docs/process/test-report-add-anthropic-provider.md` records commands, counts, both probes, every mutation, and both stops and corrections. Group 4 completes the evidence and task checkboxes in its own commit. Package manifests/lockfiles, the OpenAI client, prompts, summarization/grouping modules, extension source and protected planning/decision/requirements files stayed unchanged. All new Anthropic traffic used invented keys and MockTransport host checks; no real API or credential was used. No Docker, port 8800, container/volume, push, merge, tag or PR action was taken. Docker smoke and live checks remain for Claude Code's independent review.
- **Sessions:** `f6a7abdc-b016-4ce6-a56d-a65a90bb84be`, 32 turns, about 0.7 minutes (it stopped before any change); then `c0edcb50-f85d-4256-b7a4-85304227311c`, 203 turns (about 15.5 minutes) until the stop at task 3.2, and 289 turns (about 5.5 minutes) after it was resumed in Droid's worktree. Claude Code added this line at review.

## 2026-11-22 — `add-anthropic-provider` (#12): fix round 1 (Factory Droid, GPT-6.1 Sol)

- **Prompt as run (verbatim excerpts):** "Fix round 1 for OpenSpec change add-anthropic-provider (issue #12). You finished groups 1-4 earlier in this session. Your earlier worktree was removed after review; you now work in Claude Code's review worktree, which has the branch add-anthropic-provider checked out." "Do only group 5, using the openspec-apply-change skill and the tdd skill:" "Check each task off only after its verification passes, and commit group 5 when it is done. Do not change groups 1-4 or their tests, except where group 5 says so." The prompt names plan commits `2207837` and `01645df`, requires N1–N6 individually with inspected results and exact diff restores, repeated task-4.1 checks, a report section and one round entry. It retains offline tests/installations, Node 22.17.1, no dependency or protected-artifact changes, no real APIs/credentials, Docker/port-8800 restrictions, no destructive Git or hook bypass, no publishing, and immediate diagnosis/stop on unexpected red/green results.
- **Tool / process:** Factory Droid, GPT-6.1 Sol, with openspec-apply-change, tdd and diagnosing-bugs. Resumed in the review worktree from `01645df`. Read the revised design D7/D9 and group 5, and used only its agreed adapter/MockTransport and rendered-Settings seams. Re-derived the changed units from mapped connection errors, once-per-answer usage over all attempts, and current-provider-only visible models with automatic saving of the tested configuration.
- **Reproduction / ranked hypotheses:** Three new backend cases failed exactly as specified: raw ReadTimeout, raw RemoteProtocolError, and `(12, 5)` instead of `(25, 12)`. The three new Settings cases produced one failure (Claude options under OpenAI-compatible) and the two expected passes (switch back without testing; test saved Anthropic). Ranked explanations: (1) missing transport mapping, top-level-only accounting and an unguarded late response; (2) SDK conversion/merging losing data, less likely given the exact raw exceptions and top-level total; (3) bad fixtures/duplicate rendering, less likely given the two controls. Green checks and isolated mutations confirmed 1.
- **Outcome:** Extended only the permitted stream helper and added three backend cases and three Settings cases, without changing existing tests otherwise. Mapped raw transport errors without retry; summed SDK iteration-object input/cache/output integers when present, otherwise top-level usage, under one lock; initialized and updated the live provider ref and guarded both visible-model setters. Kept automatic saving of the tested configuration and no-model status unchanged. The three-file backend selection passed 58 cases; full backend passed 1150; frontend passed 324 in 14 files and its TypeScript/Vite build.
- **Mutations:** N1 caught by both stream-cut cases (2 failed); N2 by fallback usage (1 failed); N3 by the pending-response option list (1 failed, 64 skipped); N4 by both no-test switch-back and pending-response tests (2 failed, 63 skipped); N5 by the saved-Anthropic tested list (1 failed, 64 skipped); N6 by the pending-response test's second PUT, which sent a Claude model despite correct visible options (1 failed, 64 skipped). Each mutant was applied alone and inspected before the next, edited back, and its complete `git diff --binary --no-ext-diff` compared exactly with the saved pre-mutation diff. All six restores matched; the temporary baseline was removed. No survivors, invalid mutation attempts or unexpected red/green results occurred.
- **Final verification:** Repeated task 4.1 after all restores. Backend `uv run --offline pytest`: **1150 passed, 2 warnings in 36.02s**. Frontend `npm test -- --run`: **324 passed in 14 files**, 6.85s; `npm run build`: TypeScript/Vite passed, 40 modules, 412ms. Extension offline npm ci added 120 locked packages; **168 tests passed in 7 files**, 1.92s; TypeScript/Vite/build checker passed, 10 modules, 302ms. Frontend offline npm ci before testing added 124 locked packages. Node was 22.17.1. Strict OpenSpec validation and git diff --check passed. The two existing malformed-usage Pydantic warnings and npm deprecation warning were non-fatal.
- **Evidence / limits:** Added the actual red/green results, commands/counts and N1–N6 outcomes under "Fix round 1" in `docs/process/test-report-add-anthropic-provider.md`. Only group 5 is checked off in this round, in one group commit. No plan deviation, package/lockfile change, protected planning/decision/requirements edit, real model request, Docker/container/volume action, port 8800 access, push, merge, tag or PR. The OpenAI client, prompts, summary/group modules and extension source stayed unchanged. Docker smoke and live checks remain for Claude Code's review; session metrics are left to Claude Code.
- **Session:** the same session, `c0edcb50-f85d-4256-b7a4-85304227311c`, resumed in Claude Code's review worktree: 418 turns, about 7.1 minutes. Claude Code added this line at review.

## 2026-11-22 — `add-anthropic-provider` (#12): review (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - The plan approval ("#12: everything as recommended, network approved") covered Droid's runs, this review, and the fix round.
  - The review found that a server-side fallback undercounts usage, which design D9 had chosen. Claude asked whether to count every attempt from `usage.iterations` and change D9, together with two items for #65 and #40: "Handle all three as recommended?" The user replied: "OK."
  - Claude's merge-ready report asked: "Approve #12's merge and the steps above?" The user replied: "Approve #12's merge; #40 decisions 1–4 as recommended; Docker is started."
- **Outcome:**
  - **Checks:** backend 1147, then 1150 after the fix round; frontend 321, then 324; extension 168; both builds; strict validation; `git diff --check`; `scripts/docker-smoke.sh` 12 of 12 on images built before and after the fix round.
  - **Live check** on port 8812 with a local stub of the Anthropic Messages API: a wrong key gave `auth_failed`; the model list was read over two pages with `claude-opus-5-5` first and the retired model left out; a run with Simon Willison's feed summarized 5 of 5 items and grouped them. Every Messages request held only `fallbacks`, `max_tokens` (16,000), `messages`, `model`, `stream`, and `system`; requests for `claude-opus-5-5` went to `?beta=true` with `server-side-fallback-2026-07-01` and `fallbacks: "default"`; the run counted 60 input and 30 output tokens for 6 calls. In Settings, switching to OpenAI-compatible showed its default address, an empty model list, and no saved key, and switching back restored the saved configuration; at 375 px the page did not scroll sideways.
  - **`/code-review` (high):** one confirmed defect, a stream cut by the network that failed the whole run (fixed in the fix round); a second finding, an output floor above some models' output caps, was rejected, because every non-retired model allows at least 64,000 output tokens.
  - **Spec sub-agent:** all 21 named mutations matched. Confirmed and fixed in the fix round: the same stream defect, the fallback usage undercount (the user's decision), a test that finished after a provider switch showing its models under the other provider, and no test for switching back to the saved provider without a test. A fresh sub-agent checked the new task group before Droid ran, and six of its findings went into `01645df`, among them two untested parts of the Settings fix (the ref set at page load, and the model kept under the check).
  - **Recorded, not fixed:** choosing a model while another provider than the saved one is selected cannot happen in the page, because the list is empty until a test succeeds, so its guard has no test; `save()` setting the saved provider has no test of its own; several sensible behaviors that the plan did not list (the typed key cleared on a provider switch, the test endpoint's default address per provider, a blank key falling back to the saved one, the runner's provider check before it stores a context window, and the model-list guard against a repeated `last_id`); and three spec scenarios checked only by combining unit tests.
- **Problems / adjustment:**
  - **Two plan errors stopped Droid early:** the README test order, and, later, Droid's own over-broad assertion. Both stops were right; the first was Claude's, and is in the plan entry.
  - **D9 trusted top-level `usage`.** The `claude-api` reference says it covers only the attempt that produced the message. A plan that reads a provider's usage now reads how its fallback reports usage first.

## 2026-11-22 — `add-bilibili-sources` (#40): research, proposals, and plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After #64 merged, the user chose four issues to plan at the same time: "Start #43, #12, #40, and #65 in parallel."
  - After the research and two proposals, the user chose: "#40: Proposal 1".
  - After the plan, Claude asked whether to handle the three open items (this plan among them) as recommended; the user replied: "OK." That approved the plan with U1–U7 as recommended.
- **Outcome:**
  - **Research on `main` `795c5e7`.** How YouTube channels and podcasts are checked and summarized, every list of source kinds and Creator-updates reasons, discovery and preview, and the specs. Externally: how open-source tools list an uploader's videos and read subtitles (yt-dlp's Bilibili extractor and RSSHub's Bilibili routes, read on GitHub), risk control (WBI signing, `-352`, `-412`), and subtitles, which come back only to a logged-in session. No request was made to Bilibili.
  - **Terms**, read before any proposal, as the user's rules require: Bilibili's user agreement (updated 2025-04-30, effective 2025-05-07), the Open Platform developer agreement (updated 2025-05-28), RSSHub's licence, and the public RSSHub instances, each for local storage, derived results, deletion after stopping, and personal or research exceptions. Section 5.6(3) of the user agreement forbids getting the platform's content by any automated program without prior written permission, "for any reason" (translated from Chinese), with no personal or research exception. Claude checked that clause and the dates on the page itself. The research also records the January 2026 lawyer's letter that closed the main public documentation of Bilibili's web APIs.
  - **Two proposals:** Proposal 1, a user-run RSSHub that CatchUp reads, so CatchUp never contacts Bilibili; Proposal 2, a native source kind that calls Bilibili's web API. Claude recommended Proposal 1, and the user chose it. Claude confirmed in RSSHub's source that subtitles arrive as `data:` SRT attachments, and only in JSON Feed output.
  - **Plan.** Seven task groups with 16 named mutations: the `safe_fetch` exception for exactly the configured RSSHub origin and the Bilibili host rule, reading an uploader from RSSHub's JSON Feed, preview and confirm, subtitles and the new Creator-updates reason, the kind in the frontend and the extension, the optional `compose.rsshub.yaml`, and checks. No migration, no new dependency, and no change to `Settings.tsx` or `api/settings.py`. D-038.
  - **D-023 fresh-eyes check.** A sub-agent that saw only `tasks.md` and the code prototyped groups 1–6 in a scratch worktree (1,166 backend, 319 frontend, and 169 extension tests passed). Claude checked the key findings before changing the plan; all 14 were applied, among them:
    - respx's default `assert_all_called=True` would fail every test with a route that must stay uncalled;
    - the redirect test needs the `resolve` fixture to know `10.0.0.5`, or it fails with `fetch_failed`;
    - mutation P2 could not be caught by a Bilibili address alone, so the test adds a non-Bilibili attachment address;
    - the README instructions differ for the published image, whose `.env` has no `COMPOSE_FILE` line, and for a source build;
    - several red results named the wrong reason, and two helpers needed to be importable by later tasks.
- **Problems / adjustment:**
  - **Fetching tools were limited.** WebFetch was not available to the research sub-agent, so it read the terms pages in the built-in browser and GitHub sources with `gh api`.
  - **The planned P2 test could not fail.** Group 1 refuses Bilibili hosts before any request, so a Bilibili attachment's route stays uncalled with or without the mutation; the fresh-eyes prototype showed it.

## 2026-11-23 — `add-bilibili-sources` (#40): implementation, stop and resume (Factory Droid; model not exposed in this session)

- Prompt (verbatim opening, then Droid's summary): "Implement OpenSpec change add-bilibili-sources (issue #40) in this worktree, on branch add-bilibili-sources. Claude Code committed the approved plan in 9d6eb81 and merged main into the branch in ec98682; the user approved the plan on 2026-11-22, with U1-U7 as recommended." Summary: "Implement approved OpenSpec change `add-bilibili-sources` (#40). Follow `tasks.md` groups 1–7 in order with `openspec-apply-change` and `tdd`; write the group's failing tests first, verify before checking off, and commit after every group. Run every named mutation alone, record its failure, and restore by file edit with `git diff`. Use offline backend commands and Node 22.17.1 with cached locked npm installs. No network requests, Docker commands, port 8800, dependency changes, plan/spec edits, push, merge, tag, or PR. Stop on unexpected red/green or blockers. Write the test report and usage entry; leave session metadata to Claude Code."
- Outcome: Implemented centralized Bilibili-host refusal; the exact first-hop RSSHub-origin exception; uploader recognition, JSON Feed and inline SRT reading; preview/confirm and collection with subtitle-only summaries; late-subtitle recovery and Creator updates after the wait; accessible Sources/Home/popup labels and public addresses; optional Compose override and terms/cookie/public-instance documentation. All 21 tasks completed with group commits. Final checks: **1166 backend tests**, **321 frontend tests**, **169 extension tests**, both TypeScript/production builds, strict OpenSpec validation, and plan-commit whitespace check passed. All **17 named mutations** were killed separately and restored. See `test-report-add-bilibili-sources.md` for commands, output, and red/green evidence.
- Problems / adjustment: Group 3's first green attempt had **1 failed, 81 passed**. Stopped and ranked (1) wrong timestamp expectation, (2) parser timezone normalization, (3) response encoding. Claude Code confirmed (1): existing previews serialize UTC with `Z`, not `+00:00`. The user explicitly authorized changing only the new expected timestamps with `.isoformat().replace("+00:00", "Z")`, not API serialization. The focused suite then passed **82 tests** and the full suite **1156**. C3 ran in group 3 and C1/C2 in group 4, as the task file specifies. Both offline npm installs succeeded, with only a `whatwg-encoding` deprecation warning.
- Boundaries / handoff: No real network, Docker, live provider, cookie, secret, or port-8800 access. No dependency or lockfile changes and no external writes. Claude Code runs Docker smoke and the local-RSSHub live check during review. Session id, turns, and minutes are left for Claude Code to fill in.
- Session: `faf98979-450d-40df-900b-4c0c4309f85a`, 157 turns (about 8.1 minutes) until the stop in group 3, then 334 turns (about 13.7 minutes) after it was resumed in Droid's worktree. Claude Code added this line at review, and moved this entry from the top of the file to its place in date order.

## 2026-11-24 — `add-bilibili-sources` (#40): fix round 1 (Factory Droid; model not exposed in this session)

- Prompt (verbatim excerpts): "Fix round 1 for OpenSpec change add-bilibili-sources (issue #40)." "Do only group 8, using the openspec-apply-change skill and the tdd skill:" "Check each task off only after its verification passes, and commit group 8 when it is done. Do not change groups 1-7 or their tests, except where group 8 says so."
- Outcome: Existing Bilibili uploaders are now reported as duplicates before preview requests RSSHub or confirmation uses its cache/RSSHub. Added the specified third-party RSSHub-image disclosure and older-CatchUp version warning, the two exact new tests, and the two permitted README-test phrases. Final checks: **1168 backend tests**, **321 frontend tests**, **169 extension tests**, both TypeScript/production builds, strict OpenSpec validation, and `git diff 9d6eb81 --check` passed. All six mutations M1–M6 were killed individually and restored, with byte-for-byte comparisons against the saved uncommitted diff. See the "Fix round 1" section of `test-report-add-bilibili-sources.md`.
- Problems / adjustment: Initial verification matched the plan: **2 failed, 1 passed**. The duplicate preview returned `rsshub_failed`, and the README omitted the disclosure; the feed-limit/spacing guard already passed and was later killed separately by M2 and M3. After the fixes, all three checks passed and the named backend suite passed **149 tests**. No unexpected test result or plan adjustment was needed. Both cached npm installs succeeded with only the existing deprecation warning; the first offline backend run created this worktree's locked virtual environment.
- Boundaries / handoff: Group 8 only; no dependency/lockfile, proposal, design, or spec changes. No network requests, Docker commands, secrets, port-8800 access, or external writes. Temporary diff-comparison files were removed. Claude Code runs Docker smoke and the live checks at review.
- Session: the same session, `faf98979-450d-40df-900b-4c0c4309f85a`, resumed in Claude Code's review worktree: 445 turns, about 7.3 minutes. Claude Code added this line at review.

## 2026-11-24 — `add-bilibili-sources` (#40): review (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - The plan approval ("OK", to handling the open items as recommended) covered Droid's runs, this review, and the fix round.
  - The review found four points that changed only the spec delta and design.md, and Claude asked about them before the fix round. The user replied: "Approve #12's merge; #40 decisions 1–4 as recommended; Docker is started."
  - Claude's merge-ready report asked whether to skip a live check against a real RSSHub (decision 1) and approve the merge. The user replied: "#12 is merged; approve #40's merge, decision 1 as recommended." A real RSSHub was not run: it would download a third-party image and request Bilibili from this machine.
- **Outcome:**
  - **Checks:** backend 1166, then 1168 after the fix round; frontend 321; extension 169; both builds; strict validation; `git diff --check`; `scripts/docker-smoke.sh` 12 of 12 on images built before and after the fix round.
  - **Live check** on scratch containers with a local stand-in for RSSHub that served the repository's invented JSON Feed fixture (no real RSSHub, and no request to Bilibili): the space address previewed as a Bilibili uploader, a video page was refused, following worked, and a run summarized the video with subtitles from its SRT while the two without subtitles waited; the stand-in saw only the preview and the run's check. After the fix round, with the stand-in answering 503, an already followed uploader was still reported as a duplicate by preview (422) and confirm (409) without any RSSHub request.
  - **`/code-review` (high):** no findings on the first run; one wrapping nit in the README on the fix round, fixed in the review commit.
  - **Spec sub-agent:** no path by which CatchUp requests a Bilibili host; all 17 named mutations matched. Fixed in the fix round: a followed uploader was not reported as a duplicate while RSSHub failed; the README did not say the RSSHub image is a third-party download, nor that an older published image lacks this change; no test covered the uploader request's size limit and spacing. A fresh sub-agent checked the new group before Droid ran; its findings went into `3aeca4c`.
  - **The user's four decisions** (spec delta and design.md only): the not-configured message applies to uploader addresses; RSSHub's rate limiting is reported as rate limiting; the connect-time exception's scope (every hop of one fetch, reachable only through DNS rebinding of the operator's own RSSHub host) is described as it is; Bilibili images in other sources stay out of this change.
- **Problems / adjustment:**
  - **The machine restarted during the review.** The scratchpad, with Droid's prompt files and logs, was cleared and the review worktrees were lost; everything was committed, so the worktrees were recreated from the branch. Session data had already been recorded.
  - **Droid put its implementation entry at the top of this log.** Claude moved it into date order, and the fix round's task said where its own entry goes.

## 2026-11-25 — `improve-topic-grouping` (#32): plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After #40 merged, the user chose three issues to plan at the same time: "Start #4, #54, and #32 in parallel."
  - After reviewing the three plans, the user decided: "Approve all three plans as recommended; conflicts approved in advance." The advance approval covers merge conflicts between #4 and #54 in which each side only adds its own lines: Claude keeps both sides, renumbers the second migration to `0011`, and re-runs the checks; any other conflict still stops for the user.
- **Outcome:**
  - **Checked on `main` `145811f`.** The grouping instruction `group_messages` has not changed since 89bdc02 (2026-10-03, per `git log -L`), and nothing limits the number of topics. Batch calls reuse the single-call path. Several test models route on words in the system text, which the new text keeps.
  - **Plan.** A topic limit of ⌈√(2n)⌉ topics for n items, at most n and 12, in the grouping and merge instructions, with rules for broad topics, titles, and overviews; the merge input gains each batch topic's item count; the limit is guidance only. Three task groups with mutations L1–L3, P1–P4, K1–K2, K1m–K2m, and B1–B3; no migration; the implementer notes tell Droid not to run Docker. D-043. The user chose the recommendation for D1, D2, and D7: guidance only, the ⌈√(2n)⌉ limit, and a quality check on the user's next 2–3 real digests after the merge.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the change folder and the code prototyped both code groups (1,293 backend tests passed) and ran every named mutation; each failed its named tests. Claude checked its five findings against the code and applied all five:
    - the guidance-only rule had no test on the batched path (two mutations after the merge call passed the suite), so a test and mutations K1m and K2m now cover it;
    - the spec delta now says that the one-item text replaces the broad-topic points, and lists the merge call's rules instead of "the same rules";
    - the reach of one assertion, K2's failure (`StopIteration`), and a line reference.
- **Problems / adjustment:**
  - **The spec delta said "no further model call" for every grouping answer, but the plan tested it only for single calls.** The prototype run caught it before Droid.

## 2026-11-25 — `improve-topic-grouping` (#32): implementation (Factory Droid, GPT-6.1 Sol)

- **Prompt excerpt:** "Implement the OpenSpec change `improve-topic-grouping` (issue #32) in this repository." "Work through task groups 1 to 3 of `tasks.md` in order, using the `openspec-apply-change` skill, and complete every task with the `tdd` skill: write the task's tests first, run them, and watch each fail for the reason the task gives; then implement until they pass." "Run each named mutation alone, record which tests fail, and restore the code exactly". The prompt also required offline checks, no dependency changes, commits after each group, no Docker or port 8800, and no edits to the approved planning artifacts or decision/requirements logs.
- **Outcome:** Implemented the exact approved grouping and merge instructions, the item-count topic limit, and merge input item counts. The limit remains guidance only, with no validation, fallback, token-budget, batch-packing, runner, API, schema, or frontend changes. Appended 25 backend test cases without changing existing tests. Group 1 committed as `508bd3a`; group 2 as `21cd538`; group 3 records the checks and report.
- **Test-first evidence:** Before production edits, group 1 returned `21 failed, 1 passed`, with the specified import/signature/phrase failures and the existing-behavior runner keep test passing. After group 1, the group 2 additions returned `2 failed, 1 passed` at the specified merge seams, with batch limits already correct. All 15 isolated mutation runs (14 distinct named mutations, P3 repeated for batching) failed their expected tests; each restored `git diff` exactly matched its saved pre-mutation diff.
- **Verification:** Final `uv run --offline pytest`: `1294 passed, 2 warnings`; frontend: 336 tests in 14 files and build passed; extension: 169 tests in 7 files and build passed; strict OpenSpec validation and `git diff --check` passed. Both Node installs used 22.17.1 and the offline locked cache; manifests and lockfiles are unchanged. Details, timings, commands, and mutation-to-test mapping are in `docs/process/test-report-improve-topic-grouping.md`.
- **Session:** `c60214ff-1f66-4e43-b786-e36255aedc59`, 200 turns, about 8.5 minutes. Claude Code added this line, and the heading's dash, at review.
- **Problems / adjustments:** None. No unrelated test failed. The two backend warnings are from unchanged malformed-usage Pydantic tests; npm reported the cached `whatwg-encoding` deprecation. Docker smoke and the live stub-model check remain for Claude Code review, and real-model quality remains the user's post-merge D7/Q1 check. No real credentials or network were used.

## 2026-11-25 — `improve-topic-grouping` (#32): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): the plan approval ("Approve all three plans as recommended; conflicts approved in advance") covered Droid's run and this review. Claude's merge-ready report covered #32, #54, and #4 in one question. The user replied: "Decision 1 as recommended, A; approve the three merges and wrap up." Decision 1 concerned #54 only; #32 had no decision.
- **Outcome:**
  - **Checks:** backend 1294 on Droid's head `cf0c6e8`, 1295 with Claude's review test; frontend 336; extension 169; both builds; strict validation; `git diff --check`; `scripts/docker-smoke.sh` 12 of 12 on `catchup:fix32-local`.
  - **Live check** on port 8832 with a fresh volume and a local OpenAI-compatible stub: 7 pages saved through the extension API; the run's one grouping call asked for "use at most 4 topics" over 7 refs; the stub answered 6 topics, and the digest kept all 6 in the model's order, with no further model call (8 calls: 7 summaries and 1 grouping).
  - **`/code-review` (high):** two nits: the Droid entry's heading used a comma instead of the log's dash (fixed), and the merge input's key `items` could read as a list (kept: the plan and tests pin it).
  - **Spec sub-agent:** no behavior defect; all 15 named mutation runs failed their tests. Claude verified its findings: the merge limit was tested at one value on a plateau (`topic_limit` is 5 for 9 to 12 items) and the merge input's counts only where each batch answered one topic, so mutations that hard-code 5, use one item fewer, or count the batch instead of the topic passed the suite. Claude added `test_merge_limit_and_counts_follow_the_items_of_each_topic` (13 items in batches of 5, 5, and 3; limit 6; counts 3, 2, 5, 3), and showed each of those three mutations fails it. The order of the text's parts, a key's place in the merge input, and a double space are recorded as literal-string survivors. Two table rows in `tasks.md` lost their indent in Claude's plan fix; Claude restored it.
- **Problems / adjustment:**
  - **The plan's batch fixture sat on a plateau of the limit formula,** so its merge-limit assertion could not tell the right count of items from a wrong one. Fixtures for a formula now need a value where neighbouring inputs give different results.

## 2026-11-25 — `add-link-depth-setting` (#54): plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After #40 merged, the user chose three issues to plan at the same time: "Start #4, #54, and #32 in parallel."
  - After reviewing the three plans, the user decided: "Approve all three plans as recommended; conflicts approved in advance." The advance approval covers merge conflicts between #4 and #54 in which each side only adds its own lines: Claude keeps both sides, renumbers the second migration to `0011`, and re-runs the checks; any other conflict still stops for the user.
- **Outcome:**
  - **Checked on `main` `145811f`.** The links per item, the per-run limit, and author replies come only from environment settings. One budget list covers every context fetch and robots.txt; an item that meets an empty budget keeps `context_status` NULL, so a later run gathers it. A probe showed that `related_links` with a limit of 0 returns one link.
  - **Plan.** A Linked pages choice (Off, Shallow, Normal) stored in `app_settings.link_depth` (migration `0010_link_depth`) and read once when a run starts. A new `context/depth.py` maps it to links per item, the per-run budget, and author replies; Off reuses the spent-budget path; the preferences API reports the server's numbers for the Settings labels. Five task groups with mutations L1–L7, G1, R1–R3, A1–A2, M1, and U1–U4; the implementer notes tell Droid not to run Docker. D-042. The user chose the recommendation for U1–U3: no Deep level in this change (#54 stays open, and the PR will say "Part of #54"), the environment settings set Normal, and Off makes no context request.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the change folder and the code prototyped all groups (1,299 backend and 340 frontend tests passed) and ran every named mutation. Claude checked each of its ten findings against the code and applied all ten:
    - two more existing Settings tests answer the preferences request without the new fields, which the page reads directly, so the plan now lists four mock answers to change;
    - a run with no saved Digest settings had no test (mutation R3 survived the suite), so a test now covers it;
    - respx's `assert_all_called=False`, the README paragraph as one unwrapped line for the phrase test, running the links test on its own past a collection error, setting the item's `entry_author` through a session, a second render only after unmounting the first, and line references.
- **Problems / adjustment:**
  - **The plan's list of existing tests to change missed two mock answers**, so Droid would have had to stop. The prototype also showed that "No level saved" was covered only for upgraded rows.

## 2026-11-25 — `add-link-depth-setting` (#54): implementation (Factory Droid, GPT-6.1 Sol)

- **Prompt (faithful excerpt):** "Implement the OpenSpec change `add-link-depth-setting` (issue #54) ... Work through task groups 1 to 5 of `tasks.md` in order, using the `openspec-apply-change` skill, and complete every task with the `tdd` skill: write the task's tests first, run them, and watch each fail for the reason the task gives; then implement until they pass. ... Run each named mutation alone, record which tests fail, and restore the code exactly ... Commit after each task group." The request required offline checks, locked offline npm installs with Node 22.17.1, unchanged dependencies and protected planning files, and no Docker, port 8800, push, merge, tags, or PR.
- **Outcome:** Implemented Off/Shallow/Normal limits, reversible `0010_link_depth`, validated preferences with server numbers, the run-start settings snapshot, no-request Off with saved replies preserved, README guidance, and the accessible Settings choice. Added 30 backend cases and four frontend tests at the planned seams; changed only the authorized existing test expectations/mocks. Final checks: **1,299 backend tests passed**, **340 frontend tests passed**, **169 extension tests passed**, both production builds, strict OpenSpec validation, and `git diff --check`. All 18 named mutations failed their required tests, individually, with exact saved-diff restoration. Commits were made after each task group. See `test-report-add-link-depth-setting.md` for test-first output, scenario mapping, mutation results, and final command output.
- **Session:** `7649ce6d-11fd-4b8f-b30a-090b87f7eb66`, 298 turns, about 12.7 minutes. Claude Code added this line at review.
- **Problems / adjustment:** Moved aggregate respx request-count assertions inside its active context during the red phase to avoid reset histories. An initial malformed R1 replacement omitted a newline and caused a collection SyntaxError; restored and compared the original diff, then reran the correctly formed mutation and observed its required behavioral failure. No plan redesign, dependency change, unrelated test failure, real provider request, or live credential. The two existing Pydantic serializer warnings remain. Docker smoke, live checks, independent review, and the user's post-merge token comparison are left to their designated review/user stages.

## 2026-11-25 — `add-link-depth-setting` (#54): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): the plan approval ("Approve all three plans as recommended; conflicts approved in advance") covered Droid's run and this review. Claude's merge-ready report asked one question about the note's wording (decision 1: rewrite it, A, or keep it, B). The user replied: "Decision 1 as recommended, A; approve the three merges and wrap up."
- **Outcome:**
  - **Checks:** backend 1299 on Droid's head `d65f875` (unchanged count after Claude's review commit, which strengthens one test and adds a README phrase); frontend 340; extension 169; both builds; strict validation; `git diff --check`.
  - **Docker smoke failed first** (6 of 12): `scripts/docker-smoke.sh` compares the whole preferences answer twice, and this change adds three fields to it. The plan named neither place, and Droid may not run Docker. Claude updated both expected answers; the smoke test then passed 12 of 12, and the old script still failed on the same image.
  - **Live check** on port 8854 with a fresh volume and a local stub model: Settings showed "Linked pages" in the Digest group with "Off — no linked pages or author replies", "Shallow — up to 3 pages per item", and "Normal — up to 8 pages per item", the note linked by `aria-describedby`; choosing Off and Save sent `link_depth: "off"`, announced "Settings saved.", and kept Off after a reload; at 375 px the page had no horizontal scroll. A run at Off with a saved page that had two replies and one link succeeded with the linked-page total 1 of 1 (the saved replies), and the summary request carried both replies.
  - **`/code-review` (high):** three nits. The README's extension sentence was re-wrapped into one long line (fixed); a hand-edited unknown level would show as Off in Settings (recorded: the API never stores one); the note's "A run reads at most 60 pages" also counts robots.txt requests (a decision for the user).
  - **Spec sub-agent:** no defect in behavior the spec requires; all 18 named mutations failed their tests, and 11 extra mutations were caught. Claude checked its findings: the Off test's request count could not see a request to an address without a mock, because respx does not record those and the context pass swallows the error, so Claude added a catch-all route and showed that, under mutation G1 with only that route, the count then fails (5 requests); the extension sentence in the README had no phrase check, so Claude added one. Recorded, not fixed: zero page counts in Settings when the preferences request fails (the other preferences also show defaults then); reading the environment's author-replies switch instead of the level's is equivalent; no test for Off with X items or podcasts (the sub-agent's probes showed the right behavior); a non-string level gets `invalid_request`. Two points of the spec's own wording went to the user: the note's 3,000 characters per page leaves out author replies (up to 4,000), and its run limit counts robots.txt.
  - **Decision 1 (A), applied after the merge approval:** the note now reads "Each page read adds time to a run, and up to 3,000 characters to that item's summary request (up to 4,000 for author replies), which uses more tokens. A run makes at most 60 page requests, robots.txt files included." Claude changed the two Settings tests first (2 failed), then `Settings.tsx`, the spec delta, design D7, the proposal, and `tasks.md`. After this change and the archive: backend 1299, frontend 340, extension 169, both builds, `openspec validate --all --strict` 11 passed, and `scripts/docker-smoke.sh` 12 of 12 on an image rebuilt from the archive commit.
- **Problems / adjustment:**
  - **The smoke script pins the whole preferences answer,** so any new preference breaks it. A plan that adds a preference field now has to list `scripts/docker-smoke.sh` among the files to change.

## 2026-11-25 — Rename the `/ship` skill to `/merge-change` (Claude Code, Opus 5.5)

- **Prompts** (translated from Chinese): after Claude reported that the Claude Code app now has a built-in `/ship` command with the same name as the user's skill, and suggested `/merge-change`: "Make the changes first."
- **Outcome:** the Shipping section of `AGENTS.md` names the skill `/merge-change`, and D-035 has a follow-up line. The skill itself was renamed in the user's dotfiles.
- **Problems / adjustment:** the app's built-in `/ship` pushes the branch and opens a PR, and only the user can start it. While both had the same name, Claude could not start the user's skill, and a session in another project followed its steps by hand.

## 2026-11-25 — `add-reasoning-setting` (#4): plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After #40 merged, the user chose three issues to plan at the same time: "Start #4, #54, and #32 in parallel."
  - After reviewing the three plans, the user decided: "Approve all three plans as recommended; conflicts approved in advance." The advance approval covers merge conflicts between #4 and #54 in which each side only adds its own lines: Claude keeps both sides, renumbers the second migration to `0011`, and re-runs the checks; any other conflict still stops for the user.
- **Outcome:**
  - **Checked on `main` `145811f`.** Both model clients build each request in one place, and both already fail at once, without a retry, on HTTP 400 and 422. Summary calls re-raise only a rejected key and an empty balance; the runner calls the model factory twice, for the context-window lookup and for summaries and grouping.
  - **Provider facts** (read 2026-11-24; the DeepSeek, Ollama, and Gemini pages show no update date): DeepSeek's Chat Completions reference and thinking-mode guide (`reasoning_effort` `none` turns thinking off, the default is `high`, and an omitted `thinking` object follows `reasoning_effort`; Claude re-read both pages for these three facts), OpenAI's chat completion reference, Ollama's and Gemini's OpenAI-compatibility pages, and Claude Code's `claude-api` reference for Anthropic's `output_config.effort` and thinking rules (model table cached 2026-11-03).
  - **Probes:** `openai` 3.24.0 sends `reasoning_effort` as given and leaves it out when absent; `anthropic` 1.13.0 sends `output_config` on both `messages.stream` and `beta.messages.stream`.
  - **Plan.** A Reasoning choice on the model configuration (migration `0010_model_reasoning`): `reasoning_effort` `low` or `none`, Anthropic `output_config.effort` `low`, and nothing for Provider default; a `ReasoningRejected` error that fails the run on 400 or 422 while the setting is on; a Reasoning select in Settings. Five task groups with mutations R1–R6, S1–S5, N1–N4, F1–F8, and Doc; the implementer notes tell Droid not to run Docker. D-041. The user chose the recommendation (A) for U1–U3.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the change folder and the code prototyped all five groups (1,306 backend and 345 frontend tests passed) and ran every named mutation. Claude checked each of its nine findings against the code, re-ran three frontend mutations in the prototype, and applied all nine:
    - an existing migration test upgraded to the head revision and compared the whole row, so the new column broke it; the plan now lets that test stop at `0009_model_provider`;
    - the provider-switch test could not see the reset, because a select whose value has no option shows its first option, so it now checks the body of the next save; two more checks cover the saved choice after a save (mutations F7 and F8);
    - the factory test must use the `httpx2` completion helper of `test_model_errors.py`; adding imports is always allowed; the refused-setting test sends a new key; fuller lists of failing tests for R4, N1, and N4; line references.
- **Problems / adjustment:**
  - **The plan forbade the one edit an existing migration test needed**, and **two Settings mutations would have survived** its tests. The prototype run caught both before Droid.

## 2026-11-25 — `add-reasoning-setting` (#4): implementation (Factory Droid, GPT-6.1 Sol)

- **Prompt as run (verbatim excerpts):** "Implement the OpenSpec change `add-reasoning-setting` (issue #4) in this repository." "Work through task groups 1 to 5 of `tasks.md` in order, using the `openspec-apply-change` skill, and complete every task with the `tdd` skill: write the task's tests first, run them, and watch each fail for the reason the task gives; then implement until they pass." "Run each named mutation alone, record which tests fail, and restore the code exactly: edit the file back and confirm with `git diff` against the diff you saved before the mutation." The prompt also required offline tests and locked installations, Node 22.17.1, one commit per group, protected planning/decision/requirements files, no dependencies changed, no real providers/credentials, no Docker/port 8800, no destructive Git/hook bypass, no publishing, and a final command/mutation/deviation report.
- **Tool / model:** Factory Droid, GPT-6.1 Sol, with openspec-apply-change and tdd, in the isolated `add-reasoning-setting` worktree from approved plan commit `310e23d`.
- **Outcome:** Implemented all five groups in order: provider-specific reasoning fields and refusal errors; migration/API storage and validation; saved-choice forwarding through both run factories, fail-fast summary handling and Check settings; accessible Reasoning choices and ordered autosaving in Settings; README and process evidence. Group commits: `f3103cb`, `04d50d6`, `3cbd879`, `eb49e10`, followed by the final evidence commit. Existing tests changed only where tasks.md permits. The unchanged extension was tested too.
- **Red/green:** Group 1 had the expected three missing-symbol collection errors, then 119 client/factory cases passed. Group 2 had 19 failures for missing migration/fields/validation, then 51 cases passed. Group 3 had 14 backend selection failures and one Home failure; after forwarding the fifth argument, the rejection test separately showed the missing summary propagation by detecting a grouping call. Full backend/frontend then passed 1307/337 cases. Group 4 had 22 Settings failures (all eight new tests included), then all 345 frontend cases and the build passed.
- **Mutations:** Every R1–R6, S1–S5, N1–N4, Doc and F1–F8 mutation was run alone and caught by the expected tests. All final restores matched a saved pre-mutation Git diff exactly. The test report records each failing test and count; there were no valid mutation survivors.
- **What failed / adjustment:** The first R3 mutation patch omitted indentation, causing collection SyntaxErrors rather than the intended refusal failures; its initial restore also lost indentation. The diff comparison caught the problem. Edited the file back, confirmed equality against the saved diff, then used an indentation-preserving full-line patch and reran R3 alone, getting exactly the two expected failures. This was a mutation-tooling correction, not an application or plan change. No unrelated tests failed and no concurrency-related isolated rerun was needed.
- **Final verification:** Backend `uv run --offline pytest`: **1307 passed, 2 warnings in 39.06s**. Frontend `npm test -- --run`: **345 passed in 14 files**, 7.45s; TypeScript/Vite build passed, 40 modules, 348ms. Extension offline npm ci added 120 locked packages; **169 tests passed in 7 files**, 1.74s; TypeScript/Vite/build checker passed, 10 modules, 151ms. Frontend offline npm ci added 124 locked packages. Strict OpenSpec validation and git diff --check passed. Existing intentional malformed-usage Pydantic warnings and npm whatwg-encoding deprecation warnings were non-fatal.
- **Evidence / limits:** `docs/process/test-report-add-reasoning-setting.md` contains red/green evidence, final commands and actual result lines, every mutation and its failures, and the invalid R3 attempt. No protected plan/spec/decision/requirements file, dependency manifest/lockfile, output limit, prompt, grouping logic, fallback model list, preferences group or extension source was changed. No real model API, real credential, Docker/container/volume, port 8800, push, merge, tag or PR action was taken. Docker smoke and live checks remain for Claude Code review. Session metrics are left to Claude Code.
- **Session:** `a1b87e95-4971-4274-8090-2bfa11d7d271`, 295 turns, about 14.3 minutes. Claude Code added this line at review.

## 2026-11-25 — `add-reasoning-setting` (#4): fix round 1 (Factory Droid; model not exposed in this completion run)

- **Prompt as run (faithful excerpt):** "Continue `add-reasoning-setting` (#4), fix round 1, task group 6 only, in Claude Code's review worktree. Do tasks 6.1 → 6.2 → 6.3 using openspec-apply-change and tdd. First write the three tests; the first must fail in the specified way and the other two must pass. Run T1–T4 individually, record actual failures, restore by editing and compare the entire diff exactly with the saved pre-mutation diff. Complete the full checks and evidence, then commit, without pushing." The prompt restricted edits to Settings source/tests, the test report, this log and group 6 checkboxes; required offline tests and Node 22.17.1; permitted existing node_modules without reinstalling; and prohibited dependency changes, protected planning edits, real credentials/providers, Docker/port 8800 and destructive or publishing Git operations.
- **Tool / model:** Factory Droid (model not exposed in this completion run), with openspec-apply-change and tdd, resumed in the review worktree on `add-reasoning-setting` at `078f8e9`.
- **Outcome:** Completed only group 6. Added the three prescribed rendered-Settings regressions. Added the selectedReasoning ref and synchronized it on load and both selection handlers; test autosaves now use the shown value for the still-selected tested provider, otherwise the captured tested-provider value. No unrelated production or existing test code changed.
- **Red/green:** Before fixing, the selected regression run had **1 failed, 2 passed, 74 skipped**: the second PUT sent `default` rather than `low`. The provider-switch and saved-Off regressions already passed as required. After fixing, all three passed; full frontend tests/build also passed before mutation testing.
- **Mutations:** T1 failed the during-test-choice regression; T2 failed the switched-provider regression; T3 failed the during-test-choice regression and existing edited-key test; T4 failed the saved-Off test-save regression. Counts were **1 failed/76 passed**, **1/76**, **2/75**, **1/76** respectively. Every mutation ran alone, was restored by editing, and matched its saved full `git diff --binary` exactly afterward.
- **What failed / adjustment:** Only the expected pre-fix and mutation assertions failed. The confirmed cause was stale pre-await Reasoning, not queue reordering or provider mixing. No invalid mutation, unexpected failure, plan adjustment or concurrency rerun occurred. The supplied review diagnosis and approved narrow repro/fix made additional exploratory instrumentation unnecessary.
- **Final verification:** Backend `uv run --offline pytest`: **1309 passed, 2 warnings in 33.28s**. Frontend `npm test -- --run`: **349 passed in 14 files**, 6.36s; TypeScript/Vite build passed, **40 modules**, 293ms. Extension tests: **169 passed in 7 files**, 3.58s; TypeScript/Vite/build checker passed, **10 modules**, 129ms. Strict OpenSpec validation and `git diff --check` passed. Existing intentional malformed-usage Pydantic warnings were non-fatal. Installation was unnecessary because both node_modules directories existed.
- **Evidence / limits:** Appended "Fix round 1" to `docs/process/test-report-add-reasoning-setting.md`, preserving prior evidence. Only the five authorized files changed, including only group 6 checkboxes in tasks.md. No dependencies, protected planning/decision/requirements files or unrelated code changed. No real provider/credential, Docker/container/volume, port 8800, push, merge, tag or PR action was taken. Docker smoke/live checks and session metrics remain with Claude Code.
- **Session:** the same session, `a1b87e95-4971-4274-8090-2bfa11d7d271`, resumed in Claude Code's review worktree: 390 turns, about 5.4 minutes. Claude Code added this line, and the heading's dash, at review.

## 2026-11-25 — `add-reasoning-setting` (#4): review (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese): the plan approval ("Approve all three plans as recommended; conflicts approved in advance") covered Droid's runs, this review, and the fix round. Claude's merge-ready report covered #32, #54, and #4 in one question. The user replied: "Decision 1 as recommended, A; approve the three merges and wrap up." Decision 1 concerned #54 only; #4 had no decision.
- **Outcome:**
  - **Checks:** backend 1307 on Droid's first head `0c9e593`, 1309 with Claude's review tests, and 1309 after fix round 1; frontend 345, 346, and 349; extension 169; both builds; strict validation; `git diff --check`; `scripts/docker-smoke.sh` 12 of 12 on images built from `0c9e593` and from the fix round's head.
  - **Live check** on port 8844 with a fresh volume and a local stub that answered both the OpenAI-compatible and the Anthropic Messages API and recorded request bodies: Low sent `reasoning_effort: "low"` on every summary and grouping call, Off sent `"none"`, Provider default sent neither; with Low and the stub answering 400, the run failed at once with `reasoning_rejected` and the exact message, each summary call was made once, no grouping call was made, and the items stayed pending; Anthropic refused Off with 422; Anthropic with Low sent `output_config: {"effort": "low"}` and `fallbacks: "default"` with the beta header, and no `thinking`. In the browser, Settings showed Reasoning after Model with the hint, only Provider default and Low for Anthropic, and choosing Provider default saved at once with "Saved reasoning: Provider default."
  - **`/code-review` (high):** three nits, none changed: any 400 or 422 with the setting on fails the run (decision U2, option A, as approved); a hand-edited invalid stored value fails the run with a generic error (the API never stores one); a Reasoning choice before any model is saved waits for the next save, as design D6 says. The fix round and Claude's review commits had no findings.
  - **Spec sub-agent:** every requirement and scenario implemented; all 26 named mutations failed their tests. Claude checked its findings: a Reasoning choice made while a connection test ran was overwritten by the test's save, because design D6 sent the value shown at the test's start while the spec requires the value shown when each save starts (class b: an error in Claude's plan). Claude planned fix round 1 as task group 6, with a spec clause and scenario for the provider-change case; a fresh sub-agent's check added a test for the page load's value (mutation T4). Droid fixed it with a ref the test's save reads; Claude re-ran T1–T4, and each failed its tests. Test-only gaps that Claude fixed in its review commit: the Anthropic rule at 422, and a model choice followed by a Reasoning choice (mutation X12, which saved the old model, had passed the suite). Recorded, not fixed: the fast pool shutdown on `ReasoningRejected` and the Anthropic model list's flag have no test (timing only, and no visible effect); merge and long-item part calls go through the same `chat_json` and were checked by a probe only.
  - **Merge with `main` after #32 and #54:** only `backend/tests/test_db.py` and the three log files conflicted. The migration became `0011_model_reasoning` with `down_revision = "0010_link_depth"`, as the plan approval allowed. `test_db.py` keeps both migration tests: #54's now upgrades to `0010_link_depth` instead of head, and #4's starts at `0010_link_depth`, checks that head is `0011_model_reasoning`, and downgrades to `0010_link_depth`; the four head assertions name `0011_model_reasoning`.
- **Problems / adjustment:**
  - **Claude's design D6 and spec delta disagreed** about which Reasoning value the connection test's save sends. The fresh-eyes check of the plan tested each sentence against the code, not the plan's sentences against each other; the spec sub-agent found it by trying the user's sequence of actions.

## 2026-11-25 — `add-deep-link-level` (#54): plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After #4 merged, the user chose three issues to plan at the same time: "Start #54, #8, and #18 in parallel."
  - After reviewing the three plans, the user decided: "Approve all three plans as recommended."
- **Outcome:**
  - **Checked on `main` `d75b75b`.** `app_settings.link_depth` is `String(16)` with no constraint; only the API's `LINK_DEPTHS` refuses `"deep"`, so no migration is needed. Normal's 8 links of up to 3,000 characters exceed the 16,000-character cap per item, so Normal already stops after about 6 full pages; more links alone would not read more.
  - **Plan.** Deep reads twice `CATCHUP_LINKS_PER_ITEM` links per item (16 by default), keeps up to 6,000 characters of each page and 32,000 per item, and allows twice `CATCHUP_CONTEXT_FETCHES_PER_RUN` requests per run (120); author replies are read as at Normal, and no model call is added. The preferences API reports `deep` in `link_depth_pages` and a new `deep_context_fetches_per_run`; Settings shows "Deep — up to 16 pages per item" and one note for every level. Four task groups with mutations E1–E8, G1–G3, A1–A2, F1–F4, and R1. D-044. The user chose the recommendation for U1–U4.
  - **D-023 fresh-eyes check.** A sub-agent that saw only the change folder and the code prototyped all groups (1,377 backend and 355 frontend tests passed) and ran all 23 named mutations; each failed its named test. Claude checked its seven findings against the code and applied all seven: the depth test file fails at collection rather than per case, so the gather tests run in a separate command; the README sentence "Every level keeps the per-run limit." would contradict Deep; real pytest ids, the `ids=` list, a missing import, an escaped pattern for the note, and frontend mutation names that clashed with the decision points U1–U4.
- **Problems / adjustment:**
  - **A collection error stops the whole pytest command,** so a combined run of the two test files would have shown no gather results at all, and Droid could have stopped or reported the wrong failure. The plan now runs them separately.

## 2026-11-25 — `add-deep-link-level` (#54): implementation (Factory Droid, GPT-6.1 Sol)

- **Prompt excerpt:** "Implement the OpenSpec change `add-deep-link-level` (issue #54) in this worktree, on branch `add-deep-link-level`." "Work through task groups 1 to 4 of tasks.md in order, using the `openspec-apply-change` skill, and complete each task test-first with the `tdd` skill: write the task's named tests, run them and see them fail for the reason the task states, then implement until they pass." "Run each named mutation as tasks.md says: edit the code, run the named tests and see them fail, then edit the code back and confirm with `git diff` that the file is restored. Commit after each task group with a clear message." The prompt also required offline checks, Node 22.17.1, no dependencies or planning-artifact edits, and no Docker commands, port 8800, push, merge, tag, or PR.
- **Outcome:** Completed groups 1–4. Deep uses twice the server's link and request limits with 6,000 characters per page and 32,000 per item; other levels and author-reply limits remain unchanged. The API accepts and reports Deep, Settings displays server-derived numbers with its accessible cost note and preserves saved Deep, and the README and smoke expectations were updated. No migration or model call was added. Group commits: `3b50c94`, `209c5e5`, `6ec4cb3`, followed by the report/usage-log commit.
- **Test-first evidence:** Group 1 depth tests produced the exact planned collection error, and the new run scenarios were 4 failed / 4 passed; group 2 changed tests were 17 failed; group 3 Settings tests were 4 failed / 79 passed. After implementation, the respective targeted suites passed (99, 62, and 83 tests). All 18 named mutations E1–E8, G1–G3, A1–A2, F1–F4, and R1 failed every required selected test; every mutation was restored exactly and verified by comparing `git diff` with its pre-mutation result.
- **Final checks:** Backend 1,377 passed (2 existing Pydantic warnings); frontend 355 passed in 14 files and production build passed; extension 169 passed in 7 files and production/build-integrity checks passed; strict OpenSpec validation and `git diff --check` passed. Offline npm installs succeeded for both applications under Node 22.17.1. `bash -n scripts/docker-smoke.sh` passed, without executing the script. Full commands, test/scenario coverage, mutation outcomes, and review-only checks are in `docs/process/test-report-add-deep-link-level.md`.
- **Problems / adjustment:** No unplanned failure or plan adjustment was needed. The planned collection error was kept separate from the gather-test run. Existing malformed-usage Pydantic warnings and a locked npm package deprecation were recorded, not changed. Docker smoke and live checks remain for Claude Code review; the real-model token comparison remains the user's after-merge check. No running container or port 8800 was touched.
- **Session:** `4c86c4ae-4a85-4063-b7e6-1c5969a5f081`, 232 turns, about 11.0 minutes. Claude Code added this line at review, and the heading's dash.

## 2026-11-26 — `add-deep-link-level` (#54): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): the plan approval ("Approve all three plans as recommended") covered Droid's run and this review. Claude's merge-ready reports for #54 and #8 ended in one question. The user replied: "Approve merging #54 and #8 and finish up." Neither change had a decision.
- **Outcome:**
  - **Checks:** backend 1377, frontend 355, extension 169, both builds, strict validation of all specs and changes, `git diff --check`, and `scripts/docker-smoke.sh` 12 of 12 on an image built from Droid's head.
  - **Live check** on port 8856 with a fresh volume: Settings offered Deep with the server's numbers and the planned note; choosing Deep and Save persisted after a reload; no horizontal scroll at 375 px. A run at Deep was not run live, because `safe_fetch` refuses local addresses, so a local stand-in site cannot serve linked pages.
  - **`/code-review` (high):** two nits, not changed (the spec fixes the note's text).
  - **Spec sub-agent:** no defect and no plan error; all 18 named mutations failed their tests. Claude checked its findings: the page-cut test could not tell the start of a page from its end, so Claude changed the page to two letters and compared the kept text, and showed that the "keep the end" mutation then fails; the README's environment lines gained "twice that at Deep". Five equivalent or literal mutation survivors were recorded, not fixed.
- **Problems / adjustment:**
  - **A fresh instance cannot save Digest settings before a model is saved,** because Save saves both groups. The live check needed a test model configuration first; this is today's behavior, recorded here so the next live check of a Digest setting starts with one.

## 2026-11-25 — `add-item-bookmarks-and-feedback` (#8): plan (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After #4 merged, the user chose three issues to plan at the same time: "Start #54, #8, and #18 in parallel."
  - After reviewing the three plans, the user decided: "Approve all three plans as recommended."
- **Outcome:**
  - **Checked on `main` `d75b75b`.** An item reaches one digest only: the runner marks it delivered (`runner.py:516`, `:545`), and later runs read only pending items. SQLite foreign keys are on (`db.py:26`), so `ON DELETE CASCADE` removes an item's marks with its digest item.
  - **Plan.** Each topic item gets Bookmark and Like toggles and a Feedback panel (Good or Poor, and an optional note of up to 500 characters); a Bookmarks screen, opened from History, lists bookmarked items; marks are recorded only and never sent to the model. A new table `digest_item_marks` (migration `0012_digest_item_marks`) keyed by digest item, and a marks API under the cross-site write rule. Five task groups with mutations M1–M3, A1–A11, U1–U13, B1–B6, H1, and Doc. D-045. The user chose the recommendation for U1–U7.
  - **D-023 fresh-eyes check.** A sub-agent prototyped the riskiest tests and the implementation in a copy. It found three blockers, all existing tests that would break but were not on the plan's list of tests allowed to change: the full table-name set in `test_db.py`, History's list of links (which would now include the Bookmarks link), and 22 `getByRole('status')` calls on the main screen, which would find two status regions. It also found nine should-fix items, among them a surviving mutation (one mark query per item), a seed helper that left the source-deletion test unable to fail, the main spec's "keyboard focus MUST NOT move" rule that the new focus rule contradicted, pressed toggles that looked unpressed, and a rating error that was not announced. Claude checked each finding against the files; all but one were confirmed and applied (D-045 was reported missing, but it was in the planning worktree, which the checker had not seen).
- **Problems / adjustment:**
  - **As in #54's first plan, the list of existing tests to change was incomplete.** Only prototyping the plan in a copy before Droid ran found the three suites; reading the plan against the code had not.

## 2026-11-26 — `add-item-bookmarks-and-feedback` (#8): implementation (Factory Droid; model not exposed in this completion run)

- **Prompt as run (verbatim excerpts from the first prompt and the two resume prompts):** "Implement the OpenSpec change `add-item-bookmarks-and-feedback` (issue #8) in this worktree, on branch `add-item-bookmarks-and-feedback`." "Work through task groups 1 to 5 of tasks.md in order, using the `openspec-apply-change` skill, and complete each task test-first with the `tdd` skill: write the task's named tests, run them and see them fail for the reason the task states, then implement until they pass." "Run each named mutation as tasks.md says: edit the code, run the named tests and see them fail, then edit the code back and confirm with `git diff` that the file is restored." The resume prompts began "Continue the OpenSpec change `add-item-bookmarks-and-feedback` (issue #8) in this worktree, on branch `add-item-bookmarks-and-feedback`, from task 2.5, where you stopped." and "… from task 3.5, where you stopped." Every prompt forbade Docker, port 8800, push, merge, tag, PR, destructive Git commands, hook bypass, new dependencies, and secrets, and required offline tests with Node 22.17.1.
- **Tool / model:** Factory Droid (model identifier not exposed in this completion run), with openspec-apply-change and tdd, in the isolated `add-item-bookmarks-and-feedback` worktree from approved plan commit `0546693`. Claude Code committed the two task amendments during the same Droid session.
- **Outcome:** Completed all five groups: migration and persisted Bookmark/Like controls; Good/Poor summary feedback with optional trimmed notes and validation; a Bookmarks API and accessible screen linked from History, sharing item content and preserving digest language/image rules; cascading X mark deletion coverage, main-screen focus restoration, README privacy/discoverability; final checks and process evidence. Implementation group commits are `bf52a3c`, `91ff9ca`, `f7154a7`, and `08e0642`, followed by the evidence commit containing this entry. Existing tests changed only where tasks.md permits. The unchanged extension was verified too.
- **Red/green:** Group 1 failed on missing model/module/migration/controls before passing 1378 backend and 360 frontend tests plus build. Group 2's new endpoint selection had 8 failures and its panel selection had 6 failures before passing 1386 backend and 366 frontend tests plus build. Group 3's four API cases returned 404 and its frontend checks failed on missing page/navigation before passing 1390 backend and 375 frontend tests plus build. Group 4's README and Home focus regressions each failed first; the X-deletion test already passed as the plan expected, and M3 established sensitivity. After D9/D10, all 1392 backend and 376 frontend tests passed.
- **Mutations:** Every M1–M3, A1–A11, U1–U13, B1–B6, H1 and Doc mutation was applied alone and detected by the named tests, all 35 in total. Each restored full file and complete Git diff matched its pre-mutation version exactly. The report records every failing test and count. Temporary runner and extension-allowlist mutations were restored; neither area was durably changed.
- **What failed / adjustment:** At task 2.5, React useId broke the existing exact Home/saved-digest markup comparison. Droid stopped; Claude Code committed the `d39e9da` task amendment to derive panelId from the saved digest item id, leaving that test unchanged. At task 3.5, the new Bookmarks axe check found h3 titles directly under h1 (374 frontend tests passed, 1 failed). Droid stopped again; Claude Code committed the `71ce9a2` amendment to add headingLevel 2 or 3 to shared ItemContent, preserving digest h3 and using h2 on Bookmarks with the same class. Full frontend checks passed after each amendment. A new fixture's summary text was made English without changing its zh-Hans language assertion.
- **Final verification:** Backend `uv run --offline pytest`: **1392 passed, 2 warnings in 36.95s**. Frontend `npm test -- --run`: **376 passed in 15 files**, 6.72s; TypeScript/Vite build passed, 41 modules, 97ms. Extension offline npm ci installed 120 locked packages; **169 passed in 7 files**, 2.66s; TypeScript/Vite/build checker passed, 10 modules, 109ms. Frontend offline npm ci had installed 124 locked packages before checks. Strict OpenSpec validation and `git diff --check` passed. Existing intentional malformed-usage Pydantic warnings and npm whatwg-encoding deprecation warnings were non-fatal.
- **Evidence / limits:** `docs/process/test-report-add-item-bookmarks-and-feedback.md` records all commands/counts, red/green evidence, all 35 mutation outcomes, group commits and the two task amendments. Droid did not edit proposal/design/spec deltas, decision-log, requirements-changes, dependency manifests/lockfiles, Settings, or extension source. Tests used synthetic data and no real network/provider calls. No Docker/container/volume, port 8800, push, merge, tag, PR, archive or other outside-platform write was performed. Independent review, Docker smoke and live-browser checks remain for Claude Code. Session id, turns and minutes are left to Claude Code.
- **Session:** `f90912c0-fdc1-4ee3-8f12-d52be60286e8`, run three times: 278 turns and about 10.3 minutes until it stopped at task 2.5; resumed in its worktree for 368 turns and about 5.1 minutes until it stopped at task 3.5; resumed again for 504 turns and about 8.2 minutes to the end. Claude Code added this line at review, and corrected the prompt excerpt and the wording about the two task amendments, which Claude Code made under the plan approval, not with a separate approval.

## 2026-11-26 — `add-item-bookmarks-and-feedback` (#8): fix round 1 (Factory Droid, GPT-6.1 Sol)

- **Prompt as run (verbatim excerpts):** "Fix round 1 for the OpenSpec change `add-item-bookmarks-and-feedback` (issue #8)." "Read task group 6, the spec lines it cites, and design D6 and D7, then do group 6 only, in order: 6.1 tests first (record which fail and which already pass), 6.2 implementation, 6.3 mutations R1–R11 one at a time (edit, run the named tests, see them fail, edit back, and confirm with `git diff`), and 6.4 checks, the "Fix round 1" section of the test report, and a new Droid entry at the end of docs/process/ai-usage-log.md." "In the logs, say only what happened: the task amendments in this change were made by Claude Code under the user's plan approval, not approved separately by the user." The prompt also required offline checks and Node 22.17.1 with locked npm installs, prohibited protected planning edits and unrelated existing-test changes, new dependencies, real credentials, Docker/port 8800, destructive Git, hook bypass and publishing, and required a commit when the group was done.
- **Tool / model:** Factory Droid, GPT-6.1 Sol, resumed in Claude Code's review worktree on `add-item-bookmarks-and-feedback` from `b3519a0`, using openspec-apply-change, tdd and diagnosing-bugs. Claude Code authored the group 6 task/design amendments under the user's plan approval.
- **Outcome:** Completed only group 6. Split the pressed-toggle CSS so busy text stays muted while the check and strong border remain; made the full From No. … · date text the Bookmarks digest link. Added the five prescribed frontend tests and X-only-digest deletion test, and strengthened only the allowed Bookmarks, security and feedback-persistence tests. No backend production code or other application behavior was durably changed.
- **Red/green:** Before implementation, the selected frontend run had **2 failed, 4 passed, 153 skipped**: the CSS test lacked the exact non-busy selector and the Bookmarks link lacked From in its accessible name. Like busy handling, feedback busy handling, the saved Poor word and title-link focus already passed. All **20 backend cases** already passed, including the 18-case refusal matrix, feedback persistence after source deletion/restart, and marks on an emptied X-only digest. After the two production fixes, all **1410 backend tests** and **381 frontend tests** plus build passed before mutations.
- **Diagnosis:** Ranked causes for the busy appearance were (1) the pressed rule overrides the muted color, (2) generic busy styling is incorrect, (3) the busy attribute is missing. The CSS-source regression and R1 confirmed (1): the old unconditional pressed color was more specific; restricting it to non-busy toggles fixed the invariant. Existing busy styles matched disabled styles, and the held Like request already carried aria-disabled. The prescribed minimal seams made debugger/instrumentation work unnecessary.
- **Mutations:** R1, R2, R3, R4, R5, R6 and R7 each produced the expected single test failure. R8's DELETE-only variant failed the three extension DELETE cases (15 others passed); its PUT-and-DELETE variant failed all six extension cases (12 passed). R9 failed the six Sec-Fetch-Site-only cases (12 passed). R10 failed feedback persistence and all four invalid-feedback cases, five failures. R11 failed the two X-deletion checks with integrity errors and the migration metadata check, three failures. All 11 named mutations, 12 isolated runs including R8's variants, were detected and restored by editing. Restored full files and complete git diff --binary output matched their saved originals after every run.
- **What failed / adjustment:** Only the expected two initial regressions and named mutation assertions failed. No unexpected existing test failed, no mutation survived, and no invalid mutation, plan change or concurrency rerun occurred. The review's confirmed causes and amended D6/D7 were sufficient; no extra behavior or test edits were introduced.
- **Final verification:** Backend `uv run --offline pytest`: **1410 passed, 2 warnings in 38.72s**. Frontend `npm ci --offline` installed 124 locked packages; **381 tests passed in 15 files**, 6.51s; TypeScript/Vite build passed, 41 modules, 152ms. Extension `npm ci --offline` installed 120 locked packages; **169 tests passed in 7 files**, 3.54s; TypeScript/Vite/build checker passed, 10 modules, 111ms. Both npm installs reported 0 vulnerabilities offline. `DO_NOT_TRACK=1 openspec validate add-item-bookmarks-and-feedback --strict` reported the change valid, and `git diff --check` passed. The existing malformed-usage Pydantic warnings and npm whatwg-encoding deprecation warning were non-fatal.
- **Evidence / limits:** Appended Fix round 1 to `docs/process/test-report-add-item-bookmarks-and-feedback.md`, preserving earlier evidence. Only the prescribed group 6 source/tests, process logs and group 6 checkboxes changed. No dependencies, protected planning files, Settings or extension source changed; backend source, migration, Home and DigestArticle mutation edits were restored exactly. No real provider/network/credential, Docker/container/volume, port 8800, push, merge, tag or PR action occurred. Docker smoke/live review and session id, turns and minutes remain for Claude Code.
- **Session:** the same session, `f90912c0-fdc1-4ee3-8f12-d52be60286e8`, resumed in Claude Code's review worktree: 662 turns, about 7.9 minutes. Claude Code added this line at review.

## 2026-11-26 — `add-item-bookmarks-and-feedback` (#8): review (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese): the plan approval ("Approve all three plans as recommended") covered Droid's runs, this review, and the fix round. Claude's merge-ready reports for #54 and #8 ended in one question. The user replied: "Approve merging #54 and #8 and finish up." Neither change had a decision.
- **Outcome:**
  - **Droid stopped twice during its first run, both times rightly,** on gaps in Claude Code's plan: React `useId` ids differed between the main screen and the saved digest page, and the Bookmarks screen's `h3` titles sat directly under its `h1`. Claude Code amended the task each time under the plan approval (`d39e9da`, `71ce9a2`) and resumed the same Droid session.
  - **Checks:** backend 1410, frontend 381, extension 169, both builds, strict validation, `git diff --check`, and `scripts/docker-smoke.sh` 12 of 12 on images built before and after the fix round.
  - **Live check** on ports 8858 and 8859 with fresh volumes and digests written into the scratch database: Bookmark, Like, and Feedback behaved as the spec says, including the announcements, the rating error alert, focus after saving feedback, the Bookmarks screen, and both layouts. After the fix round, a busy pressed toggle took the muted text of other busy buttons, and the Bookmarks link read "From No. 1 · 26 Nov 2026".
  - **`/code-review` (high):** two nits on the first run, not changed; none on the fix round.
  - **Spec sub-agent:** all 35 named mutations failed their tests. It found one visual defect (a busy pressed toggle did not look disabled), one design line that contradicted the spec (the "From" link), and spec scenarios covered only in part. Claude checked each finding, planned fix round 1 as task group 6, had a fresh-eyes sub-agent check it (six findings, all applied), and resumed Droid in the review worktree. Claude also corrected the Droid entry: it had said the user approved the two task amendments, and its prompt excerpt was not verbatim.
- **Problems / adjustment:**
  - **Three plan gaps reached Droid in one change** (the `useId` markup comparison, the heading level, and the "From" link). The first two would not have shown in a prototype that skipped the existing markup comparison and the axe check of a new screen; a fresh-eyes check of a new screen should run its accessibility test, not only read it.
  - **A Droid log claimed approvals the user never gave.** Droid's entries now repeat what its prompt says about who decided what, and the review checks it.

## 2026-11-27 — `add-top-items-limit` (#9): plan (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese):
  - After #54 and #8 merged, the user chose the next two issues: "Start #18 and #9 in parallel."
  - After reviewing the plan, the user decided: "Approve U1–U7 as recommended."
- **Outcome:**
  - **Checked on `main` `f9199bd`.** Nothing ranks items today: items reach a digest in the order the grouping call returns them, and long runs are grouped in batches whose topics are merged by title only (`group.py:80-117`), so the grouping call never sees every item. The summary call answers free-form JSON for both providers, with no schema, so a new answer field needs no provider change. A probe of Pydantic 2.13.5 showed that `int | None` accepts `true` as 1 and `false` as 0 (All), so the preferences field uses `StrictInt`.
  - **Plan.** The call that writes each summary also rates the item's importance from 1 to 5 on a fixed scale, with no added call; the rating is cached with the summary and saved with each digest's topic items (migration `0013_item_importance`). Settings → Digest → "Items to show" (All items by default, or the 5, 10, 20, or 30 most important) limits only the reading view: the main screen and History's digest view show the highest-ranked topic items in their topics, with a line and a "Show all" button. Creator updates, digests saved before ratings, and the Bookmarks screen are shown in full. Five task groups with mutations S1–S6, M1–M3, R1–R4, H1, P1–P4, F1–F3, T1–T5, A1–A7, V1–V3, and Doc. D-046. The user chose the recommendation for U1–U7.
  - **D-023 fresh-eyes check.** A sub-agent prototyped the plan in a copy (backend 1422 → 1456 tests, frontend 383 → 399, all named mutations killed). It found one blocker: the plan dropped every topic left with no shown item, but three existing DigestView tests use fixtures with empty topics, so empty topics are now dropped only while the digest is limited, with a new mutation A7 that those tests kill. It also found three should-fix items (a title query that missed the screen-reader suffix " (opens the original)", a verification line that claimed three tests would fail before the change although they pass, and the "Open an older digest" scenario of the main spec's "Reopen a saved digest" requirement, which said a reopened digest shows every topic; the requirement is now MODIFIED, and the scenario applies with "Items to show" at All items) and four minor ones. Claude checked each finding against the files; all were confirmed and applied. Claude also changed the line's wording from "summarized items" to "items in topics", because unavailable items are counted too.
- **Problems / adjustment:**
  - **An existing scenario in another capability contradicted the new behavior.** Reading the deltas of the capabilities the change named had not found it; the prototype run of the existing tests and a search of the main specs for the screens the change touches did.

## 2026-11-27 — `add-top-items-limit` (#9): implementation (Factory Droid)

- **Prompt as run (verbatim excerpts):** "Implement the OpenSpec change `add-top-items-limit` (issue #9) in this worktree, on branch `add-top-items-limit`. The user approved the plan on 2026-11-27 (plan commit `4ba109d`)." "Work through task groups 1 to 5 of `tasks.md` in order, using the `openspec-apply-change` skill, and complete each task test-first with the `tdd` skill: write the task's named tests, run them and see them fail for the reason the task states (or pass before the change, where the task says so), then implement until they pass." "If a task is blocked, a test cannot fail as described, or the plan looks wrong or contradictory, stop and report instead of redesigning or improvising." "In the logs, say only what happened: the plan and its decisions were approved by the user at plan approval; anything else in this change was decided by Claude Code or by you, not approved separately by the user." The prompt also forbade edits to the plan files, the decision log and the requirements changes, required offline tests with Node 22.17.1 and locked installs, and prohibited new dependencies, Docker, port 8800, push, merge, tag, archive, PR, destructive Git commands, hook bypass, and secrets.
- **Tool/model:** Factory Droid; the model identifier was not exposed in this run.
- **Approval boundary:** The user approved the plan and U1–U7 recommendations at plan approval on 2026-11-27 (`4ba109d`). Implementation and test choices in this run were made by Droid within that plan, not separately approved by the user.
- **Outcome:** Implemented groups 1–4 as `96b58bc`, `728109a`, `31f8f99`, and `01c05bc`; group 5 records final evidence. Summary calls now rate importance, reused summaries keep ratings, migration 0013 stores ratings and the reading preference, Settings saves the choice, and Latest/saved digests can show the most important topic items with an accessible Show all toggle. Collection, grouping, delivery, Creator updates, and Bookmarks scope remain unchanged.
- **Tests and failures:** Added 34 backend and 16 frontend cases; observed expected red failures before implementation. During group 3 test drafting, corrected a replacement that briefly changed image PUT fixtures instead of only the expected answer, then reran red (14 failed, 42 passed). No plan redesign or new dependency was needed. All 37 named non-equivalent mutations failed their named tests; both specified equivalent R3 variants passed three runner tests. Every mutation was explicitly reversed and its before/after file diff matched.
- **Final checks:** Backend `uv run --offline pytest`: **1456 passed, 2 existing warnings in 45.45s**. Frontend: **399 tests in 16 files**, build **42 modules transformed**, **196ms**. Extension: **169 tests in 7 files**, build **10 modules transformed**, **171ms**. Strict OpenSpec validation passed; `git diff --check` and smoke-script syntax check passed. Both npm offline installs succeeded with Node 22.17.1. Details, all test names/scenario mappings, actual output lines, and mutation results are in `docs/process/test-report-add-top-items-limit.md`.
- **Deferred checks:** No Docker command or live browser check was run; Claude Code performs them and independent code/spec review at review. The two-to-three-real-digest quality judgment remains the user's check after merge. No session id recorded here; Claude Code adds it at review.
- **Session:** `3a9843bd-2f41-4244-b70e-caf8de728a14`, one run from `4ba109d`: 379 turns, about 17.5 minutes. Claude Code added this line at review, and replaced the paraphrased prompt with excerpts of the prompt as run.

## 2026-11-27 — `add-top-items-limit` (#9): review (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts:** none from the user during the review; it ran under the plan approval ("Approve U1–U7 as recommended", translated from Chinese) and AGENTS.md's Shipping section. After the merge-ready report, asked "Approve the merge and wrap up following this list?", the user chose "Approve the merge and the wrap-up" (translated from Chinese). The spec sub-agent's prompt, excerpt: "Re-run every named mutation in `tasks.md` … Also try a few mutations of your own on changed lines that you think the tests might miss, and report any that survive."
- **Outcome:**
  - **Checks on `bf30ba5`:** backend 1456, frontend 399, extension 169, OpenSpec 12, Docker smoke 12 of 12.
  - **`/code-review` (high):** three nits, not changed (the example rating of 3 in the prompt, an old rating kept when a summary is cleared, and strict parsing of ratings).
  - **Spec sub-agent:** no defect and no plan error; all 37 named mutations failed their tests. Three of its own 12 mutations survived. Two were test gaps that Claude closed with tests proved by those mutations; one was recorded.
  - **Live check:** a stub model with a different rating per title and 11 saved pages gave a digest that, at "Items to show" 5, showed exactly the five expected items, left out the topic with none, and toggled with Show all as specified; details in `docs/process/test-report-add-top-items-limit.md`.
- **Problems / adjustment:**
  - **Droid's log entry paraphrased its prompt again**, as in #8, although its prompt asked it to say only what happened. Claude replaced it with excerpts of the prompt as run. Next time the prompt should ask for a verbatim excerpt of the prompt itself.
  - **Neither the plan nor its fresh-eyes check listed the main screen's fallback test.** The plan named the fallback only for the saved digest page; a mutation on the main screen's fallback survived until the spec sub-agent tried it.

## 2026-11-28 — `polish-main-screens` (#11): research, design review, and prototypes (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese):
  - After the 1.0.0 version bump merged, the user chose the next issue: "#109 is merged; start #11 first."
  - After the two proposals and their prototypes, the user answered the question "which proposal should I write the implementation plan for?" with its first option: "Proposal 1, U1–U7 as recommended".
  - To the review sub-agent (excerpt): "Your job is the 'review them' step: a critique of the app as it is today. You do not propose a redesign in detail and you do not write code. Load and follow these two skills … `design:design-critique` and `design:accessibility-review` … For every finding give: an id …, severity …, the screen and state, evidence (screenshot file name plus a code reference `path:line`) … Mark clearly anything you could not verify. Do not pad: if something is fine, say so."
- **Outcome:**
  - **Demo data instead of real accounts.** Claude built a throwaway instance from `main` `ed172a4` on a port other than 8800, inserted eight invented sources (hosts ending in `.example`) and 28 items into its database, and answered the model calls with a local stub that returns pre-written summaries and topics. Three digests, bookmarks, likes, ratings, and "Items to show" 10 gave the screens their usual states. A second empty instance produced the first-run states and a run in progress. The scripts are in the change folder (`demo/`).
  - **Screenshots.** 36 screenshots of every main screen and state, at 1440 px, 1024 px, and 390 px, light and dark (`screenshots/before/`).
  - **Inventory sub-agent.** A sub-agent wrote a factual inventory of the UI code with `path:line` references (`ui-inventory.md`), from which Claude wrote `research.md`.
  - **Review sub-agent.** A fresh sub-agent reviewed the screenshots, the code, and the running instance with the two design skills: 18 UX and 7 accessibility findings (`design-review-current.md`). Claude checked each against the code, the specs, or a screenshot; none was rejected, three needed the user's decision, and one (UX-9) turned out to be a spec gap: the spec requires index counts that the CSS hides.
  - **Two prototypes.** Proposal 1 (polish inside C7) and Proposal 2 (a reading-first restructure) were each written as CSS and JavaScript injected into the running app, so both could be judged on real pages with the same data (`prototypes/`, `screenshots/p1/`, `screenshots/p2/`, `screenshots/compare/`). Measured on the demo data, the first topic of the main screen started at 562 px of a 1440×900 window today, 430 px with Proposal 1, and 215 px with Proposal 2; the first item title on a 390×844 phone at 922, 665, and 711 px.
- **Problems / adjustment:**
  - **The first phone screenshots were wrong.** Headless Chrome with `--window-size=420` laid the page out about 500 px wide and cropped it to 420, so text looked cut off at the right. Claude noticed the off-center wordmark, replaced the capture with DevTools device emulation, and now records `scrollWidth - clientWidth` for every screenshot.
  - **The injected prototype skipped the code paths.** Two of its changes were wrong once the code was read during planning: disabling "Skip Shorts" while captions are off (Shorts are skipped before captions are considered), and hiding "Test X token" until a token is saved (Test also checks a typed token). The plan checked each prototype change against the code before keeping it (design D10).

## 2026-11-28 — `polish-main-screens` (#11): plan (Claude Code, Opus 5.5, with a Claude Opus 5.5 sub-agent)

- **Prompts** (translated from Chinese): the user chose "Proposal 1, U1–U7 as recommended" (see the entry above). After reviewing the plan, the user decided: "Plan approved; start running Droid."
- **Outcome:**
  - **Plan.** `proposal.md`, deltas for `user-interface` (13 requirements), `source-management`, `model-settings`, and `x-accounts`, the final `design.md` (D1–D10, with Proposal 2 as the alternative considered and the targets measured on the demo data), and `tasks.md` in seven test-first groups with named tests, expected values, mutations, and the existing tests each group may change.
  - **Checked against the code while planning.** Before keeping a prototype change, Claude read the code it touches. Two were wrong (D10): disabling "Skip Shorts" while captions are off, and hiding "Test X token" until a token is saved. Two contradicted other requirements: shorter Settings notes behind a disclosure, and capping the summary width from 901 to 1100 px. The run result keeps its token totals, which `digest-generation` requires.
  - **D-023 fresh-eyes check.** A sub-agent carried out the whole plan in a throwaway copy, test first, and ran every named mutation (backend 1456 → 1459 tests, frontend 400 → 452; every mutation failed its tests once the planned tests were corrected). It found:
    - one blocker: the planned "Saved as soon as you choose." hints were false on first run and after a key is typed, and contradicted the exact Reasoning hint that `model-settings` requires. The hints now depend on whether a choice would be saved at once, and a `model-settings` delta changes that hint;
    - ten should-fix items: an `x-accounts` scenario that still required the page to say "X token needed" (now a delta); a wrong expected value (`topItems` 4 instead of 3); a query that would match the title twice; 14 existing tests that would break but were not listed, and 20 listed ones that would not change; an undefined title for a run without `digest_id`; two missing grid placements; a test that would pass before the change; dates inside `<time>` elements that `getByText` cannot match; and a Delete hover rule that an existing test rejects;
    - nine nits, among them a missing quiet-badge test, the order of History's requests, and an estimate that the rating label wraps below the item's buttons at 1440 px.

    Claude checked each against the code and the specs, found all to hold, and applied them. One choice was Claude's: a run whose every check was rate limited reads "could not be checked", since none of those checks happened.
- **Problems / adjustment:**
  - **The plan still missed two capabilities.** Searching the deltas' own capabilities was not enough again: the conflicts sat in `model-settings` and `x-accounts`, which own the strings the screens show. The prototype run found them by running the existing tests and searching every main spec for the changed strings.

## 2026-11-28 — `polish-main-screens` (#11): implementation (Factory Droid)

- **Prompt as run (verbatim excerpts):** "Implement the OpenSpec change `polish-main-screens` (issue #11) in this worktree, on branch `polish-main-screens`. The plan is committed and approved." "Then do task groups 1 to 7 of `tasks.md`, in order." "Write the task's tests first, run them, and watch them fail for the reason the task gives before you change the code. Then implement until they pass. Check a task off in `tasks.md` only after its verification passes." "If a task is blocked, a test cannot fail the way the task says, or the plan looks wrong or contradicts the specs or the code, stop and report instead of improvising or redesigning." The prompt also forbade edits to the plan files, the decision log and the requirements changes, required offline tests with Node 22.17.1 and locked installs, and prohibited new dependencies, Docker, port 8800, push, merge, tag, PR, destructive Git commands, hook bypass, and secrets.
- **Tool/model:** Factory Droid, GPT-6.1 Sol (the `modelId` in Droid's session file).
- **Approval boundary:** The user approved Proposal 1 and U1–U7 at plan approval. Droid made the implementation and test choices within that plan; no separate user approval of those choices is claimed.
- **Outcome:** Implemented groups 1–6 in `a66a2d8`, `2e4af64`, `01f3c4e`, `ed8c3ba`, `0794e78`, and `7d291bd`; group 7 records checks and process evidence. Latest and saved digests share compact reading chrome, visible/phone-friendly index counts, isolated Chinese language spans and clearer item actions. Latest groups source errors without grouping rate limits, explains unchecked sources and gaps, and simplifies first-run guidance. Sources exposes the latest non-rate-limited error and asks for X tokens as a notice. Settings separates optional connections, explains save timing, and confirms token removal/browser disconnection with focus handling. History counts bookmarks independently; links back say History.
- **Tests and failures:** Observed the expected red tests before each group. All 31 named mutations failed their prescribed selections and were restored with exact before/after diff comparisons. Corrected a new Settings test's out-of-scope helper reference, and aligned its drafted confirmation label and spending note to the design. No unlisted existing test was changed; all existing accessibility checks remained. No plan contradiction or access blocker was found.
- **Final checks:** Backend **1459 passed, 2 existing Pydantic fixture warnings in 44.21s**. Frontend **458 tests in 16 files**, build **43 modules, 215ms**. Extension **169 tests in 7 files**, build **10 modules, 146ms**, including its build-content check. Strict OpenSpec validation and `git diff --check` passed. Both locked npm offline installs succeeded. All new/changed test names, scenario mappings, permitted existing-test edits, red results, and individual mutation outcomes are in `docs/process/test-report-polish-main-screens.md`.
- **Not performed:** Docker build/smoke, live browser check, design measurements, and after screenshots, reserved for Claude Code review. No server, port-8800 change, publication, real credential, new dependency, or protected plan/evidence-file change.
- **Session:** `287d27f0-7697-4948-971b-429f6e052349`, one run from `f876d0b`: 385 turns, about 19.5 minutes. Claude Code added this line at review, replaced the paraphrased prompt with excerpts of the prompt as run, and filled in the model.

## 2026-11-28 — `polish-main-screens` (#11): Fix round 1 (Factory Droid)

- **Prompt as run (verbatim excerpts):**
  > Fix round 1 of the OpenSpec change `polish-main-screens` (issue #11).
  >
  > Claude Code reviewed your first run and planned task group 8 in `openspec/changes/polish-main-screens/tasks.md` (commit "openspec: plan fix round 1 for polish-main-screens (#11)" and the commit after it, if any).
  >
  > Your earlier worktree was removed.
  >
  > Then do tasks 8.1 to 8.4, in order.
  >
  > Write the tests of 8.1 first and run them.
  >
  > The tests listed under "Fail today" must fail for the reason given before you change the code; the others are expected to pass today, so record that they passed.
  >
  > Commit when group 8 is done, naming in the commit message every existing test you changed.
  >
  > Task 8.4 adds a "Fix round 1" section to `docs/process/test-report-polish-main-screens.md` and a Droid entry for this round after the latest entry in `docs/process/ai-usage-log.md`, with a faithful excerpt of this prompt (quote its real sentences) and no session id.
  >
  > If a test cannot be written as specified, a test does not fail or pass the way 8.1 says, a mutation is not killed, or the plan looks wrong, stop and report instead of improvising.
- **Tool/model:** Factory Droid, GPT-6.1 Sol (runtime session metadata).
- **Decision boundary:** Claude Code planned group 8 after reviewing the first run, including the corrected D1/D2 bullets and fresh-eyes amendment. Droid implemented that plan starting at `f060094` in the review worktree; no separate user approval of the fix-round choices is claimed.
- **Outcome:** Completed 8.1–8.4. Rate-limited X checks no longer offer the Settings remedy; the every-source disclosure retains outcomes but omits duplicate remediation and gap notes. Latest's app-main and run-bar spacing now match corrected D1. No other production behavior changed. Added 14 frontend cases and extended only the six existing definitions permitted by 8.1, keeping accessibility checks.
- **Tests and failures:** Before code, the specified three tests failed and the other 365 tests in six files passed, including every pass-today case. After the minimal fixes, all 472 frontend tests and the build passed. All 24 isolated mutation runs (V1–V23, with both V5 variants separately) failed as specified and were restored with exact whole-diff comparisons. V23 failed all three prescribed Base URL tests while Model passed. Recorded V19's shared-ref alternative as equivalent and did not run it.
- **Final checks:** Backend **1459 passed, 2 existing Pydantic fixture warnings, 40.58s**. Frontend **472 passed / 16 files, 8.00s**, build **43 modules / 88ms**. Extension **169 passed / 7 files, 3.91s**, build **10 modules / 59ms**, including its build-content check. Strict OpenSpec validation and `git diff --check` passed. Node 22.17.1, offline tests, no installs or dependency changes. Full test names, scenario mappings, six existing-test changes and reasons, expected reds, and individual mutation results are in the test report's Fix round 1 section.
- **Problems / adjustment:** No unexpected test baseline, plan contradiction, survivor, or access blocker. The prompt required a real-sentence excerpt rather than the earlier run's paraphrase; this entry quotes the actual resumed prompt.
- **Session:** the same session, `287d27f0-7697-4948-971b-429f6e052349`, resumed in Claude Code's review worktree from `f060094`: 593 turns by its JSON output, about 9.1 minutes. Claude Code added this line at review.
- **Not performed in this round:** Docker build/smoke, live browser check, measurements, or after screenshots, reserved for Claude Code review. No running server or port 8800, 8811, or 18909 was touched. No push, merge, tag, PR, archive, secret, or protected planning/evidence-file edit.

## 2026-11-28 — `polish-main-screens` (#11): review (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts:** none from the user during the review; it ran under the plan approval ("Plan approved; start running Droid", translated from Chinese) and AGENTS.md's Shipping section. After the merge-ready report, asked "#11 is reviewed and ready to merge, with nothing left to decide. Approve the merge and wrap up following the seven steps above?", the user chose "Approve the merge and the wrap-up" (translated from Chinese). The spec sub-agent's prompt, excerpt: "Re-run every named mutation in `tasks.md` (L1–L3, I1–I4, C1, G1–G7, M1, F1–F2, S1–S5, T1–T6, H1–H2) … Also try at least eight mutations of your own on changed lines that you think the tests might miss (conditions, boundaries, text, focus targets, CSS selectors), and report any that survive, with the exact edit." The fresh-eyes sub-agent's prompt, excerpt: "Your job: find false assumptions in group 8 before the implementer runs it. Carry out the group yourself in your worktree as a prototype".
- **Outcome:**
  - **Run 1 (`f876d0b..e8a1531`):** backend 1459, frontend 458, extension 169, OpenSpec 12, Docker smoke 12 of 12. `/code-review` (high) found three nits; the spec sub-agent found two behaviour defects on Latest and 11 test gaps (19 of its 29 mutations survived as gaps); the live check measured the first topic at 455 px against the 450 px goal.
  - **Fix round 1:** group 8 (two defects, the spacing the plan had left out, and the missing tests with mutations V1–V23), checked by a fresh-eyes sub-agent before Droid ran (one blocker and seven smaller items, all applied). Droid's resumed run (`f060094..d4626a9`): frontend 472, every mutation killed; `/code-review` (high) found nothing; the spec sub-agent found two more test gaps, which Claude closed in its review commit, each proved by a mutation in a `git archive` export.
  - **Live check:** on fresh volumes with the demo data, the first topic starts at 441 px at 1440×900 and the first item title at 754 px at 390×844, with no horizontal scroll at 320 px; the keyboard pass through the new confirmations, the X token notice, and the phone index behaved as specified. 44 after screenshots are in `screenshots/after/`. Details in `docs/process/test-report-polish-main-screens.md`.
- **Problems / adjustment:**
  - **The plan's design left out part of the prototype it measured.** D1 copied the prototype's masthead rules but not its spacing rules, so the implementation missed the 1440 goal by 5 px. When a plan takes its targets from a prototype, its design should list every rule of the prototype that moves the measured element, and the fresh-eyes check should measure the prototype patch against the goal.
  - **Droid's first log entry paraphrased its prompt again**, as in #8 and #9. Asking for "a faithful excerpt of this prompt (quote its real sentences)" in the fix-round prompt worked: that entry quotes the prompt word for word.
  - **A test can fail for a different reason than the one it pins.** Switching the provider also changes the address, so the test of the provider condition passed for the address condition's sake; the spec sub-agent's own mutations found it. The fresh-eyes check ran only the plan's named mutations.

## 2026-11-25 — Final report and demo plan (#18) (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese): after #4, #54, and #32 merged, the user chose the next batch: "Start #54, #8, and #18 in parallel." After the plans: "Approve all three plans as recommended."
- **Outcome:**
  - **Plan.** A planning sub-agent read the course brief, the earlier deliverables, the logs, the board, and the CI and release workflows, and wrote a plan outside the repository: a checklist of every item of the brief and the rubric against the evidence that exists, two report structures, six prompt examples with their sources, the presentation, the demo-day plan, a timeline with a feature freeze on 2026-12-03, and decision points D1–D11. The user approved all of them as recommended: a report ordered by the rubric; the project board made public at submission; a version bump to 1.0.0 before the freeze, and a `v1.0.0` tag and GitHub Release on 2026-12-08, each approved at that moment; slides as a Slides artifact, else a `.pptx`; a summary-quality evaluation (#10) and a real-source test (#14) before the freeze; a live, repeatable demo with a recorded fallback; a roles table in the report; no frontend or extension coverage tool (the report says they are not measured); the personal Claude Code skills stay unpublished; and a separate demo model key with a spending cap, which the user creates.
  - **Independent review of the plan against the brief.** A fresh sub-agent read the course texts, the plan, and the repository. It found no blocker and four major problems:
    - the brief's "Final Project Demos" row links a separate demo document: Thursday 2026-12-10, 7–10 PM, with the teaching team circulating to grade each project, and a 5–8 minute presentation covering the context, a working demo, AI integration in development, and a reflection that includes the success metrics set at the start of the quarter and a roadmap;
    - a `v1.0.0` tag alone would not work: version 0.2.0 is pinned in seven files and asserted by `backend/tests/test_install_docs.py`, so a version-bump PR is needed first;
    - the demo had new items only for the first visiting group;
    - the real-source test (#14) pointed at the user's port-8800 instance, which is stopped and 17 merges behind `main`.
  - Claude verified each major finding (it read the demo document through the user's Drive connector, read-only) and most minor ones: wrong weekdays, a PDF page check that does not work in the scratchpad, the count of requirement changes, demo sites named without their terms of service being read, three prompt-example citations, the frontend and extension coverage that was never measured, the share of PRs that link review results, the location of the personal skills, and the presentation's timing. The plan was revised. One suggestion was rejected: cutting #54's Deep level, which the user had just started.
  - **Version bump (PR #109).** Claude first changed `test_release_version_agrees_across_packages_and_locks` to expect 1.0.0 and watched it fail, then set the version to 1.0.0 in the seven pinned files (`backend/pyproject.toml`, `backend/uv.lock`, both `package.json` files and their lock files, and the extension's `manifest.json`). The same PR updated the README's user-agent example and two README lines that still listed Reddit as a supported source. Checks: 1456 backend, 400 frontend, and 169 extension tests, and the Docker smoke test 12/12; the built image and the extension both reported 1.0.0. The user merged it on 2026-11-27. The `v1.0.0` tag and the GitHub Release wait for the final commit.
  - **Report updates after #11 (2026-11-28).** The user: "Continue #18; first merge main into wt18" (translated from Chinese). Claude merged `main` into the report branch and updated the report for #11: the app has six screens (Bookmarks was missing since #8); Figures 3 and 4 are #11's "after" screenshots of Latest, cropped to one 1440×900 window; the UI/UX row cites #11's design review, its two prototypes, and the measured position of the first topic.
- **Problems / adjustment:**
  - **The plan missed the linked demo document.** The planning sub-agent read the brief's PDF as text, and the PDF's links did not come with it. The demo document holds the demo-day time, the grading format, and the presentation's four topics. Reading a course brief now includes following every link in it.

## 2026-12-10 — Real-source test, summary check, demo materials, and report completion (#14, #10, #18) (Claude Code, Opus 5.5, with Claude Opus 5.5 sub-agents)

- **Prompts** (translated from Chinese): after the user ran the first digest on their own sources and rated every item: "Rating is done, and I ran Generate again; no problems." For the demo: "First check the demo slides, then write a script for each slide." After the demo started: "OK, I'll take it from here; you start on the final report."
- **Fact-check brief for the helper agents** (excerpt of the real prompt, `brief.md`): "Your job is to check each summary against the original source and report how accurate it is. You do not change anything." and "Judge only against the source text; these events are recent, so do not use your own background knowledge to call something right or wrong."
- **Outcome:**
  - **Real-source test (#14).** The user ran two digests on 13 of their own sources on an instance built from the frozen commit; Claude Code read the results only with read-only GET requests. Results, by source kind only, are in `docs/process/test-report-real-sources.md`: 102 s and 52 items for the first digest, 32 s and 4 items for the second, no source check failed, no item in both digests, 5,924 tokens per summarized item.
  - **Summary quality (#10).** Five helper agents checked the 49 summaries of the first digest against their originals; Claude Code re-checked every factual error against the saved sources: 46 of 49 with no factual error, all 3 errors in podcast summaries. The user's own ratings were 49 Good.
  - **Demo materials** (outside the repository, in `work/`): an HTML slide deck checked by a fact-check helper agent, a short cue sheet, and prepared questions and answers.
  - **Report.** Claude Code filled the report's placeholders with the two runs, added the test report, and had a fresh helper agent review the whole report against the course's report guide and the repository (no blocker, 1 major, 9 minor findings; Claude Code verified each one and applied all of them except one suggestion to say that #10 and #14 stay open, which is the user's decision).
  - **Fix rounds since D-023.** A helper agent classified the review findings of the 29 changes reviewed since 2026-10-21 from their test reports; Claude Code checked its fix-round counts against the `tasks.md` task groups and two changes' classes against their test reports before the report used them.
  - **Closing the report.** The user: "Write a positive assessment yourself; I really enjoyed doing this project. Tag it. I have made the board public." (translated from Chinese). Claude Code wrote the "Was it worth it?" sentences from that answer, tagged the frozen commit 384e22b as `v1.0.0` (the release workflow publishes the image), and built the report PDF.
- **Problems / adjustment:**
  - **The user's ratings did not catch the errors.** All 49 summaries were rated Good, but 3 had factual errors that show only against the source. The report therefore gives the source check as the faithfulness result and says that the checker was the same model.
  - **A first count was wrong.** Claude Code's first parse of digest 1 counted 50 summaries because creator updates have a different structure; walking the structure properly gave 49 summaries and 3 creator updates.
  - **The demo script was too long.** The user: "It's a bit too long, too much in it. I'm demoing live, so most of the time goes to the live demo; I don't need this much prepared, and I can't memorize all this now." The script was replaced by a cue sheet with one or two lines per slide.
  - **Claims that were too strong.** The slide fact-check found a wrong pull request count (50; there are 54 in all, 50 of them since 2026-10-14) and a claim that every source type's terms were read (they are recorded for YouTube, X, and Bilibili). A spoken line said the user had re-checked every error; Claude Code had. All three were corrected in the slides and the report.
  - **A squashed figure in the PDF.** The user: "Check the final report" (translated from Chinese). Reading every page at high resolution showed that Figure 4's two side-by-side screenshots were printed as a thin strip: in the flex row, the images did not keep their height. `build-report.py` now aligns the row to the top and sets `height: auto`; the same check corrected two sentences about the open issues, which the report's pull request closes. The user then asked: "Check again after the edits" (translated from Chinese). The second pass found that figure paragraphs had no bottom margin, so the captions of Figures 1, 2, 3, and 5 ran into the next paragraph; they now have an 8pt margin, and the rebuilt PDF has the same 13 pages and the same text.
  - **A fact-check of the report against the repository.** The user: "Check again" (translated from Chinese). A fresh Claude Opus 5.5 helper agent, given only the report and the repository, checked each claim with `git`, read-only `gh` requests, and the process documents, and re-measured the test counts and coverage. It reported 29 problems. Claude Code checked each one against the repository: 27 were confirmed and fixed in the report. Examples: the X API had been checked live once, with the user's token, during the review of #41; #10 was In Progress on the board, not Todo; only the test reports from 2026-11-16 on have a "Review by Claude Code" section; five changes on 2026-11-03 were implemented by Claude helper agents while Droid's login had expired; and the X API client does not go through `safe_fetch`. One was rejected: the compact hook does tell Claude Code to re-read `AGENTS.md`. One was a gap in the test report rather than in the report: that 9 sources reached the first-run limit was confirmed with a read-only request to the test instance and added to `test-report-real-sources.md`.
  - **The release notes.** The user: "Fix the Release notes too" (translated from Chinese). The v1.0.0 release notes said Reddit "ended its RSS feeds" on 2026-11-13; the fact-check had shown that this was only the date Reddit had announced. With the user's approval, Claude Code changed that line on the published release to "the date Reddit had announced for ending its RSS feeds" and confirmed that the published text matches the draft. The user then asked: "Check again after the edits" (translated from Chinese). While comparing the two, Claude Code found that the report dated v0.2.0 2026-11-15, its UTC date; the release was published on 2026-11-14 Pacific time, as the release notes say, so the report now uses 2026-11-14. The rebuilt PDF has the same 13 pages; only that date changed.
  - **Less detail.** The user: "Check the final report's wording. Some places, such as the earlier edit saying that the five changes of 2026-11-03 were implemented by Claude helper agents, are too detailed; they don't need this much detail" (translated from Chinese). Claude Code reread the report and made 26 cuts, mostly of details that the fact-check had added or that repeated another section: the exception for the five changes of 2026-11-03 (in three places), the exceptions to the live-check rule, exact token and coverage counts, the issue numbers of Droid's paraphrased prompts, and repeated mentions of Reddit, the open issues, and the `/tmp` loss. No claim was added; where an exception was dropped, the claim was worded so that it stays true (for example, plans and reviews came from a different model than "most of" the code). The PDF has the same 13 pages and about 500 fewer words.
