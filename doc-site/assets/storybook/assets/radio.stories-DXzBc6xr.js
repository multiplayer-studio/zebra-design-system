import{b as a}from"./lit-element-D_R2mqmO.js";import"./radio-C7yQAq6P.js";import"./property-Dm4jgkQH.js";const N=["large","small"],W={title:"Components/Form/Radio",component:"zds-radio",tags:["autodocs"],parameters:{docs:{description:{component:"Always used inside <zds-radio-group>, which owns the value, the form name and the keyboard model (one tab stop, arrow keys)."}}},argTypes:{size:{control:"inline-radio",options:N},disabled:{control:"boolean"},label:{control:"text"}},args:{size:"large",disabled:!1,label:"Option"},render:e=>a`
    <zds-radio-group value="a" label="Playground" name="playground">
      ${["a","b","c"].map(r=>a`<zds-radio value=${r} size=${e.size} ?disabled=${e.disabled}>${e.label} ${r.toUpperCase()}</zds-radio>`)}
    </zds-radio-group>
  `},l={},p=e=>a`<span style="font:500 12px/1.4 system-ui;opacity:.7">${e}</span>`,P=e=>a`<div style="display:grid;grid-template-columns:repeat(2,auto);gap:8px 32px;justify-content:start;align-items:center">${e}</div>`,n="flex-direction:row",d={render:()=>P(N.map(e=>a`
    ${p(e)}
    <zds-radio-group value="on" label=${e} style=${n}>
      <zds-radio size=${e} value="on">Checked</zds-radio>
      <zds-radio size=${e} value="off">Unchecked</zds-radio>
    </zds-radio-group>`))},o={render:()=>P(a`
    ${p("enabled")}
    <zds-radio-group value="on" label="Enabled" style=${n}>
      <zds-radio value="on">Checked</zds-radio>
      <zds-radio value="off">Unchecked</zds-radio>
    </zds-radio-group>
    ${p("disabled")}
    <zds-radio-group value="on" label="Disabled" disabled style=${n}>
      <zds-radio value="on">Checked</zds-radio>
      <zds-radio value="off">Unchecked</zds-radio>
    </zds-radio-group>
    ${p("one option disabled")}
    <zds-radio-group value="a" label="Mixed" style=${n}>
      <zds-radio value="a">Available</zds-radio>
      <zds-radio value="b" disabled>Sold out</zds-radio>
    </zds-radio-group>
  `)},s={render:()=>a`
    <zds-radio-group value="a" label="Rating" style=${n}>
      ${["a","b","c","d","e"].map((e,r)=>a`<zds-radio value=${e} aria-label=${`${r+1} stars`}></zds-radio>`)}
    </zds-radio-group>`},i={render:()=>a`
    <form
      style="display:grid;gap:12px;font:14px/1.4 system-ui;color:var(--foreground-primary)"
      @submit=${e=>{e.preventDefault();const r=e.currentTarget;r.querySelector("output").textContent=JSON.stringify(Object.fromEntries(new FormData(r)))}}
    >
      <zds-radio-group name="shipping" value="standard" label="Shipping">
        <zds-radio value="standard">Standard</zds-radio>
        <zds-radio value="express">Express</zds-radio>
        <zds-radio value="pickup">Store pickup</zds-radio>
      </zds-radio-group>
      <div style="display:flex;gap:8px"><button type="submit">Submit</button><button type="reset">Reset</button></div>
      <output></output>
    </form>`},t={render:()=>a`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(e=>a`
      <div class=${e} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">${e||"base / light"}</div>
        <zds-radio-group value="a" label=${e||"base"}>
          <zds-radio value="a">Checked</zds-radio>
          <zds-radio value="b">Unchecked</zds-radio>
          <zds-radio value="c" disabled>Disabled</zds-radio>
        </zds-radio-group>
      </div>`)}
  </div>`};var u,c,m;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(m=(c=l.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var z,b,g,v,y;d.parameters={...d.parameters,docs:{...(z=d.parameters)==null?void 0:z.docs,source:{originalSource:'{\n  render: () => grid(SIZES.map(s => html`\n    ${caption(s)}\n    <zds-radio-group value="on" label=${s} style=${row}>\n      <zds-radio size=${s} value="on">Checked</zds-radio>\n      <zds-radio size=${s} value="off">Unchecked</zds-radio>\n    </zds-radio-group>`))\n}',...(g=(b=d.parameters)==null?void 0:b.docs)==null?void 0:g.source},description:{story:"The ring changes size; the 40 by 40 touch target and the label's type do not.",...(y=(v=d.parameters)==null?void 0:v.docs)==null?void 0:y.description}}};var h,f,$,x,k;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => grid(html\`
    \${caption("enabled")}
    <zds-radio-group value="on" label="Enabled" style=\${row}>
      <zds-radio value="on">Checked</zds-radio>
      <zds-radio value="off">Unchecked</zds-radio>
    </zds-radio-group>
    \${caption("disabled")}
    <zds-radio-group value="on" label="Disabled" disabled style=\${row}>
      <zds-radio value="on">Checked</zds-radio>
      <zds-radio value="off">Unchecked</zds-radio>
    </zds-radio-group>
    \${caption("one option disabled")}
    <zds-radio-group value="a" label="Mixed" style=\${row}>
      <zds-radio value="a">Available</zds-radio>
      <zds-radio value="b" disabled>Sold out</zds-radio>
    </zds-radio-group>
  \`)
}`,...($=(f=o.parameters)==null?void 0:f.docs)==null?void 0:$.source},description:{story:`Checked and unchecked, enabled and disabled. Hover a row, or Tab into the
first group and use the arrow keys, for the interactive states. A disabled
option shows whether it is chosen (spec blocker: Figma ships only an
unchecked disabled variant, drawn with the dot).`,...(k=(x=o.parameters)==null?void 0:x.docs)==null?void 0:k.description}}};var S,w,C,E,T;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:'{\n  render: () => html`\n    <zds-radio-group value="a" label="Rating" style=${row}>\n      ${["a", "b", "c", "d", "e"].map((v, i) => html`<zds-radio value=${v} aria-label=${`${i + 1} stars`}></zds-radio>`)}\n    </zds-radio-group>`\n}',...(C=(w=s.parameters)==null?void 0:w.docs)==null?void 0:C.source},description:{story:"hasLabel = false: the control alone, at its 40 by 40 target. Name it another way.",...(T=(E=s.parameters)==null?void 0:E.docs)==null?void 0:T.description}}};var U,D,F,A,O;i.parameters={...i.parameters,docs:{...(U=i.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => html\`
    <form
      style="display:grid;gap:12px;font:14px/1.4 system-ui;color:var(--foreground-primary)"
      @submit=\${(e: SubmitEvent) => {
    e.preventDefault();
    const f = e.currentTarget as HTMLFormElement;
    f.querySelector("output")!.textContent = JSON.stringify(Object.fromEntries(new FormData(f)));
  }}
    >
      <zds-radio-group name="shipping" value="standard" label="Shipping">
        <zds-radio value="standard">Standard</zds-radio>
        <zds-radio value="express">Express</zds-radio>
        <zds-radio value="pickup">Store pickup</zds-radio>
      </zds-radio-group>
      <div style="display:flex;gap:8px"><button type="submit">Submit</button><button type="reset">Reset</button></div>
      <output></output>
    </form>\`
}`,...(F=(D=i.parameters)==null?void 0:D.docs)==null?void 0:F.source},description:{story:"Inside a form: the group submits the chosen value under its name; Reset restores it.",...(O=(A=i.parameters)==null?void 0:A.docs)==null?void 0:O.description}}};var R,I,L,j,M;t.parameters={...t.parameters,docs:{...(R=t.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">\${cls || "base / light"}</div>
        <zds-radio-group value="a" label=\${cls || "base"}>
          <zds-radio value="a">Checked</zds-radio>
          <zds-radio value="b">Unchecked</zds-radio>
          <zds-radio value="c" disabled>Disabled</zds-radio>
        </zds-radio-group>
      </div>\`)}
  </div>\`
}`,...(L=(I=t.parameters)==null?void 0:I.docs)==null?void 0:L.source},description:{story:"Theming is a class, at any level.",...(M=(j=t.parameters)==null?void 0:j.docs)==null?void 0:M.description}}};const Z=["Playground","Sizes","States","WithoutLabel","InAForm","ThemingCascade"];export{i as InAForm,l as Playground,d as Sizes,o as States,t as ThemingCascade,s as WithoutLabel,Z as __namedExportsOrder,W as default};
