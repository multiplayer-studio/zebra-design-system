# Suggestion Chip

> Fires an action when pressed: a suggested prompt in a Companion conversation, an action Companion suggests, or a quick task. Action has 3 options, and its square corner shows where the action comes from. You author the label and can swap or hide the leading icon. Use Assist Chip for a contextual action outside Companion, and Filter Chip to narrow content.

**Implementations:** `@zebra-design-system/react-baseui` · `@zebra-design-system/web-components` · `@zebra-design-system/zeta-web` (`<zeta-suggestion-chip>`)

## API

| Prop | Type | Default | Values | Notes |
|---|---|---|---|---|
| `label` | string | `Suggested prompt/action` |  |  |
| `showLeadingIcon` | boolean | `true` |  |  |
| `action` | enum | `prompt` | `prompt` `suggestion` `utility` |  |
| `state` | enum | `default` | `default` `hover` `pressed` `focus` | Interaction states in code, not a property (Behavior, Hover and pressed). |
| `disabled` | boolean | `false` |  |  |

## When and how to use

### Do

- Use prompt for words the person will send, and suggestion for something Companion offers to do.
- Keep the label short. A long label is cut.

### Don't

- Don't use it for a choice that stays on. That is a filter chip.
- Don't mix actions in one row without a reason. The corner tells people who is speaking.

## States

| State | Trigger | What changes |
|---|---|---|
| default | — |  |
| hover | Pointer over the chip |  |
| pressed | Click or tap |  |
| focus | Keyboard focus |  |
| disabled | disabled set to true |  |

## Behaviour

- **Action** — The chip is a button, never a toggle. Pressing it fires the action once. What happens next belongs to the app.
- **Corner** — The square corner shows where the action comes from. Prompt has none top right, because the words become the person's message. Suggestion has none bottom left, because the action is Companion's. Utility is rounded all round.
- **Motion** — Code only. Fill and border ease over 0.2s, ease-in-out. Off under reduced motion. No motion token.
- **Overflow** — Code only. The label stays on one line and is cut with an ellipsis when the chip runs out of room.
- **Group** — Code only. A row of chips sits in a group with a label.
- **Hover and pressed** — Figma only as variants. In code they are CSS states, not properties.
- **Coverage** — 15 variants are built. disabled appears only with State=default.

## Content

| Part | Kind | Guidance |
|---|---|---|
| Label | text property | Plain text set per instance. One line. |
| Leading Icon | nested Icon, toggled by Show Leading Icon | An Icon at Size=medium, shipped as Info. Swap the glyph through the Icon's own Name property. It takes the label colour. |

## Layout & theming

| Property | Sizing | Guidance |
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

## Accessibility

- The chip is a button. Its label is its name.
- Enter or Space fires the action. There is no selected state to announce.
- A row of chips sits in a group with a label, and each chip is reached by Tab.
- The focus ring is drawn outside the chip, so check a scrolling row does not clip it.
- The leading icon is decorative. Meaning must be in the label.
- The chip is control/lg tall, above the minimum touch target.
- Disabled chips rely on fill and text colour alone. Check both against the surface behind them.

---
*Generated from `specs/suggestion-chip` — do not edit by hand. Theming: put `mode-dark`, `ext-companion` or `bp-*` classes on any ancestor (Zeta Web uses `data-theme`/`data-brand` attributes instead).*
