#!/usr/bin/env python3
"""Typography, spacing, radius, border width, elevation, motion and sizes -> content/foundations.js.

Reads tokens/base/size and tokens/base/typography (one file per size mode) and
tokens/base/text-styles.json.

Run:  python3 build-foundations.py
"""
from sitelib import Tokens, css_var, leaves, number, ref_name, write_js

T = Tokens()
MODES = [name for name, _ in T.SIZE_MODES]
# Which page each group of the size collection is shown on.
PAGE_OF = {"space": "spacing", "radius": "radius", "stroke": "border", "shadow": "elevation",
           "animations": "motion", "control": "sizes", "container": "sizes", "shape": "sizes"}


def per_mode(collection, path):
    values = {}
    for mode in MODES:
        token = collection[mode]
        for key in path:
            token = token.get(key, {}) if isinstance(token, dict) else {}
        raw = token.get("$value") if isinstance(token, dict) else None
        values[mode] = {"v": number(T.resolve(raw, size=mode)), "ref": ref_name(raw)}
    return values


tokens = []
for path, token in leaves(T.size["Desktop"]):
    tokens.append({
        "name": "/".join(path), "page": PAGE_OF.get(path[0], "sizes"), "css": css_var(token, path),
        "type": token.get("$type", ""), "description": token.get("$description", ""),
        "values": per_mode(T.size, path),
    })
for path, token in leaves(T.typography["Desktop"]):
    tokens.append({
        "name": "/".join(path), "page": "typography", "css": css_var(token, path),
        "type": token.get("$type", ""), "description": token.get("$description", ""),
        "values": per_mode(T.typography, path),
    })

# Text styles: the named styles designers pick in Figma, each bound to typography tokens.
text_styles = {}
for path, token in leaves(T.text_styles):
    figma = token.get("$extensions", {}).get("com.figma", {})
    text_styles["/".join(path)] = {"name": " ".join(p.capitalize() for p in path),
                                   "description": token.get("$description", ""),
                                   "fontStyle": figma.get("fontStyle", "")}

# Font weights are named in the tokens (Regular, Medium); the page needs the number to draw them.
WEIGHT_NUMBERS = {"Thin": 100, "Light": 300, "Regular": 400, "Medium": 500, "SemiBold": 600, "Bold": 700}

data = {"pulled": T.manifest.get("extractedAt", ""), "modes": MODES, "tokens": tokens,
        "textStyles": text_styles, "weights": WEIGHT_NUMBERS}
write_js("foundations", "FOUNDATIONS", data)
print(f"{len(tokens)} tokens and {len(text_styles)} text styles -> content/foundations.js")
