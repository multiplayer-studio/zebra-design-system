# Companion Prompt

> Collects a typed or spoken message for Companion at the foot of the screen, edge to edge. State has 8 options that follow the conversation, from an empty field to typing, a reply in progress and voice capture. You author the placeholder and an optional helper line. Use Ambient Prompt to talk to Companion over other content, and Message Input for messages between people.

**Implementations:** `@zebra-design-system/react-baseui` · `@zebra-design-system/web-components` · `@zebra-design-system/zeta-web` (`<zeta-companion-prompt>`)

## API

| Prop | Type | Default | Values | Notes |
|---|---|---|---|---|
| `state` | enum | `default` | `default` `active` `typing` `multiline` `stop` `listening` `active-listening` `transcribing` |  |
| `showHelperText` | boolean | `true` |  |  |
| `helperText` | string | `Companion is an AI system. Please verify all critical information with your supervisor` |  |  |

## When and how to use

### Do

- Dock it to the foot of the screen, edge to edge.
- Keep one prompt per screen.

### Don't

- Don't use it for messaging people. Use Message Input.
- Don't put it in a card or give it a border or radius.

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

## Accessibility

- The root is a named group.
- Every button is an icon with a name. The name changes with state: send, stop, confirm.
- Voice steps are announced through a polite live region. The visible label and wave are hidden from assistive tech.
- The helper line is plain text, read after the controls.
- Every string can be replaced by the product.

---
*Generated from `specs/companion-prompt` — do not edit by hand. Theming: put `mode-dark`, `ext-companion` or `bp-*` classes on any ancestor (Zeta Web uses `data-theme`/`data-brand` attributes instead).*
