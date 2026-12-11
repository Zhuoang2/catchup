# Real sources (#14) and summary quality (#10): test report

## Setup, 2026-12-10

- **Instance.** Image `catchup:main-384e22b`, built from `main` at 384e22b (the frozen commit; Docker smoke test 12/12), in its own container and volume on port 8830. The user operated it: added the sources, entered their own model key, clicked Generate, and rated the items. Claude Code read the results only through read-only GET requests to the API.
- **Settings.** Provider Anthropic, model Claude Opus 5.5, Reasoning at the provider default, Linked pages Normal, digest language Simplified Chinese, YouTube captions off.
- **Sources.** 13 sources of five kinds: 7 site and blog feeds (two in Chinese), one Bluesky account, one Mastodon account, 3 podcasts that publish transcripts, and one YouTube channel. This report names source kinds only; the list of real sources stays outside the repository.

## Run 1: the first digest

- Run 1 succeeded in 102 s (checks 17.2 s, context 16.4 s, summaries 51.9 s, grouping 16.3 s).
- Source checks: 12 with new items, 1 with nothing new, 0 failed. Two podcast episodes had no transcript yet and were held back to wait for one.
- Digest 1: 52 items, 49 summaries and 3 creator updates (the YouTube channel, captions off), 52 different links, 8 topics. 37 linked pages were read.
- Each new source contributed at most its 5 newest entries from the last 7 days (`first_add_days` and `first_add_max` in `backend/src/catchup/config.py`). 9 of the 12 sources with items in digest 1 contributed exactly 5, so they reached that limit; the others contributed 3, 3, and 1.
- Tokens: 269,882 in and 20,376 out, 290,258 in total: 5,924 per summarized item.

## Run 2: the next digest

- Run 2 succeeded in 32.4 s (checks 9.4 s, context 14.7 s, summaries 3.5 s, grouping 4.8 s).
- Source checks: 3 with new items, 10 with nothing new, 0 failed. The two waiting podcast episodes were still waiting and were not included.
- Digest 2: 4 items, all published after run 1 finished. No link and no title appears in both digests.
- Tokens: 26,499 in and 1,522 out: 7,005 per summarized item.

## Success criteria (technical specification, 2026-10-15)

| Criterion | Target | Result |
|---|---|---|
| Nothing missed or repeated | every new item in exactly one digest | no repeats in two runs; "nothing missed" was not audited by hand against the sources |
| Fast catch-up | a week of 10+ sources in under 2 minutes | met: 102 s for the first digest, which is capped at 5 entries per new source |
| Faithful summaries | at least 90% faithful | met: 46 of 49 (94%) with no factual error, checked as described below |
| Affordable | under 2,000 tokens per summarized item | missed: 5,924 (run 1) and 7,005 (run 2) |

## Summary quality (#10)

- **User ratings.** The user rated all 49 summaries in digest 1 with the Feedback button: 49 Good, 0 Poor, no notes.
- **Check against the originals.** Five Claude Code helper agents (Claude Opus 5.5) each checked a share of the 49 summaries against the original article, post, or published podcast transcript. Their brief (excerpt): "Judge only against the source text; these events are recent, so do not use your own background knowledge to call something right or wrong." Claude Code re-checked every factual error and several minor issues against the saved sources.
- **Results.**
  - 26 accurate, 20 with minor issues, 3 with a factual error: 46 of 49 (94%) with no factual error.
  - All 3 factual errors were in podcast summaries (3 of 10 podcast items). The 39 article and post summaries had none.
  - In 4 summaries the main point was only partly captured; 3 of them came from one news site.
  - In 2 summaries a name that the podcast transcript had misheard was carried into the summary.
  - Style: half-width punctuation in 3 Chinese summaries.
- **Limits of the check.** The checker was the same model that wrote the summaries, and the user's ratings did not catch the 3 errors, which are only visible against the source.

## Defects found

- **Mastodon notice.** For a short Mastodon post, the post's page returns only a notice asking the reader to enable JavaScript. That notice is added to the model's input, and 2 of the 3 Mastodon summaries mention it. Reproduced locally with the article-text extraction path. Bluesky post pages return a similar notice; no Bluesky summary mentioned it.
- **Token use** is about three times the target. It was not broken down per item; long podcast transcripts and linked pages are the likely cause.

Neither defect has an issue yet; the user decides when to file them.

## Not covered

The X API, Bilibili through RSSHub, YouTube captions, the browser extension, and failure paths with real sources (for example, a source that stops responding).
