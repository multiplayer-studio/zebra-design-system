import{b as r}from"./lit-element-D_R2mqmO.js";import"./scrim-BNg1VOTC.js";import"./button-yPeZfqHV.js";import"./property-Dm4jgkQH.js";import"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";const i=["scrim","modal"],n=e=>r`
  <div
    style="position:relative;width:640px;height:400px;overflow:hidden;box-sizing:border-box;
      background:var(--surface-page);color:var(--foreground-primary);
      border:var(--stroke-thin) solid var(--border-default);padding:var(--space-lg);
      display:grid;align-content:start;gap:var(--space-md);font:var(--text-body-medium)"
  >
    <strong style="font:var(--text-title-medium)">Printers</strong>
    <span>ZD621 · Ready</span>
    <span>ZT411 · Paper out</span>
    <span>ZQ630 · Offline</span>
    ${e}
  </div>
`,H={title:"Components/Scrim",component:"zds-scrim",tags:["autodocs"],argTypes:{tone:{control:"inline-radio",options:i}},args:{tone:"scrim"},render:e=>n(r`<zds-scrim tone=${e.tone}></zds-scrim>`)},d={},o={render:()=>r`
    <div style="display:grid;gap:24px">
      ${i.map(e=>n(r`<zds-scrim tone=${e}></zds-scrim>`))}
    </div>
  `},s={render:()=>{const e=(a,S)=>{a.currentTarget.closest("[data-overlay-demo]").querySelectorAll("[data-overlay]").forEach(O=>O.hidden=!S)};return r`<div data-overlay-demo>
      ${n(r`
        <zds-button style="position:absolute;inset-inline-end:var(--space-lg);inset-block-start:var(--space-lg)"
          @click=${a=>e(a,!0)}>Open</zds-button>
        <zds-scrim data-overlay @click=${a=>e(a,!1)}></zds-scrim>
        <div data-overlay role="dialog" aria-label="Printer details"
          style="position:absolute;inset:auto var(--space-lg) var(--space-lg) auto;width:280px;padding:var(--space-lg);
            background:var(--surface-overlay);border-radius:var(--radius-element-md);color:var(--foreground-primary);
            box-shadow:var(--shadow-large-x) var(--shadow-large-y) var(--shadow-large-blur) var(--shadow-soft)">
          Click the scrim to close.
        </div>
      `)}
    </div>`}},t={render:()=>r`
    <div class="mode-dark" style="display:grid;gap:24px">
      ${i.map(e=>n(r`<zds-scrim tone=${e}></zds-scrim>`))}
    </div>
  `};var l,c,p;d.parameters={...d.parameters,docs:{...(l=d.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(p=(c=d.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var m,v,g,u,y;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:'{\n  render: () => html`\n    <div style="display:grid;gap:24px">\n      ${TONES.map(t => page(html`<zds-scrim tone=${t}></zds-scrim>`))}\n    </div>\n  `\n}',...(g=(v=o.parameters)==null?void 0:v.docs)==null?void 0:g.source},description:{story:"scrim dims the page; modal hides it.",...(y=(u=o.parameters)==null?void 0:u.docs)==null?void 0:y.description}}};var h,b,f,z,x;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => {
    const toggle = (e: Event, open: boolean) => {
      const root = (e.currentTarget as HTMLElement).closest("[data-overlay-demo]")!;
      root.querySelectorAll<HTMLElement>("[data-overlay]").forEach(el => el.hidden = !open);
    };
    return html\`<div data-overlay-demo>
      \${page(html\`
        <zds-button style="position:absolute;inset-inline-end:var(--space-lg);inset-block-start:var(--space-lg)"
          @click=\${(e: Event) => toggle(e, true)}>Open</zds-button>
        <zds-scrim data-overlay @click=\${(e: Event) => toggle(e, false)}></zds-scrim>
        <div data-overlay role="dialog" aria-label="Printer details"
          style="position:absolute;inset:auto var(--space-lg) var(--space-lg) auto;width:280px;padding:var(--space-lg);
            background:var(--surface-overlay);border-radius:var(--radius-element-md);color:var(--foreground-primary);
            box-shadow:var(--shadow-large-x) var(--shadow-large-y) var(--shadow-large-blur) var(--shadow-soft)">
          Click the scrim to close.
        </div>
      \`)}
    </div>\`;
  }
}`,...(f=(b=s.parameters)==null?void 0:b.docs)==null?void 0:f.source},description:{story:"Under a custom overlay: a click on the scrim closes it.",...(x=(z=s.parameters)==null?void 0:z.docs)==null?void 0:x.description}}};var k,$,w,T,E;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:'{\n  render: () => html`\n    <div class="mode-dark" style="display:grid;gap:24px">\n      ${TONES.map(t => page(html`<zds-scrim tone=${t}></zds-scrim>`))}\n    </div>\n  `\n}',...(w=($=t.parameters)==null?void 0:$.docs)==null?void 0:w.source},description:{story:"The tokens follow the nearest mode or extension class.",...(E=(T=t.parameters)==null?void 0:T.docs)==null?void 0:E.description}}};const L=["Playground","Tones","UnderCustomOverlay","Dark"];export{t as Dark,d as Playground,o as Tones,s as UnderCustomOverlay,L as __namedExportsOrder,H as default};
