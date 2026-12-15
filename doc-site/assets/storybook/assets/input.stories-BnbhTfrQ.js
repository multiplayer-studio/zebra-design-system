import{b as t,A as j}from"./lit-element-D_R2mqmO.js";import"./input-DhBhV7PU.js";import"./property-Dm4jgkQH.js";import"./query-BApjzB0v.js";import"./input.styles-nazep46r.js";import"./input-hint-DIWbuqdv.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./input-field-uFmgmMoY.js";import"./state-Dil1y_mb.js";import"./class-map-DfUhhTl4.js";import"./directive-CvdRHFdJ.js";import"./live-oCp-_riX.js";import"./directive-helpers-CS0XJxlb.js";import"./input-field.styles-SYI35Tml.js";import"./divider-1SkGxRxf.js";const de={title:"Components/Form/Input",component:"zds-input",tags:["autodocs"],parameters:{docs:{description:{component:"Label, field and hint as one unit. `state` keeps the three parts in agreement; the field's own properties are set here too."}}},argTypes:{state:{control:"inline-radio",options:["default","invalid","disabled"]},labelType:{control:"inline-radio",options:["default","required","optional"]},type:{control:"select",options:["text","number","password","date","time"]},size:{control:"inline-radio",options:["small","medium","large"]},shape:{control:"inline-radio",options:["sharp","rounded","full"]},flavour:{control:"inline-radio",options:["default","gradient","ghost"]}},args:{label:"Field name",labelType:"optional",information:!1,subLabel:"",hint:"Default hint message",hintIcon:!0,state:"default",type:"text",size:"medium",shape:"rounded",flavour:"default",block:!1,placeholder:"Placeholder"},render:e=>t`<div style="max-inline-size:320px">
    <zds-input label=${e.label} label-type=${e.labelType} ?information=${e.information} sub-label=${e.subLabel} hint=${e.hint} ?hint-icon=${e.hintIcon} state=${e.state}
      type=${e.type} size=${e.size} shape=${e.shape} flavour=${e.flavour} placeholder=${e.placeholder}></zds-input></div>`},p=e=>t`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,300px));gap:24px">${e}</div>`,o={},a={render:()=>p(["default","invalid","disabled"].map(e=>t`<zds-input label="Email" label-type="required" state=${e} value=${e==="default"?"":"name@company"}
    placeholder="name@company.com" leading-icon="email" hint=${e==="invalid"?"Enter a valid email address":"We'll only use this for receipts"}></zds-input>`))},l={render:()=>p(t`
    <zds-input label="Default" placeholder="Placeholder"></zds-input>
    <zds-input label="Required" label-type="required" placeholder="Placeholder"></zds-input>
    <zds-input label="Optional" label-type="optional" placeholder="Placeholder"></zds-input>
    <zds-input label="With information" information information-label="About this field" placeholder="Placeholder"></zds-input>
    <zds-input label="With sub label" sub-label="Description" placeholder="Placeholder"></zds-input>
    <zds-input label="Sub label, disabled" sub-label="Description" state="disabled" placeholder="Placeholder"></zds-input>`)},i={render:()=>p(t`
    <zds-input label="Label and hint" hint="Hint" placeholder="Placeholder"></zds-input>
    <zds-input label="Label only" placeholder="Placeholder"></zds-input>
    <zds-input hint="Hint only (name it another way)" placeholder="Placeholder"></zds-input>
    <zds-input label="Hint without icon" hint="Message only" .hintIcon=${!1} placeholder="Placeholder"></zds-input>`)},s={render:()=>p(["text","number","password","date","time"].map(e=>t`<zds-input label=${e} type=${e} hint="Hint"
    placeholder=${e==="number"?"0":e==="password"?"Password":e==="text"?"Placeholder":j}></zds-input>`))},r={render:()=>t`<div style="display:grid;gap:16px;max-width:640px">
    <zds-input label="Default" placeholder="Placeholder"></zds-input>
    <zds-input block label="Block" placeholder="Placeholder"></zds-input>
    <div style="inline-size:200px"><zds-input label="Default, 200 container" placeholder="Placeholder"></zds-input></div>
  </div>`},n={render:()=>t`<form style="display:grid;gap:16px;max-inline-size:320px;font:14px/1.4 system-ui;color:var(--foreground-primary)"
      @submit=${e=>{e.preventDefault();const u=e.currentTarget;u.querySelector("output").textContent=JSON.stringify([...new FormData(u)])}}>
      <zds-input name="email" label="Email" label-type="required" placeholder="name@company.com" hint="Required"></zds-input>
      <zds-input name="seats" label="Seats" type="number" value="2" hint="How many"></zds-input>
      <div style="display:flex;gap:8px"><button type="submit">Submit</button><button type="reset">Reset</button></div>
      <output></output>
    </form>`},d={render:()=>t`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(e=>t`
      <div class=${e} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default);display:grid;gap:16px">
        <div style="font:500 12px/1.4 system-ui;opacity:.7">${e||"base / light"}</div>
        <zds-input label="Field name" label-type="optional" information hint="Default hint message" placeholder="Placeholder"></zds-input>
        <zds-input label="Field name" label-type="required" state="invalid" value="Value" hint="Something went wrong"></zds-input>
        <zds-input label="Field name" state="disabled" value="Value" hint="Not available"></zds-input>
      </div>`)}
  </div>`};var c,m,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(h=(m=o.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var b,y,z,f,g;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:'{\n  render: () => row((["default", "invalid", "disabled"] as const).map(st => html`<zds-input label="Email" label-type="required" state=${st} value=${st === "default" ? "" : "name@company"}\n    placeholder="name@company.com" leading-icon="email" hint=${st === "invalid" ? "Enter a valid email address" : "We\'ll only use this for receipts"}></zds-input>`))\n}',...(z=(y=a.parameters)==null?void 0:y.docs)==null?void 0:z.source},description:{story:"The general states, set once on the assembly and carried to all three parts.",...(g=(f=a.parameters)==null?void 0:f.docs)==null?void 0:g.description}}};var v,x,P,$,w;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => row(html\`
    <zds-input label="Default" placeholder="Placeholder"></zds-input>
    <zds-input label="Required" label-type="required" placeholder="Placeholder"></zds-input>
    <zds-input label="Optional" label-type="optional" placeholder="Placeholder"></zds-input>
    <zds-input label="With information" information information-label="About this field" placeholder="Placeholder"></zds-input>
    <zds-input label="With sub label" sub-label="Description" placeholder="Placeholder"></zds-input>
    <zds-input label="Sub label, disabled" sub-label="Description" state="disabled" placeholder="Placeholder"></zds-input>\`)
}`,...(P=(x=l.parameters)==null?void 0:x.docs)==null?void 0:P.source},description:{story:"Mark whichever of required or optional is the exception in the form, not both.",...(w=($=l.parameters)==null?void 0:$.docs)==null?void 0:w.description}}};var S,k,q,D,T;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => row(html\`
    <zds-input label="Label and hint" hint="Hint" placeholder="Placeholder"></zds-input>
    <zds-input label="Label only" placeholder="Placeholder"></zds-input>
    <zds-input hint="Hint only (name it another way)" placeholder="Placeholder"></zds-input>
    <zds-input label="Hint without icon" hint="Message only" .hintIcon=\${false} placeholder="Placeholder"></zds-input>\`)
}`,...(q=(k=i.parameters)==null?void 0:k.docs)==null?void 0:q.source},description:{story:"Show Label / Show Hint: an empty label or hint removes its row, and the stack shortens.",...(T=(D=i.parameters)==null?void 0:D.docs)==null?void 0:T.description}}};var F,H,L;s.parameters={...s.parameters,docs:{...(F=s.parameters)==null?void 0:F.docs,source:{originalSource:'{\n  render: () => row((["text", "number", "password", "date", "time"] as const).map(t => html`<zds-input label=${t} type=${t} hint="Hint"\n    placeholder=${t === "number" ? "0" : t === "password" ? "Password" : t === "text" ? "Placeholder" : nothing}></zds-input>`))\n}',...(L=(H=s.parameters)==null?void 0:H.docs)==null?void 0:L.source}}};var E,I,R,W,A;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:16px;max-width:640px">
    <zds-input label="Default" placeholder="Placeholder"></zds-input>
    <zds-input block label="Block" placeholder="Placeholder"></zds-input>
    <div style="inline-size:200px"><zds-input label="Default, 200 container" placeholder="Placeholder"></zds-input></div>
  </div>\`
}`,...(R=(I=r.parameters)==null?void 0:I.docs)==null?void 0:R.source},description:{story:"Starts at 280 and narrows to fit its container. `block` fills the container.",...(A=(W=r.parameters)==null?void 0:W.docs)==null?void 0:A.description}}};var C,O,B,M,N;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => html\`<form style="display:grid;gap:16px;max-inline-size:320px;font:14px/1.4 system-ui;color:var(--foreground-primary)"
      @submit=\${(e: SubmitEvent) => {
    e.preventDefault();
    const f = e.currentTarget as HTMLFormElement;
    f.querySelector("output")!.textContent = JSON.stringify([...new FormData(f)]);
  }}>
      <zds-input name="email" label="Email" label-type="required" placeholder="name@company.com" hint="Required"></zds-input>
      <zds-input name="seats" label="Seats" type="number" value="2" hint="How many"></zds-input>
      <div style="display:flex;gap:8px"><button type="submit">Submit</button><button type="reset">Reset</button></div>
      <output></output>
    </form>\`
}`,...(B=(O=n.parameters)==null?void 0:O.docs)==null?void 0:B.source},description:{story:"The assembly submits under its name; required blocks submit; Reset restores.",...(N=(M=n.parameters)==null?void 0:M.docs)==null?void 0:N.description}}};var V,J,_;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default);display:grid;gap:16px">
        <div style="font:500 12px/1.4 system-ui;opacity:.7">\${cls || "base / light"}</div>
        <zds-input label="Field name" label-type="optional" information hint="Default hint message" placeholder="Placeholder"></zds-input>
        <zds-input label="Field name" label-type="required" state="invalid" value="Value" hint="Something went wrong"></zds-input>
        <zds-input label="Field name" state="disabled" value="Value" hint="Not available"></zds-input>
      </div>\`)}
  </div>\`
}`,...(_=(J=d.parameters)==null?void 0:J.docs)==null?void 0:_.source}}};const pe=["Playground","States","LabelTypes","Parts","Types","Block","InAForm","ThemingCascade"];export{r as Block,n as InAForm,l as LabelTypes,i as Parts,o as Playground,a as States,d as ThemingCascade,s as Types,pe as __namedExportsOrder,de as default};
