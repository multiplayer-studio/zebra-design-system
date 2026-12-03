/* Which design library is a Figma frame built from? For builder-figma-to-code
 * and builder-start (a developer's build) and designer-project-onboarding (a
 * designer's setup). The two copies are kept identical.
 *
 * Run it through the Figma MCP's `use_figma` tool, in the file that holds the
 * frame. Paste this whole file as the code and set NODE_ID to the frame's id
 * (from the link: node-id=12-345 is "12:345"). Read-only: it changes nothing.
 *
 * It walks the frame, finds every variable a layer is bound to and every
 * component an instance comes from, and names the library by the variable
 * collections in use. A collection's key is the same in every file that uses
 * the library, so the answer does not depend on names.
 *
 * Returns { verdict, share, collections, components, note }:
 *   verdict "companion"  the frame is built from the Companion DS library
 *           "zebra"      the frame is built from the Zebra Design System library
 *           "mixed"      both, and the smaller is a fifth of the bindings or more
 *           "other"      neither library's variables are in the frame
 *
 * The Zebra library has a colour extension that is also called companion. It
 * is a Zebra collection and counts as "zebra": a frame in the Companion
 * colours is still a Zebra design.
 *
 * The keys below come from the two library files. Refresh them only when a
 * library adds or replaces a collection (the Zebra ones are in
 * tokens/_dump/collections.json after a token export).
 */
const NODE_ID = "0:0";

const LIBRARIES = {
  companion: {
    name: "Companion DS",
    keys: [
      "e006a9abd616a0699e69c57b716697a7b275bb44", // Semantics
      "4ceb54e94b8e5726833210a15f9b91a2c027e341", // Primitives
    ],
  },
  zebra: {
    name: "Zebra Design System",
    keys: [
      "605fa433d5a6e95a51b687751861fb7ddaf3ca7e", // semantics
      "db01d95e6383d77bfcb3185956e4162fafcbe40a", // palette
      "2180114eb6a9a7a7b2a36df47eb516d87672ff73", // companion (extension of palette)
      "a47175c9e301007fe9d46cb0ddf1afe372e2e662", // size
      "d84a6af6ee60be48fe5bf328bf24406fe84acaef", // primitives
      "5bc9aff7c5076272e24a888c9f3375744fc46024", // typography
    ],
  },
  // The old Zeta libraries. Named so the report can say so; they never decide
  // the verdict.
  zeta: {
    name: "old Zeta library",
    keys: [
      "ebf56725e088bdd979991c9d0f79e1611bd93db3", // Zeta Foundations: Semantics
      "bed2bd03c68cdb5f6749af9245dcd10181ce8d26", // Zeta Foundations: Platforms
      "ad14a9f57c6cda04ce1998d4197af83f9c5108fe", // Zeta Assets
    ],
  },
};
// A Companion collection published from a copy of the library has another
// key. Its modes still give it away. A file that uses a library sees only the
// modes it uses, so one is enough.
const COMPANION_MODES = ["Light-AA", "Light-AAA", "Dark-AA"];

const MAX_NODES = 6000;
const MAX_INSTANCES = 400;

const root = await figma.getNodeByIdAsync(NODE_ID);
if (!root) return { error: `No node ${NODE_ID} in this file. Set NODE_ID to the frame's id.` };
let page = root;
while (page && page.type !== "PAGE") page = page.parent;
if (page) await figma.setCurrentPageAsync(page);

const nodes = [root];
if ("findAll" in root) for (const n of root.findAll()) { nodes.push(n); if (nodes.length >= MAX_NODES) break; }

/* ---- every variable a layer is bound to ---------------------------------- */
const uses = new Map(); // variable id -> times bound
const collect = (v) => {
  if (!v || typeof v !== "object") return;
  if (v.type === "VARIABLE_ALIAS" && typeof v.id === "string") { uses.set(v.id, (uses.get(v.id) ?? 0) + 1); return; }
  for (const x of Array.isArray(v) ? v : Object.values(v)) collect(x);
};
for (const n of nodes) { try { collect(n.boundVariables); } catch { /* a layer with no bindings */ } }

// Keyed by the collection's key: a file can hold one library collection under
// more than one id.
const byCollection = new Map(); // key -> { name, key, remote, modes, bindings }
const keyOfId = new Map();
for (const [id, count] of uses) {
  let variable = null;
  try { variable = await figma.variables.getVariableByIdAsync(id); } catch { /* deleted in its library */ }
  if (!variable) continue;
  const cid = variable.variableCollectionId;
  if (!keyOfId.has(cid)) {
    let c = null;
    try { c = await figma.variables.getVariableCollectionByIdAsync(cid); } catch { /* not readable */ }
    const key = c?.key ?? cid;
    keyOfId.set(cid, key);
    const row = byCollection.get(key) ?? { name: c?.name ?? "(unreadable)", key: c?.key ?? null, remote: c?.remote ?? null, modes: [], bindings: 0 };
    for (const m of c?.modes ?? []) if (!row.modes.includes(m.name)) row.modes.push(m.name);
    byCollection.set(key, row);
  }
  byCollection.get(keyOfId.get(cid)).bindings += count;
}

const libraryOf = (c) => {
  for (const [id, lib] of Object.entries(LIBRARIES)) if (c.key && lib.keys.includes(c.key)) return { id, by: "key" };
  if (COMPANION_MODES.some((m) => c.modes.includes(m))) return { id: "companion", by: "modes" };
  return { id: "other", by: null };
};

const totals = { companion: 0, zebra: 0, zeta: 0, other: 0 };
const collections = [...byCollection.values()].map((c) => {
  const lib = libraryOf(c);
  totals[lib.id] += c.bindings;
  return { library: lib.id, matchedBy: lib.by, name: c.name, key: c.key, remote: c.remote, bindings: c.bindings };
}).sort((a, b) => b.bindings - a.bindings);

/* ---- the components the frame uses, for the report ----------------------- */
const comps = new Map();
let instances = 0;
for (const n of nodes) {
  if (n.type !== "INSTANCE") continue;
  if (++instances > MAX_INSTANCES) break;
  let main = null;
  try { main = await n.getMainComponentAsync(); } catch { /* missing component */ }
  if (!main) continue;
  const name = main.parent && main.parent.type === "COMPONENT_SET" ? main.parent.name : main.name;
  const row = comps.get(name) ?? { name, remote: main.remote, uses: 0 };
  row.uses += 1;
  comps.set(name, row);
}
const components = [...comps.values()].sort((a, b) => b.uses - a.uses).slice(0, 25);

/* ---- the answer ---------------------------------------------------------- */
const known = totals.companion + totals.zebra;
const share = known ? Math.round((totals.companion / known) * 100) : 0;
let verdict = "other";
if (known) {
  const smaller = Math.min(totals.companion, totals.zebra) / known;
  verdict = smaller >= 0.2 ? "mixed" : totals.companion > totals.zebra ? "companion" : "zebra";
}
const note = {
  companion: "Built from the Companion DS library. Follow the calling skill's Companion reference.",
  zebra: "Built from the Zebra Design System library. Carry on as usual.",
  mixed: "Both libraries are in this frame. Follow the calling skill's Companion reference for a mixed design.",
  other: "Neither library's variables are bound in this frame. Go by the repo and the component names.",
}[verdict] + (totals.zeta ? " Some layers are still bound to the old Zeta library: report them." : "");

return {
  verdict,
  share: `${share}% of the known bindings are Companion DS`,
  bindings: totals,
  collections,
  components,
  read: { layers: nodes.length, stoppedAtLimit: nodes.length >= MAX_NODES, instances: Math.min(instances, MAX_INSTANCES) },
  note,
};
