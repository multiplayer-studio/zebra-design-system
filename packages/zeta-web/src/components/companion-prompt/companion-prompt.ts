import { html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import styles from "./companion-prompt.styles.js";
import "../icon/icon.js";
import "../button/icon-button/icon-button.js";
import "../prompt-wave/prompt-wave.js";
import type { ZetaIconName } from "../../icons.js";

/** How the prompt is locked to the foot of the screen. */
export type CompanionPromptDock = "screen" | "container" | "none";

/** The spec's State values. Normally derived from what the person does; set `state` to pin one. */
export type CompanionPromptState = "default" | "active" | "typing" | "multiline" | "stop" | "listening" | "active-listening" | "transcribing";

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
  transcribing: "Transcribing..."
};
export type CompanionPromptStrings = typeof companionPromptStrings;

/** A boolean that is on by default: only the attribute value "false" turns it off. */
const ON_UNLESS_FALSE = { fromAttribute: (v: string | null) => v !== "false" };
const VOICE_STATES: CompanionPromptState[] = ["listening", "active-listening", "transcribing"];

/** Collects a typed or spoken message for Companion at the foot of the screen, edge to edge.
 *
 * One field, a microphone, and a send control that becomes stop while Companion answers. Use Ambient Prompt to
 * talk to Companion over other content, and Message Input for messages between people. It takes its theme from
 * the page. It never opens the microphone or calls a model: the app moves `voice` and `generating` on and the
 * prompt draws the matching state.
 *
 * @slot controls - Extra icon buttons before the microphone (`zeta-icon-button`, size large, shape full).
 * @event {CustomEvent<{ value: string }>} change - Fired when the text changes.
 * @event {CustomEvent<{ text: string }>} send - Fired on Enter or send, with the trimmed text. The field clears.
 * @event {CustomEvent} stop - Fired when stop is pressed while `generating`.
 * @event {CustomEvent<{ voice: CompanionPromptVoice }>} voicechange - Fired when a capture opens or is cancelled.
 * @event {CustomEvent} voiceconfirm - Fired when the check mark is pressed. Cancel it to keep `voice` as it is.
 * @event {CustomEvent} add - Fired when the add button is pressed.
 *
 * @figma https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9390-485
 * @storybook ?path=/docs/components-companion-prompt--docs
 */
@customElement("zeta-companion-prompt")
export class ZetaCompanionPrompt extends LitElement {
  /** Locks the prompt to the foot of the screen: fixed to the viewport, sticky in its scroll area, or in the flow. */
  @property({ type: String, reflect: true }) dock: CompanionPromptDock = "screen";

  /** Pins a state. Leave it out and the state follows focus, text, voice and `generating`. */
  @property({ type: String, reflect: true }) state: CompanionPromptState | null = null;

  /** The text in the field. */
  @property({ type: String }) value: string = "";

  /** Short and conversational. Defaults to `strings.placeholder`. */
  @property({ type: String }) placeholder: string | null = null;

  /** Companion is producing a response: send becomes stop. */
  @property({ type: Boolean }) generating: boolean = false;

  /** The words of the helper line under the controls, such as an AI disclaimer. */
  @property({ type: String }) helperText: string = "";

  /** Shows the helper line. Set `showHelperText="false"` to hide it without dropping its text. */
  @property({ type: Boolean, converter: ON_UNLESS_FALSE }) showHelperText: boolean = true;

  /** The voice step. The microphone sets listening and close sets idle; the app sets the rest. */
  @property({ type: String }) voice: CompanionPromptVoice = "idle";

  /** Sound levels from 0 to 1, one per wave bar, so the wave follows what is being dictated. */
  @property({ attribute: false }) voiceLevels: readonly number[] | null = null;

  /** Draws the add button. */
  @property({ type: Boolean }) showAdd: boolean = false;

  /** The on-screen keyboard is up, so vertical padding and gaps close and the helper line hides. */
  @property({ type: Boolean, reflect: true }) compact: boolean = false;

  /** Disables the field and its buttons. */
  @property({ type: Boolean, reflect: true }) disabled: boolean = false;

  /** Replaces any of the prompt's texts. See `companionPromptStrings`. */
  @property({ attribute: false }) strings: Partial<CompanionPromptStrings> = {};

  @state() private focused = false;
  @state() private multiline = false;
  @query("textarea") private field?: HTMLTextAreaElement;

  static styles = [super.styles ?? [], styles];

  private emit(name: string, detail?: unknown, cancelable = false) {
    return this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true, cancelable }));
  }

  /** The state being drawn: the pinned one, or the one derived from focus, text, voice and `generating`. */
  get current(): CompanionPromptState {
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
    this.emit("change", { value: next });
  }
  private send() {
    const text = this.value.trim();
    if (!text || this.disabled) return;
    this.emit("send", { text });
    this.setValue("");
  }
  private setVoice(next: CompanionPromptVoice) {
    this.voice = next;
    this.emit("voicechange", { voice: next });
  }
  private confirmVoice() {
    // Left alone the capture just ends; an app that transcribes cancels the event and sets `voice` itself.
    if (this.emit("voiceconfirm", undefined, true)) this.voice = "idle";
  }

  private button(flavor: string, icon: ZetaIconName, label: string, onClick: () => void, disabled = false, cls = "") {
    return html`<zeta-icon-button class=${cls || nothing} flavor=${flavor} size="large" shape="full" aria-label=${label} ?disabled=${disabled} @click=${onClick}
      >${icon}</zeta-icon-button
    >`;
  }

  protected render() {
    const t = { ...companionPromptStrings, ...this.strings };
    const state = this.current;
    const inVoice = VOICE_STATES.includes(state);
    const canSend = this.value.trim().length > 0 && !this.disabled;
    const statusText = state === "transcribing" ? t.transcribing : inVoice ? t.listening : "";
    const resting = state === "default" || state === "stop";
    const helper = this.showHelperText && this.helperText;

    return html`<div class="root" role="group" aria-label=${t.prompt} data-state=${state} ?data-voice=${inVoice}>
      <div class="core">
        ${inVoice
          ? nothing
          : html`<label class="field">
              ${resting && !this.value ? html`<zeta-icon class="mark" rounded>companion</zeta-icon>` : nothing}
              <textarea
                rows="1"
                aria-label=${t.prompt}
                placeholder=${this.placeholder ?? t.placeholder}
                .value=${this.value}
                ?disabled=${this.disabled}
                @input=${(e: InputEvent) => this.setValue((e.target as HTMLTextAreaElement).value)}
                @focus=${() => (this.focused = true)}
                @blur=${() => (this.focused = false)}
                @keydown=${(e: KeyboardEvent) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
                    e.preventDefault();
                    this.send();
                  }
                }}
              ></textarea>
            </label>`}
        <div class="controls">
          ${inVoice
            ? this.button("text", "close", t.cancelVoice, () => this.setVoice("idle"), false, "leading")
            : this.showAdd
              ? this.button("text", "add", t.add, () => this.emit("add"), this.disabled, "leading")
              : html`<span></span>`}
          ${inVoice
            ? html`<span class="status" aria-hidden="true">
                <span>${statusText}</span>
                ${state === "active-listening" ? html`<zeta-prompt-wave .levels=${this.voiceLevels}></zeta-prompt-wave>` : nothing}
              </span>`
            : nothing}
          <div class="trailing">
            ${inVoice
              ? this.button("gradient", "check-mark", t.confirmVoice, () => this.confirmVoice(), false, "confirm")
              : html`<slot name="controls"></slot>
                  ${this.button("text-gradient", "microphone", t.startVoice, () => this.setVoice("listening"), this.disabled, "microphone")}
                  ${state === "stop"
                    ? this.button("gradient", "stop-circle", t.stop, () => this.emit("stop"), false, "stop")
                    : state === "active" || state === "typing" || state === "multiline"
                      ? this.button(canSend ? "gradient" : "text-gradient", "arrow-up", t.send, () => this.send(), false, "send")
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
    "zeta-companion-prompt": ZetaCompanionPrompt;
  }
}
