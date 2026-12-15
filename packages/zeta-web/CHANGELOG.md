# @zebra-design-system/zeta-web

## 0.13.0

### Minor Changes

- 15fbb53: Carousel, built from `specs/carousel` in all three libraries. It shows a row of cards with one in focus at the centre, moved by swipe, mouse drag, pressing a side card or arrow keys, and it sizes to its container. Dot indicators and floating chevron buttons are each a switch, and both can sit outside the carousel.
- 15fbb53: Companion Prompt, Ambient Prompt and their Prompt Wave, built from `specs/companion-prompt` and `specs/ambient-prompt` in all three libraries. Companion Prompt collects a typed or spoken message at the foot of the screen. Ambient Prompt lets a person talk or type to Companion over other content, and is locked to the Companion theme, Dark and the Gloved size unless overwritten. In Zeta Web, an icon in a `text-gradient` button no longer draws thickened.
- 15fbb53: Suggestion Chip, built from `specs/suggestion-chip` in all three libraries. It is a chip that fires an action when pressed: a suggested prompt in a Companion conversation, an action Companion suggests, or a quick task. Its square corner shows where the action comes from.

## 0.12.1

### Patch Changes

- Dialog's shipped usage doc no longer describes the removed `flavour` property: the Figma metadata was corrected, and the
  doc now says the header's leading icon is optional and hidden by default. No code changes.

## 0.12.0

### Minor Changes

- Four components follow the Figma updates of 7 Dec 2026. Each of these changes what an existing screen shows or accepts.
  
  - **Checkbox and Radio:** size `medium` is renamed `small`. The control is the same 16px; `medium` is removed, so
    replace `size="medium"` with `size="small"`. zeta-web keeps Zeta's own `small` / `medium` / `large`, where both `small`
    and `medium` already draw the 16px control.
  - **Avatar:** `size` defaults to `medium` (was `xxxsmall`), and `showRing` and `showClose` default to false (were true).
    Set them where you relied on the old defaults. zeta-web already had the ring and close off.
  - **Dialog:** `flavour` (`flavor` in zeta-web) is removed. The header has no leading glyph by default; turn it on with
    `showLeadingIcon` and pick the glyph with `leadingIcon` (default `block`). A long title now wraps instead of being cut
    off in zeta-web, and the close button stays on the title's first line in all three libraries.
  - **Radio:** the spec now draws disabled checked and unchecked the way the code already did; nothing changes on screen.

## 0.11.6

### Patch Changes

- Dark mode: `palette/status/error/default` moves from `negative/50` to `negative/60`, so white text on an error fill
  measures 5.38:1 (was 3.11:1). This fixes the negative Button and Icon Button, the notification Indicator, the bold
  negative Label and the urgent Priority Pill in dark. Error text and error borders on dark surfaces now measure 3.61:1,
  below 4.5:1 for body text.

## 0.11.5

### Patch Changes

- Released in step with the other two libraries, which now pin patterns 0.5.1.

## 0.11.4

### Patch Changes

- Released in step with the other two libraries. The Companion extension's dark error colour follows tokens 0.4.2.

## 0.11.3

### Patch Changes

- Collapsible Menu Item: an open group no longer loses height and crops its rows when the sub menu is taller than the
  rail (seen under `bp-gloved`). It keeps its content height and the sub menu list scrolls.

## 0.11.2

No changes in this release.

## 0.11.1

### Patch Changes

- The Desktop Compact mode was removed from Figma, and 0.11.0 already stopped emitting `bp-desktop-compact`
  (`data-size-mode="compact"`, `data-breakpoint="desktop-compact"`) without saying so. Use `bp-condensed`. This release
  removes what was left of it: the stale `base/size/desktop-compact.json` and `base/typography/desktop-compact.json`, the
  Storybook menu entry, and the stale `tokens/extensions.css` in the web components package, which still carried the
  removed `target` and `condensed` extensions and was not part of `index.css`.

## 0.11.0

### Minor Changes

- `condensed` is now a mode of the size and typography collections, not an extension, and a new `gloved` mode joins it:
  a 64px minimum target, with larger controls, icons, spacing, radii and type.
  
  **Breaking:** `ext-condensed` (`data-theme-ext="condensed"`, and `data-brand="condensed"` in Zeta Web) no longer exists,
  and `tokens/extensions/condensed` is removed. Use `bp-condensed` or `bp-gloved` (`data-size-mode="…"` in React,
  `data-breakpoint="…"` in Zeta Web). One size mode applies at a time, so neither combines with tablet, mobile or compact.
  In `condensed`, the three `label` line heights no longer differ by breakpoint.

## 0.10.0

### Minor Changes

- Sizing follows the updated specs (Figma, 29 Nov 2026), so components scale with the size tokens.
  
  - **Navigation Rail:** with no `railWidth` the wide rail now hugs its widest item, between a 208px floor and a
    320px cap (`railMaxWidth` replaces the cap). It was a fixed 200px. In Zeta Web the default is 208px; it does not
    hug, because that rail is a size container.
  - **Navigation Rail Item:** `space/lg` above and below, a `space/3xs` gap when narrow, and the height hugs (52px).
    The `control/lg` minimum is on width only.
  - **Sub Menu Item:** `space/md` padding on all sides and no minimum height (48px, 44px nested).
  - **Navigation Item:** the height hugs, with `space/md` above and below. Zeta Web's grid menu item drops its fixed
    72px.
  - **Filter Chip:** the height hugs a `control/icon-sm` label row plus `space/sm` padding (32px, was 36px in the web
    components and React).
  - **Notification Indicator:** every size is token bound (`control/icon-xxs`, `-sm`, `-md`).
  - **Breadcrumb:** every crumb stands at `control/sm`.
  - **Stepper Input:** the value fills the space between the buttons when the component is given a width; inline, it
    keeps its own width.
  - **Icon:** new `custom` size, with no token. It takes `--zds-icon-size` (`--icon-size` in Zeta Web) or the
    inherited font size.

## 0.9.1

### Patch Changes

- Input and Select describe their 280 width as a tentative width in the specs, docs and prop descriptions. No behaviour change.

## 0.9.0

### Minor Changes

- Segmented Control follows its updated spec: a `full` (pill) shape, and an `inverse` style with a dark chosen segment on a lighter, bordered track. React and web components add `shape="full"` and `inverse`; Zeta Web adds `shape` (rounded, sharp, full) and `inverse` on the control and its items, with `rounded` kept.

## 0.8.4

No changes in this release.

## 0.8.3

### Patch Changes

- Builder skills for developers working in a repo. `builder-start` is the way in: one short question picks the path, and the first run records how the repo is built in a `zebra-build` folder. New: `builder-handoff-to-code`, `builder-migrate` and `builder-design-check`. `builder-figma-to-code` and `builder-ui` now also work in a repo that keeps its own component library or carries old-system packages. A handoff now includes a copy of the prototype page.

## 0.8.2

### Patch Changes

- Dialog: the 480px width is now a max width. The dialog follows the page width up to it; set `--zds-dialog-max-width` (`--dialog-max-width` in Zeta Web) to change it. The older width names still work. Zeta Web's dialog no longer overflows a narrow page.
  
  Button: a disabled `zds-button` no longer takes the hover or pressed look.

## 0.8.1

### Patch Changes

- Dialog follows the updated Figma component: it holds a fixed 480px width with its padding and border included (it was 506px), and the footer fills that width. The spec also records the body as a slot.

## 0.8.0

### Minor Changes

- The skills are renamed for who they are for. Designer skills: `designer-prototype`, `designer-project-onboarding`, `designer-theme`, `designer-handoff`. Builder skills: `builder-figma-to-code`, `builder-ui`. Shared skills: `shared-ux-patterns`, `shared-ux-audit`. The old `zebra-*` names no longer work. Running `npx zebra-skills` (or `npx zebra-patterns-skills`) again installs the new names and removes the old copies.

## 0.7.6

### Patch Changes

- Onboarding from a design or a codebase is faster. A survey script reads a codebase in one run, the match question comes straight after it, and the review covers only the theme, the shell and the screens being built; the rest is reviewed when a prototype first builds it. The parity check saves the source's measurements once and a script lists every gap in one run.

## 0.7.5

No changes in this release.

## 0.7.4

No changes in this release.

## 0.7.3

No changes in this release.

## 0.7.2

No changes in this release.

## 0.7.1

### Patch Changes

- Updated dependencies
  - @zebra-design-system/icons@0.2.1

## 0.7.0

### Minor Changes

- Navigation Rail: `showDivider` turns the divider on the rail's trailing edge on or off. It is on by default in react-baseui and web-components, as in Figma, so the rail is 1px wider. In zeta-web it is `show-divider`, off by default.
  
  Navigation Rail: the rail is no longer locked to dark. It follows the page's mode by default; `inverse` shows the opposite shade of the page; a new `locked` keeps it dark, or light with `inverse`. AA or AAA follows the page in every case. **Breaking:** a rail on a light page is now light. Add `locked` to keep the old look (`locked inverse` for the old `inverse`).
  
  Global Header: `anchored` (default true) and `showProfile` (default true). **Breaking:** a rounded header's bar now has square corners unless `anchored` is false; its controls still round. `showProfile` false hides the account control. A floating header (rounded, not anchored) also takes the medium shadow.

## 0.6.2

No changes in this release.

## 0.6.1

No changes in this release.

## 0.6.0

### Minor Changes

- Zeta Web draws its icons from the Zebra icon set. It now depends on `@zebra-design-system/icons`, the package the React and web component libraries use, and no longer on `@zebra-fed/zeta-icons`. Every icon name keeps working: `<zeta-icon>` takes the set's kebab-case names (`expand-more`) and the same names with underscores (`expand_more`). The icon font families are now `ZdsIcons-Rounded` and `ZdsIcons-Sharp`, so glyph outlines follow the Zebra set. `ZetaIconName`, `ZetaIconNameList` and `zetaIconGlyph` are exported from the package. The icon element still loads its own font stylesheet, now `@zebra-design-system/icons/icons.css`, so apps need no extra import.

## 0.5.1

### Major Changes

- Renamed from `@zebra-fed/zeta-web` and re-versioned to match the React and web component libraries. Change the package name in installs and imports: `@zebra-fed/zeta-web` becomes `@zebra-design-system/zeta-web`. The elements, exports and styles are the same as `@zebra-fed/zeta-web` 1.7.0. The default `basePath` of `zeta-illustration` follows the new name.
- Versioned and released with the other Zebra Design System packages from now on, always at the same version as `@zebra-design-system/react-baseui` and `@zebra-design-system/web-components`.

Earlier releases were published as `@zebra-fed/zeta-web` 1.x.
