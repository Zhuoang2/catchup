"""Seed the #11 UI research instance. Runs inside the container: python /seed/seed.py <phase> [arg]."""
import json
import sys
from datetime import timedelta
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.orm import Session

from catchup.db import make_engine
from catchup.models import (Digest, DigestRun, Item, Source, SourceCheck, XAccount, utc_now)

DATA = json.loads(Path("/seed/data.json").read_text())
engine = make_engine(Path("/data"))


def source_ids(session):
    return {s.title: s.id for s in session.scalars(select(Source))}


def slug(title):
    return "".join(c if c.isalnum() else "-" for c in title.lower()).strip("-")[:60] or "item"


def seed_sources():
    with Session(engine) as session:
        now = utc_now()
        for s in DATA["sources"]:
            source = Source(title=s["title"], site_url=s["site_url"], feed_url=s["feed_url"],
                            input_url=s["site_url"], kind=s["kind"], created_at=now - timedelta(days=4))
            session.add(source)
            session.flush()
            if s["kind"] == "x":
                session.add(XAccount(source_id=source.id, user_id=s["x_user_id"], username=s["x_username"],
                                     followed_at=now - timedelta(days=4)))
        session.commit()


def seed_batch(index):
    batch = DATA["batches"][index]
    keys = {s["key"]: s for s in DATA["sources"]}
    with Session(engine) as session:
        ids = source_ids(session)
        now = utc_now()
        for n, item in enumerate(batch["items"]):
            source = keys[item["source"]]
            link = source["site_url"].rstrip("/") + "/" + slug(item["title"]) if source["kind"] != "x" else \
                f"https://x.com/{source['x_username']}/status/{2000000000 + index * 100 + n}"
            summary = item.get("summary") or f"{item['title']}. A new episode from {source['title']}."
            text = " ".join([summary] * 3)
            origin = "transcript" if item.get("transcript_status") == "found" else "feed"
            session.add(Item(
                source_id=ids[source["title"]], identity_key=link, link=link, title=item["title"],
                published_at=now - timedelta(hours=item["hours_ago"]),
                discovered_at=now - timedelta(days=item.get("discovered_days_ago", 0)),
                content_text=text, content_origin=origin, state="pending",
                transcript_status=item.get("transcript_status"),
                entry_author=None, site_name=None,
            ))
        session.commit()


def shift(days):
    """Move the newest run, its digest, and its checks back by whole days."""
    delta = timedelta(days=int(days))
    with Session(engine) as session:
        run = session.scalars(select(DigestRun).order_by(DigestRun.id.desc())).first()
        run.started_at -= delta
        if run.finished_at:
            run.finished_at -= delta
        digest = session.scalars(select(Digest).where(Digest.run_id == run.id)).first()
        if digest:
            digest.created_at -= delta
        for check in session.scalars(select(SourceCheck).where(SourceCheck.run_id == run.id)):
            check.checked_at -= delta
        session.commit()


def fix_checks(index):
    """Replace the network failures of the invented sources with plausible outcomes."""
    batch = DATA["batches"][int(index)]
    counts = {}
    for item in batch["items"]:
        if not item.get("waiting"):
            counts[item["source"]] = counts.get(item["source"], 0) + 1
    keys = {s["title"]: s["key"] for s in DATA["sources"]}
    with Session(engine) as session:
        run = session.scalars(select(DigestRun).order_by(DigestRun.id.desc())).first()
        titles = {s.id: s.title for s in session.scalars(select(Source))}
        for check in session.scalars(select(SourceCheck).where(SourceCheck.run_id == run.id)):
            source = session.get(Source, check.source_id)
            key = keys.get(titles.get(check.source_id))
            if source.kind in ("x", "capture") or key is None:
                continue
            new = counts.get(key, 0)
            check.status = "new_items" if new else "no_new_items"
            check.error = None
            check.http_status = None
            check.entries_seen = 10 if source.kind == "feed" else 5
            check.new_count = new
            check.possible_gap = key == "S3" and int(index) == 2
            source.last_check_status = check.status
            source.last_check_at = check.checked_at
        session.commit()


if __name__ == "__main__":
    phase = sys.argv[1]
    {"sources": lambda: seed_sources(), "batch": lambda: seed_batch(int(sys.argv[2])),
     "shift": lambda: shift(sys.argv[2]), "checks": lambda: fix_checks(sys.argv[2])}[phase]()
    print("ok", phase, *sys.argv[2:])
