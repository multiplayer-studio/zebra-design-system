import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { Icon, type IconName } from "../icon/Icon.js";
import { BottomSheet } from "../bottom-sheet/BottomSheet.js";
import { GridMenuItem } from "../grid-menu-item/GridMenuItem.js";
import { IconButton } from "../icon-button/IconButton.js";
import { NotificationIndicator } from "../notification-indicator/NotificationIndicator.js";
import { SegmentedControl } from "../segmented-control/SegmentedControl.js";
import "./camera.css";

export type CameraGuide = "none" | "frame" | "corners" | "edge-start" | "edge-end";
export type CameraGuideTone = "warning" | "success" | "error";
export type CameraVariant = "auto" | "default" | "simplified";
export type CameraAspect = "framed" | "full";
export type CameraStatus = "inactive" | "ready" | "active" | "success" | "error" | "processing";
export type CameraLeadingAction = "back" | "close" | "none";

/** One action in the header, after the title. */
export interface CameraAction {
  icon: IconName;
  /** The accessible name. Describe the action, not the glyph. */
  label: string;
  /** A count pinned to the action, e.g. the number of filters in force. */
  badge?: string | number;
  disabled?: boolean;
  onClick?: () => void;
}

/** One tile in the Camera Controls sheet. */
export interface CameraControl {
  icon: IconName;
  /** The name under the glyph. */
  label: string;
  /** The control is on, e.g. the torch. */
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

/** One capture mode, e.g. Still and Live. */
export interface CameraMode {
  value: string;
  label: string;
}

/** A point in the viewfinder, each axis from 0 (start, top) to 1 (end, bottom). */
export interface CameraPoint {
  x: number;
  y: number;
}

/** Every string the camera shows or announces, so a product can localise it. */
export const cameraStrings = {
  back: "Back",
  close: "Close",
  viewfinder: "Viewfinder",
  capture: "Take photo",
  processing: "Processing",
  torch: "Torch",
  zoom: "Zoom, {value}x. Press for the next level",
  zoomValue: "{value}x",
  modes: "Capture mode",
  controls: "Camera Controls",
  closeControls: "Back to the camera",
  clearReadout: "Clear",
  voice: "Speak a value",
  listening: "Listening",
};
export type CameraStrings = typeof cameraStrings;

export interface CameraProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "className" | "title"> {
  /**
   * How much the deck carries. `default`: the shutter over a row of zoom,
   * capture modes and torch. `simplified`: one row, zoom and torch either
   * side of the shutter. `auto` picks for you: simplified when the deck holds
   * three controls or fewer (no capture modes), default when it holds more.
   * Setting `simplified` yourself hides the capture modes.
   */
  variant?: CameraVariant;
  /**
   * How the feed sits. `framed`: between the header and the deck. `full`: the
   * feed fills the camera, and the header and deck lie over it.
   */
  aspect?: CameraAspect;

  /* ---- header ---------------------------------------------------------- */
  /** The control at the start of the header. `back` returns a step, `close` leaves the task. */
  leadingAction?: CameraLeadingAction;
  onLeadingAction?: () => void;
  /** What this camera is for. Figma leaves it empty; add it when the screen before does not say. */
  title?: React.ReactNode;
  /** Actions at the end of the header, e.g. help. */
  actions?: readonly CameraAction[];
  /**
   * Controls that do not earn a place in the deck: upload a photo, aspect,
   * and so on. Any here add the apps button to the header, which opens them
   * as tiles in a Bottom Sheet. The sheet closes when one is chosen.
   */
  controls?: readonly CameraControl[];
  /** The Camera Controls sheet is open (controlled). */
  controlsOpen?: boolean;
  defaultControlsOpen?: boolean;
  onControlsOpenChange?: (open: boolean) => void;

  /* ---- viewfinder ------------------------------------------------------ */
  /** The camera feed: a video, canvas or image. It fills the viewfinder. */
  children?: React.ReactNode;
  /** What to line the subject up with. `edge-start` and `edge-end` mark one side for a shot taken in parts. */
  guide?: CameraGuide;
  /** What the guide and hint report: `warning` while lining up, `success` in the frame, `error` when it cannot be used. */
  guideTone?: CameraGuideTone;
  /** One short instruction, shown at the foot of the guide. */
  hint?: React.ReactNode;
  /** A value read from the feed, e.g. a scanned barcode. Shown at the top of the viewfinder. */
  readout?: React.ReactNode;
  /** Shows the clear control in the readout. */
  onReadoutClear?: () => void;
  /** The voice control, at the top of the viewfinder beside the readout. */
  showVoice?: boolean;
  onVoice?: () => void;
  /** The voice control is listening. */
  listening?: boolean;
  /** Anything else to lay over the top of the feed, under the readout. */
  overlay?: React.ReactNode;
  /** Called when the feed is tapped. The focus mark shows at that point. */
  onFocusPoint?: (point: CameraPoint) => void;

  /* ---- shutter --------------------------------------------------------- */
  /**
   * What the shutter reports. `inactive`: nothing to capture yet. `ready`: the
   * subject can be captured. `active`: capturing. `success`: capturing with
   * the subject in the frame. `error`: this cannot be captured. `processing`:
   * working on a capture; the shutter cannot be pressed.
   */
  status?: CameraStatus;
  /** How far processing has got, 0 to 100. Leave out when it cannot be known. */
  progress?: number;
  /** Called when the shutter is pressed. */
  onCapture?: () => void;

  /* ---- controls -------------------------------------------------------- */
  /** The zoom control: one round button that shows the level in force and moves to the next on each press. */
  showZoom?: boolean;
  /** The zoom levels on offer, lowest first. A wide lens is a level below 1, e.g. [0.5, 1, 2]. */
  zoomLevels?: readonly number[];
  /** The zoom level in force (controlled). */
  zoom?: number;
  /** The zoom level at first (uncontrolled). Defaults to 1, or the nearest level. */
  defaultZoom?: number;
  onZoomChange?: (zoom: number) => void;
  /** Scale the feed by the zoom level. Turn off when the camera itself zooms. */
  scaleFeed?: boolean;
  /** The torch control. */
  showTorch?: boolean;
  /** The torch is on (controlled). */
  torch?: boolean;
  defaultTorch?: boolean;
  onTorchChange?: (on: boolean) => void;
  /** The capture modes, e.g. Still and Live. The mode switch shows with two or more. */
  modes?: readonly CameraMode[];
  mode?: string;
  defaultMode?: string;
  onModeChange?: (mode: string) => void;
  /** Nothing can be captured or changed, e.g. while the camera starts. The header stays in use. */
  disabled?: boolean;

  /* ---- help ------------------------------------------------------------ */
  /** A line of help under the controls. Only when it is needed. */
  helperText?: React.ReactNode;

  /** Replaces any of the camera's texts. See `cameraStrings` for the keys and defaults. */
  strings?: Partial<CameraStrings>;
  className?: string;
}

const fmt = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

/** Controlled when `value` is given, otherwise it keeps its own state. */
function useControlled<T>(value: T | undefined, initial: T, onChange?: (next: T) => void) {
  const [inner, setInner] = React.useState(initial);
  const current = value !== undefined ? value : inner;
  const set = React.useCallback(
    (next: T) => {
      setInner(next);
      onChange?.(next);
    },
    [onChange],
  );
  return [current, set] as const;
}

// Hoisted: a fresh [] default would be a new identity every render.
const DEFAULT_ZOOM_LEVELS: readonly number[] = [1, 2, 4];

const nearestIndex = (levels: readonly number[], value: number) =>
  levels.reduce((best, level, i) => (Math.abs(level - value) < Math.abs(levels[best] - value) ? i : best), 0);

/**
 * EXPERIMENTAL — no spec. One camera screen for every capture task, after the
 * Camera Experience section of the Patterns file.
 *
 * The layout never changes. A header carries the way out and the actions; the
 * viewfinder carries the feed with its guide, hint and readout; the deck
 * holds the shutter over one row of zoom, capture modes and torch, with a
 * line of help under it when needed. With no capture modes the deck holds
 * three controls, and folds into one row by itself (`variant`). With
 * `aspect="full"` the feed runs under the header and deck. Controls that do not earn a place in the
 * deck go in `controls`, and open from the apps button as a Bottom Sheet.
 * A control that is off leaves the others where they were.
 *
 * The shutter reports the capture through `status`, and the guide and hint
 * report the framing through `guideTone`. Colour is never the only signal:
 * the hint says it in words, and the shutter's name carries its status.
 *
 * Figma draws this with another library's tokens and components. Here every
 * part is the Zebra system's own, and behaves as the system has it:
 * IconButton (subtle, large, full), SegmentedControl (full, text only),
 * BottomSheet with GridMenuItem tiles, and the feedback tokens for the guide
 * and shutter. Where the two differ, the system wins; camera.css lists each
 * place.
 *
 * Zoom is one round button that reads the level in force ("1x") and moves to
 * the next level on each press. It is an IconButton whose glyph is replaced
 * by that text in camera.css: not what IconButton is for, and done on purpose
 * so zoom keeps the size, shape and states of the torch beside it.
 *
 * The camera feed is the caller's (`children`); this draws no pixels of its
 * own and asks for no device access. The root is locked to Dark, as
 * SystemBanner is: the feed needs a dark surround in any theme.
 *
 * @spec none — experimental.
 */
export const Camera = React.forwardRef<HTMLDivElement, CameraProps>(function Camera(
  {
    variant = "auto",
    aspect = "framed",
    leadingAction = "back",
    onLeadingAction,
    title,
    actions,
    controls,
    controlsOpen: controlsOpenProp,
    defaultControlsOpen = false,
    onControlsOpenChange,
    children,
    guide = "frame",
    guideTone = "warning",
    hint,
    readout,
    onReadoutClear,
    showVoice = false,
    onVoice,
    listening = false,
    overlay,
    onFocusPoint,
    status = "inactive",
    progress,
    onCapture,
    showZoom = true,
    zoomLevels = DEFAULT_ZOOM_LEVELS,
    zoom: zoomProp,
    defaultZoom = 1,
    onZoomChange,
    scaleFeed = true,
    showTorch = true,
    torch: torchProp,
    defaultTorch = false,
    onTorchChange,
    modes,
    mode,
    defaultMode,
    onModeChange,
    disabled = false,
    helperText,
    strings,
    className,
    ...rest
  },
  ref,
) {
  const t = { ...cameraStrings, ...strings };

  /* ---- state ----------------------------------------------------------- */
  const levels = showZoom && zoomLevels.length > 1 ? zoomLevels : null;
  const [zoom, setZoom] = useControlled(zoomProp, defaultZoom, onZoomChange);
  const zoomIndex = levels ? nearestIndex(levels, zoom) : 0;
  const zoomValue = levels ? levels[zoomIndex] : zoom;
  const [torch, setTorch] = useControlled(torchProp, defaultTorch, onTorchChange);
  const [controlsOpen, setControlsOpen] = useControlled(controlsOpenProp, defaultControlsOpen, onControlsOpenChange);

  /* The sheet portals into the camera, so it stays inside it and inside its Dark lock. */
  const [root, setRoot] = React.useState<HTMLDivElement | null>(null);
  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      setRoot(node);
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  /* The focus mark: shows where the feed was tapped, then leaves. */
  const [focus, setFocus] = React.useState<(CameraPoint & { key: number }) | null>(null);
  React.useEffect(() => {
    if (!focus) return;
    const timer = setTimeout(() => setFocus(null), 1600);
    return () => clearTimeout(timer);
  }, [focus]);
  const onFeedPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !onFocusPoint) return;
    const box = event.currentTarget.getBoundingClientRect();
    const point = {
      x: Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)),
      y: Math.min(1, Math.max(0, (event.clientY - box.top) / box.height)),
    };
    setFocus({ ...point, key: Date.now() });
    onFocusPoint(point);
  };

  /* ---- what shows ------------------------------------------------------ */
  /* Zoom, shutter and torch fit one row. Only capture modes make a fourth control and need the second row. */
  const wantsModes = modes !== undefined && modes.length > 1;
  const simplified = variant === "simplified" || (variant === "auto" && !wantsModes);
  const hasModes = !simplified && wantsModes;
  const hasControlRow = simplified || levels !== null || showTorch || hasModes;
  const hasSheet = controls !== undefined && controls.length > 0;
  const hasOverlay = readout !== undefined || showVoice || overlay !== undefined;
  const processing = status === "processing";
  const known = processing && progress !== undefined;
  const percent = known ? Math.min(100, Math.max(0, progress)) : undefined;

  const shutter = (
    <BaseButton
      className="zds-camera__shutter"
      aria-label={processing ? t.processing : t.capture}
      aria-busy={processing || undefined}
      /* While processing the shutter stays focusable, so focus is not thrown off it. */
      disabled={disabled || processing}
      focusableWhenDisabled={processing}
      onClick={onCapture}
    >
      {processing ? (
        <span
          className="zds-camera__progress"
          role="progressbar"
          aria-label={t.processing}
          aria-valuemin={known ? 0 : undefined}
          aria-valuemax={known ? 100 : undefined}
          aria-valuenow={percent}
          data-indeterminate={known ? undefined : ""}
          style={known ? ({ "--zds-camera-progress": percent } as React.CSSProperties) : undefined}
        />
      ) : null}
      <span className="zds-camera__shutter-disc" />
    </BaseButton>
  );

  return (
    <div
      ref={setRefs}
      {...rest}
      /* Locked to Dark (see the component note). */
      className={["zds-camera", "mode-dark", className].filter(Boolean).join(" ")}
      data-variant={simplified ? "simplified" : "default"}
      data-aspect={aspect}
      data-status={status}
      data-disabled={disabled ? "" : undefined}
    >
      {/* ---- feed: under the viewfinder, or under everything at aspect full */}
      <div className="zds-camera__feed" style={scaleFeed ? ({ "--zds-camera-zoom": Math.max(1, zoomValue) } as React.CSSProperties) : undefined}>
        {children}
      </div>

      {/* ---- header ------------------------------------------------------ */}
      <header className="zds-camera__header">
        {leadingAction !== "none" ? (
          <IconButton
            flavour="subtle"
            size="large"
            shape="full"
            icon={leadingAction === "back" ? "arrow-back" : "close"}
            label={leadingAction === "back" ? t.back : t.close}
            onClick={onLeadingAction}
          />
        ) : null}
        <div className="zds-camera__heading">{title ? <h2 className="zds-camera__title">{title}</h2> : null}</div>
        {actions?.map((action) => (
          <span className="zds-camera__action" key={action.label}>
            <IconButton
              flavour="subtle"
              size="large"
              shape="full"
              icon={action.icon}
              label={action.badge !== undefined ? `${action.label}, ${action.badge}` : action.label}
              disabled={action.disabled}
              onClick={action.onClick}
            />
            {action.badge !== undefined ? (
              <NotificationIndicator className="zds-camera__badge" size="medium" value={String(action.badge)} aria-hidden="true" />
            ) : null}
          </span>
        ))}
        {hasSheet ? (
          <IconButton
            flavour="subtle"
            size="large"
            shape="full"
            icon="apps"
            label={t.controls}
            aria-haspopup="dialog"
            aria-expanded={controlsOpen}
            onClick={() => setControlsOpen(true)}
          />
        ) : null}
      </header>

      {/* ---- viewfinder -------------------------------------------------- */}
      <div className="zds-camera__viewfinder" role="group" aria-label={t.viewfinder} data-guide={guide} data-tone={guideTone} onPointerDown={onFeedPointer}>
        {guide !== "none" ? <span className="zds-camera__guide" data-guide={guide} aria-hidden="true" /> : null}
        {focus ? (
          <span
            key={focus.key}
            className="zds-camera__focus"
            style={{ insetInlineStart: `${focus.x * 100}%`, insetBlockStart: `${focus.y * 100}%` }}
            aria-hidden="true"
          >
            <Icon name="target" />
          </span>
        ) : null}
        {hasOverlay ? (
          /* Controls over the feed: a press here is not a tap to focus. */
          <div className="zds-camera__overlay" onPointerDown={(event) => event.stopPropagation()}>
            {readout !== undefined || showVoice ? (
              <div className="zds-camera__readout-row">
                {readout !== undefined ? (
                  <div className="zds-camera__readout">
                    <output className="zds-camera__readout-value">{readout}</output>
                    {onReadoutClear ? (
                      <IconButton flavour="subtle" size="small" shape="full" icon="delete-outline" label={t.clearReadout} onClick={onReadoutClear} />
                    ) : null}
                  </div>
                ) : null}
                {showVoice ? (
                  <IconButton
                    className="zds-camera__disc"
                    flavour={listening ? "contrast" : "subtle"}
                    size="large"
                    shape="full"
                    icon="microphone"
                    label={listening ? t.listening : t.voice}
                    aria-pressed={listening}
                    disabled={disabled}
                    onClick={onVoice}
                  />
                ) : null}
              </div>
            ) : null}
            {overlay}
          </div>
        ) : null}
        {hint ? (
          <p className="zds-camera__hint" role="status">
            {hint}
          </p>
        ) : null}
      </div>

      {/* ---- deck: shutter, controls, help ------------------------------- */}
      <div className="zds-camera__deck">
        {simplified ? null : shutter}

        {/* Three fixed places: zoom, then modes (or the shutter when simplified), then torch. */}
        {hasControlRow ? (
          <div className="zds-camera__controls">
            <div className="zds-camera__side" data-side="start">
              {levels ? (
                /* The glyph is swapped for the text in data-zoom (see the component note). */
                <IconButton
                  className="zds-camera__disc zds-camera__zoom"
                  flavour="subtle"
                  size="large"
                  shape="full"
                  icon="zoom-in"
                  label={fmt(t.zoom, { value: zoomValue })}
                  data-zoom={fmt(t.zoomValue, { value: zoomValue })}
                  disabled={disabled}
                  onClick={() => setZoom(levels[(zoomIndex + 1) % levels.length])}
                />
              ) : null}
            </div>
            {simplified ? (
              shutter
            ) : hasModes ? (
              <SegmentedControl
                className="zds-camera__modes"
                aria-label={t.modes}
                shape="full"
                flavour="text-only"
                options={modes}
                value={mode}
                defaultValue={defaultMode}
                onValueChange={(value) => onModeChange?.(value)}
                disabled={disabled}
              />
            ) : (
              <span />
            )}
            <div className="zds-camera__side" data-side="end">
              {showTorch ? (
                <IconButton
                  className="zds-camera__disc"
                  flavour={torch ? "contrast" : "subtle"}
                  size="large"
                  shape="full"
                  icon="flash-on"
                  label={t.torch}
                  aria-pressed={torch}
                  disabled={disabled}
                  onClick={() => setTorch(!torch)}
                />
              ) : null}
            </div>
          </div>
        ) : null}

        {helperText ? <p className="zds-camera__helper">{helperText}</p> : null}
      </div>

      {/* ---- more controls: a Bottom Sheet of tiles, inside the camera ---- */}
      {hasSheet && root ? (
        <BottomSheet
          className="zds-camera__sheet"
          modal
          open={controlsOpen}
          onOpenChange={(open) => setControlsOpen(open)}
          portalContainer={root}
          contentType="grid"
          heading={t.controls}
          leadingLabel={t.closeControls}
          onLeadingClick={() => setControlsOpen(false)}
        >
          {controls.map((control) => (
            <GridMenuItem
              key={control.label}
              icon={control.icon}
              label={control.label}
              active={control.active}
              disabled={control.disabled}
              onClick={() => {
                control.onClick?.();
                setControlsOpen(false);
              }}
            />
          ))}
        </BottomSheet>
      ) : null}
    </div>
  );
});
