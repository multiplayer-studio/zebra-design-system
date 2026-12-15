import{b as o}from"./lit-element-D_R2mqmO.js";import"./button-yPeZfqHV.js";import{i as m}from"./icon-names-CnQTetUX.js";import"./property-Dm4jgkQH.js";import"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";const u=["primary","positive","negative","subtle","text","outline-subtle","outline","gradient","text-gradient","contrast","outline-contrast"],te=["small","medium","large"],ae=["sharp","rounded","full"],be={title:"Components/Buttons/Button",component:"zds-button",tags:["autodocs"],argTypes:{flavour:{control:"select",options:u,description:"How much weight the action carries."},size:{control:"inline-radio",options:te},shape:{control:"inline-radio",options:ae},disabled:{control:"boolean"},leadingIcon:{control:"select",options:[null,...m],description:"Any of the 715 glyphs in the icon font."},trailingIcon:{control:"select",options:[null,...m],description:"Any of the 715 glyphs in the icon font."},label:{control:"text"}},args:{flavour:"primary",size:"medium",shape:"rounded",disabled:!1,label:"Button",leadingIcon:null,trailingIcon:null},render:e=>o`
    <zds-button
      flavour=${e.flavour}
      size=${e.size}
      shape=${e.shape}
      ?disabled=${e.disabled}
      leading-icon=${e.leadingIcon??void 0}
      trailing-icon=${e.trailingIcon??void 0}
    >${e.label}</zds-button>
  `},l={},r=e=>o`<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">${e}</div>`,t={render:()=>o`<div style="display:grid;gap:12px">
    ${r(u.map(e=>o`<zds-button flavour=${e} shape="rounded">${e}</zds-button>`))}
  </div>`},a={render:()=>r(te.map(e=>o`<zds-button size=${e} shape="rounded" leading-icon="check-mark">${e}</zds-button>`))},n={render:()=>r(ae.map(e=>o`<zds-button shape=${e}>${e}</zds-button>`))},s={render:()=>r(u.map(e=>o`<zds-button flavour=${e} shape="rounded" disabled>${e}</zds-button>`))},d={render:()=>r(o`
    <zds-button shape="rounded" leading-icon="add">Leading</zds-button>
    <zds-button shape="rounded" trailing-icon="arrow-forward">Trailing</zds-button>
    <zds-button shape="rounded" leading-icon="add" trailing-icon="arrow-forward">Both</zds-button>
  `)},i={parameters:{docs:{description:{story:"The same markup under four different theme scopes, all on one page."}}},render:()=>{const e=(ne,se)=>o`
      <div class=${ne} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">${se||"base / light"}</div>
        ${r(o`
          <zds-button shape="rounded">Primary</zds-button>
          <zds-button flavour="outline" shape="rounded">Outline</zds-button>
          <zds-button flavour="text" shape="rounded">Text</zds-button>
        `)}
      </div>`;return o`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
      ${e("","")}
      ${e("mode-dark","mode-dark")}
      ${e("ext-companion","ext-companion")}
      ${e("ext-companion mode-dark","ext-companion mode-dark")}
    </div>`}},p={render:()=>o`
    <div class="ext-companion" style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default);border-radius:8px">
      <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">ext-companion (outer)</div>
      <zds-button shape="rounded">Inherits companion</zds-button>
      <div class="mode-dark" style="margin-top:12px;padding:16px;background:var(--surface-page);color:var(--foreground-primary);border-radius:8px">
        <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">…mode-dark nested inside it</div>
        <zds-button shape="rounded">Companion, dark</zds-button>
        <div class="mode-light" style="margin-top:12px;padding:16px;background:var(--surface-page);color:var(--foreground-primary);border-radius:8px">
          <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">…switched back to mode-light</div>
          <zds-button shape="rounded">Companion, light</zds-button>
        </div>
      </div>
    </div>`},c={parameters:{docs:{description:{story:"No component involved: a bare <button> styled with the same semantic tokens."}}},render:()=>o`
    <style>
      .demo-btn {
        height: var(--control-sm); padding: var(--space-2xs) var(--space-md);
        border: var(--stroke-base) solid var(--interactive-primary-border-default);
        border-radius: var(--radius-element-sm);
        background: var(--interactive-primary-background-default);
        color: var(--interactive-primary-foreground-default);
        font: 500 var(--label-medium-font-size)/var(--label-medium-line-height) var(--label-medium-font-family);
        cursor: pointer;
      }
    </style>
    ${r(o`
      <button class="demo-btn">Base</button>
      <span class="ext-companion mode-dark" style="padding:8px;background:var(--surface-page)">
        <button class="demo-btn ext-companion mode-dark">ext-companion mode-dark</button>
      </span>
    `)}`};var b,g,v;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(v=(g=l.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var h,y,f,x,z;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:'{\n  render: () => html`<div style="display:grid;gap:12px">\n    ${row(FLAVOURS.map(f => html`<zds-button flavour=${f} shape="rounded">${f}</zds-button>`))}\n  </div>`\n}',...(f=(y=t.parameters)==null?void 0:y.docs)==null?void 0:f.source},description:{story:"Eleven flavours. Use one primary per view; everything else steps down.",...(z=(x=t.parameters)==null?void 0:x.docs)==null?void 0:z.description}}};var k,$,w,S,I;a.parameters={...a.parameters,docs:{...(k=a.parameters)==null?void 0:k.docs,source:{originalSource:'{\n  render: () => row(SIZES.map(s => html`<zds-button size=${s} shape="rounded" leading-icon="check-mark">${s}</zds-button>`))\n}',...(w=($=a.parameters)==null?void 0:$.docs)==null?void 0:w.source},description:{story:"Height, padding, type ramp and icon size move together with size.",...(I=(S=a.parameters)==null?void 0:S.docs)==null?void 0:I.description}}};var T,P,A,C,B;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:"{\n  render: () => row(SHAPES.map(s => html`<zds-button shape=${s}>${s}</zds-button>`))\n}",...(A=(P=n.parameters)==null?void 0:P.docs)==null?void 0:A.source},description:{story:"Match the container. Don't mix shapes inside one group.",...(B=(C=n.parameters)==null?void 0:C.docs)==null?void 0:B.description}}};var E,H,L,N,O;s.parameters={...s.parameters,docs:{...(E=s.parameters)==null?void 0:E.docs,source:{originalSource:'{\n  render: () => row(FLAVOURS.map(f => html`<zds-button flavour=${f} shape="rounded" disabled>${f}</zds-button>`))\n}',...(L=(H=s.parameters)==null?void 0:H.docs)==null?void 0:L.source},description:{story:"No flavour keeps its accent colour when disabled, so they look alike.",...(O=(N=s.parameters)==null?void 0:N.docs)==null?void 0:O.description}}};var F,U,D,R,V;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => row(html\`
    <zds-button shape="rounded" leading-icon="add">Leading</zds-button>
    <zds-button shape="rounded" trailing-icon="arrow-forward">Trailing</zds-button>
    <zds-button shape="rounded" leading-icon="add" trailing-icon="arrow-forward">Both</zds-button>
  \`)
}`,...(D=(U=d.parameters)==null?void 0:U.docs)==null?void 0:D.source},description:{story:"The label is the only content a consumer writes; icons are variant choices.",...(V=(R=d.parameters)==null?void 0:R.docs)==null?void 0:V.description}}};var M,W,Z,_,j;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "The same markup under four different theme scopes, all on one page."
      }
    }
  },
  render: () => {
    const panel = (cls: string, label: string) => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">\${label || "base / light"}</div>
        \${row(html\`
          <zds-button shape="rounded">Primary</zds-button>
          <zds-button flavour="outline" shape="rounded">Outline</zds-button>
          <zds-button flavour="text" shape="rounded">Text</zds-button>
        \`)}
      </div>\`;
    return html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
      \${panel("", "")}
      \${panel("mode-dark", "mode-dark")}
      \${panel("ext-companion", "ext-companion")}
      \${panel("ext-companion mode-dark", "ext-companion mode-dark")}
    </div>\`;
  }
}`,...(Z=(W=i.parameters)==null?void 0:W.docs)==null?void 0:Z.source},description:{story:"Theming is a class, at any level. Each panel below sets `ext-*` / `mode-*`\non its own wrapper — the buttons inside are identical markup and are not\ntold anything about the theme.",...(j=(_=i.parameters)==null?void 0:_.docs)==null?void 0:j.description}}};var q,G,J,K,Q;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => html\`
    <div class="ext-companion" style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default);border-radius:8px">
      <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">ext-companion (outer)</div>
      <zds-button shape="rounded">Inherits companion</zds-button>
      <div class="mode-dark" style="margin-top:12px;padding:16px;background:var(--surface-page);color:var(--foreground-primary);border-radius:8px">
        <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">…mode-dark nested inside it</div>
        <zds-button shape="rounded">Companion, dark</zds-button>
        <div class="mode-light" style="margin-top:12px;padding:16px;background:var(--surface-page);color:var(--foreground-primary);border-radius:8px">
          <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">…switched back to mode-light</div>
          <zds-button shape="rounded">Companion, light</zds-button>
        </div>
      </div>
    </div>\`
}`,...(J=(G=p.parameters)==null?void 0:G.docs)==null?void 0:J.source},description:{story:"A theme scope set on an ancestor reaches every descendant, including into shadow roots.",...(Q=(K=p.parameters)==null?void 0:K.docs)==null?void 0:Q.description}}};var X,Y,ee,oe,re;c.parameters={...c.parameters,docs:{...(X=c.parameters)==null?void 0:X.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "No component involved: a bare <button> styled with the same semantic tokens."
      }
    }
  },
  render: () => html\`
    <style>
      .demo-btn {
        height: var(--control-sm); padding: var(--space-2xs) var(--space-md);
        border: var(--stroke-base) solid var(--interactive-primary-border-default);
        border-radius: var(--radius-element-sm);
        background: var(--interactive-primary-background-default);
        color: var(--interactive-primary-foreground-default);
        font: 500 var(--label-medium-font-size)/var(--label-medium-line-height) var(--label-medium-font-family);
        cursor: pointer;
      }
    </style>
    \${row(html\`
      <button class="demo-btn">Base</button>
      <span class="ext-companion mode-dark" style="padding:8px;background:var(--surface-page)">
        <button class="demo-btn ext-companion mode-dark">ext-companion mode-dark</button>
      </span>
    \`)}\`
}`,...(ee=(Y=c.parameters)==null?void 0:Y.docs)==null?void 0:ee.source},description:{story:"Plain HTML themes identically — the tokens are just CSS variables.",...(re=(oe=c.parameters)==null?void 0:oe.docs)==null?void 0:re.description}}};const ge=["Playground","Flavours","Sizes","Shapes","Disabled","WithIcons","ThemingCascade","NestedScopes","PlainHtml"];export{s as Disabled,t as Flavours,p as NestedScopes,c as PlainHtml,l as Playground,n as Shapes,a as Sizes,i as ThemingCascade,d as WithIcons,ge as __namedExportsOrder,be as default};
