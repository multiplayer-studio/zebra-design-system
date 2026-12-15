import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { SuggestionChip, type SuggestionChipAction } from "../src/index.js";

const ACTIONS: SuggestionChipAction[] = ["prompt", "suggestion", "utility"];
const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ display: "grid", gap: 8 }}>
    <code style={{ font: "12px/16px ui-monospace, monospace", opacity: 0.7 }}>{label}</code>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>{children}</div>
  </div>
);

const meta: Meta<typeof SuggestionChip> = {
  title: "Components/Chips/Suggestion Chip",
  component: SuggestionChip,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "A chip that fires an action when pressed: a suggested prompt, a Companion action or a quick task. Shown in the Companion theme." } } },
  argTypes: {
    action: { control: "inline-radio", options: ACTIONS },
    icon: { control: "text" },
    onClick: { action: "click" },
  },
  args: { action: "prompt", showLeadingIcon: true, icon: "info", disabled: false, children: "Suggested prompt/action" },
  decorators: [(Story) => <div className="ext-companion" style={{ padding: 24 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof SuggestionChip>;

export const Playground: Story = {};

/** The three actions. The square corner says where the action comes from: the person (top right), Companion (bottom left) or neither. */
export const Action: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      {ACTIONS.map((a) => <Row key={a} label={`action="${a}"`}><SuggestionChip {...args} action={a} /></Row>)}
    </div>
  ),
};

/** Disabled looks the same for all three actions. Hover, pressed and focus are CSS states: try them. Focus turns the border, with no outside ring. */
export const Disabled: Story = {
  render: (args) => <Row label="disabled">{ACTIONS.map((a) => <SuggestionChip key={a} {...args} action={a} disabled />)}</Row>,
};

/** Without the leading glyph, and with one that names the action. */
export const LeadingIcon: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      <Row label="showLeadingIcon={false}">{ACTIONS.map((a) => <SuggestionChip key={a} {...args} action={a} showLeadingIcon={false} />)}</Row>
      <Row label="icon">
        <SuggestionChip action="prompt" icon="companion">What sold best this week?</SuggestionChip>
        <SuggestionChip action="suggestion" icon="ai-stars">Summarise</SuggestionChip>
        <SuggestionChip action="utility" icon="copy-file">Copy</SuggestionChip>
      </Row>
    </div>
  ),
};

/** A row of suggestions in a group. A long label is cut with an ellipsis when the chip runs out of room. */
export const Group: Story = {
  render: () => (
    <div role="group" aria-label="Suggested prompts" style={{ display: "flex", flexWrap: "wrap", gap: 8, maxInlineSize: 360 }}>
      <SuggestionChip>What sold best this week?</SuggestionChip>
      <SuggestionChip>Show the store's open tasks</SuggestionChip>
      <SuggestionChip>Help analyze the recent trend in my sales and outline next steps for the different categories</SuggestionChip>
    </div>
  ),
};
