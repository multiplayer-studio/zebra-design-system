import { LitElement, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { IconName } from "@zebra-design-system/icons/names";
import styles from "./suggestion-chip.styles.js";
import { defaultTrue } from "../chip/chip.js";
import "../icon/icon.js";

/** What pressing the chip does, which also sets its look and its square corner. */
export type SuggestionChipAction = "prompt" | "suggestion" | "utility";

/**
 * A chip that fires an action when pressed: it sends a suggested prompt to
 * Companion, starts a Companion action, or runs a quick task. It is one
 * native button, never a toggle or a selection; listen for `click`. The
 * slotted text is the label: one line, cut with an ellipsis when it runs
 * out of room.
 *
 * The square corner says where the action comes from. A prompt chip has no
 * top-right radius, because the words become the person's own message. A
 * suggestion chip has no bottom-left radius, because the action is
 * Companion's. A utility chip is rounded all round.
 *
 * Put a row of chips in an element with `role="group"` and a label. Reach
 * for `<zds-assist-chip>` for a contextual action outside Companion, and
 * `<zds-filter-chip>` when the control narrows content.
 *
 * Focus is the chip's own border turning border/focus, as the variants draw
 * it, not an outside ring (spec issue "focus").
 *
 * @slot - The label.
 * @csspart chip - The chip.
 *
 * @spec specs/suggestion-chip/suggestion-chip.spec.json
 */
@customElement("zds-suggestion-chip")
export class ZdsSuggestionChip extends LitElement {
  static styles = styles;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  /**
   * prompt: a suggested prompt in a Companion conversation, sent as the person's own message.
   * suggestion: an action Companion suggests, on a dark overlay.
   * utility: a quick task, on a dark overlay.
   */
  @property({ type: String, reflect: true }) action: SuggestionChipAction = "prompt";

  /** Show the glyph before the label. Defaults to true; `show-leading-icon="false"` turns it off. */
  @property({ type: Boolean, attribute: "show-leading-icon", reflect: true, converter: defaultTrue }) showLeadingIcon = true;

  /** The leading glyph. Figma ships it as `info`. */
  @property({ type: String }) icon: IconName = "info";

  /** The action is unavailable. */
  @property({ type: Boolean, reflect: true }) disabled = false;

  @property({ type: String }) type: "button" | "submit" | "reset" = "button";

  protected render() {
    return html`<button
      part="chip"
      type=${this.type}
      class="zds-suggestion-chip"
      data-action=${this.action}
      data-disabled=${this.disabled ? "" : nothing}
      ?disabled=${this.disabled}
    >
      <!-- Decorative: the label names the action. Icon medium (control/icon-md), rounded family, as the spec pins. -->
      ${this.showLeadingIcon && this.icon
        ? html`<zds-icon class="zds-suggestion-chip__glyph" name=${this.icon} size="medium" .iconStyle=${"rounded"}></zds-icon>`
        : nothing}
      <span class="zds-suggestion-chip__label"><slot></slot></span>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zds-suggestion-chip": ZdsSuggestionChip;
  }
}
