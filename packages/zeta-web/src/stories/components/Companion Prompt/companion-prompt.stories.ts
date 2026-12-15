import type { Meta, StoryObj } from "@storybook/web-components";
import { html, nothing } from "lit";
import { ZetaCompanionPrompt } from "../../../components/companion-prompt/companion-prompt.js";
import "../../../components/companion-prompt/companion-prompt.js";

const DISCLAIMER = "Companion is an AI system. Please verify all critical information with your supervisor";
const LONG = "Help analyze the recent trend in my sales and outline next steps for the different categories";
const STATES = ["default", "active", "typing", "multiline", "stop", "listening", "active-listening", "transcribing"] as const;
const valueFor = (state: string | null) => (state === "typing" ? "What is" : state === "multiline" ? LONG : "");

const meta: Meta<ZetaCompanionPrompt> = {
  component: "zeta-companion-prompt",
  title: "Components/Companion Prompt",
  args: {
    state: null,
    dock: "none",
    placeholder: "Okay Zebra...",
    helperText: DISCLAIMER,
    showHelperText: true,
    showAdd: true,
    generating: false,
    compact: false,
    disabled: false
  },
  argTypes: {
    state: { options: [null, ...STATES], control: { type: "select" } },
    dock: { options: ["screen", "container", "none"], control: { type: "inline-radio" } }
  },
  parameters: {
    design: {
      url: "https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9390-485"
    },
    status: {
      type: "ready"
    }
  },
  render: args =>
    html`<div data-brand="companion" style="max-inline-size: 360px">
      <zeta-companion-prompt
        state=${args.state ?? nothing}
        dock=${args.dock}
        placeholder=${args.placeholder ?? nothing}
        helperText=${args.helperText}
        .showHelperText=${args.showHelperText}
        ?showAdd=${args.showAdd}
        ?generating=${args.generating}
        ?compact=${args.compact}
        ?disabled=${args.disabled}
        .value=${valueFor(args.state)}
      ></zeta-companion-prompt>
    </div>`
};
export default meta;

/** The playground: pick a state, or leave it unset to type and press the microphone for real. */
export const CompanionPrompt: StoryObj<ZetaCompanionPrompt> = {};

/** Typing: send turns to the gradient once there is text. */
export const Typing: StoryObj<ZetaCompanionPrompt> = { args: { state: "typing" } };

/** Companion is answering: send becomes stop. */
export const Stop: StoryObj<ZetaCompanionPrompt> = { args: { state: "stop" } };

/** A capture with sound coming in: the wave follows `voiceLevels`, or loops without them. */
export const Listening: StoryObj<ZetaCompanionPrompt> = { args: { state: "active-listening" } };

/** The capture is being turned into text. */
export const Transcribing: StoryObj<ZetaCompanionPrompt> = { args: { state: "transcribing" } };

/** The spec's Helper Text: `showHelperText="false"` hides the line and keeps its words. */
export const HelperText: StoryObj<ZetaCompanionPrompt> = { args: { showHelperText: false } };
