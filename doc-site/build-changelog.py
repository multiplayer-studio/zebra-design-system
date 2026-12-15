#!/usr/bin/env python3
"""What's new -> content/changelog.js.

One tab per package, from its CHANGELOG.md (written by Changesets at release),
with what is waiting in .changeset/ shown as Unreleased, and one tab for the
token changes documented in Figma (tokens/_docs/changelog.md).

Run:  python3 build-changelog.py
"""
import re
from sitelib import ROOT, TODAY, load, repo_url, version_dates, write_js

PACKAGES = [("web-components", "Web components"), ("react-baseui", "React"), ("zeta-web", "Zeta Web"),
            ("tokens", "Tokens"), ("icons", "Icons"), ("patterns", "Patterns")]


def bullets(block):
    """Top-level '- ' bullets of a markdown block, each with its indented lines kept."""
    out, cur = [], None
    for line in block.splitlines():
        if line.startswith("- "):
            cur = [line[2:]]
            out.append(cur)
        elif cur is not None and (line.startswith("  ") or not line.strip()):
            cur.append(line[2:] if line.startswith("  ") else "")
    texts = [re.sub(r"^[0-9a-f]{7,}: ", "", "\n".join(b).strip()) for b in out]
    return [t for t in texts if t and not t.lower().startswith("updated dependencies")]


def package_log(pkg):
    path = ROOT / "packages" / pkg / "CHANGELOG.md"
    if not path.exists():
        return []
    dates = version_dates(path)
    entries = []
    for block in re.split(r"^## ", path.read_text(), flags=re.M)[1:]:
        version, _, body = block.partition("\n")
        sections = []
        for part in re.split(r"^### ", body, flags=re.M)[1:]:
            title, _, text = part.partition("\n")
            items = bullets(text)
            if items:
                sections.append({"title": title.strip(), "items": [{"text": t} for t in items]})
        if sections:
            entries.append({"version": version.strip(), "date": dates.get(version.strip(), ""), "released": True, "sections": sections})
    return entries


# What is waiting for the next release.
pending = {}
for cs in sorted((ROOT / ".changeset").glob("*.md")):
    m = re.match(r"---\n(.*?)\n---\n(.*)", cs.read_text(), re.S)
    if not m or cs.name.lower() == "readme.md":
        continue
    for pkg, kind in re.findall(r'"@zebra-design-system/([a-z-]+)":\s*(\w+)', m.group(1)):
        pending.setdefault(pkg, {}).setdefault(kind.capitalize() + " Changes", []).append({"text": m.group(2).strip()})

logs = []
for pkg, title in PACKAGES:
    entries = package_log(pkg)
    if pkg in pending:
        order = ["Major Changes", "Minor Changes", "Patch Changes"]
        sections = [{"title": k, "items": pending[pkg][k]} for k in order if k in pending[pkg]]
        entries.insert(0, {"version": "Next", "date": "", "released": False, "sections": sections})
    if entries:
        name = load(ROOT / "packages" / pkg / "package.json").get("name", pkg)
        logs.append({"key": pkg, "title": title, "package": name, "source": f"packages/{pkg}/CHANGELOG.md", "entries": entries})

# Token changes documented on the Figma Tokens page (zebra-figma-token-documenter writes this file, newest last).
token_log = ROOT / "tokens" / "_docs" / "changelog.md"
if token_log.exists():
    entries = []
    for block in re.split(r"^## ", token_log.read_text(), flags=re.M)[1:]:
        head, _, body = block.partition("\n")
        version, _, date = head.partition(",")
        items = bullets(body)
        if items:
            entries.append({"version": version.strip(), "date": date.strip(), "released": True,
                            "sections": [{"title": "Token changes", "items": [{"text": t} for t in items]}]})
    if entries:
        logs.append({"key": "figma-tokens", "title": "Figma tokens", "package": "", "source": "tokens/_docs/changelog.md", "entries": entries[::-1]})

write_js("changelog", "ZDS_CHANGELOG", {"pulled": TODAY, "repo": repo_url(), "logs": logs})
print(", ".join(f"{l['title']} {len(l['entries'])}" for l in logs) + " -> content/changelog.js")
