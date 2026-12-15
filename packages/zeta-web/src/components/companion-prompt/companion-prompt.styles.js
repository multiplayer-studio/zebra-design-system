import { css } from "lit";

/**
 * Every colour, space and radius is a semantic token from the Zebra
 * token layer. Keyed off data-state on the root and the host's own dock, compact
 * and helper attributes. Not tokenised, because no motion token exists: the
 * 0.2s ease on padding and gaps.
 *
 * Spec: specs/companion-prompt/companion-prompt.spec.json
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
  /* The prompt is the screen's footer: full inline size, no border, radius
     or margin, clearing the device's bottom safe area. z-index is not
     tokenised: 1 only lifts it above the content it covers. */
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

  /* ---- root ----------------------------------------------------------- */
  .root {
    box-sizing: border-box;
    position: relative;
    display: flex;
    flex-direction: column;
    padding: var(--space-lg);
    padding-block-end: calc(var(--space-lg) + var(--_safe, 0px));
    /* One height for every state: the field row, the gap, the controls row
       and the padding. Only a growing field or the helper line makes it
       taller. The spec's raw 140 minimum (issue "gaps") is this sum. */
    min-block-size: calc(var(--control-lg) * 2 + var(--space-md) + var(--space-lg) * 2 + var(--_safe, 0px));
    background: var(--surface-subtle);
    color: var(--foreground-primary);
    font: var(--text-body-medium);
    letter-spacing: var(--body-medium-letter-spacing);
    transition: padding 0.2s ease-out;
  }
  /* Keyboard up: vertical padding and gaps close. */
  :host([compact]) .root {
    padding-block: var(--space-none) var(--_safe, 0px);
    min-block-size: 0;
  }

  /* ---- anatomy: core, field, controls --------------------------------- */
  .core {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    transition: gap 0.2s ease-out;
  }
  :host([compact]) .core { gap: var(--space-none); }

  .field {
    box-sizing: border-box;
    display: flex;
    align-items: flex-start;
    gap: var(--space-3xs);
    min-block-size: var(--control-lg);
    padding: var(--space-md);
    border-radius: var(--radius-md);
    cursor: text;
  }
  /* The Companion mark: the glyph drawn in the brand gradient. */
  .mark {
    --icon-size: var(--control-icon-md);
    flex: none;
    block-size: 1lh;
    display: inline-flex;
    align-items: center;
    --icon-color: var(--foreground-gradient-start);
  }
  textarea {
    flex: 1;
    min-inline-size: 0;
    max-block-size: 8lh;
    margin: 0;
    padding: var(--space-none) var(--space-3xs);
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    caret-color: var(--foreground-gradient-start);
    resize: none;
    field-sizing: content;
    overflow-y: auto;
  }
  textarea::placeholder {
    color: var(--foreground-disabled);
    opacity: 1;
  }

  .controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm);
  }
  /* Add and close are neutral, not brand-coloured. */
  zeta-icon-button.leading::part(button) {
    --_button-fg: var(--foreground-primary);
  }
  .trailing {
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
  }
  .helper {
    margin: 0;
    padding-block: var(--space-2xs);
    font: var(--text-body-xsmall);
    font-style: italic;
    text-align: center;
    color: var(--foreground-disabled);
  }
  /* Keyboard up: there is no room for it. */
  :host([compact]) .helper { display: none; }

  .sr {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* ---- state: listening, active-listening, transcribing --------------- */
  /* The field leaves and the controls row stays at the bottom, at the
     height the resting prompt had, so nothing above it moves. Figma draws
     these variants shorter (spec issue "Behavior metadata vs variants"); the
     metadata's one height is what is built. */
  .root[data-voice] .core {
    justify-content: flex-end;
    min-block-size: calc(var(--control-lg) * 2 + var(--space-md));
  }
  :host([compact]) .root[data-voice] .core { min-block-size: 0; }

  .status {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
    color: var(--foreground-secondary);
    font-style: italic;
  }
`;
