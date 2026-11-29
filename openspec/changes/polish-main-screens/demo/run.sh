#!/bin/bash
# Start a digest run on the demo instance and wait until it ends; prints "id status digest_id items".
# Usage: PORT=8811 ./run.sh
B=http://127.0.0.1:${PORT:-8811}/api
id=$(curl -s -X POST "$B/digest-runs" | python3 -c 'import json,sys;print(json.load(sys.stdin)["id"])')
for i in $(seq 1 240); do
  st=$(curl -s "$B/digest-runs/$id" | python3 -c 'import json,sys;print(json.load(sys.stdin)["status"])')
  case "$st" in queued|collecting|summarizing|grouping) sleep 1;; *) break;; esac
done
curl -s "$B/digest-runs/$id" | python3 -c 'import json,sys;d=json.load(sys.stdin);print(d["id"],d["status"],d.get("digest_id"),d.get("items_total"))'
