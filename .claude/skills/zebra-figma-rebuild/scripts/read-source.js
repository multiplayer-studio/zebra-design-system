// read-source.js — read-only. Pass this whole file as `code` to use_figma after editing INPUT.
// Reads a source screen the way the spec extractor reads a component: every visible part, with nothing
// left to guess from a picture. The output is the screen's BLUEPRINT (references/blueprint.md).
//
// Per node (a key is left out when it holds the default, so a missing key is a fact, not an omission):
//   t type · n name · id · at "x,y w×h" measured from the screen's top-left
//   l   auto-layout: direction, gap, padding t,r,b,l, alignment (main/cross), wrap; "free" = children placed by hand
//   sz  how it sizes in its parent, horizontal×vertical: FILL / HUG / FIXED
//   abs it floats over its parent (absolute), with its constraints · min/max size limits · scroll · rot
//   fill, stroke  each paint as "<variable> #hex" or "RAW #hex" (@opacity); stroke adds weight, sides, alignment
//   r radius (one number, or tl,tr,br,bl) · fx effects (style name, or the raw shadow) · op layer opacity
//   text: s characters · style · f "size/line weight" · ls letter spacing · al alignment · auto resize mode
//         · lines max lines / truncation · case, deco · mix = runs when one text holds several styles
//   instance: c "Set {variant}" (lib|local) · p properties · ov what this instance overrides, by field
//   icon: a small all-vector part, collapsed to one line with its glyph colours (region fills included)
//   image: hash and scale mode (copy it with imageFrom) · modes: variable modes set on the node · hid hidden children
// A variable from outside Zebra's five collections is tagged [Collection]. Hidden layers are not read.
//
// `values` lists every distinct colour, number and type setting the screen uses, with counts: paste them into
// `node scripts/resolve.mjs` to get the token for each. `notRead` lists nodes the budget cut off: read those
// ids in another call. A blueprint with anything left in notRead is not finished.
const INPUT = {
  ids: ["__SCREEN_ID__"], // screens, dialogs, or regions of a screen
  maxDepth: 12,
  maxNodes: 500,          // per call, across all ids; what doesn't fit is listed in notRead
  summarise: [],          // component set names already known to be Zebra's: kept as one line, not walked
  originId: null,         // when ids are regions of one screen, that screen's id: positions are measured from it
};

const ZEBRA = /^(size|typography|primitives|semantics|palette)$/;
const R = Math.round;
const vcache = {};
async function vn(id) {
  if (!(id in vcache)) {
    const v = await figma.variables.getVariableByIdAsync(id);
    let c = null;
    if (v) { const col = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId); c = col && col.name; }
    vcache[id] = v ? v.name + (c && !ZEBRA.test(c) ? " [" + c + "]" : "") : "?" + id;
  }
  return vcache[id];
}
const hex = (c, a) => "#" + [c.r, c.g, c.b].map((x) => R(x * 255).toString(16).padStart(2, "0")).join("") + (a !== undefined && a < 0.995 ? R(a * 255).toString(16).padStart(2, "0") : "");

const values = { fill: {}, text: {}, stroke: {}, icon: {}, gap: {}, radius: {}, weight: {}, type: {}, effect: {} };
const count = (bag, k) => { if (k !== undefined && k !== null && k !== "") bag[k] = (bag[k] || 0) + 1; };

// Paints → ["<name> #hex", …]. `bag` records the resolved hex for the values digest.
async function paints(ps, bag) {
  if (!ps || ps === figma.mixed || !ps.length) return undefined;
  const out = [];
  for (const p of ps) {
    if (p.visible === false) continue;
    const a = p.opacity === undefined ? 1 : p.opacity;
    if (p.type === "SOLID") {
      const h = hex(p.color, a);
      const b = p.boundVariables && p.boundVariables.color;
      out.push((b ? await vn(b.id) : "RAW") + " " + h);
      if (bag && a > 0) count(bag, h); // a fully transparent paint draws nothing: listed on the node, not in values
    } else if (p.type === "IMAGE") out.push("IMAGE");
    else if (p.gradientStops) out.push(p.type + "(" + p.gradientStops.map((s) => hex(s.color, s.color.a)).join("→") + ")" + (a < 1 ? "@" + a.toFixed(2) : ""));
    else out.push(p.type);
  }
  return out.length ? out.join(" + ") : undefined;
}
async function bound(n, k) { const b = n.boundVariables && n.boundVariables[k]; if (!b) return null; const x = Array.isArray(b) ? b[0] : b; return x && x.id ? await vn(x.id) : null; }
const num = async (n, k) => { const v = n[k]; const b = await bound(n, k); return b ? v + "(" + b + ")" : String(v); };

function strokeSides(n) {
  if (!("strokeTopWeight" in n)) return { w: n.strokeWeight === figma.mixed ? "mixed" : n.strokeWeight, sides: null };
  const w = [n.strokeTopWeight, n.strokeRightWeight, n.strokeBottomWeight, n.strokeLeftWeight];
  if (w.every((x) => x === w[0])) return { w: w[0], sides: null };
  return { w: Math.max(...w), sides: ["top", "right", "bottom", "left"].filter((_, i) => w[i] > 0).join("+") };
}

async function effects(n) {
  if (!("effects" in n) || !n.effects.some((e) => e.visible !== false)) return undefined;
  const sid = n.effectStyleId;
  if (sid && typeof sid === "string") { const s = await figma.getStyleByIdAsync(sid); if (s) { count(values.effect, s.name); return s.name; } }
  const raw = n.effects.filter((e) => e.visible !== false).map((e) => e.type === "DROP_SHADOW" || e.type === "INNER_SHADOW"
    ? `${e.type === "DROP_SHADOW" ? "shadow" : "inner"} ${e.offset.x},${e.offset.y} blur ${e.radius} spread ${e.spread || 0} ${hex(e.color, e.color.a)}` : `${e.type.toLowerCase()} ${e.radius}`).join(" + ");
  count(values.effect, "RAW " + raw);
  return "RAW " + raw;
}

const lineHeight = (lh) => (lh === figma.mixed ? "mixed" : lh.unit === "AUTO" ? "auto" : lh.unit === "PERCENT" ? R(lh.value) + "%" : R(lh.value * 100) / 100);
async function textInfo(x, o) {
  const st = x.textStyleId && x.textStyleId !== figma.mixed ? await figma.getStyleByIdAsync(x.textStyleId) : null;
  const mixed = x.fontSize === figma.mixed || x.fontName === figma.mixed || x.textStyleId === figma.mixed || x.fills === figma.mixed;
  o.s = x.characters.length > 400 ? x.characters.slice(0, 400) + "… (" + x.characters.length + " chars)" : x.characters;
  o.style = st ? st.name + (st.remote ? "" : " (local)") : x.textStyleId === figma.mixed ? "MIXED" : "none";
  if (!mixed) {
    const lh = lineHeight(x.lineHeight);
    o.f = x.fontSize + "/" + lh + " " + x.fontName.style + (/Plex Sans$/.test(x.fontName.family) ? "" : " · " + x.fontName.family);
    count(values.type, x.fontSize + "/" + lh + "/" + x.fontName.style);
    if (x.letterSpacing !== figma.mixed && x.letterSpacing.value) o.ls = R(x.letterSpacing.value * 100) / 100 + (x.letterSpacing.unit === "PERCENT" ? "%" : "");
    o.fill = await paints(x.fills, values.text);
  } else {
    // One text, several styles: each run, so the rebuild can split or restyle it rather than flatten it.
    o.mix = [];
    for (const seg of x.getStyledTextSegments(["fontSize", "fontName", "fills", "lineHeight"]).slice(0, 12)) {
      const lh = lineHeight(seg.lineHeight);
      count(values.type, seg.fontSize + "/" + lh + "/" + seg.fontName.style);
      o.mix.push(JSON.stringify(seg.characters.slice(0, 60)) + " " + seg.fontSize + "/" + lh + " " + seg.fontName.style + " " + (await paints(seg.fills, values.text)));
    }
  }
  const al = (x.textAlignHorizontal === "LEFT" ? "" : x.textAlignHorizontal) + (x.textAlignVertical === "TOP" ? "" : "/" + x.textAlignVertical);
  if (al) o.al = al;
  if (x.textAutoResize !== "WIDTH_AND_HEIGHT") o.auto = x.textAutoResize;
  if (x.textTruncation === "ENDING" || x.maxLines) o.lines = (x.maxLines || "") + (x.textTruncation === "ENDING" ? " truncate" : "");
  if (x.textCase !== figma.mixed && x.textCase !== "ORIGINAL") o.case = x.textCase;
  if (x.textDecoration !== figma.mixed && x.textDecoration !== "NONE") o.deco = x.textDecoration;
}

const VECTORISH = new Set(["VECTOR", "BOOLEAN_OPERATION", "STAR", "POLYGON", "ELLIPSE", "LINE", "RECTANGLE"]);
// A small part drawn only from vectors is an icon: its glyph and its colours are what the rebuild needs.
function isIcon(n) {
  if (!("children" in n) || n.width > 64 || n.height > 64 || !n.children.length) return false;
  const all = n.findAll((x) => x.visible !== false);
  return all.length > 0 && all.every((x) => VECTORISH.has(x.type) || x.type === "GROUP" || x.type === "FRAME" || x.type === "INSTANCE" || x.type === "COMPONENT") && all.some((x) => VECTORISH.has(x.type));
}
async function iconColours(n) {
  const seen = new Set();
  for (const v of n.findAll((x) => x.visible !== false && VECTORISH.has(x.type))) {
    // A glyph's colour often sits on its vector regions, where node.fills reads as mixed.
    const sets = [v.fills === figma.mixed ? null : v.fills, v.strokes];
    if (v.type === "VECTOR" && v.vectorNetwork && v.vectorNetwork.regions) for (const r of v.vectorNetwork.regions) if (r.fills) sets.push(r.fills);
    for (const ps of sets) { const p = await paints(ps, values.icon); if (p) seen.add(p); }
  }
  return [...seen].join(" + ") || undefined;
}

let budget = INPUT.maxNodes;
const notRead = [];
const summarise = new Set(INPUT.summarise || []);

async function walk(n, d, origin, parent) {
  if (n.visible === false) return null;
  if (budget-- <= 0) { notRead.push(n.id + " " + n.name); return null; }
  const o = { t: n.type === "INSTANCE" ? "INST" : n.type === "COMPONENT" ? "COMP" : n.type.slice(0, 5), n: n.name, id: n.id };
  const bb = n.absoluteBoundingBox;
  if (bb && origin) o.at = R(bb.x - origin.x) + "," + R(bb.y - origin.y) + " " + R(n.width) + "×" + R(n.height);

  // How it sits in its parent.
  const parentAuto = parent && "layoutMode" in parent && parent.layoutMode && parent.layoutMode !== "NONE";
  if (parentAuto && n.layoutPositioning === "ABSOLUTE") o.abs = n.constraints ? n.constraints.horizontal + "/" + n.constraints.vertical : true;
  try { if (parentAuto || ("layoutMode" in n && n.layoutMode && n.layoutMode !== "NONE")) o.sz = n.layoutSizingHorizontal + "×" + n.layoutSizingVertical; } catch (e) { /* not a layout child */ }
  const lim = ["minWidth", "maxWidth", "minHeight", "maxHeight"].filter((k) => k in n && n[k] !== null && n[k] !== undefined).map((k) => k + " " + n[k]);
  if (lim.length) o.lim = lim.join(", ");
  if ("rotation" in n && Math.abs(n.rotation) > 0.01) o.rot = R(n.rotation);
  if ("overflowDirection" in n && n.overflowDirection && n.overflowDirection !== "NONE") o.scroll = n.overflowDirection;
  if ("opacity" in n && n.opacity < 1) o.op = R(n.opacity * 100) / 100;

  const modes = {};
  for (const [k, v] of Object.entries(n.explicitVariableModes || {})) {
    const c = await figma.variables.getVariableCollectionByIdAsync(k);
    if (c) modes[c.name] = (c.modes.find((m) => m.modeId === v) || {}).name;
  }
  if (Object.keys(modes).length) o.modes = modes;

  let mainSetName = null;
  if (n.type === "INSTANCE") {
    const mc = await n.getMainComponentAsync();
    const set = mc && mc.parent && mc.parent.type === "COMPONENT_SET" ? mc.parent : null;
    mainSetName = set ? set.name : mc && mc.name;
    o.c = (set ? set.name + " {" + mc.name + "}" : mc ? mc.name : "?") + (mc && mc.remote ? " (lib)" : " (local)");
    const props = {};
    for (const [k, v] of Object.entries(n.componentProperties || {})) if (v.type !== "VARIANT") props[k.split("#")[0]] = v.type === "INSTANCE_SWAP" ? "swap:" + v.value : v.value;
    if (Object.keys(props).length) o.p = props;
    const fields = {};
    for (const ov of n.overrides || []) for (const f of ov.overriddenFields || []) if (f !== "name" && f !== "componentProperties") fields[f] = (fields[f] || 0) + 1;
    if (Object.keys(fields).length) o.ov = Object.entries(fields).map(([k, v]) => k + (v > 1 ? "×" + v : "")).join(", ");
  }

  if (n.type === "TEXT") { await textInfo(n, o); return o; }

  if (isIcon(n)) {
    o.icon = mainSetName || n.name;
    const c = await iconColours(n);
    if (c) o.fill = c;
    return o;
  }

  const isShape = VECTORISH.has(n.type);
  const f = await paints(n.fills, isShape ? values.icon : values.fill); if (f) o.fill = f;
  if ("strokes" in n && n.strokes.length) {
    const { w, sides } = strokeSides(n);
    const s = await paints(n.strokes, w !== 0 ? values.stroke : null);
    if (s && w !== 0) { // a stroke of weight 0 draws nothing
      const wt = (await bound(n, "strokeWeight")) || (await bound(n, "strokeTopWeight")) || (await bound(n, "strokeBottomWeight"));
      o.stroke = s + " " + w + (wt ? "(" + wt + ")" : "") + (sides ? " " + sides : "") + " " + n.strokeAlign;
      count(values.weight, w);
    }
  }
  if ("fills" in n && Array.isArray(n.fills)) { const img = n.fills.find((p) => p.type === "IMAGE" && p.visible !== false); if (img) o.image = (img.imageHash || "").slice(0, 8) + " " + img.scaleMode; }
  if ("cornerRadius" in n) {
    const cr = n.cornerRadius;
    if (cr === figma.mixed) { o.r = [n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius].join(","); for (const k of ["topLeftRadius", "topRightRadius", "bottomRightRadius", "bottomLeftRadius"]) if (n[k]) count(values.radius, n[k]); }
    else if (cr) { const b = await bound(n, "topLeftRadius"); o.r = cr + (b ? "(" + b + ")" : ""); count(values.radius, cr); }
  }
  const fx = await effects(n); if (fx) o.fx = fx;

  if ("layoutMode" in n) {
    if (n.layoutMode && n.layoutMode !== "NONE") {
      const pads = ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"];
      const between = n.primaryAxisAlignItems === "SPACE_BETWEEN";
      const padStr = [];
      for (const k of pads) { padStr.push(await num(n, k)); if (n[k] > 0) count(values.gap, n[k]); }
      if (!between && n.itemSpacing) count(values.gap, n.itemSpacing);
      o.l = (n.layoutMode === "VERTICAL" ? "V" : "H") + (n.layoutWrap === "WRAP" ? " wrap" : "")
        + " gap " + (between ? "between" : await num(n, "itemSpacing"))
        + (n.layoutWrap === "WRAP" && n.counterAxisSpacing ? " rowgap " + (await num(n, "counterAxisSpacing")) : "")
        + (pads.some((k) => n[k] > 0) ? " pad " + padStr.join(",") : "")
        + " align " + n.primaryAxisAlignItems + "/" + n.counterAxisAlignItems;
    } else if ("children" in n && n.children.filter((c) => c.visible !== false).length > 1 && n.type !== "GROUP") o.l = "free";
  }

  if (!("children" in n)) return o;
  const hidden = n.children.filter((c) => c.visible === false).length;
  if (hidden) o.hid = hidden;

  // A Zebra instance the caller already knows is kept whole: variant, props, overrides and its visible words.
  if (n.type === "INSTANCE" && summarise.has(mainSetName)) {
    const tx = n.findAll((x) => x.type === "TEXT" && x.visible !== false);
    if (tx.length) o.txt = tx.slice(0, 20).map((x) => x.characters.slice(0, 80));
    return o;
  }
  if (d >= INPUT.maxDepth) { if (n.children.some((c) => c.visible !== false)) notRead.push(n.id + " " + n.name + " (children, depth limit)"); return o; }
  const kids = [];
  for (const c of n.children) { const w = await walk(c, d + 1, origin, n); if (w) kids.push(w); }
  if (kids.length) o.k = kids;
  return o;
}

const out = {};
for (const id of INPUT.ids) {
  const n = await figma.getNodeByIdAsync(id);
  if (!n) { out[id] = "missing"; continue; }
  // Measured from the node itself, or from its screen when a region is read on its own, so regions line up.
  const screen = INPUT.originId ? await figma.getNodeByIdAsync(INPUT.originId) : null;
  const origin = (screen && screen.absoluteBoundingBox) || n.absoluteBoundingBox;
  out[id] = await walk(n, 0, origin, n.parent && n.parent.type !== "PAGE" && n.parent.type !== "SECTION" ? n.parent : null);
}
const sorted = (bag) => Object.entries(bag).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + (v > 1 ? " ×" + v : ""));
return {
  screens: out,
  values: Object.fromEntries(Object.entries(values).map(([k, v]) => [k, sorted(v)]).filter(([, v]) => v.length)),
  notRead: notRead.length ? notRead : undefined,
};
