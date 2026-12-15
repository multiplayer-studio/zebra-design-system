import{b as i}from"./lit-element-D_R2mqmO.js";import"./notification-indicator-CqpNgrCm.js";import"./property-Dm4jgkQH.js";const O=["small","medium","large"],Z={title:"Components/Badges/Notification Indicator",component:"zds-notification-indicator",tags:["autodocs"],argTypes:{size:{control:"inline-radio",options:O}},args:{size:"large",value:"2"},render:e=>i`<zds-notification-indicator size=${e.size} .value=${e.value}></zds-notification-indicator>`},o={},a={render:()=>i`
    <div style="display:flex;gap:24px;align-items:center">
      ${O.map(e=>i`<zds-notification-indicator size=${e} value="2"></zds-notification-indicator>`)}
    </div>
  `},r={args:{size:"large",value:"150"}},n={render:()=>i`
    <div style="position:relative;display:inline-flex;width:40px;height:40px;align-items:center;justify-content:center;background:var(--surface-card);border-radius:var(--radius-sm)">
      <span style="font-size:20px">🔔</span>
      <div style="position:absolute;top:-4px;right:-4px">
        <zds-notification-indicator size="small" aria-label="3 unread notifications"></zds-notification-indicator>
      </div>
    </div>
  `},t={render:()=>{const e=(P,T)=>i`
      <div class=${P} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">${T||"base / light"}</div>
        <zds-notification-indicator size="large" value="2"></zds-notification-indicator>
      </div>`;return i`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
      ${e("","")}
      ${e("mode-dark","mode-dark")}
      ${e("ext-companion","ext-companion")}
    </div>`}};var s,d,c;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:"{}",...(c=(d=o.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var p,l,m,u,g;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:'{\n  render: () => html`\n    <div style="display:flex;gap:24px;align-items:center">\n      ${SIZES.map(size => html`<zds-notification-indicator size=${size} value="2"></zds-notification-indicator>`)}\n    </div>\n  `\n}',...(m=(l=a.parameters)==null?void 0:l.docs)==null?void 0:m.source},description:{story:"Small is a plain dot with no label part at all — medium and large render `value`.",...(g=(u=a.parameters)==null?void 0:u.docs)==null?void 0:g.description}}};var v,f,y,x,z;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    size: "large",
    value: "150"
  }
}`,...(y=(f=r.parameters)==null?void 0:f.docs)==null?void 0:y.source},description:{story:"Anything above 99 reads 99+, and no count runs past 3 characters.",...(z=(x=r.parameters)==null?void 0:x.docs)==null?void 0:z.description}}};var h,b,$,S,k;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => html\`
    <div style="position:relative;display:inline-flex;width:40px;height:40px;align-items:center;justify-content:center;background:var(--surface-card);border-radius:var(--radius-sm)">
      <span style="font-size:20px">🔔</span>
      <div style="position:absolute;top:-4px;right:-4px">
        <zds-notification-indicator size="small" aria-label="3 unread notifications"></zds-notification-indicator>
      </div>
    </div>
  \`
}`,...($=(b=n.parameters)==null?void 0:b.docs)==null?void 0:$.source},description:{story:"Pinned to the corner of an icon or nav item — its usual placement.",...(k=(S=n.parameters)==null?void 0:S.docs)==null?void 0:k.description}}};var I,w,A,C,E;t.parameters={...t.parameters,docs:{...(I=t.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => {
    const panel = (cls: string, label: string) => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">\${label || "base / light"}</div>
        <zds-notification-indicator size="large" value="2"></zds-notification-indicator>
      </div>\`;
    return html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
      \${panel("", "")}
      \${panel("mode-dark", "mode-dark")}
      \${panel("ext-companion", "ext-companion")}
    </div>\`;
  }
}`,...(A=(w=t.parameters)==null?void 0:w.docs)==null?void 0:A.source},description:{story:"A class on any ancestor re-themes the badge's colours with no re-render.",...(E=(C=t.parameters)==null?void 0:C.docs)==null?void 0:E.description}}};const _=["Playground","Sizes","LongValue","OnAnIcon","ThemingCascade"];export{r as LongValue,n as OnAnIcon,o as Playground,a as Sizes,t as ThemingCascade,_ as __namedExportsOrder,Z as default};
