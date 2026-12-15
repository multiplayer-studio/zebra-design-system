import * as React from "react";
import { Icon } from "../icon/Icon.js";
import { IconButton } from "../icon-button/IconButton.js";
import { cx } from "../chip/chip.js";
import { PromptWave } from "../prompt-wave/PromptWave.js";
import "./companion-prompt.css";

/**
 * How the prompt is locked to the foot of the screen. screen pins it to the
 * bottom of the viewport; container keeps it at the bottom of the scrolling
 * area it sits in; none leaves it in the flow, for specimens and docs.
 */
export type CompanionPromptDock = "screen" | "container" | "none";

/**
 * Where the prompt is in the exchange. Normally derived from what the person
 * does; pass `state` to pin one.
 *
 * These are the Figma Prompt Input states, without Landing: its disclaimer
 * is the optional `helperText`, not a state.
 */
export type CompanionPromptState =
  | "default" | "active" | "typing" | "multiline" | "stop"
  | "listening" | "active-listening" | "transcribing";

/** The voice capture step. The component never touches the microphone: the app moves this on. */
export type CompanionPromptVoice = "idle" | "listening" | "active-listening" | "transcribing";

/** Every string the prompt shows or announces, so a product can localise it. */
export const companionPromptStrings = {
  prompt: "Enter your prompt",
  placeholder: "Okay Zebra...",
  add: "Add to prompt",
  startVoice: "Start voice input",
  cancelVoice: "Cancel voice input",
  confirmVoice: "Use voice input",
  send: "Send",
  stop: "Stop generation",
  listening: "Listening...",
  transcribing: "Transcribing...",
};
export type CompanionPromptStrings = typeof companionPromptStrings;

export interface CompanionPromptProps {
  /**
   * Locks the prompt to the foot of the screen, edge to edge. screen (the
   * default) is fixed to the viewport, so the page needs bottom padding the
   * height of the prompt; container sticks to the bottom of its scroll area
   * and keeps its own space; none is in the flow.
   */
  dock?: CompanionPromptDock;
  /** Pins a state. Leave it out and the state follows focus, text, voice and `generating`. */
  state?: CompanionPromptState;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Short and conversational. The field's accessible name is `strings.prompt`, not this. */
  placeholder?: string;
  /** Called with the trimmed prompt. The field clears afterwards. */
  onSend?: (text: string) => void;
  /** Companion is producing a response: send becomes stop. */
  generating?: boolean;
  /** Called from the stop control while `generating`. */
  onStop?: () => void;
  /**
   * Optional line under the controls, such as an AI disclaimer. It stays
   * through focus, typing and voice; leave it out and there is no line.
   */
  helperText?: React.ReactNode;
  /** Hides the helper line without dropping its text. */
  showHelperText?: boolean;
  /**
   * Sound levels from 0 to 1, one per wave bar, so the wave follows what is
   * being dictated. Without it the wave plays a set loop.
   */
  voiceLevels?: readonly number[];
  /** The voice step, when the app drives it. */
  voice?: CompanionPromptVoice;
  defaultVoice?: CompanionPromptVoice;
  /** Called when the microphone starts a capture ("listening") or close cancels it ("idle"). */
  onVoiceChange?: (voice: CompanionPromptVoice) => void;
  /** Called from the check mark: keep what was heard. */
  onVoiceConfirm?: () => void;
  /** Called from the plus button. Without it the button is not drawn. */
  onAdd?: () => void;
  /** Extra icon buttons before the microphone (the Figma "Slot Input Controls"). */
  controls?: React.ReactNode;
  /** The on-screen keyboard is up, so vertical padding and gaps close. */
  compact?: boolean;
  disabled?: boolean;
  /** Replaces any of the prompt's texts — see `companionPromptStrings`. */
  strings?: Partial<CompanionPromptStrings>;
  className?: string;
}

const VOICE_STATES: CompanionPromptState[] = ["listening", "active-listening", "transcribing"];
/**
 * The prompt for talking to Companion: one field for typing, a
 * microphone for speaking, and a send control that becomes stop while
 * Companion answers. An alternative to Message Input for AI conversations
 * only: it has no attachments tray, voice notes or reply context.
 *
 * It is the screen's footer: locked to the bottom edge and running from one
 * side to the other, with no border, radius or margin of its own (`dock`).
 *
 * It sits flush on the screen edge and closes its padding when the keyboard
 * is up. Figma's desktop card is not built. The voice-first bar is its own
 * component, Ambient Prompt.
 *
 * It never opens the microphone or calls a model. The app moves `voice` and
 * `generating` on and the prompt draws the matching state.
 *
 * Composed from the system's own parts: every button is an Icon Button and
 * the Companion mark is an Icon. The system has no multi-line text field
 * yet, so the textarea is drawn here. Everything visual comes from the token layer via
 * `companion-prompt.css`, so an `.ext-*` / `.mode-*` class on any ancestor
 * re-themes it.
 *
 * @spec specs/companion-prompt/companion-prompt.spec.json
 */
export const CompanionPrompt = React.forwardRef<HTMLDivElement, CompanionPromptProps>(function CompanionPrompt(
  {
    dock = "screen", state: stateProp, value, defaultValue = "", onValueChange, placeholder, onSend,
    generating = false, onStop, helperText: helperProp, showHelperText = true, voiceLevels,
    voice: voiceProp, defaultVoice = "idle", onVoiceChange, onVoiceConfirm, onAdd, controls, compact = false,
    disabled = false, strings, className,
  },
  ref,
) {
  const t = { ...companionPromptStrings, ...strings };
  const helperText = showHelperText ? helperProp : null;
  const [inner, setInner] = React.useState(defaultValue);
  const text = value ?? inner;
  const [focused, setFocused] = React.useState(false);
  const [multiline, setMultiline] = React.useState(false);
  const [voiceInner, setVoiceInner] = React.useState<CompanionPromptVoice>(defaultVoice);
  const voice = voiceProp ?? voiceInner;
  const field = React.useRef<HTMLTextAreaElement>(null);

  const setText = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  const setVoice = (next: CompanionPromptVoice) => {
    if (voiceProp === undefined) setVoiceInner(next);
    onVoiceChange?.(next);
  };
  /* The field grows with its content; this only reports when it has wrapped,
     for data-state. Height itself is CSS (field-sizing), with scrollHeight as
     the fallback where that is not supported. */
  React.useLayoutEffect(() => {
    const el = field.current;
    if (!el) return;
    if (!CSS.supports("field-sizing", "content")) {
      el.style.blockSize = "auto";
      el.style.blockSize = `${el.scrollHeight}px`;
    }
    const line = parseFloat(getComputedStyle(el).lineHeight) || 24;
    setMultiline(el.scrollHeight > line * 1.5);
  }, [text]);

  const derived: CompanionPromptState =
    voice !== "idle" ? voice
    : generating ? "stop"
    : text ? (multiline ? "multiline" : "typing")
    : focused ? "active"
    : "default";
  const state = stateProp ?? derived;
  const inVoice = VOICE_STATES.includes(state);
  const canSend = text.trim().length > 0 && !disabled;

  const send = () => {
    if (!canSend) return;
    onSend?.(text.trim());
    setText("");
  };
  const startVoice = () => setVoice("listening");
  const cancelVoice = () => setVoice("idle");
  /* Controlled, the app decides what follows (usually "transcribing"); alone, the capture just ends. */
  const confirmVoice = () => { onVoiceConfirm?.(); if (voiceProp === undefined) setVoice("idle"); };

  const statusText = state === "transcribing" ? t.transcribing : inVoice ? t.listening : "";
  const root = {
    ref,
    role: "group" as const,
    "aria-label": t.prompt,
    className: cx("zds-companion-prompt", className),
    "data-dock": dock,
    "data-state": state,
    "data-helper": helperText ? "" : undefined,
    "data-compact": compact ? "" : undefined,
    "data-disabled": disabled ? "" : undefined,
  };
  /* Announces the voice steps; the visible copy is aria-hidden. */
  const live = <span className="zds-companion-prompt__sr" aria-live="polite">{statusText}</span>;

  const resting = state === "default" || state === "stop";
  return (
    <div {...root}>
      <div className="zds-companion-prompt__core">
        {inVoice ? null : (
          <label className="zds-companion-prompt__field">
            {/* The mark shows only at rest: it leaves on focus or once there is text. */}
            {resting && !text ? <Icon className="zds-companion-prompt__mark" name="companion" size="custom" /> : null}
            <textarea
              ref={field}
              className="zds-companion-prompt__text"
              aria-label={t.prompt}
              placeholder={placeholder ?? t.placeholder}
              rows={1}
              value={text}
              disabled={disabled}
              onChange={(e) => setText(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); }
              }}
            />
          </label>
        )}
        <div className="zds-companion-prompt__controls">
          {inVoice ? (
            <IconButton className="zds-companion-prompt__leading" flavour="text" size="large" shape="full" icon="close" label={t.cancelVoice} onClick={cancelVoice} />
          ) : onAdd ? (
            <IconButton className="zds-companion-prompt__leading" flavour="text" size="large" shape="full" icon="add" label={t.add} disabled={disabled} onClick={onAdd} />
          ) : <span />}
          {inVoice ? (
            <span className="zds-companion-prompt__status" aria-hidden="true">
              {state === "active-listening" ? <PromptWave levels={voiceLevels} /> : null}
              <span>{statusText}</span>
            </span>
          ) : null}
          <div className="zds-companion-prompt__trailing">
            {inVoice ? (
              /* The row's one action that carries something to act on is the filled gradient:
                 confirm while a capture is open, stop while Companion answers, send once there is text. */
              <IconButton flavour="gradient" size="large" shape="full" icon="check-mark" label={t.confirmVoice} onClick={confirmVoice} />
            ) : (
              <>
                {controls}
                <IconButton flavour="text-gradient" size="large" shape="full" icon="microphone" label={t.startVoice} disabled={disabled} onClick={startVoice} />
                {state === "stop" ? (
                  <IconButton flavour="gradient" size="large" shape="full" icon="stop-circle" label={t.stop} onClick={onStop} />
                ) : state === "active" || state === "typing" || state === "multiline" ? (
                  /* aria-disabled, not disabled: the button stays reachable and says why nothing happens.
                     With something to send it becomes the filled gradient, the one strong action in the row. */
                  <IconButton flavour={canSend ? "gradient" : "text-gradient"} size="large" shape="full" icon="arrow-up" label={t.send} aria-disabled={!canSend} onClick={send} />
                ) : null}
              </>
            )}
          </div>
        </div>
      </div>
      {helperText ? <p className="zds-companion-prompt__helper">{helperText}</p> : null}
      {live}
    </div>
  );
});
