import{b as a}from"./lit-element-D_R2mqmO.js";import"./card-Dg3MuFvF.js";import"./card-heading-B9ej7Cl2.js";import"./card-image-Djn-HiLl.js";import"./card-footer-DSsyAWH5.js";import"./avatar-8oBMecke.js";import"./button-yPeZfqHV.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./codepoints-DpncRXOs.js";import"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";const G=["sharp","rounded"],_="https://picsum.photos/seed/zds-card/600/300",Z={title:"Components/Card",component:"zds-card",tags:["autodocs"],argTypes:{shape:{control:"inline-radio",options:G},hasHeader:{control:"boolean"},hasFooter:{control:"boolean"}},args:{shape:"sharp",hasHeader:!0,hasFooter:!0},render:d=>a`
    <div style="width:330px">
      <zds-card shape=${d.shape} ?has-header=${d.hasHeader} ?has-footer=${d.hasFooter}>
        <zds-card-heading slot="header" heading="Heading" subheading="Subheading">
          <zds-avatar slot="leading" size="small" type="initials" initials="AA" .showClose=${!1} .showStatus=${!1}></zds-avatar>
        </zds-card-heading>
        <zds-card-body>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</zds-card-body>
        <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-card>
    </div>
  `},i=d=>a`<div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">${d}</div>`,n={},r={render:()=>i(G.map(d=>a`
      <div style="width:280px">
        <zds-card shape=${d}>
          <zds-card-heading slot="header" heading="Heading" subheading="Subheading"></zds-card-heading>
          <zds-card-body>${d}</zds-card-body>
          <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
        </zds-card>
      </div>
    `))},e={render:()=>i(a`
    <div style="width:260px">
      <zds-card>
        <zds-card-heading slot="header" heading="Both slots"></zds-card-heading>
        <zds-card-body>has-header + has-footer</zds-card-body>
        <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-card>
    </div>
    <div style="width:260px">
      <zds-card .hasFooter=${!1}>
        <zds-card-heading slot="header" heading="No footer"></zds-card-heading>
        <zds-card-body>has-footer=false</zds-card-body>
      </zds-card>
    </div>
    <div style="width:260px">
      <zds-card .hasHeader=${!1}>
        <zds-card-body>has-header=false — media-led cards want this, so the image meets the top edge.</zds-card-body>
        <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-card>
    </div>
  `)},s={render:()=>i(a`
    <div style="width:260px">
      <zds-card>
        <zds-card-heading slot="header" heading="One action"></zds-card-heading>
        <zds-card-body>actions = 1</zds-card-body>
        <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-card>
    </div>
    <div style="width:260px">
      <zds-card>
        <zds-card-heading slot="header" heading="Two actions"></zds-card-heading>
        <zds-card-body>actions = 2</zds-card-body>
        <zds-card-footer slot="footer">
          <zds-button flavour="outline">Cancel</zds-button>
          <zds-button flavour="primary">Button</zds-button>
        </zds-card-footer>
      </zds-card>
    </div>
  `)},o={render:()=>a`
    <div style="width:300px">
      <zds-card .hasHeader=${!1}>
        <zds-card-image src=${_} alt=""></zds-card-image>
        <zds-card-body>
          <zds-card-heading heading="Media card" subheading="A second heading inside the body"></zds-card-heading>
        </zds-card-body>
        <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-card>
    </div>
  `},t={render:()=>{const d=(N,W)=>a`
      <div class=${N} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">${W||"base / light"}</div>
        <div style="width:240px">
          <zds-card>
            <zds-card-heading slot="header" heading="Heading"></zds-card-heading>
            <zds-card-body>Themed via ancestor class</zds-card-body>
            <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
          </zds-card>
        </div>
      </div>`;return a`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
      ${d("","")}
      ${d("mode-dark","mode-dark")}
      ${d("ext-companion","ext-companion")}
    </div>`}};var c,z,h;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(h=(z=n.parameters)==null?void 0:z.docs)==null?void 0:h.source}}};var l,p,u,m,g;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => row(SHAPES.map(shape => html\`
      <div style="width:280px">
        <zds-card shape=\${shape}>
          <zds-card-heading slot="header" heading="Heading" subheading="Subheading"></zds-card-heading>
          <zds-card-body>\${shape}</zds-card-body>
          <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
        </zds-card>
      </div>
    \`))
}`,...(u=(p=r.parameters)==null?void 0:p.docs)==null?void 0:u.source},description:{story:"Square or softened corners; content clips to whichever is chosen.",...(g=(m=r.parameters)==null?void 0:m.docs)==null?void 0:g.description}}};var f,y,b,v,x;e.parameters={...e.parameters,docs:{...(f=e.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => row(html\`
    <div style="width:260px">
      <zds-card>
        <zds-card-heading slot="header" heading="Both slots"></zds-card-heading>
        <zds-card-body>has-header + has-footer</zds-card-body>
        <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-card>
    </div>
    <div style="width:260px">
      <zds-card .hasFooter=\${false}>
        <zds-card-heading slot="header" heading="No footer"></zds-card-heading>
        <zds-card-body>has-footer=false</zds-card-body>
      </zds-card>
    </div>
    <div style="width:260px">
      <zds-card .hasHeader=\${false}>
        <zds-card-body>has-header=false — media-led cards want this, so the image meets the top edge.</zds-card-body>
        <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-card>
    </div>
  \`)
}`,...(b=(y=e.parameters)==null?void 0:y.docs)==null?void 0:b.source},description:{story:"Header and footer can each be switched off; the body slot has no toggle.",...(x=(v=e.parameters)==null?void 0:v.docs)==null?void 0:x.description}}};var w,$,B,H,S;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => row(html\`
    <div style="width:260px">
      <zds-card>
        <zds-card-heading slot="header" heading="One action"></zds-card-heading>
        <zds-card-body>actions = 1</zds-card-body>
        <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-card>
    </div>
    <div style="width:260px">
      <zds-card>
        <zds-card-heading slot="header" heading="Two actions"></zds-card-heading>
        <zds-card-body>actions = 2</zds-card-body>
        <zds-card-footer slot="footer">
          <zds-button flavour="outline">Cancel</zds-button>
          <zds-button flavour="primary">Button</zds-button>
        </zds-card-footer>
      </zds-card>
    </div>
  \`)
}`,...(B=($=s.parameters)==null?void 0:$.docs)==null?void 0:B.source},description:{story:"One action fills the width; two share the row with a gap.",...(S=(H=s.parameters)==null?void 0:H.docs)==null?void 0:S.description}}};var A,T,F,C,k;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => html\`
    <div style="width:300px">
      <zds-card .hasHeader=\${false}>
        <zds-card-image src=\${IMAGE} alt=""></zds-card-image>
        <zds-card-body>
          <zds-card-heading heading="Media card" subheading="A second heading inside the body"></zds-card-heading>
        </zds-card-body>
        <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-card>
    </div>
  \`
}`,...(F=(T=o.parameters)==null?void 0:T.docs)==null?void 0:F.source},description:{story:"A media-led card: no header, an image leading the body.",...(k=(C=o.parameters)==null?void 0:C.docs)==null?void 0:k.description}}};var E,I,M,O,P;t.parameters={...t.parameters,docs:{...(E=t.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => {
    const panel = (cls: string, label: string) => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">\${label || "base / light"}</div>
        <div style="width:240px">
          <zds-card>
            <zds-card-heading slot="header" heading="Heading"></zds-card-heading>
            <zds-card-body>Themed via ancestor class</zds-card-body>
            <zds-card-footer slot="footer"><zds-button flavour="primary">Button</zds-button></zds-card-footer>
          </zds-card>
        </div>
      </div>\`;
    return html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
      \${panel("", "")}
      \${panel("mode-dark", "mode-dark")}
      \${panel("ext-companion", "ext-companion")}
    </div>\`;
  }
}`,...(M=(I=t.parameters)==null?void 0:I.docs)==null?void 0:M.source},description:{story:"Theming is a class, at any level, cascading to everything inside.",...(P=(O=t.parameters)==null?void 0:O.docs)==null?void 0:P.description}}};const dd=["Playground","Shapes","HeaderAndFooterToggles","FooterActions","WithImage","ThemingCascade"];export{s as FooterActions,e as HeaderAndFooterToggles,n as Playground,r as Shapes,t as ThemingCascade,o as WithImage,dd as __namedExportsOrder,Z as default};
