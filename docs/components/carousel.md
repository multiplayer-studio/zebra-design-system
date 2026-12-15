# Carousel

> Shows a row of cards with one in focus at the centre and its neighbours peeking in at the sides. People move through the cards by swipe, drag, pressing a side card, the arrow keys, the dots or the chevron buttons.

**Implementations:** `@zebra-design-system/react-baseui` · `@zebra-design-system/web-components` · `@zebra-design-system/zeta-web` (`<zeta-carousel>`)

## API

| Prop | Type | Default | Values | Notes |
|---|---|---|---|---|
| `slide` | enum | `first` | `first` `middle` `last` | Derived from the index in code, not a property. |
| `showIndicators` | boolean | `true` |  |  |
| `showArrows` | boolean | `false` |  |  |

## When and how to use

### Do

- Use it for a short set of like cards, where one at a time deserves attention.
- Give it a container. It sizes its slides to the space it gets.

### Don't

- Don't use it for content people compare side by side. Use a grid.
- Don't turn off both the dots and the chevron buttons unless they sit elsewhere on the page.

## States

| State | Trigger | What changes |
|---|---|---|
| current slide | Its centre is nearest the track's centre |  |
| side slide | Every other slide |  |
| moving | A dot, chevron, key, side card or index change |  |
| dragging | The mouse travels 4px with the button down |  |
| at rest | 140ms with no scroll event |  |
| first or last | The index is at an end |  |
| dot hover | Pointer over a dot that is not current |  |
| focus | Keyboard focus on the track or a dot |  |
| reduced motion | The person asks for less motion |  |

## Behaviour

- **Track** — A native horizontal scroller with mandatory snap. Each slide snaps to the centre and a swipe stops at every slide.
- **Swipe** — Touch uses native scrolling. Nothing is scripted, so it keeps the device's own feel.
- **Mouse drag** — A press becomes a drag after 4px. On release the nearest slide wins. A drag over 40px always moves at least one slide on.
- **Side card** — Pressing a side card brings it to the centre and does nothing else. Its content works only once it is current.
- **Keys** — With focus on the track, Left and Right move one slide. Home and End go to the ends.
- **Slide motion** — A slide goes from scale 0.94 and opacity 0.6 to full as it becomes current, over animations/smooth. Only transform and opacity change.
- **Pill motion** — The pill's place is the scroll progress, a fraction of a slide, written on every scroll frame. It follows the finger and has no transition of its own. The dots never move or resize.
- **Move to a slide** — A smooth scroll to the slide's centre. Instant on first paint and under reduced motion.
- **Index** — Changes once, when the track rests. It does not change mid-swipe.
- **Chevron buttons** — Each moves one slide. Known gap: if focus is on a button when it hides, focus drops to the page.
- **Controller** — Code only. useCarousel() links a Carousel to Carousel Indicators and chevron buttons placed anywhere. All stay in step, during a swipe too.
- **Controlled** — Code only. With index set, the carousel follows the prop and reports through onIndexChange.
- **Resize** — The current slide stays centred when the container changes width.

## Content

| Part | Kind | Guidance |
|---|---|---|
| children | slides | One slide per child. Card is the usual content. The five empty cards are sample content. |
| label | text | Names the carousel for assistive technology. Required. |
| index, defaultIndex | number | Code only. The current slide, controlled or initial. |
| onIndexChange | callback | Code only. Fires when the track rests on a new slide. |
| slideSize | length | Code only. The widest a slide gets. Seven control/lg by default. |
| controller | object | Code only. From useCarousel(), to place the controls outside the carousel. |
| slideLabel, indicatorLabel, previousLabel, nextLabel | text | Code only. Accessible names. Each has an English default. |

## Layout & theming

| Property | Sizing | Guidance |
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

## Accessibility

- The root is a group described as a carousel and named by label.
- Each slide is a group described as a slide and named by its place, such as 1 of 5. Slides that are not current are inert.
- The track takes keyboard focus. Left, Right, Home and End move it.
- Each dot is a button named for its slide, and the current one is marked current. The pill is hidden from assistive technology.
- The chevron buttons are named for previous and next slide.

---
*Generated from `specs/carousel` — do not edit by hand. Theming: put `mode-dark`, `ext-companion` or `bp-*` classes on any ancestor (Zeta Web uses `data-theme`/`data-brand` attributes instead).*
