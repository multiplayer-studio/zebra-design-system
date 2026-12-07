import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Camera, type CameraControl, type CameraProps, type CameraStatus } from "../src/experimental.js";
import shelf from "./assets/availability/shelf.jpg";

/* A phone-sized stage, the size of the Figma frames: the camera fills whatever holds it. */
const Phone = ({ children }: { children: React.ReactNode }) => <div style={{ inlineSize: 402, blockSize: 874 }}>{children}</div>;
const Feed = () => <img src={shelf} alt="" />;
const MODES = [{ value: "still", label: "Still" }, { value: "live", label: "Live" }];
const CONTROLS: CameraControl[] = [
  { icon: "image-library", label: "Upload Photo" },
  { icon: "flash-on", label: "Torch" },
  { icon: "open-in-full", label: "Aspect" },
  { icon: "video-camera", label: "Record" },
  { icon: "document", label: "Upload Form" },
  { icon: "settings", label: "Settings" },
];

const meta: Meta<typeof Camera> = {
  title: "Experimental/Camera",
  component: Camera,
  tags: ["autodocs"],
  decorators: [(Story, ctx) => (ctx.parameters.bare ? <Story /> : <Phone><Story /></Phone>)],
  argTypes: {
    leadingAction: { control: "inline-radio", options: ["back", "close", "none"] },
    status: { control: "inline-radio", options: ["inactive", "ready", "active", "success", "error", "processing"] },
    progress: { control: { type: "range", min: 0, max: 100 } },
    guide: { control: "inline-radio", options: ["none", "frame", "corners", "edge-start", "edge-end"] },
    variant: { control: "inline-radio", options: ["auto", "default", "simplified"] },
    aspect: { control: "inline-radio", options: ["framed", "full"] },
    guideTone: { control: "inline-radio", options: ["warning", "success", "error"] },
    title: { control: "text" },
    hint: { control: "text" },
    readout: { control: "text" },
    helperText: { control: "text" },
    onLeadingAction: { action: "leadingAction" },
    onCapture: { action: "capture" },
    onVoice: { action: "voice" },
    onReadoutClear: { action: "readoutClear" },
    onFocusPoint: { action: "focusPoint" },
    onZoomChange: { action: "zoomChange" },
    onTorchChange: { action: "torchChange" },
    onModeChange: { action: "modeChange" },
    onControlsOpenChange: { action: "controlsOpenChange" },
  },
  args: {
    leadingAction: "back",
    status: "inactive",
    guide: "frame",
    variant: "auto",
    aspect: "framed",
    guideTone: "warning",
    hint: "Fit the shelf within the frame",
    actions: [{ icon: "help", label: "Help" }],
    controls: CONTROLS,
    modes: MODES,
    defaultMode: "still",
    showZoom: true,
    showTorch: true,
    showVoice: false,
    scaleFeed: true,
    disabled: false,
    children: <Feed />,
  },
};
export default meta;
type Story = StoryObj<typeof Camera>;

/** Figma "Inactive" and "Framing: Warning": the frame and its hint, nothing to capture yet. */
export const Playground: Story = {};

/** Figma "Success / ready": the subject can be captured. */
export const Ready: Story = { args: { status: "ready", guide: "none", hint: undefined } };

/** Figma "Active": capturing. */
export const Active: Story = { args: { status: "active", guide: "none", hint: undefined } };

/** Figma "Inactive error": this cannot be captured. */
export const Error: Story = { args: { status: "error", guide: "none", hint: undefined } };

/** Figma "Loading / Processing": the arc turns until the work is done; pass `progress` when it is known. */
export const Processing: Story = { args: { status: "processing", progress: 70, guide: "none", hint: undefined } };

/** Figma "Framing: Success": the guide, the hint and the shutter all report the subject is in the frame. */
export const FramingSuccess: Story = { args: { status: "success", guideTone: "success" } };

/** Figma "Full Screen Aspect": the feed fills the camera, and the header and deck lie over it. */
export const FullScreenAspect: Story = { args: { aspect: "full", status: "active", guide: "none", hint: undefined } };

/** Figma "Simplified": one row, zoom and torch either side of the shutter. With no capture modes the camera takes this form by itself. */
export const Simplified: Story = {
  args: { modes: undefined, status: "active", guide: "none", hint: undefined, helperText: "Helper text goes here, only use when needed" },
};

/** Figma "Helper text": one line under the controls, only when needed. */
export const HelperText: Story = {
  args: { status: "active", guide: "none", hint: undefined, helperText: "Helper text goes here, only use when needed" },
};

/** Figma "More Controls": the apps button opens the rest as tiles in a Bottom Sheet. */
export const MoreControls: Story = { args: { defaultControlsOpen: true } };

/** The `status` axis side by side. */
export const Status: Story = {
  parameters: { bare: true },
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
      {(["inactive", "ready", "active", "success", "error", "processing"] as CameraStatus[]).map((status) => (
        <div key={status} style={{ inlineSize: 300, blockSize: 560 }}>
          <Camera {...args} status={status} title={status} guide="none" hint={undefined} controls={undefined} actions={undefined} />
        </div>
      ))}
    </div>
  ),
};

/** The `guide` axis, in the warning and success tones. */
export const Guide: Story = {
  parameters: { bare: true },
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
      {(["frame", "corners", "edge-start", "edge-end"] as const).map((guide, i) => (
        <div key={guide} style={{ inlineSize: 300, blockSize: 560 }}>
          <Camera {...args} guide={guide} guideTone={i % 2 ? "success" : "warning"} title={guide} hint="Hint for this guide" controls={undefined} actions={undefined} />
        </div>
      ))}
    </div>
  ),
};

/** Switches off: no zoom, no modes, no extra controls. The deck is one row, and the torch stays where it was. */
export const Minimal: Story = { args: { showZoom: false, modes: undefined, controls: undefined, actions: undefined, title: "Photo" } };

/** A wide lens is the lowest zoom level; each press moves to the next. */
export const ZoomLevels: Story = { args: { zoomLevels: [0.5, 1, 2], defaultZoom: 0.5 } };

/** A scanned value at the top of the viewfinder, with clear and voice. */
export const ScanWithReadout: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string | undefined>("652100702");
    const [listening, setListening] = React.useState(false);
    return (
      <Camera
        {...args}
        status={value ? "ready" : "inactive"}
        guideTone={value ? "success" : "warning"}
        readout={value ?? ""}
        onReadoutClear={value ? () => setValue(undefined) : undefined}
        listening={listening}
        onVoice={() => setListening((on) => !on)}
        onCapture={() => setValue(String(Math.floor(1e8 + Math.random() * 9e8)))}
      />
    );
  },
  args: {
    hint: "Fit the labels within the frame",
    showVoice: true,
    modes: undefined,
    actions: [{ icon: "filter", label: "Filters", badge: 2 }, { icon: "history", label: "History" }],
    controls: undefined,
  },
};

/** Nothing can be captured or changed while the camera starts. The header stays in use. */
export const Disabled: Story = { args: { disabled: true } };

/**
 * The device camera as the feed, where the browser allows it. Zoom and torch
 * go to the camera itself when it supports them, so `scaleFeed` is off then.
 */
export const LiveFeed: Story = {
  render: (args) => {
    const video = React.useRef<HTMLVideoElement>(null);
    const [track, setTrack] = React.useState<MediaStreamTrack | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const [shots, setShots] = React.useState(0);
    React.useEffect(() => {
      let stream: MediaStream | undefined;
      let gone = false;
      navigator.mediaDevices
        ?.getUserMedia({ video: { facingMode: "environment" } })
        .then((s) => {
          if (gone) return s.getTracks().forEach((x) => x.stop());
          stream = s;
          setTrack(s.getVideoTracks()[0]);
          if (video.current) video.current.srcObject = s;
        })
        .catch((e: Error) => setError(e.message));
      return () => { gone = true; stream?.getTracks().forEach((x) => x.stop()); };
    }, []);
    const caps = (track?.getCapabilities?.() ?? {}) as { zoom?: unknown; torch?: unknown };
    const apply = (set: Record<string, unknown>) => track?.applyConstraints({ advanced: [set] } as MediaTrackConstraints).catch(() => {});
    const props: CameraProps = {
      ...args,
      status: error ? "error" : track ? "ready" : "processing",
      disabled: Boolean(error),
      scaleFeed: !caps.zoom,
      onZoomChange: (zoom) => { if (caps.zoom) apply({ zoom }); },
      onTorchChange: (torch) => { if (caps.torch) apply({ torch }); },
      onCapture: () => setShots((n) => n + 1),
      helperText: error ?? (shots ? `${shots} taken` : "Allow the camera to see the feed."),
    };
    return <Camera {...props}><video ref={video} autoPlay muted playsInline /></Camera>;
  },
  args: { title: "Device camera", guide: "corners", hint: "Tap the feed to focus", actions: undefined, controls: undefined, modes: undefined, onFocusPoint: undefined },
};
