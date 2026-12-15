import { css } from "lit";

/* Spec: specs/suggestion-chip. Sections follow the spec's anatomy, then action, then state.
   Where the spec's metadata and its variants disagree, this follows the variants, which are what Figma draws
   (spec issues, all "warn"): focus turns the inside border border/focus, with no outside ring; hover is
   border/gradient/end and pressed border/gradient/start; the rest border is a diagonal gradient on
   surface/gradient/start and end. The border weight is a raw 2 in Figma (spec issue "stroke weight"); stroke/thick,
   which the metadata names, is used here. Not tokenised, because no motion token exists: the 0.2s ease. */
export default css`
  :host {
    --_bg: var(--surface-subtle);
    --_fg: var(--foreground-primary);
    /* The border is one paint: a gradient at rest, a flat colour in the other states, the fill where Figma draws none. */
    --_border: linear-gradient(to top right, var(--surface-gradient-start), var(--surface-gradient-end));
    --_radius: var(--zebra-radius-xl) var(--zebra-radius-none) var(--zebra-radius-xl) var(--zebra-radius-xl);
    -webkit-tap-highlight-color: transparent;
    display: inline-flex;
    max-inline-size: 100%;
    vertical-align: middle;
  }
  :host([hidden]) {
    display: none;
  }

  /* ---- chip: control/lg tall, space/lg before the icon, space/xl after ---- */
  .chip {
    display: inline-flex;
    align-items: center;
    gap: var(--space-none);
    box-sizing: border-box;
    max-inline-size: 100%;
    block-size: var(--control-lg);
    margin: 0;
    /* Figma draws the border inside the padding, so its weight comes off each side. */
    padding-block: var(--space-none);
    padding-inline: calc(var(--space-lg) - var(--stroke-thick)) calc(var(--space-xl) - var(--stroke-thick));
    /* A transparent border painted by the background, so a gradient can follow the corners. The fill is an inset
       shadow over the padding box, so it can ease. */
    border: var(--stroke-thick) solid transparent;
    border-radius: var(--_radius);
    background: var(--_border) border-box;
    box-shadow: inset 0 0 0 100vmax var(--_bg);
    color: var(--_fg);
    font: inherit;
    text-align: start;
    white-space: nowrap;
    cursor: pointer;
    /* Focus is the inside border (spec issue "focus"), so there is no outline. */
    outline: none;
    transition:
      box-shadow 0.2s ease-in-out,
      color 0.2s ease-in-out;
  }

  /* ---- icon: control/icon-md, in the label's colour ---- */
  .icon {
    --icon-size: var(--control-icon-md);
    --icon-color: currentColor;
    --icon-border-width: 0px;
    flex: none;
  }

  /* ---- label: body/small, padded space/sm before and space/md after ---- */
  .label {
    min-inline-size: 0;
    overflow: hidden;
    padding-inline: var(--space-sm) var(--space-md);
    font: var(--text-body-small);
    letter-spacing: var(--body-small-letter-spacing);
    text-overflow: ellipsis;
  }

  /* ---- action ---- */
  :host([action="suggestion"]) {
    --_bg: var(--interactive-inverse-background-default);
    --_fg: var(--interactive-inverse-foreground-default);
    --_radius: var(--zebra-radius-xl) var(--zebra-radius-xl) var(--zebra-radius-xl) var(--zebra-radius-none);
  }
  :host([action="utility"]) {
    --_bg: var(--interactive-inverse-background-default);
    --_fg: var(--interactive-inverse-foreground-default);
    --_border: linear-gradient(var(--_bg), var(--_bg));
    --_radius: var(--zebra-radius-xl);
  }

  /* ---- state: hover. The fill stays; utility does not change ---- */
  @media (hover: hover), (hover: none) and (pointer: fine) {
    :host(:not([action="utility"]):not([disabled])) .chip:hover {
      --_border: linear-gradient(var(--border-gradient-end), var(--border-gradient-end));
    }
  }

  /* ---- state: pressed ---- */
  :host(:not([disabled])) .chip:active {
    --_bg: var(--interactive-neutral-background-pressed);
  }
  :host(:is([action="suggestion"], [action="utility"]):not([disabled])) .chip:active {
    --_bg: var(--interactive-inverse-background-pressed);
  }
  :host(:not([action="utility"]):not([disabled])) .chip:active {
    --_border: linear-gradient(var(--border-gradient-start), var(--border-gradient-start));
  }

  /* ---- state: focus. The inside border turns border/focus, on utility too ---- */
  .chip:focus-visible {
    --_border: linear-gradient(var(--border-focus), var(--border-focus));
  }

  /* ---- state: disabled. One look for all three actions, no border ---- */
  :host([disabled]) {
    --_bg: var(--interactive-neutral-background-disabled);
    --_fg: var(--foreground-disabled);
    --_border: linear-gradient(var(--_bg), var(--_bg));
  }
  :host([disabled]) .chip {
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    .chip {
      transition: none;
    }
  }
`;
