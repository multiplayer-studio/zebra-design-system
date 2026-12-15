import { LitElement, html, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import styles from "./ambient-prompt.styles.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../prompt-wave/prompt-wave.js";

/** How the prompt is locked to the foot of the screen. */
export type AmbientPromptDock = "screen" | "container" | "none";

/**
 * The spec's State values, plus the two extra voice steps the code tells
 * apart (spec Behavior, "Voice steps"). Normally derived from what the
 * person does; set `state` to pin one.
 */
export type AmbientPromptState =
  | "default" | "typing" | "review"
  | "listening" | "active-listening" | "transcribing"
  | "live" | "reasoning" | "closed";

/** The voice capture step. The element never touches the microphone: the app moves this on. */
export type AmbientPromptVoice = "idle" | "listening" | "active-listening" | "transcribing";

/** Every string the prompt shows or announces. The same keys as React's `ambientPromptStrings`. */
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

const VOICE_STATES: AmbientPromptState[] = ["listening", "active-listening", "transcribing"];
const TONE = { neutral: ["outline-subtle", "medium"], primary: ["primary", "medium"], ghost: ["text", "small"] } as const;

/**
 * Lets a person talk or type to Companion over whatever is on screen, from
 * a bar of round buttons at the foot of the screen. When the person types,
 * a transparent field appears above the bar so the content behind stays in
 * view. Use Companion Prompt for a typed conversation on its own screen.
 *
 * It is locked to the Companion theme, Dark mode and Gloved size mode,
 * whatever the page uses, unless `theme-ext`, `theme-mode` or `size-mode`
 * overwrite them. It never opens the microphone or calls a model: the app
 * moves `voice` and `generating` on and the prompt draws the matching state.
 *
 * @fires zds-input - The text changed. `detail.value`.
 * @fires zds-send - Enter or send, with text. `detail.text` is trimmed; the field clears afterwards.
 * @fires zds-stop - Close, while reasoning.
 * @fires zds-close - Close, when there is nothing to cancel or stop.
 * @fires zds-voice-change - The microphone opened a capture or close cancelled it. `detail.voice`.
 * @fires zds-keyboard-change - The person switched between typing and voice. `detail.typing`.
 * @fires zds-add - The add button.
 * @fires zds-audio - The voice message button.
 * @fires zds-video - The video button, during a live session.
 *
 * @spec specs/ambient-prompt/ambient-prompt.spec.json
 */
@customElement("zds-ambient-prompt")
export class ZdsAmbientPrompt extends LitElement {
  static styles = styles;

  /** Locks the prompt to the foot of the screen: fixed to the viewport, sticky in its scroll area, or in the flow. */
  @property({ type: String, reflect: true }) dock: AmbientPromptDock = "screen";

  /** Pins a state. Leave it out and the state follows text, the keyboard switch, voice and `generating`. */
  @property({ type: String, reflect: true }) state: AmbientPromptState | null = null;

  @property({ type: String }) value = "";

  /** Short and conversational. Defaults to `strings.placeholder`. */
  @property({ type: String }) placeholder: string | null = null;

  /** Companion is producing a response: the bar shows the reasoning lines and close stops it. */
  @property({ type: Boolean }) generating = false;

  /** The voice step. The microphone sets listening and close sets idle; the app sets the rest. */
  @property({ type: String }) voice: AmbientPromptVoice = "idle";

  /** Sound levels from 0 to 1, one per wave bar, so the wave follows what is being dictated. */
  @property({ attribute: false }) voiceLevels: readonly number[] | null = null;

  /** Offers a voice message and add beside the keyboard. Set `media-actions="false"` to leave the keyboard alone. */
  @property({ type: Boolean, attribute: "media-actions", converter: { fromAttribute: (v) => v !== "false" } }) mediaActions = true;

  /** The first reasoning line. Defaults to `strings.reasoningTitle`. */
  @property({ type: String, attribute: "reasoning-title" }) reasoningTitle: string | null = null;

  /** The second reasoning line. Defaults to `strings.reasoningDetail`. */
  @property({ type: String, attribute: "reasoning-detail" }) reasoningDetail: string | null = null;

  /** The brand extension the prompt is locked to. Companion unless overwritten; "inherit" takes the page's. */
  @property({ type: String, attribute: "theme-ext" }) themeExt = "companion";

  /** The colour mode the prompt is locked to. Dark unless overwritten; "inherit" takes the page's. */
  @property({ type: String, attribute: "theme-mode" }) themeMode = "dark";

  /** The size mode the prompt is locked to. Gloved unless overwritten; "inherit" takes the page's. */
  @property({ type: String, attribute: "size-mode" }) sizeMode = "gloved";

  @property({ type: Boolean, reflect: true }) disabled = false;

  /** Replaces any of the prompt's texts. See `ambientPromptStrings`. */
  @property({ attribute: false }) strings: Partial<AmbientPromptStrings> = {};

  @state() private keyboard = false;
  @query("textarea") private field?: HTMLTextAreaElement;
  private themeClasses: string[] = [];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private get current(): AmbientPromptState {
    if (this.state) return this.state;
    if (this.voice !== "idle") return this.voice;
    if (this.generating) return "reasoning";
    if (this.value.trim()) return "review";
    return this.keyboard ? "typing" : "default";
  }

  protected willUpdate(changed: PropertyValues<this>) {
    if (!this.hasUpdated || changed.has("themeExt") || changed.has("themeMode") || changed.has("sizeMode")) {
      /* The theme scopes are classes in the light DOM, so the host carries them itself. */
      const cls = (prefix: string, v: string) => (v && v !== "inherit" ? [`${prefix}-${v}`] : []);
      const next = [...cls("ext", this.themeExt), ...cls("mode", this.themeMode), ...cls("bp", this.sizeMode)];
      this.classList.remove(...this.themeClasses);
      this.classList.add(...next);
      this.themeClasses = next;
    }
  }

  protected updated(changed: PropertyValues) {
    const el = this.field;
    if (!el) return;
    // Height is CSS (field-sizing); scrollHeight is the fallback where that is not supported.
    if (!CSS.supports("field-sizing", "content")) {
      el.style.blockSize = "auto";
      el.style.blockSize = `${el.scrollHeight}px`;
    }
    // Choosing the keyboard puts the caret in the field, which is what raises the on-screen keyboard.
    if (changed.has("keyboard") && this.keyboard) el.focus();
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
  private setVoice(next: AmbientPromptVoice) {
    this.voice = next;
    this.emit("zds-voice-change", { voice: next });
  }
  private setTyping(next: boolean) {
    this.keyboard = next;
    this.emit("zds-keyboard-change", { typing: next });
  }
  private startVoice() {
    this.setTyping(false);
    this.setVoice("listening");
  }

  protected render() {
    const t = { ...ambientPromptStrings, ...this.strings };
    const state = this.current;
    const inVoice = VOICE_STATES.includes(state);
    const writing = state === "typing" || state === "review";
    const canSend = this.value.trim().length > 0 && !this.disabled;
    const title = this.reasoningTitle ?? t.reasoningTitle;
    const detail = this.reasoningDetail ?? t.reasoningDetail;
    const statusText = state === "transcribing" ? t.transcribing : inVoice ? t.listening : "";
    const closeLabel = inVoice ? t.cancelVoice : state === "reasoning" ? t.stop : t.close;
    const close = () => (inVoice ? this.setVoice("idle") : this.emit(state === "reasoning" ? "zds-stop" : "zds-close"));
    const orb = (tone: keyof typeof TONE, icon: string, label: string, onClick: () => void, disabled = this.disabled) =>
      html`<zds-icon-button data-tone=${tone} flavour=${TONE[tone][0]} size=${TONE[tone][1]} shape="full" icon=${icon} label=${label}
        ?disabled=${disabled} @click=${onClick}></zds-icon-button>`;

    return html`<div class="root" role="group" aria-label=${t.prompt} data-state=${state}>
      ${writing ? html`<label class="field">
        <textarea rows="1" aria-label=${t.prompt} placeholder=${this.placeholder ?? t.placeholder}
          .value=${this.value} ?disabled=${this.disabled}
          @input=${(e: InputEvent) => this.setValue((e.target as HTMLTextAreaElement).value)}
          @keydown=${(e: KeyboardEvent) => {
            if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); this.send(); }
          }}></textarea>
      </label>` : nothing}
      <div class="bar">
        <div class="leading">
          ${state === "default" ? html`
            ${orb("ghost", "keyboard", t.keyboard, () => this.setTyping(true))}
            ${this.mediaActions ? orb("ghost", "audio", t.audio, () => this.emit("zds-audio")) : nothing}
            ${this.mediaActions ? orb("ghost", "add", t.add, () => this.emit("zds-add")) : nothing}` : nothing}
          ${state === "live" ? html`
            ${orb("ghost", "add", t.add, () => this.emit("zds-add"))}
            ${orb("ghost", "video", t.video, () => this.emit("zds-video"))}
            ${orb("ghost", "microphone", t.startVoice, () => this.startVoice())}` : nothing}
          ${state === "reasoning" ? html`<div class="reasoning" aria-hidden="true">
            <zds-icon class="mark" name="companion" size="custom"></zds-icon>
            <span class="reasoning-text">
              <span class="reasoning-title">${title}</span>
              <span class="reasoning-detail">${detail}</span>
            </span>
          </div>` : nothing}
        </div>
        ${inVoice ? html`<div class="status">
          <zds-prompt-wave ?still=${state === "transcribing"} .levels=${this.voiceLevels}></zds-prompt-wave>
        </div>` : nothing}
        <div class="trailing">
          ${orb("neutral", "close", closeLabel, close, false)}
          ${state === "default" || writing ? orb("primary", "microphone", t.startVoice, () => this.startVoice()) : nothing}
          ${writing
            /* Disabled while empty, as the spec's typing variant draws it. */
            ? orb("primary", "arrow-up", t.send, () => this.send(), !canSend)
            : nothing}
        </div>
      </div>
      <span class="sr" aria-live="polite">${state === "reasoning" ? `${title} ${detail}` : statusText}</span>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zds-ambient-prompt": ZdsAmbientPrompt;
  }
}
