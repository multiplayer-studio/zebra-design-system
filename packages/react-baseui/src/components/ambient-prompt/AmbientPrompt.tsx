import * as React from "react";
import { Icon, type IconName } from "../icon/Icon.js";
import { IconButton } from "../icon-button/IconButton.js";
import { cx } from "../chip/chip.js";
import { PromptWave } from "../prompt-wave/PromptWave.js";
import "./ambient-prompt.css";

/**
 * How the prompt is locked to the foot of the screen. screen pins it to the
 * bottom of the viewport; container keeps it at the bottom of the scrolling
 * area it sits in; none leaves it in the flow, for specimens and docs.
 */
export type AmbientPromptDock = "screen" | "container" | "none";

/**
 * Where the prompt is in the exchange. Normally derived from what the person
 * does; pass `state` to pin one.
 *
 * default offers voice first; typing is the keyboard with nothing written
 * yet; review has text ready to send; the three voice steps show the wave;
 * live is an open voice session; reasoning is Companion working; closed
 * offers only close.
 */
export type AmbientPromptState =
  | "default" | "typing" | "review"
  | "listening" | "active-listening" | "transcribing"
  | "live" | "reasoning" | "closed";

/** The voice capture step. The component never touches the microphone: the app moves this on. */
export type AmbientPromptVoice = "idle" | "listening" | "active-listening" | "transcribing";

/** Every string the prompt shows or announces, so a product can localise it. */
export const ambientPromptStrings = {
  prompt: "Enter your prompt",
  placeholder: "Okay Zebra...",
  add: "Add to prompt",
  startVoice: "Start voice input",
  cancelVoice: "Cancel voice input",
  send: "Send",
  stop: "Stop generation",
  close: "Close",
  keyboard: "Type instead",
  audio: "Send a voice message",
  video: "Turn on video",
  listening: "Listening...",
  transcribing: "Transcribing...",
  reasoningTitle: "Analysing request...",
  reasoningDetail: "Organising the response",
};
export type AmbientPromptStrings = typeof ambientPromptStrings;

export interface AmbientPromptProps {
  /**
   * Locks the prompt to the foot of the screen, edge to edge. screen (the
   * default) is fixed to the viewport; container sticks to the bottom of its
   * scroll area; none is in the flow.
   */
  dock?: AmbientPromptDock;
  /** Pins a state. Leave it out and the state follows text, the keyboard switch, voice and `generating`. */
  state?: AmbientPromptState;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Short and conversational. The field's accessible name is `strings.prompt`, not this. */
  placeholder?: string;
  /** Called with the trimmed prompt. The field clears afterwards. */
  onSend?: (text: string) => void;
  /** Companion is producing a response: the bar shows the reasoning line and close stops it. */
  generating?: boolean;
  /** Called from close while `generating`. */
  onStop?: () => void;
  /** The voice step, when the app drives it. */
  voice?: AmbientPromptVoice;
  defaultVoice?: AmbientPromptVoice;
  /** Called when the microphone starts a capture ("listening") or close cancels it ("idle"). */
  onVoiceChange?: (voice: AmbientPromptVoice) => void;
  /** Offers a voice message and the plus button beside the keyboard. On by default, as in the spec. */
  mediaActions?: boolean;
  /** Called from the plus button. */
  onAdd?: () => void;
  /** Called from close when there is nothing to cancel or stop. */
  onClose?: () => void;
  /** Called when the person switches between typing (true) and voice (false). */
  onKeyboardChange?: (typing: boolean) => void;
  /** Called from the voice message button. */
  onAudio?: () => void;
  /** Called from the video button during a live session. */
  onVideo?: () => void;
  /** The two reasoning lines. Default to `strings.reasoningTitle` and `strings.reasoningDetail`. */
  reasoningTitle?: string;
  reasoningDetail?: string;
  /**
   * Sound levels from 0 to 1, one per wave bar, so the wave follows what is
   * being dictated. Without it the wave plays a set loop.
   */
  voiceLevels?: readonly number[];
  /**
   * The brand extension the prompt is locked to. Companion unless
   * overwritten; null takes the page's.
   */
  themeExt?: string | null;
  /** The colour mode the prompt is locked to. Dark unless overwritten; null takes the page's. */
  themeMode?: string | null;
  /** The size mode the prompt is locked to. Gloved unless overwritten; null takes the page's. */
  sizeMode?: string | null;
  disabled?: boolean;
  /** Replaces any of the prompt's texts — see `ambientPromptStrings`. */
  strings?: Partial<AmbientPromptStrings>;
  className?: string;
}

const VOICE_STATES: AmbientPromptState[] = ["listening", "active-listening", "transcribing"];

interface OrbProps {
  tone: "neutral" | "primary" | "ghost";
  icon: IconName;
  label: string;
  disabled?: boolean;
  onClick?: () => void;
}
const ORB_FLAVOUR = { neutral: "outline-subtle", primary: "primary", ghost: "text" } as const;
/**
 * The bar's round button: an Icon Button, full shape, at its own sizes. The
 * prompt is in Gloved size mode, where medium is 64 and small is 56, so
 * nothing here resizes it. Only neutral and ghost take their colours from
 * the prompt; primary is the primary flavour untouched.
 */
function Orb({ tone, icon, label, disabled, onClick }: OrbProps) {
  return (
    <IconButton
      className="zds-ambient-prompt__orb" data-tone={tone} flavour={ORB_FLAVOUR[tone]} size={tone === "ghost" ? "small" : "medium"} shape="full"
      icon={icon} label={label} disabled={disabled} onClick={onClick}
    />
  );
}

/**
 * The voice-first prompt for talking to Companion over
 * whatever is on screen: a bar of round buttons at the foot of the screen,
 * and, when the person types, a transparent field that floats above it so
 * the content behind stays in view. Use Companion Prompt for a typed
 * conversation in its own screen.
 *
 * It is locked to the Companion theme, Dark mode and Gloved size mode,
 * whatever the page uses, unless `themeExt`, `themeMode` or `sizeMode`
 * overwrite them. Its strong actions are the primary colour, not the
 * gradient.
 *
 * It never opens the microphone or calls a model. The app moves `voice` and
 * `generating` on and the prompt draws the matching state.
 *
 * Composed from the system's own parts: every button is an Icon Button and
 * the Companion mark is an Icon. The system has no multi-line text field
 * yet, so the textarea is drawn here. Everything visual comes from the token
 * layer via `ambient-prompt.css`.
 *
 * @spec specs/ambient-prompt/ambient-prompt.spec.json
 */
export const AmbientPrompt = React.forwardRef<HTMLDivElement, AmbientPromptProps>(function AmbientPrompt(
  {
    dock = "screen", state: stateProp, value, defaultValue = "", onValueChange, placeholder, onSend,
    generating = false, onStop, voice: voiceProp, defaultVoice = "idle", onVoiceChange,
    mediaActions = true, voiceLevels, onAdd, onClose, onKeyboardChange, onAudio, onVideo, reasoningTitle, reasoningDetail,
    themeExt = "companion", themeMode = "dark", sizeMode = "gloved",
    disabled = false, strings, className,
  },
  ref,
) {
  const t = { ...ambientPromptStrings, ...strings };
  const [inner, setInner] = React.useState(defaultValue);
  const text = value ?? inner;
  const [voiceInner, setVoiceInner] = React.useState<AmbientPromptVoice>(defaultVoice);
  const voice = voiceProp ?? voiceInner;
  const [keyboard, setKeyboard] = React.useState(false);
  const field = React.useRef<HTMLTextAreaElement>(null);

  const setText = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  const setVoice = (next: AmbientPromptVoice) => {
    if (voiceProp === undefined) setVoiceInner(next);
    onVoiceChange?.(next);
  };
  const setTyping = (next: boolean) => {
    setKeyboard(next);
    onKeyboardChange?.(next);
  };

  const derived: AmbientPromptState =
    voice !== "idle" ? voice
    : generating ? "reasoning"
    : text.trim() ? "review"
    : keyboard ? "typing"
    : "default";
  const state = stateProp ?? derived;
  const inVoice = VOICE_STATES.includes(state);
  const writing = state === "typing" || state === "review";
  const canSend = text.trim().length > 0 && !disabled;

  /* Height is CSS (field-sizing); scrollHeight is the fallback where that is not supported. */
  React.useLayoutEffect(() => {
    const el = field.current;
    if (!el || CSS.supports("field-sizing", "content")) return;
    el.style.blockSize = "auto";
    el.style.blockSize = `${el.scrollHeight}px`;
  }, [text, writing]);

  /* Choosing the keyboard puts the caret in the field, which is what raises the on-screen keyboard. */
  React.useEffect(() => {
    if (keyboard) field.current?.focus();
  }, [keyboard]);

  const send = () => {
    if (!canSend) return;
    onSend?.(text.trim());
    setText("");
  };
  const startVoice = () => { setTyping(false); setVoice("listening"); };
  const closeLabel = inVoice ? t.cancelVoice : state === "reasoning" ? t.stop : t.close;
  const close = inVoice ? () => setVoice("idle") : state === "reasoning" ? (onStop ?? onClose) : onClose;
  const statusText = state === "transcribing" ? t.transcribing : inVoice ? t.listening : "";

  return (
    <div
      ref={ref}
      role="group"
      aria-label={t.prompt}
      className={cx("zds-ambient-prompt", className)}
      data-dock={dock}
      data-state={state}
      /* Locked to Companion, dark and Gloved unless overwritten: set here, so the tokens below resolve to them. */
      data-theme-ext={themeExt ?? undefined}
      data-theme-mode={themeMode ?? undefined}
      data-size-mode={sizeMode ?? undefined}
      data-disabled={disabled ? "" : undefined}
    >
      {writing ? (
        /* Not part of the bar: a transparent field above it, over whatever is on screen. */
        <label className="zds-ambient-prompt__field">
          <textarea
            ref={field}
            className="zds-ambient-prompt__text"
            aria-label={t.prompt}
            placeholder={placeholder ?? t.placeholder}
            rows={1}
            value={text}
            disabled={disabled}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); }
            }}
          />
        </label>
      ) : null}
      <div className="zds-ambient-prompt__bar">
        <div className="zds-ambient-prompt__leading">
          {state === "default" ? (
            <>
              <Orb tone="ghost" icon="keyboard" label={t.keyboard} disabled={disabled} onClick={() => setTyping(true)} />
              {mediaActions ? <Orb tone="ghost" icon="audio" label={t.audio} disabled={disabled} onClick={onAudio} /> : null}
              {mediaActions ? <Orb tone="ghost" icon="add" label={t.add} disabled={disabled} onClick={onAdd} /> : null}
            </>
          ) : null}
          {state === "live" ? (
            <>
              <Orb tone="ghost" icon="add" label={t.add} disabled={disabled} onClick={onAdd} />
              <Orb tone="ghost" icon="video" label={t.video} disabled={disabled} onClick={onVideo} />
              <Orb tone="ghost" icon="microphone" label={t.startVoice} disabled={disabled} onClick={startVoice} />
            </>
          ) : null}
          {state === "reasoning" ? (
            <div className="zds-ambient-prompt__reasoning" aria-hidden="true">
              <Icon className="zds-ambient-prompt__mark" name="companion" size="custom" />
              <span className="zds-ambient-prompt__reasoning-text">
                <span className="zds-ambient-prompt__reasoning-title">{reasoningTitle ?? t.reasoningTitle}</span>
                <span className="zds-ambient-prompt__reasoning-detail">{reasoningDetail ?? t.reasoningDetail}</span>
              </span>
            </div>
          ) : null}
        </div>
        {inVoice ? <div className="zds-ambient-prompt__status"><PromptWave still={state === "transcribing"} levels={voiceLevels} /></div> : null}
        <div className="zds-ambient-prompt__trailing">
          <Orb tone="neutral" icon="close" label={closeLabel} onClick={close} />
          {state === "default" || writing ? (
            <Orb tone="primary" icon="microphone" label={t.startVoice} disabled={disabled} onClick={startVoice} />
          ) : null}
          {writing ? (
            /* Disabled while empty, as the spec's typing variant draws it. */
            <Orb tone="primary" icon="arrow-up" label={t.send} disabled={!canSend} onClick={send} />
          ) : null}
        </div>
      </div>
      {/* Announces the voice steps and the reasoning line; the visible copies are aria-hidden. */}
      <span className="zds-ambient-prompt__sr" aria-live="polite">
        {state === "reasoning" ? `${reasoningTitle ?? t.reasoningTitle} ${reasoningDetail ?? t.reasoningDetail}` : statusText}
      </span>
    </div>
  );
});
