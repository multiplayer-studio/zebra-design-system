# Carousel

Shows a row of cards with one in focus at the centre and its neighbours peeking in at the sides. People move through the cards by swipe, drag, pressing a side card, the arrow keys, the dots or the chevron buttons.

Source: https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9436-13774 (page "Carousel", Companion branch) · component set `9438:406` · extracted 2026-12-10 · 3 variants · default `Slide=first`

Values are token names; they resolve in [tokens/](../../tokens/). Literals are measurements (suffixed Px) and the exceptions in Issues.

> **No blockers, 4 warnings.** The pill and dot colours in the variants differ from the metadata, and two Figma axes are derived in code. See [Issues](#issues).

## API

| Prop | Type | Values | Default | Controls |
|---|---|---|---|---|
| `slide` | enum (derived) | `first`, `middle`, `last` | `first` | track, chevron buttons, indicators |
| `showIndicators` | boolean | true, false | `true` | indicators |
| `showArrows` | boolean | true, false | `false` | chevron buttons |

**slide**: first: "Figma only. Derived from index in code, not a prop. The first card is centred, so there is no previous button." · middle: "Any card between the ends. Both chevron buttons can show." · last: "The last card is centred, so there is no next button."

**showIndicators**: true: "showIndicators in code. The dots sit under the track." · false: "No dots. They can sit elsewhere on the page through a controller."

**showArrows**: false: "showArrows in code. No chevron buttons." · true: "A floating chevron button at each side of the track."

## Content inputs

- **Slides**: one per child. The five empty Card base instances are sample content.

## Anatomy

1. **Track and slides** — A native scroller. The current slide is centred and the side slides step back. Horizontal, gap space/md, clipped. Each slide holds one card, measured 336Px by 420Px.
2. **Chevron buttons** (showArrows) — Optional. Previous and next, floating over the track. Icon Button at Size=medium, Shape=full, Flavour=contrast with Shadow/medium, glyphs `chevron-left` and `chevron-right`. Absent at the end they cannot pass.
3. **Indicators** (showIndicators) — Optional. A dot per slide and the sliding pill. Centred, space/md under the track.

## Variants

| slide | track alignment | previous | next | current dot |
|---|---|---|---|---|
| first | start | absent | present | 1 |
| middle | center | present | present | 3 |
| last | end | present | absent | 5 |

## Subcomponents

### Carousel Indicators

One dot per slide and a pill that marks the current one. The pill moves with the track, so it follows a swipe. It sits under the Carousel, or anywhere on the page through a controller.

Set `9438:269`, 5 variants, `Current` = 1 to 5 (derived from the index in code).

- **Dot** — a control/xs target holding a space/sm mark, radius/pill, interactive/neutral/foreground/disabled.
- **Thumb** — the current cell, holding a pill of space/xl by space/sm, radius/pill, interactive/neutral/foreground/default.

Also nested: **Card base** ([spec](../card/card.spec.md)) and **Icon Button** ([spec](../icon-button/icon-button.spec.md)).

## Tokens

- Colour: interactive/neutral/foreground/default, interactive/neutral/foreground/disabled, interactive/inverse/background/hover, focus/outline
- Dimension: space/none, space/xs, space/sm, space/md, space/xl, space/2xl, control/xs, control/lg, radius/pill, stroke/thick
- Effect: Shadow/medium · Motion: animations/smooth
- Glyphs: `chevron-left`, `chevron-right`, both in the icon font.

## States & Triggers

| State | Trigger | Duration | What changes |
|---|---|---|---|
| current slide | Its centre is nearest the track's centre | animations/smooth | Full size and full opacity. The only slide that takes focus and clicks. |
| side slide | Every other slide | animations/smooth | Scale 0.94 and opacity 0.6. Inert: a press only brings it to the centre. |
| moving | A dot, chevron, key, side card or index change | The browser's smooth scroll | Snapping is off until the track rests, so a move across several cards is not caught half way. |
| dragging | The mouse travels 4px with the button down | Until release | The track follows the pointer. Snapping is off and cards take no clicks. |
| at rest | 140ms with no scroll event | — | Snapping returns. The nearest slide becomes current and onIndexChange fires once. |
| first or last | The index is at an end | — | The chevron button for that end is hidden. It keeps its place. |
| dot hover | Pointer over a dot that is not current | animations/smooth | The dot takes interactive/inverse/background/hover. |
| focus | Keyboard focus on the track or a dot | — | A stroke/thick outline in focus/outline. |
| reduced motion | The person asks for less motion | — | Moves jump with no scroll animation. Slide and dot transitions are off. |

## Behavior & Motion

| Type | Description |
|---|---|
| Track | A native horizontal scroller with mandatory snap. Each slide snaps to the centre and a swipe stops at every slide. |
| Swipe | Touch uses native scrolling. Nothing is scripted, so it keeps the device's own feel. |
| Mouse drag | A press becomes a drag after 4px. On release the nearest slide wins. A drag over 40px always moves at least one slide on. |
| Side card | Pressing a side card brings it to the centre and does nothing else. Its content works only once it is current. |
| Keys | With focus on the track, Left and Right move one slide. Home and End go to the ends. |
| Slide motion | A slide goes from scale 0.94 and opacity 0.6 to full as it becomes current, over animations/smooth. Only transform and opacity change. |
| Pill motion | The pill's place is the scroll progress, a fraction of a slide, written on every scroll frame. It follows the finger and has no transition of its own. The dots never move or resize. |
| Move to a slide | A smooth scroll to the slide's centre. Instant on first paint and under reduced motion. |
| Index | Changes once, when the track rests. It does not change mid-swipe. |
| Chevron buttons | Each moves one slide. Known gap: if focus is on a button when it hides, focus drops to the page. |
| Controller | Code only. useCarousel() links a Carousel to Carousel Indicators and chevron buttons placed anywhere. All stay in step, during a swipe too. |
| Controlled | Code only. With index set, the carousel follows the prop and reports through onIndexChange. |
| Resize | The current slide stays centred when the container changes width. |

## Content & Slot

| Property | Type | Description |
|---|---|---|
| children | slides | One slide per child. Card is the usual content. The five empty cards are sample content. |
| label | text | Names the carousel for assistive technology. Required. |
| index, defaultIndex | number | Code only. The current slide, controlled or initial. |
| onIndexChange | callback | Code only. Fires when the track rests on a new slide. |
| slideSize | length | Code only. The widest a slide gets. Seven control/lg by default. |
| controller | object | Code only. From useCarousel(), to place the controls outside the carousel. |
| slideLabel, indicatorLabel, previousLabel, nextLabel | text | Code only. Accessible names. Each has an English default. |

## How to use

Do:
- Use it for a short set of like cards, where one at a time deserves attention.
- Give it a container. It sizes its slides to the space it gets.

Don't:
- Don't use it for content people compare side by side. Use a grid.
- Don't turn off both the dots and the chevron buttons unless they sit elsewhere on the page.

## Accessibility

- The root is a group described as a carousel and named by label.
- Each slide is a group described as a slide and named by its place, such as 1 of 5. Slides that are not current are inert.
- The track takes keyboard focus. Left, Right, Home and End move it.
- Each dot is a button named for its slide, and the current one is marked current. The pill is hidden from assistive technology.
- The chevron buttons are named for previous and next slide.

## Layout & Theming

| Property | Type | Description |
|---|---|---|
| Size | Fill width, hug height | Sizes to its container, not the screen. The 880 width is Figma only. |
| Slide width | Derived | Seven control/lg, or the container less space/2xl at each side when that is smaller. A neighbour always peeks in. |
| Slide height | Stretch | Every slide is as tall as the tallest. The 420 height is sample content. |
| Track | Fixed | space/md between slides. Side padding of half the spare width lets the first and last slide reach the centre. The 272 padding is Figma only. |
| Chevron buttons | Fixed | Icon Button at contrast, full, medium, with Shadow/medium. space/xs in from each side, centred on the track's height. |
| Indicators | Hug | Centred, space/md under the track. Target control/xs, dot space/sm, pill space/xl by space/sm, radius/pill. |
| Colour | Theming | Dots interactive/selection/background/default. Pill interactive/inverse/background/default: dark in Light, light in Dark, never the brand colour. |
| Direction | Code only | Right to left mirrors the pill and the chevrons. Not tested yet. |
| No token | Gap | Side slide scale 0.94 and opacity 0.6. Drag thresholds 4px and 40px. Rest delay 140ms. |

## Visual reference

- [Board](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9437-2643) · [Component set](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9438-406) · [Metadata](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9437-2927) · [Indicators](https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9438-269)

## Issues

- **warn** (Layout metadata vs variants (Colour)): Metadata says the dots are interactive/selection/background/default and the pill interactive/inverse/background/default. The variants bind interactive/neutral/foreground/disabled on the dots and interactive/neutral/foreground/default on the pill. Build with the variants' tokens.
- **warn** (States metadata vs variants (dot hover)): Metadata gives the hovered dot interactive/inverse/background/hover. No variant shows hover, and the pill no longer uses the inverse family.
- **warn** (Property Breakdown (Slide)): Slide is a variant in Figma only. In code it is derived from the index and is not a property.
- **warn** (Carousel Indicators (Current)): Current is a variant with five options because the sample has five slides. In code the count is the number of slides and the current dot follows the index.
- **note** (gaps): No token for the side slide's scale (measured 316Px by 395Px against 336Px by 420Px) or its 0.6 opacity, the 272Px track padding, the 4Px chevron offset that metadata calls space/xs, the drag thresholds or the rest delay.
- **note** (Dependencies): Card base and Icon Button are nested and not exposed. The chevron glyphs are set on the Icon inside each Icon Button.
- **note** (Property Breakdown vs Content & Slot): label, index, defaultIndex, onIndexChange, slideSize, controller and the four accessible names are described as code only. Figma has no property for them.
- **note** (coverage): No hover, focus, moving or dragging variant exists. Motion is described in words only.
- **note** (How to use): The four Do and Don't picture areas are empty.
