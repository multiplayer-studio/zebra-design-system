#!/usr/bin/env node
// spec-brief.mjs — what a component's spec says about using it, as a build brief for Figma.
// A spec is the component read out of Figma; a rebuild reads it back the other way: a prop is a Figma
// property to set, a slot is a place to append into, an internal variation is a nested instance to swap,
// and Usage, Layout and Issues say what not to do with it. Run from the repo root.
//
//   node spec-brief.mjs "Button,Global Header,Card base"      the sections a build needs, per component
//   node spec-brief.mjs --list                                every spec and the components it covers
//   node spec-brief.mjs "Button" --full                       adds Anatomy, Variants and Subcomponents
//
// A name with no spec prints "no spec": build that component from `catalog.mjs --api` alone and say so
// in the report.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const DIR = join(process.cwd(), "specs");
if (!existsSync(DIR)) { console.error("specs/ not found — run from the repo root"); process.exit(1); }

// Every spec file, with the component names it answers to: its own name, its slug, and any component set
// named in a family spec (Card covers "Card base" and "Collapsible Card").
const specs = [];
for (const d of readdirSync(DIR, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  for (const f of readdirSync(join(DIR, d.name))) {
    if (!f.endsWith(".spec.json")) continue;
    const md = join(DIR, d.name, f.replace(/\.json$/, ".md"));
    let json = {};
    try { json = JSON.parse(readFileSync(join(DIR, d.name, f), "utf8")); } catch { /* an unreadable spec still lists by slug */ }
    const names = new Set([f.replace(/\.spec\.json$/, "").replace(/-/g, " ")]);
    const c = json.component || {};
    if (c.name) names.add(c.name);
    for (const group of [json.family, json.subcomponents, json.compositions]) {
      const rows = Array.isArray(group) ? group : group && typeof group === "object" ? Object.values(group) : [];
      for (const r of rows) if (r && typeof r === "object" && typeof r.name === "string" && !r.name.startsWith("_")) names.add(r.name);
    }
    specs.push({ slug: `${d.name}/${f.replace(/\.spec\.json$/, "")}`, md: existsSync(md) ? md : null, names: [...names] });
  }
}
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

if (args.includes("--list")) {
  for (const s of specs.sort((a, b) => a.slug.localeCompare(b.slug))) console.log(`${s.slug}  →  ${s.names.join(" · ")}`);
  process.exit(0);
}

const BRIEF = ["API", "Internal variations & content inputs", "Content & slots", "Usage", "Layout & theming intents", "Dependencies", "Issues"];
const FULL = ["Anatomy", "Variants", "Subcomponents", "States, behavior & motion"];
const want = args.includes("--full") ? [...BRIEF.slice(0, 2), ...FULL, ...BRIEF.slice(2)] : BRIEF;

function sections(text) {
  const out = {};
  let cur = "_top";
  for (const line of text.split("\n")) {
    const m = line.match(/^## (.+?)\s*$/);
    if (m) { cur = m[1]; out[cur] = out[cur] || []; continue; }
    (out[cur] = out[cur] || []).push(line);
  }
  return out;
}

const names = (args.find((a) => !a.startsWith("--")) || "").split(",").map((s) => s.trim()).filter(Boolean);
if (!names.length) { console.error('usage: spec-brief.mjs "<Component, Component>" [--full] | --list'); process.exit(1); }

for (const name of names) {
  const q = norm(name);
  const hit = specs.find((s) => s.names.some((n) => norm(n) === q)) || specs.find((s) => s.names.some((n) => norm(n).includes(q) || q.includes(norm(n))));
  console.log(`\n${"═".repeat(100)}\n${name}`);
  if (!hit || !hit.md) { console.log("no spec — build from `catalog.mjs --api` alone, and list it in the report"); continue; }
  console.log(`spec: specs/${hit.slug}.spec.md${norm(hit.names[0]) === q || hit.names.some((n) => norm(n) === q) ? "" : `  (closest match: ${hit.names.join(" · ")})`}`);
  const sec = sections(readFileSync(hit.md, "utf8"));
  const top = (sec._top || []).filter((l) => l.trim() && !l.startsWith("# ") && !/^Source:/.test(l) && !/^Values are token names/.test(l.replace(/^[*_>\s]+/, ""))).slice(0, 3).join("\n");
  if (top) console.log(top);
  let shown = 0;
  for (const h of want) {
    const key = Object.keys(sec).find((k) => norm(k) === norm(h)) || Object.keys(sec).find((k) => norm(k).startsWith(norm(h).split(" ")[0]) && norm(h).split(" ")[0].length > 4);
    if (!key) continue;
    const body = sec[key].join("\n").trim();
    if (!body) continue;
    console.log(`\n## ${key}\n${body}`);
    shown++;
  }
  // A family spec (Card, Table) keeps its API under its own headings: point at them rather than print nothing.
  if (shown < 3) console.log(`\nThis spec is laid out differently. Read it directly; its sections: ${Object.keys(sec).filter((k) => k !== "_top").join(" · ")}`);
}
