import { fixture, html, expect, elementUpdated, oneEvent } from "@open-wc/testing";
import type { ZetaCompanionPrompt, CompanionPromptState } from "../../components/companion-prompt/companion-prompt.js";
import type { ZetaPromptWave } from "../../components/prompt-wave/prompt-wave.js";
import "../../components/companion-prompt/companion-prompt.js";
import "../../index.css";

const createComponent = (state?: CompanionPromptState, value = "") =>
  fixture<ZetaCompanionPrompt>(
    html`<zeta-companion-prompt dock="none" .state=${state ?? null} .value=${value} helperText="Check with your supervisor" showAdd></zeta-companion-prompt>`
  );
const root = (el: ZetaCompanionPrompt) => el.shadowRoot!.querySelector<HTMLElement>(".root")!;
const part = <T extends HTMLElement = HTMLElement>(el: ZetaCompanionPrompt, selector: string) => el.shadowRoot!.querySelector<T>(selector);
const labels = (el: ZetaCompanionPrompt) => [...el.shadowRoot!.querySelectorAll("zeta-icon-button")].map(b => b.getAttribute("aria-label"));
const token = (el: HTMLElement, name: string) => {
  const probe = document.createElement("span");
  probe.style.color = `var(${name})`;
  el.shadowRoot!.append(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value;
};

describe("zeta-companion-prompt", () => {
  describe("Accessibility", () => {
    // The spec puts the helper line on foreground/disabled, which is under 4.5:1 on the surface. Contrast is left to the spec.
    it("is accessible at rest", async () => {
      const subject = await createComponent();
      await expect(subject).shadowDom.to.be.accessible({ ignoredRules: ["color-contrast"] });
    });

    it("is accessible while listening", async () => {
      const subject = await createComponent("active-listening");
      await expect(subject).shadowDom.to.be.accessible({ ignoredRules: ["color-contrast"] });
    });

    it("names the group, the field and every icon control", async () => {
      const subject = await createComponent("typing", "What is");
      expect(root(subject).getAttribute("aria-label")).to.equal("Enter your prompt");
      expect(part(subject, "textarea")!.getAttribute("aria-label")).to.equal("Enter your prompt");
      expect(labels(subject)).to.deep.equal(["Add to prompt", "Start voice input", "Send"]);
    });

    it("announces the voice step", async () => {
      const subject = await createComponent("transcribing");
      expect(part(subject, ".sr")!.textContent).to.equal("Transcribing...");
    });
  });

  describe("Content", () => {
    it("derives default, then typing once there is text", async () => {
      const subject = await createComponent();
      expect(subject.current).to.equal("default");
      subject.value = "Hello";
      await elementUpdated(subject);
      expect(subject.current).to.equal("typing");
    });

    it("shows the Companion mark only at rest", async () => {
      expect(part(await createComponent(), ".mark")).to.exist;
      expect(part(await createComponent("active"), ".mark")).to.not.exist;
    });

    it("turns send into stop while generating", async () => {
      const subject = await createComponent();
      subject.generating = true;
      await elementUpdated(subject);
      expect(labels(subject)).to.include("Stop generation");
      expect(labels(subject)).to.not.include("Send");
    });

    it("swaps the field for the status, cancel and confirm while listening", async () => {
      const subject = await createComponent("listening");
      expect(part(subject, "textarea")).to.not.exist;
      expect(part(subject, ".status")!.textContent.trim()).to.equal("Listening...");
      expect(labels(subject)).to.deep.equal(["Cancel voice input", "Use voice input"]);
    });

    it("draws the wave only while sound is coming in, and passes voiceLevels to it", async () => {
      expect(part(await createComponent("listening"), "zeta-prompt-wave")).to.not.exist;
      const subject = await createComponent("active-listening");
      subject.voiceLevels = [0.2, 0.8];
      await elementUpdated(subject);
      expect(part<ZetaPromptWave>(subject, "zeta-prompt-wave")!.levels).to.deep.equal([0.2, 0.8]);
    });

    it("hides the helper line with showHelperText false, and keeps its words", async () => {
      const subject = await createComponent();
      expect(part(subject, ".helper")!.textContent).to.equal("Check with your supervisor");
      subject.setAttribute("showhelpertext", "false");
      await elementUpdated(subject);
      expect(part(subject, ".helper")).to.not.exist;
      expect(subject.helperText).to.equal("Check with your supervisor");
    });
  });

  describe("Interaction", () => {
    it("fires send with the trimmed text and clears the field", async () => {
      const subject = await createComponent(undefined, "  Hello  ");
      setTimeout(() => part(subject, "zeta-icon-button.send")!.click());
      const event = await oneEvent(subject, "send");
      expect(event.detail).to.deep.equal({ text: "Hello" });
      expect(subject.value).to.equal("");
    });

    it("sends on Enter and not on Shift+Enter", async () => {
      const subject = await createComponent(undefined, "Hello");
      let sent = 0;
      subject.addEventListener("send", () => sent++);
      const field = part(subject, "textarea")!;
      field.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", shiftKey: true, bubbles: true }));
      expect(sent).to.equal(0);
      field.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      expect(sent).to.equal(1);
    });

    it("opens a capture from the microphone and cancels it from close", async () => {
      const subject = await createComponent();
      setTimeout(() => part(subject, "zeta-icon-button.microphone")!.click());
      expect((await oneEvent(subject, "voicechange")).detail).to.deep.equal({ voice: "listening" });
      await elementUpdated(subject);
      setTimeout(() => part(subject, "zeta-icon-button.leading")!.click());
      expect((await oneEvent(subject, "voicechange")).detail).to.deep.equal({ voice: "idle" });
    });

    it("ends the capture on confirm unless the event is cancelled", async () => {
      const subject = await createComponent();
      subject.voice = "active-listening";
      await elementUpdated(subject);
      subject.addEventListener("voiceconfirm", e => e.preventDefault(), { once: true });
      part(subject, "zeta-icon-button.confirm")!.click();
      expect(subject.voice).to.equal("active-listening");
      part(subject, "zeta-icon-button.confirm")!.click();
      expect(subject.voice).to.equal("idle");
    });
  });

  describe("Styling", () => {
    it("binds the surface and the text colour from the spec", async () => {
      const subject = await createComponent("active");
      expect(getComputedStyle(root(subject)).backgroundColor).to.equal(token(subject, "--surface-subtle"));
      expect(getComputedStyle(root(subject)).color).to.equal(token(subject, "--foreground-primary"));
    });

    it("colours the mark and the helper line from the spec", async () => {
      const subject = await createComponent();
      expect(getComputedStyle(part(subject, ".mark")!).color).to.equal(token(subject, "--foreground-gradient-start"));
      expect(getComputedStyle(part(subject, ".helper")!).color).to.equal(token(subject, "--foreground-disabled"));
    });
  });
});
