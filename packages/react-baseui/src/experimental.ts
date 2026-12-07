/* EXPERIMENTAL entry point — import from "@zebra-design-system/react-baseui/experimental".
 *
 * Everything here has no Figma spec yet (@spec none) and sits outside the
 * package's SemVer promises: APIs can change or disappear in a minor release.
 * A component graduates to the main entry when its spec lands and its export
 * moves to src/index.ts in the same change. Nothing in src/index.ts may
 * re-export from here. */


export { Camera, cameraStrings } from "./components/camera/Camera.js";
export type {
  CameraProps, CameraVariant, CameraAspect, CameraGuide, CameraGuideTone, CameraStatus, CameraLeadingAction, CameraAction, CameraControl, CameraMode,
  CameraPoint, CameraStrings,
} from "./components/camera/Camera.js";
