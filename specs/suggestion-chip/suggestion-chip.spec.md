# Suggestion Chip

Fires an action when pressed: a suggested prompt in a Companion conversation, an action Companion suggests, or a quick task. Action has 3 options, and its square corner shows where the action comes from. You author the label and can swap or hide the leading icon. Use Assist Chip for a contextual action outside Companion, and Filter Chip to narrow content.

Source: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=5122-2783 (page "Chips", Companion branch) · component set `9425:908` · extracted 2026-12-10 · 15 variants · default `Action=prompt, State=default, disabled=false`

Values are token names; they resolve in [tokens/](../../tokens/). Literals are measurements (suffixed Px) and the exceptions in Issues.

> **No blockers, 6 warnings.** The set was edited after its metadata was written, so the two disagree on focus and borders. See [Issues](#issues).

## API

| Prop | Type | Values | Default | Controls |
|---|---|---|---|---|
| `label` | string | | `Suggested prompt/action` | label |
| `showLeadingIcon` | boolean | true, false | `true` | icon |
| `action` | enum | `prompt`, `suggestion`, `utility` | `prompt` | fill, border, radius, label, icon |
| `state` | enum (interaction) | `default`, `hover`, `pressed`, `focus` | `default` | fill, border |
| `disabled` | boolean | true, false | `false` | fill, border, label, icon |

**label**: "The action in a few words. A short question or noun phrase for a prompt, a verb for a suggestion or utility."

**showLeadingIcon**: true: "Shows the icon before the label." · false: "Label only."

**action**: prompt: "A suggested prompt in a Companion conversation. Pressing it sends the words as the person's own message." · suggestion: "An action Companion suggests, on a dark overlay." · utility: "A quick task, on a dark overlay."

**state**: default: "At rest." · hover: "Pointer over the chip." · pressed: "During a click or tap." · focus: "Keyboard focus."

**disabled**: false: "The usual case." · true: "The action is unavailable."

## Internal variations & content inputs

- **Leading icon**: the nested Icon's own Name swap, any glyph in `packages/icons`, default `info`. Not a chip property in Figma.

## Anatomy

1. **Chip** — The button. It carries the fill, the border and the square corner. Horizontal, centred, padding space/lg on the left and space/xl on the right, gap space/none. Hugs its width; control/lg tall. Measured 240Px by 48Px.
2. **Leading Icon** (showLeadingIcon) — The optional glyph before the label. Icon Size=medium, sized control/icon-md, the `info` glyph. Painted with the label's variable.
3. **Label** — The action in a few words, and the only text the chip takes. body/small, in a frame padded space/sm on the left and space/md on the right.

## Variants

| action | state | disabled | fill | border | label and icon |
|---|---|---|---|---|---|
| prompt | default | false | surface/subtle | gradient surface/gradient/start to surface/gradient/end | foreground/primary |
| prompt | hover | false | surface/subtle | border/gradient/end | foreground/primary |
| prompt | pressed | false | interactive/neutral/background/pressed | border/gradient/start | foreground/primary |
| prompt | focus | false | surface/subtle | border/focus | foreground/primary |
| prompt | default | true | interactive/neutral/background/disabled | none | foreground/disabled |
| suggestion | default | false | interactive/inverse/background/default | gradient surface/gradient/start to surface/gradient/end | interactive/inverse/foreground/default |
| suggestion | hover | false | interactive/inverse/background/default | border/gradient/end | interactive/inverse/foreground/default |
| suggestion | pressed | false | interactive/inverse/background/pressed | border/gradient/start | interactive/inverse/foreground/default |
| suggestion | focus | false | interactive/inverse/background/default | border/focus | interactive/inverse/foreground/default |
| suggestion | default | true | interactive/neutral/background/disabled | none | foreground/disabled |
| utility | default | false | interactive/inverse/background/default | none | interactive/inverse/foreground/default |
| utility | hover | false | interactive/inverse/background/default | none | interactive/inverse/foreground/default |
| utility | pressed | false | interactive/inverse/background/pressed | none | interactive/inverse/foreground/default |
| utility | focus | false | interactive/inverse/background/default | border/focus | interactive/inverse/foreground/default |
| utility | default | true | interactive/neutral/background/disabled | none | foreground/disabled |

The border is drawn inside, at a raw weight of 2 (see Issues). The gradient runs on a diagonal from the bottom left.

| action | radius |
|---|---|
| prompt | radius/xl; top right radius/none |
| suggestion | radius/xl; bottom left radius/none |
| utility | radius/xl |

15 of 24 combinations are built: disabled=true only with state=default.

## Subcomponents

Dependencies drawn from the library: [Icon](../icon/icon.spec.md).

## Tokens & theming

- **color**: surface/subtle, surface/gradient/start, surface/gradient/end, border/gradient/start, border/gradient/end, border/focus, interactive/neutral/background/pressed, interactive/neutral/background/disabled, interactive/inverse/background/default, interactive/inverse/background/pressed, interactive/inverse/foreground/default, foreground/primary, foreground/disabled
- **dimension**: space/none, space/sm, space/md, space/lg, space/xl, radius/none, radius/xl, control/lg, control/icon-md
- **typography**: body/small
- **glyphs**: `info`. The icon is a font glyph in the rounded family and takes currentColor. info exists in packages/icons/codepoints.json and is not retired.
- **theme axes**: companion extension of palette (Light, Dark, AAA Light, AAA Dark), size (Desktop, Mobile, Tablet, Gloved, Condensed), typography (same modes as size).

## States, behavior & motion

Copied from the metadata frame as written. Where it disagrees with the variants, the Variants table above is what Figma draws (see Issues).

| State | Trigger | Duration | What changes |
|---|---|---|---|
| default | — | — | Prompt: surface/subtle behind a gradient border, border/gradient/start to border/gradient/end. Suggestion: interactive/inverse/background/default behind the same border. Utility: the same fill with no border. |
| hover | Pointer over the chip | 0.2s | The border becomes interactive/primary/border/default. The fill stays. Utility does not change. |
| pressed | Click or tap | 0.2s | The fill moves to interactive/neutral/background/pressed on prompt and interactive/inverse/background/pressed on the others. The border stays flat. |
| focus | Keyboard focus | — | A focus/outline ring appears outside the chip. Nothing else changes. |
| disabled | disabled set to true | — | The fill becomes interactive/neutral/background/disabled, the label and icon foreground/disabled, and the border is removed. All three actions look the same. |

| Type | Description |
|---|---|
| Action | The chip is a button, never a toggle. Pressing it fires the action once. What happens next belongs to the app. |
| Corner | The square corner shows where the action comes from. Prompt has none top right, because the words become the person's message. Suggestion has none bottom left, because the action is Companion's. Utility is rounded all round. |
| Motion | Code only. Fill and border ease over 0.2s, ease-in-out. Off under reduced motion. No motion token. |
| Overflow | Code only. The label stays on one line and is cut with an ellipsis when the chip runs out of room. |
| Group | Code only. A row of chips sits in a group with a label. |
| Hover and pressed | Figma only as variants. In code they are CSS states, not properties. |
| Coverage | 15 variants are built. disabled appears only with State=default. |

## Content & slots

| Property | Type | Description |
|---|---|---|
| Label | text property | Plain text set per instance. One line. |
| Leading Icon | nested Icon, toggled by Show Leading Icon | An Icon at Size=medium, shipped as Info. Swap the glyph through the Icon's own Name property. It takes the label colour. |

## Usage (do / don't)

- **Do**: Use prompt for words the person will send, and suggestion for something Companion offers to do.
- **Do**: Keep the label short. A long label is cut.
- **Don't**: Don't use it for a choice that stays on. That is a filter chip.
- **Don't**: Don't mix actions in one row without a reason. The corner tells people who is speaking.

## Accessibility

- The chip is a button. Its label is its name.
- Enter or Space fires the action. There is no selected state to announce.
- A row of chips sits in a group with a label, and each chip is reached by Tab.
- The focus ring is drawn outside the chip, so check a scrolling row does not clip it.
- The leading icon is decorative. Meaning must be in the label.
- The chip is control/lg tall, above the minimum touch target.
- Disabled chips rely on fill and text colour alone. Check both against the surface behind them.

## Layout & theming intents

| Property | Type | Description |
|---|---|---|
| Size | Hug | Hugs its label. control/lg tall in every state. |
| Padding | Fixed | space/lg before the icon, and space/sm between the icon and the label. Figma only: space/xl on the chip and space/md on the label frame make the space after the label, which code writes as one value. |
| Radius | Per Action | radius/xl, with radius/none on the top right for prompt and the bottom left for suggestion. |
| Fill | Per Action and State | surface/subtle on prompt, interactive/inverse/background/default on suggestion and utility. States & Triggers lists pressed and disabled. |
| Border | Per Action and State | stroke/thick, drawn inside. A gradient at rest and focus, interactive/primary/border/default on hover and pressed. None on utility or when disabled. |
| Label | Theming | body/small. foreground/primary on prompt, interactive/inverse/foreground/default on the others, foreground/disabled when disabled. |
| Leading icon | Fixed | Icon at Size=medium, bound to control/icon-md. |
| Focus ring | Figma only | A separate frame 4 outside the chip, stroke/thick in focus/outline. Its corner radius has no variable. In code it is an outline with a 2px offset. |
| Modes | Theming | Takes the theme around it. Made for the Companion theme. |

## Visual reference

No images are stored. Each link opens the node in Figma.

- [Page](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=5122-2783) · [Board](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9424-1173) · [Component set](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-908) · [Metadata](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9427-705)
- prompt: [default](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-800) · [hover](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-807) · [pressed](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-814) · [focus](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-821) · [disabled](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-829)
- suggestion: [default](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-836) · [hover](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-843) · [pressed](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-850) · [focus](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-857) · [disabled](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-865)
- utility: [default](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-872) · [hover](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-879) · [pressed](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-886) · [focus](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-893) · [disabled](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9425-901)

## Issues

- **warn** (States metadata vs variants (focus)): Metadata says a focus/outline ring appears outside the chip and nothing else changes. The focus variants have no ring: their inside border becomes border/focus, which replaces the gradient, and utility gains a border it does not have at rest.
- **warn** (Layout metadata vs variants (focus ring)): Metadata describes a separate Focus Ring frame. No variant holds one.
- **warn** (States metadata vs variants (hover, pressed)): Metadata says the hover and pressed border is interactive/primary/border/default. The variants bind border/gradient/end on hover and border/gradient/start on pressed.
- **warn** (States metadata vs variants (rest border)): Metadata names the gradient border/gradient/start to border/gradient/end. The variants bind surface/gradient/start and surface/gradient/end on its stops.
- **warn** (Layout metadata vs variants (stroke weight)): Metadata says the border is stroke/thick. The stroke weight is a raw 2 on every variant that has a border, bound to no variable.
- **warn** (Layout metadata vs variants (gradient direction)): The gradient runs on a diagonal, from the bottom left. Metadata does not give a direction.
- **note** (Accessibility metadata vs variants): Metadata says the focus ring is drawn outside the chip. In the variants it is the inside border.
- **note** (gaps): The space after the label is split across two frames, space/xl on the chip and space/md on the label frame, because no single variable gives it. Measured 28Px from the label's text to the edge.
- **note** (Behavior metadata): Motion, overflow and grouping are described as code only. Figma has no property or variant for them.
- **note** (coverage): disabled=true is built only with State=default. Hover, pressed and focus are variants in Figma and interaction states in code.
- **note** (Icon): The leading icon is a font glyph and takes currentColor. Figma paints the glyph with the same variable as the label on every variant.
