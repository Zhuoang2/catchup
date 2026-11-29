# CatchUp: Final Report

Zhuoang Tao · CS146S Autumn 2026 · 2026-12-10

*"#68" means issue or pull request 68 in <https://github.com/Zhuoang2/catchup>. A date in parentheses after an event points to that day's entry in the AI usage log (`docs/process/ai-usage-log.md`); "D-023" is an entry in the decision log (`docs/process/decision-log.md`). Numbers were measured on commit [[REFRESH: short hash of the frozen commit on main, 2026-12-03 or later]] unless a date says otherwise.*

## 1. Business Context & Requirements Brief

CatchUp started from one complaint: keeping up with many blogs, podcasts, and channels means checking each one, and the volume hides what deserves attention. This section states the problem and the October targets, then shows how the requirements reached the user and the coding agents, and how they changed.

### Problem, users, and needs

- **Problem.** Checking sources one by one takes time, and people who check less often miss updates (proposal, 2026-10-01).
- **Users.** Students, developers, and people following industry news or podcasts, who can run a local app with their own model key.
- **Needs.** Add a source by pasting an address, with a preview; collect everything new since the last digest, nothing missed or repeated; summarize articles, transcripts, and captions by topic, with links to the originals; use the user's own model account; keep past digests; bookmark, like, and give feedback (#8).
- **Constraints.** Open source and self-hosted (D-011: course staff confirmed "Locally deployed is completely fine"); manual runs; public sources and accessible transcripts first.

### Success criteria (set in the technical specification, 2026-10-15)

| Goal | Target | Measured |
|---|---|---|
| Nothing missed or repeated | 100% of new items in exactly one digest | [[REFRESH: #14 real-source test: items in the sources vs items in digests, duplicates; plus the automated tests (140-item run, failed run, retries)]] |
| Fast catch-up | a week of 10+ sources in under 2 minutes | [[REFRESH: #14 run time for a week of the user's sources, with source and item counts, model, Reasoning and Linked pages settings]] |
| Faithful summaries | at least 90% of sampled summaries faithful | [[REFRESH: #10 faithful share, sample size, judge model, the user's spot-check agreement]] |
| Affordable | under 2,000 tokens per summarized item | [[REFRESH: #14 run token totals ÷ summarized items]] |
| Easy to start | clean Docker install in under 15 minutes | [[REFRESH: clean-install time on the release image; #13 passed on 2026-11-13 to 11-14 but recorded no time — re-time it or say "not timed"]] |

### How the requirements reached the user and the agents

With one person and two coding agents, communicating context meant writing it once in a form all three read:

1. **One instruction file.** `AGENTS.md` (`CLAUDE.md` links to it, D-002) gives Claude Code and Factory Droid the same scope, decisions, commands, and rules, including what never to touch.
2. **Requirements as specifications.** OpenSpec holds numbered rules with example scenarios ([[REFRESH: capabilities, requirements, and scenarios in `openspec/specs/`]]). Each change is a folder with research, two proposals for larger features, a design, spec changes, and `tasks.md`.
3. **Tasks that name their tests.** Each task names the test that proves it; since D-016 (2026-10-07) also the seam to test, and plans list the deliberate code breaks (mutations) that must make it fail. The scenario "Run fails before saving" became task 5.3 and `test_save_failure_rolls_back_snapshot_and_delivery`.
4. **Fixed reviews and gates.** Every Droid run gets a bug review and an independent spec review (D-016); findings are sorted and fix rounds limited (D-023); work stops for the user only at plan approval and merge approval (D-035).
5. **A written trail.** [[REFRESH: counts of decisions, requirement changes (dated and "before 2026-10-01"), and dated AI usage log entries]] record why things changed.

![From the user's words to merged code](../assets/final/context-pipeline.png)
**Figure 1.** [[REFRESH: render `assets/final/context-pipeline.html` to `assets/final/context-pipeline.png`]] How one change moves from the user's words to merged code. The user is asked only at the two approvals; a review sends confirmed defects back to Droid.

**Requirements that changed.** "What is new" was made concrete with a run-by-run table when the user asked (2026-10-02); it decided the data model, and in the same review the user rejected a 50-item cap and asked for a "top N" option (#9), which became "Items to show": each summary also rates its item from 1 to 5, and a digest can show only its most important items (D-046). Real digests had many one-item topics, so grouping now asks for fewer, broader topics (#32, D-043). The user asked for deep or shallow reading of linked pages (2026-10-19), which became the Linked pages setting (D-042), with a Deep level (D-044).

### How the instructions changed: six real prompts

| | Prompt or instruction | What changed, and why |
|---|---|---|
| P1 | First Droid hand-off, verbatim: "Implement ONLY task group 1 … If a task is blocked or the plan looks wrong, stop and report" (2026-10-02) | One task group instead of the whole plan, plus a required end-of-run report, "so the review can check claims instead of trusting them". "Stop and report" stayed; Droid later stopped twice on self-contradictory plans instead of improvising (2026-10-06). |
| P2 | "completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail" (2026-10-15; rule D-016, 2026-10-07) | A review had found lost tests and unreproduced fixes; now the test exists before the code. |
| P3 | Before: plans checked with a simulated model only. After: "One short real run per change against the real provider and real sources is necessary" (2026-10-03), a rule in `AGENTS.md` since 2026-10-21 | 147 simulated-model tests passed, but the first real run left 4 of 11 summaries empty: DeepSeek's "thinking" mode, on by default, used up the length limit. Eight weeks later this became the Reasoning setting (#4, D-041). |
| P4 | The user: "one patch is patching another patch" (2026-10-21, translated). After: "This is the last Droid round for this change: change only what group 10 names" (2026-10-21) | A review of about 75 fix-round items led to stop rules (D-023): classify findings, one fix round by default, and a fresh helper agent checks each task list first. |
| P5 | To the documentation agent: "Do not invent anything. If a claim cannot be checked, leave it out or flag it … Re-derive numbers yourself" (2026-11-04) | Reviews still caught a misquoted decision in the alpha document, so this report keeps a fact-check list and two independent reviews. |
| P6 | "Check all my current Claude Code conversations. Which steps do you think I should automate?" (2026-11-19, translated) | Helper agents counted go-aheads the user repeated, such as "commit the plan, then start Droid" (17 times); they became `AGENTS.md`'s Shipping section (D-035). |

## 2. System design and functionality

CatchUp is one program on the user's computer: a web app, a background run that collects and summarizes, and a database that keeps every digest. This section shows how the parts fit and which decisions shaped them.

![CatchUp architecture](../assets/final/catchup-architecture.png)
**Figure 2.** [[REFRESH: render `assets/final/catchup-architecture.html` to `assets/final/catchup-architecture.png` and check that it matches the frozen commit]] The numbers match the steps below.

**Architecture.** One FastAPI process serves the JSON API and the built React app and stores everything in SQLite. It runs from source or as one Docker image and answers only requests addressed to the user's own computer; there are no accounts. The installable web app has six screens: Latest, Sources, History, Bookmarks, a digest view, and Settings. A Chrome and Edge extension follows the current site or saves the current page for the next digest, with a token from Settings.

**A digest run.**

1. **Generate.** A background thread runs the digest, one run at a time, while the page shows the stages and each source's result.
2. **Collect and gather context.** Each source is checked: site, blog, Bluesky, and Mastodon feeds; podcasts with published transcripts; YouTube channels (captions only on opt-in); X accounts through the X API with the user's own token; Bilibili through the user's own RSSHub; and pages saved with the extension. For website items the run also reads linked pages and the author's replies, at the level chosen in Settings (Off, Shallow, Normal, or Deep). Requests to sources and pages go through `safe_fetch`: public addresses only, checked again at connection time, robots.txt for context pages, size and time limits, and spacing per host (opt-in YouTube captions use their own library, with spacing only).
3. **Summarize and group (model).** Each item is summarized from its text, transcript, or captions, with up to three images from its page, and rated from 1 to 5 for importance in the same call; the summaries are grouped into topics. The model client uses the OpenAI-compatible format (DeepSeek tested) or Anthropic's Messages API through the official SDK, with the user's key and a Reasoning setting (Provider default, Low, Off).
4. **Save.** The digest is saved as an unchangeable snapshot, and its items are marked delivered in the same transaction, so a failed run loses nothing.

**What works at the freeze.**

| Feature | Status | Notes |
|---|---|---|
| Model settings (OpenAI-compatible, Anthropic, Reasoning) | [[REFRESH: status at the freeze]] | key stored encrypted, shown by its last four characters |
| Sources: feeds, Bluesky, Mastodon, podcasts, YouTube, X, Bilibili via RSSHub | [[REFRESH: status at the freeze]] | Reddit ended its feeds on 2026-11-13; YouTube captions are opt-in because YouTube's terms do not allow automated access |
| Digest run, topics, Latest, History | [[REFRESH: status at the freeze]] | screens reworked after a design and accessibility review (#11, D-047) |
| Linked pages and author replies (Off, Shallow, Normal, Deep) | [[REFRESH: status at the freeze]] | Deep reads twice Normal's links and limits (D-044) |
| Images from source sites, with captions | [[REFRESH: status at the freeze]] | never shown from addresses on the local network (D-033) |
| Browser extension (Chrome, Edge) | [[REFRESH: status at the freeze]] | installed by hand |
| Bookmarks, likes, and feedback (#8) | [[REFRESH: status at the freeze]] | recorded only; never sent to the model (D-045) |
| Items to show: the N most important (#9) | [[REFRESH: status at the freeze]] | rated in the summary call; "Show all" shows the rest (D-046) |

![Latest with the newest digest](../assets/final/screen-latest.png)
**Figure 3.** Latest with the newest digest: the Generate bar, the digest's date and counts, a note that only the 10 most important of the 15 items in topics are shown, the index of topics, and the first topic.

![Latest during a run](../assets/final/screen-run.png)
**Figure 4.** Latest during a run: the stages, a source that needs attention with a link to the setting that fixes it, and the newest digest below.

Both screenshots show invented sources, summarized by a local stand-in model, at a 1440×900 window ([[REFRESH: retake Figures 3 and 4 at the frozen commit if a screen changed after #11 (384e22b), with `openspec/changes/archive/2026-11-28-polish-main-screens/demo/`]]).

**Decisions that shaped the design.**

- **Local only (D-011).** No accounts and no shared key; security means refusing changes sent from other websites (D-022) and never letting a followed page make CatchUp read the local network (D-027).
- **Transcripts only, and terms first (D-013, D-025, D-038).** Audio and video are summarized only from transcripts or captions. A source type is added only after its terms are read: YouTube captions are opt-in, X uses the user's own paid token, Bilibili only the user's own RSSHub.
- **Bounded context (D-020, D-036).** Linked pages improve summaries but slow runs, so they are limited per item and per run.
- **A second provider through its official SDK (D-037)**, rather than a compatibility layer.

## 3. AI tool integration

AI tools did most of the building and much of the checking; the user decided what to build and approved each step. This section lists who did what in each of the five areas the course names. The prompt examples in Section 1 show how the instructions to these tools changed.

| Tool | Role |
|---|---|
| Codex | product discussion and the proposal (2026-10-01) |
| Claude Code (Opus 5.5) | research, proposals, plans, reviews, live checks, logs; starts helper agents |
| Factory Droid (GPT-6 Sol, later GPT-6.1 Sol) | implements most plans, test-first, in its own copy of the repository |
| Helper agents (Claude Opus 5.5) | fresh-eyes plan checks, independent spec reviews, clean-install tests, document drafts and reviews |

| Area | How AI was used | Evidence |
|---|---|---|
| Code generation and refactoring | Droid implements each approved `tasks.md` in a separate git worktree and commits per task group; Claude Code makes small fixes in its review commits, within the limits in `AGENTS.md`. Refactors: the context-fetch budget (2026-11-16) and the cleanup of fix-round layering (#60). | [[REFRESH: non-merge commits on main and their co-author trailers (the factory-droid bot and Claude)]] |
| Automated testing | test-first with the `tdd` skill (D-016); tests use a simulated model and no network; reviews mutate the code on purpose to find tests that cannot fail | Section 4; test reports in `docs/process/` |
| Code review and quality assurance | after every Droid run: Claude Code's `/code-review` for bugs, and a helper agent that checks the diff against the spec; before every Droid run: a fresh helper agent checks the task list for false assumptions (D-023) | a review caught a page that could make CatchUp send it the stored model key (2026-10-03); research for the extension found that any website could start a paid run (#59) |
| UI/UX prototyping | five HTML prototype directions, a design brief, a design review, and the chosen direction C7 ported into a hand-written CSS design system (D-015, `redesign-ui-ux`); icon options rendered and compared at 16 px (D-039); for the final polish (#11, D-047), a helper agent reviewed screenshots and the running app (18 usability and 7 accessibility findings, each checked by Claude Code), and two proposals were prototyped as CSS and JavaScript injected into the running app and measured in the browser: the chosen one moved the newest digest's first topic from 562 to 441 px below the top of a 1440×900 window (target: 450 px) | `openspec/changes/archive/2026-10-14-redesign-ui-ux/prototypes/`; `openspec/changes/archive/2026-11-28-polish-main-screens/` (screenshots before, of both prototypes, and after) |
| CI/CD and deployment | GitHub Actions run backend, frontend, extension, and Docker checks on every push and PR, and three are required before a merge (D-010, D-012); tagged releases publish a multi-architecture image to GHCR; `scripts/docker-smoke.sh` checks the image; a helper agent installed CatchUp from the README alone on a clean system (#13) | `.github/workflows/ci.yml`, `.github/workflows/release.yml`; [[REFRESH: latest release tag and date (v1.0.0 if approved on 2026-12-08)]] |

## 4. Testing and quality

After the first real run (2026-10-03), a passing test suite was not taken as proof: the tests themselves were checked, and since 2026-10-21 every change has also had to pass the Docker smoke test and a live check. This section shows the layers, the method, and what the AI-assisted checks did and did not catch.

| Layer | Tool | Tests | What it checks |
|---|---|---|---|
| Backend | pytest | [[REFRESH: `cd backend && uv run pytest` count on the frozen commit]] | API, collection, digest runs, model clients (simulated), fetch safety, migrations |
| Web app | Vitest with axe accessibility scans | [[REFRESH: `cd frontend && npm test -- --run` count]] | screens, run progress, focus and announcements, contrast |
| Extension | Vitest | [[REFRESH: `cd extension && npm test -- --run` count]] | page extraction, popup, connection |
| Container | `scripts/docker-smoke.sh` | [[REFRESH: number of smoke checks]] | the built image starts, migrates, serves the app, keeps data on its volume across a restart, and leaves secrets and source code out |
| Live checks | browser and a local stand-in model | every change since 2026-10-21 | the feature works in the running app, on a fresh volume |

- **Coverage.** Backend statement coverage: [[REFRESH: `uv run pytest --cov=catchup --cov-report=term` total on the frozen commit, with `frontend/dist` built first; add a row to `docs/process/coverage-summary.md`]]. Frontend and extension coverage are not measured: neither has a coverage tool, and adding one was left out of this release.
- **Method.** Each task's test is written first and seen to fail. Each spec scenario is mapped to a test in the change's test report. Reviews then break the code on purpose (mutation testing) and check that the named test fails.
- **Real sources and summary quality.** [[REFRESH: #14 result in one or two sentences, naming source kinds only]] [[REFRESH: #10 result in one or two sentences]]

**How useful was AI-assisted QA?** A review of about 75 fix-round items in three October changes (D-023) found 18 real defects, mostly from live checks and from reasoning about the code; 6 errors in Claude Code's own plans; about 45 tests added only because a deliberately broken copy of the code still passed; and 2 needless changes. [[REFRESH: the same classification for the reviews since 2026-10-21, counted from the test reports]] Two misses repeated: tests with a simulated model passed while the real provider failed (P3), and twice a new preference broke the Docker smoke script because the plan did not list it: CI found it after the merge approval (2026-10-19), and the review's smoke run found it the second time (2026-11-25).

## 5. Collaboration and process

CatchUp is a one-person project, so "team" here means one person and the agents they directed. The roles were fixed in `AGENTS.md`, and each change followed the same path.

| Role | Who | Responsibilities |
|---|---|---|
| Product owner and approver | Zhuoang Tao (the only team member) | sets and changes requirements; chooses between proposals; approves every plan and every merge (sometimes a night's queue in advance); merges the PRs, by hand since mid-November; tests with real sources; presents |
| Planner and reviewer | Claude Code | research, proposals, plans, reviews of every implementation run, live checks, logs, PRs after merge approval |
| Implementer | Factory Droid | implements approved plans test-first; fix rounds |
| Independent checkers | helper agents | plan checks, spec reviews, install tests, document reviews |

- **Version control and code review.** Every change since 2026-10-14 went through a pull request ([[REFRESH: merged PR count, and how many PR descriptions link their review results]]). `main` is protected by required checks. The reviews are AI reviews recorded in the repository: each change's test report has a "Review by Claude Code" section, and the AI usage log records the review prompts and results.
- **Project board.** Issues are the backlog, shown on a GitHub Projects board with Status and Priority: [[REFRESH: board item counts by status, and the public board URL once it is made public]].
- **Two gates.** `AGENTS.md`: "Each change stops for the user at two gates only: plan approval and merge approval." Between them, Claude Code runs Droid, reviews every run, and starts fix rounds for confirmed defects without asking.

[[REFRESH: board screenshot, saved in `assets/final/`]]

## 6. Reflection and lessons learned

**How communicating the business context affected development.** Writing the context down for agents forced it to be precise. "Collect what is new since the last digest" sounded clear, but only a run-by-run table made it testable, and that table decided the data model. "Local only" (D-011) removed hosting and accounts, and turned security into refusing other websites and the local network. "Public sources first", together with the rule to read a source's terms before proposing it, decided how YouTube, X, and Bilibili are supported. The weak link was the success criteria: they were written in the technical specification but never turned into tasks, so no agent worked toward them until the last two weeks.

**Where AI tools were most and least effective.** They were most effective at reviewing: reviews found security flaws in Claude Code's own designs, and fresh helper agents found problems in plans before any code was written (12 real problems in the extension plan, 2026-10-21). Implementation was fast once a plan was right: Droid's first pass over a 14-task interface redesign took about 49 minutes (2026-10-06). They were least effective where reality differed from the plan: simulated-model tests passed while the real provider failed (P3), fix rounds piled up when every surviving mutation looked like work (P4), and first drafts of documents read like internal reports. The adjustments were written into the instructions, not kept in memory: stop and report (P1), test first (P2), a live check for every change (P3), stop rules (P4), a fact-check list (P5), and fixed approval gates (P6).

**What I would do differently.**

- Turn the success criteria into tasks in the first week, especially the summary-quality evaluation (#10).
- Require a run against the real model before every merge from the first change.
- Write stop rules for fix rounds before the first long review loop.
- Keep full research-and-proposal cycles to the planned 6–8 ([[REFRESH: number of archived changes with `research.md`]] were done).
- Put recurring review lessons, like the smoke-script check, into the plan template where planners read them.

**Roadmap.** [[REFRESH: open issues at the freeze, with one line each]] Also deferred by decision: Firefox and Safari support for the extension (D-024) and automatic scheduling (out of scope since the proposal).

## Appendix: evidence index

| Evidence | Where |
|---|---|
| Requirements (specifications) | `openspec/specs/` |
| Every change: research, proposals, design, tasks | `openspec/changes/archive/` |
| Decisions, with alternatives and reasons | `docs/process/decision-log.md` |
| Requirement changes, with reasons | `docs/process/requirements-changes.md` |
| AI usage: real prompts, outcomes, failures | `docs/process/ai-usage-log.md` |
| Test reports and reviews per change | `docs/process/test-report-*.md` |
| Coverage history | `docs/process/coverage-summary.md` |
| Instructions for both agents | `AGENTS.md` |
| CI and release workflows | `.github/workflows/ci.yml`, `.github/workflows/release.yml`, `scripts/docker-smoke.sh` |
| UI prototypes and design reviews | `openspec/changes/archive/2026-10-14-redesign-ui-ux/`, `openspec/changes/archive/2026-11-28-polish-main-screens/` |
| Earlier deliverables | `docs/proposal.md`, `docs/technical-spec.md`, `docs/alpha-release.md` |
| Backlog and board | <https://github.com/Zhuoang2/catchup/issues>; [[REFRESH: public board URL]] |
| Release | [[REFRESH: release URL and image tag]] |
| Issues cited | #8, #9, #10, #11, #13, #14, #32, #54, #59, #60, #105 |
