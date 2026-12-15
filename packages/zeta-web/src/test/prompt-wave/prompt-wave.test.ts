import { fixture, html, expect, elementUpdated } from "@open-wc/testing";
import type { ZetaPromptWave } from "../../components/prompt-wave/prompt-wave.js";
import "../../components/prompt-wave/prompt-wave.js";
import "../../index.css";

const createComponent = () => fixture<ZetaPromptWave>(html`<zeta-prompt-wave></zeta-prompt-wave>`);
const bars = (el: ZetaPromptWave) => [...el.shadowRoot!.querySelectorAll<HTMLElement>("span")];

describe("zeta-prompt-wave", () => {
  describe("Accessibility", () => {
    it("is hidden from assistive tech", async () => {
      const subject = await createComponent();
      expect(subject.getAttribute("aria-hidden")).to.equal("true");
      await expect(subject).shadowDom.to.be.accessible();
    });
  });

  describe("Content", () => {
    it("draws 15 bars", async () => {
      const subject = await createComponent();
      expect(bars(subject).length).to.equal(15);
    });

    it("follows the sound levels it is given, clamped from 0 to 1", async () => {
      const subject = await createComponent();
      expect(subject.hasAttribute("live")).to.be.false;
      subject.levels = [0, 0.5, 2];
      await elementUpdated(subject);
      expect(subject.hasAttribute("live")).to.be.true;
      const [a, b, c] = bars(subject).map(bar => bar.style.getPropertyValue("--level"));
      expect([a, b, c]).to.deep.equal(["0", "0.5", "1"]);
      expect(getComputedStyle(bars(subject)[0]).animationName).to.equal("none");
    });
  });

  describe("Styling", () => {
    it("takes the colour of what holds it", async () => {
      const holder = await fixture<HTMLElement>(html`<div style="color: rgb(1, 2, 3)"><zeta-prompt-wave></zeta-prompt-wave></div>`);
      const subject = holder.querySelector("zeta-prompt-wave")!;
      expect(getComputedStyle(bars(subject)[0]).backgroundColor).to.equal("rgb(1, 2, 3)");
    });
  });
});
