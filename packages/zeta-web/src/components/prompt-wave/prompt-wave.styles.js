import { css } from "lit";

/**
 * Sizes are semantic tokens; the colour is currentColor. Not tokenised,
 * because no motion token exists: the bar heights (30%, 45%, 70%), the 1.1s
 * cycle, the 0.09s stagger and the scale range.
 *
 * Spec: specs/companion-prompt/companion-prompt.spec.json (Prompt Wave)
 */
export default css`
  :host {
    display: inline-flex;
    align-items: center;
    gap: var(--space-3xs);
    block-size: var(--control-xs);
  }
  :host([hidden]) { display: none; }

  span {
    inline-size: var(--space-3xs);
    block-size: 45%;
    border-radius: var(--radius-pill);
    background: currentColor;
  }
  span:nth-child(3n + 1) { block-size: 30%; }
  span:nth-child(4n + 2) { block-size: 70%; }

  @media (prefers-reduced-motion: no-preference) {
    :host(:not([still])) span {
      animation: zeta-prompt-wave 1.1s ease-in-out infinite;
      animation-delay: calc(var(--i) * -0.09s);
    }
  }
  /* Sound levels given: each bar follows its level instead of the loop. */
  :host([live]:not([still])) span {
    block-size: calc(20% + var(--level, 0) * 80%);
    animation: none;
    transition: block-size 0.1s ease-out;
  }
  @keyframes zeta-prompt-wave {
    0%, 100% { transform: scaleY(0.45); }
    50% { transform: scaleY(1.35); }
  }
`;
