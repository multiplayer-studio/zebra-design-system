import { fixture, html, expect, elementUpdated, aTimeout } from "@open-wc/testing";
import type { ZetaCarousel } from "../../components/carousel/carousel.js";
import type { ZetaCarouselIndicators } from "../../components/carousel/carousel-indicators.js";
import "../../components/carousel/carousel.js";
import "../../components/card/card.js";
import "../../index.css";

const slides = () => Array.from({ length: 5 }, () => html`<zeta-card style="aspect-ratio: 4 / 5"></zeta-card>`);
const createComponent = (showArrows = false, index = 0) =>
  fixture<HTMLDivElement>(
    html`<div style="inline-size: 880px"><zeta-carousel label="Devices" .index=${index} .showArrows=${showArrows}>${slides()}</zeta-carousel></div>`
  ).then(async wrapper => {
    const el = wrapper.querySelector<ZetaCarousel>("zeta-carousel")!;
    await elementUpdated(el);
    await aTimeout(50);
    return el;
  });
const indicators = (el: ZetaCarousel) => el.shadowRoot!.querySelector<ZetaCarouselIndicators>("zeta-carousel-indicators");
const dots = (el: ZetaCarousel) => Array.from(indicators(el)!.shadowRoot!.querySelectorAll<HTMLButtonElement>(".dot"));
const arrows = (el: ZetaCarousel) => Array.from(el.shadowRoot!.querySelectorAll<HTMLElement>(".arrow"));
const offCentre = (el: ZetaCarousel, i: number) => {
  const t = el.shadowRoot!.querySelector(".track")!.getBoundingClientRect();
  const s = el.children[i].getBoundingClientRect();
  return Math.round(s.left + s.width / 2 - (t.left + t.width / 2));
};
// Resolves a token where the element resolves it, as a colour or a length.
const token = (el: Element, name: string, as: "color" | "width" = "color") => {
  const probe = document.createElement("span");
  probe.style.position = "absolute";
  probe.style[as] = `var(${name})`;
  el.shadowRoot!.append(probe);
  const value = getComputedStyle(probe)[as];
  probe.remove();
  return value;
};

describe("zeta-carousel", () => {
  describe("Accessibility", () => {
    it("is accessible", async () => {
      const subject = await createComponent(true, 2);
      await expect(subject).shadowDom.to.be.accessible();
    });

    it("is a group described as a carousel and named by label", async () => {
      const subject = await createComponent();
      expect(subject.getAttribute("role")).to.equal("group");
      expect(subject.getAttribute("aria-roledescription")).to.equal("carousel");
      expect(subject.getAttribute("aria-label")).to.equal("Devices");
    });

    it("names each slide by its place and makes the others inert", async () => {
      const subject = await createComponent(false, 1);
      const all = Array.from(subject.children) as HTMLElement[];
      expect(all[1].getAttribute("aria-label")).to.equal("2 of 5");
      expect(all[1].getAttribute("aria-roledescription")).to.equal("slide");
      expect(all.map(s => s.inert)).to.deep.equal([true, false, true, true, true]);
    });

    it("marks the current dot", async () => {
      const subject = await createComponent(false, 3);
      await elementUpdated(indicators(subject)!);
      expect(dots(subject).map(d => d.getAttribute("aria-current"))).to.deep.equal([null, null, null, "true", null]);
      expect(dots(subject)[1].getAttribute("aria-label")).to.equal("Go to slide 2");
    });
  });

  describe("Content", () => {
    it("counts one slide per child", async () => {
      const subject = await createComponent();
      expect(subject.count).to.equal(5);
      expect(dots(subject).length).to.equal(5);
    });

    it("shows the dots by default and hides them when showIndicators is false", async () => {
      const subject = await createComponent();
      expect(indicators(subject)).to.exist;
      subject.showIndicators = false;
      await elementUpdated(subject);
      expect(indicators(subject)).to.not.exist;
    });

    it("has no chevron buttons by default and two with showArrows", async () => {
      const subject = await createComponent();
      expect(arrows(subject).length).to.equal(0);
      subject.showArrows = true;
      await elementUpdated(subject);
      expect(arrows(subject).map(a => a.textContent.trim())).to.deep.equal(["chevron-left", "chevron-right"]);
      expect(arrows(subject).map(a => a.getAttribute("flavor"))).to.deep.equal(["contrast", "contrast"]);
    });

    it("passes count and index to its indicators", async () => {
      const subject = await createComponent(false, 2);
      expect(indicators(subject)!.count).to.equal(5);
      expect(indicators(subject)!.index).to.equal(2);
    });
  });

  describe("Dimensions", () => {
    it("centres the current slide", async () => {
      const subject = await createComponent(false, 2);
      expect(Math.abs(offCentre(subject, 2))).to.be.lessThan(2);
    });

    it("sizes a slide to seven control/lg in a wide container", async () => {
      const subject = await createComponent();
      const lg = parseFloat(token(subject, "--control-lg", "width"));
      expect(Math.round(subject.children[0].getBoundingClientRect().width)).to.equal(lg * 7);
    });

    it("narrows the slide to fit a small container", async () => {
      const wrapper = await fixture<HTMLDivElement>(html`<div style="inline-size: 280px"><zeta-carousel label="Devices">${slides()}</zeta-carousel></div>`);
      const subject = wrapper.querySelector<ZetaCarousel>("zeta-carousel")!;
      await elementUpdated(subject);
      const peek = parseFloat(token(subject, "--space-2xl", "width"));
      expect(Math.round(subject.children[0].getBoundingClientRect().width)).to.equal(280 - peek * 2);
    });
  });

  describe("Styling", () => {
    it("paints the dots and the pill with the neutral foreground tokens", async () => {
      const subject = await createComponent();
      const ind = indicators(subject)!;
      await elementUpdated(ind);
      expect(getComputedStyle(dots(subject)[1], "::before").backgroundColor).to.equal(token(ind, "--interactive-neutral-foreground-disabled"));
      expect(getComputedStyle(ind.shadowRoot!.querySelector(".thumb")!, "::before").backgroundColor).to.equal(
        token(ind, "--interactive-neutral-foreground-default")
      );
    });

    it("steps the side slides back", async () => {
      const subject = await createComponent();
      expect(getComputedStyle(subject.children[0]).opacity).to.equal("1");
      expect(getComputedStyle(subject.children[1]).opacity).to.equal("0.6");
    });

    it("hides the chevron button at the end it cannot pass", async () => {
      const subject = await createComponent(true, 0);
      expect(arrows(subject).map(a => getComputedStyle(a).visibility)).to.deep.equal(["hidden", "visible"]);
      subject.index = 4;
      await elementUpdated(subject);
      expect(arrows(subject).map(a => getComputedStyle(a).visibility)).to.deep.equal(["visible", "hidden"]);
    });
  });

  describe("Interaction", () => {
    it("moves on with next() and fires indexChange", async () => {
      const subject = await createComponent();
      let seen = -1;
      subject.addEventListener("indexChange", e => (seen = (e as CustomEvent<{ index: number }>).detail.index));
      subject.next();
      await elementUpdated(subject);
      expect(subject.index).to.equal(1);
      expect(seen).to.equal(1);
    });

    it("goes to the slide of a pressed dot", async () => {
      const subject = await createComponent();
      dots(subject)[3].click();
      await elementUpdated(subject);
      expect(subject.index).to.equal(3);
    });

    it("moves with the chevron buttons", async () => {
      const subject = await createComponent(true, 2);
      arrows(subject)[0].click();
      await elementUpdated(subject);
      expect(subject.index).to.equal(1);
    });

    it("does not move past the ends", async () => {
      const subject = await createComponent();
      subject.previous();
      expect(subject.index).to.equal(0);
      subject.goTo(99, false);
      expect(subject.index).to.equal(4);
    });

    it("moves with the arrow, Home and End keys on the track", async () => {
      const subject = await createComponent();
      const track = subject.shadowRoot!.querySelector<HTMLElement>(".track")!;
      track.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
      expect(subject.index).to.equal(1);
      track.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
      expect(subject.index).to.equal(4);
      track.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
      expect(subject.index).to.equal(0);
    });

    it("keeps outside indicators in step through for", async () => {
      const wrapper = await fixture<HTMLDivElement>(
        html`<div style="inline-size: 880px">
          <zeta-carousel-indicators for="linked"></zeta-carousel-indicators>
          <zeta-carousel id="linked" label="Devices" .showIndicators=${false}>${slides()}</zeta-carousel>
        </div>`
      );
      const subject = wrapper.querySelector<ZetaCarousel>("zeta-carousel")!;
      const outside = wrapper.querySelector<ZetaCarouselIndicators>("zeta-carousel-indicators")!;
      await elementUpdated(subject);
      await aTimeout(50);
      await elementUpdated(outside);
      expect(outside.count).to.equal(5);
      subject.goTo(2, false);
      await elementUpdated(subject);
      await elementUpdated(outside);
      expect(outside.index).to.equal(2);
      outside.shadowRoot!.querySelectorAll<HTMLButtonElement>(".dot")[4].click();
      expect(subject.index).to.equal(4);
    });
  });
});
