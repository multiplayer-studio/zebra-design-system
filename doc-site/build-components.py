#!/usr/bin/env python3
"""Every component page, the status overview and each component's change log -> content/components.js.

One page per spec in specs/. For each it gathers, all from this repo:

  words        docs/components/<slug>.md (generated from the spec), or the spec itself
  live demos   the stories in assets/storybook/ (built from packages/web-components)
  status       which libraries build it from the spec, and whether it is in Figma
  change log   Code:  the three libraries' CHANGELOG.md entries that name the component
               Spec:  the commits that changed the spec
               Figma: the Change Log on the component's page (content/figma-log.json)

Run:  python3 build-components.py
First, when they changed:  node build-storybook.mjs  and  python3 build-figma-log.py
"""
import json, re, subprocess
from sitelib import CONTENT, ROOT, SITE, TODAY, git, load, repo_url, version_dates, write_js

SPECS = ROOT / "specs"
DOCS = ROOT / "docs" / "components"
WC = ROOT / "packages" / "web-components"
LIBS = [("web-components", "Web components"), ("react-baseui", "React"), ("zeta-web", "Zeta Web")]
norm = lambda s: re.sub(r"[^a-z0-9]", "", (s or "").lower())


# ---------- specs ----------

specs = {}
for path in sorted(SPECS.glob("*/*.spec.json")):
    spec_id = path.stem.replace(".spec", "") if path.parent.name == path.stem.replace(".spec", "") else f"{path.parent.name}/{path.stem.replace('.spec', '')}"
    spec = load(path)
    comp = spec.get("component") if isinstance(spec.get("component"), dict) else {}
    slug = path.stem.replace(".spec", "")
    summary = spec.get("summary")
    if not isinstance(summary, str):
        summary = spec.get("boardDescription") if isinstance(spec.get("boardDescription"), str) else ""
    specs[spec_id] = {"id": spec_id, "slug": slug, "path": str(path.relative_to(ROOT)), "spec": spec,
                      "name": comp.get("name") or slug.replace("-", " ").title(), "summary": summary,
                      "source": comp.get("source") if isinstance(comp.get("source"), dict) else {}}


# ---------- words ----------

def sections_from_markdown(md):
    """Split a usage doc on its ## headings. Returns (implementations line, [{title, md}])."""
    impl = ""
    m = re.search(r"^\*\*Implementations:\*\*\s*(.+)$", md, re.M)
    if m:
        impl = m.group(1).strip()
    parts = re.split(r"^## +(.+)$", md, flags=re.M)
    return impl, [{"title": parts[i].strip(), "md": parts[i + 1].strip()} for i in range(1, len(parts) - 1, 2) if parts[i + 1].strip()]


def cell(value):
    return str(value if value is not None else "").replace("|", "\\|").replace("\n", " ")


def sections_from_spec(spec):
    """For a spec with no generated usage doc: its API, usage and accessibility, as written in the spec."""
    out = []
    # A family spec (Card) holds several components, each with its own summary and API.
    for member in spec.get("family") if isinstance(spec.get("family"), list) else []:
        if isinstance(member, dict) and member.get("name"):
            inner = sections_from_spec({k: v for k, v in member.items() if k != "family"})
            body = (member.get("summary") or "") if isinstance(member.get("summary"), str) else ""
            for sec in inner:
                body += f"\n\n### {sec['title']}\n\n" + re.sub(r"^### ", "#### ", sec["md"], flags=re.M)
            if body.strip():
                out.append({"title": member["name"], "md": body.strip()})
    api = spec.get("api") if isinstance(spec.get("api"), dict) else {}
    rows = []
    for name, prop in api.items():
        if not isinstance(prop, dict) or "type" not in prop:
            continue
        values = " ".join(f"`{v}`" for v in prop.get("values", [])) if isinstance(prop.get("values"), list) else ""
        default = prop.get("default")
        default = "" if default is None else f"`{json.dumps(default) if isinstance(default, bool) else default}`"
        note = prop.get("intent") if isinstance(prop.get("intent"), str) else ""
        rows.append(f"| `{name}` | {cell(prop['type'])} | {cell(default)} | {cell(values)} | {cell(note)} |")
    if rows:
        out.append({"title": "API", "md": "| Prop | Type | Default | Values | Notes |\n|---|---|---|---|---|\n" + "\n".join(rows)})
    usage = spec.get("usage") if isinstance(spec.get("usage"), dict) else {}
    blocks = []
    for key, title in (("do", "Do"), ("dont", "Don't")):
        if isinstance(usage.get(key), list) and usage[key]:
            blocks.append(f"### {title}\n\n" + "\n".join(f"- {i}" for i in usage[key]))
    if blocks:
        out.append({"title": "When and how to use", "md": "\n\n".join(blocks)})
    if isinstance(spec.get("accessibility"), list) and spec["accessibility"]:
        out.append({"title": "Accessibility", "md": "\n".join(f"- {i}" for i in spec["accessibility"] if isinstance(i, str))})
    return out


# ---------- status ----------

def lib_sources():
    """spec id -> which libraries' source names it (the same rule the Manager's Playbook uses)."""
    named = {}
    for lib in ("web-components", "react-baseui"):
        text = subprocess.run(["grep", "-rhoE", r"specs/[a-z0-9-]+/[a-z0-9-]+\.spec", str(ROOT / "packages" / lib / "src")],
                              capture_output=True, text=True).stdout
        for m in set(text.split()):
            folder, stem = m[len("specs/"):-len(".spec")].split("/")
            named.setdefault(stem if folder == stem else f"{folder}/{stem}", set()).add(lib)
    api_map = ROOT / ".claude" / "skills" / "zeta-web-components" / "references" / "api-map.json"
    if api_map.exists():
        for entry in load(api_map).values():
            if isinstance(entry, dict) and isinstance(entry.get("spec"), str):
                m = re.match(r"specs/([a-z0-9-]+)/([a-z0-9-]+)\.spec", entry["spec"])
                if m:
                    named.setdefault(m.group(2) if m.group(1) == m.group(2) else f"{m.group(1)}/{m.group(2)}", set()).add("zeta-web")
    return named


def figma_rows():
    """The Figma Status rows the playbook build works out: one per Figma component, with its spec."""
    script = "import('./docs/guide/figma-status.mjs').then(m => console.log(JSON.stringify(m.figmaStatus(process.cwd()))))"
    res = subprocess.run(["node", "-e", script], cwd=ROOT, capture_output=True, text=True)
    return json.loads(res.stdout) if res.returncode == 0 and res.stdout.strip() else {"rows": [], "readAt": "", "fileKey": ""}


named_in = lib_sources()
figma = figma_rows()
rows_by_spec = {}
for row in figma["rows"]:
    if row.get("spec"):
        rows_by_spec.setdefault(row["spec"], []).append(row)


# ---------- live demos (Storybook) ----------

def stories_by_spec():
    index = SITE / "assets" / "storybook" / "index.json"
    if not index.exists():
        return {}
    groups = {}
    for entry in load(index)["entries"].values():
        if entry.get("type") != "story":
            continue
        g = groups.setdefault(entry["title"], {"title": entry["title"], "file": entry.get("importPath", ""), "stories": []})
        g["stories"].append({"id": entry["id"], "name": entry["name"]})
    out = {}
    for g in groups.values():
        story_file = WC / g["file"]
        if not story_file.exists():
            continue
        src = story_file.read_text()
        # The story's first import names the element it shows; that element's source names its spec.
        folders = re.findall(r"\.\./src/components/([a-z0-9-]+)/", src)
        own = story_file.name.replace(".stories.ts", "")
        folders = [own] if (WC / "src" / "components" / own).is_dir() else folders[:1]
        ids = []
        for folder in folders:
            for ts in (WC / "src" / "components" / folder).glob("*.ts"):
                for m in re.finditer(r"@spec\s+specs/([a-z0-9-]+)/([a-z0-9-]+)\.spec", ts.read_text()):
                    ids.append(m.group(2) if m.group(1) == m.group(2) else f"{m.group(1)}/{m.group(2)}")
        g["label"] = g["title"].split("/")[-1]
        # Each argument the story declares, with the kind of control it gives it.
        g["args"] = {name: kind for name, kind in re.findall(r"^\s*([A-Za-z][A-Za-z0-9]*)\s*:\s*\{\s*control:\s*\"([a-z-]+)\"", src, re.M)}
        for spec_id in dict.fromkeys(ids):
            out.setdefault(spec_id, []).append(g)
    return out


stories = stories_by_spec()


def controls(spec, group):
    """Properties the Playground story takes that the spec lists with fixed choices."""
    api = spec.get("api") if isinstance(spec.get("api"), dict) else {}
    out = []
    for name, kind in sorted(group.get("args", {}).items()):
        prop = api.get(name)
        if not isinstance(prop, dict):
            continue
        values = prop.get("values") if isinstance(prop.get("values"), list) else []
        if kind == "boolean" and (prop.get("type") == "boolean" or sorted(map(str, values)) == ["false", "true"]):
            out.append({"name": name, "type": "boolean", "default": str(prop.get("default")).lower() == "true"})
        elif kind in ("select", "radio", "inline-radio") and prop.get("type") == "enum" and values and all(isinstance(v, str) for v in values):
            out.append({"name": name, "type": "enum", "values": values, "default": prop.get("default")})
    return out


# ---------- change logs ----------

def spec_log(item):
    path = SPECS / item["path"][len("specs/"):]
    out = []
    log = git("log", "--date=short", "--format=%h\t%ad\t%s", "--", str(path), str(path.with_suffix("").with_suffix(".spec.md")))
    for line in log.splitlines():
        sha, date, subject = line.split("\t", 2)
        out.append({"date": date, "text": subject, "commit": sha})
    return out


def changelog_bullets(lib):
    """Every top-level bullet in a library's CHANGELOG.md: (version, date, kind, lead text, [sub-bullets], whole text)."""
    path = ROOT / "packages" / lib / "CHANGELOG.md"
    if not path.exists():
        return []
    dates = version_dates(path)
    out, version, kind, bullet = [], None, "", None

    def close():
        nonlocal bullet
        if bullet and version:
            text = "\n".join(bullet).rstrip()
            lines = text.split("\n")
            subs, lead, cur = [], [], None
            for ln in lines:
                if re.match(r"^\s{2,}- ", ln):
                    cur = [ln.strip()[2:]]
                    subs.append(cur)
                elif cur is not None and ln.strip():
                    cur.append(ln.strip())
                elif cur is None:
                    lead.append(ln.strip())
                else:
                    cur = cur if not ln.strip() else cur
            lead_text = re.sub(r"^[0-9a-f]{7,}: ", "", " ".join(l for l in lead if l))
            out.append({"version": version, "date": dates.get(version, ""), "kind": kind,
                        "lead": lead_text, "subs": [" ".join(s) for s in subs]})
        bullet = None

    for line in path.read_text().splitlines():
        m = re.match(r"^## (\d+\.\d+\.\d+\S*)", line)
        if m:
            close(); version, kind = m.group(1), ""
            continue
        m = re.match(r"^### (.+)", line)
        if m:
            close(); kind = m.group(1).replace(" Changes", "").strip()
            continue
        if line.startswith("- "):
            close(); bullet = [line[2:]]
        elif bullet is not None:
            bullet.append(line)
    close()
    return [b for b in out if not b["lead"].lower().startswith("updated dependencies")]


ALL_NAMES = sorted({s["name"] for s in specs.values()}, key=len, reverse=True)


def names_it(text, item):
    """Does this text talk about the component? Its name as a term, or one of its elements."""
    slug = item["slug"]
    if re.search(rf"\b(?:zds|zeta)-{re.escape(slug)}\b", text):
        return True
    masked = text
    for other in ALL_NAMES:  # "Icon Button" is not "Button"
        if other != item["name"] and item["name"] in other:
            masked = masked.replace(other, " ")
    return re.search(rf"(?<![A-Z][a-z] )(?<![A-Za-z-])\b{re.escape(item['name'])}s?\b", masked) is not None


bullets = {lib: changelog_bullets(lib) for lib, _ in LIBS}
# Changesets not released yet (.changeset/*.md): which packages they bump, and what they say.
for cs in sorted((ROOT / ".changeset").glob("*.md")):
    m = re.match(r"---\n(.*?)\n---\n(.*)", cs.read_text(), re.S)
    if not m or cs.name.lower() == "readme.md":
        continue
    for pkg, kind in re.findall(r'"@zebra-design-system/([a-z-]+)":\s*(\w+)', m.group(1)):
        if pkg in bullets:
            bullets[pkg].append({"version": "Unreleased", "date": "", "kind": kind.capitalize(), "lead": " ".join(m.group(2).split()), "subs": []})


def code_log(item):
    merged = {}
    for lib, _ in LIBS:
        for b in bullets[lib]:
            hits = [s for s in b["subs"] if names_it(s, item)]
            if names_it(b["lead"], item):
                text = b["lead"] + ("\n\n" + "\n".join(f"- {s}" for s in b["subs"]) if b["subs"] else "")
            elif hits:
                text = b["lead"] + "\n\n" + "\n".join(f"- {s}" for s in hits)
            else:
                continue
            entry = merged.setdefault((b["version"], text), {"version": b["version"], "date": b["date"], "kind": b["kind"], "text": text, "libs": []})
            entry["libs"].append(lib)
            entry["date"] = min(d for d in (entry["date"], b["date"]) if d) if (entry["date"] or b["date"]) else ""
    key = lambda e: (e["date"] or "9999", [int(n) for n in re.findall(r"\d+", e["version"])[:3]])
    if merged:
        return sorted(merged.values(), key=key, reverse=True)
    # No release note names it: the commits that changed its source, library by library.
    commits = {}
    for lib, _ in LIBS:
        folders = [f for f in (ROOT / "packages" / lib / "src").glob(f"**/{item['slug']}") if f.is_dir()]
        if not folders:
            continue
        for line in git("log", "--date=short", "--format=%h\t%ad\t%s", "--", *map(str, folders)).splitlines():
            sha, date, subject = line.split("\t", 2)
            commits.setdefault(sha, {"version": "", "date": date, "kind": "Commit", "text": subject, "libs": [], "commit": sha})["libs"].append(lib)
    return sorted(commits.values(), key=lambda e: e["date"], reverse=True)


figma_log_path = CONTENT / "figma-log.json"
figma_log = load(figma_log_path) if figma_log_path.exists() else {"boards": [], "pulled": ""}
by_name = {norm(s["name"]): sid for sid, s in specs.items()}


def specs_for_board(board):
    """Which component pages a Figma board's change log belongs on."""
    name = re.sub(r"^subcomponents\s*/\s*", "", board["board"], flags=re.I)
    name = re.sub(r"\s+templates?$", "", name, flags=re.I)
    page_rows = [r for r in figma["rows"] if r["page"] == board["page"] and r.get("spec")]
    exact = [r["spec"] for r in page_rows if norm(r["component"]) == norm(name)]
    if exact:
        return list(dict.fromkeys(exact))
    if norm(name) in by_name:
        return [by_name[norm(name)]]
    if norm(board["page"]) == norm(name):  # the page's own board: every spec read from that page
        return list(dict.fromkeys(r["spec"] for r in page_rows))
    return []


figma_by_spec = {}
for board in figma_log["boards"]:
    for spec_id in specs_for_board(board):
        for e in board["entries"]:
            figma_by_spec.setdefault(spec_id, []).append({**e, "board": board["board"]})


# ---------- put it together ----------

components = []
for spec_id, item in specs.items():
    spec = item["spec"]
    doc = DOCS / f"{item['slug']}.md"
    if doc.exists() and "/" not in spec_id:
        impl, sections = sections_from_markdown(doc.read_text())
        words_from = str(doc.relative_to(ROOT))
        if not sections:
            sections, words_from = sections_from_spec(spec), item["path"]
    else:
        impl, sections = "", sections_from_spec(spec)
        words_from = item["path"]
    rows = rows_by_spec.get(spec_id, [])
    libs = {}
    for lib, _ in LIBS:
        key = {"web-components": "wc", "react-baseui": "react", "zeta-web": "zeta"}[lib]
        from_row = next((r[key] for r in rows if r.get(key)), None)
        libs[lib] = from_row or ("From spec" if lib in named_in.get(spec_id, ()) else "Not built")
    groups = sorted(stories.get(spec_id, []), key=lambda g: (norm(g["label"]) != norm(item["name"]), g["title"]))
    demo = [{"label": g["label"], "stories": g["stories"],
             "controls": controls(spec, g) if any(s["name"] == "Playground" for s in g["stories"]) else []} for g in groups]
    fig = sorted(figma_by_spec.get(spec_id, []), key=lambda e: e["date"], reverse=True)
    components.append({
        "slug": item["slug"], "spec": spec_id, "name": item["name"], "description": item["summary"],
        "specPath": item["path"], "wordsFrom": words_from, "implementations": impl,
        "figmaUrl": item["source"].get("url", ""), "extractedAt": item["source"].get("extractedAt", ""),
        "inFigma": bool(rows), "figmaComponents": [r["component"] for r in rows],
        "libs": libs, "sections": sections, "demos": demo,
        "log": {"code": code_log(item), "spec": spec_log(item), "figma": fig},
    })

components.sort(key=lambda c: c["name"].lower())
unspecced = [r for r in figma["rows"] if not r.get("spec")]
data = {"pulled": TODAY, "repo": repo_url(), "fileKey": figma.get("fileKey", ""), "figmaReadAt": (figma.get("readAt") or "")[:10],
        "figmaLogPulled": figma_log.get("pulled", ""), "libs": [{"key": k, "title": t} for k, t in LIBS],
        "components": components, "figmaOnly": unspecced}
write_js("components", "ZDS_COMPONENTS", data)
with_demo = sum(1 for c in components if c["demos"])
print(f"{len(components)} components ({with_demo} with live demos, "
      f"{sum(1 for c in components if c['log']['figma'])} with a Figma change log) -> content/components.js")
