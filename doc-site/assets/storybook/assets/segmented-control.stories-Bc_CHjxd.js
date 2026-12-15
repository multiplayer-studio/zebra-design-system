import{b as t}from"./lit-element-D_R2mqmO.js";import"./segmented-control-ewZSqe1_.js";import"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";const o=[{value:"day",label:"Day",icon:"calendar-day"},{value:"week",label:"Week",icon:"calendar-weekly"},{value:"month",label:"Month",icon:"calendar-monthly"}],c=[{value:"list",label:"List view",icon:"list"},{value:"grid",label:"Grid view",icon:"grid-view"},{value:"map",label:"Map view",icon:"map"}],v=[...c.slice(0,2),{value:"table",label:"Table"}],p=e=>t`<div style="display:grid;gap:16px;justify-items:start">${e}</div>`,n=e=>t`<div style="font:500 12px/1.4 system-ui;opacity:.7">${e}</div>`,te={title:"Components/Segmented Control",component:"zds-segmented-control",tags:["autodocs"],argTypes:{shape:{control:"inline-radio",options:["rounded","sharp","full"]},inverse:{control:"boolean"},flavour:{control:"inline-radio",options:["default","text-only","icon-only"]}},args:{value:"day",shape:"rounded",inverse:!1,flavour:"default",disabled:!1,label:"Calendar range"},render:e=>t`<zds-segmented-control .options=${o} value=${e.value} shape=${e.shape} ?inverse=${e.inverse} flavour=${e.flavour} ?disabled=${e.disabled} label=${e.label}></zds-segmented-control>`},m={},a={render:()=>p(["rounded","sharp","full"].map(e=>t`${n(e)}<zds-segmented-control label="Calendar range, ${e}" shape=${e} .options=${o} value="day"></zds-segmented-control>`))},s={render:()=>p(t`
    ${["rounded","sharp","full"].map(e=>t`${n(`inverse, ${e}`)}<zds-segmented-control label="Calendar range, ${e}" inverse shape=${e} .options=${o} value="week"></zds-segmented-control>`)}
    ${n("inverse, icon-only")}<zds-segmented-control label="Layout" inverse .options=${c} flavour="icon-only"></zds-segmented-control>
    ${n("inverse, disabled")}<zds-segmented-control label="Calendar range" inverse .options=${o} value="week" disabled></zds-segmented-control>`)},r={render:()=>p(t`
    ${n("default (icon + label)")}<zds-segmented-control label="Calendar range" .options=${o}></zds-segmented-control>
    ${n("text-only")}<zds-segmented-control label="Calendar range" .options=${o} flavour="text-only"></zds-segmented-control>
    ${n("icon-only")}<zds-segmented-control label="Layout" .options=${c} flavour="icon-only"></zds-segmented-control>
    ${n("default, mixed (one option without an icon)")}<zds-segmented-control label="Layout" .options=${v}></zds-segmented-control>
    ${n("icon-only, mixed (one option without an icon)")}<zds-segmented-control label="Layout" .options=${v} flavour="icon-only"></zds-segmented-control>`)},l={render:()=>p(t`
    <zds-segmented-control label="Calendar range" .options=${o} value="week"
      @zds-value-change=${e=>{const u=e.target.nextElementSibling;u&&(u.textContent=`value: ${e.detail.value}`)}}></zds-segmented-control>
    <div style="font:500 12px/1.4 system-ui;opacity:.7">value: week</div>`)},d={render:()=>p(t`
    ${n("one option")}<zds-segmented-control label="Calendar range" .options=${[...o.slice(0,2),{...o[2],disabled:!0}]}></zds-segmented-control>
    ${n("value names the disabled option: falls back to Day")}<zds-segmented-control label="Calendar range" .options=${[...o.slice(0,2),{...o[2],disabled:!0}]} value="month"></zds-segmented-control>
    ${n("whole control")}<zds-segmented-control label="Calendar range" .options=${o} value="week" disabled></zds-segmented-control>`)},i={render:()=>t`<div dir="rtl" style="display:grid;gap:16px;justify-items:start">
    <zds-segmented-control label="Calendar range" .options=${o} value="week"></zds-segmented-control>
    <zds-segmented-control label="Calendar range" .options=${o} flavour="text-only" shape="sharp"></zds-segmented-control>
  </div>`},g={render:()=>t`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(e=>t`
      <div class=${e} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px;justify-items:start">
        ${n(e||"base / light")}
        <zds-segmented-control label="Calendar range" .options=${o}></zds-segmented-control>
        <zds-segmented-control label="Calendar range" .options=${o} flavour="text-only" shape="sharp" value="week"></zds-segmented-control>
        <zds-segmented-control label="Layout" .options=${[...c.slice(0,2),{...c[2],disabled:!0}]} flavour="icon-only"></zds-segmented-control>
        <zds-segmented-control label="Calendar range" .options=${o} inverse shape="full" value="week"></zds-segmented-control>
      </div>`)}
  </div>`};var b,h,y;m.parameters={...m.parameters,docs:{...(b=m.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(y=(h=m.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var $,z,f,k,w;a.parameters={...a.parameters,docs:{...($=a.parameters)==null?void 0:$.docs,source:{originalSource:'{\n  render: () => stack((["rounded", "sharp", "full"] as const).map(s => html`${cap(s)}<zds-segmented-control label="Calendar range, ${s}" shape=${s} .options=${VIEWS} value="day"></zds-segmented-control>`))\n}',...(f=(z=a.parameters)==null?void 0:z.docs)==null?void 0:f.source},description:{story:"Spec \\`shape\\`: the track, every segment and the active indicator follow it. The icons stay in the rounded family either way, as Figma pins them.",...(w=(k=a.parameters)==null?void 0:k.docs)==null?void 0:w.description}}};var x,S,C,E,I;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${(["rounded", "sharp", "full"] as const).map(s => html`${cap(`inverse, ${s}`)}<zds-segmented-control label="Calendar range, ${s}" inverse shape=${s} .options=${VIEWS} value="week"></zds-segmented-control>`)}\n    ${cap("inverse, icon-only")}<zds-segmented-control label="Layout" inverse .options=${LAYOUT} flavour="icon-only"></zds-segmented-control>\n    ${cap("inverse, disabled")}<zds-segmented-control label="Calendar range" inverse .options=${VIEWS} value="week" disabled></zds-segmented-control>`)\n}',...(C=(S=s.parameters)==null?void 0:S.docs)==null?void 0:C.source},description:{story:"Spec Flavour=inverse: a dark chosen segment on a lighter, bordered track, for stronger emphasis. Shown in each shape, and with a disabled chosen option.",...(I=(E=s.parameters)==null?void 0:E.docs)==null?void 0:I.description}}};var L,W,V,T,A;r.parameters={...r.parameters,docs:{...(L=r.parameters)==null?void 0:L.docs,source:{originalSource:'{\n  render: () => stack(html`\n    ${cap("default (icon + label)")}<zds-segmented-control label="Calendar range" .options=${VIEWS}></zds-segmented-control>\n    ${cap("text-only")}<zds-segmented-control label="Calendar range" .options=${VIEWS} flavour="text-only"></zds-segmented-control>\n    ${cap("icon-only")}<zds-segmented-control label="Layout" .options=${LAYOUT} flavour="icon-only"></zds-segmented-control>\n    ${cap("default, mixed (one option without an icon)")}<zds-segmented-control label="Layout" .options=${MIXED}></zds-segmented-control>\n    ${cap("icon-only, mixed (one option without an icon)")}<zds-segmented-control label="Layout" .options=${MIXED} flavour="icon-only"></zds-segmented-control>`)\n}',...(V=(W=r.parameters)==null?void 0:W.docs)==null?void 0:V.source},description:{story:`\\\`flavour\\\`, one per control. default: icon + label. text-only: labels, icons
hidden even though these options have them. icon-only: icons, labels become
accessible names and tooltips. An option without an icon shows its label in
default and icon-only alike (the "mixed" rows).`,...(A=(T=r.parameters)==null?void 0:T.docs)==null?void 0:A.description}}};var D,O,M,j,U;l.parameters={...l.parameters,docs:{...(D=l.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => stack(html\`
    <zds-segmented-control label="Calendar range" .options=\${VIEWS} value="week"
      @zds-value-change=\${(e: CustomEvent<{
    value: string;
  }>) => {
    const out = (e.target as HTMLElement).nextElementSibling;
    if (out) out.textContent = \`value: \${e.detail.value}\`;
  }}></zds-segmented-control>
    <div style="font:500 12px/1.4 system-ui;opacity:.7">value: week</div>\`)
}`,...(M=(O=l.parameters)==null?void 0:O.docs)==null?void 0:M.source},description:{story:"Segment state: one indicator on the track slides (250ms on Switch's spring curve, matching Switch) to the chosen segment. Hover, press and keyboard focus (Tab, then arrow keys) come from interaction.",...(U=(j=l.parameters)==null?void 0:j.docs)==null?void 0:U.description}}};var Y,F,R,X,H;d.parameters={...d.parameters,docs:{...(Y=d.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: () => stack(html\`
    \${cap("one option")}<zds-segmented-control label="Calendar range" .options=\${[...VIEWS.slice(0, 2), {
    ...VIEWS[2]!,
    disabled: true
  }]}></zds-segmented-control>
    \${cap("value names the disabled option: falls back to Day")}<zds-segmented-control label="Calendar range" .options=\${[...VIEWS.slice(0, 2), {
    ...VIEWS[2]!,
    disabled: true
  }]} value="month"></zds-segmented-control>
    \${cap("whole control")}<zds-segmented-control label="Calendar range" .options=\${VIEWS} value="week" disabled></zds-segmented-control>\`)
}`,...(R=(F=d.parameters)==null?void 0:F.docs)==null?void 0:R.source},description:{story:`One option locked, or the whole control. A disabled control keeps its
indicator on the chosen option. A value naming a disabled (or unknown)
option falls back to the first enabled one: one is always chosen.`,...(H=(X=d.parameters)==null?void 0:X.docs)==null?void 0:H.description}}};var P,_,G,q,B;i.parameters={...i.parameters,docs:{...(P=i.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => html\`<div dir="rtl" style="display:grid;gap:16px;justify-items:start">
    <zds-segmented-control label="Calendar range" .options=\${VIEWS} value="week"></zds-segmented-control>
    <zds-segmented-control label="Calendar range" .options=\${VIEWS} flavour="text-only" shape="sharp"></zds-segmented-control>
  </div>\`
}`,...(G=(_=i.parameters)==null?void 0:_.docs)==null?void 0:G.source},description:{story:"Right to left: arrow keys follow reading order and the indicator slides over the mirrored row.",...(B=(q=i.parameters)==null?void 0:q.docs)==null?void 0:B.description}}};var J,K,N;g.parameters={...g.parameters,docs:{...(J=g.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`
      <div class=\${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px;justify-items:start">
        \${cap(cls || "base / light")}
        <zds-segmented-control label="Calendar range" .options=\${VIEWS}></zds-segmented-control>
        <zds-segmented-control label="Calendar range" .options=\${VIEWS} flavour="text-only" shape="sharp" value="week"></zds-segmented-control>
        <zds-segmented-control label="Layout" .options=\${[...LAYOUT.slice(0, 2), {
    ...LAYOUT[2]!,
    disabled: true
  }]} flavour="icon-only"></zds-segmented-control>
        <zds-segmented-control label="Calendar range" .options=\${VIEWS} inverse shape="full" value="week"></zds-segmented-control>
      </div>\`)}
  </div>\`
}`,...(N=(K=g.parameters)==null?void 0:K.docs)==null?void 0:N.source}}};const ae=["Playground","Shape","Inverse","Flavour","State","Disabled","RightToLeft","ThemingCascade"];export{d as Disabled,r as Flavour,s as Inverse,m as Playground,i as RightToLeft,a as Shape,l as State,g as ThemingCascade,ae as __namedExportsOrder,te as default};
