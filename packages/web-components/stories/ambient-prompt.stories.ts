import type { Meta, StoryObj } from "@storybook/web-components";
import { html, nothing } from "lit";
import "../src/components/ambient-prompt/ambient-prompt.js";

const STATES = ["default", "typing", "review", "listening", "live", "reasoning", "closed"] as const;
const TEXT = "Multiple out-of-stocks in coffee aisle";
const label = (text: string) => html`<div style="font:500 12px/1.4 system-ui;opacity:.7;margin-block-end:4px">${text}</div>`;
/* A stand-in for the app the prompt floats over: dark, so the transparent field has something behind it. */
const screen = (c: unknown, cls = "ext-companion mode-dark") => html`<div class=${cls}
  style="inline-size:402px;max-inline-size:100%;block-size:240px;display:flex;flex-direction:column;background:var(--surface-page)">
  <div style="flex:1"></div>${c}</div>`;

const meta: Meta = {
  title: "Components/Ambient Prompt",
  component: "zds-ambient-prompt",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      story: { inline: false, iframeHeight: 360 },
      description: { component: "Built from `specs/ambient-prompt`. The voice-first bar for talking to Companion over whatever is on screen. Locked to the Companion theme, Dark mode and Gloved size unless `theme-ext`, `theme-mode` or `size-mode` overwrite them." },
    },
  },
  argTypes: {
    dock: { control: "inline-radio", options: ["screen", "container", "none"] },
    state: { control: "select", options: [null, ...STATES, "active-listening", "transcribing"] },
    voice: { control: "inline-radio", options: ["idle", "listening", "active-listening", "transcribing"] },
  },
  args: { dock: "screen", state: null, voice: "idle", mediaActions: true, generating: false, disabled: false },
  render: (a) => html`<zds-ambient-prompt dock=${a.dock} state=${a.state ?? nothing} voice=${a.voice}
    media-actions=${a.mediaActions ? "true" : "false"} ?generating=${a.generating} ?disabled=${a.disabled}></zds-ambient-prompt>`,
};
export default meta;
type Story = StoryObj;

/** Locked to the foot of the screen. Press the keyboard to type: the field appears above the bar. */
export const Playground: Story = {};

/** One prompt per spec state, each pinned with `state`. */
export const State: Story = {
  render: () => html`<div style="display:grid;gap:24px;padding:24px">
    ${STATES.map((s) => html`<div>
      ${label(`state="${s}"`)}
      ${screen(html`<zds-ambient-prompt dock="none" state=${s} .value=${s === "review" ? TEXT : ""}></zds-ambient-prompt>`)}
    </div>`)}
  </div>`,
};

/** Without the voice message and add buttons. */
export const MediaActions: Story = {
  render: () => html`<div style="padding:24px">
    ${label('media-actions="false"')}
    ${screen(html`<zds-ambient-prompt dock="none" media-actions="false"></zds-ambient-prompt>`)}
  </div>`,
};

/** The lock can be overwritten: here the prompt takes the page's own mode and size. */
export const Overwritten: Story = {
  render: () => html`<div style="display:grid;gap:24px;padding:24px">
    <div>${label("locked (default), on a light page")}
      ${screen(html`<zds-ambient-prompt dock="none"></zds-ambient-prompt>`, "mode-light")}</div>
    <div>${label('theme-mode="inherit" size-mode="inherit", on a light page')}
      ${screen(html`<zds-ambient-prompt dock="none" theme-mode="inherit" size-mode="inherit"></zds-ambient-prompt>`, "mode-light")}</div>
  </div>`,
};
