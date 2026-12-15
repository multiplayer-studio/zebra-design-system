import * as React from "react";
import "./prompt-wave.css";

const BARS = Array.from({ length: 15 }, (_, i) => i);

export interface PromptWaveProps {
  /** Holds the wave still (transcribing). */
  still?: boolean;
  /**
   * Sound levels from 0 to 1, one per bar, so the wave mimics the sound
   * pattern being dictated. Fewer than 15 repeat across the bars. Without it
   * the wave plays a set loop.
   */
  levels?: readonly number[];
}

/**
 * The listening wave of Companion Prompt and Ambient Prompt: 15 bars that
 * follow the sound being dictated. Decorative, so it is hidden from
 * assistive tech. Reduced motion drops the loop in CSS. It takes
 * `currentColor`.
 *
 * @spec specs/companion-prompt/companion-prompt.spec.json
 */
export function PromptWave({ still, levels }: PromptWaveProps) {
  const live = !still && levels && levels.length > 0;
  return (
    <span className="zds-prompt-wave" data-still={still ? "" : undefined} data-live={live ? "" : undefined} aria-hidden="true">
      {/* --i staggers the loop and --level carries the sound; neither is a themed value. */}
      {BARS.map((i) => {
        const level = live ? Math.min(1, Math.max(0, levels[i % levels.length] ?? 0)) : undefined;
        return <span key={i} style={{ "--i": i, "--level": level } as React.CSSProperties} />;
      })}
    </span>
  );
}
