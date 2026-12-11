# CatchUp: Final Report

Zhuoang Tao · CS146S Autumn 2026 · 2026-12-10

**Repository:** <https://github.com/Zhuoang2/catchup> · **Board:** <https://github.com/users/Zhuoang2/projects/1> · **Release:** v1.0.0 (2026-12-10, commit 384e22b), <https://github.com/Zhuoang2/catchup/releases/tag/v1.0.0>

*"#68" means issue or pull request 68 in the repository. A date in parentheses points to that day's entry in the AI usage log (`docs/process/ai-usage-log.md`); "D-023" is an entry in the decision log (`docs/process/decision-log.md`). Numbers were measured on `main` at commit 384e22b (2026-11-28, the last feature merge) unless a date says otherwise.*

This report has two parts. Part 1 is the business context and requirements report: who CatchUp is for, what it must do, how it is built, and how the codebase was set up so that coding agents could build it. Part 2 is the reflection on working with those agents.

# Part 1. Business Context and Requirements

## 1. Who CatchUp is for

**Problem.** People keep up with a topic through many websites, blogs, podcasts, and long-form videos. Checking each one takes time, the volume hides what deserves attention, and people who check less often miss updates (proposal, 2026-10-01).

**Target users.** Students, developers, and people who follow industry news or podcasts, who are comfortable running a local app and have, or are willing to get, their own key for a language-model provider.

**Context of use.** A student follows a dozen technical blogs, two podcasts, a YouTube channel, and a few accounts on Bluesky and X. Once or twice a week they open CatchUp on their own computer and click **Generate**. CatchUp checks every source, collects what was published since the last digest, summarizes each item with the student's own model key, groups the summaries into topics, and saves the digest. The student reads the topics, opens the originals that matter, and bookmarks a few for later. Nothing is sent anywhere except to the sources, the pages and images they link to, and the model provider the student chose.

**Constraints.**

- Open source and self-hosted. There is no hosted service and no account (D-011; course staff confirmed that "Locally deployed is completely fine").
- Runs are manual. There is no schedule and no push delivery.
- Public sources and accessible transcripts first. The platforms whose terms restrict automated access (YouTube, X, Bilibili) were added only after their terms of service were read (D-013, D-025, D-038).

## 2. Goals and success criteria

The success criteria were set in the technical specification (2026-10-15).

| Goal | Target | Measured |
|---|---|---|
| Nothing missed or repeated | 100% of new items in exactly one digest | **Repeats: none.** On 2026-12-10, two runs over my 13 sources put 52 and 4 items into two digests, with no link or title in both; the second run found new items in 3 sources and nothing new in 10. **Missed: not audited** against the sources by hand; automated tests cover a 140-item run, a failed run that loses nothing, and retries |
| Fast catch-up | a week of 10+ sources in under 2 minutes | **Met for a capped first run.** 102 s for the first digest: 13 sources of five kinds and 52 items, with Claude Opus 5.5, Reasoning at the provider default, and Linked pages Normal. 9 sources reached the first-run limit of 5 entries from the last 7 days, so this is less than a full week of a busy source. The second run took 32 s |
| Faithful summaries | at least 90% of sampled summaries faithful | **Met, with a caveat.** 46 of 49 summaries (94%) had no factual error: 26 fully accurate, 20 with minor issues. Five helper agents compared every summary in the first digest with its original, and Claude Code re-checked each error against the source. All checkers ran on Claude Opus 5.5, the model that wrote the summaries, so the check is not independent. All 3 errors were in podcast summaries (3 of 10; none in 39 articles and posts). My own Feedback ratings had marked all 49 Good: the errors show only against the source |
| Affordable | under 2,000 tokens per summarized item | **Missed.** 5,924 tokens per summarized item on the first run (269,882 in + 20,376 out for 49 summaries) and 7,005 on the second (4 items), about three times the target. The technical specification measured about 1,200 per item on 2026-10-13, with DeepSeek and before linked pages were added (D-020). Use was not broken down per item; long podcast transcripts and linked pages are the likely cause |
| Easy to start | clean Docker install in under 15 minutes | not timed: on 2026-11-13 to 11-14 (#13), a helper agent installed CatchUp from the README alone, building the Docker image on the host and the development setup in a clean `debian:12` container, but did not record the time |

In short: on real sources CatchUp was fast, repeated nothing, and passed a first faithfulness check; it missed the token target; and neither "nothing missed" nor the install time was measured.

## 3. Requirements

The requirements live in OpenSpec (`openspec/specs/`) as numbered rules with example scenarios: 11 capabilities, 133 requirements, and 548 scenarios on the frozen commit, up from 8 capabilities and 68 requirements in the technical specification.

| Capability | What it requires (summary) |
|---|---|
| Source management | paste an address and preview what CatchUp found before saving; flag duplicates and unsupported pages; list and delete sources with their last check |
| Content collection | collect everything published since the last digest, nothing missed or repeated; record failed checks separately from checks that find nothing |
| Transcripts | summarize podcasts only from published transcripts, and YouTube only from captions the user opted into; wait up to 7 days for a transcript |
| X accounts, Bilibili uploaders | follow X through the X API with the user's own token; follow Bilibili only through an RSSHub the user runs |
| Digest generation | summarize each item with its linked pages and up to three images, rate its importance, group into topics, save an unchangeable snapshot |
| Digest history | keep every digest; bookmarks, likes, and feedback on items |
| Model settings | the user's own provider (OpenAI-compatible or Anthropic), key stored encrypted, Reasoning setting |
| Browser extension | save the page the user is viewing, or follow its site, with a token from Settings |
| User interface, local deployment | six screens, keyboard and screen-reader support (WCAG 2.1 AA as the target); one Docker image that answers only the user's own computer |

An example of a requirement reaching an agent: the scenario "Run fails before saving" (digest generation) became task 5.3 in its change and the test `test_save_failure_rolls_back_snapshot_and_delivery`.

**Out of scope.** Automatic scheduling and push delivery, change detection on existing pages, content behind a login (except a page the user saves with the extension), speech-to-text for audio, and Firefox or Safari extensions (D-024).

## 4. How the requirements reached the agents, and how they changed

I worked alone with two coding agents, so communicating context meant writing it once, in a form that all three of us read:

1. **One instruction file.** `AGENTS.md` (`CLAUDE.md` links to it, D-002) gives Claude Code and Factory Droid the same scope, decisions, commands, and rules, including what never to touch.
2. **Requirements as specifications.** Each change is an OpenSpec folder with a proposal, `tasks.md`, and usually a design and spec changes; larger features also have research and two proposals.
3. **Tasks that name their tests.** Since D-016 (2026-10-07), each task also names the seam to test, and most plans also list the deliberate code breaks (mutations) that must make that test fail.
4. **Fixed reviews and gates.** Every Droid run gets a bug review and an independent spec review (D-016); findings are sorted and fix rounds are limited (D-023); work stops for me only at plan approval and merge approval (D-035).
5. **A written trail.** 47 decisions, 66 requirement changes (62 dated, 4 from before 2026-10-01), and 205 dated AI usage log entries record why things changed.

![From the user's words to merged code](../assets/final/context-pipeline.png)
**Figure 1.** How one change moves from my words to merged code. I am asked only at the two approvals; a review sends confirmed defects back to Droid.

**Requirements that changed.** "What is new" was made concrete with a run-by-run table when I asked how new and old items are told apart (2026-10-02); the table became a requirement with scenarios, and I chose the item-ledger design. In the same review I rejected a 50-item cap and asked for a "top N" option (#9), which became "Items to show": each summary also rates its item from 1 to 5, and a digest can show only its most important items (D-046). Real digests had many one-item topics, so grouping now asks for fewer, broader topics (#32, D-043). I asked for deep or shallow reading of linked pages (2026-10-19), which became the Linked pages setting (D-042), with a Deep level (D-044). Reddit was supported through its feeds until 2026-11-13, the date Reddit had announced for ending them.

**How the instructions changed: six real prompts.**

| | Prompt or instruction | What changed, and why |
|---|---|---|
| P1 | First Droid hand-off: "Implement ONLY task group 1 … If a task is blocked or the plan looks wrong, stop and report" (2026-10-02) | One task group instead of the whole plan, and a required end-of-run report, "so the review can check claims instead of trusting them". Droid later stopped twice on self-contradictory plans instead of improvising (2026-10-06). |
| P2 | "completing each task test-first with the tdd skill: write the task's verification items as failing tests and watch them fail" (2026-10-15; rule D-016, 2026-10-07) | A review had found lost tests and fixes nobody had reproduced; now the test exists before the code. |
| P3 | Lesson after the first real run: "One short real run per change against the real provider and real sources is necessary" (2026-10-03) | 147 tests with a simulated model passed, but the first real run left 4 of 11 summaries empty: DeepSeek's "thinking" mode, on by default, used up the length limit. A live check became required for every change (`AGENTS.md`, 2026-10-21), but with a local stand-in model; the real-provider run never became a rule (see Part 2). |
| P4 | Mine: "one patch is patching another patch" (2026-10-21, translated). Then: "This is the last Droid round for this change: change only what group 10 names" (2026-10-21) | A review of about 75 fix-round items led to stop rules (D-023): classify findings, one fix round by default, and a fresh helper agent checks each task list first. |
| P5 | To the documentation agent: "Do not invent anything. If a claim cannot be checked, leave it out or flag it … Re-derive numbers yourself" (2026-11-04) | Reviews still caught a misquoted decision in the alpha document, so this report kept a fact-check step and an independent review. |
| P6 | "Check all my current Claude Code conversations. Which steps do you think I should automate?" (2026-11-19, translated) | Helper agents counted go-aheads I kept repeating, such as "commit the plan, then start Droid" (17 times); they became the Shipping section of `AGENTS.md` (D-035). |

## 5. What CatchUp does

| Feature | Status at the freeze | Notes |
|---|---|---|
| Model settings: OpenAI-compatible or Anthropic, Reasoning (Provider default, Low, Off) | done | key encrypted, shown by its last four characters |
| Sources: site and blog feeds, Bluesky, Mastodon, podcasts, YouTube, X, Bilibili via RSSHub | done | YouTube captions are opt-in because YouTube's terms do not allow automated access |
| Digest run with live progress, topics, Latest, History | done | screens reworked after a design and accessibility review (#11, D-047) |
| Linked pages and author replies (Off, Shallow, Normal, Deep) | done | Deep reads twice Normal's links and limits (D-044) |
| Images from source sites, with captions | done | never shown from addresses on the local network (D-033) |
| Browser extension (Chrome, Edge) | done | installed by hand, not from a store |
| Bookmarks, likes, and feedback (#8) | done | recorded only; never sent to the model (D-045) |
| Items to show: the N most important (#9) | done | rated in the summary call; "Show all" shows the rest (D-046) |

![Latest with the newest digest](../assets/final/screen-latest.png)
**Figure 2.** Latest with the newest digest: the Generate bar, the digest's date and counts, a note that only the 10 most important of the 15 items in topics are shown, the index of topics, and the first topic with its items' Bookmark, Like, and Feedback buttons.

![Latest during a run](../assets/final/screen-run.png)
**Figure 3.** Latest during a run: the stages, a source that needs attention with a link to the setting that fixes it, and the newest digest below.

<div class="pair"><img src="../assets/final/screen-sources.png" alt="Sources"><img src="../assets/final/screen-settings.png" alt="Settings"></div>

**Figure 4.** Sources (left): paste an address, preview what CatchUp found, and see each source's kind and last check. Settings (right): the user's own model provider and key.

All screenshots show invented sources (`.example` hosts), summarized by a local stand-in model, in a 1440 × 900 window (`openspec/changes/archive/2026-11-28-polish-main-screens/demo/`).

## 6. Final architecture, and what changed since the proposal

![CatchUp architecture](../assets/final/catchup-architecture.png)
**Figure 5.** The system on the frozen commit. The numbers match the steps below.

**Architecture.** One FastAPI process serves the JSON API and the built React app and stores everything in SQLite. It runs from source or as one Docker image and answers only requests addressed to the user's own computer; there are no accounts. The web app has six screens (Latest, Sources, History, Bookmarks, a digest view, and Settings) and installs as a PWA. A Chrome and Edge extension follows the current site or saves the current page for the next digest, with a token from Settings.

**A digest run.**

1. **Generate.** A background thread runs the digest, one run at a time, while the page shows the stages and each source's result.
2. **Collect and gather context.** Each source is checked: site, blog, Bluesky, and Mastodon feeds; podcasts with published transcripts; YouTube channels (captions only on opt-in); X accounts through the X API with the user's own token; Bilibili through the user's own RSSHub; and pages saved with the extension. For website items the run also reads linked pages and the author's replies, at the level chosen in Settings. Requests to sources and pages go through `safe_fetch`: public addresses only, checked again at connection time, robots.txt for context pages, size and time limits, and spacing per host (opt-in YouTube captions use their own library, with spacing only, and the X API client connects only to `api.x.com`).
3. **Summarize and group (model).** Each item is summarized from its text, transcript, or captions, with up to three images from its page, and rated from 1 to 5 in the same call; the summaries are then grouped into topics. The model client uses the OpenAI-compatible format (DeepSeek tested) or Anthropic's Messages API through the official SDK.
4. **Save.** The digest is saved as an unchangeable snapshot, and its items are marked delivered in the same transaction, so a failed run loses nothing.

**What changed since the proposal (2026-10-01) and the technical specification (2026-10-15).**

- **Deployment.** The proposal allowed "locally or on their own server"; it is now local only, from source or one Docker image (D-011), installable as a PWA rather than a desktop app (D-014).
- **Sources.** The proposal named websites, blogs, podcasts, and videos. Bluesky and Mastodon were added through their feeds (2026-10-02), X through the X API with the user's own token (D-025), and Bilibili only through the user's own RSSHub (D-038). Reddit worked through its feeds until 2026-11-13, the end date Reddit had announced.
- **The browser extension**, a stretch feature in the proposal, was built for saving pages and following sites (D-024).
- **Context.** Summaries now read linked pages and author replies, within per-item and per-run limits (D-020, D-036, D-042, D-044), and choose up to three images (D-021, D-040). The proposal had neither.
- **Model providers.** The specification had one adapter (OpenAI-compatible, D-004). Anthropic was added through its official SDK rather than a compatibility layer (D-037), and the Reasoning setting came eight weeks after the first real run showed the problem (D-041).
- **Main screen.** It changed from a Generate page to the latest digest with a compact run bar (D-017), in a hand-written CSS design system ported from a prototype (D-015).
- **Security.** Four rules were added after research and reviews found gaps: refuse write requests sent from other websites (D-022), refuse to be shown inside other sites' pages (#69), connect only to addresses that passed the address check (D-027), and never show images from local addresses (D-033).

## 7. Setting up the codebase for agents

The repository was set up so that a coding agent starting with no memory could find the rules, the requirements, and the checks.

| Piece | What it does |
|---|---|
| `AGENTS.md` (`CLAUDE.md` links to it) | scope, accepted decisions, commands, the development workflow, review and fix-round rules (D-016, D-023), the Shipping section with both approval gates (D-035), and what never to do (touch my own instance on port 8800 without asking, prune Docker images, record keys in the process logs) |
| `openspec/` | 11 capability specs; one folder per change; 47 archived changes, 14 of them with a research document |
| Skills | `tdd` and `diagnosing-bugs` in `.agents/skills/`, pinned in `skills-lock.json` and read by both agents; OpenSpec's own skills in `.factory/skills/` and `.claude/skills/` |
| `.githooks/pre-commit` | blocks a commit whose added lines look like an API key, the instance secret, a private key, or an X token |
| CI (`.github/workflows/ci.yml`) | backend, frontend, extension, and Docker jobs on every push and PR; `backend`, `frontend`, and `docker` are required before a merge (D-010, D-012) |
| `scripts/docker-smoke.sh` | 12 checks on a built image: it starts, migrates, serves the app, keeps data across a restart, and leaves secrets and source code out |
| Git worktrees | Droid works in its own worktree for each change; reviews run in a separate one |
| `docs/process/` | decision log, requirement changes, AI usage log, one test report per change |
| My Claude Code setup (outside the repository) | personal skills `/reppit-research`, `/reppit-proposal`, `/reppit-plan`, `/reppit-apply`, `/merge-change`; hooks that ask me before a PR merge, an archive, a force push, `--no-verify`, or discarding changes; and a hook that, after a conversation is compacted, tells Claude Code to re-read `AGENTS.md` and the resume notes |

Two excerpts, as the agents read them:

```text
AGENTS.md, "Fix rounds and when to stop (D-023, decided 2026-10-21)":
  - One Droid fix round by default. A second Droid round is only for (a) or (b)
    items that affect behavior.
  - When a round would edit code that an earlier round already patched,
    re-derive that unit from its invariant instead of patching it again.
  - The Docker smoke script (scripts/docker-smoke.sh) and the live check are
    required for every change.

.githooks/pre-commit:
  # Block commits whose added lines look like real credentials.
  ... grep -Eq 'sk-[A-Za-z0-9_-]{20,}|CATCHUP_SECRET_KEY=...|BEGIN [A-Z ]*PRIVATE KEY|...'
  echo "pre-commit: staged changes look like they contain an API key or secret; commit blocked."
```

**AI tools across the lifecycle.**

| Area | How AI was used | Evidence |
|---|---|---|
| Code generation and refactoring | Droid implements each approved `tasks.md` in its own worktree and commits per task group (Claude helper agents stood in for five small changes on 2026-11-03, while Droid's login had expired); Claude Code makes small fixes in its review commits, within the limits in `AGENTS.md`. Refactors: the context-fetch budget (2026-11-16) and the cleanup of fix-round layering (#60) | 668 non-merge commits on `main`: 346 co-authored by the Factory Droid bot, 322 by Claude |
| Automated testing | test-first with the `tdd` skill (D-016); tests use a simulated model and no network; reviews break the code on purpose to find tests that cannot fail | Section 8; test reports in `docs/process/` |
| Code review and quality assurance | after every Droid run, Claude Code's `/code-review` for bugs and a helper agent that checks the diff against the spec; before every Droid run, a fresh helper agent checks the task list for false assumptions (D-023) | a review caught a page that could make CatchUp send it the stored model key (2026-10-03); research for the extension found that any website could start a paid run (#59) |
| UI/UX prototyping | five HTML prototype directions, a design brief, and a design review; the chosen direction C7 was ported into a hand-written CSS design system (D-015); icon options compared at 16 px (D-039). For the final polish (#11, D-047), a helper agent reviewed the running app (18 usability and 7 accessibility findings, each checked by Claude Code), and two proposals were prototyped as CSS and JavaScript injected into the running app and measured: the chosen one put the newest digest's first topic 430 px below the top of a 1440 × 900 window as a prototype and 441 px as shipped, down from 562 px (target 450 px) | `openspec/changes/archive/2026-10-14-redesign-ui-ux/`, `openspec/changes/archive/2026-11-28-polish-main-screens/` |
| CI/CD and deployment | Droid wrote the CI and release workflows from approved plans; tagged releases publish a multi-architecture image to GHCR; a helper agent installed CatchUp from the README alone, with Docker on the host and the development setup in a clean `debian:12` container (#13) | `.github/workflows/`; releases v0.1.0 (2026-10-04), v0.2.0 (2026-11-14), and v1.0.0 (2026-12-10) |

## 8. Testing and quality

After the first real run (2026-10-03), a passing test suite was not taken as proof: the tests themselves were checked, and since 2026-10-21 the rules have required the Docker smoke test and a live check for every change.

| Layer | Tool | Tests | What it checks |
|---|---|---|---|
| Backend | pytest | 1,459 | API, collection, digest runs, model clients (simulated), fetch safety, migrations |
| Web app | Vitest with axe accessibility scans | 472 in 16 files | screens, run progress, focus and announcements, contrast |
| Extension | Vitest | 169 | page extraction, popup, connection |
| Container | `scripts/docker-smoke.sh` | 12 checks | the image starts, migrates, serves the app, keeps data across a restart, leaves secrets out |
| Live checks | browser and a local stand-in model | required for every change since 2026-10-21; skipped for a dev-dependency update (#75), and run only after the merge for #66 | the feature works in the running app, usually on a fresh volume |
| Real sources | my own sources and Anthropic key | 2026-12-10: 13 sources of five kinds, two runs; the 49 summaries of the first run checked against their originals | Section 2; `docs/process/test-report-real-sources.md` |

- **Coverage.** Backend statement coverage is 97% (3,943 statements, 111 missed; measured on 2026-12-10 on the report branch, whose code equals 384e22b). Frontend and extension coverage are not measured: neither has a coverage tool, and adding one was left out of this release.
- **Method.** Each task's test is written first and seen to fail. Each spec scenario is mapped to a test in the change's test report. Reviews then break the code on purpose (mutation testing) and check that the named test fails.
- **Real sources and summary quality (#14, #10).** On 2026-12-10 I ran CatchUp with my own Anthropic key on 13 of my own sources: 7 site and blog feeds (two in Chinese), a Bluesky and a Mastodon account, 3 podcasts with published transcripts, and a YouTube channel with captions off. No source check failed in either run, two podcast episodes without a transcript yet were held back to wait for one, and nothing was repeated. Besides the token use in Section 2, the test found one defect: for a short Mastodon post, the post's page returns only a notice to enable JavaScript, that notice is added to the model's input, and 2 of the 3 Mastodon summaries mention it. Each of the 49 summaries in the first digest was then compared with its original: 46 had no factual error, and all 3 errors were in podcast summaries, which are written from the transcripts the podcasts publish; two minor issues were names that the transcript had misheard. Details are in `docs/process/test-report-real-sources.md`.

**How useful was AI-assisted QA?** A review of about 75 fix-round items in three October changes (D-023) found 18 real defects, mostly from live checks and from reasoning about the code; 6 errors in Claude Code's own plans; about 45 tests added only because a deliberately broken copy of the code still passed; and 2 needless changes. Since D-023 (2026-10-21), 29 changes were merged, 28 of them with a recorded review: 19 needed no Droid fix round, 7 needed one, and 3 needed two or three. Their test reports record 35 real defects, 11 plan errors, 108 test-only gaps, and no churn among the fixes (7 churn items were recorded and left alone), plus 85 fixes they do not classify; 67 of the test-only gaps were closed in Claude Code's own review commits rather than in a Droid round. A helper agent counted these from the test reports and the AI usage log, and many classes come from the reports' wording rather than an explicit label, so they are approximate. Two misses repeated: tests with a simulated model passed while the real provider failed (P3), and twice a new preference broke the Docker smoke script because the plan did not list it; CI found it after the merge approval (2026-10-19), and the review's own smoke run found it the second time (2026-11-25).

## 9. Collaboration and process

CatchUp is a one-person project, so "team" means me and the agents I directed. The roles were fixed in `AGENTS.md`.

| Role | Who | Responsibilities |
|---|---|---|
| Product owner and approver | Zhuoang Tao (the only team member) | sets and changes requirements; chooses between proposals; approves every plan and every merge (on 2026-10-19, a whole overnight queue in advance); merges the PRs by hand or approves auto-merge; tests with real sources; presents |
| Planner and reviewer | Claude Code | research, proposals, plans, reviews of every implementation run, live checks, logs, PRs after merge approval |
| Implementer | Factory Droid | implements approved plans test-first; fix rounds (helper agents stood in for five changes on 2026-11-03) |
| Independent checkers | helper agents | plan checks, spec reviews, install tests, document reviews |

- **Version control and code review.** 54 pull requests were merged in all, and every change after 2026-10-14 went through one: 50 PRs, 38 of whose descriptions link the change's test report. `main` is protected by required checks, and no merge on it was ever reverted. The AI usage log records the review prompts and results, and since 2026-11-16 each change's test report has a section for Claude Code's review.
- **Project board.** Issues are the backlog, on a GitHub Projects board with Status and Priority: 59 items at submission, 56 Done and 3 In Progress (#10, #14, #18); the pull request with this report closes all three.
- **Two gates.** `AGENTS.md`: "Each change stops for the user at two gates only: plan approval and merge approval." Between them, Claude Code runs Droid, reviews every run, and starts fix rounds for confirmed defects without asking.

# Part 2. Reflection

## Harnesses and models

Claude Code (Claude Opus 5.5, desktop app) did research, proposals, plans, reviews, live checks, and logs, and started helper agents (also Claude Opus 5.5) for independent checks. Factory Droid (`droid exec`, GPT-6 Sol, later GPT-6.1 Sol) implemented the plans in its own git worktrees. Codex helped with the proposal. Plans and reviews therefore came from a different model than the code they checked, except for five small changes that Claude helper agents implemented on 2026-11-03 while Droid's login had expired, and Claude Code's own fixes in its review commits.

## How the agentic setup performed

**Guardrails that paid off most.**

- **Independent checks before and after each run.** A fresh helper agent found 12 real problems in the extension plan before any code existed (2026-10-21); reviews found security flaws in Claude Code's own designs, such as a page that could make CatchUp send it the stored model key (2026-10-03).
- **"Stop and report" in every Droid prompt (P1).** Droid stopped twice on self-contradictory plans instead of improvising (2026-10-06).
- **The Docker smoke test and the live check in every review.** They caught what unit tests could not: a broken smoke script (2026-11-25) and a layout that missed its target by 5 px because of a plan error (#11).
- **Required CI checks, one change per PR.** No merge on `main` ever had to be reverted.

**Guardrails that felt like overhead.**

- **Mutation-driven tests.** In October, about 45 of 75 fix-round items were tests added only because a deliberately broken copy of the code still passed; D-023 now records equivalent or marginal survivors instead of fixing them.
- **Full research-and-proposal cycles.** I planned 6–8; 13 changes got one (14 got a research document), and several were small enough for the lean path.
- **Verbatim logs.** 205 AI usage entries are good evidence but cost real time, and Droid paraphrased its own prompt in its log at least five times (#39 and #49 in October, then #8, #9, and #11) until the prompt asked for "a faithful excerpt of this prompt (quote its real sentences)".

## Leverage, and where I stepped in

The highest leverage was implementation from an approved plan, and review. Droid's first pass over a 14-task interface redesign took about 49 minutes (2026-10-06), and once two approval gates replaced my repeated go-aheads (D-035, P6), a change went from plan approval to a review ready for my merge approval without me. I stepped in for product decisions and approvals; for anything that needed my accounts or keys (real-source tests, X, model spending); for the rule that a platform's terms be read before it is proposed; for settling local-only deployment with the course staff's forum answer (D-011); and to stop fix rounds that had started patching earlier patches (P4).

**Notable successes.** 54 pull requests merged and none reverted; on my own sources, a first digest of 13 sources in 102 seconds with 46 of 49 summaries free of factual errors; and, once the two approval gates were in place, changes that went from plan approval to a ready-to-merge review without me.

## Recurring failures, and whose limitation they were

| Failure | Example | Model or harness limit, or fixable? |
|---|---|---|
| Silent regressions behind a simulated model | 147 tests passed while the real provider returned empty summaries (P3) | fixable, only partly fixed: the required live check uses a stand-in model |
| Plans that miss a dependent file | a new preference broke the smoke script twice | fixable: list the smoke script in the plan template |
| Over-engineering in fix rounds | patches on patches; tests for every surviving mutation (P4) | fixable: stop rules (D-023), "re-derive from the invariant" |
| Context loss | conversations compacted many times; during an 11-day pause, `/tmp` cleanup deleted this report's working copy and plan | harness limit; resume notes and a re-read hook helped, and only committed work survived |
| Loose instruction following, wrong layout guesses | Droid paraphrasing its prompt; a missed spacing rule (#11) | model limits; caught by literal instructions and measuring in the browser |

## How the business context shaped development

Writing the context down for agents forced it to be precise. "Collect what is new since the last digest" sounded clear, but only a run-by-run table made it testable, and the table became a requirement with scenarios. "Local only" (D-011) removed hosting and accounts and turned security into refusing other websites and the local network. "Public sources first", with my standing instruction to Claude Code to read a platform's terms before proposing it, decided how YouTube, X, and Bilibili are supported. The weak link was the success criteria: written in the technical specification but never turned into tasks, so no agent worked toward them until the last two weeks. The biggest surprise was that agents were more useful as reviewers, of each other and of me, than as code generators: the expensive mistakes were plan errors, and fresh agents with no stake in a plan were best at finding them.

## Not implemented, mocked, and other trouble

- **Not implemented:** automatic scheduling, change detection on existing pages, Firefox and Safari extensions (D-024), frontend and extension coverage, and a larger summary-quality evaluation than the one in Section 2.
- **Known defects at submission:** the Mastodon JavaScript notice (Section 8), and token use about three times the target (Section 2). At submission the only open issues are #10 and #14, whose results are in Sections 2 and 8, and #18, this report; the pull request with this report closes all three.
- **Mocked:** nothing in the product. Tests use a simulated model and no network; live checks use a local stand-in model.
- **Checked live once, or never:** the X API was checked live once, with my own token on a test instance during the review of #41 (2026-11-01), and otherwise only against invented fixtures; Bilibili through a real RSSHub was never checked live (I chose not to request Bilibili from this machine), only against invented fixtures and stubs. Anthropic with a real key was first used live in the real-source test on 2026-12-10.
- **Other trouble:** sources changed under me: Reddit announced the end of its feeds for 2026-11-13, and YouTube's feeds returned errors for every channel for over 40 minutes during testing (D-013). A `/tmp` cleanup during an 11-day pause deleted this report's working copy; only committed work survived.

## What I would do differently

Turn the success criteria into tasks in the first week; require a run against the real model before every merge; write fix-round stop rules before the first long review loop; keep full research cycles to the planned 6–8; put recurring review lessons, such as the smoke-script check, into the plan template; and commit work in progress instead of leaving it in temporary folders.

**Was it worth it?** Yes. I enjoyed building CatchUp, and it was rewarding to end the quarter running it on my own sources. The difficulty and time commitment felt right for a quarter-long project: the challenge was less in writing code than in specifying and checking what the agents built. For scale: 745 commits between 2026-10-02 and 2026-11-28, 47 changes, and 2,100 automated tests, from one person directing two agents.

**Roadmap.** Cut token use (shorter transcript input, fewer linked pages); skip page text that only asks for JavaScript, which fixes the Mastodon defect; scheduling and push delivery; a larger summary-quality evaluation with real sources; a Firefox extension; and live checks with real providers.

## Appendix: evidence index

| Evidence | Where |
|---|---|
| Requirements (specifications) | `openspec/specs/` |
| Every change: proposal, tasks, and usually a design; research and two proposals for larger features | `openspec/changes/archive/` |
| Decisions, with alternatives and reasons | `docs/process/decision-log.md` |
| Requirement changes, with reasons | `docs/process/requirements-changes.md` |
| AI usage: real prompts, outcomes, failures | `docs/process/ai-usage-log.md` |
| Test reports and reviews per change | `docs/process/test-report-*.md` |
| Coverage history | `docs/process/coverage-summary.md` |
| Instructions for both agents | `AGENTS.md`, `.agents/skills/`, `.githooks/pre-commit` |
| CI and release workflows | `.github/workflows/ci.yml`, `.github/workflows/release.yml`, `scripts/docker-smoke.sh` |
| UI prototypes and design reviews | `openspec/changes/archive/2026-10-14-redesign-ui-ux/`, `openspec/changes/archive/2026-11-28-polish-main-screens/` |
| Earlier deliverables | `docs/proposal.md`, `docs/technical-spec.md`, `docs/alpha-release.md` |
| Backlog and board | <https://github.com/Zhuoang2/catchup/issues>, <https://github.com/users/Zhuoang2/projects/1> |
| Issues cited | #8, #9, #10, #11, #13, #14, #18, #32, #39, #41, #49, #59, #60, #66, #69, #75 |
