import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { Icon, type IconName } from "../icon/Icon.js";
import "./suggestion-chip.css";

/** What pressing the chip does, which also sets its look and its square corner. */
export type SuggestionChipAction = "prompt" | "suggestion" | "utility";

export interface SuggestionChipProps extends Omit<React.ComponentPropsWithoutRef<typeof BaseButton>, "className"> {
  /**
   * prompt: a suggested prompt in a Companion conversation, sent as the person's own message.
   * suggestion: an action Companion suggests, on a dark overlay.
   * utility: a quick task, on a dark overlay.
   */
  action?: SuggestionChipAction;
  /** Show the glyph before the label. */
  showLeadingIcon?: boolean;
  /** The leading glyph. Figma ships it as `info`. */
  icon?: IconName;
  className?: string;
}

/**
 * A chip that fires an action when pressed: it sends a suggested prompt to
 * Companion, starts a Companion action, or runs a quick task. It is a
 * button, never a toggle or a selection. The children are the label: one
 * line, cut with an ellipsis when it runs out of room.
 *
 * The square corner says where the action comes from. A prompt chip has no
 * top-right radius, because the words become the person's own message. A
 * suggestion chip has no bottom-left radius, because the action is
 * Companion's. A utility chip is rounded all round.
 *
 * Put a row of chips in an element with `role="group"` and a label. Reach
 * for AssistChip for a contextual action outside Companion, and FilterChip
 * when the control narrows content.
 *
 * Focus is the chip's own border turning border/focus, as the variants draw
 * it, not an outside ring (spec issue "focus").
 *
 * @spec specs/suggestion-chip/suggestion-chip.spec.json
 */
export const SuggestionChip = React.forwardRef<HTMLElement, SuggestionChipProps>(function SuggestionChip(
  { action = "prompt", showLeadingIcon = true, icon = "info", className, children, ...rest },
  ref,
) {
  return (
    <BaseButton ref={ref} {...rest} className={["zds-suggestion-chip", className].filter(Boolean).join(" ")} data-action={action}>
      {/* Decorative: the label names the action. Icon medium (control/icon-md), rounded family, as the spec pins. */}
      {showLeadingIcon && icon ? <Icon className="zds-suggestion-chip__glyph" name={icon} size="medium" iconStyle="rounded" /> : null}
      <span className="zds-suggestion-chip__label">{children}</span>
    </BaseButton>
  );
});
