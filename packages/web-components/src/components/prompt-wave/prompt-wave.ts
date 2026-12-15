import { LitElement, html, type PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { styleMap } from "lit/directives/style-map.js";
import styles from "./prompt-wave.styles.js";

const BARS = Array.from({ length: 15 }, (_, i) => i);

/**
 * The listening wave of Companion Prompt and Ambient Prompt: 15 bars that
 * follow the sound being dictated. Decorative, so it is hidden from
 * assistive tech. Reduced motion drops the loop. It takes `currentColor`.
 *
 * @spec specs/companion-prompt/companion-prompt.spec.json
 */
@customElement("zds-prompt-wave")
export class ZdsPromptWave extends LitElement {
  static styles = styles;

  /** Holds the wave still (transcribing). */
  @property({ type: Boolean, reflect: true }) still = false;

  /**
   * Sound levels from 0 to 1, one per bar, so the wave mimics the sound
   * pattern being dictated. Fewer than 15 repeat across the bars. Without it
   * the wave plays a set loop.
   */
  @property({ attribute: false }) levels: readonly number[] | null = null;

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute("aria-hidden", "true");
  }

  protected willUpdate(changed: PropertyValues<this>) {
    // `live` only exists for the styles: levels were given, so the loop stops.
    if (changed.has("levels")) this.toggleAttribute("live", !!this.levels?.length);
  }

  protected render() {
    const levels = this.levels?.length ? this.levels : null;
    // --i staggers the loop and --level carries the sound; neither is a themed value.
    return BARS.map((i) => {
      const level = levels ? Math.min(1, Math.max(0, levels[i % levels.length] ?? 0)) : null;
      return html`<span style=${styleMap({ "--i": String(i), "--level": level === null ? null : String(level) })}></span>`;
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zds-prompt-wave": ZdsPromptWave;
  }
}
