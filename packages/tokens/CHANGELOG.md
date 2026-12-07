# @zebra-design-system/tokens

## 0.4.4

### Patch Changes

- Chart series 7 (`palette/data/7`) is a brighter yellow in Dark (`accent/2/30`, was `accent/2/70`) and a mid yellow in
  AAA Light (`accent/2/70`, was `accent/2/90`), following Figma (token export of 7 Dec 2026). No token is added, removed
  or renamed.

## 0.4.3

### Patch Changes

- Dark mode: `palette/status/error/default` moves from `negative/50` to `negative/60`, so white text on an error fill
  measures 5.38:1 (was 3.11:1). This fixes the negative Button and Icon Button, the notification Indicator, the bold
  negative Label and the urgent Priority Pill in dark. Error text and error borders on dark surfaces now measure 3.61:1,
  below 4.5:1 for body text.

## 0.4.2

### Patch Changes

- Companion extension, dark: `palette/status/error/default` moves from `negative/30` to `negative/60`, following Figma
  (token export of 29 Nov 2026). No token is added, removed or renamed.

## 0.4.1

### Patch Changes

- The Desktop Compact mode was removed from Figma, and 0.11.0 already stopped emitting `bp-desktop-compact`
  (`data-size-mode="compact"`, `data-breakpoint="desktop-compact"`) without saying so. Use `bp-condensed`. This release
  removes what was left of it: the stale `base/size/desktop-compact.json` and `base/typography/desktop-compact.json`, the
  Storybook menu entry, and the stale `tokens/extensions.css` in the web components package, which still carried the
  removed `target` and `condensed` extensions and was not part of `index.css`.

## 0.4.0

### Minor Changes

- `condensed` is now a mode of the size and typography collections, not an extension, and a new `gloved` mode joins it:
  a 64px minimum target, with larger controls, icons, spacing, radii and type.
  
  **Breaking:** `ext-condensed` (`data-theme-ext="condensed"`, and `data-brand="condensed"` in Zeta Web) no longer exists,
  and `tokens/extensions/condensed` is removed. Use `bp-condensed` or `bp-gloved` (`data-size-mode="…"` in React,
  `data-breakpoint="…"` in Zeta Web). One size mode applies at a time, so neither combines with tablet, mobile or compact.
  In `condensed`, the three `label` line heights no longer differ by breakpoint.

## 0.3.0

### Minor Changes

- Add `zebra-theme`: build a project's own theme from a small file of overrides. The package now ships the token builder, and `npx zebra-theme <name>.theme.json` emits `.ext-<name>` the way the shipped extensions are emitted, with every dependent token re-declared for every mode, so the theme holds on the page root or any container. `--list` shows the tokens a theme can change and `--init <name>` writes a starter file. The command refuses names that are not tokens and reports text contrast a theme loses.

## 0.2.0

### Minor Changes

- Companion follows the Companion token set, and the Target extension is removed.
  
  - **Companion** now overrides 41 palette tokens. Info status is purple, gradients
    run violet to blue, status fills use Companion's bold steps, and surfaces and
    neutrals follow Companion's values.
  - **Companion in AAA Light and AAA Dark** is purple; both modes previously fell
    back to Zebra blue.
  - **Target is gone** (removed from Figma on 17 November 2026): `.ext-target` and
    `data-brand="target"` no longer exist in the token CSS. This is a token removal,
    shipped as a 0.x minor.
  - **Dark error colour**: `status/error/default` moves from `negative/60` to
    `negative/50` in Dark, following Figma. White text on it measures 3.11:1.

## 0.1.1

### Patch Changes

- Shipped context refresh: the packaged AGENTS.md component catalog now lists
  Lightbox (and the consumer skills carry the git-install note), per the
  generated-context lockstep rule.
