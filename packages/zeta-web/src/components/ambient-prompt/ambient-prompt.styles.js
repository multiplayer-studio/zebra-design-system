import { css } from "lit";

/**
 * Every colour, space and radius is a semantic token from the Zebra
 * token layer. Keyed off data-state on the root. The host puts the Companion
 * brand, Dark theme and Gloved breakpoint attributes on itself, so the tokens here
 * resolve to those unless they are overwritten.
 *
 * Not tokenised, because no token exists yet: the hover and press scrims on
 * the close and leading buttons (color-mix, as Button's ghost scrim).
 *
 * Spec: specs/ambient-prompt/ambient-prompt.spec.json
 */
export default css`
  :host {
    -webkit-tap-highlight-color: transparent;
    box-sizing: border-box;
    display: block;
    inline-size: 100%;
  }
  :host([hidden]) { display: none; }

  /* ---- dock: locked to the foot of the screen, edge to edge ----------- */
  /* z-index is not tokenised: 1 only lifts it above the content it covers. */
  :host([dock="screen"]) {
    position: fixed;
    inset-inline: 0;
    inset-block-end: 0;
    inline-size: auto;
    z-index: 1;
  }
  :host([dock="container"]) {
    position: sticky;
    inset-block-end: 0;
    /* In a column layout this pushes it to the foot when the content is short. */
    margin-block-start: auto;
    z-index: 1;
  }
  :host([dock="screen"]),
  :host([dock="container"]) {
    --_safe: env(safe-area-inset-bottom, 0px);
  }

  .root {
    position: relative;
    display: flex;
    flex-direction: column;
    /* The root paints nothing: only the bar has a surface, the field floats. */
    background: transparent;
    color: var(--foreground-primary);
    font: var(--text-body-medium);
    letter-spacing: var(--body-medium-letter-spacing);
  }

  /* ---- field: transparent, above the bar ------------------------------ */
  /* No surface, border or focus outline of its own: the text sits straight
     on the content behind, aligned to the end, where the send button is. */
  .field {
    box-sizing: border-box;
    display: flex;
    padding: var(--space-sm) var(--space-md);
    background: transparent;
    cursor: text;
  }
  textarea {
    flex: 1;
    min-inline-size: 0;
    max-block-size: 4lh;
    margin: 0;
    padding: var(--space-none);
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
    font: var(--text-body-xsmall);
    letter-spacing: var(--body-xsmall-letter-spacing);
    text-align: end;
    caret-color: var(--interactive-primary-background-default);
    resize: none;
    field-sizing: content;
    overflow-y: auto;
  }
  textarea::placeholder {
    color: var(--foreground-tertiary);
    opacity: 1;
  }

  /* ---- bar ------------------------------------------------------------ */
  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-md);
    padding-block-end: calc(var(--space-md) + var(--_safe, 0px));
    background: var(--surface-subtle);
  }
  .leading {
    display: flex;
    align-items: center;
    min-inline-size: 0;
  }
  .trailing {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    margin-inline-start: auto;
  }
  .status {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .sr {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* ---- round buttons -------------------------------------------------- */
  /* Icon Buttons (full shape) at their own medium and small sizes; Gloved
     size mode makes them 64 and 56. Only colour is the prompt's own: close
     is the light button that stands out on the dark bar, the leading ones
     are bare glyphs. primary is the primary flavour untouched. */
  zeta-icon-button[data-tone="neutral"]::part(button) {
    --_button-bg: var(--surface-inverse);
    --_button-fg: var(--foreground-inverse);
    --_button-border: var(--zebra-border-default);
  }
  zeta-icon-button[data-tone="ghost"]::part(button) {
    --_button-bg: transparent;
    --_button-fg: var(--foreground-primary);
    --_button-border: transparent;
  }
  @media (hover: hover), (hover: none) and (pointer: fine) {
    zeta-icon-button[data-tone="neutral"]:not([disabled])::part(button):hover,
    zeta-icon-button[data-tone="ghost"]:not([disabled])::part(button):hover {
      box-shadow: inset 0 0 0 999px color-mix(in srgb, currentColor 10%, transparent);
    }
  }
  zeta-icon-button[data-tone="neutral"]:not([disabled])::part(button):active,
  zeta-icon-button[data-tone="ghost"]:not([disabled])::part(button):active {
    box-shadow: inset 0 0 0 999px color-mix(in srgb, currentColor 18%, transparent);
  }
  zeta-icon-button[data-tone="ghost"][disabled]::part(button) {
    --_button-fg: var(--foreground-disabled);
  }

  /* ---- state: reasoning ----------------------------------------------- */
  .reasoning {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    min-inline-size: 0;
  }
  /* The Companion mark in the primary colour. The spec's raw 32 (issue
     "gaps") is built as control/xs, the nearest size token. */
  .mark {
    --icon-size: var(--control-xs);
    flex: none;
    display: inline-flex;
    align-items: center;
    --icon-color: var(--interactive-primary-background-default);
  }
  .reasoning-text {
    display: flex;
    flex-direction: column;
    gap: var(--space-none);
    min-inline-size: 0;
  }
  .reasoning-title { font: var(--text-label-medium); }
  .reasoning-detail {
    font: var(--text-body-xsmall);
    color: var(--foreground-tertiary);
  }
`;
