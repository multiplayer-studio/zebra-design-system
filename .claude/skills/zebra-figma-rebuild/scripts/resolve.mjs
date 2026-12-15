#!/usr/bin/env node
// resolve.mjs — a measured value from the source → the Zebra token or text style that holds it.
// Reads the repo's tokens/ export (the same source of truth the specs resolve against), so a match is
// by value, in the mode the screen is in, and limited to tokens whose Figma scope allows that use.
// Run from the repo root.
//
//   node resolve.mjs --fill "#ffffff,#f4f5f7" --text "#1d1e23" --stroke "#d8d8d8"
//                    --gap "16,24,10" --radius "4,8" --weight "1" --control "40" --type "14/20/Medium,22/28/Bold"
//                    [--palette Light|Dark|"AAA Light"|"AAA Dark"] [--device Desktop|Mobile|Tablet|Gloved|Condensed]
//                    [--ext companion]
//
//   --fill     backgrounds of frames      scope FRAME_FILL
//   --text     text and icon colour       scope TEXT_FILL
//   --stroke   borders and drawn lines    scope STROKE_COLOR
//   --gap      gaps and padding           space/*
//   --radius   corner radius              radius/*
//   --weight   stroke weight              stroke/*
//   --control  control and icon sizes     control/*
//   --type     size/line-height/weight    text styles
//
// "=" is an exact match. With no exact match it prints the two nearest, marked "~", with how far off they are:
// taking one of those is a visible difference and goes in the report. Several "=" rows mean the value alone
// doesn't decide it — the role does (references/tokens.md). Names come from tokens/; confirm they are published
// with catalog.mjs --keys before building.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const opt = (f, d) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : d; };
const list = (f) => (opt(f, "") || "").split(",").map((s) => s.trim()).filter(Boolean);
const ROOT = join(process.cwd(), "tokens");
if (!existsSync(join(ROOT, "manifest.json"))) { console.error("tokens/manifest.json not found — run from the repo root"); process.exit(1); }

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");
const palette = opt("--palette", "Light"), device = opt("--device", "Desktop"), ext = opt("--ext", null);
const load = (rel) => { const p = join(ROOT, rel); if (!existsSync(p)) { console.error("no such token file: tokens/" + rel); process.exit(1); } return JSON.parse(readFileSync(p, "utf8")); };

// Every token of the chosen modes, keyed the way aliases spell it: "<collection>.<dotted path>".
const all = new Map();
function index(collection, tree) {
  const walk = (o, path) => {
    for (const [k, v] of Object.entries(o)) {
      if (k.startsWith("$")) continue;
      if (v && typeof v === "object" && "$value" in v) all.set(collection + "." + [...path, k].join("."), { collection, name: [...path, k].join("/"), ...v });
      else if (v && typeof v === "object") walk(v, [...path, k]);
    }
  };
  walk(tree, []);
}
index("primitives", load("base/primitives/value.json"));
index("palette", load(`base/palette/${slug(palette)}.json`));
if (ext) index("palette", load(`extensions/${ext}/palette/${slug(palette)}.json`)); // an extension holds only its overrides
index("semantics", load("base/semantics/base.json"));
index("size", load(`base/size/${slug(device)}.json`));
index("typography", load(`base/typography/${slug(device)}.json`));
const styles = load("base/text-styles.json");

function value(v, seen = 0) {
  if (typeof v !== "string") return v;
  const m = v.match(/^\{(.+)\}$/);
  if (!m || seen > 12) return v;
  const t = all.get(m[1]);
  return t ? value(t.$value, seen + 1) : v;
}
const scopes = (t) => ((t.$extensions || {})["com.figma"] || {}).scopes || [];
const of = (collection) => [...all.values()].filter((t) => t.collection === collection);

// ── colour ──────────────────────────────────────────────────────────────────────────────────────────────
function rgba(hex) {
  let h = String(hex).trim().replace(/^#/, "").toLowerCase();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}([0-9a-f]{2})?$/.test(h)) return null;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1);
}
function lab([r, g, b]) {
  const f = (c) => { c /= 255; return c > 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92; };
  const [R, G, B] = [f(r), f(g), f(b)];
  const g3 = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = g3((R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047), y = g3(R * 0.2126 + G * 0.7152 + B * 0.0722), z = g3((R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
// Colour distance (CIE76) plus the alpha gap, so a scrim never matches a solid.
function apart(a, b) { const [l1, l2] = [lab(a), lab(b)]; return Math.hypot(l1[0] - l2[0], l1[1] - l2[1], l1[2] - l2[2]) + Math.abs(a[3] - b[3]) * 100; }

const COLOR_SCOPE = { "--fill": ["FRAME_FILL", "ALL_FILLS", "ALL_SCOPES"], "--text": ["TEXT_FILL", "ALL_FILLS", "ALL_SCOPES"], "--stroke": ["STROKE_COLOR", "ALL_SCOPES"] };
const semantic = of("semantics").filter((t) => t.$type === "color").map((t) => ({ t, c: rgba(value(t.$value)) })).filter((x) => x.c);
const hexOf = (c) => "#" + c.slice(0, 3).map((n) => n.toString(16).padStart(2, "0")).join("") + (c[3] < 1 ? Math.round(c[3] * 255).toString(16).padStart(2, "0") : "");

function colours(flag, label) {
  for (const q of list(flag)) {
    const c = rgba(q);
    console.log(`\n${label} ${q}  (palette ${palette}${ext ? ", " + ext : ""})`);
    if (!c) { console.log("  not a hex colour"); continue; }
    const pool = semantic.filter((x) => { const s = scopes(x.t); return s.length && s.some((k) => COLOR_SCOPE[flag].includes(k)); });
    const ranked = pool.map((x) => ({ ...x, d: apart(c, x.c) })).sort((a, b) => a.d - b.d);
    const exact = ranked.filter((x) => x.d < 0.5);
    for (const x of exact) console.log(`  = ${x.t.name}${x.t.$description ? "  — " + x.t.$description : ""}`);
    if (!exact.length) {
      for (const x of ranked.slice(0, 2)) console.log(`  ~ ${x.t.name}  ${hexOf(x.c)}  off by ${x.d.toFixed(1)}${x.t.$description ? "  — " + x.t.$description : ""}`);
      console.log("  no token holds this colour: take the nearest one with the right role and report the change");
    }
    // The same colour on a token scoped for another use is the usual wrong pick; name it so it isn't taken.
    const elsewhere = semantic.filter((x) => apart(c, x.c) < 0.5 && !pool.includes(x)).map((x) => x.t.name);
    if (elsewhere.length) console.log(`  not for this use (other scope): ${elsewhere.slice(0, 6).join(", ")}${elsewhere.length > 6 ? " …" : ""}`);
  }
}

// ── numbers ─────────────────────────────────────────────────────────────────────────────────────────────
const px = (v) => { const n = parseFloat(value(v)); return Number.isFinite(n) ? n : null; };
function numbers(flag, label, family) {
  const pool = of("size").filter((t) => t.name.startsWith(family + "/") && !t.name.includes("/neg/")).map((t) => ({ t, n: px(t.$value) })).filter((x) => x.n !== null);
  for (const q of list(flag)) {
    const n = parseFloat(q);
    console.log(`\n${label} ${q}  (size ${device})`);
    const exact = pool.filter((x) => x.n === n);
    for (const x of exact) console.log(`  = ${x.t.name}`); // size descriptions quote px that drift from the value: not shown
    if (!exact.length) {
      for (const x of pool.map((x) => ({ ...x, d: Math.abs(x.n - n) })).sort((a, b) => a.d - b.d).slice(0, 2)) console.log(`  ~ ${x.t.name}  ${x.n}  off by ${x.d}`);
      console.log(`  no ${family}/* token is ${n}: take the step that keeps the source's alignment and report the change`);
    }
  }
}

// ── type ────────────────────────────────────────────────────────────────────────────────────────────────
const WEIGHT = { thin: 100, extralight: 200, light: 300, regular: 400, normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 };
const weightNum = (w) => { const k = String(w).toLowerCase().replace(/[\s-]|italic/g, ""); return WEIGHT[k] || parseInt(w, 10) || 400; };
const ramp = [];
for (const [role, steps] of Object.entries(styles)) for (const [step, s] of Object.entries(steps)) {
  if (!s || !s.$value) continue;
  const v = s.$value;
  ramp.push({ name: role + "/" + step, size: px(v.fontSize), line: px(v.lineHeight), weight: weightNum(value(v.fontWeight)), weightName: String(value(v.fontWeight)), family: String(value(v.fontFamily)) });
}
function types() {
  for (const q of list("--type")) {
    const [size, line, ...w] = q.split("/");
    const want = { size: parseFloat(size), line: line === "auto" ? null : parseFloat(line), weight: weightNum(w.join("/") || "regular") };
    console.log(`\ntype ${q}  (typography ${device})`);
    const exact = ramp.filter((r) => r.size === want.size && r.weight === want.weight && (want.line === null || r.line === want.line));
    for (const r of exact) console.log(`  = ${r.name}  ${r.size}/${r.line} ${r.weightName}`);
    if (!exact.length) {
      const d = (r) => Math.abs(r.size - want.size) * 4 + Math.abs(r.weight - want.weight) / 100 + (want.line === null ? 0 : Math.abs(r.line - want.line) / 2);
      for (const r of [...ramp].sort((a, b) => d(a) - d(b)).slice(0, 3)) {
        const off = [r.size !== want.size && `size ${r.size - want.size > 0 ? "+" : ""}${r.size - want.size}`, want.line !== null && r.line !== want.line && `line ${r.line - want.line > 0 ? "+" : ""}${r.line - want.line}`, r.weight !== want.weight && `weight ${r.weightName}`].filter(Boolean).join(", ");
        console.log(`  ~ ${r.name}  ${r.size}/${r.line} ${r.weightName}  (${off})`);
      }
      console.log("  no text style is this size and weight: take the nearest in the text's role and report the change");
    }
  }
}

colours("--fill", "fill");
colours("--text", "text");
colours("--stroke", "stroke");
numbers("--gap", "gap", "space");
numbers("--radius", "radius", "radius");
numbers("--weight", "stroke weight", "stroke");
numbers("--control", "control", "control");
types();
if (!args.some((a) => /^--(fill|text|stroke|gap|radius|weight|control|type)$/.test(a))) console.log("nothing to resolve: pass --fill, --text, --stroke, --gap, --radius, --weight, --control or --type");
