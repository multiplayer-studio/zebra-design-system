"""Shared helpers for the build-*.py scripts.

Every script reads the Zebra Design System repo this folder sits in (tokens/,
specs/, docs/, patterns/, packages/) and writes a generated file into content/.
Nothing here needs a network connection.
"""
import datetime, json, pathlib, re, subprocess

SITE = pathlib.Path(__file__).resolve().parent
ROOT = SITE.parent
CONTENT = SITE / "content"
TOKENS = ROOT / "tokens"
TODAY = datetime.date.today().isoformat()


def write_js(name, global_name, data):
    """content/<name>.js, holding one global the pages read."""
    CONTENT.mkdir(exist_ok=True)
    path = CONTENT / f"{name}.js"
    path.write_text(f"window.{global_name} = " + json.dumps(data, ensure_ascii=False) + ";\n")
    return path


def load(path):
    return json.loads(pathlib.Path(path).read_text())


def git(*args):
    try:
        return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    except (subprocess.CalledProcessError, FileNotFoundError):
        return ""


def repo_url():
    """https://github.com/<org>/<repo>, from the origin remote."""
    url = git("remote", "get-url", "origin").strip()
    url = re.sub(r"^git@([^:]+):", r"https://\1/", url)
    return re.sub(r"\.git$", "", url)


def last_changed(path):
    """ISO date of the last commit that touched a path, or ''."""
    return git("log", "-1", "--date=short", "--format=%ad", "--", str(path)).strip()


def version_dates(changelog):
    """version -> the date its heading first appeared in the changelog."""
    dates, date = {}, ""
    for line in git("log", "--date=short", "--format=@@%ad", "-p", "--unified=0", "--", str(changelog)).splitlines():
        if line.startswith("@@") and re.fullmatch(r"@@\d{4}-\d{2}-\d{2}", line):
            date = line[2:]
        else:
            m = re.match(r"\+## (\d+\.\d+\.\d+\S*)", line)
            if m:
                dates[m.group(1)] = date  # the log runs newest first, so the oldest wins
    return dates


# ---------- tokens (DTCG JSON exported from Figma) ----------

def leaves(node, path=()):
    """Every token in a DTCG tree, as (path tuple, token dict)."""
    for key, value in node.items():
        if key.startswith("$") or not isinstance(value, dict):
            continue
        if "$value" in value:
            yield path + (key,), value
        else:
            yield from leaves(value, path + (key,))


def lookup(tree, segments):
    """Find a token by a dotted reference whose keys may themselves hold dots or spaces."""
    if not segments:
        return tree if isinstance(tree, dict) and "$value" in tree else None
    for i in range(1, len(segments) + 1):
        key = ".".join(segments[:i])
        if isinstance(tree, dict) and key in tree and isinstance(tree[key], dict):
            hit = lookup(tree[key], segments[i:])
            if hit is not None:
                return hit
    return None


class Tokens:
    """The token collections, with alias resolution for one brand, colour mode and size mode."""

    COLOUR_MODES = [("Light", "light"), ("Dark", "dark"), ("AAA Light", "aaa-light"), ("AAA Dark", "aaa-dark")]
    SIZE_MODES = [("Desktop", "desktop"), ("Tablet", "tablet"), ("Mobile", "mobile"), ("Condensed", "condensed"), ("Gloved", "gloved")]

    def __init__(self):
        self.manifest = load(TOKENS / "manifest.json")
        base = TOKENS / "base"
        self.primitives = load(base / "primitives" / "value.json")
        self.semantics = load(base / "semantics" / "base.json")
        self.palette = {name: load(base / "palette" / f"{slug}.json") for name, slug in self.COLOUR_MODES}
        self.size = {name: load(base / "size" / f"{slug}.json") for name, slug in self.SIZE_MODES}
        self.typography = {name: load(base / "typography" / f"{slug}.json") for name, slug in self.SIZE_MODES}
        self.text_styles = load(base / "text-styles.json")
        # Extensions hold only what they override, per colour mode.
        self.extensions = {}
        for ext in self.manifest.get("extensions", []):
            folder = TOKENS / "extensions" / ext["slug"] / "palette"
            self.extensions[ext["name"]] = {
                name: (load(folder / f"{slug}.json") if (folder / f"{slug}.json").exists() else {})
                for name, slug in self.COLOUR_MODES}

    def find(self, ref, brand=None, mode="Light", size="Desktop"):
        """The token a '{collection.path}' reference points at."""
        collection, *rest = ref.strip("{}").split(".")
        if collection == "primitives":
            return lookup(self.primitives, rest)
        if collection == "semantics":
            return lookup(self.semantics, rest)
        if collection == "palette":
            if brand and brand in self.extensions:
                hit = lookup(self.extensions[brand][mode], rest)
                if hit is not None:
                    return hit
            return lookup(self.palette[mode], rest)
        if collection == "size":
            return lookup(self.size[size], rest)
        if collection == "typography":
            return lookup(self.typography[size], rest)
        return None

    def resolve(self, value, **where):
        """Follow aliases to the final value."""
        seen = 0
        while isinstance(value, str) and value.startswith("{") and value.endswith("}") and seen < 12:
            token = self.find(value, **where)
            if token is None:
                return value
            value = token["$value"]
            seen += 1
        return value


def ref_name(value):
    """'{palette.line.default}' -> 'palette/line/default'; a raw value has no reference."""
    if isinstance(value, str) and value.startswith("{") and value.endswith("}"):
        return value.strip("{}").replace(".", "/")
    return None


def css_var(token, path):
    """The CSS custom property a token is published as."""
    syntax = token.get("$extensions", {}).get("com.figma", {}).get("codeSyntax", {}).get("WEB")
    if syntax:
        m = re.search(r"--[\w-]+", syntax)
        if m:
            return m.group(0)
    return "--" + "-".join(re.sub(r"[^a-z0-9]+", "-", p.lower()).strip("-") for p in path)


def number(value):
    """'16px' -> 16, '-0.43px' -> -0.43; anything else is returned as is."""
    if isinstance(value, str):
        m = re.fullmatch(r"(-?\d+(?:\.\d+)?)px", value.strip())
        if m:
            n = float(m.group(1))
            return int(n) if n.is_integer() else n
    return value
