"""Refresh public merged PR metadata and keep the offline HTML snapshot in sync.

Edit contributions.json to add reviewed summaries or same-repository issue
numbers. Run this script with --snapshot-only to copy local edits offline.
"""

import argparse
from datetime import date
import json
import os
from pathlib import Path
import re
from urllib.parse import urlencode
from urllib.request import Request, urlopen

AUTHOR = "aryansirohi2121-coder"
ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "contributions.json"
PAGE = ROOT / "index.html"
FALLBACK_TAG = '<script type="application/json" id="contributions-fallback">'
REPOSITORY = re.compile(r"[A-Za-z0-9_-]+/[A-Za-z0-9_.-]+")


def github(path, query=None):
    headers = {"Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28"}
    token = os.environ.get("GH_TOKEN")
    if token:
        headers["Authorization"] = "Bearer " + token
    url = "https://api.github.com" + path
    if query:
        url += "?" + urlencode(query)
    with urlopen(Request(url, headers=headers), timeout=30) as response:
        return json.load(response)


def search_merged():
    query = {
        "q": f"is:pr is:merged is:public author:{AUTHOR}",
        "sort": "created",
        "order": "asc",
        "per_page": 100,
        "page": 1,
    }
    seen = 0
    for page in range(1, 11):
        query["page"] = page
        result = github("/search/issues", query)
        if result["incomplete_results"] or result["total_count"] > 1000:
            raise RuntimeError("GitHub returned an incomplete search. Local data was retained.")
        items = result["items"]
        yield from items
        seen += len(items)
        if seen >= result["total_count"]:
            return
    raise RuntimeError("GitHub search pagination was incomplete. Local data was retained.")


def key(pr):
    return pr["repository"].lower(), pr["number"]


def refresh(existing):
    previous = {key(pr): pr for pr in existing}
    verified = {}
    for item in search_merged():
        repository = item["repository_url"].removeprefix("https://api.github.com/repos/")
        number = item["number"]
        if not REPOSITORY.fullmatch(repository) or type(number) is not int or number < 1:
            raise ValueError("Unexpected GitHub search result.")

        pull = github(f"/repos/{repository}/pulls/{number}")
        base = pull["base"]["repo"]
        if (base["private"] is not False or base.get("visibility", "public") != "public"
                or pull["user"]["login"].lower() != AUTHOR or pull["merged"] is not True):
            continue
        merged_at = date.fromisoformat(pull["merged_at"][:10]).isoformat()
        slug = base["full_name"]
        if not REPOSITORY.fullmatch(slug):
            raise ValueError("Unexpected GitHub repository name.")
        identity = (slug.lower(), number)
        entry = {
            "repository": slug,
            "number": number,
            "title": pull["title"],
            "mergedAt": merged_at,
        }
        for field in ("issue", "problem", "solution", "impact", "skills"):
            if field in previous.get(identity, {}):
                entry[field] = previous[identity][field]
        verified[identity] = entry

    new = sorted(
        (pr for identity, pr in verified.items() if identity not in previous),
        key=lambda pr: (pr["mergedAt"], *key(pr)),
        reverse=True,
    )
    return new + [verified[key(pr)] for pr in existing if key(pr) in verified]


def update_snapshot(contributions, page):
    before, tag, remainder = page.partition(FALLBACK_TAG)
    _, closing_tag, after = remainder.partition("</script>")
    if not tag or not closing_tag:
        raise ValueError("Missing contribution snapshot script in index.html.")
    snapshot = json.dumps(contributions, separators=(",", ":"), ensure_ascii=False)
    return before + tag + snapshot.replace("<", "\\u003c") + closing_tag + after


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--snapshot-only", action="store_true")
    options = parser.parse_args()

    contributions = json.loads(DATA.read_text(encoding="utf-8"))
    if not options.snapshot_only:
        contributions = refresh(contributions)
    html = update_snapshot(contributions, PAGE.read_text(encoding="utf-8"))

    if not options.snapshot_only:
        DATA.write_text(json.dumps(contributions, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    PAGE.write_text(html, encoding="utf-8")


if __name__ == "__main__":
    main()
