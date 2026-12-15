// parity.js — read-only. Pass this whole file as `code` to use_figma after editing INPUT.
// The accuracy gate: measures a rebuilt screen against its source and lists every difference.
// It compares what each screen RENDERS, not how it is built, so it walks into instances on both sides:
//   text      every visible text: its words, position, size, line height, weight, colour, alignment
//   image     every image fill: same picture (hash), position, size, crop mode
//   line      every drawn line: Divider instances, thin shapes, one-sided borders
//   surface   every box that paints: its position, size, fill, border, radius, shadow
//   icon      every small glyph: position, size, colour
// Findings (each with where it is, and by how much it differs):
//   missing-*   in the source, not in the rebuild          extra-*   in the rebuild only (often placeholder copy)
//   text-moved · text-type · text-colour · text-wrap · text-align
//   image-box · image-crop · line-moved · line-length · line-colour
//   surface-box · surface-fill · surface-stroke · surface-radius · surface-shadow · icon-moved · icon-size · icon-colour
//   frame-size · frame-fill · frame-radius · frame-stroke
// A finding is closed by fixing the rebuild, or kept and explained in the report as the Zebra component's own
// look, naming the component. Never raise the tolerances to make a screen pass.
const INPUT = {
  pairs: [{ source: "__SOURCE_ID__", rebuild: "__REBUILD_ID__" }],
  tol: 2,          // px a position or size may differ before it is listed
  colourTol: 3,    // per-channel steps (of 255) a colour may differ
  max: 80,         // findings listed in full per pair; the counts cover all of them
};

const R = Math.round;
const VECTORISH = new Set(["VECTOR", "BOOLEAN_OPERATION", "STAR", "POLYGON", "ELLIPSE", "LINE", "RECTANGLE"]);
const rgb = (c, a) => [R(c.r * 255), R(c.g * 255), R(c.b * 255), a === undefined ? 1 : a];
const hx = (c) => (c ? "#" + c.slice(0, 3).map((n) => n.toString(16).padStart(2, "0")).join("") + (c[3] < 0.995 ? "@" + c[3].toFixed(2) : "") : "none");
const sameColour = (a, b) => (!a && !b) || (a && b && a.slice(0, 3).every((v, i) => Math.abs(v - b[i]) <= INPUT.colourTol) && Math.abs(a[3] - b[3]) <= 0.05);
function solid(ps, layer) {
  if (!ps || ps === figma.mixed) return null;
  for (let i = ps.length - 1; i >= 0; i--) {
    const p = ps[i];
    if (p.visible === false) continue;
    const a = (p.opacity === undefined ? 1 : p.opacity) * layer;
    if (a < 0.02) continue; // a transparent paint draws nothing
    if (p.type === "SOLID") return rgb(p.color, a);
    if (p.gradientStops && p.gradientStops.length) return rgb(p.gradientStops[0].color, p.gradientStops[0].color.a * a); // a gradient is compared by its first stop
  }
  return null;
}
const hasImage = (ps) => Array.isArray(ps) && ps.find((p) => p.type === "IMAGE" && p.visible !== false);
const lineH = (lh, size) => (lh === figma.mixed ? null : lh.unit === "AUTO" ? null : lh.unit === "PERCENT" ? R(size * lh.value) / 100 : lh.value);

function isIcon(n) {
  if (!("children" in n) || n.width > 64 || n.height > 64 || !n.children.length) return false;
  const all = n.findAll((x) => x.visible !== false);
  return all.length > 0 && all.every((x) => VECTORISH.has(x.type) || ["GROUP", "FRAME", "INSTANCE", "COMPONENT"].includes(x.type)) && all.some((x) => VECTORISH.has(x.type));
}
function iconColour(n, layer) {
  for (const v of n.findAll((x) => x.visible !== false && VECTORISH.has(x.type))) {
    let c = solid(v.fills, layer);
    if (!c && v.type === "VECTOR" && v.vectorNetwork && v.vectorNetwork.regions) for (const r of v.vectorNetwork.regions) { c = solid(r.fills, layer); if (c) break; }
    c = c || solid(v.strokes, layer);
    if (c) return c;
  }
  return null;
}

// Everything a screen renders, as flat marks measured from the screen's top-left.
async function marks(root) {
  const o = root.absoluteBoundingBox;
  const m = { text: [], image: [], line: [], surface: [], icon: [] };
  const box = (n) => { const b = n.absoluteBoundingBox; return b ? { x: b.x - o.x, y: b.y - o.y, w: b.width, h: b.height } : null; };
  const inside = (b) => b && b.x < o.width && b.y < o.height && b.x + b.w > 0 && b.y + b.h > 0 && b.w > 0 && b.h > 0;

  async function walk(n, layer, backdrop, clip) {
    if (n.visible === false) return;
    const b = box(n);
    if (!inside(b)) return;
    // Clipped away by an ancestor: not rendered, so not compared.
    if (clip && (b.x >= clip.x + clip.w || b.y >= clip.y + clip.h || b.x + b.w <= clip.x || b.y + b.h <= clip.y)) return;
    const op = layer * ("opacity" in n ? n.opacity : 1);
    const where = n.name;

    if (n.type === "TEXT") {
      const words = n.characters.replace(/\s+/g, " ").trim();
      if (!words) return;
      const mixed = n.fontSize === figma.mixed || n.fontName === figma.mixed;
      const size = mixed ? null : n.fontSize;
      m.text.push({ ...b, words, size, line: mixed ? null : lineH(n.lineHeight, size), weight: mixed ? "mixed" : n.fontName.style, colour: solid(n.fills, op), align: n.textAlignHorizontal, where });
      return;
    }
    if (n !== root && isIcon(n)) { m.icon.push({ ...b, colour: iconColour(n, op), where }); return; }

    let divider = false;
    if (n.type === "INSTANCE") {
      const mc = await n.getMainComponentAsync();
      const name = mc ? (mc.parent && mc.parent.type === "COMPONENT_SET" ? mc.parent.name : mc.name) : "";
      divider = /divider/i.test(name);
    }
    const fill = "fills" in n ? solid(n.fills, op) : null;
    const img = "fills" in n ? hasImage(n.fills) : null;
    const stroke = "strokes" in n && n.strokes.length && n.strokeWeight !== 0 ? solid(n.strokes, op) : null; // weight 0 draws nothing
    const thin = Math.min(b.w, b.h) <= 2.5 && Math.max(b.w, b.h) >= 12;

    if (img) m.image.push({ ...b, hash: img.imageHash, crop: img.scaleMode, where });
    if (n.type === "LINE" || divider || (thin && (fill || stroke))) {
      // A Divider instance is one line, whatever it is made of inside.
      let c = fill || stroke;
      if (divider && !c) { const inner = n.findOne((x) => x.visible !== false && (("fills" in x && solid(x.fills, op)) || ("strokes" in x && x.strokes.length && solid(x.strokes, op)))); if (inner) c = solid(inner.fills, op) || solid(inner.strokes, op); }
      const horiz = b.w >= b.h;
      m.line.push({ dir: horiz ? "h" : "v", x: b.x, y: b.y, len: horiz ? b.w : b.h, colour: c, where });
      return;
    }
    if (n !== root && !VECTORISH.has(n.type) || n.type === "RECTANGLE" || n.type === "ELLIPSE") {
      if (n !== root && stroke && "strokeTopWeight" in n) {
        const w = [n.strokeTopWeight, n.strokeRightWeight, n.strokeBottomWeight, n.strokeLeftWeight];
        if (!w.every((x) => x === w[0])) {
          // A border on some sides only draws lines, not a box.
          if (w[0]) m.line.push({ dir: "h", x: b.x, y: b.y, len: b.w, colour: stroke, where: where + " (top border)" });
          if (w[2]) m.line.push({ dir: "h", x: b.x, y: b.y + b.h - w[2], len: b.w, colour: stroke, where: where + " (bottom border)" });
          if (w[3]) m.line.push({ dir: "v", x: b.x, y: b.y, len: b.h, colour: stroke, where: where + " (left border)" });
          if (w[1]) m.line.push({ dir: "v", x: b.x + b.w - w[1], y: b.y, len: b.h, colour: stroke, where: where + " (right border)" });
        }
      }
      const fullStroke = stroke && (!("strokeTopWeight" in n) || [n.strokeRightWeight, n.strokeBottomWeight, n.strokeLeftWeight].every((x) => x === n.strokeTopWeight)) && n.strokeWeight !== 0;
      const shadow = "effects" in n && n.effects.some((e) => e.visible !== false && e.type === "DROP_SHADOW");
      // A fill the same as what is already behind it, with no border or shadow, draws nothing: not a surface.
      const paintsSomething = (fill && !sameColour(fill, backdrop)) || fullStroke || shadow;
      if (n !== root && paintsSomething && b.w >= 12 && b.h >= 12) {
        const cr = "cornerRadius" in n ? (n.cornerRadius === figma.mixed ? Math.max(n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius) : n.cornerRadius) : 0;
        m.surface.push({ ...b, fill, stroke: fullStroke ? stroke : null, radius: Math.min(cr || 0, Math.min(b.w, b.h) / 2), shadow, where });
      }
    }
    if (!("children" in n)) return;
    const nextClip = "clipsContent" in n && n.clipsContent ? b : clip;
    for (const c of n.children) await walk(c, op, fill && fill[3] > 0.5 ? fill : backdrop, nextClip);
  }
  await walk(root, 1, null, null);
  return m;
}

const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const at = (a) => R(a.x) + "," + R(a.y);
const off = (a, b) => { const dx = R(b.x - a.x), dy = R(b.y - a.y); return (dx ? "x " + (dx > 0 ? "+" : "") + dx : "") + (dx && dy ? ", " : "") + (dy ? "y " + (dy > 0 ? "+" : "") + dy : ""); };
const sizeOff = (a, b) => { const dw = R(b.w - a.w), dh = R(b.h - a.h); return (dw ? "w " + (dw > 0 ? "+" : "") + dw : "") + (dw && dh ? ", " : "") + (dh ? "h " + (dh > 0 ? "+" : "") + dh : ""); };
const far = (a, b) => Math.abs(a.x - b.x) > INPUT.tol || Math.abs(a.y - b.y) > INPUT.tol;
const resized = (a, b) => Math.abs(a.w - b.w) > INPUT.tol || Math.abs(a.h - b.h) > INPUT.tol;

// Pair source marks with rebuild marks that `same` accepts, closest pairs first, so three "Save" buttons
// pair with their own counterparts and not with whichever was read first.
function pairUp(src, reb, same, dist) {
  const cand = [];
  src.forEach((s, i) => reb.forEach((r, j) => { if (same(s, r)) cand.push([dist(s, r), i, j]); }));
  cand.sort((x, y) => x[0] - y[0]);
  const usedS = new Set(), usedR = new Set(), pairs = [];
  for (const [, i, j] of cand) { if (usedS.has(i) || usedR.has(j)) continue; usedS.add(i); usedR.add(j); pairs.push([src[i], reb[j]]); }
  return { pairs, missing: src.filter((_, i) => !usedS.has(i)), extra: reb.filter((_, j) => !usedR.has(j)) };
}
const iou = (a, b) => { const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y); if (w <= 0 || h <= 0) return 0; const i = w * h; return i / (a.w * a.h + b.w * b.h - i); };

const results = [];
for (const pair of INPUT.pairs) {
  const src = await figma.getNodeByIdAsync(pair.source), reb = await figma.getNodeByIdAsync(pair.rebuild);
  if (!src || !reb) { results.push({ pair, error: "node not found: " + (!src ? pair.source : pair.rebuild) }); continue; }
  const a = await marks(src), b = await marks(reb);
  const found = [], counts = {};
  const flag = (kind, where, detail) => { counts[kind] = (counts[kind] || 0) + 1; if (found.length < INPUT.max) found.push({ kind, where, detail }); };

  if (Math.abs(src.width - reb.width) > INPUT.tol || Math.abs(src.height - reb.height) > INPUT.tol) flag("frame-size", reb.name, `source ${R(src.width)}×${R(src.height)}, rebuild ${R(reb.width)}×${R(reb.height)}`);
  const fa = "fills" in src ? solid(src.fills, 1) : null, fb = "fills" in reb ? solid(reb.fills, 1) : null;
  if (!sameColour(fa, fb)) flag("frame-fill", reb.name, `source ${hx(fa)}, rebuild ${hx(fb)}`);
  const rad = (n) => ("cornerRadius" in n ? (n.cornerRadius === figma.mixed ? Math.max(n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius) : n.cornerRadius || 0) : 0);
  if (Math.abs(rad(src) - rad(reb)) > 1) flag("frame-radius", reb.name, `source ${R(rad(src))}, rebuild ${R(rad(reb))}`);
  const edge = (n) => ("strokes" in n && n.strokes.length && n.strokeWeight !== 0 ? solid(n.strokes, 1) : null);
  if (!sameColour(edge(src), edge(reb))) flag("frame-stroke", reb.name, `source ${hx(edge(src))}, rebuild ${hx(edge(reb))}`);

  // Text: the same words, then where and how they are set.
  const t = pairUp(a.text, b.text, (s, r) => s.words === r.words, near);
  for (const s of t.missing) flag("missing-text", at(s), JSON.stringify(s.words.slice(0, 70)) + ` ${s.size}/${s.line} ${s.weight}`);
  for (const r of t.extra) flag("extra-text", at(r), JSON.stringify(r.words.slice(0, 70)) + " in " + r.where);
  for (const [s, r] of t.pairs) {
    const label = JSON.stringify(s.words.slice(0, 40)) + " at " + at(s);
    if (s.size !== r.size || s.weight !== r.weight || (s.line !== null && r.line !== null && Math.abs(s.line - r.line) > 0.5)) flag("text-type", label, `source ${s.size}/${s.line} ${s.weight}, rebuild ${r.size}/${r.line} ${r.weight}`);
    if (!sameColour(s.colour, r.colour)) flag("text-colour", label, `source ${hx(s.colour)}, rebuild ${hx(r.colour)}`);
    // Lines of text: a different count means it wraps differently.
    const ls = s.line ? R(s.h / s.line) : null, lr = r.line ? R(r.h / r.line) : null;
    if (ls && lr && ls !== lr) flag("text-wrap", label, `source ${ls} line${ls > 1 ? "s" : ""}, rebuild ${lr}`);
    else if (s.align !== r.align && (ls || 1) > 1) flag("text-align", label, `source ${s.align}, rebuild ${r.align}`);
    // A text box can be wider than its words, so compare the edge its alignment anchors.
    const ax = (m) => (m.align === "CENTER" ? m.x + m.w / 2 : m.align === "RIGHT" ? m.x + m.w : m.x);
    const p1 = { x: ax(s), y: s.y }, p2 = { x: ax(r), y: r.y };
    if (far(p1, p2)) flag("text-moved", label, off(p1, p2));
  }

  const im = pairUp(a.image, b.image, (s, r) => s.hash === r.hash, near);
  for (const s of im.missing) flag("missing-image", at(s), `${R(s.w)}×${R(s.h)} in ${s.where}`);
  for (const r of im.extra) flag("extra-image", at(r), `${R(r.w)}×${R(r.h)} in ${r.where}`);
  for (const [s, r] of im.pairs) {
    if (far(s, r) || resized(s, r)) flag("image-box", s.where + " at " + at(s), [off(s, r), sizeOff(s, r)].filter(Boolean).join("; "));
    if (s.crop !== r.crop) flag("image-crop", s.where + " at " + at(s), `source ${s.crop}, rebuild ${r.crop}`);
  }

  // Lines: same direction, within 8px across, overlapping along their length.
  const across = (s, r) => (s.dir === "h" ? Math.abs(s.y - r.y) : Math.abs(s.x - r.x));
  const overlap = (s, r) => { const s0 = s.dir === "h" ? s.x : s.y, r0 = r.dir === "h" ? r.x : r.y; return Math.min(s0 + s.len, r0 + r.len) - Math.max(s0, r0); };
  const ln = pairUp(a.line, b.line, (s, r) => s.dir === r.dir && across(s, r) <= 8 && overlap(s, r) > Math.min(s.len, r.len) * 0.5, (s, r) => across(s, r) * 100 + Math.abs(s.len - r.len));
  for (const s of ln.missing) flag("missing-line", at(s), `${s.dir === "h" ? "horizontal" : "vertical"}, ${R(s.len)} long, ${hx(s.colour)}, ${s.where}`);
  for (const r of ln.extra) flag("extra-line", at(r), `${r.dir === "h" ? "horizontal" : "vertical"}, ${R(r.len)} long, ${r.where}`);
  for (const [s, r] of ln.pairs) {
    const label = s.where + " at " + at(s);
    if (far(s, r)) flag("line-moved", label, off(s, r));
    if (Math.abs(s.len - r.len) > INPUT.tol) flag("line-length", label, `source ${R(s.len)}, rebuild ${R(r.len)}`);
    if (!sameColour(s.colour, r.colour)) flag("line-colour", label, `source ${hx(s.colour)}, rebuild ${hx(r.colour)}`);
  }

  // Surfaces: boxes that overlap by at least half.
  const sf = pairUp(a.surface, b.surface, (s, r) => iou(s, r) >= 0.5, (s, r) => 1 - iou(s, r));
  for (const s of sf.missing) flag("missing-surface", at(s), `${R(s.w)}×${R(s.h)} fill ${hx(s.fill)}${s.stroke ? " border " + hx(s.stroke) : ""}, ${s.where}`);
  for (const r of sf.extra) flag("extra-surface", at(r), `${R(r.w)}×${R(r.h)} fill ${hx(r.fill)}${r.stroke ? " border " + hx(r.stroke) : ""}, ${r.where}`);
  for (const [s, r] of sf.pairs) {
    const label = s.where + " at " + at(s);
    if (far(s, r) || resized(s, r)) flag("surface-box", label, [off(s, r), sizeOff(s, r)].filter(Boolean).join("; "));
    if (!sameColour(s.fill, r.fill)) flag("surface-fill", label, `source ${hx(s.fill)}, rebuild ${hx(r.fill)}`);
    if (!sameColour(s.stroke, r.stroke)) flag("surface-stroke", label, `source ${hx(s.stroke)}, rebuild ${hx(r.stroke)}`);
    if (Math.abs(s.radius - r.radius) > 1) flag("surface-radius", label, `source ${R(s.radius)}, rebuild ${R(r.radius)}`);
    if (s.shadow !== r.shadow) flag("surface-shadow", label, s.shadow ? "source has a shadow, rebuild has none" : "rebuild adds a shadow");
  }

  // Icons: a glyph within 12px of where one was.
  const centre = (m) => ({ x: m.x + m.w / 2, y: m.y + m.h / 2 });
  const ic = pairUp(a.icon, b.icon, (s, r) => near(centre(s), centre(r)) <= 12, (s, r) => near(centre(s), centre(r)));
  for (const s of ic.missing) flag("missing-icon", at(s), `${R(s.w)}×${R(s.h)} ${hx(s.colour)}, ${s.where}`);
  for (const r of ic.extra) flag("extra-icon", at(r), `${R(r.w)}×${R(r.h)}, ${r.where}`);
  for (const [s, r] of ic.pairs) {
    const label = s.where + " at " + at(s);
    if (far(centre(s), centre(r))) flag("icon-moved", label, off(centre(s), centre(r)));
    if (resized(s, r)) flag("icon-size", label, `source ${R(s.w)}×${R(s.h)}, rebuild ${R(r.w)}×${R(r.h)}`);
    if (!sameColour(s.colour, r.colour)) flag("icon-colour", label, `source ${hx(s.colour)}, rebuild ${hx(r.colour)}`);
  }

  const total = a.text.length + a.image.length + a.line.length + a.surface.length + a.icon.length;
  const differences = Object.values(counts).reduce((x, y) => x + y, 0);
  results.push({
    source: src.name + " " + src.id, rebuild: reb.name + " " + reb.id,
    measured: { text: a.text.length, image: a.image.length, line: a.line.length, surface: a.surface.length, icon: a.icon.length, total },
    match: differences === 0, differences, counts, findings: found,
  });
}
return results;
