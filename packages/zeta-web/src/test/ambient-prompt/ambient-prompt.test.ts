import { fixture, html, expect, elementUpdated, oneEvent } from "@open-wc/testing";
import type { ZetaAmbientPrompt, AmbientPromptState } from "../../components/ambient-prompt/ambient-prompt.js";
import type { ZetaPromptWave } from "../../components/prompt-wave/prompt-wave.js";
import "../../components/ambient-prompt/ambient-prompt.js";
import "../../index.css";

const createComponent = (state?: AmbientPromptState, value = "") =>
  fixture<ZetaAmbientPrompt>(html`<zeta-ambient-prompt dock="none" .state=${state ?? null} .value=${value}></zeta-ambient-prompt>`);
const root = (el: ZetaAmbientPrompt) => el.shadowRoot!.querySelector<HTMLElement>(".root")!;
const part = <T extends HTMLElement = HTMLElement>(el: ZetaAmbientPrompt, selector: string) => el.shadowRoot!.querySelector<T>(selector);
const labels = (el: ZetaAmbientPrompt) => [...el.shadowRoot!.querySelectorAll("zeta-icon-button")].map(b => b.getAttribute("aria-label"));
const button = (el: ZetaAmbientPrompt, label: string) =>
  [...el.shadowRoot!.querySelectorAll<HTMLElement & { disabled: boolean }>("zeta-icon-button")].find(b => b.getAttribute("aria-label") === label)!;

describe("zeta-ambient-prompt", () => {
  describe("Accessibility", () => {
    it("is accessible at rest", async () => {
      const subject = await createComponent();
      await expect(subject).shadowDom.to.be.accessible();
    });

    it("is accessible with the field open", async () => {
      const subject = await createComponent("review", "Show me the open tasks");
      await expect(subject).shadowDom.to.be.accessible();
    });

    it("names the group and every icon control", async () => {
      const subject = await createComponent();
      expect(root(subject).getAttribute("aria-label")).to.equal("Enter your prompt");
      expect(labels(subject)).to.deep.equal(["Type instead", "Send a voice message", "Add to prompt", "Close", "Start voice input"]);
    });

    it("announces the reasoning lines", async () => {
      const subject = await createComponent("reasoning");
      expect(part(subject, ".sr")!.textContent).to.equal("Analysing request... Organising the response");
      expect(labels(subject)).to.deep.equal(["Stop generation"]);
    });
  });

  describe("Content", () => {
    it("is locked to Companion, dark and Gloved", async () => {
      const subject = await createComponent();
      expect(subject.dataset.brand).to.equal("companion");
      expect(subject.dataset.theme).to.equal("dark");
      expect(subject.dataset.breakpoint).to.equal("gloved");
    });

    it("keeps a scope the author has overwritten", async () => {
      const subject = await fixture<ZetaAmbientPrompt>(html`<zeta-ambient-prompt dock="none" data-theme="light" data-breakpoint=""></zeta-ambient-prompt>`);
      expect(subject.dataset.brand).to.equal("companion");
      expect(subject.dataset.theme).to.equal("light");
      expect(subject.dataset.breakpoint).to.equal("");
    });

    it("leaves the keyboard alone with mediaActions false", async () => {
      const subject = await createComponent();
      subject.setAttribute("mediaactions", "false");
      await elementUpdated(subject);
      expect(labels(subject)).to.deep.equal(["Type instead", "Close", "Start voice input"]);
    });

    it("opens the field from the keyboard, and derives review once there is text", async () => {
      const subject = await createComponent();
      expect(part(subject, "textarea")).to.not.exist;
      setTimeout(() => button(subject, "Type instead").click());
      expect((await oneEvent(subject, "keyboardchange")).detail).to.deep.equal({ typing: true });
      await elementUpdated(subject);
      expect(subject.current).to.equal("typing");
      expect(part(subject, "textarea")).to.exist;
      expect(button(subject, "Send").disabled).to.be.true;
      subject.value = "Hello";
      await elementUpdated(subject);
      expect(subject.current).to.equal("review");
      expect(button(subject, "Send").disabled).to.be.false;
    });

    it("shows the wave while listening, still while transcribing, and passes voiceLevels to it", async () => {
      const subject = await createComponent("listening");
      subject.voiceLevels = [0.3];
      await elementUpdated(subject);
      const wave = part<ZetaPromptWave>(subject, "zeta-prompt-wave")!;
      expect(wave.levels).to.deep.equal([0.3]);
      expect(wave.still).to.be.false;
      const transcribing = await createComponent("transcribing");
      expect(part<ZetaPromptWave>(transcribing, "zeta-prompt-wave")!.still).to.be.true;
    });

    it("offers add, video and the microphone in a live session", async () => {
      const subject = await createComponent("live");
      expect(labels(subject)).to.deep.equal(["Add to prompt", "Turn on video", "Start voice input", "Close"]);
    });
  });

  describe("Interaction", () => {
    it("fires send with the trimmed text and clears the field", async () => {
      const subject = await createComponent(undefined, " Hello ");
      setTimeout(() => button(subject, "Send").click());
      expect((await oneEvent(subject, "send")).detail).to.deep.equal({ text: "Hello" });
      expect(subject.value).to.equal("");
    });

    it("makes close cancel a capture, stop a response, and otherwise close", async () => {
      const subject = await createComponent();
      setTimeout(() => button(subject, "Close").click());
      await oneEvent(subject, "close");
      subject.generating = true;
      await elementUpdated(subject);
      setTimeout(() => button(subject, "Stop generation").click());
      await oneEvent(subject, "stop");
      subject.generating = false;
      subject.voice = "listening";
      await elementUpdated(subject);
      setTimeout(() => button(subject, "Cancel voice input").click());
      expect((await oneEvent(subject, "voicechange")).detail).to.deep.equal({ voice: "idle" });
    });
  });

  describe("Styling", () => {
    it("draws dark and at the Gloved size whatever the page uses", async () => {
      const subject = await createComponent();
      const overwritten = await fixture<ZetaAmbientPrompt>(html`<zeta-ambient-prompt dock="none" data-theme="light" data-breakpoint="mobile"></zeta-ambient-prompt>`);
      const size = (el: ZetaAmbientPrompt) => button(el, "Close").getBoundingClientRect().width;
      expect(size(subject)).to.be.greaterThan(size(overwritten));
      expect(getComputedStyle(button(subject, "Close")).color).to.not.equal(getComputedStyle(button(overwritten, "Close")).color);
    });
  });
});
