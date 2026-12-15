import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Carousel, CarouselIndicators, CarouselPrevious, CarouselNext, useCarousel, Card, CardHeading, CardBody, CardImage, CardFooter, Button } from "../src/index.js";

const ITEMS = [
  ["Handheld scanner", "Reads damaged and low-contrast labels at arm's length."],
  ["Mobile computer", "A full shift on one charge, with a glove-ready screen."],
  ["Label printer", "Prints shelf and shipping labels from the same roll."],
  ["Wearable", "Keeps both hands free for picking and packing."],
  ["Tablet", "A large screen for the back office and the shop floor."],
] as const;

/** Empty card shells: no header, no footer, nothing in the body. The story gives them a shape, as an empty card has no height of its own. */
const cards = (n = ITEMS.length) =>
  ITEMS.slice(0, n).map(([title]) => <Card key={title} shape="rounded" hasHeader={false} hasFooter={false} style={{ aspectRatio: "4 / 5" }} />);

/** The same slides with content, to try pressing a button inside a card. */
const filledCards = (n = ITEMS.length) =>
  ITEMS.slice(0, n).map(([title, text], i) => (
    <Card key={title} shape="rounded" hasHeader={false} footer={<CardFooter><Button flavour="primary">View</Button></CardFooter>}>
      <CardImage src={`https://picsum.photos/seed/zds-carousel-${i}/600/300`} alt="" />
      <CardHeading heading={title} />
      <CardBody>{text}</CardBody>
    </Card>
  ));

const meta: Meta<typeof Carousel> = {
  title: "Components/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "EXPERIMENTAL, no spec yet. A row of cards with one in focus at the centre. Swipe it, drag it with a mouse, press a side card to bring it to the centre, use the arrow keys or press a dot. It sizes to its container.",
      },
    },
  },
  argTypes: {
    showIndicators: { control: "boolean" },
    showArrows: { control: "boolean" },
    slideSize: { control: "text" },
    index: { control: false },
    controller: { control: false },
    onIndexChange: { action: "indexChange" },
  },
  args: { label: "Featured devices", showIndicators: true, showArrows: false, defaultIndex: 0 },
};
export default meta;
type Story = StoryObj<typeof Carousel>;

export const Playground: Story = { render: (args) => <Carousel {...args}>{cards()}</Carousel> };

/** It answers to its container, not the screen. Drag the corner of each box to resize it. */
export const Container: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      {[280, 480, 880].map((w) => (
        <div key={w} style={{ inlineSize: w, maxInlineSize: "100%", resize: "horizontal", overflow: "hidden", border: "1px dashed var(--border-default)", padding: 8 }}>
          <Carousel {...args} label={`Featured devices, ${w} wide`}>{cards()}</Carousel>
        </div>
      ))}
    </div>
  ),
};

/** The caller owns the index, so other controls can move the focus. */
export const Controlled: Story = {
  render: (args) => {
    const [index, setIndex] = React.useState(2);
    return (
      <div style={{ display: "grid", gap: 16 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Button flavour="outline" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</Button>
          <Button flavour="outline" disabled={index === ITEMS.length - 1} onClick={() => setIndex(index + 1)}>Next</Button>
          <span>Slide {index + 1} of {ITEMS.length}</span>
        </div>
        <Carousel {...args} index={index} onIndexChange={setIndex}>{cards()}</Carousel>
      </div>
    );
  },
};

/** The floating chevron buttons, with and without the dots. Each is a switch of its own. */
export const Arrows: Story = {
  args: { showArrows: true },
  render: (args) => (
    <div style={{ display: "grid", gap: 32 }}>
      <Carousel {...args}>{cards()}</Carousel>
      <Carousel {...args} label="Featured devices, no dots" showIndicators={false}>{cards()}</Carousel>
    </div>
  ),
};

/** The controls live outside the carousel: a controller from `useCarousel` joins them. Here they sit in a header row above it. */
export const ExternalControls: Story = {
  args: { showIndicators: false, showArrows: false },
  render: (args) => {
    const carousel = useCarousel();
    return (
      <div style={{ display: "grid", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <strong style={{ marginInlineEnd: "auto" }}>Featured devices, {carousel.index + 1} of {carousel.count}</strong>
          <CarouselIndicators controller={carousel} />
          <CarouselPrevious controller={carousel} flavour="outline-subtle" size="small" />
          <CarouselNext controller={carousel} flavour="outline-subtle" size="small" />
        </div>
        <Carousel {...args} controller={carousel}>{cards()}</Carousel>
      </div>
    );
  },
};

/** A wider slide, and no dots. */
export const SlideSize: Story = {
  args: { slideSize: "32rem", showIndicators: false },
  render: (args) => <Carousel {...args}>{cards(3)}</Carousel>,
};

/** Filled cards. Only the card in focus can be used: the first press on a side card brings it to the centre and does not fire its button. */
export const Content: Story = { render: (args) => <Carousel {...args}>{filledCards()}</Carousel> };
