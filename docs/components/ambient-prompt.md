# Ambient Prompt

> Lets a person talk or type to Companion over whatever is on screen, from a bar of round buttons at the foot of the screen. State has 7 options covering rest, typing, review, voice, a live session, reasoning and closed. You author the placeholder and the two reasoning lines. It is locked to the Companion theme, Dark and Gloved size unless overwritten. Use Companion Prompt for a typed conversation on its own screen.

**Implementations:** `@zebra-design-system/react-baseui` · `@zebra-design-system/web-components` · `@zebra-design-system/zeta-web` (`<zeta-ambient-prompt>`)

## API

| Prop | Type | Default | Values | Notes |
|---|---|---|---|---|
| `state` | enum | `default` | `default` `typing` `review` `listening` `live` `reasoning` `closed` |  |
| `mediaActions` | boolean | `true` |  |  |

## When and how to use

### Do

- Dock it to the foot of the screen, over the content.
- Darken the content behind the field so the text reads.

### Don't

- Don't restyle it for light mode. It is always dark.
- Don't give the field a surface or border.

## States

| State | Trigger | What changes |
|---|---|---|
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |

## Behaviour

- [object Object]
- [object Object]
- [object Object]
- [object Object]
- [object Object]
- [object Object]
- [object Object]
- [object Object]
- [object Object]
- [object Object]

## Content

| Part | Kind | Guidance |
|---|---|---|
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |

## Layout & theming

| Property | Sizing | Guidance |
|---|---|---|
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |

## Accessibility

- The root is a named group.
- Every button is an icon with a name. Close is named for what it does: close, cancel voice, stop.
- Voice steps and the reasoning lines are announced through a polite live region. The visible copies are hidden from assistive tech.
- Buttons are 64 and 56 in Gloved size mode.

---
*Generated from `specs/ambient-prompt` — do not edit by hand. Theming: put `mode-dark`, `ext-companion` or `bp-*` classes on any ancestor (Zeta Web uses `data-theme`/`data-brand` attributes instead).*
