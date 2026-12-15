# The blueprint: the source, read like a spec

A component spec is a Figma component read into a contract: structure, tokens by name, intent, and a list of
what doesn't add up. A rebuild needs the same thing for a screen before anything is drawn. That contract is the
**blueprint**. The screen is built from it and checked against it. Nothing is built from a picture.

| The spec extractor does | The rebuild does the same for a screen |
|---|---|
| Reads the default variant's full tree: box, layout, position, paint, text, instances | `read-source.js` reads every visible node of the screen the same way |
| Records every other variant as what changed | Screens that share a base (a dialog over a page, a hover) are read once, then only what differs |
| Names every value as a token, and lists a value with no token as a gap | Every source value resolves to a Zebra token; one with no exact token is a **difference** to report |
| Copies intent from the metadata frame, word for word | Copies the screen's words, annotations and notes, word for word |
| Cross-checks its sources and lists every mismatch as an issue | `parity.js` measures the rebuild against the source and lists every mismatch |
| Stores no screenshots: a picture only shows what a variant happens to reveal | Pictures are a last look. They never decide a value |

## What the read gives you

`read-source.js` returns, for each node, only what isn't the default, so a missing key is a fact.

| Read | What it tells the build |
|---|---|
| `at` position and size from the screen's corner | where the part sits and how big it is. The same numbers `parity.js` checks later |
| `l` direction, gap, padding, alignment · `free` | the auto-layout to make. `free` means the source placed children by hand: work out the row or column they form |
| `sz` FILL / HUG / FIXED | how the part grows. A stretched part is FILL in the rebuild, not a fixed width that happens to match |
| `abs`, constraints | it floats: an overlay, a badge, a scrim. Everything else goes in the flow |
| `fill`, `stroke` with weight, sides, alignment | each paint with its resolved colour. A stroke on one side is a line (see Lines) |
| `r`, `fx`, `op` | radius per corner, shadow, opacity |
| text: words, style, `f` size/line/weight, alignment, resize mode, line limit, `mix` | the exact type setting and how the text wraps or truncates |
| instance: component, variant, `p` properties, `ov` overrides | what the old part was set to, and what was changed on it by hand |
| `icon` with its colours | a glyph to map by meaning, and the colour it is really painted (region fills included) |
| `image` | a picture to copy with `imageFrom` |
| `modes` | variable modes pinned on the node (a dark header on a light page) |
| `hid` | hidden layers exist here. They are not rebuilt |
| `values` | every distinct colour, number and type setting, counted: the input for `resolve.mjs` |
| `notRead` | what the budget cut off. Read those ids too. A blueprint with anything left here is not finished |

Read every distinct screen in full. Screens that differ only by a state or an overlay share one read of the
base, then a read of what differs. Pass `summarise` with the names of parts that are already Zebra components,
so they come back as one line with their variant, properties and overrides.

## Things a picture hides, that the read shows

- **Overrides.** An instance named for one flavour may be repainted. `ov` lists the fields changed by hand
  (`fills`, `characters`, `visible`). Build what is painted, not what the layer is named.
- **Icon colour.** A glyph's colour sits on its vector regions. The read reports it; `node.fills` alone would
  say "mixed".
- **One-sided strokes.** A header with a bottom border and a rail with a right border are lines. They show in
  `stroke` as `bottom` or `right`. Run `scan-dividers.js` too: it also finds lines drawn inside instances.
- **Sizing.** Two screenshots look the same whether a card is 320 wide or fills its column. `sz` says which.
- **Mixed text.** One text node with a bold word in it comes back as `mix` runs. Keep the runs.
- **Truncation.** `lines` says the source cuts the text off. Without it the rebuild wraps and pushes the
  layout down.
- **Hidden layers.** Old files keep states as hidden layers. They are counted, not rebuilt. If the user wants a
  hidden state, they name it and it is read as its own screen.

## Writing the blueprint

Keep it in your working notes, one block per screen, top to bottom, in the screen's own nesting. Each line is
one part with both halves: what the source measures, and what it becomes.

```
My Printers · 1440×900 · palette Light · size Desktop · shape rounded
  fill #ffffff → surface/section

  Header · 0,0 1440×56 · H, FILL×FIXED
    → Global Header (Rounded=true; PlatformName "Zebra Nucleus Connector"; SearchBar off)
    difference: source is 52 tall, Global Header is 56

  Body · 0,56 1440×844 · H gap 0, FILL×FILL
    Rail · 0,56 240×844 → Navigation Rail (Expanded=true), mode Light
      difference: source is 240 wide, the rail is 200
    line · right of rail, vertical, #e0e3e9 → Divider (vertical), FILL
    Page · V gap 24 → space/xl · pad 32 → space/2xl · FILL×FILL
      "My Printers" 32/36 Regular #0c0d0e → heading/large, foreground/primary
      Printer row ×6 · H gap 16 → space/lg · 1136×72 → Printer Card (local)
```

Rules for the blueprint:

1. **Every part has a line.** A part with no line gets dropped. Count the texts, images, lines and icons the
   read returned and check the blueprint accounts for each.
2. **Every value has an arrow.** The left is measured (a hex, a number, a type setting). The right is a token
   or a style name. No value crosses to the build as a number.
3. **Differences are written down as they are found**, on the line they belong to: a value with no exact
   token, a component whose own size differs, a part the library has no component for. This list becomes the
   report. A difference that isn't written here is a bug in the rebuild, not a difference.
4. **The screen's settings come first:** its size, palette mode, size mode and shape. They decide how every
   token under them resolves ([tokens.md](tokens.md)) and which variant every component takes
   ([mapping.md](mapping.md)).
5. **Copy is copied.** Real words, as written, including the odd ones. Placeholder copy from a Zebra component
   ("Label", "Button") is a defect: `parity.js` lists it as `extra-text`.

## The blueprint is also the check

`parity.js` reads the source and the rebuild and compares what each renders: every text, image, line, surface
and icon, by position, size, colour and type setting. It is the cross-check step of the spec extractor, pointed
at a screen. A finding is closed one of two ways:

- **Fix the rebuild**, when the build drifted from the blueprint.
- **Keep it and name it**, when the blueprint already lists it as a difference and the cause is a Zebra
  component looking like itself. Name the component in the report.

Never raise a tolerance, and never edit the source, to make a screen pass.
