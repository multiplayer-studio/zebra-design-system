# Token rules for a rebuild

The old file's variables come from other collections. None of them cross over. Every value in the rebuild is
bound to a published Zebra variable or style, chosen by these rules. They are the system's own rules
(DESIGN.md §1 and §3, patterns 08), applied inside Figma. `audit.js` checks them.

## 1. Set the screen's modes first

A token has a different value in each mode, so the screen's modes are decided before any value is matched.
Set them on the screen frame with `setMode` (helpers.js), then resolve every value in those modes.

| Collection | Modes | Decide from |
|---|---|---|
| `palette` | Light, Dark, AAA Light, AAA Dark | the source's page background: light or dark |
| `size` | Desktop, Mobile, Tablet, Gloved, Condensed | the device the frame is drawn for (its width, and what the source says) |
| `typography` | Desktop, Tablet, Mobile, Gloved, Condensed | the same device as `size` |

An extension (`companion`) is set the same way when the source is that brand. Light on Desktop is the default
and needs no call. A part that is dark on a light screen (a header, a rail) gets its own mode on that part, not
a dark token picked by hand.

## 2. Resolve by value, then choose by role

For every colour, number and type setting in the blueprint, run `resolve.mjs` with the screen's modes:

```
node .claude/skills/zebra-figma-rebuild/scripts/resolve.mjs --palette Light --device Desktop \
  --fill "#ffffff,#f3f6fa" --text "#0c0d0e" --stroke "#ced2db" --gap "16,24" --radius "4" --weight "1" --type "14/20/Medium"
```

It reads `tokens/`, so a match is by value, not by eye, and it only offers tokens whose Figma scope allows
that use.

- **One `=` row:** that is the token.
- **Several `=` rows:** the value doesn't decide it. The role does. Take the token whose description says what
  this part is: a card's background is `surface/card`, a dialog's is `surface/overlay`, the white behind a
  page's content is `surface/section`. Never pick by which name sounds closest to the layer's name.
- **No `=` row:** no token holds that value. Take the nearest one **with the right role** and write the
  change in the blueprint as a difference. Never bind a token from another role because its value is closer.
- **"Not for this use":** the same colour exists on a token made for something else. That is the usual wrong
  pick. Leave it.

## 3. Roles

| The part | Family | Notes |
|---|---|---|
| Page, section, card, overlay backgrounds | `surface/*` | surfaces form a ladder: a container on another takes a different step (patterns 8.6) |
| Text and icons | `foreground/*` | on a coloured fill, the fill's own partner: `foreground/on-strong`, or the family's `foreground` (patterns 8.2) |
| Borders and drawn lines | `border/*` | the edge of something you can press is stronger than a divider (patterns 8.7) |
| Anything pressed | `interactive/<flavour>/<part>/<state>` | only on hand-composed controls. A library component already carries these |
| Status messages and badges | `feedback/<status>/*` | status colours mean status, never decoration (patterns 8.5) |
| Selected rows and items | `selection/*` | with a mark that isn't colour (patterns 8.19) |
| Dimming behind a dialog | `overlay/scrim` | use the Scrim component where there is one |
| Gaps and padding | `space/*` | the layout roles `page`, `section`, `card`, `gutter` where the part is that thing |
| Corners | `radius/*` | from the screen's shape, see mapping.md |
| Line weight | `stroke/*` | |
| Control and icon sizes | `control/*` | |
| Shadows | effect styles | `catalog.mjs --find Shadow` |
| Text | text styles | below |

Hard rules, each checked by the audit:

1. **Semantic layer only.** `palette/*` and `primitives/*` are never bound directly (`non-semantic`).
2. **A token is used for what it is made for.** A surface colour is never text, a border colour is never a
   frame's fill, a radius token is never a gap (`wrong-role`, from the variable's Figma scopes).
3. **Colours are used in their pairs.** A fill and the text on it come from the same family.
4. **No raw values.** No unbound colour, gap, padding, radius or stroke weight; no text without a style; no
   shadow without a style (`raw-color`, `unbound-spacing`, `text-style`, `effect`).
5. **No foreign tokens.** Nothing from the old library's collections, and no local variables
   (`foreign-token`).
6. **Don't recolour a library component.** Its tokens are already bound, per state. A colour override on an
   instance is allowed only to show a state the component has no variant for. It is bound to a token and
   listed in the report.
7. **No opacity for colour.** A dimmed or disabled look is a token or a component state, not layer opacity
   (`opacity`).

## 4. Spacing

Resolve each gap and padding to its exact `space/*` step. When the source sits between two steps, take the one
that keeps the source's alignment, and write it down. Then check the result against the spacing steps in
`patterns/compositions/spacing.md`: the same relationship takes the same step across the screen, the space
inside a container is never smaller than the space between the items it holds, and a weaker relationship
never gets a smaller step than a stronger one. A source that breaks those is rebuilt as drawn; the fix goes in
recommendations.

## 5. Text

Every text node gets a Zebra text style and a `foreground/*` colour (or its component's own).

1. Read the size, line height and weight from the blueprint. Resolve with `--type "size/line/weight"`.
2. An exact match is the style. Where two styles share a size and weight (`label/large` and `body/medium`
   differ by weight; `title/small` and `label/small` don't), the role decides: a control's label is `label`,
   running text is `body`, a heading over content is `title` or `heading`.
3. No exact match: take the nearest style within the text's role, and list the old and new setting as a
   difference. Never snap silently.
4. A text with several runs (`mix`) keeps its runs: one text node, each run in its own style or colour.
5. Keep the source's alignment, resize mode and line limit, so the text wraps and truncates the same way.

## 6. Published names

A build can only bind what is published. `resolve.mjs` reads the repo's `tokens/`, which can be ahead of the
library. `catalog.mjs --keys` is the check: a name it can't find is not published yet. Use the published token
it replaces, say so in the report, and tell the user the rebuild can be re-pointed after the library is
published.
