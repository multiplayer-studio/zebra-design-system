import{b as s}from"./lit-element-D_R2mqmO.js";import"./progress-circle-DBdoEwDu.js";import"./property-Dm4jgkQH.js";import"./icon-button-DyM33cAH.js";import"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";const m=["xxsmall","xsmall","small","medium","large"],D=e=>s`<span style="font:500 12px/1.4 system-ui;color:var(--foreground-secondary)">${e}</span>`,o=e=>s`<div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">${e}</div>`,n=(e,r)=>s`<div style="display:grid;gap:6px;justify-items:center">${r}${D(e)}</div>`;let g=0;const F=e=>{g+=1;const r=document.getElementById("cancel-readout");r&&(r.textContent=`zds-cancel fired ${g} time(s)`)},a=e=>s`<zds-progress-circle
  .value=${e.value===void 0?0:e.value}
  size=${e.size??"xxsmall"}
  .rounded=${e.rounded??!0}
  .showTrack=${e.showTrack??!0}
  .upload=${e.upload??!1}
  .showCancel=${e.showCancel??!1}
  .label=${e.label??""}
  .cancelLabel=${e.cancelLabel??"Cancel upload"}
  @zds-cancel=${F}
></zds-progress-circle>`,W={title:"Components/Progress Indicators/Progress Circle",component:"zds-progress-circle",tags:["autodocs"],parameters:{docs:{description:{component:'A ring that reports progress where a bar will not fit. `value` drives the arc (null = spinning); `upload` adds the centred readout / cancel control at small, medium and large. `role="progressbar"`, fires `zds-cancel`. Spec: specs/progress-circle.'}}},argTypes:{value:{control:{type:"number",min:0,max:100}},size:{control:"select",options:m}},args:{value:75,size:"medium",rounded:!0,showTrack:!0,upload:!1,showCancel:!1,label:"Uploading report.pdf",cancelLabel:"Cancel upload"},render:e=>a(e)},c={},l={render:e=>o(s`
    ${[0,10,25,50,75,100].map(r=>n(`${r}%`,a({...e,value:r})))}
    ${n("indeterminate",a({...e,value:null}))}
  `)},i={render:e=>o(m.map(r=>n(r,a({...e,size:r}))))},t={render:e=>o(s`
    ${n("rounded",a({...e,size:"large",rounded:!0}))}
    ${n("rounded=false",a({...e,size:"large",rounded:!1}))}
  `)},p={render:e=>o(s`
    ${n("showTrack",a({...e,size:"large"}))}
    ${n("showTrack=false",a({...e,size:"large",showTrack:!1}))}
  `)},d={render:e=>s`<div style="display:grid;gap:16px">
    ${o(m.map(r=>n(`${r} · readout`,a({...e,size:r,upload:!0,value:42}))))}
    ${o(m.map(r=>n(`${r} · cancel`,a({...e,size:r,upload:!0,showCancel:!0,value:42}))))}
    <span id="cancel-readout" style="font:500 12px/1.4 system-ui;color:var(--foreground-secondary)">zds-cancel fired 0 time(s)</span>
  </div>`},u={render:e=>s`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(r=>s`<div class=${r} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:12px">
        ${D(r||"base / light")}
        ${o(s`
          ${a({...e,size:"small"})}
          ${a({...e,size:"medium",upload:!0,value:64})}
          ${a({...e,size:"large",upload:!0,showCancel:!0,value:64})}
        `)}
      </div>`)}
  </div>`};var $,v,h;c.parameters={...c.parameters,docs:{...($=c.parameters)==null?void 0:$.docs,source:{originalSource:"{}",...(h=(v=c.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};var f,y,x,z,w;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: a => row(html\`
    \${[0, 10, 25, 50, 75, 100].map(v => cell(\`\${v}%\`, ring({
    ...a,
    value: v
  })))}
    \${cell("indeterminate", ring({
    ...a,
    value: null
  }))}
  \`)
}`,...(x=(y=l.parameters)==null?void 0:y.docs)==null?void 0:x.source},description:{story:"The real value drives the sweep; null spins.",...(w=(z=l.parameters)==null?void 0:z.docs)==null?void 0:w.description}}};var S,k,b;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: a => row(SIZES.map(s => cell(s, ring({
    ...a,
    size: s
  }))))
}`,...(b=(k=i.parameters)==null?void 0:k.docs)==null?void 0:b.source}}};var C,T,E,I,P;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: a => row(html\`
    \${cell("rounded", ring({
    ...a,
    size: "large",
    rounded: true
  }))}
    \${cell("rounded=false", ring({
    ...a,
    size: "large",
    rounded: false
  }))}
  \`)
}`,...(E=(T=t.parameters)==null?void 0:T.docs)==null?void 0:E.source},description:{story:"A line cap: visible only at the arc's two ends.",...(P=(I=t.parameters)==null?void 0:I.docs)==null?void 0:P.description}}};var U,Z,L;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: a => row(html\`
    \${cell("showTrack", ring({
    ...a,
    size: "large"
  }))}
    \${cell("showTrack=false", ring({
    ...a,
    size: "large",
    showTrack: false
  }))}
  \`)
}`,...(L=(Z=p.parameters)==null?void 0:Z.docs)==null?void 0:L.source}}};var R,_,A,V,j;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: a => html\`<div style="display:grid;gap:16px">
    \${row(SIZES.map(s => cell(\`\${s} · readout\`, ring({
    ...a,
    size: s,
    upload: true,
    value: 42
  }))))}
    \${row(SIZES.map(s => cell(\`\${s} · cancel\`, ring({
    ...a,
    size: s,
    upload: true,
    showCancel: true,
    value: 42
  }))))}
    <span id="cancel-readout" style="font:500 12px/1.4 system-ui;color:var(--foreground-secondary)">zds-cancel fired 0 time(s)</span>
  </div>\`
}`,...(A=(_=d.parameters)==null?void 0:_.docs)==null?void 0:A.source},description:{story:"Readout, then cancel (the _Upload Stop state), at every size. xsmall and xxsmall cannot hold the 36px control, so it is left out there.",...(j=(V=d.parameters)==null?void 0:V.docs)==null?void 0:j.description}}};var B,O,q;u.parameters={...u.parameters,docs:{...(B=u.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: a => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`<div class=\${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:12px">
        \${note(cls || "base / light")}
        \${row(html\`
          \${ring({
    ...a,
    size: "small"
  })}
          \${ring({
    ...a,
    size: "medium",
    upload: true,
    value: 64
  })}
          \${ring({
    ...a,
    size: "large",
    upload: true,
    showCancel: true,
    value: 64
  })}
        \`)}
      </div>\`)}
  </div>\`
}`,...(q=(O=u.parameters)==null?void 0:O.docs)==null?void 0:q.source}}};const X=["Playground","Value","Size","Rounded","ShowTrack","Upload","ThemingCascade"];export{c as Playground,t as Rounded,p as ShowTrack,i as Size,u as ThemingCascade,d as Upload,l as Value,X as __namedExportsOrder,W as default};
