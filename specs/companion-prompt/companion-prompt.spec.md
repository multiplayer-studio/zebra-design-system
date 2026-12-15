# Companion Prompt

Collects a typed or spoken message for Companion at the foot of the screen, edge to edge. State has 8 options that follow the conversation, from an empty field to typing, a reply in progress and voice capture. You author the placeholder and an optional helper line. Use Ambient Prompt to talk to Companion over other content, and Message Input for messages between people.

Source: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=6649-196 (page "Message Prompt", Companion branch) · extracted 2026-12-10

Values are token names; they resolve in [tokens/](../../tokens/). Literals are measurements (suffixed Px) and the exceptions in Issues.

## API

| Prop | Type | Values | Default | Controls |
|---|---|---|---|---|
| state | enum | default, active, typing, multiline, stop, listening, active-listening, transcribing | default | variant |
| showHelperText | boolean |  | true | helper |
| helperText | string |  | "Companion is an AI system. P…" | helper |

- **state default**: Empty and not focused.
- **state active**: Focused with nothing typed.
- **state typing**: Text on one line, ready to send.
- **state multiline**: Text that wraps onto more lines.
- **state stop**: Companion is answering.
- **state listening**: Voice capture is open.
- **state active-listening**: Speech is being heard.
- **state transcribing**: Speech is being turned into text.
- **showHelperText true**: Shows the helper line under the controls.
- **showHelperText false**: No helper line. The prompt is shorter.
- **helperText**: The words of the helper line.

## Internal variations & content inputs

**Placeholder** (field). Not a Figma property unless listed above. Samples: "Okay Zebra...".

**Value** (field). Not a Figma property unless listed above. Samples: "What is", "Help analyze the recent trend in my sales and outl…".

**Label** (status). Not a Figma property unless listed above. Samples: "Listening...", "Transcribing...".

## Anatomy

1. **Field** (default, active, typing, multiline, stop) — The Companion mark, then the text. No border or surface of its own. Horizontal, gap space/3xs, padding space/md, fills width, minimum height control/lg.
   - **Mark** (default, stop): the `companion` glyph, Icon Size=medium, sized control/icon-md.
   - **Text**: body/medium, with space/3xs at the sides. The placeholder is foreground/disabled, a value is foreground/primary.
2. **Controls** — Add on the left. Microphone and send, stop or confirm on the right. Horizontal, space-between, centred.
   - **Leading**: Icon Button Size=large, Shape=full, Flavour=text. `add`, or `close` in listening, active-listening and transcribing.
   - **Status** (listening, active-listening, transcribing): the label in the body/medium font variables on foreground/secondary, then Prompt Wave in active-listening, space/2xs apart.
   - **Trailing**: gap space/2xs. Microphone (`microphone`, Flavour=text-gradient) in the five field states. Send (`arrow-up`) is Flavour=text-gradient in active and Flavour=gradient in typing and multiline. Stop (`stop-circle`, gradient) in stop. Confirm (`check-mark`, gradient) in the three voice states. All are Icon Button Size=large, Shape=full.
3. **Helper text** (showHelperText) — Optional line under the controls. The body/xsmall font variables on foreground/disabled, centred, with space/2xs above and below.

Root: vertical, padding space/lg, fill surface/subtle. The field and controls sit in a core column, gap space/md. Measured 402Px wide, which is Figma only; hugs its height with a raw minimum of 140Px.

## Variants

| state | field | leading | status | trailing | measuredHeightPx |
|---|---|---|---|---|---|
| default (base) | mark, placeholder | add |  | microphone | 180Px |
| active | placeholder | add |  | microphone, send Flavour=text-gradient | 180Px |
| typing | value | add |  | microphone, send Flavour=gradient | 180Px |
| multiline | value on two lines | add |  | microphone, send Flavour=gradient | 204Px |
| stop | mark, placeholder | add |  | microphone, stop | 180Px |
| listening | removed | close | Listening... | confirm | 140Px |
| active-listening | removed | close | Listening..., Prompt Wave | confirm | 140Px |
| transcribing | removed | close | Transcribing... | confirm | 140Px |

Heights are measured with the helper line on.

## Subcomponents

**Prompt Wave** (one variant, Prompt=companion). 15 bars in a row, gap space/3xs, row height control/xs. Each bar is space/3xs wide, radius/pill, foreground/secondary, at one of three sample heights (measured 7Px, 11Px, 17Px in a 24Px row), which are a still of the motion. It has no metadata frame.

Dependencies drawn from the library: Icon Button, Icon.

## Tokens & theming

- **color**: surface/subtle, foreground/primary, foreground/secondary, foreground/disabled
- **dimension**: space/3xs, space/2xs, space/md, space/lg, control/xs, control/lg, control/icon-md, radius/md, radius/pill
- **typography**: body/medium, body/xsmall
- **glyphs**: `companion`, `add`, `close`, `microphone`, `arrow-up`, `stop-circle`, `check-mark`. All icons are font glyphs in the rounded family and take currentColor from their Icon Button. All exist in packages/icons/codepoints.json and none is retired.
- **theme axes**: companion extension of palette (Light, Dark, AAA Light, AAA Dark), size (Desktop, Mobile, Tablet, Gloved, Condensed), typography (same modes as size).

## States, behavior & motion

| State | Trigger | Duration | What changes |
|---|---|---|---|
| default | Empty, not focused | — | Companion mark, placeholder at foreground/disabled, add and microphone. |
| active | Field focused, empty | — | The mark leaves. Send appears, not filled. |
| typing | Text on one line | — | Text at foreground/primary. Send takes the gradient flavour. |
| multiline | Text wraps | — | The field grows to 8 lines, then scrolls. |
| stop | A reply is in progress | Until the app clears it | Stop replaces send. |
| listening | Microphone pressed | Until confirm or cancel | The field leaves. Close, the label and confirm show. |
| active-listening | The app reports speech | While speech is heard | The Prompt Wave shows beside the label. |
| transcribing | Confirm pressed | Until the app ends it | The label reads Transcribing. |

| Type | Description |
|---|---|
| Motion | No transition between states. Padding and gaps ease over 0.2s when the keyboard opens. No motion token. |
| Wave motion | The bars mimic the sound pattern being dictated. 15 bars scale between 0.45 and 1.35 over 1.1s, ease-in-out, each 0.09s after the last. Still under reduced motion. No motion token. |
| Height | One height in every state. Only a growing field or the helper line makes it taller. |
| Focus | No outline and no surface change. The caret, the mark leaving and send appearing show it. |
| Send | Enter sends, Shift+Enter adds a line. An empty send stays focusable and does nothing. |
| Voice | The component never opens the microphone. The app moves the voice steps on. |
| Dock | Code only. Locks the prompt to the foot of the screen, of its scroll area, or not at all. Screen is the default. |
| Compact | Code only. With the keyboard up, vertical padding and gaps close and the helper line hides. |
| Disabled | Code only. Disables the field and its buttons. There is no disabled variant. |

## Content & slots

| Property | Type | Description |
|---|---|---|
| Placeholder | text | Short and conversational. The sample is content, not API. |
| Helper | text, optional | One or two lines, such as an AI disclaimer. |
| Leading | nested Icon Button | Add, or close during voice. Add is drawn only when the app handles it. |
| Controls | slot, code only | Extra icon buttons before the microphone. |

## Usage (do / don't)

- Do: Dock it to the foot of the screen, edge to edge.
- Do: Keep one prompt per screen.
- Don't: use it for messaging people. Use Message Input.
- Don't: put it in a card or give it a border or radius.

## Accessibility

- The root is a named group.
- Every button is an icon with a name. The name changes with state: send, stop, confirm.
- Voice steps are announced through a polite live region. The visible label and wave are hidden from assistive tech.
- The helper line is plain text, read after the controls.
- Every string can be replaced by the product.

## Layout & theming intents

| Property | Type | Description |
|---|---|---|
| Size | Fill width, hug height | The full width of the screen. The 402 width is Figma only. |
| Padding and gap | Fixed | space/lg padding. space/md inside the field and between field and controls. space/2xs around the helper line. |
| Buttons | Fixed | Icon Button at Size=large, Shape=full, in text, text-gradient and gradient flavours. |
| Surface | Theming | surface/subtle. Text at foreground/primary, placeholder and helper line at foreground/disabled. |
| Theme | Theming | Takes its theme and mode from the page. The Companion Light preview on the set is Figma only. |
| Safe area | Code only | Adds the device's bottom inset to the bottom padding when docked. |

## Visual reference

- Component set: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9394-887
- Metadata: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9404-1138
- state default: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9394-534
- state active: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9394-583
- state typing: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9394-605
- state multiline: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9394-629
- state stop: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9394-651
- state listening: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9394-678
- state active-listening: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9394-694
- state transcribing: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9394-726
- Prompt Wave: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9393-1696

## Issues

- **warn** (Behavior metadata vs variants): Metadata says one height in every state. listening, active-listening and transcribing measure 140Px against 180Px for the other single-line states, because their core is one row instead of two.
- **warn** (gaps): The root's minimum height is a raw 140, with no token.
- **warn** (gaps): The helper line and the status label have no text style. They bind the body/xsmall and body/medium font variables one by one, without the weight.
- **note** (gaps): The helper frame carries a raw gap of 10 around its single child. It draws nothing.
- **note** (anatomy): The field binds radius/md but has no fill or stroke, so the radius draws nothing.
- **note** (Icon): The Companion mark paints a gradient on its vector. A font glyph takes currentColor, so the mark's colour is not set by a token here.
- **note** (Behavior metadata): Dock, compact, disabled and the controls slot are described as code only. Figma has no property or variant for them.
- **note** (coverage): Prompt Wave has no metadata frame. Its motion is described in this component's Behavior rows and has no motion token.
