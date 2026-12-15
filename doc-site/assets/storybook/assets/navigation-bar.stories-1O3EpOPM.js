import{b as a,A as l}from"./lit-element-D_R2mqmO.js";import"./navigation-bar-spacer-DOhM5bJ2.js";import"./navigation-item-D2fE-UP8.js";import"./button-yPeZfqHV.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./divider-1SkGxRxf.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./notification-indicator-CqpNgrCm.js";import"./button.styles-B-KEXxd9.js";const g=i=>a`<div style="display:grid;gap:16px;max-width:640px">${i}</div>`,e=i=>a`<div style="font:500 12px/1.4 system-ui;opacity:.7">${i}</div>`,n=i=>a`<div style="background:var(--surface-page);border:1px dashed var(--border-subtle)">${i}</div>`,r=a`
  <zds-navigation-item label="Home" icon="home" href="#home" active></zds-navigation-item>
  <zds-navigation-item label="Tasks" icon="list" href="#tasks"></zds-navigation-item>
  <zds-navigation-item label="Inbox" icon="inbox" href="#inbox" badge="3" badge-label="3 unread"></zds-navigation-item>
  <zds-navigation-item label="Map" icon="map" href="#map"></zds-navigation-item>`,t=a`
  <zds-navigation-item label="Profile" icon="user-circle" href="#profile"></zds-navigation-item>
  <zds-navigation-item label="Settings" icon="settings" href="#settings"></zds-navigation-item>`,m=a`<zds-button slot="action" size="small" leading-icon="barcode">Scan</zds-button>`,ra={title:"Components/Navigation Bar",component:"zds-navigation-bar",tags:["autodocs"],parameters:{docs:{description:{component:'A horizontal bar of top-level destinations: a `<nav>` landmark holding `zds-navigation-item` children, optionally split into groups by `zds-navigation-bar-spacer`, with one call to action in `slot="action"`. No fill, a top border only. Figma `shrinkItems` is `distribution` (`start` | `space-between`). Spec: specs/navigation-bar.'}}},argTypes:{distribution:{control:"inline-radio",options:["start","space-between"]}},args:{label:"Main",distribution:"start",spacer:!1,showDivider:!1,showAction:!1,actionDivider:!1},render:i=>a`<div style="max-width:640px">${n(a`
    <zds-navigation-bar label=${i.label} distribution=${i.distribution} ?action-divider=${i.actionDivider}>
      ${r}
      ${i.spacer?a`<zds-navigation-bar-spacer ?show-divider=${i.showDivider}></zds-navigation-bar-spacer>${t}`:l}
      ${i.showAction?m:l}
    </zds-navigation-bar>`)}</div>`},b={},s={render:()=>g(a`
    ${e("start (shrinkItems=true)")}
    ${n(a`<zds-navigation-bar>${r}</zds-navigation-bar>`)}
    ${e("space-between (shrinkItems=false)")}
    ${n(a`<zds-navigation-bar distribution="space-between">${r}</zds-navigation-bar>`)}
  `)},o={render:()=>g(a`
    ${e("no spacer")}
    ${n(a`<zds-navigation-bar>${r}${t}</zds-navigation-bar>`)}
    ${e("spacer")}
    ${n(a`<zds-navigation-bar>${r}<zds-navigation-bar-spacer></zds-navigation-bar-spacer>${t}</zds-navigation-bar>`)}
  `)},d={render:()=>g(a`
    ${e("false")}
    ${n(a`<zds-navigation-bar>${r}<zds-navigation-bar-spacer></zds-navigation-bar-spacer>${t}</zds-navigation-bar>`)}
    ${e("true")}
    ${n(a`<zds-navigation-bar>${r}<zds-navigation-bar-spacer show-divider></zds-navigation-bar-spacer>${t}</zds-navigation-bar>`)}
  `)},c={render:()=>g(a`
    ${e("no action")}
    ${n(a`<zds-navigation-bar>${r}</zds-navigation-bar>`)}
    ${e("action")}
    ${n(a`<zds-navigation-bar>${r}${m}</zds-navigation-bar>`)}
    ${e("spacer + dividers + action (action-divider)")}
    ${n(a`<zds-navigation-bar action-divider>
      <zds-navigation-item label="Home" icon="home" href="#home" active></zds-navigation-item>
      <zds-navigation-item label="Inbox" icon="inbox" href="#inbox" badge></zds-navigation-item>
      <zds-navigation-bar-spacer show-divider></zds-navigation-bar-spacer>
      ${t}${m}
    </zds-navigation-bar>`)}
  `)},p={render:()=>g(a`
    ${e("space-between + spacer with divider")}
    ${n(a`<zds-navigation-bar distribution="space-between">${r}<zds-navigation-bar-spacer show-divider></zds-navigation-bar-spacer>${t}</zds-navigation-bar>`)}
    ${e("space-between + action")}
    ${n(a`<zds-navigation-bar distribution="space-between">${r}${m}</zds-navigation-bar>`)}
  `)},v={render:()=>a`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(560px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(i=>a`
      <div class=${i||l} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">
        ${e(i||"base / light")}
        <zds-navigation-bar>
          <zds-navigation-item label="Home" icon="home" href="#home" active></zds-navigation-item>
          <zds-navigation-item label="Inbox" icon="inbox" href="#inbox" badge="3"></zds-navigation-item>
          <zds-navigation-item label="Reports" icon="dashboard" href="#reports" disabled></zds-navigation-item>
          <zds-navigation-bar-spacer show-divider></zds-navigation-bar-spacer>
          <zds-navigation-item label="Profile" icon="user-circle" href="#profile"></zds-navigation-item>
          ${m}
        </zds-navigation-bar>
      </div>`)}
  </div>`};var z,$,h;b.parameters={...b.parameters,docs:{...(z=b.parameters)==null?void 0:z.docs,source:{originalSource:"{}",...(h=($=b.parameters)==null?void 0:$.docs)==null?void 0:h.source}}};var u,w,f,y,x;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${cap("start (shrinkItems=true)")}\n    ${screen(html`<zds-navigation-bar>${primary}</zds-navigation-bar>`)}\n    ${cap("space-between (shrinkItems=false)")}\n    ${screen(html`<zds-navigation-bar distribution="space-between">${primary}</zds-navigation-bar>`)}\n  `)\n}',...(f=(w=s.parameters)==null?void 0:w.docs)==null?void 0:f.source},description:{story:"Spec \\`shrinkItems\\`, renamed \\`distribution\\`. \\`start\\`: items hug and pack. \\`space-between\\`: free space goes between items, so the end items touch the edges.",...(x=(y=s.parameters)==null?void 0:y.docs)==null?void 0:x.description}}};var k,S,I,D,A;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${cap("no spacer")}\n    ${screen(html`<zds-navigation-bar>${primary}${secondary}</zds-navigation-bar>`)}\n    ${cap("spacer")}\n    ${screen(html`<zds-navigation-bar>${primary}<zds-navigation-bar-spacer></zds-navigation-bar-spacer>${secondary}</zds-navigation-bar>`)}\n  `)\n}',...(I=(S=o.parameters)==null?void 0:S.docs)==null?void 0:I.source},description:{story:"Spec \\`spacer\\` + Right Slot: a spacer between two groups pushes the second to the end.",...(A=(D=o.parameters)==null?void 0:D.docs)==null?void 0:A.description}}};var C,H,P,F,T;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${cap("false")}\n    ${screen(html`<zds-navigation-bar>${primary}<zds-navigation-bar-spacer></zds-navigation-bar-spacer>${secondary}</zds-navigation-bar>`)}\n    ${cap("true")}\n    ${screen(html`<zds-navigation-bar>${primary}<zds-navigation-bar-spacer show-divider></zds-navigation-bar-spacer>${secondary}</zds-navigation-bar>`)}\n  `)\n}',...(P=(H=d.parameters)==null?void 0:H.docs)==null?void 0:P.source},description:{story:"Spec \\`showDivider\\` (group divider) — and the Spacer's own \\`showDivider\\`, unwired in Figma, wired here.",...(T=(F=d.parameters)==null?void 0:F.docs)==null?void 0:T.description}}};var O,R,M,N,_;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${cap("no action")}\n    ${screen(html`<zds-navigation-bar>${primary}</zds-navigation-bar>`)}\n    ${cap("action")}\n    ${screen(html`<zds-navigation-bar>${primary}${action}</zds-navigation-bar>`)}\n    ${cap("spacer + dividers + action (action-divider)")}\n    ${screen(html`<zds-navigation-bar action-divider>\n      <zds-navigation-item label="Home" icon="home" href="#home" active></zds-navigation-item>\n      <zds-navigation-item label="Inbox" icon="inbox" href="#inbox" badge></zds-navigation-item>\n      <zds-navigation-bar-spacer show-divider></zds-navigation-bar-spacer>\n      ${secondary}${action}\n    </zds-navigation-bar>`)}\n  `)\n}',...(M=(R=c.parameters)==null?void 0:R.docs)==null?void 0:M.source},description:{story:"Spec \\`showActionSlot\\`: one action at the end, not a destination. \\`action-divider\\` is Figma's undocumented second divider.",...(_=(N=c.parameters)==null?void 0:N.docs)==null?void 0:_.description}}};var j,B,E,q,G;p.parameters={...p.parameters,docs:{...(j=p.parameters)==null?void 0:j.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${cap("space-between + spacer with divider")}\n    ${screen(html`<zds-navigation-bar distribution="space-between">${primary}<zds-navigation-bar-spacer show-divider></zds-navigation-bar-spacer>${secondary}</zds-navigation-bar>`)}\n    ${cap("space-between + action")}\n    ${screen(html`<zds-navigation-bar distribution="space-between">${primary}${action}</zds-navigation-bar>`)}\n  `)\n}',...(E=(B=p.parameters)==null?void 0:B.docs)==null?void 0:E.source},description:{story:"Combinations Figma does not draw (spacer and divider under space-between, action with space-between) — they just work.",...(G=(q=p.parameters)==null?void 0:q.docs)==null?void 0:G.description}}};var J,K,L;v.parameters={...v.parameters,docs:{...(J=v.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(560px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`
      <div class=\${cls || nothing} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">
        \${cap(cls || "base / light")}
        <zds-navigation-bar>
          <zds-navigation-item label="Home" icon="home" href="#home" active></zds-navigation-item>
          <zds-navigation-item label="Inbox" icon="inbox" href="#inbox" badge="3"></zds-navigation-item>
          <zds-navigation-item label="Reports" icon="dashboard" href="#reports" disabled></zds-navigation-item>
          <zds-navigation-bar-spacer show-divider></zds-navigation-bar-spacer>
          <zds-navigation-item label="Profile" icon="user-circle" href="#profile"></zds-navigation-item>
          \${action}
        </zds-navigation-bar>
      </div>\`)}
  </div>\`
}`,...(L=(K=v.parameters)==null?void 0:K.docs)==null?void 0:L.source}}};const ta=["Playground","Distribution","Spacer","ShowDivider","ActionSlot","OtherCombinations","ThemingCascade"];export{c as ActionSlot,s as Distribution,p as OtherCombinations,b as Playground,d as ShowDivider,o as Spacer,v as ThemingCascade,ta as __namedExportsOrder,ra as default};
