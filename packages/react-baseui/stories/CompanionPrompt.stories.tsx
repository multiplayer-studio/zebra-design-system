import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  ChatMessage, CompanionPrompt, type CompanionPromptState, type CompanionPromptVoice,
} from "../src/index.js";

const DISCLAIMER = "Companion is an AI system. Please verify all critical information with your supervisor";
const LONG = "Help analyze the recent trend in my sales and outline next steps for the different categories";

/* Specimens: the width of the Figma master (320), with the prompt left in the flow. Companion is its own theme. */
const Stage = ({ width, children }: { width: number; children: React.ReactNode }) => (
  <div className="ext-companion" style={{ inlineSize: width, maxInlineSize: "100%", padding: 24 }}>{children}</div>
);
const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ display: "grid", gap: 8 }}>
    <code style={{ font: "12px/16px ui-monospace, monospace", opacity: 0.7 }}>{label}</code>
    {children}
  </div>
);
const Stack = ({ children }: { children: React.ReactNode }) => <div style={{ display: "grid", gap: 24 }}>{children}</div>;

const meta: Meta<typeof CompanionPrompt> = {
  title: "Components/Companion Prompt",
  component: CompanionPrompt,
  tags: ["autodocs"],
  /* The prompt is fixed to the foot of the viewport by default, so each story gets its own frame on the docs page. */
  parameters: { layout: "fullscreen", docs: { story: { inline: false, iframeHeight: 360 } } },
  argTypes: {
    dock: { control: "inline-radio", options: ["screen", "container", "none"] },
    state: {
      control: "select",
      options: [undefined, "default", "active", "typing", "multiline", "stop", "listening", "active-listening", "transcribing"],
    },
    voice: { control: "inline-radio", options: [undefined, "idle", "listening", "active-listening", "transcribing"] },
    placeholder: { control: "text" },
    onSend: { action: "send" },
    onStop: { action: "stop" },
    onAdd: { action: "add" },
    onVoiceChange: { action: "voiceChange" },
    onVoiceConfirm: { action: "voiceConfirm" },
  },
  args: { helperText: DISCLAIMER },
};
export default meta;
type Story = StoryObj<typeof CompanionPrompt>;

/** Locked to the foot of the screen, edge to edge. Type or press the microphone: the state follows what you do. */
export const Playground: Story = {
  render: (args) => <div className="ext-companion"><CompanionPrompt {...args} /></div>,
};

const FIELD_STATES: { state: CompanionPromptState; value?: string }[] = [
  { state: "default" },
  { state: "active" },
  { state: "typing", value: "What is" },
  { state: "multiline", value: LONG },
  { state: "stop" },
  { state: "listening" },
  { state: "active-listening" },
  { state: "transcribing" },
];

/** The eight Prompt Input states, then one with the optional helper text: flush on the screen edge, no border. */
export const States: Story = {
  render: () => (
    <Stage width={320}>
      <Stack>
        {FIELD_STATES.map((s) => (
          <Row key={s.state} label={`state="${s.state}"`}>
            <CompanionPrompt dock="none" state={s.state} value={s.value ?? ""} onAdd={() => {}} />
          </Row>
        ))}
        <Row label="helperText"><CompanionPrompt dock="none" helperText={DISCLAIMER} onAdd={() => {}} /></Row>
      </Stack>
    </Stage>
  ),
};

/** With the keyboard up: vertical padding and gaps close. */
export const Keyboard: Story = {
  render: () => (
    <Stage width={320}>
      <Stack>
        <Row label="compact"><CompanionPrompt dock="none" compact state="typing" value="What is" onAdd={() => {}} /></Row>
        <Row label="compact, multiline"><CompanionPrompt dock="none" compact state="multiline" value={LONG} onAdd={() => {}} /></Row>
      </Stack>
    </Stage>
  ),
};

/** A whole exchange with a pretend Companion: speak or type, watch it answer, stop it. */
export const Conversation: Story = {
  render: (args) => {
    const [voice, setVoice] = React.useState<CompanionPromptVoice>("idle");
    const [value, setValue] = React.useState("");
    const [generating, setGenerating] = React.useState(false);
    const [log, setLog] = React.useState<{ from: "you" | "companion"; text: string; time: string }[]>([]);
    const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const timers = React.useRef<number[]>([]);
    const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
    React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
    const answer = (text: string) => {
      setLog((l) => [...l, { from: "you", text, time: now() }]);
      setGenerating(true);
      later(() => { setGenerating(false); setLog((l) => [...l, { from: "companion", text: "Here is what I found.", time: now() }]); }, 3000);
    };
    const onVoiceChange = (next: CompanionPromptVoice) => {
      setVoice(next);
      if (next === "listening") later(() => setVoice((v) => (v === "listening" ? "active-listening" : v)), 900);
    };
    const onVoiceConfirm = () => {
      setVoice("transcribing");
      later(() => { setVoice("idle"); setValue("Show me the store's open tasks"); }, 1200);
    };
    return (
      /* A phone-sized screen that scrolls: the prompt sticks to its foot while the thread moves behind it. */
      <div className="ext-companion" style={{ inlineSize: 402, maxInlineSize: "100%", blockSize: 560, margin: 24, display: "flex", flexDirection: "column", overflow: "auto", background: "var(--surface-page)", outline: "1px solid var(--border-default)" }}>
          {/* The thread is Chat Message, conversation style: yours in bubbles on the right, Companion's as the assistant. */}
          <div style={{ flex: 1, padding: "var(--space-md)" }}>
            {log.length === 0 ? <div style={{ font: "var(--text-body-small)", color: "var(--foreground-secondary)" }}>Ask Companion something.</div> : null}
            {log.map((m, i) => m.from === "you"
              ? <ChatMessage key={i} platform="mobile" chatStyle="conversation" role="sender" time={m.time} message={m.text} />
              : <ChatMessage key={i} platform="mobile" chatStyle="conversation" role="assistant" name="Companion"
                  avatar={{ icon: "companion", swatchColor: "purple" }} time={m.time} message={m.text} />)}
            {generating ? <ChatMessage platform="mobile" chatStyle="conversation" role="assistant" state="loading" name="Companion"
              avatar={{ icon: "companion", swatchColor: "purple" }} /> : null}
          </div>
          <CompanionPrompt
            {...args}
            dock="container"
            helperText={log.length === 0 ? DISCLAIMER : undefined}
            value={value}
            onValueChange={setValue}
            voice={voice}
            onVoiceChange={onVoiceChange}
            onVoiceConfirm={onVoiceConfirm}
            generating={generating}
            onSend={answer}
            onStop={() => { timers.current.forEach(clearTimeout); setGenerating(false); }}
            onAdd={() => {}}
          />
      </div>
    );
  },
};
