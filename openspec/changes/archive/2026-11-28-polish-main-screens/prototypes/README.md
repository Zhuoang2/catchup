# Prototypes for #11

Two prototypes, one per proposal in `design.md`. Each is CSS and a little JavaScript injected into the running app by `demo/shoot.mjs` (the `css`, `js`, and `jsAfter` fields of `shots.json`). They change only what the browser shows; the app's code and data stay as they are. Their screenshots are in `screenshots/p1/` and `screenshots/p2/`; compare them with `screenshots/before/`.

Where a state cannot be produced on the demo instance, the script writes mock content with the app's own classes: `p1/run-mock.js` (the run bar during and after a run), the failure text under a Sources row, and the P2 Sources filter. Their file comments say so.

## P1 — polish inside C7 (`p1/`)
- `p1.css`: every style change, each marked with its finding id from `design-review-current.md`.
- `digest.js`: the limit in the meta row, index counts that say "2 of 3", a "1 more in this topic" note, "Rated: Good".
- `run-mock.js`: the run bar in progress (`/#run=progress`), after a run (`/#run=done`), and when no source could be reached (`/#run=failed`).
- `sources.js`, `sources-x.js`: the last error under a failed row with a link to the fix; the X token step as information instead of an error.
- `settings.js`: three numbered steps and "Optional connections", what saves when, short notes with the numbers behind "Limits", X buttons only when a token is saved, the browser list, the link text.
- `bookmarks.js`: "← History" and the real order.

## P2 — reading-first restructure (`p2/`)
- `p2.css`: one compact masthead everywhere; a sticky side column on digests; icon-only item actions; Settings tabs; Sources as a table.
- `digest.js`: moves the run bar, the limit, and the index into the side column and swaps item action labels for icons.
- `settings.js`: tabs Model, Digest, YouTube, Connections (`/settings#tab=connections`), each with its own Save.
- `sources.js`: the filter row and table header (mock filter).

## Taking the screenshots
With the demo instance from `demo/README.md` running on port 8811:

`node ../demo/shoot.mjs http://127.0.0.1:8811 out p1/shots.json` (and the same for `p2/shots.json`), from this folder.
