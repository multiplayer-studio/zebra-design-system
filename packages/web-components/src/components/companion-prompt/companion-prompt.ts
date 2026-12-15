import { LitElement, html, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import styles from "./companion-prompt.styles.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../prompt-wave/prompt-wave.js";

/** How the prompt is locked to the foot of the screen. */
export type CompanionPromptDock = "screen" | "container" | "none";

/** The spec's State values. Normally derived from what the person does; set `state` to pin one. */
export type CompanionPromptState =
  | "default" | "active" | "typing" | "multiline" | "stop"
  | "listening" | "active-listening" | "transcribing";

/** The voice capture step. The element never touches the microphone: the app moves this on. */
export type CompanionPromptVoice = "idle" | "listening" | "active-listening" | "transcribing";

/** Every string the prompt shows or announces. The same keys as React's `companionPromptStrings`. */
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

const VOICE_STATES: CompanionPromptState[] = ["listening", "active-listening", "transcribing"];

/**
 * Collects a typed or spoken message for Companion at the foot of the
 * screen, edge to edge: one field, a microphone, and a send control that
 * becomes stop while Companion answers.
 *
 * Use Ambient Prompt to talk to Companion over other content, and Message
 * Input for messages between people. It takes its theme and mode from the
 * page. It never opens the microphone or calls a model: the app moves
 * `voice` and `generating` on and the prompt draws the matching state.
 *
 * @slot controls - Extra icon buttons before the microphone (zds-icon-button, size large, shape full).
 *
 * @fires zds-input - The text changed. `detail.value`.
 * @fires zds-send - Enter or send, with text. `detail.text` is trimmed; the field clears afterwards.
 * @fires zds-stop - Stop, while `generating`.
 * @fires zds-voice-change - The microphone opened a capture or close cancelled it. `detail.voice`.
 * @fires zds-voice-confirm - The check mark: keep what was heard. Cancel it to keep `voice` as it is.
 * @fires zds-add - The add button.
 *
 * @spec specs/companion-prompt/companion-prompt.spec.json
 */
@customElement("zds-companion-prompt")
export class ZdsCompanionPrompt extends LitElement {
  static styles = styles;

  /**
   * Locks the prompt to the foot of the screen. screen is fixed to the
   * viewport, so the page needs bottom padding the height of the prompt;
   * container sticks to the bottom of its scroll area; none is in the flow.
   */
  @property({ type: String, reflect: true }) dock: CompanionPromptDock = "screen";

  /** Pins a state. Leave it out and the state follows focus, text, voice and `generating`. */
  @property({ type: String, reflect: true }) state: CompanionPromptState | null = null;

  @property({ type: String }) value = "";

  /** Short and conversational. Defaults to `strings.placeholder`. */
  @property({ type: String }) placeholder: string | null = null;

  /** Companion is producing a response: send becomes stop. */
  @property({ type: Boolean }) generating = false;

  /** The words of the helper line under the controls, such as an AI disclaimer. */
  @property({ type: String, attribute: "helper-text" }) helperText = "";

  /** Shows the helper line. Set `show-helper-text="false"` to hide it without dropping its text. */
  @property({ type: Boolean, attribute: "show-helper-text", converter: { fromAttribute: (v) => v !== "false" } }) showHelperText = true;

  /** The voice step. The microphone sets listening and close sets idle; the app sets the rest. */
  @property({ type: String }) voice: CompanionPromptVoice = "idle";

  /** Sound levels from 0 to 1, one per wave bar, so the wave follows what is being dictated. */
  @property({ attribute: false }) voiceLevels: readonly number[] | null = null;

  /** Draws the add button. */
  @property({ type: Boolean, attribute: "show-add" }) showAdd = false;

  /** The on-screen keyboard is up, so vertical padding and gaps close and the helper line hides. */
  @property({ type: Boolean, reflect: true }) compact = false;

  @property({ type: Boolean, reflect: true }) disabled = false;

  /** Replaces any of the prompt's texts. See `companionPromptStrings`. */
  @property({ attribute: false }) strings: Partial<CompanionPromptStrings> = {};

  @state() private focused = false;
  @state() private multiline = false;
  @query("textarea") private field?: HTMLTextAreaElement;

  private emit(name: string, detail?: unknown, cancelable = false) {
    return this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true, cancelable }));
  }

  private get current(): CompanionPromptState {
    if (this.state) return this.state;
    if (this.voice !== "idle") return this.voice;
    if (this.generating) return "stop";
    if (this.value) return this.multiline ? "multiline" : "typing";
    return this.focused ? "active" : "default";
  }

  protected updated(changed: PropertyValues<this>) {
    if (!changed.has("value")) return;
    const el = this.field;
    if (!el) return;
    // Height is CSS (field-sizing); scrollHeight is the fallback where that is not supported.
    if (!CSS.supports("field-sizing", "content")) {
      el.style.blockSize = "auto";
      el.style.blockSize = `${el.scrollHeight}px`;
    }
    const line = parseFloat(getComputedStyle(el).lineHeight) || 24;
    this.multiline = el.scrollHeight > line * 1.5;
  }

  private setValue(next: string) {
    this.value = next;
    this.emit("zds-input", { value: next });
  }
  private send() {
    const text = this.value.trim();
    if (!text || this.disabled) return;
    this.emit("zds-send", { text });
    this.setValue("");
  }
  private setVoice(next: CompanionPromptVoice) {
    this.voice = next;
    this.emit("zds-voice-change", { voice: next });
  }
  private confirmVoice() {
    // Left alone the capture just ends; an app that transcribes cancels the event and sets `voice` itself.
    if (this.emit("zds-voice-confirm", undefined, true)) this.voice = "idle";
  }

  protected render() {
    const t = { ...companionPromptStrings, ...this.strings };
    const state = this.current;
    const inVoice = VOICE_STATES.includes(state);
    const canSend = this.value.trim().length > 0 && !this.disabled;
    const statusText = state === "transcribing" ? t.transcribing : inVoice ? t.listening : "";
    const resting = state === "default" || state === "stop";
    const helper = this.showHelperText && this.helperText;
    const button = (flavour: string, icon: string, label: string, onClick: () => void, disabled = false, cls = "") =>
      html`<zds-icon-button class=${cls || nothing} flavour=${flavour} size="large" shape="full" icon=${icon} label=${label}
        ?disabled=${disabled} @click=${onClick}></zds-icon-button>`;

    return html`<div class="root" role="group" aria-label=${t.prompt} data-state=${state} ?data-voice=${inVoice}>
      <div class="core">
        ${inVoice ? nothing : html`<label class="field">
          ${resting && !this.value ? html`<zds-icon class="mark" name="companion" size="custom"></zds-icon>` : nothing}
          <textarea rows="1" aria-label=${t.prompt} placeholder=${this.placeholder ?? t.placeholder}
            .value=${this.value} ?disabled=${this.disabled}
            @input=${(e: InputEvent) => this.setValue((e.target as HTMLTextAreaElement).value)}
            @focus=${() => { this.focused = true; }} @blur=${() => { this.focused = false; }}
            @keydown=${(e: KeyboardEvent) => {
              if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); this.send(); }
            }}></textarea>
        </label>`}
        <div class="controls">
          ${inVoice
            ? button("text", "close", t.cancelVoice, () => this.setVoice("idle"), false, "leading")
            : this.showAdd
              ? button("text", "add", t.add, () => this.emit("zds-add"), this.disabled, "leading")
              : html`<span></span>`}
          ${inVoice ? html`<span class="status" aria-hidden="true">
            <span>${statusText}</span>
            ${state === "active-listening" ? html`<zds-prompt-wave .levels=${this.voiceLevels}></zds-prompt-wave>` : nothing}
          </span>` : nothing}
          <div class="trailing">
            ${inVoice
              /* The row's one action that carries something to act on is the filled gradient:
                 confirm while a capture is open, stop while Companion answers, send once there is text. */
              ? button("gradient", "check-mark", t.confirmVoice, () => this.confirmVoice())
              : html`<slot name="controls"></slot>
                ${button("text-gradient", "microphone", t.startVoice, () => this.setVoice("listening"), this.disabled)}
                ${state === "stop"
                  ? button("gradient", "stop-circle", t.stop, () => this.emit("zds-stop"))
                  : state === "active" || state === "typing" || state === "multiline"
                    /* Not disabled when empty: the button stays reachable and simply does nothing. */
                    ? button(canSend ? "gradient" : "text-gradient", "arrow-up", t.send, () => this.send())
                    : nothing}`}
          </div>
        </div>
      </div>
      ${helper ? html`<p class="helper">${this.helperText}</p>` : nothing}
      <span class="sr" aria-live="polite">${statusText}</span>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zds-companion-prompt": ZdsCompanionPrompt;
  }
}
