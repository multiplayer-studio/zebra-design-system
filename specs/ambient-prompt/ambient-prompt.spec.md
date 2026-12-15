# Ambient Prompt

Lets a person talk or type to Companion over whatever is on screen, from a bar of round buttons at the foot of the screen. State has 7 options covering rest, typing, review, voice, a live session, reasoning and closed. You author the placeholder and the two reasoning lines. It is locked to the Companion theme, Dark and Gloved size unless overwritten. Use Companion Prompt for a typed conversation on its own screen.

Source: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=6649-196 (page "Message Prompt", Companion branch) · extracted 2026-12-10

Values are token names; they resolve in [tokens/](../../tokens/). Literals are measurements (suffixed Px) and the exceptions in Issues.

## API

| Prop | Type | Values | Default | Controls |
|---|---|---|---|---|
| state | enum | default, typing, review, listening, live, reasoning, closed | default | variant |
| mediaActions | boolean |  | true | nothing (see Issues) |

- **state default**: At rest, nothing typed and no voice.
- **state typing**: The keyboard is up and the field is empty.
- **state review**: The field holds text, ready to send.
- **state listening**: Voice capture is open.
- **state live**: A live session with video and audio.
- **state reasoning**: Companion is working on a reply.
- **state closed**: Only close is left.
- **mediaActions true**: Adds voice message and add beside the keyboard in default. In code the default is false.
- **mediaActions false**: The keyboard stands alone on the left.

## Internal variations & content inputs

**Placeholder** (field). Not a Figma property unless listed above. Samples: "Okay Zebra...".

**Value** (field). Not a Figma property unless listed above. Samples: "Multiple out-of-stocks in coffee aisle".

**Title, detail** (reasoning). Not a Figma property unless listed above. Samples: "Analysing request...", "Organising the response".

## Anatomy

1. **Field** (typing, review) — Transparent. Shown in typing and review. Padding space/sm above and below, space/md at the sides. Text at body/xsmall, aligned to the end. The placeholder is foreground/tertiary, a value is foreground/primary.
2. **Leading** (default, live, reasoning) — Secondary actions, or the reasoning lines.
   - default: `keyboard`, `audio`, `add`. live: `add`, `video`, `microphone`. Each is an Icon Button Size=small, Shape=full, Flavour=text, with no gap between them.
   - reasoning: the `companion` glyph (Icon Size=custom, measured 32Px), then a title at label/medium on foreground/primary over a detail at body/xsmall on foreground/tertiary, space/sm from the glyph.
3. **Trailing** — Close, then the primary actions. Gap space/xs. All are Icon Button Size=medium, Shape=full.
   - Close (`close`, Flavour=outline-subtle) in every state.
   - Record audio (`microphone`, Flavour=primary) in default, typing and review.
   - Send (`arrow-up`, Flavour=primary) in typing and review. Disabled=true in typing.

**Status** (listening): Prompt Wave centred in the bar, its bars overridden to foreground/primary.

Root: vertical, no fill. The bar is horizontal, padding space/md, fill surface/subtle, space-between (packed to the end in typing, review and closed). Measured 402Px wide, which is Figma only.

## Variants

| state | field | leading | status | trailing | measuredHeightPx |
|---|---|---|---|---|---|
| default (base) | none | keyboard, audio, add |  | close, record audio | 96Px |
| typing | placeholder | removed |  | close, record audio, send Disabled=true | 138Px |
| review | value | removed |  | close, record audio, send | 138Px |
| listening | none | removed | Prompt Wave, centred | close | 96Px |
| live | none | add, video, microphone |  | close | 96Px |
| reasoning | none | companion mark, title, detail |  | close | 96Px |
| closed | none | removed |  | close | 96Px |

## Subcomponents

**Prompt Wave** (one variant, Prompt=companion). 15 bars in a row, gap space/3xs, row height control/xs. Each bar is space/3xs wide, radius/pill, foreground/secondary, at one of three sample heights (measured 7Px, 11Px, 17Px in a 24Px row), which are a still of the motion. It has no metadata frame.

Dependencies drawn from the library: Icon Button, Icon.

## Tokens & theming

- **color**: surface/subtle, foreground/primary, foreground/secondary, foreground/tertiary
- **dimension**: space/3xs, space/xs, space/sm, space/md, control/xs, radius/pill
- **typography**: body/xsmall, label/medium
- **glyphs**: `keyboard`, `audio`, `add`, `video`, `microphone`, `close`, `arrow-up`, `companion`. All icons are font glyphs in the rounded family and take currentColor from their Icon Button. All exist in packages/icons/codepoints.json and none is retired.
- **theme axes**: companion extension of palette (Light, Dark, AAA Light, AAA Dark), size (Desktop, Mobile, Tablet, Gloved, Condensed), typography (same modes as size). The component pins companion Dark and Gloved.

## States, behavior & motion

| State | Trigger | Duration | What changes |
|---|---|---|---|
| default | Nothing typed, no voice | — | Keyboard on the left. Close and microphone on the right. |
| typing | Keyboard pressed | — | The field appears above the bar with its placeholder. Send joins close and microphone. |
| review | Has text | — | The field shows the text at foreground/primary. |
| listening | Microphone pressed | Until close | The Prompt Wave, centred. Close cancels. |
| live | Set by the app | While the session is open | Add, video and microphone on the left. Close on the right. |
| reasoning | A reply is in progress | Until the app clears it | The Companion mark and two lines. Close stops. |
| closed | Set by the app | — | Only close. |

| Type | Description |
|---|---|
| Motion | No transition is defined. Each state is a swap of the bar's contents. |
| Wave motion | The bars mimic the sound pattern being dictated. 15 bars scale between 0.45 and 1.35 over 1.1s, ease-in-out, each 0.09s after the last. Still under reduced motion. No motion token. |
| Field | Transparent, above the bar, text aligned to the end. The app darkens what is behind it. |
| Keyboard | Pressing the keyboard button focuses the field, which raises the on-screen keyboard. |
| Send | Enter sends, Shift+Enter adds a line. An empty send does nothing. |
| Close | Cancels voice, stops reasoning, otherwise tells the app to close. |
| Voice | The component never opens the microphone. The app moves the voice steps on. |
| Voice steps | Code only. Listening splits into listening, active-listening and transcribing. They look the same, and the wave is still while transcribing. |
| Dock | Code only. Locks the prompt to the foot of the screen, of its scroll area, or not at all. Screen is the default. |
| Disabled | Code only. Disables the field and its buttons, except close. There is no disabled variant. |

## Content & slots

| Property | Type | Description |
|---|---|---|
| Placeholder | text | Short and conversational. The sample is content, not API. |
| Value | text | Grows to 4 lines, then scrolls. |
| Reasoning lines | text | A title and a detail, one short line each. |
| Buttons | nested Icon Button | The icons are fixed per state. There is no slot. |

## Usage (do / don't)

- Do: Dock it to the foot of the screen, over the content.
- Do: Darken the content behind the field so the text reads.
- Don't: restyle it for light mode. It is always dark.
- Don't: give the field a surface or border.

## Accessibility

- The root is a named group.
- Every button is an icon with a name. Close is named for what it does: close, cancel voice, stop.
- Voice steps and the reasoning lines are announced through a polite live region. The visible copies are hidden from assistive tech.
- Buttons are 64 and 56 in Gloved size mode.

## Layout & theming intents

| Property | Type | Description |
|---|---|---|
| Size | Fill width, hug height | The full width of the screen. The 402 width is Figma only. |
| Bar | Fixed | space/md padding on surface/subtle. space/xs between the trailing buttons. |
| Field | Fixed | space/sm above and below, space/md at the sides. body/xsmall at foreground/primary. No fill. |
| Buttons | Fixed | Icon Button at Shape=full. Medium in outline-subtle and primary on the right, small in text on the left. |
| Modes | Theming | Companion theme, Dark mode and Gloved size mode on every variant. In code the root sets all three on itself unless overwritten. |
| Backdrop | Figma only | The dark fill behind the variants belongs to the set. The component is transparent above the bar. |
| Safe area | Code only | Adds the device's bottom inset to the bar's bottom padding when docked. |

## Visual reference

- Component set: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9400-1136
- Metadata: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9404-1285
- state default: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9400-985
- state typing: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9400-1016
- state review: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9400-1037
- state listening: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9400-1058
- state live: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9400-1083
- state reasoning: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9400-1110
- state closed: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9400-1128
- Prompt Wave: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9393-1696

## Issues

- **warn** (API vs Property Breakdown): Media Actions is bound to no layer, so switching it changes nothing. Metadata says it adds voice message and add beside the keyboard in default; those two buttons are always drawn there.
- **warn** (Property Breakdown): Media Actions defaults to true in Figma while its own row says the code default is false. One of them has to change.
- **warn** (gaps): The reasoning mark is an Icon at Size=custom, measured 32Px, with no size token.
- **note** (Prompt Wave): Prompt Wave has one variant, Prompt=companion. Here its bars are overridden to foreground/primary and take the Gloved sizes; there is no ambient variant to pick.
- **note** (Icon): The Companion mark paints a gradient on its vector. A font glyph takes currentColor, so the mark's colour is not set by a token here.
- **note** (Accessibility metadata): The 64 and 56 quoted for the buttons are control/md and control/sm in Gloved size mode.
- **note** (Behavior metadata): Dock, disabled and the three voice steps are described as code only. Figma has no property or variant for them.
- **note** (coverage): Prompt Wave has no metadata frame. Its motion is described in this component's Behavior rows and has no motion token.
