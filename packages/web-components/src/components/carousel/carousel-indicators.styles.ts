import { css } from "lit";

/** Carousel Indicators — every value is a semantic token. Kept rule-for-rule
   with the indicators section of packages/react-baseui carousel.css.

   The dots and the pill take the tokens the variants bind, not the ones the
   metadata names (spec issue "Colour", warn). The hovered dot follows the
   metadata, as no variant draws it (spec issue "dot hover", warn).

   Spec: specs/carousel/carousel.spec.md */
export default css`
:host {
  display: flex;
  justify-content: center;
  max-inline-size: 100%;
}
:host([hidden]) {
  display: none;
}

/* Every dot keeps its size and place. The pill is one element moved by
   --zds-carousel-progress, so it follows a swipe and never pushes the dots around. */
.indicators {
  --zds-carousel-direction: 1;
  position: relative;
  display: flex;
  max-inline-size: 100%;
  gap: var(--space-none);
}
:host(:dir(rtl)) .indicators {
  --zds-carousel-direction: -1;
}

/* The button is the target (control/xs); the dot is drawn inside it. Dots share the row and narrow together when there are many. */
.dot {
  display: inline-grid;
  place-items: center;
  flex: 1 1 var(--control-xs);
  box-sizing: border-box;
  block-size: var(--control-xs);
  inline-size: var(--control-xs);
  min-inline-size: var(--space-sm);
  margin: 0;
  padding: var(--space-none);
  border: 0;
  border-radius: var(--radius-pill);
  background: none;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.dot::before {
  content: "";
  inline-size: var(--space-sm);
  max-inline-size: 100%;
  block-size: var(--space-sm);
  border-radius: var(--radius-pill);
  background: var(--interactive-neutral-foreground-disabled);
  transition: background-color var(--animations-smooth);
}

/* One dot's worth of the row, moved a whole dot per slide. The pill is drawn inside it. */
.thumb {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  display: grid;
  place-items: center;
  inline-size: calc(100% / var(--zds-carousel-count, 1));
  transform: translateX(calc(var(--zds-carousel-progress, 0) * var(--zds-carousel-direction) * 100%));
  pointer-events: none;
  will-change: transform;
}
.thumb::before {
  content: "";
  inline-size: var(--space-xl);
  max-inline-size: 100%;
  block-size: var(--space-sm);
  border-radius: var(--radius-pill);
  background: var(--interactive-neutral-foreground-default);
}

@media (hover: hover) {
  .dot:not([aria-current="true"]):hover::before {
    background: var(--interactive-inverse-background-hover);
  }
}
.dot:focus-visible {
  outline: var(--stroke-thick) solid var(--focus-outline);
}
@media (prefers-reduced-motion: reduce) {
  .dot::before {
    transition: none;
  }
}
`;
