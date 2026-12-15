import{b as i}from"./lit-element-D_R2mqmO.js";import"./tooltip-DXybOHas.js";import"./icon-button-DyM33cAH.js";import"./button-yPeZfqHV.js";import"./property-Dm4jgkQH.js";import"./query-BApjzB0v.js";import"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";const m=["bottom","top","left","right"],h=["rounded","sharp"];let U=0;const s=e=>`tt-${e}-${++U}`,Q=e=>i`<div style="font:500 12px/1.4 system-ui;color:var(--foreground-secondary)">${e}</div>`,ae={title:"Components/Tooltip",component:"zds-tooltip",tags:["autodocs"],parameters:{docs:{description:{component:'A short floating message that names what an adjacent control does. `point` names the edge the pointer sits on — the edge facing the trigger — so `point="bottom"` puts the bubble above it. Point it at its trigger with `for`; it opens on hover (after `delay`) and keyboard focus, closes on leave, blur, a press or Escape, flips at viewport edges and wires itself up as the trigger\'s description. With no trigger it renders the static bubble. Spec: specs/tooltip.'}}},argTypes:{point:{control:"inline-radio",options:m},shape:{control:"inline-radio",options:h},label:{control:"text"},delay:{control:"number"},closeDelay:{control:"number"}},args:{point:"bottom",shape:"rounded",label:"Save draft",delay:600,closeDelay:0}},n={render:e=>{const t=s("play");return i`<div style="height:200px;display:grid;place-items:center">
      <zds-icon-button id=${t} icon="save" label="Save draft" shape="rounded"></zds-icon-button>
      <zds-tooltip for=${t} point=${e.point} shape=${e.shape} delay=${e.delay} close-delay=${e.closeDelay}>${e.label}</zds-tooltip>
    </div>`}},a={render:e=>i`<div style="display:flex;gap:200px;padding:64px 120px;flex-wrap:wrap">
    ${m.map(t=>{const o=s(t);return i`<zds-icon-button id=${o} icon="edit" label="Edit" shape="rounded"></zds-icon-button>
        <zds-tooltip for=${o} point=${t} shape=${e.shape} open>point=${t}</zds-tooltip>`})}
  </div>`},r={render:e=>i`<div style="display:flex;gap:120px;padding:64px 96px">
    ${h.map(t=>{const o=s(t);return i`<zds-icon-button id=${o} icon="delete" label="Delete" shape=${t} flavour="outline"></zds-icon-button>
        <zds-tooltip for=${o} point=${e.point} shape=${t} open>Delete item</zds-tooltip>`})}
  </div>`},p={render:e=>i`<div style="display:grid;grid-template-columns:repeat(4,max-content);gap:32px;padding:16px;align-items:center">
    ${h.flatMap(t=>m.map(o=>i`<div style="display:grid;gap:12px;justify-items:start">
          ${Q(`${t} · ${o}`)}
          <zds-tooltip shape=${t} point=${o}>${e.label}</zds-tooltip>
        </div>`))}
  </div>`},d={args:{label:"Copies the share link for this report to your clipboard so you can paste it into a message"},render:e=>{const t=s("long");return i`<div style="height:220px;display:grid;place-items:center">
      <zds-button id=${t} shape="rounded" leading-icon="share">Share</zds-button>
      <zds-tooltip for=${t} point=${e.point} shape=${e.shape} open>${e.label}</zds-tooltip>
    </div>`}},l={parameters:{docs:{story:{inline:!1,height:"160px"}}},render:e=>{const t=s("menu"),o=s("settings");return i`<div style="height:120px">
      <zds-icon-button id=${t} icon="hamburger-menu" label="Menu" shape="rounded" style="position:fixed;top:4px;left:4px"></zds-icon-button>
      <zds-tooltip for=${t} point="bottom" shape=${e.shape} open>Open the navigation menu</zds-tooltip>
      <zds-icon-button id=${o} icon="settings" label="Settings" shape="rounded" style="position:fixed;top:4px;right:4px"></zds-icon-button>
      <zds-tooltip for=${o} point="right" shape=${e.shape} open>Settings</zds-tooltip>
    </div>`}},c={render:e=>i`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(t=>{const o=s("theme");return i`<div class=${t} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:16px;justify-items:start;min-height:160px">
        ${Q(t||"base / light")}
        <zds-tooltip shape=${e.shape} point="left">${e.label}</zds-tooltip>
        <div style="padding-top:36px">
          <zds-icon-button id=${o} icon="save" label="Save draft" shape="rounded"></zds-icon-button>
          <zds-tooltip for=${o} point=${e.point} shape=${e.shape} open>${e.label}</zds-tooltip>
        </div>
      </div>`})}
  </div>`};var u,g,b,$,y;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:'{\n  render: a => {\n    const id = uid("play");\n    return html`<div style="height:200px;display:grid;place-items:center">\n      <zds-icon-button id=${id} icon="save" label="Save draft" shape="rounded"></zds-icon-button>\n      <zds-tooltip for=${id} point=${a.point} shape=${a.shape} delay=${a.delay} close-delay=${a.closeDelay}>${a.label}</zds-tooltip>\n    </div>`;\n  }\n}',...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source},description:{story:"Hover or tab to the button.",...(y=($=n.parameters)==null?void 0:$.docs)==null?void 0:y.description}}};var f,x,v,z,S;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:'{\n  render: a => html`<div style="display:flex;gap:200px;padding:64px 120px;flex-wrap:wrap">\n    ${POINTS.map(p => {\n    const id = uid(p);\n    return html`<zds-icon-button id=${id} icon="edit" label="Edit" shape="rounded"></zds-icon-button>\n        <zds-tooltip for=${id} point=${p} shape=${a.shape} open>point=${p}</zds-tooltip>`;\n  })}\n  </div>`\n}',...(v=(x=a.parameters)==null?void 0:x.docs)==null?void 0:v.source},description:{story:"Point names the pointer's edge: bottom → bubble above, top → below, left → to the right, right → to the left. Shown open.",...(S=(z=a.parameters)==null?void 0:z.docs)==null?void 0:S.description}}};var w,P,k,T,D;r.parameters={...r.parameters,docs:{...(w=r.parameters)==null?void 0:w.docs,source:{originalSource:'{\n  render: a => html`<div style="display:flex;gap:120px;padding:64px 96px">\n    ${SHAPES.map(s => {\n    const id = uid(s);\n    return html`<zds-icon-button id=${id} icon="delete" label="Delete" shape=${s} flavour="outline"></zds-icon-button>\n        <zds-tooltip for=${id} point=${a.point} shape=${s} open>Delete item</zds-tooltip>`;\n  })}\n  </div>`\n}',...(k=(P=r.parameters)==null?void 0:P.docs)==null?void 0:k.source},description:{story:"Rounded and sharp change the corners and the pointer tip together.",...(D=(T=r.parameters)==null?void 0:T.docs)==null?void 0:D.description}}};var C,E,O,j,H;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:'{\n  render: a => html`<div style="display:grid;grid-template-columns:repeat(4,max-content);gap:32px;padding:16px;align-items:center">\n    ${SHAPES.flatMap(s => POINTS.map(p => html`<div style="display:grid;gap:12px;justify-items:start">\n          ${note(`${s} · ${p}`)}\n          <zds-tooltip shape=${s} point=${p}>${a.label}</zds-tooltip>\n        </div>`))}\n  </div>`\n}',...(O=(E=p.parameters)==null?void 0:E.docs)==null?void 0:O.source},description:{story:"The spec's eight variants as static bubbles (no trigger) — the component exactly as Figma draws it.",...(H=(j=p.parameters)==null?void 0:j.docs)==null?void 0:H.description}}};var A,L,M,N,I;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    label: "Copies the share link for this report to your clipboard so you can paste it into a message"
  },
  render: a => {
    const id = uid("long");
    return html\`<div style="height:220px;display:grid;place-items:center">
      <zds-button id=\${id} shape="rounded" leading-icon="share">Share</zds-button>
      <zds-tooltip for=\${id} point=\${a.point} shape=\${a.shape} open>\${a.label}</zds-tooltip>
    </div>\`;
  }
}`,...(M=(L=d.parameters)==null?void 0:L.docs)==null?void 0:M.source},description:{story:"No max width in Figma. Here a label wraps at ~32ch of its own font, between words.",...(I=(N=d.parameters)==null?void 0:N.docs)==null?void 0:I.description}}};var F,V,_,R,W;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        inline: false,
        height: "160px"
      }
    }
  },
  render: a => {
    const m = uid("menu");
    const s = uid("settings");
    return html\`<div style="height:120px">
      <zds-icon-button id=\${m} icon="hamburger-menu" label="Menu" shape="rounded" style="position:fixed;top:4px;left:4px"></zds-icon-button>
      <zds-tooltip for=\${m} point="bottom" shape=\${a.shape} open>Open the navigation menu</zds-tooltip>
      <zds-icon-button id=\${s} icon="settings" label="Settings" shape="rounded" style="position:fixed;top:4px;right:4px"></zds-icon-button>
      <zds-tooltip for=\${s} point="right" shape=\${a.shape} open>Settings</zds-tooltip>
    </div>\`;
  }
}`,...(_=(V=l.parameters)==null?void 0:V.docs)==null?void 0:_.source},description:{story:'Pinned to the viewport\'s top corners: `point="bottom"` has no room above, so the bubble flips below and the pointer follows; `point="right"` has no room on the right, so it flips left. The long label also shifts to stay on screen while its pointer keeps aiming at the trigger.',...(W=(R=l.parameters)==null?void 0:R.docs)==null?void 0:W.description}}};var q,B,G,J,K;c.parameters={...c.parameters,docs:{...(q=c.parameters)==null?void 0:q.docs,source:{originalSource:'{\n  render: a => html`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">\n    ${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => {\n    const id = uid("theme");\n    return html`<div class=${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:16px;justify-items:start;min-height:160px">\n        ${note(cls || "base / light")}\n        <zds-tooltip shape=${a.shape} point="left">${a.label}</zds-tooltip>\n        <div style="padding-top:36px">\n          <zds-icon-button id=${id} icon="save" label="Save draft" shape="rounded"></zds-icon-button>\n          <zds-tooltip for=${id} point=${a.point} shape=${a.shape} open>${a.label}</zds-tooltip>\n        </div>\n      </div>`;\n  })}\n  </div>`\n}',...(G=(B=c.parameters)==null?void 0:B.docs)==null?void 0:G.source},description:{story:"The same pair in each theme scope: base, dark, companion, companion dark.",...(K=(J=c.parameters)==null?void 0:J.docs)==null?void 0:K.description}}};const re=["Playground","Points","Shapes","StaticVariants","LongLabel","Collision","ThemingCascade"];export{l as Collision,d as LongLabel,n as Playground,a as Points,r as Shapes,p as StaticVariants,c as ThemingCascade,re as __namedExportsOrder,ae as default};
