import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AmbientPrompt, type AmbientPromptProps, type AmbientPromptVoice } from "../src/index.js";

const TEXT = "Multiple out-of-stocks in coffee aisle";

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ display: "grid", gap: 8 }}>
    <code style={{ font: "12px/16px ui-monospace, monospace", opacity: 0.7 }}>{label}</code>
    {children}
  </div>
);

/* A stand-in for the app the prompt floats over: dark, with a few tiles, so the transparent field has something behind it. */
const Screen = ({ height, children }: { height: number; children: React.ReactNode }) => (
  <div className="ext-companion mode-dark" style={{ inlineSize: 402, maxInlineSize: "100%", blockSize: height, display: "flex", flexDirection: "column", overflow: "auto", background: "var(--surface-page)" }}>
    <div style={{ padding: 16, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, font: "var(--text-label-small)", color: "var(--foreground-secondary)", textAlign: "center" }}>
      {["Returns", "Product Lookup", "Price Checker"].map((name) => (
        <div key={name} style={{ display: "grid", gap: 8 }}>
          <div style={{ blockSize: 56, borderRadius: "var(--radius-md)", border: "var(--stroke-thin) solid var(--border-default)", background: "var(--surface-card)" }} />
          {name}
        </div>
      ))}
    </div>
    {children}
  </div>
);

const meta: Meta<typeof AmbientPrompt> = {
  title: "Components/Ambient Prompt",
  component: AmbientPrompt,
  tags: ["autodocs"],
  /* The prompt is fixed to the foot of the viewport by default, so each story gets its own frame on the docs page. */
  parameters: { layout: "fullscreen", docs: { story: { inline: false, iframeHeight: 360 } } },
  argTypes: {
    dock: { control: "inline-radio", options: ["screen", "container", "none"] },
    state: { control: "select", options: [undefined, "default", "typing", "review", "listening", "active-listening", "transcribing", "live", "reasoning", "closed"] },
    voice: { control: "inline-radio", options: [undefined, "idle", "listening", "active-listening", "transcribing"] },
    placeholder: { control: "text" },
    onSend: { action: "send" },
    onStop: { action: "stop" },
    onAdd: { action: "add" },
    onClose: { action: "close" },
    onVoiceChange: { action: "voiceChange" },
    onKeyboardChange: { action: "keyboardChange" },
  },
};
export default meta;
type Story = StoryObj<typeof AmbientPrompt>;

/** Locked to the foot of the screen. Press the keyboard to type: the field appears above the bar, over the page. */
export const Playground: Story = {
  render: (args) => <AmbientPrompt {...args} />,
};

const STATES: { label: string; props: Partial<AmbientPromptProps> }[] = [
  { label: 'state="default"', props: { state: "default" } },
  { label: 'state="default" mediaActions={false}', props: { state: "default", mediaActions: false } },
  { label: 'state="typing"', props: { state: "typing" } },
  { label: 'state="review"', props: { state: "review", value: TEXT } },
  { label: 'state="listening"', props: { state: "listening" } },
  { label: 'state="live"', props: { state: "live" } },
  { label: 'state="reasoning"', props: { state: "reasoning" } },
  { label: 'state="closed"', props: { state: "closed" } },
];

/** Every state, each over a stand-in screen. The prompt is dark on its own; the screen behind it only shows that the field is transparent. */
export const States: Story = {
  render: () => (
    <div style={{ padding: 24, display: "grid", gap: 24 }}>
      {STATES.map((s) => (
        <Row key={s.label} label={s.label}>
          <Screen height={240}><AmbientPrompt dock="container" {...s.props} /></Screen>
        </Row>
      ))}
    </div>
  ),
};

/** On a light page the bar is still dark and Companion-themed: the prompt sets both on itself. The typed text is light too, so the app must darken what is behind the field. */
export const OnALightPage: Story = {
  render: () => (
    <div className="ext-companion mode-light" style={{ inlineSize: 402, maxInlineSize: "100%", margin: 24, background: "var(--surface-page)" }}>
      <div style={{ padding: 16, blockSize: 120, font: "var(--text-body-small)", color: "var(--foreground-primary)" }}>A light page.</div>
      <AmbientPrompt dock="none" state="default" mediaActions />
    </div>
  ),
};

/** A whole exchange with a pretend Companion: speak or type, watch it reason, stop it. */
export const Conversation: Story = {
  render: (args) => {
    const [voice, setVoice] = React.useState<AmbientPromptVoice>("idle");
    const [value, setValue] = React.useState("");
    const [generating, setGenerating] = React.useState(false);
    const timers = React.useRef<number[]>([]);
    const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
    React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
    const onVoiceChange = (next: AmbientPromptVoice) => {
      setVoice(next);
      if (next === "listening") later(() => { setVoice("idle"); setValue(TEXT); }, 2000);
    };
    return (
      <div style={{ margin: 24 }}>
        <Screen height={480}>
          <AmbientPrompt
            {...args}
            dock="container"
            mediaActions
            value={value}
            onValueChange={setValue}
            voice={voice}
            onVoiceChange={onVoiceChange}
            generating={generating}
            onSend={() => { setGenerating(true); later(() => setGenerating(false), 3000); }}
            onStop={() => { timers.current.forEach(clearTimeout); setGenerating(false); }}
          />
        </Screen>
      </div>
    );
  },
};
