#!/usr/bin/env python3
"""Colour tokens -> content/colors.js.

Reads tokens/ (the Figma export): the semantic colours components use, the
palette they point at in each colour mode, the Companion extension's overrides,
and the primitive ramps underneath.

Run:  python3 build-colors.py
"""
from sitelib import Tokens, css_var, leaves, ref_name, write_js

T = Tokens()
EXT = {name.capitalize(): name for name in T.extensions}  # shown name -> name in tokens/
BRANDS = ["Base"] + list(EXT)
MODES = [name for name, _ in T.COLOUR_MODES]


def cells(value):
    """The colour a token resolves to under every brand and mode."""
    out = {}
    for brand in BRANDS:
        for mode in MODES:
            where = dict(brand=EXT.get(brand), mode=mode)
            direct = value
            # A palette token the brand overrides shows the override's own reference.
            out[f"{brand}|{mode}"] = {"ref": ref_name(direct), "hex": T.resolve(direct, **where)}
    return out


def semantic():
    rows = []
    for path, token in leaves(T.semantics):
        if token.get("$type") != "color":
            continue
        rows.append({
            "name": "/".join(path), "group": path[0], "css": css_var(token, path),
            "description": token.get("$description", ""), "cells": cells(token["$value"]),
        })
    return rows


def palette():
    rows = []
    for path, token in leaves(T.palette["Light"]):
        if token.get("$type") != "color":
            continue
        ref = "{palette." + ".".join(path) + "}"
        row = {"name": "/".join(path), "group": path[0], "css": css_var(token, ("palette",) + path),
               "description": token.get("$description", ""), "cells": {}}
        for brand in BRANDS:
            for mode in MODES:
                where = dict(brand=EXT.get(brand), mode=mode)
                own = T.find(ref, **where)
                value = own["$value"] if own else None
                row["cells"][f"{brand}|{mode}"] = {"ref": ref_name(value), "hex": T.resolve(value, **where) if value else ""}
        rows.append(row)
    return rows


def primitives():
    rows = []
    for path, token in leaves(T.primitives.get("color", {})):
        rows.append({"name": "/".join(("color",) + path), "family": "/".join(path[:-1]), "step": path[-1],
                     "hex": token["$value"], "description": token.get("$description", "")})
    return rows


data = {
    "pulled": T.manifest.get("extractedAt", ""),
    "brands": BRANDS,
    "modes": MODES,
    "sets": [
        {"key": "semantic", "title": "Semantic", "tokens": semantic()},
        {"key": "palette", "title": "Palette", "tokens": palette()},
    ],
    "base": primitives(),
}
write_js("colors", "COLOR_TOKENS", data)
print(f"{len(data['sets'][0]['tokens'])} semantic, {len(data['sets'][1]['tokens'])} palette and "
      f"{len(data['base'])} primitive colours -> content/colors.js")
