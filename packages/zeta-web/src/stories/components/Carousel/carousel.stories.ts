import type { Meta, StoryObj } from "@storybook/web-components";
import { ZetaCarousel } from "../../../components/carousel/carousel.js";
import "../../../components/card/card.js";
import "../../../components/button/icon-button/icon-button.js";
import { html } from "lit";

// Empty card shells. The story gives each a shape from inside, as an empty card has no height of its own.
const cards = (n = 5) => Array.from({ length: n }, () => html`<zeta-card><div style="aspect-ratio: 4 / 5"></div></zeta-card>`);

const meta: Meta<ZetaCarousel> = {
  component: "zeta-carousel",
  title: "Components/Carousel",
  args: {
    label: "Featured devices",
    index: 0,
    showIndicators: true,
    showArrows: false,
    slideSize: ""
  },
  argTypes: {
    index: { control: { type: "number", min: 0, max: 4 } }
  },
  parameters: {
    design: {
      url: "https://www.figma.com/design/A3in3bDLtaiWWm64Frno2v/Companion?node-id=9437-2643"
    },
    status: {
      type: "ready"
    }
  }
};

export default meta;

export const Carousel: StoryObj<ZetaCarousel> = {
  render: args =>
    html`<zeta-carousel
      .label=${args.label}
      .index=${args.index}
      .showIndicators=${args.showIndicators}
      .showArrows=${args.showArrows}
      .slideSize=${args.slideSize || undefined}
      >${cards()}</zeta-carousel
    >`
};

/** The floating chevron buttons. Each hides at the end it cannot pass. */
export const Arrows: StoryObj<ZetaCarousel> = {
  render: () => html`<zeta-carousel label="Devices" .index=${2} showArrows>${cards()}</zeta-carousel>`
};

/** Without the dots. */
export const NoIndicators: StoryObj<ZetaCarousel> = {
  render: () => html`<zeta-carousel label="Devices" .showIndicators=${false}>${cards()}</zeta-carousel>`
};

/** It sizes to its container: drag a corner to resize the box. */
export const Container: StoryObj<ZetaCarousel> = {
  render: () =>
    html`<div style="inline-size: 320px; max-inline-size: 100%; resize: horizontal; overflow: auto; padding: 8px; border: 1px dashed currentColor">
      <zeta-carousel label="Devices">${cards()}</zeta-carousel>
    </div>`
};

/** Controls outside the carousel: the dots follow it by id, and the buttons call previous() and next(). */
export const ExternalControls: StoryObj<ZetaCarousel> = {
  render: () => {
    const move = (by: number) => (e: Event) => {
      const carousel = (e.currentTarget as HTMLElement).closest("[data-demo]")!.querySelector<ZetaCarousel>("zeta-carousel")!;
      if (by < 0) carousel.previous();
      else carousel.next();
    };
    return html`<div data-demo style="display: grid; gap: 16px">
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px">
        <zeta-carousel-indicators for="carousel-external"></zeta-carousel-indicators>
        <div style="display: flex; gap: 8px">
          <zeta-icon-button flavor="outline-subtle" shape="full" size="small" aria-label="Previous slide" @click=${move(-1)}>chevron-left</zeta-icon-button>
          <zeta-icon-button flavor="outline-subtle" shape="full" size="small" aria-label="Next slide" @click=${move(1)}>chevron-right</zeta-icon-button>
        </div>
      </div>
      <zeta-carousel id="carousel-external" label="Devices" .showIndicators=${false}>${cards()}</zeta-carousel>
    </div>`;
  }
};
