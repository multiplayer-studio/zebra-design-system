import{b as a}from"./lit-element-D_R2mqmO.js";import"./slider-B1pR6dli.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./class-map-DfUhhTl4.js";import"./directive-CvdRHFdJ.js";import"./style-map-D2SEVPGE.js";const G=["rounded","sharp"],ee={title:"Components/Form/Slider",component:"zds-slider",tags:["autodocs"],argTypes:{shape:{control:"inline-radio",options:G},disabled:{control:"boolean"},stepped:{control:"boolean",description:"Only certain values can be chosen: a dot at every stop. Use with a coarse step."},range:{control:"boolean",description:"Adds a start thumb; the fill runs between the two."},min:{control:"number"},max:{control:"number"},step:{control:"number"},value:{control:"number"},valueStart:{control:"number"}},args:{shape:"rounded",disabled:!1,stepped:!0,range:!1,min:0,max:100,step:25,value:50,valueStart:25},render:e=>a`
    <div style="max-width:400px">
      <zds-slider
        shape=${e.shape}
        ?disabled=${e.disabled}
        ?stepped=${e.stepped}
        ?range=${e.range}
        min=${e.min}
        max=${e.max}
        step=${e.step}
        value=${e.value}
        value-start=${e.valueStart}
        label=${e.range?"Maximum":"Volume"}
        start-label="Minimum"
      ></zds-slider>
    </div>
  `},p={},o=e=>a`<div style="display:grid;gap:24px;max-width:400px">${e}</div>`,s=(e,m)=>a`<div style="display:grid;gap:8px"><span style="font:500 12px/1.4 system-ui;opacity:.7">${e}</span>${m}</div>`,r={render:()=>o(G.map(e=>s(e,a`<zds-slider shape=${e} value="60" label=${e}></zds-slider>`)))},d={render:()=>o(a`
    ${s("default — hover, drag or Tab into it",a`<zds-slider value="40" label="Default"></zds-slider>`)}
    ${s("disabled",a`<zds-slider disabled value="40" label="Disabled"></zds-slider>`)}
  `)},l={render:()=>o(a`
    ${s("step 25",a`<zds-slider stepped step="25" value="50" label="Step 25"></zds-slider>`)}
    ${s("step 10",a`<zds-slider stepped step="10" value="30" label="Step 10"></zds-slider>`)}
    ${s("continuous",a`<zds-slider value="30" label="Continuous"></zds-slider>`)}
  `)},t={render:()=>o(a`
    ${s("range",a`<zds-slider range value-start="20" value="70" label="Maximum" start-label="Minimum"></zds-slider>`)}
    ${s("range with steps",a`<zds-slider range stepped step="10" value-start="30" value="60" label="Maximum" start-label="Minimum"></zds-slider>`)}
    ${s("range, disabled",a`<zds-slider range disabled value-start="20" value="70" label="Maximum" start-label="Minimum"></zds-slider>`)}
  `)},i={render:()=>a`<div dir="rtl">${o(a`
    <zds-slider stepped step="25" value="25" label="RTL"></zds-slider>
    <zds-slider range value-start="20" value="70" label="Maximum" start-label="Minimum"></zds-slider>
  `)}</div>`},n={render:()=>{const e=(m,J)=>a`
      <div class=${m} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:12px;opacity:.7">${J||"base / light"}</div>
        <div style="display:grid;gap:20px">
          <zds-slider stepped step="25" value="50" label="Default"></zds-slider>
          <zds-slider range value-start="20" value="70" label="Maximum" start-label="Minimum"></zds-slider>
          <zds-slider disabled value="50" label="Disabled"></zds-slider>
        </div>
      </div>`;return a`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
      ${e("","")}
      ${e("mode-dark","mode-dark")}
      ${e("ext-companion","ext-companion")}
      ${e("ext-companion mode-dark","ext-companion mode-dark")}
    </div>`}};var u,c,b;p.parameters={...p.parameters,docs:{...(u=p.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(c=p.parameters)==null?void 0:c.docs)==null?void 0:b.source}}};var v,g,h,z,x;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:'{\n  render: () => stack(SHAPES.map(s => labelled(s, html`<zds-slider shape=${s} value="60" label=${s}></zds-slider>`)))\n}',...(h=(g=r.parameters)==null?void 0:g.docs)==null?void 0:h.source},description:{story:"Corner treatment of the track and thumb together. It carries no meaning.",...(x=(z=r.parameters)==null?void 0:z.docs)==null?void 0:x.description}}};var $,y,f,S,M;d.parameters={...d.parameters,docs:{...($=d.parameters)==null?void 0:$.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${labelled("default — hover, drag or Tab into it", html`<zds-slider value="40" label="Default"></zds-slider>`)}\n    ${labelled("disabled", html`<zds-slider disabled value="40" label="Disabled"></zds-slider>`)}\n  `)\n}',...(f=(y=d.parameters)==null?void 0:y.docs)==null?void 0:f.source},description:{story:`The spec's State axis. Default and disabled are shown; hover (point at a
slider) and selected (drag a thumb) are interaction states, and keyboard
focus (Tab in) adds a ring the spec doesn't define.`,...(M=(S=d.parameters)==null?void 0:S.docs)==null?void 0:M.description}}};var k,T,w,D,R;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${labelled("step 25", html`<zds-slider stepped step="25" value="50" label="Step 25"></zds-slider>`)}\n    ${labelled("step 10", html`<zds-slider stepped step="10" value="30" label="Step 10"></zds-slider>`)}\n    ${labelled("continuous", html`<zds-slider value="30" label="Continuous"></zds-slider>`)}\n  `)\n}',...(w=(T=l.parameters)==null?void 0:T.docs)==null?void 0:w.source},description:{story:"One dot per valid stop, derived from min, max and step. Off for a continuous range.",...(R=(D=l.parameters)==null?void 0:D.docs)==null?void 0:R.description}}};var C,L,A,E,O;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${labelled("range", html`<zds-slider range value-start="20" value="70" label="Maximum" start-label="Minimum"></zds-slider>`)}\n    ${labelled("range with steps", html`<zds-slider range stepped step="10" value-start="30" value="60" label="Maximum" start-label="Minimum"></zds-slider>`)}\n    ${labelled("range, disabled", html`<zds-slider range disabled value-start="20" value="70" label="Maximum" start-label="Minimum"></zds-slider>`)}\n  `)\n}',...(A=(L=t.parameters)==null?void 0:L.docs)==null?void 0:A.source},description:{story:"A span rather than a value. Each thumb has its own name and value.",...(O=(E=t.parameters)==null?void 0:E.docs)==null?void 0:O.description}}};var P,H,_,F,I;i.parameters={...i.parameters,docs:{...(P=i.parameters)==null?void 0:P.docs,source:{originalSource:'{\n  render: () => html`<div dir="rtl">${stack(html`\n    <zds-slider stepped step="25" value="25" label="RTL"></zds-slider>\n    <zds-slider range value-start="20" value="70" label="Maximum" start-label="Minimum"></zds-slider>\n  `)}</div>`\n}',...(_=(H=i.parameters)==null?void 0:H.docs)==null?void 0:_.source},description:{story:"Logical positioning: the minimum is at the inline start, so the slider runs right to left in RTL.",...(I=(F=i.parameters)==null?void 0:F.docs)==null?void 0:I.description}}};var U,V,j,q,B;n.parameters={...n.parameters,docs:{...(U=n.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => {
    const panel = (cls: string, label: string) => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:12px;opacity:.7">\${label || "base / light"}</div>
        <div style="display:grid;gap:20px">
          <zds-slider stepped step="25" value="50" label="Default"></zds-slider>
          <zds-slider range value-start="20" value="70" label="Maximum" start-label="Minimum"></zds-slider>
          <zds-slider disabled value="50" label="Disabled"></zds-slider>
        </div>
      </div>\`;
    return html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
      \${panel("", "")}
      \${panel("mode-dark", "mode-dark")}
      \${panel("ext-companion", "ext-companion")}
      \${panel("ext-companion mode-dark", "ext-companion mode-dark")}
    </div>\`;
  }
}`,...(j=(V=n.parameters)==null?void 0:V.docs)==null?void 0:j.source},description:{story:"Theming is a class, at any level. The sliders are identical markup in every panel.",...(B=(q=n.parameters)==null?void 0:q.docs)==null?void 0:B.description}}};const ae=["Playground","Shapes","States","Steps","Range","RightToLeft","ThemingCascade"];export{p as Playground,t as Range,i as RightToLeft,r as Shapes,d as States,l as Steps,n as ThemingCascade,ae as __namedExportsOrder,ee as default};
