import{b as e,A as q}from"./lit-element-D_R2mqmO.js";import{i as G}from"./icon-names-CnQTetUX.js";import"./navigation-item-D2fE-UP8.js";import"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./notification-indicator-CqpNgrCm.js";const n=a=>e`<div style="display:flex;gap:16px;align-items:flex-end;flex-wrap:wrap">${a}</div>`,i=(a,O)=>e`<div style="display:grid;gap:4px;justify-items:center">${O}<div style="font:500 12px/1.4 system-ui;opacity:.7">${a}</div></div>`,Y={title:"Components/Navigation Item",component:"zds-navigation-item",tags:["autodocs"],parameters:{docs:{description:{component:'A single destination in a Navigation Bar: icon above label, optional badge. `href` renders a link, otherwise a button. `active` sets `aria-current="page"`. Hover, pressed and focus come from the ghost interactive tokens (not in Figma). Spec: specs/navigation-item.'}}},argTypes:{icon:{control:"select",options:G},badge:{control:"text"}},args:{label:"Inbox",icon:"inbox",active:!1,disabled:!1,badge:""},render:a=>e`<zds-navigation-item
    label=${a.label}
    icon=${a.icon}
    ?active=${a.active}
    ?disabled=${a.disabled}
    .badge=${a.badge===""||a.badge==null?null:a.badge==="true"?!0:a.badge}
    @click=${()=>console.log("click")}
  ></zds-navigation-item>`},l={},t={render:()=>n(e`
    ${i("false",e`<zds-navigation-item label="Home" icon="home"></zds-navigation-item>`)}
    ${i("true",e`<zds-navigation-item label="Home" icon="home" active></zds-navigation-item>`)}
  `)},o={render:()=>n(e`
    ${i("false",e`<zds-navigation-item label="Reports" icon="dashboard"></zds-navigation-item>`)}
    ${i("true (button)",e`<zds-navigation-item label="Reports" icon="dashboard" disabled></zds-navigation-item>`)}
    ${i("true (link)",e`<zds-navigation-item label="Reports" icon="dashboard" href="#reports" disabled></zds-navigation-item>`)}
  `)},s={render:()=>n(e`
    ${i("none",e`<zds-navigation-item label="Inbox" icon="inbox"></zds-navigation-item>`)}
    ${i("true (dot)",e`<zds-navigation-item label="Inbox" icon="inbox" badge badge-label="new messages"></zds-navigation-item>`)}
    ${i("3",e`<zds-navigation-item label="Inbox" icon="inbox" badge="3" badge-label="3 unread"></zds-navigation-item>`)}
    ${i("12",e`<zds-navigation-item label="Inbox" icon="inbox" .badge=${12}></zds-navigation-item>`)}
    ${i("140 → 99+",e`<zds-navigation-item label="Inbox" icon="inbox" .badge=${140}></zds-navigation-item>`)}
    ${i("active + dot",e`<zds-navigation-item label="Inbox" icon="inbox" badge active></zds-navigation-item>`)}
  `)},r={render:()=>n(e`
    ${i("short",e`<zds-navigation-item label="Map" icon="map"></zds-navigation-item>`)}
    ${i("two words",e`<zds-navigation-item label="My tasks" icon="list"></zds-navigation-item>`)}
    ${i("too long",e`<zds-navigation-item label="Shift handover notes" icon="history"></zds-navigation-item>`)}
  `)},d={render:()=>n(e`
    ${i("link",e`<zds-navigation-item label="Home" icon="home" href="#home"></zds-navigation-item>`)}
    ${i("button",e`<zds-navigation-item label="Search" icon="search"></zds-navigation-item>`)}
    ${i("active link",e`<zds-navigation-item label="Profile" icon="user-circle" href="#profile" active></zds-navigation-item>`)}
  `)},m={render:()=>e`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(a=>e`
      <div class=${a||q} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">
        <div style="font:500 12px/1.4 system-ui;opacity:.7">${a||"base / light"}</div>
        ${n(e`
          <zds-navigation-item label="Home" icon="home" active></zds-navigation-item>
          <zds-navigation-item label="Inbox" icon="inbox" badge="3"></zds-navigation-item>
          <zds-navigation-item label="Reports" icon="dashboard" disabled></zds-navigation-item>
        `)}
      </div>`)}
  </div>`};var c,g,b;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(b=(g=l.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var v,p,z,h,u;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:'{\n  render: () => row(html`\n    ${cell("false", html`<zds-navigation-item label="Home" icon="home"></zds-navigation-item>`)}\n    ${cell("true", html`<zds-navigation-item label="Home" icon="home" active></zds-navigation-item>`)}\n  `)\n}',...(z=(p=t.parameters)==null?void 0:p.docs)==null?void 0:z.source},description:{story:'Spec \\`active\\`: colour alone in Figma; \\`aria-current="page"\\` in code.',...(u=(h=t.parameters)==null?void 0:h.docs)==null?void 0:u.description}}};var x,$,f,y,w;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:'{\n  render: () => row(html`\n    ${cell("false", html`<zds-navigation-item label="Reports" icon="dashboard"></zds-navigation-item>`)}\n    ${cell("true (button)", html`<zds-navigation-item label="Reports" icon="dashboard" disabled></zds-navigation-item>`)}\n    ${cell("true (link)", html`<zds-navigation-item label="Reports" icon="dashboard" href="#reports" disabled></zds-navigation-item>`)}\n  `)\n}',...(f=($=o.parameters)==null?void 0:$.docs)==null?void 0:f.source},description:{story:"Spec \\`disabled\\`: offered on inactive items. A link loses its href; a button is natively disabled.",...(w=(y=o.parameters)==null?void 0:y.docs)==null?void 0:w.description}}};var k,I,S,H,R;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:'{\n  render: () => row(html`\n    ${cell("none", html`<zds-navigation-item label="Inbox" icon="inbox"></zds-navigation-item>`)}\n    ${cell("true (dot)", html`<zds-navigation-item label="Inbox" icon="inbox" badge badge-label="new messages"></zds-navigation-item>`)}\n    ${cell("3", html`<zds-navigation-item label="Inbox" icon="inbox" badge="3" badge-label="3 unread"></zds-navigation-item>`)}\n    ${cell("12", html`<zds-navigation-item label="Inbox" icon="inbox" .badge=${12}></zds-navigation-item>`)}\n    ${cell("140 → 99+", html`<zds-navigation-item label="Inbox" icon="inbox" .badge=${140}></zds-navigation-item>`)}\n    ${cell("active + dot", html`<zds-navigation-item label="Inbox" icon="inbox" badge active></zds-navigation-item>`)}\n  `)\n}',...(S=(I=s.parameters)==null?void 0:I.docs)==null?void 0:S.source},description:{story:"Spec \\`showBadge\\`, widened to a count: bare \\`badge\\` is Figma's dot; a number reuses the Notification Indicator's medium/large sizes.",...(R=(H=s.parameters)==null?void 0:H.docs)==null?void 0:R.description}}};var A,N,B,F,M;r.parameters={...r.parameters,docs:{...(A=r.parameters)==null?void 0:A.docs,source:{originalSource:'{\n  render: () => row(html`\n    ${cell("short", html`<zds-navigation-item label="Map" icon="map"></zds-navigation-item>`)}\n    ${cell("two words", html`<zds-navigation-item label="My tasks" icon="list"></zds-navigation-item>`)}\n    ${cell("too long", html`<zds-navigation-item label="Shift handover notes" icon="history"></zds-navigation-item>`)}\n  `)\n}',...(B=(N=r.parameters)==null?void 0:N.docs)==null?void 0:B.source},description:{story:"Spec \\`label\\`: one or two words; the item hugs it, never wraps or truncates.",...(M=(F=r.parameters)==null?void 0:F.docs)==null?void 0:M.description}}};var P,T,C,D,L;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:'{\n  render: () => row(html`\n    ${cell("link", html`<zds-navigation-item label="Home" icon="home" href="#home"></zds-navigation-item>`)}\n    ${cell("button", html`<zds-navigation-item label="Search" icon="search"></zds-navigation-item>`)}\n    ${cell("active link", html`<zds-navigation-item label="Profile" icon="user-circle" href="#profile" active></zds-navigation-item>`)}\n  `)\n}',...(C=(T=d.parameters)==null?void 0:T.docs)==null?void 0:C.source},description:{story:"Not in Figma: hover, pressed and focus (Tab to see the ring) from the ghost interactive tokens.",...(L=(D=d.parameters)==null?void 0:D.docs)==null?void 0:L.description}}};var _,j,E;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`
      <div class=\${cls || nothing} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">
        <div style="font:500 12px/1.4 system-ui;opacity:.7">\${cls || "base / light"}</div>
        \${row(html\`
          <zds-navigation-item label="Home" icon="home" active></zds-navigation-item>
          <zds-navigation-item label="Inbox" icon="inbox" badge="3"></zds-navigation-item>
          <zds-navigation-item label="Reports" icon="dashboard" disabled></zds-navigation-item>
        \`)}
      </div>\`)}
  </div>\`
}`,...(E=(j=m.parameters)==null?void 0:j.docs)==null?void 0:E.source}}};const Z=["Playground","Active","Disabled","Badge","Label","InteractionStates","ThemingCascade"];export{t as Active,s as Badge,o as Disabled,d as InteractionStates,r as Label,l as Playground,m as ThemingCascade,Z as __namedExportsOrder,Y as default};
