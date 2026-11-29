"""Stub OpenAI-compatible model for the #11 UI research instance.

Answers summary calls with pre-written summaries keyed by item title, and grouping calls with
pre-assigned topics. Listens on 127.0.0.1:18909. Usage: python3 stub.py [delay_seconds]
"""
import json
import re
import sys
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

DATA = json.loads((Path(__file__).parent / "data.json").read_text())
BY_TITLE = {item["title"]: item for batch in DATA["batches"] for item in batch["items"]}
BY_TITLE[DATA["capture"]["title"]] = DATA["capture"]
DELAY = float(sys.argv[1]) if len(sys.argv) > 1 else 0.0


def answer(messages):
    system = " ".join(m["content"] for m in messages if m["role"] == "system")
    user = messages[-1]["content"]
    if "item_refs" in system:
        payload = json.loads(user[user.index("["):user.rindex("]") + 1])
        topics = {}
        order = []
        for entry in payload:
            item = BY_TITLE.get(entry["title"])
            topic = item["topic"] if item else "Other"
            if topic not in topics:
                topics[topic] = []
                order.append(topic)
            topics[topic].append(entry["ref"])
        return {"topics": [{"title": t, "overview": DATA["overviews"].get(t, ""), "item_refs": topics[t]}
                           for t in order]}
    match = re.search(r"^Title: (.*)$", user, re.M)
    item = BY_TITLE.get(match.group(1).strip()) if match else None
    if item is None:
        return {"summary": "A short summary of this page.", "used": [], "images": [], "importance": 2}
    return {"summary": item["summary"], "used": [], "images": [], "importance": item["importance"]}


class Handler(BaseHTTPRequestHandler):
    def _send(self, body):
        data = json.dumps(body).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path.rstrip("/").endswith("/models"):
            self._send({"object": "list", "data": [{"id": "stub-model-large", "object": "model"},
                                                   {"id": "stub-model-small", "object": "model"}]})
        else:
            self.send_error(404)

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        request = json.loads(self.rfile.read(length) or b"{}")
        if not self.path.rstrip("/").endswith("/chat/completions"):
            self.send_error(404)
            return
        if DELAY:
            time.sleep(DELAY)
        content = json.dumps(answer(request.get("messages", [])), ensure_ascii=False)
        prompt = sum(len(m.get("content", "")) for m in request.get("messages", [])) // 4
        self._send({
            "id": "stub", "object": "chat.completion", "created": int(time.time()),
            "model": request.get("model", "stub"),
            "choices": [{"index": 0, "message": {"role": "assistant", "content": content},
                         "finish_reason": "stop"}],
            "usage": {"prompt_tokens": prompt, "completion_tokens": len(content) // 4,
                      "total_tokens": prompt + len(content) // 4},
        })

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 18909), Handler).serve_forever()
