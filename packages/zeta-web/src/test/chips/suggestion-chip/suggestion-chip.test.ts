import { fixture, html, expect, elementUpdated, unsafeStatic } from "@open-wc/testing";
import type { ZetaSuggestionChip, SuggestionChipAction } from "../../../components/chips/suggestion-chip/suggestion-chip.js";
import "../../../components/chips/suggestion-chip/suggestion-chip.js";
import "../../../index.css";

const labelText = "What sold best this week?";

const createComponent = (action: SuggestionChipAction = "prompt", disabled = false) =>
  fixture<ZetaSuggestionChip>(
    html`<div data-brand="companion"><zeta-suggestion-chip action=${action} ?disabled=${disabled}>${labelText}</zeta-suggestion-chip></div>`
  ).then(wrapper => wrapper.querySelector("zeta-suggestion-chip")!);
const chip = (el: ZetaSuggestionChip) => el.shadowRoot!.querySelector<HTMLButtonElement>(".chip")!;
// Resolves a token where the chip resolves it, as a colour or a length.
const token = (el: ZetaSuggestionChip, name: string, as: "color" | "width" = "color") => {
  const probe = document.createElement("span");
  probe.style.position = "absolute";
  probe.style[as] = `var(${name})`;
  el.shadowRoot!.append(probe);
  const value = getComputedStyle(probe)[as];
  probe.remove();
  return value;
};

describe("zeta-suggestion-chip", () => {
  describe("Accessibility", () => {
    for (const action of ["prompt", "suggestion", "utility"] as const) {
      it(`is accessible as ${action}`, async () => {
        const subject = await createComponent(action);
        await expect(subject).shadowDom.to.be.accessible();
      });
    }

    it("is one button named by its label", async () => {
      const subject = await createComponent();
      expect(subject.shadowRoot!.querySelectorAll("button").length).to.equal(1);
      expect(chip(subject).type).to.equal("button");
      expect(subject.textContent).to.equal(labelText);
    });

    it("hides the icon from assistive tech", async () => {
      const subject = await createComponent();
      expect(subject.shadowRoot!.querySelector("zeta-icon")!.getAttribute("aria-hidden")).to.equal("true");
    });
  });

  describe("Content", () => {
    it("shows the info glyph by default", async () => {
      const subject = await createComponent();
      expect(subject.shadowRoot!.querySelector("zeta-icon")!.textContent).to.equal("info");
    });

    it("swaps the glyph", async () => {
      const subject = await createComponent();
      subject.icon = "copy-file";
      await elementUpdated(subject);
      expect(subject.shadowRoot!.querySelector("zeta-icon")!.textContent).to.equal("copy-file");
    });

    it("hides the icon when showLeadingIcon is false", async () => {
      // prettier-ignore
      const subject = await fixture<ZetaSuggestionChip>(html`${unsafeStatic(`<zeta-suggestion-chip showLeadingIcon="false">${labelText}</zeta-suggestion-chip>`)}`);
      expect(subject.showLeadingIcon).to.equal(false);
      expect(subject.shadowRoot!.querySelector("zeta-icon")).to.equal(null);
    });
  });

  describe("Dimensions", () => {
    it("is control/lg tall for every action", async () => {
      for (const action of ["prompt", "suggestion", "utility"] as const) {
        const subject = await createComponent(action);
        expect(getComputedStyle(chip(subject)).height).to.equal(token(subject, "--control-lg", "width"));
      }
    });

    it("squares the corner that shows where the action comes from", async () => {
      const prompt = getComputedStyle(chip(await createComponent("prompt")));
      expect(prompt.borderTopRightRadius).to.equal("0px");
      expect(prompt.borderBottomLeftRadius).to.not.equal("0px");
      const suggestion = getComputedStyle(chip(await createComponent("suggestion")));
      expect(suggestion.borderBottomLeftRadius).to.equal("0px");
      expect(suggestion.borderTopRightRadius).to.not.equal("0px");
      const utility = getComputedStyle(chip(await createComponent("utility")));
      expect(utility.borderTopRightRadius).to.not.equal("0px");
      expect(utility.borderBottomLeftRadius).to.not.equal("0px");
    });

    it("cuts a long label on one line", async () => {
      const wrapper = await fixture<HTMLElement>(
        html`<div style="inline-size: 200px"><zeta-suggestion-chip>${labelText} ${labelText} ${labelText}</zeta-suggestion-chip></div>`
      );
      const subject = wrapper.querySelector("zeta-suggestion-chip")!;
      expect(subject.getBoundingClientRect().width).to.be.at.most(200);
      expect(getComputedStyle(subject.shadowRoot!.querySelector(".label")!).textOverflow).to.equal("ellipsis");
    });
  });

  describe("Styling", () => {
    it("paints prompt with foreground/primary and a gradient border", async () => {
      const subject = await createComponent("prompt");
      const style = getComputedStyle(chip(subject));
      expect(style.color).to.equal(token(subject, "--foreground-primary"));
      expect(style.boxShadow).to.contain(token(subject, "--surface-subtle"));
      expect(style.backgroundImage).to.contain(token(subject, "--surface-gradient-start"));
      expect(style.backgroundImage).to.contain(token(subject, "--surface-gradient-end"));
    });

    it("paints suggestion on the inverse fill with the gradient border", async () => {
      const subject = await createComponent("suggestion");
      const style = getComputedStyle(chip(subject));
      expect(style.color).to.equal(token(subject, "--interactive-inverse-foreground-default"));
      expect(style.boxShadow).to.contain(token(subject, "--interactive-inverse-background-default"));
      expect(style.backgroundImage).to.contain(token(subject, "--surface-gradient-end"));
    });

    it("paints utility on the inverse fill with no border", async () => {
      const subject = await createComponent("utility");
      const style = getComputedStyle(chip(subject));
      const fill = token(subject, "--interactive-inverse-background-default");
      expect(style.boxShadow).to.contain(fill);
      expect(style.backgroundImage).to.equal(`linear-gradient(${fill}, ${fill})`);
    });

    it("turns the border to border/focus on keyboard focus, with no outline", async () => {
      const subject = await createComponent("utility");
      chip(subject).focus({ focusVisible: true } as FocusOptions);
      const style = getComputedStyle(chip(subject));
      const focus = token(subject, "--border-focus");
      expect(style.backgroundImage).to.equal(`linear-gradient(${focus}, ${focus})`);
      expect(style.outlineStyle).to.equal("none");
    });

    it("gives every disabled action one look", async () => {
      for (const action of ["prompt", "suggestion", "utility"] as const) {
        const subject = await createComponent(action, true);
        const style = getComputedStyle(chip(subject));
        const fill = token(subject, "--interactive-neutral-background-disabled");
        expect(style.color).to.equal(token(subject, "--foreground-disabled"));
        expect(style.boxShadow).to.contain(fill);
        expect(style.backgroundImage).to.equal(`linear-gradient(${fill}, ${fill})`);
      }
    });
  });

  describe("Interaction", () => {
    it("fires click when pressed", async () => {
      const subject = await createComponent();
      let clicks = 0;
      subject.addEventListener("click", () => clicks++);
      chip(subject).click();
      expect(clicks).to.equal(1);
    });

    it("does not fire click when disabled", async () => {
      const subject = await createComponent("prompt", true);
      let clicks = 0;
      subject.addEventListener("click", () => clicks++);
      chip(subject).click();
      expect(clicks).to.equal(0);
    });
  });
});
