# Components and composition

Every part in the blueprint becomes exactly one of three things: a Zebra component, a local pattern component
composed from Zebra components, or plain layout (auto-layout frames bound to tokens). Decide each one here,
before building. The token side is in [tokens.md](tokens.md).

Add the decision to the part's line in the blueprint:

| Part (name · where) | Zebra | Variant / props | Differences |
|---|---|---|---|
| Global Header (Desktop) · top | Global Header | Rounded=true · PlatformName "Zebra Nucleus Connector", SearchBar off, AppSwitcher off | 56 tall, source 52 |
| Printer row · list | **Printer Card** (local) | Card base + Icon + Status Label | repeats ×6 |

## 1. Name the role, then find the component

1. **Name the part's role** in pattern words (header, rail, notice, toast, tag, filter chip, primary action),
   not by its old layer name. Old libraries name things differently ("Expanded Menu", "Web Nav").
2. **Look the role up in `patterns/zebra.md`.** It gives one of three answers:
   - a component: use it;
   - "No component. Compose it from …": build that recipe from the parts it names;
   - "No component yet. Report it as a gap": compose the nearest thing from Zebra parts and list the gap.
3. **Confirm it is published:** `node scripts/catalog.mjs --find <word>`. Same-named sets (Status Label on
   "Badges" and on its own page) resolve from `specs/`; `--keys` and `--api` say which one they took.

A hand-drawn button, input, chip or divider is a failure even when it looks right. The audit lists a hand-made
layer named like a library component as `stand-in`.

## 2. Read the spec: it is the component's contract

The spec is the component read out of Figma. Read it back the other way to place the component correctly:

```
node .claude/skills/zebra-figma-rebuild/scripts/spec-brief.mjs "Global Header,Button,Card base"
node .claude/skills/zebra-figma-rebuild/scripts/catalog.mjs --api "Global Header,Button,Card base"
```

`spec-brief.mjs` prints what the spec says about using the component. `catalog.mjs --api` prints the Figma
property names with their `#ids`, which is what `inst()` and `setProps()` take.

| In the spec | In the rebuild |
|---|---|
| API: an `enum` prop | a variant axis. Pick the value whose intent row matches the source's part, not the one whose name sounds right |
| API: a `boolean` prop | a boolean property. Set every one on purpose: a default left on adds a part the source doesn't have |
| API: a `string` prop | a text property. Set it with `setProps`, never by editing `characters` inside the instance |
| Content & slots: consumer owned | yours to fill: append Zebra instances or token-bound frames into the SLOT node |
| Content & slots: parent owned | the component's own. Don't edit it, hide it only through its property |
| Internal variations | reached only by swapping the nested instance. Swap it; don't detach |
| Variants table | the size each option really is. Pick the size from the source's measured height |
| Usage: Do and Don't | followed. A source that does a "Don't" is rebuilt the correct way and the change is listed |
| Layout & theming intents | how it sizes. A width marked fixed on the master is often only how Figma draws it: set FILL where the source stretches it |
| States, behaviour | a behaviour row that places a part elsewhere than the anatomy wins |
| Issues | known gaps in the component. Don't work around one by detaching; list it |

A component with no spec is built from `catalog.mjs --api` alone. Say so in the report.

**Choosing the variant.** Size by the source's height against the spec's size table. Flavour by emphasis
(filled primary, bordered, text only), using the flavour intent rows. State (hover, selected, disabled) only
when the source screen shows that state. Shape from the screen, below.

**What may be changed on an instance:** its properties, its slot content, a nested instance named under
Internal variations, its mode, its horizontal sizing, and layer visibility only where the spec gives no
property for that part. Nothing else. Never detach.

## 3. Shape is set once for the screen

Shape is decided at the screen and inherited (DESIGN.md §2). Figma has no inheritance, so the rebuild applies
it by hand:

1. Read the screen's shape from the source: square corners on its controls and containers mean `sharp`,
   anything else `rounded`. Write it at the top of the blueprint.
2. Build, then run `shapeAll(screen, "<shape>")` (helpers.js). It sets every instance's `Rounded` or `Shape`
   property, slot content included.
3. A pill (`Shape=full`) is a choice on a single element, such as one icon button. Use it only where the
   source has a pill, and `shapeAll` leaves it alone.
4. A second shape on one screen happens only where the source really mixes them. List it. The audit reports
   the shape of each screen and flags the odd ones out as `shape-mixed`.
5. A hand-composed container takes `radius/*` from the same decision: `radius/none` on a sharp screen.

## 4. Slots

Some components take content through native slots (Card base `Body`, Navigation Rail `Menu Slot`, Global
Header `Slot-Menu-Items`). The spec's Content & slots table names each slot, who owns it and what toggle shows
it. Find the slot node inside the instance
(`inst.findOne(n => n.type === "SLOT" && n.name === "Body")`) and append Zebra instances or token-bound frames
into it. Turn the slot's toggle on. Never detach to get at the insides.

## 5. When nothing in the library fits: reuse, then compose

First look in the target Rebuild section's Local components row: an earlier rebuild may already have composed
the pattern (Wizard Header, Wizard Steps, Wizard Footer, Network List Item, Printer Summary, Printer Card in
the Nucleus section). Reuse it, overriding fills or nested variants to match this source where they differ.

Make a **local pattern component** when a part either repeats (two or more uses across the screens) or is a
block a product team would reuse (a printer row, a wizard footer, an option card).

- Check `patterns/compositions/organisms.md` first. If the block is one of the organisms there (dialog, sheet,
  side panel, toast, notice and the rest), its slot table says which parts it must have and which are
  optional. Build those slots, in that order.
- Build it once with `figma.createComponent()` (variants with `combineAsVariants` when the source shows states
  such as default, hover, selected), from Zebra instances and token-bound auto-layout frames only.
- Name it by its role in the product, in Title Case ("Printer Card", "Wizard Footer"), never "Custom Button".
- Expose what changes per use as component properties (TEXT for labels, BOOLEAN for optional parts,
  INSTANCE_SWAP for icons), so the screens use instances with overrides, not copies. Content inside a library
  component's slot can't carry properties; override it per instance.
- A state fill (hover, selected) covers the whole surface of the component, edge to edge. Inner buttons stay
  transparent.
- Place it in the **Local components** row (layout.md) and use instances of it in the screens.
- A one-off block stays plain layout inside the screen. Don't componentise everything.

## 6. Layout

- Auto-layout everywhere, in the source's own nesting, even where the source placed things by hand (`l: free`
  in the read). Work out the rows and columns from the positions.
- Sizing comes from the blueprint's `sz`: FILL where the source stretches, HUG where it wraps its content,
  FIXED only where the source is fixed. Never set an instance's vertical sizing to HUG when its component has
  a fixed height.
- Only things that float are absolute: overlays, scrims, toasts, a badge on an avatar. The audit lists every
  absolute layer (`absolute`) and every hand-placed frame (`free-layout`).
- Layers are named by role ("Page header", "Printer list"), not "Frame 12" (`unnamed`).
- No hidden layers are left behind (`hidden-layer`).

## 7. Lines and dividers

Every line the source draws comes across, in the same place. The blueprint lists them from the read's
one-sided strokes and from `scan-dividers.js`: a header's bottom border, a rail's right border, a 1px rectangle
between groups. Each becomes a Zebra **Divider** instance (horizontal or vertical, FILL along its length)
placed where the line was. A library component that already draws the line (Navigation Rail's menu and footer
dividers) doesn't need another. `parity.js` lists any that are lost (`missing-line`) or added (`extra-line`).

## 8. Icons

Old icons map to Zebra glyphs by meaning, then by name: `catalog.mjs --find chevron`. Place them through
Zebra's `Icon` component (or the icon slot of a component, such as Button's `Leading Icon`) and swap the glyph
with `iconInto` or `icon` from helpers.js. Match the old icon's size with the Icon `Size` variant. An icon's
colour is its component's or its text's; where the source really paints one differently, the blueprint has the
colour from the read. If no glyph means the same thing, use the closest and list it.

## 9. Images and logos

Product photos, avatars and illustrations are content, not system parts: copy the image fill from the source
node with `imageFrom(source, target)` (same file, same hash, same crop). Logos: use the library's logo
component when there is one (`catalog.mjs --find logo`); otherwise reuse the source image.

## Known mappings

Seed list from rebuilds already done in this system. Add a row whenever a rebuild settles a new one.

| Old part | Zebra | Notes |
|---|---|---|
| Global Header (Desktop) | Global Header | SearchBar, AppSwitcher, ActionMenu, MenuItems booleans; PlatformName text; `mode(gh, "Light")` for a light header. Always shows the account menu and is 56 tall (old 52): report both |
| _Navigation Rail (Web) / Expanded Menu | Navigation Rail (Label=false, Expanded=true) | three fixed Rail Items, then `Menu Slot` (divider + items) and `Footer Slot`; turn off Show Sub menu, Show Header Action, Show Toggle Item; hide Navigation Header with a layer override; `mode(rail, "Light")` on a light design. Width is fixed at 200 (old rails were 240): a visible difference to report |
| _Navigation Rail (Web) / Menu Item | Navigation Rail Item | Label, Show Label=true, State=selected for the current page; `iconInto(item, "Icon", …)` |
| Button | Button | Flavour by emphasis, Size by height (small 32 · medium 40 · large 48) |
| Status Label | Status Label | status by meaning (positive = "Ready") |
| Divider | Divider | Orientation |
| Printer list card (Nucleus) | local **Printer Card**: Card base (hasHeader/hasFooter off) with image, model (label/large), Status Label, serial (body/small) and Chevron Right in its Body slot | built in the Nucleus Rebuild section; override text and image per instance |
| Stepper / wizard steps | Vertical Stepper + Step Card/Round | |
| Modal / Processing Modal | Dialog | over a Scrim |
| Scrim | Scrim | |
