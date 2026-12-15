import{b as d}from"./lit-element-D_R2mqmO.js";import"./divider-1SkGxRxf.js";import"./property-Dm4jgkQH.js";const C=["horizontal","vertical"],E={title:"Components/Divider",component:"zds-divider",tags:["autodocs"],argTypes:{orientation:{control:"inline-radio",options:C}},args:{orientation:"horizontal"},render:e=>d`
    <div style=${e.orientation==="vertical"?"height:40px;display:flex":"width:320px"}>
      <zds-divider orientation=${e.orientation}></zds-divider>
    </div>
  `},n={},i={render:()=>d`
    <div style="display:flex;gap:32px;align-items:center">
      <div style="width:320px">
        <zds-divider orientation="horizontal"></zds-divider>
      </div>
      <div style="height:40px;display:flex">
        <zds-divider orientation="vertical"></zds-divider>
      </div>
    </div>
  `},r={render:()=>d`
    <div style="width:480px">
      <zds-divider orientation="horizontal"></zds-divider>
    </div>
  `},t={render:()=>{const e=(k,T)=>d`
      <div class=${k} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">${T||"base / light"}</div>
        <div style="width:240px">
          <zds-divider orientation="horizontal"></zds-divider>
        </div>
      </div>`;return d`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
      ${e("","")}
      ${e("mode-dark","mode-dark")}
      ${e("ext-companion","ext-companion")}
    </div>`}};var o,a,s;n.parameters={...n.parameters,docs:{...(o=n.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(s=(a=n.parameters)==null?void 0:a.docs)==null?void 0:s.source}}};var p,l,c,v,m;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display:flex;gap:32px;align-items:center">
      <div style="width:320px">
        <zds-divider orientation="horizontal"></zds-divider>
      </div>
      <div style="height:40px;display:flex">
        <zds-divider orientation="vertical"></zds-divider>
      </div>
    </div>
  \`
}`,...(c=(l=i.parameters)==null?void 0:l.docs)==null?void 0:c.source},description:{story:"Horizontal separates stacked content; vertical separates side-by-side content.",...(m=(v=i.parameters)==null?void 0:v.docs)==null?void 0:m.description}}};var g,x,y,h,u;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => html\`
    <div style="width:480px">
      <zds-divider orientation="horizontal"></zds-divider>
    </div>
  \`
}`,...(y=(x=r.parameters)==null?void 0:x.docs)==null?void 0:y.source},description:{story:"The line stretches with its container — not fixed at the default 320×1 (or 1×40) size.",...(u=(h=r.parameters)==null?void 0:h.docs)==null?void 0:u.description}}};var z,f,b,$,w;t.parameters={...t.parameters,docs:{...(z=t.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => {
    const panel = (cls: string, label: string) => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">\${label || "base / light"}</div>
        <div style="width:240px">
          <zds-divider orientation="horizontal"></zds-divider>
        </div>
      </div>\`;
    return html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
      \${panel("", "")}
      \${panel("mode-dark", "mode-dark")}
      \${panel("ext-companion", "ext-companion")}
    </div>\`;
  }
}`,...(b=(f=t.parameters)==null?void 0:f.docs)==null?void 0:b.source},description:{story:"A class on any ancestor re-themes border/default with no re-render.",...(w=($=t.parameters)==null?void 0:$.docs)==null?void 0:w.description}}};const F=["Playground","Orientations","FillsContainer","ThemingCascade"];export{r as FillsContainer,i as Orientations,n as Playground,t as ThemingCascade,F as __namedExportsOrder,E as default};
