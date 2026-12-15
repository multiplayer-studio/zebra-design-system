import type { Meta, StoryObj } from "@storybook/web-components";
import { html, nothing } from "lit";
import { ZetaAmbientPrompt } from "../../../components/ambient-prompt/ambient-prompt.js";
import "../../../components/ambient-prompt/ambient-prompt.js";

const STATES = ["default", "typing", "review", "listening", "live", "reasoning", "closed"] as const;

const meta: Meta<ZetaAmbientPrompt> = {
  component: "zeta-ambient-prompt",
  title: "Components/Ambient Prompt",
  args: {
    state: null,
    dock: "none",
    placeholder: "Okay Zebra...",
    mediaActions: true,
    generating: false,
    disabled: false
  },
  argTypes: {
    state: { options: [null, ...STATES], control: { type: "select" } },
    dock: { options: ["screen", "container", "none"], control: { type: "inline-radio" } }
  },
  parameters: {
    design: {
      url: "https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9400-733"
    },
    status: {
      type: "ready"
    }
  },
  render: args =>
    // A dark backdrop stands in for the content behind: the field is transparent, so its text needs something to sit on.
    html`<div data-theme="dark" style="max-inline-size: 402px; padding-block-start: var(--space-3xl); background: var(--surface-page)">
      <zeta-ambient-prompt
        state=${args.state ?? nothing}
        dock=${args.dock}
        placeholder=${args.placeholder ?? nothing}
        .mediaActions=${args.mediaActions}
        ?generating=${args.generating}
        ?disabled=${args.disabled}
        .value=${args.state === "review" ? "Show me the open tasks for the store" : ""}
      ></zeta-ambient-prompt>
    </div>`
};
export default meta;

/** The playground: pick a state, or leave it unset to choose the keyboard or the microphone for real. */
export const AmbientPrompt: StoryObj<ZetaAmbientPrompt> = {};

/** Text ready to send: the field sits above the bar and send is on. */
export const Review: StoryObj<ZetaAmbientPrompt> = { args: { state: "review" } };

/** A capture: the wave takes the middle of the bar and close cancels it. */
export const Listening: StoryObj<ZetaAmbientPrompt> = { args: { state: "listening" } };

/** A live session: add, video and the microphone. */
export const Live: StoryObj<ZetaAmbientPrompt> = { args: { state: "live" } };

/** Companion is answering: two lines say what it is doing and close stops it. */
export const Reasoning: StoryObj<ZetaAmbientPrompt> = { args: { state: "reasoning" } };

/** The spec's Media Actions: off, the keyboard stands alone. */
export const MediaActions: StoryObj<ZetaAmbientPrompt> = { args: { mediaActions: false } };

/** Overwritten: an empty `data-theme` and `data-breakpoint` take the page's theme and size. */
export const Overwritten: StoryObj<ZetaAmbientPrompt> = {
  render: () =>
    html`<div style="max-inline-size: 402px">
      <zeta-ambient-prompt dock="none" data-theme="" data-breakpoint=""></zeta-ambient-prompt>
    </div>`
};
