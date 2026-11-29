# Demo instance for the #11 screenshots

These scripts build the invented data behind `screenshots/` and take the screenshots. Nothing here touches a real site, account, or model key: the sources use `.example` hosts, and the model is a local stub.

- `data.json` — the invented sources, items, pre-written summaries, importance ratings, topic overviews, and one page saved through the extension.
- `stub.py` — a stub OpenAI-compatible model on `127.0.0.1:18909`. It answers summary calls with the summary written for the item's title, and grouping calls with the topics in `data.json`. An optional argument delays each answer, in seconds, so a run in progress can be captured.
- `seed.py` — runs inside the container: `sources` inserts the sources, `batch N` inserts batch N's items as pending, `shift D` moves the newest run and digest back D days, and `checks N` replaces the failed checks of the invented hosts with plausible outcomes for batch N (the X account keeps its real "X token needed" failure).
- `run.sh` — starts a run and waits for it to end.
- `shoot.mjs` — full-page screenshots through the Chrome DevTools protocol, with phone emulation and the dark color scheme; `shots-*.json` list the screenshots. `shots-failed.json` (Latest after a run whose checks all failed, on the second instance right after its first run) and `shots-320.json` (six screens at 320 px, on the first instance after step 7) were added for `screenshots/after/`.

## Steps

Run from this folder, with Docker, Google Chrome, Python 3, and Node 22 or newer. Use any free ports other than 8800.

1. Build the image from the commit under test: `docker build -t catchup:ui11-local <repository root>`.
2. Create an env file with a new `CATCHUP_SECRET_KEY` (do not print it):
   `(umask 077; docker run --rm --entrypoint python catchup:ui11-local -c "from cryptography.fernet import Fernet; print('CATCHUP_SECRET_KEY=' + Fernet.generate_key().decode())" > demo.env)`
3. Start an empty instance and the stub:
   `docker run -d --name catchup-ui11 -p 127.0.0.1:8811:8000 -v catchup-ui11-data:/data -v "$PWD":/seed:ro --env-file demo.env catchup:ui11-local`
   `python3 stub.py &`
4. Empty states: `node shoot.mjs http://127.0.0.1:8811 out shots-empty.json`.
5. Save the stub model (any key text works with the stub) and the preferences:
   `curl -X PUT http://127.0.0.1:8811/api/settings/model -H 'Content-Type: application/json' -d '{"base_url":"http://host.docker.internal:18909/v1","model_id":"stub-model-large","api_key":"stubkey-demo-0000","provider":"openai_compatible"}'`
   `curl -X PUT http://127.0.0.1:8811/api/settings/preferences -H 'Content-Type: application/json' -d '{"digest_language":"en","link_depth":"off"}'`
   then `node shoot.mjs http://127.0.0.1:8811 out shots-no-sources.json`.
6. Three digests:
   - `docker exec catchup-ui11 python /seed/seed.py sources`
   - `docker exec catchup-ui11 python /seed/seed.py batch 0`, `./run.sh`, `... checks 0`, `... shift 3`
   - `... batch 1`, `./run.sh`, `... checks 1`, `... shift 2`
   - `... batch 2`; add the saved page with a connection token from `POST /api/settings/extension-tokens` and `POST /api/captures` (fields `url`, `title`, `site_name`, `text` from `data.json` → `capture`); `./run.sh`; `... checks 2`.
7. Marks and the limit: `PUT /api/digest-items/{id}/bookmark` and `/like` on a few items, `PUT /api/digest-items/{id}/feedback` with `{"rating":"good"}` and with `{"rating":"poor","note":"…"}`, then `PUT /api/settings/preferences` with `{"top_items":10}`.
8. The digest screens and states: `node shoot.mjs http://127.0.0.1:8811 out shots-digest.json`.
9. A run in progress and its results, on a second empty instance (port 8812) with the model saved as in step 5:
   - `python3 stub.py 4 &` (restart the stub with a delay);
   - `seed.py sources` and `seed.py batch 2`, then `./run.sh` with `PORT=8812` once (its checks fail);
   - `seed.py batch 0`, start a run (`POST /api/digest-runs`), run `seed.py checks 0` within a second or two, then `node shoot.mjs http://127.0.0.1:8812 out shots-running.json`;
   - after it ends, `seed.py batch 1`, then `node shoot.mjs http://127.0.0.1:8812 out shots-after-run.json` while running `seed.py checks 1` about five seconds later. The first spec clicks Generate and captures the results; the second clicks Generate again, so it captures "No new content".
10. Compress for the repository: quantize each PNG to a 128-color palette without dithering (Pillow `quantize(colors=128, method=MEDIANCUT, dither=NONE)`).
11. Remove the containers, volumes, image, env file, and stub when done.
