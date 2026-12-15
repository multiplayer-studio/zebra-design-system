---
name: zebra-figma-rebuild
description: Rebuild an existing Figma design — one screen, a frame of screens, or a whole section — in Figma, using only the Zebra Design System library (components, semantic variables, text and effect styles), composing local pattern components from Zebra parts where the product needs them, so the result looks like the original but is made entirely of the system. Then outline better options and offer to implement them. Use whenever someone shares a Figma frame or section link and asks to rebuild, redesign, migrate, convert, "zebra-fy", modernise or port an old or off-system design to the Zebra library in Figma, or to replace an old library's components with Zebra's. Figma only: it never writes code (for a coded page from Figma, that's zebra-figma-page-build).
---

# Zebra Figma Rebuild

Takes a design made with an old library (or none) and rebuilds it **in Figma**, in the same file, from the
Zebra Design System: the same screens, layout, content and hierarchy, made only of Zebra components, Zebra
semantic tokens and Zebra text and effect styles. The original stays untouched. After the faithful rebuild,
it proposes improvements and implements the ones the user picks.

It never touches code. `zebra-figma-page-build` goes the other way (Figma → a React story).

Load **figma-use** and **figma-generate-design** before the first `use_figma` call, and pass
`skillNames: "figma-use,figma-generate-design"` on every call.

## How it stays accurate

A component spec is made by reading Figma into a contract, then cross-checking it. A rebuild is the same work
run in both directions, and every step has a script, so the result doesn't depend on judging a picture:

| Step | What happens | Decided by |
|---|---|---|
| **Read** | The source becomes a blueprint: every part, with its measured position, layout, paint and type | `read-source.js`, `scan-dividers.js` |
| **Resolve** | Every value gets a token, every part gets a component, by the system's own rules | `resolve.mjs` over `tokens/`, `spec-brief.mjs` over `specs/`, `patterns/zebra.md` |
| **Write** | The screen is built from the blueprint, through helpers that take names, never values | `helpers.js` |
| **Prove** | The rebuild is read back and measured against the source, then checked against the rules | `parity.js`, `audit.js` |

A picture is the last look, never the source of a value and never the proof of a match.

## Rules

1. **Read before you build.** Nothing is built from a screenshot. Every part comes from the blueprint
   ([references/blueprint.md](references/blueprint.md)), and the blueprint accounts for every text, image,
   line and icon the read returned.
2. **System only.** Every instance is a Zebra library component or a local pattern component built from them.
   Every colour, gap, padding, radius and stroke is bound to a Zebra variable; every text has a Zebra text
   style; every shadow a Zebra effect style. No old-library instances, no old variables, no detached
   instances, no raw values. The only exception is image content (photos, product shots), copied from the
   source.
3. **Tokens by value, then by role.** A token is taken because `resolve.mjs` shows it holds the source's value
   in the screen's mode, and because its role is what the part is. Semantic tokens only, each used for what it
   is made for ([references/tokens.md](references/tokens.md)).
4. **Components by their spec.** A component is placed the way its spec says: props set on purpose, slots
   filled, nothing detached, Usage followed. One shape for the whole screen
   ([references/mapping.md](references/mapping.md)).
5. **Compose, don't hand-draw.** When the library has no component for a block that repeats or that a product
   team would reuse, make a local pattern component from Zebra parts. Never draw a stand-in for a library
   component that exists.
6. **Faithful first.** Same frame sizes, same layout, same content (real copy, not placeholders), same visual
   weight. Differences come only from Zebra's own components and tokens being themselves, and each one is
   written in the blueprint when it is found and listed in the report. Improvements go in recommendations,
   never silently into the rebuild.
7. **Measured, not judged.** A screen is done when `parity.js` and `audit.js` say so. Every finding is fixed,
   or kept with the Zebra component or token that causes it named. Tolerances are never raised and the source
   is never edited.
8. **Every screen.** A section or a frame of screens means every screen in it, in its original arrangement,
   with its annotations carried across.
9. **Ask where it goes**, once, before writing anything: beside the original, a new "Rebuild" section, or an
   existing one.
10. **Published library only.** Builds import by key from the published Zebra library. If the repo's `tokens/`
    is ahead of what's published, use the published name and say so.

## Scripts

| Script | Runs | Does |
|---|---|---|
| `scripts/catalog.mjs` | node | Zebra's published components, icons, variables and styles with keys (cached a day). `--find <word>`; `--keys "<exact names>"` → the `K` map for build calls (misses print close names, same-named sets resolve from `specs/`); `--api "<names>"` → component APIs (props with `#ids`, variant options, default variant, size, exposed instances) over REST, cached |
| `scripts/inventory.js` | use_figma, read | What to rebuild: the screens in a frame or section, what each is made of, existing Rebuild sections |
| `scripts/read-source.js` | use_figma, read | **The blueprint read.** Every visible node: position, layout, sizing, paints with resolved colours, strokes by side, radius, effects, full text settings, instance variants, props and overrides, icon colours, images, modes. Plus `values` (every distinct value, for `resolve.mjs`) and `notRead` (what didn't fit) |
| `../zebra-figma-page-build/scripts/scan-dividers.js` | use_figma, read | Every line that divides a screen, including ones drawn inside instances |
| `scripts/resolve.mjs` | node | A measured value → the Zebra token or text style that holds it, from `tokens/`, in the screen's modes, limited to tokens scoped for that use |
| `scripts/spec-brief.mjs` | node | What a component's spec says about using it: API, slots, internal variations, usage, layout, issues. `--list` shows every spec |
| `../zebra-figma-page-build/scripts/export-images.mjs` | node | PNGs of source and rebuilt screens (REST) |
| `scripts/component-api.js` | use_figma, read | Fallback for `catalog.mjs --api`: same output, read in the target file. Only to verify an import that failed |
| `scripts/place.js` | use_figma, **writes** | Empty target frames beside the source or in a Rebuild section |
| `scripts/helpers.js` | paste into build calls | `inst`, `setProps`, `iconInto`, `icon`, `mode`, `setMode`, `shapeAll`, `frame`, `fill`, `stroke`, `gap`, `pad`, `radius`, `bind`, `effect`, `text`, `imageFrom`, `add`. All take names from `K`, never values |
| `scripts/parity.js` | use_figma, read | **The accuracy gate.** Source against rebuild, by what each renders: every text, image, line, surface and icon, by position, size, colour and type setting |
| `scripts/audit.js` | use_figma, read | **The rules gate.** Anything not from the system, a token used outside its role, mixed shapes, stand-ins, hand-placed layout |
| `scripts/compare.py` | python | Source \| rebuild \| difference, as one image for the last look |

Run the node scripts from the repo root (`export PATH="$HOME/.nvm/versions/node/v24.13.1/bin:$PATH"` if node
isn't found). Scripts with an `INPUT` block: replace the placeholders and pass the whole file as `code`.

## Workflow

### 1. Scope

- From the link take `fileKey` and `node-id` (`1-15353` → `1:15353`). `create_session` once, and run
  `node scripts/catalog.mjs` in the same turn (it refreshes if older than a day; they're independent).
- Run `inventory.js` on the node. It returns the screens (one, or all in the section or frame, in reading
  order), their annotations, what each is made of, and any existing Rebuild sections. Post one line: what will
  be rebuilt ("6 screens of My Printers, plus 3 dialogs").
- Start `export-images.mjs` (1x, into the scratchpad) **in the background** for the last look in step 6.

### 2. Ask where it goes

One AskUserQuestion, per [references/layout.md](references/layout.md). Recommend a new Rebuild section for a
section or several screens, beside the original for one screen.

### 3. Read the source into a blueprint

Follow [references/blueprint.md](references/blueprint.md).

- Run `read-source.js` on every distinct screen, and `scan-dividers.js` on the same ids, in one message.
  States that share a base (a dialog over a page, a hover) share the base's read; read what differs.
- If `notRead` isn't empty, read those ids too. Split a dense screen by region with `originId` set to the
  screen, so positions still line up.
- Write the blueprint: the screen's size, palette mode, size mode and shape first, then one line per part with
  what it measures. Count the texts, images, lines and icons and check each has a line.

### 4. Resolve every line

- **Tokens** ([references/tokens.md](references/tokens.md)): paste the read's `values` into one
  `resolve.mjs` call, with the screen's `--palette` and `--device`. An exact match is the token; several
  matches are settled by role; no match is the nearest in the right role, written down as a difference.
- **Components** ([references/mapping.md](references/mapping.md)): role → `patterns/zebra.md` → component.
  Then one `spec-brief.mjs "<names>"` and one `catalog.mjs --api "<names>"` for all of them. Choose each
  variant and prop from the spec and the source's measurements.
- **Local components:** check the target Rebuild section's Local components row first and reuse what is
  there. Decide the new ones (what repeats, what has no library match) and their properties.
- Finish the blueprint: every value has a token or style, every part a component, a local component or
  layout, and every difference is on its line.
- Collect every name and run `catalog.mjs --keys "<all of them>"` once: that's `K`. A miss means the name
  isn't published: fix it from the close names it prints.

### 5. Place and build

Run `place.js` with the user's choice. Then build from the blueprint, **one mutating call at a time** (never
in parallel):

1. **Local components first**, into the Local components row (layout.md), so screens can use instances.
2. **Each screen**, one call per screen (split a dense screen into two or three calls by region: shell,
   content, overlays). Every call is `const K = {...}` + the whole of `helpers.js` + the build code, appending
   into the target frame by id.
   - Set the screen's modes first with `setMode` when it isn't Light on Desktop.
   - Build in the blueprint's nesting, with auto-layout and the blueprint's sizing (FILL, HUG, FIXED).
   - Set every component property the blueprint lists, and fill real copy through properties.
   - Copy images with `imageFrom`. Place every line as a Divider.
   - End the screen's last call with `shapeAll(screen, "<shape>")`.
3. **Annotations** (stage labels, arrows, notes) at the offset `place.js` returned.

Return the ids you create from every call.

### 6. Prove it

Run the two gates on every rebuilt screen. Both must pass before the report.

1. **Parity:** `parity.js` with every `{ source, rebuild }` pair. Fix what it lists and run it again:
   - `missing-*`: a part in the blueprint didn't get built. Build it.
   - `extra-*`: something the source doesn't have, usually a component's placeholder copy or a default part
     left on. Set the property or turn the part off.
   - `*-moved`, `*-box`, `text-wrap`: layout drift. Fix the gap, padding, sizing or alignment it points at.
   - `text-type`, `*-colour`, `*-fill`, `*-stroke`, `*-radius`: the wrong style or token. Go back to
     `resolve.mjs`.

   A finding may stay only when the blueprint already lists it as a difference and a Zebra component or token
   causes it (Global Header is 56 tall where the source was 52). Stop after three rounds on the same finding
   and report it.
2. **Audit:** `audit.js` on every rebuilt screen and local component (`K` = the map you built with, plus any
   library part a component puts in its own slots, or that a reused local component holds). Local components
   reused from an earlier rebuild go in `allowLocal`. Fix every blocking finding: a foreign instance, raw
   colour, unbound spacing, missing text style, foreign token, or a token used outside its role. The rest are
   warnings: fix them unless there's a reason, and say the reason.
3. **Then look, once.** Export the rebuild at 1x and run `compare.py source.png rebuild.png out.png` for each
   screen. Look for what measuring can't see: an image's crop, the wrong glyph, clipped text, balance. Fix
   what you see and run parity again.

Done means: parity has no finding that isn't a listed difference, the audit is clean, and every screen has
been looked at.

### 7. Report

Short, with node links:

```
Rebuilt <n> screens of <source> into <placement> (<link>).

Made from: <Zebra components used, with counts>. Local components: <name, what it's made of>.
Parity: <screen: n parts measured, n differences kept> for each screen. Audit: clean.

Differences from the original (each one measured)
- Text: <old size/line/weight> → <Zebra style>, <where>
- Colour: <old value> → <token>, <where>
- <part>: <old size or look> → <Zebra component's>
Gaps
- <old part with no Zebra match> → <what was used>
- <component with no spec> → built from its Figma API alone
- <token in tokens/ not yet published> → <published one used>
```

### 8. Recommend, then offer to implement

Follow [references/recommendations.md](references/recommendations.md): up to six specific improvements, then ask
which to implement and whether on a copy (recommended) or in place. Implement the chosen ones under the same
rules, re-run the audit, and report one line per change. Parity doesn't apply to a recommended copy: it
differs from the source on purpose.

## Gotchas

- Page context resets every call; a call may switch pages once. Mutating calls are sequential.
- `importComponentSetByKeyAsync` failing means the component isn't published, or the file can't see the library:
  enable "Zebra Design System" in the file's libraries, or pick a published alternative.
- Text: create it with `text()` from helpers (loads the style's font, applies the style). Editing text inside an
  instance goes through its TEXT property (`setProps`), not `characters`.
- `layoutSizingHorizontal = "FILL"` only after the node is in an auto-layout parent (`add()` does this).
- Instances keep the component's own size; set FILL on them when the source stretches them. Never set an
  instance's vertical sizing to HUG when its component has a fixed height (list rows, headers): it collapses to
  its content. Pass only the horizontal sizing to `add()` for those.
- Slots: append into the SLOT node inside the instance; don't detach. Content in a nested instance's slot can't be
  bound to the outer component's properties ("Cannot set component property references on instance sublayer"):
  leave it unbound and override text, images and visibility on each instance instead.
- Slot content fails silently: `insertChild` does nothing (use `appendChild`), and a hidden child is dropped. Never
  hide optional parts inside a local component's slot; add them on the instances that need them.
- A Button placed in a slot keeps "Button" as its text whatever its Label property says. Set its TEXT node too.
- Dividers added before their row was sized can render at the old width though the node reports the new one.
  Resize them (fixed, then back to FILL) and check the export.
- Some library parts pin a palette mode (Global Header and Navigation Rail are locked to Dark). On a light design,
  set them to Light with `mode(instance, "Light")`, or they render dark.
- A part with no visibility property (Navigation Rail's Navigation Header) is hidden with a layer override
  (`node.visible = false` on the nested layer), never by detaching.
- A failed call is rolled back as a whole, but check the canvas before retrying anyway.
- Big screens fail as one call: split by region, and return ids so a failed call can be retried alone.
