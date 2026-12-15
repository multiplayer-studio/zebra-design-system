import { LitElement, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import styles from "./carousel-indicators.styles.js";

/** What a carousel tells its controls: the slide in focus, how many there are, and where the track is. */
export interface CarouselState {
  index: number;
  count: number;
  /** A slide number with a fraction: 1.5 is half way from the second slide to the third. */
  progress: number;
}

/** The part of `<zeta-carousel>` that outside controls use. */
interface CarouselLike extends HTMLElement {
  index: number;
  count: number;
  progress: number;
  goTo(index: number): void;
}

/**
 * The carousel's dots: one per slide, and a pill that slides to the current
 * one, following a swipe as it happens. `<zeta-carousel>` draws these itself
 * when `show-indicators` is on.
 *
 * To put them somewhere else on the page, set `for` to the carousel's id.
 * They then follow it and move it, and `count` and `index` need not be set.
 *
 * @event {CustomEvent<{index: number}>} select - A dot was pressed. `detail.index` is its slide.
 * @part indicators - The row of dots.
 *
 * @figma https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9437-2824
 * @storybook ?path=/docs/components-carousel--docs
 */
@customElement("zeta-carousel-indicators")
export class ZetaCarouselIndicators extends LitElement {

  /** How many slides there are. Spec `Current` has five options because the sample has five slides. */
  @property({ type: Number }) count = 0;

  /** The slide in focus, from 0. Spec `Current`, which counts from 1. */
  @property({ type: Number }) index = 0;

  /** The id of a `<zeta-carousel>` to follow and move. */
  @property({ type: String, attribute: "for" }) htmlFor?: string;

  /** Names the group of dots. */
  @property({ type: String }) label = "Slides";

  /** Accessible name of a dot. Defaults to "Go to slide 2". */
  @property({ attribute: false }) indicatorLabel: (index: number, count: number) => string = (i) => `Go to slide ${i + 1}`;

  static styles = [super.styles ?? [], styles];

  private linked: CarouselLike | null = null;
  private at: number | null = null;

  /** Where the pill sits, as a slide number with a fraction. Written straight to the style, so it follows every frame. */
  setProgress(progress: number) {
    this.at = progress;
    this.renderRoot.querySelector<HTMLElement>(".indicators")?.style.setProperty("--carousel-progress", String(progress));
  }

  private onState = (e: Event) => {
    const s = (e as CustomEvent<CarouselState>).detail;
    this.count = s.count;
    this.index = s.index;
    this.setProgress(s.progress);
  };

  private link() {
    this.unlink();
    if (!this.htmlFor) return;
    const root = this.getRootNode() as Document | ShadowRoot;
    const el = root.getElementById?.(this.htmlFor) as CarouselLike | null;
    if (!el) return;
    this.linked = el;
    el.addEventListener("carouselState", this.onState);
    // Pick up where the carousel already is, once it is defined.
    void customElements.whenDefined(el.localName).then(() => {
      if (this.linked !== el) return;
      this.count = el.count;
      this.index = el.index;
      this.setProgress(el.progress);
    });
  }
  private unlink() {
    this.linked?.removeEventListener("carouselState", this.onState);
    this.linked = null;
  }

  connectedCallback() {
    super.connectedCallback?.();
    this.link();
  }
  disconnectedCallback() {
    this.unlink();
    super.disconnectedCallback?.();
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("htmlFor") && this.isConnected) this.link();
    // No live progress yet: the pill sits on the current dot.
    if (this.at !== null) this.setProgress(this.at);
    else if (changed.has("index")) {
      this.setProgress(this.index);
      this.at = null;
    }
  }

  private select(i: number) {
    this.dispatchEvent(new CustomEvent("select", { detail: { index: i }, bubbles: true, composed: true }));
    this.linked?.goTo(i);
  }

  protected render() {
    if (this.count < 2) return nothing;
    return html`<div part="indicators" class="indicators" role="group" aria-label=${this.label} style="--carousel-count:${this.count}">
      ${Array.from(
        { length: this.count },
        (_, i) => html`<button
          type="button"
          class="dot"
          aria-label=${this.indicatorLabel(i, this.count)}
          aria-current=${i === this.index ? "true" : nothing}
          @click=${() => this.select(i)}
        ></button>`
      )}
      <!-- The pill that marks the current slide. It slides with the track, so it is not a dot's own state. -->
      <span class="thumb" aria-hidden="true"></span>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-carousel-indicators": ZetaCarouselIndicators;
  }
}
