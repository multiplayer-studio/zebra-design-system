import type { Meta, StoryObj } from "@storybook/web-components";
import { html, nothing } from "lit";
import "../src/components/companion-prompt/companion-prompt.js";

const STATES = ["default", "active", "typing", "multiline", "stop", "listening", "active-listening", "transcribing"] as const;
const DISCLAIMER = "Companion is an AI system. Please verify all critical information with your supervisor";
const VALUE: Record<string, string> = {
  typing: "What is",
  multiline: "Help analyze the recent trend in my sales and outline next steps for the different categories",
};
const label = (text: string) => html`<div style="font:500 12px/1.4 system-ui;opacity:.7;margin-block-end:4px">${text}</div>`;

const meta: Meta = {
  title: "Components/Companion Prompt",
  component: "zds-companion-prompt",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      story: { inline: false, iframeHeight: 320 },
      description: { component: "Built from `specs/companion-prompt`. The prompt for a typed conversation with Companion: locked to the foot of the screen, edge to edge. `state` pins any of the spec's eight states without the microphone." },
    },
  },
  argTypes: {
    dock: { control: "inline-radio", options: ["screen", "container", "none"] },
    state: { control: "select", options: [null, ...STATES] },
    voice: { control: "inline-radio", options: ["idle", "listening", "active-listening", "transcribing"] },
  },
  args: { dock: "screen", state: null, voice: "idle", helperText: DISCLAIMER, showHelperText: true, showAdd: true, generating: false, compact: false, disabled: false },
  render: (a) => html`<zds-companion-prompt dock=${a.dock} state=${a.state ?? nothing} voice=${a.voice} helper-text=${a.helperText}
    show-helper-text=${a.showHelperText ? "true" : "false"} ?show-add=${a.showAdd} ?generating=${a.generating} ?compact=${a.compact} ?disabled=${a.disabled}></zds-companion-prompt>`,
};
export default meta;
type Story = StoryObj;

/** Locked to the foot of the screen. Type, or press the microphone. */
export const Playground: Story = {};

/** One prompt per spec state, each pinned with `state`. */
export const State: Story = {
  render: () => html`<div style="display:grid;gap:24px;max-inline-size:402px;padding:24px">
    ${STATES.map((s) => html`<div>
      ${label(`state="${s}"`)}
      <zds-companion-prompt dock="none" state=${s} show-add .value=${VALUE[s] ?? ""} helper-text=${DISCLAIMER}></zds-companion-prompt>
    </div>`)}
  </div>`,
};

/** The helper line is optional: leave `helper-text` out, or set `show-helper-text="false"`. */
export const HelperText: Story = {
  render: () => html`<div style="display:grid;gap:24px;max-inline-size:402px;padding:24px">
    <div>${label("helper-text")}<zds-companion-prompt dock="none" show-add helper-text=${DISCLAIMER}></zds-companion-prompt></div>
    <div>${label('show-helper-text="false"')}<zds-companion-prompt dock="none" show-add helper-text=${DISCLAIMER} show-helper-text="false"></zds-companion-prompt></div>
  </div>`,
};

/** With sound levels the wave follows them instead of its loop. */
export const VoiceLevels: Story = {
  render: () => html`<div style="max-inline-size:402px;padding:24px">
    <zds-companion-prompt dock="none" state="active-listening" .voiceLevels=${[0.1, 0.4, 0.9, 0.6, 0.2, 0.7, 1, 0.5, 0.3, 0.8, 0.4, 0.1, 0.6, 0.9, 0.2]}></zds-companion-prompt>
  </div>`,
};
