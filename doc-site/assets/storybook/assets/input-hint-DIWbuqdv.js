import{a as t,A as i,b as n}from"./lit-element-D_R2mqmO.js";import"./icon-D1eK0fjK.js";const d=t`
  /* ---- hint (Input Hint) ------------------------------------------------ */
  .hint {
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
    font-family: var(--body-xsmall-font-family), system-ui, sans-serif;
    font-size: var(--body-xsmall-font-size);
    font-weight: var(--body-xsmall-font-weight);
    line-height: var(--body-xsmall-line-height);
    letter-spacing: var(--body-xsmall-letter-spacing);
  }
  .hint-icon {
    flex: none;
  }
  /* default: message foreground/secondary, icon foreground/primary. */
  .hint.default .message {
    color: var(--foreground-secondary);
  }
  .hint.default .hint-icon {
    color: var(--foreground-primary);
  }
  .hint.error {
    color: var(--foreground-error);
  }
  .hint.disabled {
    color: var(--foreground-disabled);
  }

`;function f(r,e,o=!0,a){return n`<div part="hint" id=${a??i} class="hint ${r}">
    ${o?n`<zds-icon class="hint-icon" name=${r==="error"?"error":"info"} size="small" .iconStyle=${"rounded"} aria-hidden="true"></zds-icon>`:i}
    <span class="message" aria-live=${r==="error"?"polite":"off"}>${e}</span>
  </div>`}export{d as i,f as r};
