#!/usr/bin/env python3
"""The Change Log on every component page in Figma -> content/figma-log.json.

Each component board in the Zebra Design System Figma file has a details card
with a Change Log: who changed it, when, a tag (Created, Updated) and a line
about the change. This reads them over the Figma REST API. It only reads.

Needs FIGMA_PERSONAL_ACCESS_TOKEN, from the environment or the repo's .env.
Never print or commit the token.

Run:  python3 build-figma-log.py     (the only script that needs a connection)
Then: python3 build-components.py    (puts the log on each component page)
"""
import datetime, json, os, re, subprocess, sys, urllib.parse
from sitelib import CONTENT, ROOT, TODAY, load

FILE = load(ROOT / "docs" / "guide" / "figma-components.json")["fileKey"]

token = os.environ.get("FIGMA_PERSONAL_ACCESS_TOKEN")
env = ROOT / ".env"
if not token and env.exists():
    m = re.search(r"^FIGMA_PERSONAL_ACCESS_TOKEN=(.*)$", env.read_text(), re.M)
    token = m.group(1).strip().strip("\"'") if m else None
if not token:
    sys.exit("FIGMA_PERSONAL_ACCESS_TOKEN is not set, in the environment or the repo's .env")


def get(path):
    # curl uses the system's certificates, which a python.org Python on macOS may lack.
    # The token goes in on stdin, so it never shows in the process list.
    config = f'url = "https://api.figma.com/v1/files/{FILE}{path}"\nheader = "X-Figma-Token: {token}"\n'
    res = subprocess.run(["curl", "-sS", "--fail", "--max-time", "180", "-K", "-"], input=config, capture_output=True, text=True)
    if res.returncode:
        sys.exit(f"Figma request failed for {path.split('?')[0] or '/'}: {res.stderr.strip()}")
    return json.loads(res.stdout)


def texts(node, out=None):
    out = {} if out is None else out
    if node.get("type") == "TEXT":
        out.setdefault(node["name"], node.get("characters", ""))
    for child in node.get("children", []):
        texts(child, out)
    return out


def log_items(node, out=None):
    out = [] if out is None else out
    if node.get("name", "").strip() == "_Log item":
        out.append(texts(node))
        return out
    for child in node.get("children", []):
        log_items(child, out)
    return out


def iso(when):
    """'Aug 20, 2026 @ 11:00 AM' or 'Dec 07, 26' -> '2026-08-20'. '' when it can't be read."""
    m = re.match(r"\s*([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{2,4})", when or "")
    if not m:
        return ""
    month, day, year = m.groups()
    year = int(year) + (2000 if len(year) == 2 else 0)
    try:
        return datetime.datetime.strptime(f"{month} {day} {year}", "%b %d %Y").date().isoformat()
    except ValueError:
        return ""


# The component pages sit between the "COMPONENTS" page and the "---" divider (as docs/guide/figma-sync.mjs reads them).
pages = get("?depth=1")["document"]["children"]
names = [p["name"] for p in pages]
component_pages = pages[names.index("COMPONENTS") + 1:names.index("---", names.index("COMPONENTS"))]

# Pass 1: find each board's Change Log frame without downloading the artwork.
found = []  # (page name, page id, board name, change log node id)
for start in range(0, len(component_pages), 15):
    batch = component_pages[start:start + 15]
    tree = get("?ids=" + urllib.parse.quote(",".join(p["id"] for p in batch)) + "&depth=4")
    for page in tree["document"]["children"]:
        for board in page.get("children", []):
            stack = [(board, 0)]
            while stack:
                node, depth = stack.pop()
                if node.get("name", "").strip().lower() == "change log" and node.get("type") in ("FRAME", "GROUP"):
                    found.append((page["name"], page["id"], board["name"].strip(), node["id"]))
                    continue
                stack.extend((c, depth + 1) for c in node.get("children", []))

# Pass 2: read just those frames.
boards = []
for start in range(0, len(found), 40):
    batch = found[start:start + 40]
    nodes = get("/nodes?ids=" + urllib.parse.quote(",".join(f[3] for f in batch)))["nodes"]
    for page, page_id, board, node_id in batch:
        doc = (nodes.get(node_id) or {}).get("document")
        if not doc:
            continue
        entries = []
        for item in log_items(doc):
            entry = {"who": item.get("Who", "").strip(), "when": item.get("When", "").strip(),
                     "date": iso(item.get("When", "")), "tag": item.get("Log Tag", "").strip(),
                     "text": item.get("Description", "").strip()}
            if entry["text"] or entry["tag"]:
                entries.append(entry)
        boards.append({"page": page, "pageId": page_id, "board": board, "entries": entries})

out = {"fileKey": FILE, "pulled": TODAY, "boards": boards}
(CONTENT / "figma-log.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
print(f"{sum(len(b['entries']) for b in boards)} change log entries on {len(boards)} boards -> content/figma-log.json")
