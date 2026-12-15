import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import { iconNames } from "@zebra-design-system/icons/names";
import "../src/components/suggestion-chip/suggestion-chip.js";

const ACTIONS = ["prompt", "suggestion", "utility"] as const;
const row = (c: unknown) => html`<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">${c}</div>`;
const cap = (t: string) => html`<div style="font:500 12px/1.4 system-ui;opacity:.7">${t}</div>`;

const meta: Meta = {
  title: "Components/Chips/Suggestion Chip",
  component: "zds-suggestion-chip",
  tags: ["autodocs"],
  argTypes: { action: { control: "inline-radio", options: ACTIONS }, icon: { control: "select", options: iconNames } },
  args: { label: "Suggested prompt/action", action: "prompt", icon: "info", showLeadingIcon: true, disabled: false },
  render: (a) => html`<zds-suggestion-chip action=${a.action} icon=${a.icon} .showLeadingIcon=${a.showLeadingIcon} ?disabled=${a.disabled}>${a.label}</zds-suggestion-chip>`,
  decorators: [(story) => html`<div class="ext-companion" style="padding:24px">${story()}</div>`],
};
export default meta;
type Story = StoryObj;

export const Playground: Story = {};

/** The three actions. The square corner says where the action comes from: the person (top right), Companion (bottom left) or neither. */
export const Action: Story = {
  render: () => html`<div style="display:grid;gap:24px">
    ${ACTIONS.map((a) => html`<div style="display:grid;gap:8px">${cap(`action="${a}"`)}${row(html`<zds-suggestion-chip action=${a}>Suggested prompt/action</zds-suggestion-chip>`)}</div>`)}
  </div>`,
};

/** Hover, pressed and focus come from interaction: try them. Focus turns the border, with no outside ring. */
export const State: Story = { render: () => row(ACTIONS.map((a) => html`<zds-suggestion-chip action=${a}>Suggested prompt/action</zds-suggestion-chip>`)) };

/** Disabled looks the same for all three actions. */
export const Disabled: Story = { render: () => row(ACTIONS.map((a) => html`<zds-suggestion-chip action=${a} disabled>Suggested prompt/action</zds-suggestion-chip>`)) };

/** Without the leading glyph, and with one that names the action. */
export const ShowLeadingIcon: Story = {
  render: () => html`<div style="display:grid;gap:24px">
    ${row(ACTIONS.map((a) => html`<zds-suggestion-chip action=${a} show-leading-icon="false">Suggested prompt/action</zds-suggestion-chip>`))}
    ${row(html`<zds-suggestion-chip action="prompt" icon="companion">What sold best this week?</zds-suggestion-chip>
      <zds-suggestion-chip action="suggestion" icon="ai-stars">Summarise</zds-suggestion-chip>
      <zds-suggestion-chip action="utility" icon="copy-file">Copy</zds-suggestion-chip>`)}
  </div>`,
};

/** A row of suggestions in a group. A long label is cut with an ellipsis when the chip runs out of room. */
export const Group: Story = {
  render: () => html`<div role="group" aria-label="Suggested prompts" style="display:flex;flex-wrap:wrap;gap:8px;max-inline-size:360px">
    <zds-suggestion-chip>What sold best this week?</zds-suggestion-chip>
    <zds-suggestion-chip>Show the store's open tasks</zds-suggestion-chip>
    <zds-suggestion-chip>Help analyze the recent trend in my sales and outline next steps for the different categories</zds-suggestion-chip>
  </div>`,
};

export const ThemingCascade: Story = {
  render: () => html`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
    ${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map((cls) => html`
      <div class=${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">
        ${cap(cls || "base / light")}
        ${row(html`${ACTIONS.map((a) => html`<zds-suggestion-chip action=${a}>Ask</zds-suggestion-chip>`)}<zds-suggestion-chip disabled>Ask</zds-suggestion-chip>`)}
      </div>`)}
  </div>`,
};
