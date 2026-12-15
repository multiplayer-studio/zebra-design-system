import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "../src/components/carousel/carousel.js";
import "../src/components/card/card.js";
import "../src/components/icon-button/icon-button.js";
import type { ZdsCarousel } from "../src/components/carousel/carousel.js";

/** Empty card shells. The story gives them a shape, as an empty card has no height of its own. */
const cards = (n = 5) => Array.from({ length: n }, () => html`<zds-card shape="rounded" .hasHeader=${false} .hasFooter=${false} style="aspect-ratio:4 / 5"></zds-card>`);
const cap = (t: string) => html`<div style="font:500 12px/1.4 system-ui;opacity:.7">${t}</div>`;

const meta: Meta = {
  title: "Components/Carousel",
  component: "zds-carousel",
  tags: ["autodocs"],
  argTypes: { showIndicators: { control: "boolean" }, showArrows: { control: "boolean" }, index: { control: { type: "number", min: 0, max: 4 } }, slideSize: { control: "text" } },
  args: { label: "Featured devices", showIndicators: true, showArrows: false, index: 0, slideSize: "" },
  render: (a) => html`<zds-carousel label=${a.label} .index=${a.index} .showIndicators=${a.showIndicators} ?show-arrows=${a.showArrows} slide-size=${a.slideSize || ""}>${cards()}</zds-carousel>`,
};
export default meta;
type Story = StoryObj;

export const Playground: Story = {};

/** Spec Slide: first, middle and last come from the index. A chevron button hides at the end it cannot pass. */
export const Slide: Story = {
  render: () => html`<div style="display:grid;gap:32px">
    ${[0, 2, 4].map((i) => html`<div style="display:grid;gap:8px">${cap(`index=${i}`)}<zds-carousel label="Devices" .index=${i} show-arrows>${cards()}</zds-carousel></div>`)}
  </div>`,
};

/** The dots can be turned off. */
export const ShowIndicators: Story = { render: () => html`<zds-carousel label="Devices" show-indicators="false">${cards()}</zds-carousel>` };

/** The floating chevron buttons. */
export const ShowArrows: Story = { render: () => html`<zds-carousel label="Devices" show-arrows>${cards()}</zds-carousel>` };

/** It sizes to its container. Drag a corner to resize a box. */
export const Container: Story = {
  render: () => html`<div style="display:grid;gap:24px">
    ${[280, 480, 880].map((w) => html`<div style="inline-size:${w}px;max-inline-size:100%;resize:horizontal;overflow:auto;padding:8px;border:1px dashed currentColor">${cap(`${w}px`)}<zds-carousel label="Devices">${cards()}</zds-carousel></div>`)}
  </div>`,
};

/** Controls outside the carousel: the dots follow it by id, and the buttons call previous() and next(). */
export const ExternalControls: Story = {
  render: () => {
    const move = (by: number) => (e: Event) => {
      const c = (e.currentTarget as HTMLElement).closest("[data-demo]")!.querySelector<ZdsCarousel>("zds-carousel")!;
      by < 0 ? c.previous() : c.next();
    };
    return html`<div data-demo style="display:grid;gap:16px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:16px">
        <zds-carousel-indicators for="carousel-external"></zds-carousel-indicators>
        <div style="display:flex;gap:8px">
          <zds-icon-button flavour="outline-subtle" shape="full" size="small" icon="chevron-left" label="Previous slide" @click=${move(-1)}></zds-icon-button>
          <zds-icon-button flavour="outline-subtle" shape="full" size="small" icon="chevron-right" label="Next slide" @click=${move(1)}></zds-icon-button>
        </div>
      </div>
      <zds-carousel id="carousel-external" label="Devices" show-indicators="false">${cards()}</zds-carousel>
    </div>`;
  },
};

/** A narrower slide through slide-size. */
export const SlideSize: Story = { render: () => html`<zds-carousel label="Devices" slide-size="200px">${cards()}</zds-carousel>` };
