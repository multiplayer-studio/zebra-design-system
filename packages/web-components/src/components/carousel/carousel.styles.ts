import { css } from "lit";

/** Carousel — every colour, space and radius is a semantic token. Sections:
   host, viewport and chevron buttons, track, slide, state. Kept rule-for-rule
   with packages/react-baseui carousel.css; the slides are the slotted children.

   It answers to its container, not the viewport: the host is an inline-size
   container and the slide width is worked out from it.
   No token (spec issue "gaps"): the side slides' 0.94 scale and 0.6 opacity,
   and the caller's --zds-carousel-slide length.

   Spec: specs/carousel/carousel.spec.md */
export default css`

/* ---- host: a container, so slides size to it ---------------------------- */
:host {
  /* The widest a slide gets. Seven control/lg unless the caller sets it. */
  --zds-carousel-slide: calc(var(--control-lg) * 7);
  /* The width in use: never wider than the container less a peek of the next slide on each side. */
  --zds-carousel-slide-used: min(var(--zds-carousel-slide), calc(100cqi - var(--space-2xl) * 2));
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  box-sizing: border-box;
  inline-size: 100%;
  min-inline-size: 0;
}
:host([hidden]) {
  display: none;
}

/* ---- viewport: holds the track and floats the chevron buttons over it --- */
.viewport {
  position: relative;
  min-inline-size: 0;
}
/* The chevron buttons (showArrows): Icon Buttons at the middle of each side, lifted off the cards by a shadow. */
.arrow {
  position: absolute;
  inset-block-start: 50%;
  translate: 0 -50%;
  z-index: 1;
}
.arrow::part(button) {
  box-shadow: var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--shadow-soft);
}
.arrow--previous {
  inset-inline-start: var(--space-xs);
}
.arrow--next {
  inset-inline-end: var(--space-xs);
}
/* Nowhere to go: the button steps aside, so it never covers the first or last card for nothing. */
.arrow[disabled] {
  visibility: hidden;
}
/* Previous points back and next points on, whichever way the page reads. */
:host(:dir(rtl)) .arrow {
  scale: -1 1;
}

/* ---- track: a native scroller that snaps a slide to the centre ---------- */
.track {
  display: flex;
  align-items: stretch;
  gap: var(--space-md);
  box-sizing: border-box;
  /* Room either side so the first and last slides can reach the centre. */
  padding-inline: calc((100cqi - var(--zds-carousel-slide-used)) / 2);
  /* Clear of the focus ring and the cards' own edges. */
  padding-block: var(--space-2xs);
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  /* Side slides bring themselves to the centre when pressed. */
  cursor: pointer;
  outline: none;
}
.track::-webkit-scrollbar {
  display: none;
}

/* ---- slide: one slotted child, stretched to the tallest in the row ------ */
/* 100% is the track less its side padding, which is the slide width in use. */
::slotted(*) {
  flex: none;
  box-sizing: border-box;
  inline-size: 100%;
  min-inline-size: 0;
  scroll-snap-align: center;
  scroll-snap-stop: always;
  /* Side slides step back. */
  opacity: 0.6;
  transform: scale(0.94);
  transition: opacity var(--animations-smooth), transform var(--animations-smooth);
  user-select: none;
}
::slotted([data-current]) {
  opacity: 1;
  transform: none;
  cursor: auto;
  user-select: auto;
}

/* ---- state -------------------------------------------------------------- */
.track:focus-visible {
  outline: var(--stroke-thick) solid var(--focus-outline);
  outline-offset: calc(var(--stroke-thick) * -1);
  border-radius: var(--radius-sm);
}
/* Mouse drag, and a move to another slide: snapping waits until the track is at rest. */
.track:is([data-dragging], [data-moving]) {
  scroll-snap-type: none;
}
.track[data-dragging] {
  cursor: grabbing;
  user-select: none;
}
.track[data-dragging] ::slotted(*) {
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) {
  ::slotted(*) {
    transition: none;
  }
}
`;
