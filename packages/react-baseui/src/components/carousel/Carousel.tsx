import * as React from "react";
import { IconButton, type IconButtonProps } from "../icon-button/IconButton.js";
import "./carousel.css";

/** The link between a carousel and its controls. The carousel fills it in; the controls read it. */
interface CarouselLink {
  goTo: ((index: number) => void) | null;
  /** Where the track is, as a slide number with a fraction. */
  progress: number;
  listeners: Set<(progress: number) => void>;
  setState: (index: number, count: number) => void;
  emit: (progress: number) => void;
  subscribe: (fn: (progress: number) => void) => () => void;
}

/** What `useCarousel` returns: the carousel's state, and the moves a control can make. */
export interface CarouselController {
  /** The slide in focus. */
  index: number;
  /** How many slides there are. */
  count: number;
  goTo: (index: number) => void;
  previous: () => void;
  next: () => void;
  /** False on the first slide. */
  canPrevious: boolean;
  /** False on the last slide. */
  canNext: boolean;
  /** @internal */
  link: CarouselLink;
}

/**
 * Makes a controller so a carousel's controls can live outside
 * it. Pass it to `Carousel` and to `CarouselIndicators`, `CarouselPrevious`
 * and `CarouselNext`, wherever they sit on the page. Its `index`, `goTo`,
 * `previous` and `next` also drive controls of your own.
 */
export function useCarousel(): CarouselController {
  const [state, setState] = React.useState({ index: 0, count: 0 });
  const linkRef = React.useRef<CarouselLink | null>(null);
  if (!linkRef.current) {
    const link: CarouselLink = {
      goTo: null,
      progress: 0,
      listeners: new Set(),
      setState: (index, count) => setState((s) => (s.index === index && s.count === count ? s : { index, count })),
      emit: (progress) => {
        link.progress = progress;
        link.listeners.forEach((fn) => fn(progress));
      },
      subscribe: (fn) => {
        link.listeners.add(fn);
        fn(link.progress);
        return () => void link.listeners.delete(fn);
      },
    };
    linkRef.current = link;
  }
  const link = linkRef.current;
  return React.useMemo(
    () => ({
      index: state.index,
      count: state.count,
      goTo: (i: number) => link.goTo?.(i),
      previous: () => link.goTo?.(state.index - 1),
      next: () => link.goTo?.(state.index + 1),
      canPrevious: state.index > 0,
      canNext: state.index < state.count - 1,
      link,
    }),
    [state, link],
  );
}

export interface CarouselIndicatorsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "className" | "children"> {
  controller: CarouselController;
  /** Names the group of dots. */
  label?: string;
  /** Accessible name of a dot. Defaults to "Go to slide 2". */
  indicatorLabel?: (index: number, count: number) => string;
  className?: string;
}

/**
 * The carousel's dots: one per slide, and a pill that slides to
 * the current one, following a swipe as it happens. `Carousel` draws these
 * itself when `showIndicators` is on; use this to put them somewhere else.
 */
export const CarouselIndicators = React.forwardRef<HTMLDivElement, CarouselIndicatorsProps>(function CarouselIndicators(
  { controller, label = "Slides", indicatorLabel = (i) => `Go to slide ${i + 1}`, className, style, ...rest },
  ref,
) {
  const own = React.useRef<HTMLDivElement | null>(null);
  const { link, count, index } = controller;
  // The pill's place goes straight to a custom property, without a render, so it follows every frame.
  React.useLayoutEffect(
    () => link.subscribe((progress) => own.current?.style.setProperty("--zds-carousel-progress", String(progress))),
    [link, count],
  );
  if (count < 2) return null;
  return (
    <div
      {...rest}
      ref={(el) => {
        own.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      }}
      className={["zds-carousel__indicators", className].filter(Boolean).join(" ")}
      role="group"
      aria-label={label}
      style={{ ...style, "--zds-carousel-count": count } as React.CSSProperties}
    >
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          className="zds-carousel__dot"
          aria-label={indicatorLabel(i, count)}
          aria-current={i === index ? "true" : undefined}
          onClick={() => controller.goTo(i)}
        />
      ))}
      {/* The pill that marks the current slide. It slides with the track, so it is not a dot's own state. */}
      <span className="zds-carousel__thumb" aria-hidden="true" />
    </div>
  );
});

export interface CarouselArrowProps extends Omit<IconButtonProps, "label" | "icon"> {
  controller: CarouselController;
  /** The accessible name. Defaults to "Previous slide" or "Next slide". */
  label?: string;
}

/** An Icon Button that moves to the previous slide. Disabled on the first. */
export const CarouselPrevious = React.forwardRef<HTMLElement, CarouselArrowProps>(function CarouselPrevious(
  { controller, label = "Previous slide", flavour = "contrast", shape = "full", className, onClick, ...rest },
  ref,
) {
  return (
    <IconButton
      ref={ref}
      flavour={flavour}
      shape={shape}
      {...rest}
      className={["zds-carousel__arrow", className].filter(Boolean).join(" ")}
      icon="chevron-left"
      label={label}
      disabled={rest.disabled ?? !controller.canPrevious}
      onClick={(e) => {
        onClick?.(e);
        controller.previous();
      }}
    />
  );
});

/** An Icon Button that moves to the next slide. Disabled on the last. */
export const CarouselNext = React.forwardRef<HTMLElement, CarouselArrowProps>(function CarouselNext(
  { controller, label = "Next slide", flavour = "contrast", shape = "full", className, onClick, ...rest },
  ref,
) {
  return (
    <IconButton
      ref={ref}
      flavour={flavour}
      shape={shape}
      {...rest}
      className={["zds-carousel__arrow", className].filter(Boolean).join(" ")}
      icon="chevron-right"
      label={label}
      disabled={rest.disabled ?? !controller.canNext}
      onClick={(e) => {
        onClick?.(e);
        controller.next();
      }}
    />
  );
});

export interface CarouselProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "className" | "onChange"> {
  /** Names the carousel for assistive tech, e.g. "Featured products". */
  label: string;
  /** The slides. Each child is one slide; `Card` is what it is made for. */
  children?: React.ReactNode;
  /** The slide in focus, when the caller owns it. */
  index?: number;
  /** The slide in focus at first, when the carousel owns it. */
  defaultIndex?: number;
  /** Called when a swipe, a click, a key or a dot moves the focus to another slide. */
  onIndexChange?: (index: number) => void;
  /** Show the dots under the slides. One dot per slide, and a pill that slides to the current one. */
  showIndicators?: boolean;
  /** Show a floating chevron button at each side of the track, for the previous and next slide. */
  showArrows?: boolean;
  /**
   * A controller from `useCarousel`, to put the controls outside the carousel
   * or drive it from your own. Turn `showIndicators` and `showArrows` off when
   * the outside controls replace the built-in ones.
   */
  controller?: CarouselController;
  /** Accessible name of the previous button. */
  previousLabel?: string;
  /** Accessible name of the next button. */
  nextLabel?: string;
  /**
   * The widest a slide gets, as any CSS length. The carousel narrows it to fit
   * its container and always leaves the next slide peeking. Defaults to seven
   * `control/lg`.
   */
  slideSize?: string;
  /** Accessible name of a slide. Defaults to "2 of 5". */
  slideLabel?: (index: number, count: number) => string;
  /** Accessible name of a dot. Defaults to "Go to slide 2". */
  indicatorLabel?: (index: number, count: number) => string;
  className?: string;
}

const DRAG_START = 4; // px the pointer travels before a press becomes a drag
const DRAG_STEP = 40; // px of drag that always moves one slide on
const SETTLE = 140; // ms without a scroll event before the track counts as at rest

/**
 * A row of cards with one in focus at the centre. Swipe it, drag
 * it with a mouse, press a card at the side to bring it to the centre, use
 * the arrow keys, or press a dot or a chevron button.
 *
 * The dots (`showIndicators`) and the floating chevron buttons (`showArrows`)
 * are each a switch. To put controls somewhere else on the page, make a
 * controller with `useCarousel` and pass it here and to `CarouselIndicators`,
 * `CarouselPrevious` and `CarouselNext`.
 *
 * It sizes to its container, not the screen: slides narrow to fit and the
 * next one always peeks in, from a phone-width column to a wide page. The
 * track is a native scroller with snap points, so touch and trackpad swipes
 * are the browser's own.
 *
 * Only the slide in focus can be used. The others are inert until they are
 * brought to the centre, so the first press on a side card never fires a
 * button inside it.
 *
 * @spec specs/carousel/carousel.spec.json
 */
export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(function Carousel(
  {
    label,
    children,
    index,
    defaultIndex = 0,
    onIndexChange,
    showIndicators = true,
    showArrows = false,
    controller,
    previousLabel,
    nextLabel,
    slideSize,
    slideLabel = (i, n) => `${i + 1} of ${n}`,
    indicatorLabel,
    className,
    style,
    ...rest
  },
  ref,
) {
  // Its own controller unless the caller brings one, so the built-in and the outside controls work the same way.
  const ownController = useCarousel();
  const ctl = controller ?? ownController;
  const link = ctl.link;
  const slides = React.Children.toArray(children);
  const count = slides.length;
  const clamp = (i: number) => Math.min(Math.max(i, 0), Math.max(count - 1, 0));

  const trackRef = React.useRef<HTMLDivElement>(null);
  const [current, setCurrent] = React.useState(() => clamp(index ?? defaultIndex));
  const [dragging, setDragging] = React.useState(false);
  // Latest values for the listeners, which are bound once.
  const live = React.useRef({ current, onIndexChange, count });
  live.current = { current, onIndexChange, count };
  // The slide a programmatic scroll is heading for. While set, slides passed on the way are not reported.
  const target = React.useRef<number | null>(null);
  const settleTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const drag = React.useRef<{ x: number; scroll: number; from: number; moved: boolean; id: number } | null>(null);
  const suppressClick = React.useRef(false);

  const slideEls = () => Array.from(trackRef.current?.children ?? []) as HTMLElement[];
  /** How far the track must scroll to centre a slide. A distance, so it holds in right-to-left too. */
  const offsetTo = (el: HTMLElement) => {
    const track = trackRef.current!;
    const t = track.getBoundingClientRect();
    const s = el.getBoundingClientRect();
    return s.left + s.width / 2 - (t.left + t.width / 2);
  };
  const nearest = () => {
    let best = 0;
    let dist = Infinity;
    slideEls().forEach((el, i) => {
      const d = Math.abs(offsetTo(el));
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return best;
  };
  /** Tell the controls where the track is, as a slide number with a fraction: 1.5 is half way from the second slide to the third. */
  const paintProgress = () => {
    const els = slideEls();
    if (!els.length) return;
    const step = els.length > 1 ? offsetTo(els[1]!) - offsetTo(els[0]!) : 0;
    const at = step ? -offsetTo(els[0]!) / step : 0;
    link.emit(Math.min(Math.max(at, 0), els.length - 1));
  };
  const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollToSlide = React.useCallback((i: number, smooth: boolean) => {
    const track = trackRef.current;
    const el = slideEls()[i];
    if (!track || !el) return;
    const by = offsetTo(el);
    if (Math.abs(by) < 1) {
      target.current = null;
      return;
    }
    target.current = i;
    const animate = smooth && !reducedMotion();
    // Snap points would catch a scroll on its way past, so snapping waits until the track is at rest.
    track.setAttribute("data-moving", "");
    track.scrollBy({ left: by, behavior: animate ? "smooth" : "instant" });
  }, []);

  /** Move the focus to a slide and say so. */
  const goTo = React.useCallback(
    (i: number, smooth = true) => {
      const next = Math.min(Math.max(i, 0), Math.max(live.current.count - 1, 0));
      if (next !== live.current.current) {
        setCurrent(next);
        live.current.onIndexChange?.(next);
      }
      scrollToSlide(next, smooth);
    },
    [scrollToSlide],
  );

  // Start on the right slide, before paint.
  React.useLayoutEffect(() => {
    scrollToSlide(current, false);
    target.current = null;
    paintProgress();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Follow a controlled index.
  React.useEffect(() => {
    if (index === undefined) return;
    const next = clamp(index);
    if (next !== live.current.current) {
      setCurrent(next);
      scrollToSlide(next, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, count]);

  // Keep the controller in step, before paint, so controls never show a stale slide.
  React.useLayoutEffect(() => {
    link.goTo = goTo;
    return () => {
      link.goTo = null;
    };
  }, [link, goTo]);
  React.useLayoutEffect(() => {
    link.setState(current, count);
    paintProgress();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [link, current, count]);

  // Scrolling moves the focus: the slide nearest the centre is the current one.
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const settle = () => {
      target.current = null;
      track.removeAttribute("data-moving");
      if (drag.current) return;
      setDragging(false);
      // A scroll that was cut short leaves another slide at the centre: that one is current.
      const i = nearest();
      if (i !== live.current.current) {
        setCurrent(i);
        live.current.onIndexChange?.(i);
      }
    };
    const onScroll = () => {
      clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(settle, SETTLE);
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        paintProgress();
        if (target.current !== null) return;
        const i = nearest();
        if (i !== live.current.current) {
          setCurrent(i);
          live.current.onIndexChange?.(i);
        }
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    // The container changed size: keep the current slide at the centre.
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => {
          scrollToSlide(live.current.current, false);
          paintProgress();
        }) : null;
    ro?.observe(track);
    return () => {
      track.removeEventListener("scroll", onScroll);
      ro?.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(settleTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollToSlide]);

  // Mouse drag. Touch and trackpad swipes are the scroller's own.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, scroll: trackRef.current!.scrollLeft, from: live.current.current, moved: false, id: e.pointerId };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < DRAG_START) return;
      d.moved = true;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    trackRef.current!.scrollLeft = d.scroll - dx;
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    if (!d.moved) return;
    suppressClick.current = true;
    setTimeout(() => (suppressClick.current = false), 0);
    const dx = e.clientX - d.x;
    let next = nearest();
    // A short, clear drag still moves one slide on. Scroll direction, so it holds in right-to-left.
    if (next === d.from && Math.abs(dx) > DRAG_STEP) {
      const forward = trackRef.current!.scrollLeft > d.scroll;
      const rtl = getComputedStyle(trackRef.current!).direction === "rtl";
      next = d.from + (forward !== rtl ? 1 : -1);
    }
    // Snapping stays off until the track is at rest, so letting go never jumps.
    goTo(next);
    // Already centred, so no scroll will follow to end the drag.
    if (target.current === null) setDragging(false);
  };

  // A press on a side card brings it to the centre. Side cards are inert, so the press lands on the track.
  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClick.current) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const i = slideEls().findIndex((el) => {
      const r = el.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    });
    if (i >= 0 && i !== live.current.current) {
      e.preventDefault();
      e.stopPropagation();
      goTo(i);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return; // keys typed inside a card stay there
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (step) goTo(live.current.current + (rtl ? -step : step));
    else if (e.key === "Home") goTo(0);
    else if (e.key === "End") goTo(count - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={ref}
      {...rest}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className={["zds-carousel", className].filter(Boolean).join(" ")}
      style={slideSize ? ({ ...style, "--zds-carousel-slide": slideSize } as React.CSSProperties) : style}
    >
      <div className="zds-carousel__viewport">
      <div
        ref={trackRef}
        className="zds-carousel__track"
        tabIndex={0}
        data-dragging={dragging || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        onKeyDown={onKeyDown}
      >
        {slides.map((slide, i) => (
          <div
            key={(slide as React.ReactElement).key ?? i}
            className="zds-carousel__slide"
            role="group"
            aria-roledescription="slide"
            aria-label={slideLabel(i, count)}
            data-current={i === current || undefined}
            inert={i !== current}
          >
            {slide}
          </div>
        ))}
      </div>
        {showArrows && count > 1 ? (
          <>
            <CarouselPrevious controller={ctl} label={previousLabel} className="zds-carousel__arrow--previous" />
            <CarouselNext controller={ctl} label={nextLabel} className="zds-carousel__arrow--next" />
          </>
        ) : null}
      </div>
      {showIndicators ? <CarouselIndicators controller={ctl} indicatorLabel={indicatorLabel} /> : null}
    </div>
  );
});
