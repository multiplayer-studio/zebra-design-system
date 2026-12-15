import { LitElement, html, nothing } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import styles from "./carousel.styles.js";
import "../button/icon-button/icon-button.js";
import "./carousel-indicators.js";
import type { CarouselState, ZetaCarouselIndicators } from "./carousel-indicators.js";

// On unless the attribute says "false", so showIndicators="false" works in plain HTML.
const ON_UNLESS_FALSE = { fromAttribute: (v: string | null) => v !== "false" };

const DRAG_START = 4; // px the pointer travels before a press becomes a drag
const DRAG_STEP = 40; // px of drag that always moves one slide on
const SETTLE = 140; // ms without a scroll event before the track counts as at rest

/**
 * A row of cards with one in focus at the centre and its neighbours peeking
 * in at the sides. Swipe it, drag it with a mouse, press a card at the side
 * to bring it to the centre, use the arrow keys, or press a dot or a chevron
 * button. Each child is one slide; `<zeta-card>` is the usual one.
 *
 * It sizes to its container, not the screen: slides narrow to fit and the
 * next one always peeks in. The track is a native scroller with snap points,
 * so touch and trackpad swipes are the browser's own.
 *
 * Only the slide in focus can be used. The others are inert until they are
 * brought to the centre, so the first press on a side card never fires a
 * button inside it.
 *
 * Spec `Slide` (first, middle, last) is derived from `index` and is not a
 * property (spec issue "Slide").
 *
 * To put the controls outside the carousel, give it an id and point a
 * `<zeta-carousel-indicators for="…">` at it, or call `previous()`, `next()`
 * and `goTo()` from buttons of your own.
 *
 * @slot - The slides, one per child.
 * @event {CustomEvent<{index: number}>} indexChange - The track came to rest on another slide, or a control moved it. `detail.index`.
 * @event {CustomEvent} carouselState - Not bubbling. The index, count or scroll progress changed; outside controls listen for it.
 * @part track - The scroller.
 * @cssproperty --carousel-slide - The widest a slide gets. Same as `slideSize`.
 *
 * @figma https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9437-2643
 * @storybook ?path=/docs/components-carousel--docs
 */
@customElement("zeta-carousel")
export class ZetaCarousel extends LitElement {
  /** Names the carousel for assistive technology, e.g. "Featured products". Required. */
  @property({ type: String }) label = "";

  /** The slide in focus, from 0. Set it to move the carousel; it follows swipes too. */
  @property({ type: Number }) index = 0;

  /** Show the dots under the track. Defaults to true; `showIndicators="false"` turns them off. */
  @property({ type: Boolean, converter: ON_UNLESS_FALSE }) showIndicators: boolean = true;

  /** Show a floating chevron button at each side of the track. */
  @property({ type: Boolean, reflect: true }) showArrows: boolean = false;

  /** The widest a slide gets, as any CSS length. Defaults to seven control/lg. */
  @property({ type: String }) slideSize?: string;

  /** Accessible name of the previous button. */
  @property({ type: String }) previousLabel = "Previous slide";

  /** Accessible name of the next button. */
  @property({ type: String }) nextLabel = "Next slide";

  /** Accessible name of a slide. Defaults to "2 of 5". */
  @property({ attribute: false }) slideLabel: (index: number, count: number) => string = (i, n) => `${i + 1} of ${n}`;

  /** Accessible name of a dot. Defaults to "Go to slide 2". */
  @property({ attribute: false }) indicatorLabel?: (index: number, count: number) => string;

  static styles = [super.styles ?? [], styles];

  @query(".track") private track!: HTMLDivElement;
  @query("zeta-carousel-indicators") private indicators?: ZetaCarouselIndicators;

  private slides: HTMLElement[] = [];
  /** Where the track is, as a slide number with a fraction. */
  progress = 0;
  // The slide a programmatic scroll is heading for. While set, slides passed on the way are not reported.
  private target: number | null = null;
  private settleTimer?: ReturnType<typeof setTimeout>;
  private frame = 0;
  private drag: { x: number; scroll: number; from: number; moved: boolean; id: number } | null = null;
  private suppressClick = false;
  private ro?: ResizeObserver;
  private started = false;

  /** How many slides there are. */
  get count() {
    return this.slides.length;
  }

  /** Move the focus to a slide. */
  goTo(index: number, smooth = true) {
    const next = this.clamp(index);
    if (next !== this.index) {
      this.index = next;
      this.announce();
    }
    this.scrollToSlide(next, smooth);
  }
  previous() {
    this.goTo(this.index - 1);
  }
  next() {
    this.goTo(this.index + 1);
  }

  private clamp(i: number) {
    return Math.min(Math.max(i, 0), Math.max(this.count - 1, 0));
  }
  private announce() {
    this.dispatchEvent(new CustomEvent("indexChange", { detail: { index: this.index }, bubbles: true, composed: true }));
  }
  private tell() {
    const detail: CarouselState = { index: this.index, count: this.count, progress: this.progress };
    this.dispatchEvent(new CustomEvent("carouselState", { detail }));
  }

  /** How far the track must scroll to centre a slide. A distance, so it holds in right-to-left too. */
  private offsetTo(el: HTMLElement) {
    const t = this.track.getBoundingClientRect();
    const s = el.getBoundingClientRect();
    return s.left + s.width / 2 - (t.left + t.width / 2);
  }
  private nearest() {
    let best = 0;
    let dist = Infinity;
    this.slides.forEach((el, i) => {
      const d = Math.abs(this.offsetTo(el));
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return best;
  }
  private paintProgress() {
    const els = this.slides;
    if (!els.length || !this.track) return;
    const step = els.length > 1 ? this.offsetTo(els[1]) - this.offsetTo(els[0]) : 0;
    const at = step ? -this.offsetTo(els[0]) / step : 0;
    this.progress = Math.min(Math.max(at, 0), els.length - 1);
    this.indicators?.setProgress(this.progress);
    this.tell();
  }
  private scrollToSlide(i: number, smooth: boolean) {
    const el = this.slides[i];
    if (!this.track || !el) return;
    const by = this.offsetTo(el);
    if (Math.abs(by) < 1) {
      this.target = null;
      return;
    }
    this.target = i;
    const animate = smooth && !(typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);
    // Snap points would catch a scroll on its way past, so snapping waits until the track is at rest.
    this.track.setAttribute("data-moving", "");
    this.track.scrollBy({ left: by, behavior: animate ? "smooth" : "instant" });
  }
  private setCurrent(i: number) {
    if (i === this.index) return;
    this.index = i;
    this.announce();
  }

  private settle = () => {
    this.target = null;
    this.track.removeAttribute("data-moving");
    if (this.drag) return;
    this.track.removeAttribute("data-dragging");
    // A scroll that was cut short leaves another slide at the centre: that one is current.
    this.setCurrent(this.nearest());
  };
  private onScroll = () => {
    clearTimeout(this.settleTimer);
    this.settleTimer = setTimeout(this.settle, SETTLE);
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.paintProgress();
      if (this.target !== null) return;
      this.setCurrent(this.nearest());
    });
  };

  // Mouse drag. Touch and trackpad swipes are the scroller's own.
  private onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    this.drag = { x: e.clientX, scroll: this.track.scrollLeft, from: this.index, moved: false, id: e.pointerId };
  };
  private onPointerMove = (e: PointerEvent) => {
    const d = this.drag;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < DRAG_START) return;
      d.moved = true;
      this.track.setAttribute("data-dragging", "");
      this.track.setPointerCapture(e.pointerId);
    }
    this.track.scrollLeft = d.scroll - dx;
  };
  private endDrag = (e: PointerEvent) => {
    const d = this.drag;
    if (!d || e.pointerId !== d.id) return;
    this.drag = null;
    if (!d.moved) return;
    this.suppressClick = true;
    setTimeout(() => (this.suppressClick = false), 0);
    const dx = e.clientX - d.x;
    let next = this.nearest();
    // A short, clear drag still moves one slide on. Scroll direction, so it holds in right-to-left.
    if (next === d.from && Math.abs(dx) > DRAG_STEP) {
      const forward = this.track.scrollLeft > d.scroll;
      const rtl = getComputedStyle(this.track).direction === "rtl";
      next = d.from + (forward !== rtl ? 1 : -1);
    }
    // Snapping stays off until the track is at rest, so letting go never jumps.
    this.goTo(next);
    // Already centred, so no scroll will follow to end the drag.
    if (this.target === null) this.track.removeAttribute("data-dragging");
  };

  // A press on a side card brings it to the centre. Side cards are inert, so the press lands on the track.
  private onClickCapture = (e: MouseEvent) => {
    if (this.suppressClick) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const i = this.slides.findIndex((el) => {
      const r = el.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    });
    if (i >= 0 && i !== this.index) {
      e.preventDefault();
      e.stopPropagation();
      this.goTo(i);
    }
  };

  private onKeyDown = (e: KeyboardEvent) => {
    if (e.composedPath()[0] !== this.track) return; // keys typed inside a card stay there
    const rtl = getComputedStyle(this.track).direction === "rtl";
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (step) this.goTo(this.index + (rtl ? -step : step));
    else if (e.key === "Home") this.goTo(0);
    else if (e.key === "End") this.goTo(this.count - 1);
    else return;
    e.preventDefault();
  };

  private onSlotChange = (e: Event) => {
    this.slides = (e.target as HTMLSlotElement).assignedElements({ flatten: true }) as HTMLElement[];
    this.index = this.clamp(this.index);
    this.markSlides();
    this.requestUpdate();
    void this.updateComplete.then(() => {
      // Start on the right slide, before the first paint of the slides.
      this.scrollToSlide(this.index, false);
      this.target = null;
      this.paintProgress();
      this.started = true;
    });
  };

  /** Says which slide is current: the others step back and are inert. */
  private markSlides() {
    this.slides.forEach((el, i) => {
      el.toggleAttribute("data-current", i === this.index);
      el.inert = i !== this.index;
      el.setAttribute("role", "group");
      el.setAttribute("aria-roledescription", "slide");
      el.setAttribute("aria-label", this.slideLabel(i, this.count));
    });
  }

  connectedCallback() {
    super.connectedCallback?.();
    this.setAttribute("role", "group");
    this.setAttribute("aria-roledescription", "carousel");
  }
  disconnectedCallback() {
    this.ro?.disconnect();
    cancelAnimationFrame(this.frame);
    clearTimeout(this.settleTimer);
    super.disconnectedCallback?.();
  }

  protected firstUpdated() {
    this.track.addEventListener("scroll", this.onScroll, { passive: true });
    // The container changed size: keep the current slide at the centre.
    if (typeof ResizeObserver === "function") {
      this.ro = new ResizeObserver(() => {
        this.scrollToSlide(this.index, false);
        this.paintProgress();
      });
      this.ro.observe(this.track);
    }
  }

  protected willUpdate(changed: Map<string, unknown>) {
    // Before the slides are counted there is no upper end to hold the index to.
    if (changed.has("index")) this.index = this.count ? this.clamp(Number(this.index) || 0) : Math.max(Number(this.index) || 0, 0);
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("label")) {
      if (this.label) this.setAttribute("aria-label", this.label);
      else this.removeAttribute("aria-label");
    }
    if (changed.has("slideSize")) {
      if (this.slideSize) this.style.setProperty("--carousel-slide", this.slideSize);
      else this.style.removeProperty("--carousel-slide");
    }
    if (changed.has("index") || changed.has("slideLabel")) {
      this.markSlides();
      // The index was set from outside: follow it.
      if (this.started && this.target === null && this.slides[this.index] && Math.abs(this.offsetTo(this.slides[this.index])) >= 1 && this.nearest() !== this.index) {
        this.scrollToSlide(this.index, true);
      }
      this.tell();
    }
  }

  protected render() {
    const arrows = this.showArrows && this.count > 1;
    return html`<div class="viewport">
        <div
          part="track"
          class="track"
          tabindex="0"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.endDrag}
          @pointercancel=${this.endDrag}
          @click=${{ handleEvent: this.onClickCapture, capture: true }}
          @dragstart=${(e: Event) => e.preventDefault()}
          @keydown=${this.onKeyDown}
        >
          <slot @slotchange=${this.onSlotChange}></slot>
        </div>
        ${arrows
          ? html`<zeta-icon-button class="arrow arrow--previous" flavor="contrast" shape="full" aria-label=${this.previousLabel} ?disabled=${this.index <= 0} @click=${() => this.previous()}
                >chevron-left</zeta-icon-button
              >
              <zeta-icon-button class="arrow arrow--next" flavor="contrast" shape="full" aria-label=${this.nextLabel} ?disabled=${this.index >= this.count - 1} @click=${() => this.next()}
                >chevron-right</zeta-icon-button
              >`
          : nothing}
      </div>
      ${this.showIndicators
        ? html`<zeta-carousel-indicators
            .count=${this.count}
            .index=${this.index}
            .indicatorLabel=${this.indicatorLabel ?? ((i: number) => `Go to slide ${i + 1}`)}
            @select=${(e: CustomEvent<{ index: number }>) => this.goTo(e.detail.index)}
          ></zeta-carousel-indicators>`
        : nothing}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-carousel": ZetaCarousel;
  }
}
