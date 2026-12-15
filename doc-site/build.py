#!/usr/bin/env python3
"""Refresh everything the site shows from the repo:  python3 build.py

Add --storybook to rebuild the live examples first (about a minute, needs pnpm install),
and --figma to re-read the component change logs from Figma (needs the Figma token and a connection).
"""
import subprocess, sys
from sitelib import SITE

steps = []
if "--storybook" in sys.argv:
    steps.append(["node", "build-storybook.mjs"])
if "--figma" in sys.argv:
    steps.append([sys.executable, "build-figma-log.py"])
steps += [[sys.executable, f"build-{name}.py"] for name in ("docs", "colors", "foundations", "icons", "components", "changelog")]
for step in steps:
    subprocess.run(step, cwd=SITE, check=True)
print("Done. Reload the site.")
