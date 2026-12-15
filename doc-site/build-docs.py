#!/usr/bin/env python3
"""Getting started, Guides, Patterns and Tools -> content/docs.js.

Getting started is three roles (designer, builder, system manager). Their pages
are start/*.md in this folder.

The words come from the repo's own Markdown, unchanged: README.md, DESIGN.md,
CONTRIBUTING.md, VERSIONING.md, DISTRIBUTION.md, each package's README, the UX
patterns in patterns/, and the description at the top of each skill. To change
a page, edit that file and run this again. PAGES below says which file is which
page.

Run:  python3 build-docs.py
"""
import re
from sitelib import ROOT, TODAY, last_changed, repo_url, write_js

REPO = repo_url()

# (tab, group heading, [(slug, file, name in the navigation)])
PAGES = [
    # Getting started is three roles. Each role's first page is its guide (start/*.md, written for this site).
    ("start", "Designer", [
        ("start-designer", "doc-site/start/designer.md", "Start as a designer"),
    ]),
    ("start", "Builder", [
        ("start-builder", "doc-site/start/builder.md", "Start as a builder"),
        ("web-components", "packages/web-components/README.md", "Web components"),
        ("react-baseui", "packages/react-baseui/README.md", "React"),
        ("zeta-web", "packages/zeta-web/README.md", "Zeta Web"),
        ("tokens", "packages/tokens/README.md", "Tokens"),
        ("icons", "packages/icons/README.md", "Icons"),
        ("patterns-package", "packages/patterns/README.md", "Patterns package"),
    ]),
    ("start", "System manager", [
        ("start-manager", "doc-site/start/manager.md", "Start as a system manager"),
        ("repository", "README.md", "The repository"),
    ]),
    ("guides", "Building with Zebra", [
        ("design", "DESIGN.md", "Design rules"),
        ("distribution", "DISTRIBUTION.md", "Distribution"),
    ]),
    ("guides", "Contributing", [
        ("contributing", "CONTRIBUTING.md", "Contributing"),
        ("versioning", "VERSIONING.md", "Versioning"),
    ]),
    ("patterns", "Patterns", [(p.stem, f"patterns/{p.name}", None) for p in sorted((ROOT / "patterns").glob("[0-9][0-9]-*.md"))]),
    ("patterns", "Reference", [
        ("terms", "patterns/terms.md", None),
        ("devices", "patterns/devices.md", None),
        ("zebra-binding", "patterns/zebra.md", None),
    ]),
    ("patterns", "Compositions", [("compositions", "patterns/compositions/README.md", None)] + [
        (p.stem, f"patterns/compositions/{p.name}", None)
        for p in sorted((ROOT / "patterns" / "compositions").glob("*.md")) if p.name != "README.md"]),
]
# Each tab's overview page. Guides and Tools have no file of their own, so theirs is put together below.
OVERVIEW_FILES = {"patterns": "patterns/README.md"}
# The three ways in. The line under each name is site navigation text; the page is start/<key>.md.
ROLES = [
    ("designer", "start-designer", "Designer", "Build prototypes, review work, or try an idea out in real components."),
    ("builder", "start-builder", "Builder / developer", "Get finished designs into code, build from a handoff spec, or refine and audit existing work."),
    ("manager", "start-manager", "System manager", "Update foundations (tokens, icons, type), build an experimental component, or ship a new component or theme."),
]

slug_of = {file: slug for _, _, pages in PAGES for slug, file, _ in pages if (ROOT / file).exists()}


def h1(md, fallback):
    m = re.search(r"^# +(.+)$", md, re.M)
    return m.group(1).strip() if m else fallback


def first_paragraph(md):
    """The first plain paragraph under the title, as one line."""
    body = re.sub(r"^# .+$", "", md, count=1, flags=re.M)
    for para in re.split(r"\n\s*\n", body):
        p = para.strip()
        if p and not re.match(r"^(#|\||```|>|-|\*|<|\d+\.)", p):
            return " ".join(p.split())
    return ""


def first_sentence(text):
    m = re.match(r"(.+?[.!?])(\s|$)", text)
    return (m.group(1) if m else text).strip()


def relink(md, file):
    """Links between repo files become links between site pages; other repo paths open on GitHub."""
    base = (ROOT / file).parent

    def fix(m):
        label, target = m.group(1), m.group(2)
        if re.match(r"^(https?:|mailto:|#)", target):
            return m.group(0)
        path, _, anchor = target.partition("#")
        try:
            rel = (base / path).resolve().relative_to(ROOT)
        except ValueError:
            return m.group(0)
        rel_s = str(rel)
        if rel_s in OVERVIEW_FILES.values():
            tab = next(k for k, v in OVERVIEW_FILES.items() if v == rel_s)
            return f"[{label}](section.html?s={tab}{'#' + anchor if anchor else ''})"
        readme = rel_s + "/README.md"
        hit = slug_of.get(rel_s) or slug_of.get(readme)
        if hit:
            return f"[{label}](guide.html?p={hit}{'#' + anchor if anchor else ''})"
        if readme in OVERVIEW_FILES.values():
            return f"[{label}](section.html?s={next(k for k, v in OVERVIEW_FILES.items() if v == readme)})"
        if (ROOT / rel).exists() and REPO:
            kind = "tree" if (ROOT / rel).is_dir() else "blob"
            return f"[{label}]({REPO}/{kind}/main/{rel_s}{'#' + anchor if anchor else ''})"
        return m.group(0)

    # Leave fenced code alone.
    parts = re.split(r"(```.*?```)", md, flags=re.S)
    return "".join(p if p.startswith("```") else re.sub(r"(?<!!)\[([^\]]+)\]\(([^)\s]+)\)", fix, p) for p in parts)


def page(file, title=None):
    md = (ROOT / file).read_text()
    return {"docId": file, "title": title or h1(md, file), "markdown": relink(md, file), "updated": last_changed(ROOT / file)}


pages, groups = {}, []
for tab, heading, entries in PAGES:
    group = {"title": heading, "section": tab, "pages": []}
    for slug, file, nav in entries:
        if not (ROOT / file).exists():
            continue
        p = page(file)
        # The navigation name: a short one where the file's title is a path or a package name.
        p["title"] = nav or p["title"]
        pages[slug] = p
        raw = (ROOT / file).read_text()
        group["pages"].append({"docId": file, "linkText": p["title"], "blurb": first_sentence(first_paragraph(raw)),
                               "title": p["title"], "slug": slug})
    if group["pages"]:
        groups.append(group)


def link_list(tab):
    """An overview made of this tab's groups: a heading, then one link line per page."""
    out = []
    for g in groups:
        if g["section"] != tab:
            continue
        out.append(f"## {g['title']}\n")
        out += [f"- [{p['title']}](guide.html?p={p['slug']}){': ' + p['blurb'] if p['blurb'] else ''}" for p in g["pages"]]
        out.append("")
    return "\n".join(out)


def frontmatter(path):
    m = re.match(r"---\n(.*?)\n---", path.read_text(), re.S)
    block = m.group(1) if m else ""
    name = re.search(r"^name:\s*(.+)$", block, re.M)
    desc = re.search(r"^description:\s*(.+(?:\n[ \t]+.+)*)", block, re.M)
    text = " ".join(desc.group(1).split()).strip("\"'") if desc else ""
    return (name.group(1).strip() if name else path.parent.name), text


def skills_overview():
    """Tools: every skill and command, with the first sentence of its own description."""
    plugin = ROOT / "distribution" / "plugin" / "zebra-design-system"
    sets = [("Designer skills", sorted(plugin.glob("skills/designer-*/SKILL.md"))),
            ("Builder skills", sorted(plugin.glob("skills/builder-*/SKILL.md"))),
            ("Shared skills", sorted(plugin.glob("skills/shared-*/SKILL.md"))),
            ("Commands", sorted(plugin.glob("commands/*.md"))),
            ("Skills for maintaining the system", sorted((ROOT / ".claude" / "skills").glob("*/SKILL.md")))]
    out = ["# Tools\n"]
    for heading, files in sets:
        rows = []
        for f in files:
            name, desc = frontmatter(f)
            if heading == "Commands":
                name = "/" + f.stem
            if desc:
                rows.append(f"- **{name}:** {first_sentence(desc)}")
        if rows:
            out += [f"## {heading}\n", *rows, ""]
    return "\n".join(out)


overviews = {tab: page(file) for tab, file in OVERVIEW_FILES.items()}
roles = [{"key": k, "slug": slug, "title": title, "blurb": blurb} for k, slug, title, blurb in ROLES if slug in pages]
overviews["start"] = {"docId": "", "title": "Getting started", "updated": "", "markdown":
                      "# Getting started\n\nPick the way in that fits what you are doing.\n"}
overviews["guides"] = {"docId": "", "title": "Guides", "markdown": "# Guides\n\n" + link_list("guides"), "updated": ""}
overviews["tools"] = {"docId": "distribution/plugin/zebra-design-system/skills", "title": "Tools", "markdown": skills_overview(), "updated": ""}
# The patterns overview keeps its own text, then lists every pattern page as cards.
overviews["patterns"]["markdown"] += "\n\n" + link_list("patterns")

write_js("docs", "DOCS", {"pulled": TODAY, "repo": REPO, "home": page("README.md"), "roles": roles, "overviews": overviews,
                          "groups": groups, "pages": pages})
print(f"{len(pages)} pages in {len(groups)} groups -> content/docs.js")
