import { html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import styles from "./ambient-prompt.styles.js";
import "../icon/icon.js";
import "../button/icon-button/icon-button.js";
import "../prompt-wave/prompt-wave.js";
import type { ZetaIconName } from "../../icons.js";

/** How the prompt is locked to the foot of the screen. */
export type AmbientPromptDock = "screen" | "container" | "none";

/** The spec's State values, plus the two extra voice steps the code tells apart (spec Behavior, "Voice steps"). */
export type AmbientPromptState = "default" | "typing" | "review" | "listening" | "active-listening" | "transcribing" | "live" | "reasoning" | "closed";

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
  reasoningDetail: "Organising the response"
};
export type AmbientPromptStrings = typeof ambientPromptStrings;

/** A boolean that is on by default: only the attribute value "false" turns it off. */
const ON_UNLESS_FALSE = { fromAttribute: (v: string | null) => v !== "false" };
const VOICE_STATES: AmbientPromptState[] = ["listening", "active-listening", "transcribing"];
const TONE = { neutral: ["outline-subtle", "medium"], primary: ["primary", "medium"], ghost: ["text", "small"] } as const;
/** The scopes the prompt is locked to unless the attribute is already on the element. */
const LOCK = { "data-brand": "companion", "data-theme": "dark", "data-breakpoint": "gloved" } as const;

/** Lets a person talk or type to Companion over whatever is on screen, from a bar of round buttons at the foot of
 * the screen.
 *
 * When the person types, a transparent field appears above the bar so the content behind stays in view. Use
 * Companion Prompt for a typed conversation on its own screen. It is locked to the Companion brand, the Dark theme
 * and the Gloved breakpoint, whatever the page uses. To overwrite one, set `data-brand`, `data-theme` or
 * `data-breakpoint` on the element yourself; an empty value takes the page's. It never opens the microphone or
 * calls a model: the app moves `voice` and `generating` on and the prompt draws the matching state.
 *
 * @event {CustomEvent<{ value: string }>} change - Fired when the text changes.
 * @event {CustomEvent<{ text: string }>} send - Fired on Enter or send, with the trimmed text. The field clears.
 * @event {CustomEvent} stop - Fired when close is pressed while reasoning.
 * @event {CustomEvent} close - Fired when close is pressed and there is nothing to cancel or stop.
 * @event {CustomEvent<{ voice: AmbientPromptVoice }>} voicechange - Fired when a capture opens or is cancelled.
 * @event {CustomEvent<{ typing: boolean }>} keyboardchange - Fired when the person switches between typing and voice.
 * @event {CustomEvent} add - Fired when the add button is pressed.
 * @event {CustomEvent} audio - Fired when the voice message button is pressed.
 * @event {CustomEvent} video - Fired when the video button is pressed, during a live session.
 *
 * @figma https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9400-733
 * @storybook ?path=/docs/components-ambient-prompt--docs
 */
@customElement("zeta-ambient-prompt")
export class ZetaAmbientPrompt extends LitElement {
  /** Locks the prompt to the foot of the screen: fixed to the viewport, sticky in its scroll area, or in the flow. */
  @property({ type: String, reflect: true }) dock: AmbientPromptDock = "screen";

  /** Pins a state. Leave it out and the state follows text, the keyboard switch, voice and `generating`. */
  @property({ type: String, reflect: true }) state: AmbientPromptState | null = null;

  /** The text in the field. */
  @property({ type: String }) value: string = "";

  /** Short and conversational. Defaults to `strings.placeholder`. */
  @property({ type: String }) placeholder: string | null = null;

  /** Companion is producing a response: the bar shows the reasoning lines and close stops it. */
  @property({ type: Boolean }) generating: boolean = false;

  /** The voice step. The microphone sets listening and close sets idle; the app sets the rest. */
  @property({ type: String }) voice: AmbientPromptVoice = "idle";

  /** Sound levels from 0 to 1, one per wave bar, so the wave follows what is being dictated. */
  @property({ attribute: false }) voiceLevels: readonly number[] | null = null;

  /** Offers a voice message and add beside the keyboard. Set `mediaActions="false"` to leave the keyboard alone. */
  @property({ type: Boolean, converter: ON_UNLESS_FALSE }) mediaActions: boolean = true;

  /** The first reasoning line. Defaults to `strings.reasoningTitle`. */
  @property({ type: String }) reasoningTitle: string | null = null;

  /** The second reasoning line. Defaults to `strings.reasoningDetail`. */
  @property({ type: String }) reasoningDetail: string | null = null;

  /** Disables the field and its buttons, except close. */
  @property({ type: Boolean, reflect: true }) disabled: boolean = false;

  /** Replaces any of the prompt's texts. See `ambientPromptStrings`. */
  @property({ attribute: false }) strings: Partial<AmbientPromptStrings> = {};

  @state() private keyboard = false;
  @query("textarea") private field?: HTMLTextAreaElement;

  static styles = [super.styles ?? [], styles];

  connectedCallback() {
    super.connectedCallback?.();
    // Locked to Companion, dark and Gloved unless overwritten: an attribute already on the element wins.
    for (const [name, value] of Object.entries(LOCK)) {
      if (!this.hasAttribute(name)) this.setAttribute(name, value);
    }
  }

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  /** The state being drawn: the pinned one, or the one derived from text, the keyboard, voice and `generating`. */
  get current(): AmbientPromptState {
    if (this.state) return this.state;
    if (this.voice !== "idle") return this.voice;
    if (this.generating) return "reasoning";
    if (this.value.trim()) return "review";
    return this.keyboard ? "typing" : "default";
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
    this.emit("change", { value: next });
  }
  private send() {
    const text = this.value.trim();
    if (!text || this.disabled) return;
    this.emit("send", { text });
    this.setValue("");
  }
  private setVoice(next: AmbientPromptVoice) {
    this.voice = next;
    this.emit("voicechange", { voice: next });
  }
  private setTyping(next: boolean) {
    this.keyboard = next;
    this.emit("keyboardchange", { typing: next });
  }
  private startVoice() {
    this.setTyping(false);
    this.setVoice("listening");
  }

  private orb(tone: keyof typeof TONE, icon: ZetaIconName, label: string, onClick: () => void, disabled = this.disabled) {
    return html`<zeta-icon-button
      class=${icon}
      data-tone=${tone}
      flavor=${TONE[tone][0]}
      size=${TONE[tone][1]}
      shape="full"
      aria-label=${label}
      ?disabled=${disabled}
      @click=${onClick}
      >${icon}</zeta-icon-button
    >`;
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
    const close = () => (inVoice ? this.setVoice("idle") : this.emit(state === "reasoning" ? "stop" : "close"));

    return html`<div class="root" role="group" aria-label=${t.prompt} data-state=${state}>
      ${writing
        ? html`<label class="field">
            <textarea
              rows="1"
              aria-label=${t.prompt}
              placeholder=${this.placeholder ?? t.placeholder}
              .value=${this.value}
              ?disabled=${this.disabled}
              @input=${(e: InputEvent) => this.setValue((e.target as HTMLTextAreaElement).value)}
              @keydown=${(e: KeyboardEvent) => {
                if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
                  e.preventDefault();
                  this.send();
                }
              }}
            ></textarea>
          </label>`
        : nothing}
      <div class="bar">
        <div class="leading">
          ${state === "default"
            ? html`${this.orb("ghost", "keyboard", t.keyboard, () => this.setTyping(true))}
              ${this.mediaActions ? this.orb("ghost", "audio", t.audio, () => this.emit("audio")) : nothing}
              ${this.mediaActions ? this.orb("ghost", "add", t.add, () => this.emit("add")) : nothing}`
            : nothing}
          ${state === "live"
            ? html`${this.orb("ghost", "add", t.add, () => this.emit("add"))} ${this.orb("ghost", "video", t.video, () => this.emit("video"))}
              ${this.orb("ghost", "microphone", t.startVoice, () => this.startVoice())}`
            : nothing}
          ${state === "reasoning"
            ? html`<div class="reasoning" aria-hidden="true">
                <zeta-icon class="mark" rounded>companion</zeta-icon>
                <span class="reasoning-text">
                  <span class="reasoning-title">${title}</span>
                  <span class="reasoning-detail">${detail}</span>
                </span>
              </div>`
            : nothing}
        </div>
        ${inVoice
          ? html`<div class="status">
              <zeta-prompt-wave ?still=${state === "transcribing"} .levels=${this.voiceLevels}></zeta-prompt-wave>
            </div>`
          : nothing}
        <div class="trailing">
          ${this.orb("neutral", "close", closeLabel, close, false)}
          ${state === "default" || writing ? this.orb("primary", "microphone", t.startVoice, () => this.startVoice()) : nothing}
          ${writing ? this.orb("primary", "arrow-up", t.send, () => this.send(), !canSend) : nothing}
        </div>
      </div>
      <span class="sr" aria-live="polite">${state === "reasoning" ? `${title} ${detail}` : statusText}</span>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "zeta-ambient-prompt": ZetaAmbientPrompt;
  }
}
