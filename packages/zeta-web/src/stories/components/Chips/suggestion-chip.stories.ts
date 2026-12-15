import type { Meta, StoryObj } from "@storybook/web-components";
import { ZetaSuggestionChip } from "../../../components/chips/suggestion-chip/suggestion-chip.js";
import { html } from "lit";
import { ZetaIconNameList } from "../../../icons.js";

const ACTIONS = ["prompt", "suggestion", "utility"] as const;

const meta: Meta<ZetaSuggestionChip> = {
  component: "zeta-suggestion-chip",
  title: "Components/Chips",
  args: {
    action: "prompt",
    showLeadingIcon: true,
    icon: "info",
    disabled: false,
    slot: "Suggested prompt/action"
  },
  argTypes: {
    action: { options: ACTIONS, control: { type: "inline-radio" } },
    icon: { options: ZetaIconNameList, control: "select" }
  },
  parameters: {
    design: {
      url: "https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9424-1173"
    },
    status: {
      type: "ready"
    }
  }
};

export default meta;

export const SuggestionChip: StoryObj<ZetaSuggestionChip> = {
  render: args =>
    html`<div data-brand="companion">
      <zeta-suggestion-chip action=${args.action} .showLeadingIcon=${args.showLeadingIcon} .icon=${args.icon} ?disabled=${args.disabled}
        >${args.slot}</zeta-suggestion-chip
      >
    </div>`
};

/** Each action, enabled, without its icon, and disabled. Hover, press and focus them: focus turns the border. */
export const SuggestionChipStates: StoryObj<ZetaSuggestionChip> = {
  render: () =>
    html`<div data-brand="companion" style="display: grid; gap: var(--space-sm); justify-items: start;">
      ${ACTIONS.map(
        action =>
          html`<div style="display: flex; gap: var(--space-sm);">
            <zeta-suggestion-chip action=${action}>Suggested prompt/action</zeta-suggestion-chip>
            <zeta-suggestion-chip action=${action} .showLeadingIcon=${false}>Suggested prompt/action</zeta-suggestion-chip>
            <zeta-suggestion-chip action=${action} disabled>Suggested prompt/action</zeta-suggestion-chip>
          </div>`
      )}
    </div>`
};

/** A row of prompts in a group. A long label is cut with an ellipsis. */
export const SuggestionChipGroup: StoryObj<ZetaSuggestionChip> = {
  render: () =>
    html`<div
      data-brand="companion"
      role="group"
      aria-label="Suggested prompts"
      style="display: flex; flex-wrap: wrap; gap: var(--space-sm); max-inline-size: 360px;"
    >
      <zeta-suggestion-chip>What sold best this week?</zeta-suggestion-chip>
      <zeta-suggestion-chip>Show the store's open tasks</zeta-suggestion-chip>
      <zeta-suggestion-chip>Help analyze the recent trend in my sales and outline next steps for the different categories</zeta-suggestion-chip>
    </div>`
};
