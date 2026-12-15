import{b as t}from"./lit-element-D_R2mqmO.js";import{o as m}from"./input-field.styles-SYI35Tml.js";import"./stepper-input-B3i5kcIc.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./query-BApjzB0v.js";import"./live-oCp-_riX.js";import"./directive-CvdRHFdJ.js";import"./directive-helpers-CS0XJxlb.js";import"./input-hint-DIWbuqdv.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./icon-button-DyM33cAH.js";import"./button.styles-B-KEXxd9.js";const d=e=>t`<div style="display:grid;gap:16px;justify-items:start">${e}</div>`,s=e=>t`<div style="font:500 12px/1.4 system-ui;opacity:.7">${e}</div>`,ae={title:"Components/Form/Stepper Input",component:"zds-stepper-input",tags:["autodocs"],argTypes:{size:{control:"inline-radio",options:["medium","large"]},shape:{control:"inline-radio",options:["sharp","rounded"]}},args:{label:"Guests",value:2,min:1,max:12,step:1,size:"medium",shape:"sharp",disabled:!1,invalid:!1,hint:""},render:e=>t`<zds-stepper-input label=${e.label} value=${e.value} min=${m(e.min)} max=${m(e.max)} step=${e.step}
    size=${e.size} shape=${e.shape} ?disabled=${e.disabled} ?invalid=${e.invalid} hint=${e.hint}></zds-stepper-input>`},o={},p={render:()=>d(["medium","large"].map(e=>t`${s(e)}<zds-stepper-input label="Guests, ${e}" size=${e} value="2" min="1" max="12"></zds-stepper-input>`))},a={render:()=>d(["sharp","rounded"].map(e=>t`${s(e)}<zds-stepper-input label="Guests, ${e}" shape=${e} value="2" min="1" max="12"></zds-stepper-input>`))},i={render:()=>d(t`
    ${s("enabled")}<zds-stepper-input label="Guests" value="2" min="1" max="12" hint="Up to 12 guests per booking"></zds-stepper-input>
    ${s("disabled")}<zds-stepper-input label="Guests" value="2" min="1" max="12" hint="Up to 12 guests per booking" disabled></zds-stepper-input>`)},n={render:()=>d(t`
    ${s("no hint")}<zds-stepper-input label="Copies" value="1" min="1" max="99"></zds-stepper-input>
    ${s("hint")}<zds-stepper-input label="Copies" value="1" min="1" max="99" hint="Between 1 and 99 copies"></zds-stepper-input>
    ${s("invalid")}<zds-stepper-input label="Copies" value="0" min="0" max="99" invalid hint="Print at least one copy"></zds-stepper-input>`)},r={render:()=>d(t`
    ${s("at min (0–5)")}<zds-stepper-input label="Bags" value="0" min="0" max="5"></zds-stepper-input>
    ${s("at max (0–5)")}<zds-stepper-input label="Bags" value="5" min="0" max="5"></zds-stepper-input>
    ${s("step 0.5, 0–10")}<zds-stepper-input label="Hours" value="1.5" min="0" max="10" step="0.5" large-step="2"></zds-stepper-input>
    ${s("wide range, 0–100,000 (step 100)")}<zds-stepper-input label="Budget" value="2500" min="0" max="100000" step="100" large-step="1000"></zds-stepper-input>
    ${s("controlled, -10–10")}
    <zds-stepper-input label="Offset" value="0" min="-10" max="10"
      @zds-value-change=${e=>{const u=e.target.nextElementSibling;u&&(u.textContent=`value: ${e.detail.value}`)}}></zds-stepper-input>
    <div style="font:500 12px/1.4 system-ui;opacity:.7">value: 0</div>`)},l={render:()=>t`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(e=>t`
      <div class=${e} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:12px;justify-items:start">
        ${s(e||"base / light")}
        <zds-stepper-input label="Guests" value="2" min="1" max="12" hint="Up to 12 guests"></zds-stepper-input>
        <zds-stepper-input label="Guests" value="1" min="1" max="12" shape="rounded" size="large"></zds-stepper-input>
        <zds-stepper-input label="Copies" value="0" min="0" max="99" invalid hint="Print at least one copy"></zds-stepper-input>
        <zds-stepper-input label="Guests" value="2" min="1" max="12" disabled hint="Booking closed"></zds-stepper-input>
      </div>`)}
  </div>`};var c,v,z;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(z=(v=o.parameters)==null?void 0:v.docs)==null?void 0:z.source}}};var g,h,b,x,$;p.parameters={...p.parameters,docs:{...(g=p.parameters)==null?void 0:g.docs,source:{originalSource:'{\n  render: () => stack((["medium", "large"] as const).map(s => html`${cap(s)}<zds-stepper-input label="Guests, ${s}" size=${s} value="2" min="1" max="12"></zds-stepper-input>`))\n}',...(b=(h=p.parameters)==null?void 0:h.docs)==null?void 0:b.source},description:{story:"Spec \\`size\\`: only the buttons and the value's height grow; the value's width and text hold.",...($=(x=p.parameters)==null?void 0:x.docs)==null?void 0:$.description}}};var y,f,k,S,G;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:'{\n  render: () => stack((["sharp", "rounded"] as const).map(s => html`${cap(s)}<zds-stepper-input label="Guests, ${s}" shape=${s} value="2" min="1" max="12"></zds-stepper-input>`))\n}',...(k=(f=a.parameters)==null?void 0:f.docs)==null?void 0:k.source},description:{story:"Spec \\`rounded\\` (false | true), as the library's \\`shape\\`: the buttons round, the value stays square (metadata intent).",...(G=(S=a.parameters)==null?void 0:S.docs)==null?void 0:G.description}}};var w,C,B,U,H;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${cap("enabled")}<zds-stepper-input label="Guests" value="2" min="1" max="12" hint="Up to 12 guests per booking"></zds-stepper-input>\n    ${cap("disabled")}<zds-stepper-input label="Guests" value="2" min="1" max="12" hint="Up to 12 guests per booking" disabled></zds-stepper-input>`)\n}',...(B=(C=i.parameters)==null?void 0:C.docs)==null?void 0:B.source},description:{story:"Spec \\`disabled\\`: the whole control dims; buttons keep outline-subtle; the hint stays, dimmed.",...(H=(U=i.parameters)==null?void 0:U.docs)==null?void 0:H.description}}};var P,E,T,D,j;n.parameters={...n.parameters,docs:{...(P=n.parameters)==null?void 0:P.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${cap("no hint")}<zds-stepper-input label="Copies" value="1" min="1" max="99"></zds-stepper-input>\n    ${cap("hint")}<zds-stepper-input label="Copies" value="1" min="1" max="99" hint="Between 1 and 99 copies"></zds-stepper-input>\n    ${cap("invalid")}<zds-stepper-input label="Copies" value="0" min="0" max="99" invalid hint="Print at least one copy"></zds-stepper-input>`)\n}',...(T=(E=n.parameters)==null?void 0:E.docs)==null?void 0:T.source},description:{story:"Spec \\`showHint\\`: a hint explains a constraint. \\`invalid\\` wires the error hint Figma has but never places.",...(j=(D=n.parameters)==null?void 0:D.docs)==null?void 0:j.description}}};var O,F,V,_,q;r.parameters={...r.parameters,docs:{...(O=r.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => stack(html\`
    \${cap("at min (0–5)")}<zds-stepper-input label="Bags" value="0" min="0" max="5"></zds-stepper-input>
    \${cap("at max (0–5)")}<zds-stepper-input label="Bags" value="5" min="0" max="5"></zds-stepper-input>
    \${cap("step 0.5, 0–10")}<zds-stepper-input label="Hours" value="1.5" min="0" max="10" step="0.5" large-step="2"></zds-stepper-input>
    \${cap("wide range, 0–100,000 (step 100)")}<zds-stepper-input label="Budget" value="2500" min="0" max="100000" step="100" large-step="1000"></zds-stepper-input>
    \${cap("controlled, -10–10")}
    <zds-stepper-input label="Offset" value="0" min="-10" max="10"
      @zds-value-change=\${(e: CustomEvent<{
    value: number | null;
  }>) => {
    const out = (e.target as HTMLElement).nextElementSibling;
    if (out) out.textContent = \`value: \${e.detail.value}\`;
  }}></zds-stepper-input>
    <div style="font:500 12px/1.4 system-ui;opacity:.7">value: 0</div>\`)
}`,...(V=(F=r.parameters)==null?void 0:F.docs)==null?void 0:V.source},description:{story:"The number model: bounds disable the matching button, press-and-hold repeats, ArrowUp/Down (Shift ×large-step), PageUp/Down, Home/End; a typed value is kept. Width follows the widest bound.",...(q=(_=r.parameters)==null?void 0:_.docs)==null?void 0:q.description}}};var A,I,L;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`
      <div class=\${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:12px;justify-items:start">
        \${cap(cls || "base / light")}
        <zds-stepper-input label="Guests" value="2" min="1" max="12" hint="Up to 12 guests"></zds-stepper-input>
        <zds-stepper-input label="Guests" value="1" min="1" max="12" shape="rounded" size="large"></zds-stepper-input>
        <zds-stepper-input label="Copies" value="0" min="0" max="99" invalid hint="Print at least one copy"></zds-stepper-input>
        <zds-stepper-input label="Guests" value="2" min="1" max="12" disabled hint="Booking closed"></zds-stepper-input>
      </div>\`)}
  </div>\`
}`,...(L=(I=l.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};const ie=["Playground","Size","Shape","Disabled","Hint","Value","ThemingCascade"];export{i as Disabled,n as Hint,o as Playground,a as Shape,p as Size,l as ThemingCascade,r as Value,ie as __namedExportsOrder,ae as default};
