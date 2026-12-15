import{b as a}from"./lit-element-D_R2mqmO.js";import"./search-BkrEbNAR.js";import{i as m}from"./icon-names-CnQTetUX.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./query-BApjzB0v.js";import"./class-map-DfUhhTl4.js";import"./directive-CvdRHFdJ.js";import"./live-oCp-_riX.js";import"./directive-helpers-CS0XJxlb.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./divider-1SkGxRxf.js";const X=["sharp","rounded","full"],Y=["small","medium","large"],ee=["default","gradient","ghost"],ge={title:"Components/Form/Search",component:"zds-search",tags:["autodocs"],argTypes:{shape:{control:"inline-radio",options:X},size:{control:"inline-radio",options:Y},flavour:{control:"inline-radio",options:ee},disabled:{control:"boolean"},hideFocusOutline:{control:"boolean",description:"Ghost only: the container shows focus instead."},value:{control:"text"},placeholder:{control:"text"},leadingIcon:{control:"select",options:["",...m],description:"The spec's hasLeading. Empty drops it."},trailingIcon:{control:"select",options:[null,...m],description:"The spec's hasTrailing. Give it a function and a trailing-label."}},args:{shape:"sharp",size:"large",flavour:"default",disabled:!1,block:!1,hideFocusOutline:!1,value:"",placeholder:"Search",leadingIcon:"search",trailingIcon:"microphone"},render:e=>a`
    <div style="max-width:320px">
      <zds-search
        shape=${e.shape}
        size=${e.size}
        flavour=${e.flavour}
        ?disabled=${e.disabled}
        ?hide-focus-outline=${e.hideFocusOutline}
        .value=${e.value}
        placeholder=${e.placeholder}
        leading-icon=${e.leadingIcon}
        trailing-icon=${e.trailingIcon??void 0}
        trailing-label="Search by voice"
        label="Search"
      ></zds-search>
    </div>
  `},p={},c=e=>a`<div style="display:grid;gap:16px;max-width:320px">${e}</div>`,r=(e,h)=>a`<div style="display:grid;gap:6px"><span style="font:500 12px/1.4 system-ui;opacity:.7">${e}</span>${h}</div>`,s={render:()=>a`<div style="display:grid;gap:16px;max-width:640px">
    ${r("default",a`<zds-search label="Default"></zds-search>`)}
    ${r("block",a`<zds-search block label="Block"></zds-search>`)}
    ${r("default, 200 container",a`<div style="inline-size:200px"><zds-search label="Narrow"></zds-search></div>`)}
  </div>`},i={render:()=>c(Y.map(e=>r(e,a`<zds-search size=${e} trailing-icon="microphone" trailing-label="Search by voice" label=${e}></zds-search>`)))},l={render:()=>c(X.map(e=>r(e,a`<zds-search shape=${e} label=${e}></zds-search>`)))},o={render:()=>c(ee.map(e=>r(e,a`<zds-search flavour=${e} shape="rounded" trailing-icon="microphone" trailing-label="Search by voice" label=${e}></zds-search>`)))},n={render:()=>c(a`
    ${r("enabled — hover, Tab, click or type",a`<zds-search trailing-icon="microphone" trailing-label="Search by voice" label="Enabled"></zds-search>`)}
    ${r("filled",a`<zds-search .value=${"Warehouse scanners"} trailing-icon="microphone" trailing-label="Search by voice" label="Filled"></zds-search>`)}
    ${r("disabled",a`<zds-search disabled trailing-icon="microphone" trailing-label="Search by voice" label="Disabled"></zds-search>`)}
  `)},t={render:()=>c(a`
    ${r("both",a`<zds-search trailing-icon="microphone" trailing-label="Search by voice" label="Both"></zds-search>`)}
    ${r("leading only",a`<zds-search label="Leading only"></zds-search>`)}
    ${r("neither",a`<zds-search leading-icon="" label="Neither"></zds-search>`)}
  `)},d={render:()=>{const e=(h,ae)=>a`
      <div class=${h} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:12px;opacity:.7">${ae||"base / light"}</div>
        <div style="display:grid;gap:12px">
          <zds-search trailing-icon="microphone" trailing-label="Search by voice" label="Default"></zds-search>
          <zds-search flavour="gradient" shape="full" label="Gradient"></zds-search>
          <zds-search flavour="ghost" .value=${"Filled ghost"} label="Ghost"></zds-search>
        </div>
      </div>`;return a`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
      ${e("","")}
      ${e("mode-dark","mode-dark")}
      ${e("ext-companion","ext-companion")}
      ${e("ext-companion mode-dark","ext-companion mode-dark")}
    </div>`}};var b,g,u;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(u=(g=p.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var v,z,y,f,$;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:'{\n  render: () => html`<div style="display:grid;gap:16px;max-width:640px">\n    ${labelled("default", html`<zds-search label="Default"></zds-search>`)}\n    ${labelled("block", html`<zds-search block label="Block"></zds-search>`)}\n    ${labelled("default, 200 container", html`<div style="inline-size:200px"><zds-search label="Narrow"></zds-search></div>`)}\n  </div>`\n}',...(y=(z=s.parameters)==null?void 0:z.docs)==null?void 0:y.source},description:{story:"Starts at 280 and narrows to fit its container. `block` fills the container.",...($=(f=s.parameters)==null?void 0:f.docs)==null?void 0:$.description}}};var x,S,k,T,F;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:'{\n  render: () => stack(SIZES.map(s => labelled(s, html`<zds-search size=${s} trailing-icon="microphone" trailing-label="Search by voice" label=${s}></zds-search>`)))\n}',...(k=(S=i.parameters)==null?void 0:S.docs)==null?void 0:k.source},description:{story:"Height, text and icon size move together. Only small reduces the text.",...(F=(T=i.parameters)==null?void 0:T.docs)==null?void 0:F.description}}};var w,E,I,L,D;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:"{\n  render: () => stack(SHAPES.map(s => labelled(s, html`<zds-search shape=${s} label=${s}></zds-search>`)))\n}",...(I=(E=l.parameters)==null?void 0:E.docs)==null?void 0:I.source},description:{story:"Shape changes nothing but the corners. Match the controls around the field.",...(D=(L=l.parameters)==null?void 0:L.docs)==null?void 0:D.description}}};var O,A,B,G,N;o.parameters={...o.parameters,docs:{...(O=o.parameters)==null?void 0:O.docs,source:{originalSource:'{\n  render: () => stack(FLAVOURS.map(f => labelled(f, html`<zds-search flavour=${f} shape="rounded" trailing-icon="microphone" trailing-label="Search by voice" label=${f}></zds-search>`)))\n}',...(B=(A=o.parameters)==null?void 0:A.docs)==null?void 0:B.source},description:{story:"Default in a form, ghost on a surface that already bounds it, gradient for a distinct interaction.",...(N=(G=o.parameters)==null?void 0:G.docs)==null?void 0:N.description}}};var P,C,H,R,U;n.parameters={...n.parameters,docs:{...(P=n.parameters)==null?void 0:P.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${labelled("enabled — hover, Tab, click or type", html`<zds-search trailing-icon="microphone" trailing-label="Search by voice" label="Enabled"></zds-search>`)}\n    ${labelled("filled", html`<zds-search .value=${"Warehouse scanners"} trailing-icon="microphone" trailing-label="Search by voice" label="Filled"></zds-search>`)}\n    ${labelled("disabled", html`<zds-search disabled trailing-icon="microphone" trailing-label="Search by voice" label="Disabled"></zds-search>`)}\n  `)\n}',...(H=(C=n.parameters)==null?void 0:C.docs)==null?void 0:H.source},description:{story:`The State axis follows the field. Rest, filled and disabled are shown;
point at a field (hover), Tab into it (focus), click into it (selected) or
type (typing, which brings the clear control).`,...(U=(R=n.parameters)==null?void 0:R.docs)==null?void 0:U.description}}};var V,W,Z,_,M;t.parameters={...t.parameters,docs:{...(V=t.parameters)==null?void 0:V.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${labelled("both", html`<zds-search trailing-icon="microphone" trailing-label="Search by voice" label="Both"></zds-search>`)}\n    ${labelled("leading only", html`<zds-search label="Leading only"></zds-search>`)}\n    ${labelled("neither", html`<zds-search leading-icon="" label="Neither"></zds-search>`)}\n  `)\n}',...(Z=(W=t.parameters)==null?void 0:W.docs)==null?void 0:Z.source},description:{story:"hasLeading and hasTrailing are the leading-icon and trailing-icon properties.",...(M=(_=t.parameters)==null?void 0:_.docs)==null?void 0:M.description}}};var j,q,J,K,Q;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => {
    const panel = (cls: string, label: string) => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:12px;opacity:.7">\${label || "base / light"}</div>
        <div style="display:grid;gap:12px">
          <zds-search trailing-icon="microphone" trailing-label="Search by voice" label="Default"></zds-search>
          <zds-search flavour="gradient" shape="full" label="Gradient"></zds-search>
          <zds-search flavour="ghost" .value=\${"Filled ghost"} label="Ghost"></zds-search>
        </div>
      </div>\`;
    return html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
      \${panel("", "")}
      \${panel("mode-dark", "mode-dark")}
      \${panel("ext-companion", "ext-companion")}
      \${panel("ext-companion mode-dark", "ext-companion mode-dark")}
    </div>\`;
  }
}`,...(J=(q=d.parameters)==null?void 0:q.docs)==null?void 0:J.source},description:{story:"Theming is a class, at any level. The fields are identical markup in every panel.",...(Q=(K=d.parameters)==null?void 0:K.docs)==null?void 0:Q.description}}};const ue=["Playground","Block","Sizes","Shapes","Flavours","States","LeadingAndTrailing","ThemingCascade"];export{s as Block,o as Flavours,t as LeadingAndTrailing,p as Playground,l as Shapes,i as Sizes,n as States,d as ThemingCascade,ue as __namedExportsOrder,ge as default};
