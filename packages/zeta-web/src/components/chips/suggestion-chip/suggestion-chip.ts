import { html, LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import "../../icon/icon.js";
import type { ZetaIconName } from "../../../icons.js";
import styles from "./suggestion-chip.styles.js";

/** What pressing the chip does, which also sets its look and its square corner. */
export type SuggestionChipAction = "prompt" | "suggestion" | "utility";

// On unless the attribute says "false", so showLeadingIcon="false" works in plain HTML.
const ON_UNLESS_FALSE = { fromAttribute: (v: string | null) => v !== "false" };

/** Fires an action when pressed: a suggested prompt in a Companion conversation, an action Companion suggests, or a
 * quick task. It is a button, never a toggle. The square corner shows where the action comes from: prompt has none
 * top right, because the words become the person's own message; suggestion has none bottom left, because the action
 * is Companion's; utility is rounded all round.
 *
 * The label is one line, cut with an ellipsis when the chip runs out of room. Put a row of chips in a group with a
 * label. Use Assist Chip for a contextual action outside Companion, and Filter Chip to narrow content.
 *
 * Focus is the chip's own border turning border/focus, as Figma draws it, not an outside ring (spec issue "focus").
 *
 * @figma https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9424-1173
 * @storybook ?path=/docs/components-chips--docs
 *
 * @slot - The label.
 * @part chip - The chip.
 */
@customElement("zeta-suggestion-chip")
export class ZetaSuggestionChip extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  /** prompt: a suggested prompt, sent as the person's own message. suggestion: an action Companion suggests, on a
   * dark overlay. utility: a quick task, on a dark overlay. */
  @property({ type: String, reflect: true }) action: SuggestionChipAction = "prompt";

  /** Shows the icon before the label. */
  @property({ type: Boolean, converter: ON_UNLESS_FALSE }) showLeadingIcon: boolean = true;

  /** The leading glyph. */
  @property({ type: String }) icon: ZetaIconName = "info";

  /** The action is unavailable. */
  @property({ type: Boolean, reflect: true }) disabled: boolean = false;

  static styles = [super.styles ?? [], styles];

  protected render() {
    // The icon is decorative: the label names the action. Rounded family, as the spec pins.
    return html`<button part="chip" class="chip" type="button" ?disabled=${this.disabled}>
      ${this.showLeadingIcon && this.icon ? html`<zeta-icon class="icon" rounded aria-hidden="true">${this.icon}</zeta-icon>` : nothing}
      <span class="label"><slot></slot></span>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-suggestion-chip": ZetaSuggestionChip;
  }
}
