#!/usr/bin/env python3
"""Download the Phosphor icons the site's own UI uses (section tiles, cards,
page headers, search) into content/site-icons.js.

Phosphor (MIT, https://phosphoricons.com) is only for the site's chrome. The
Icons foundation page shows Zebra's own icons (build-icons.py).

Change a mapping in nav.js (ICONS / SECTION_ICONS), add the Phosphor name to
NAMES below, then run:  python3 build-site-icons.py   (needs a connection)
"""
import json, pathlib, subprocess

VERSION = "2.1.1"
WEIGHT = "regular"
NAMES = [
    # sections and chrome
    "rocket-launch", "book-open-text", "swatches", "squares-four", "wrench", "layout", "link", "arrow-square-out",
    "magnifying-glass", "caret-up", "file-text",
    # pages
    "compass", "package", "git-branch", "tag", "brackets-curly", "sparkle", "book-bookmark", "device-mobile",
    "ruler", "camera", "path", "cursor-click", "arrows-clockwise", "person-arms-spread", "text-aa", "palette",
    "magic-wand", "chart-bar", "figma-logo",
]
ROOT = pathlib.Path(__file__).parent
out = {}
for n in NAMES:
    url = f"https://cdn.jsdelivr.net/npm/@phosphor-icons/core@{VERSION}/assets/{WEIGHT}/{n}.svg"
    # curl uses the system's certificates, which a python.org Python on macOS may lack.
    res = subprocess.run(["curl", "-sS", "--fail", "--max-time", "60", url], capture_output=True, text=True)
    if res.returncode:
        raise SystemExit(f"Could not download {n}: {res.stderr.strip()}")
    out[n] = res.stdout.strip()
(ROOT / "content" / "site-icons.js").write_text("window.SITE_ICONS = " + json.dumps(out) + ";\n")
print(f"{len(out)} Phosphor icons -> content/site-icons.js")
