import { html, LitElement, type PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { styleMap } from "lit/directives/style-map.js";
import styles from "./prompt-wave.styles.js";

const BARS = Array.from({ length: 15 }, (_, i) => i);

/** The listening wave of Companion Prompt and Ambient Prompt: 15 bars that follow the sound being dictated.
 *
 * It is decorative, so it is hidden from assistive tech. Reduced motion drops the loop. It takes the text colour
 * of whatever holds it.
 *
 * @figma https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9393-1696
 * @storybook ?path=/docs/components-companion-prompt--docs
 */
@customElement("zeta-prompt-wave")
export class ZetaPromptWave extends LitElement {
  /** Holds the wave still (transcribing). */
  @property({ type: Boolean, reflect: true }) still: boolean = false;

  /** Sound levels from 0 to 1, one per bar, so the wave mimics the sound being dictated. Without it the wave loops. */
  @property({ attribute: false }) levels: readonly number[] | null = null;

  static styles = [super.styles ?? [], styles];

  connectedCallback() {
    super.connectedCallback?.();
    this.setAttribute("aria-hidden", "true");
  }

  protected willUpdate(changed: PropertyValues<this>) {
    // `live` only exists for the styles: levels were given, so the loop stops.
    if (changed.has("levels")) this.toggleAttribute("live", !!this.levels?.length);
  }

  protected render() {
    const levels = this.levels?.length ? this.levels : null;
    // --i staggers the loop and --level carries the sound; neither is a themed value.
    return BARS.map(i => {
      const level = levels ? Math.min(1, Math.max(0, levels[i % levels.length] ?? 0)) : null;
      return html`<span style=${styleMap({ "--i": String(i), "--level": level === null ? null : String(level) })}></span>`;
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-prompt-wave": ZetaPromptWave;
  }
}
