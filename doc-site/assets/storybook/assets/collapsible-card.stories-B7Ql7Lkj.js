import{b as d}from"./lit-element-D_R2mqmO.js";import"./collapsible-card-Cx9KEbx5.js";import"./card-image-Djn-HiLl.js";import"./card-footer-DSsyAWH5.js";import"./button-yPeZfqHV.js";import"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./button.styles-B-KEXxd9.js";const J=["sharp","rounded"],K=["default","gradient"],ie={title:"Components/Collapsible Card",component:"zds-collapsible-card",tags:["autodocs"],argTypes:{shape:{control:"inline-radio",options:J},flavor:{control:"inline-radio",options:K},heading:{control:"text"},description:{control:"text"},expanded:{control:"boolean"}},args:{shape:"sharp",flavor:"default",heading:"Heading",description:"Description",expanded:!1},render:e=>d`
    <div style="width:385px">
      <zds-collapsible-card shape=${e.shape} flavor=${e.flavor} heading=${e.heading} description=${e.description} ?expanded=${e.expanded}>
        <zds-card-body>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</zds-card-body>
      </zds-collapsible-card>
    </div>
  `},p=e=>d`<div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">${e}</div>`,n={},s={render:()=>p([!1,!0].map(e=>d`
      <div style="width:300px">
        <zds-collapsible-card heading="Heading" description="Description" ?expanded=${e}>
          <zds-card-body>Body content, revealed only while expanded.</zds-card-body>
        </zds-collapsible-card>
      </div>
    `))},r={render:()=>d`
    <div style="width:300px">
      <zds-collapsible-card heading="Heading, no description" expanded>
        <zds-card-body>Description omitted entirely — not just hidden.</zds-card-body>
      </zds-collapsible-card>
    </div>
  `},a={render:()=>p(K.map(e=>d`
      <div style="width:300px">
        <zds-collapsible-card heading="Heading" description="Description" flavor=${e} expanded>
          <zds-card-body>${e}</zds-card-body>
        </zds-collapsible-card>
      </div>
    `))},c={render:()=>p(J.map(e=>d`
      <div style="width:300px">
        <zds-collapsible-card heading="Heading" description="Description" shape=${e} expanded>
          <zds-card-body>${e}</zds-card-body>
        </zds-collapsible-card>
      </div>
    `))},o={render:()=>d`
    <div style="width:320px">
      <zds-collapsible-card
        heading="Listened"
        description="Watch the console"
        @toggle=${e=>console.log("toggle",e.detail)}
      >
        <zds-card-body>Open devtools to see the toggle event fire.</zds-card-body>
      </zds-collapsible-card>
    </div>
  `},i={render:()=>d`
    <div style="width:320px">
      <zds-collapsible-card heading="Heading" description="Description" expanded>
        <zds-card-body>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</zds-card-body>
        <zds-card-image src="https://picsum.photos/seed/zds-collapsible/600/240" alt=""></zds-card-image>
        <zds-card-footer><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-collapsible-card>
    </div>
  `},t={render:()=>{const e=(M,Q)=>d`
      <div class=${M} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">${Q||"base / light"}</div>
        <div style="width:260px">
          <zds-collapsible-card heading="Heading" description="Description" expanded>
            <zds-card-body>Themed via ancestor class</zds-card-body>
          </zds-collapsible-card>
        </div>
      </div>`;return d`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
      ${e("","")}
      ${e("mode-dark","mode-dark")}
      ${e("ext-companion","ext-companion")}
    </div>`}};var l,m,g;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(g=(m=n.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var h,y,b,u,v;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => row([false, true].map(expanded => html\`
      <div style="width:300px">
        <zds-collapsible-card heading="Heading" description="Description" ?expanded=\${expanded}>
          <zds-card-body>Body content, revealed only while expanded.</zds-card-body>
        </zds-collapsible-card>
      </div>
    \`))
}`,...(b=(y=s.parameters)==null?void 0:y.docs)==null?void 0:b.source},description:{story:"Collapsed shows the header alone; expanded reveals the body — roughly tripling the card's height.",...(v=(u=s.parameters)==null?void 0:u.docs)==null?void 0:v.description}}};var z,x,f,$,w;r.parameters={...r.parameters,docs:{...(z=r.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => html\`
    <div style="width:300px">
      <zds-collapsible-card heading="Heading, no description" expanded>
        <zds-card-body>Description omitted entirely — not just hidden.</zds-card-body>
      </zds-collapsible-card>
    </div>
  \`
}`,...(f=(x=r.parameters)==null?void 0:x.docs)==null?void 0:f.source},description:{story:"Figma's header has a real showDescription toggle; this element derives it from whether `description` is set.",...(w=($=r.parameters)==null?void 0:$.docs)==null?void 0:w.description}}};var S,D,H,L,T;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => row(FLAVORS.map(flavor => html\`
      <div style="width:300px">
        <zds-collapsible-card heading="Heading" description="Description" flavor=\${flavor} expanded>
          <zds-card-body>\${flavor}</zds-card-body>
        </zds-collapsible-card>
      </div>
    \`))
}`,...(H=(D=a.parameters)==null?void 0:D.docs)==null?void 0:H.source},description:{story:"Use gradient for at most one card in a group — it exists to single one out.",...(T=(L=a.parameters)==null?void 0:L.docs)==null?void 0:T.description}}};var C,F,k;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => row(SHAPES.map(shape => html\`
      <div style="width:300px">
        <zds-collapsible-card heading="Heading" description="Description" shape=\${shape} expanded>
          <zds-card-body>\${shape}</zds-card-body>
        </zds-collapsible-card>
      </div>
    \`))
}`,...(k=(F=c.parameters)==null?void 0:F.docs)==null?void 0:k.source}}};var A,O,B,E,P;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => html\`
    <div style="width:320px">
      <zds-collapsible-card
        heading="Listened"
        description="Watch the console"
        @toggle=\${(e: CustomEvent) => console.log("toggle", e.detail)}
      >
        <zds-card-body>Open devtools to see the toggle event fire.</zds-card-body>
      </zds-collapsible-card>
    </div>
  \`
}`,...(B=(O=o.parameters)==null?void 0:O.docs)==null?void 0:B.source},description:{story:"Listen for `toggle` to sync external state, or set `expanded` imperatively to drive it.",...(P=(E=o.parameters)==null?void 0:E.docs)==null?void 0:P.description}}};var W,j,I,N,R;i.parameters={...i.parameters,docs:{...(W=i.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => html\`
    <div style="width:320px">
      <zds-collapsible-card heading="Heading" description="Description" expanded>
        <zds-card-body>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</zds-card-body>
        <zds-card-image src="https://picsum.photos/seed/zds-collapsible/600/240" alt=""></zds-card-image>
        <zds-card-footer><zds-button flavour="primary">Button</zds-button></zds-card-footer>
      </zds-collapsible-card>
    </div>
  \`
}`,...(I=(j=i.parameters)==null?void 0:j.docs)==null?void 0:I.source},description:{story:"A media body, filled only in the expanded variant — matching the spec's own per-variant body storage.",...(R=(N=i.parameters)==null?void 0:N.docs)==null?void 0:R.description}}};var V,_,U,q,G;t.parameters={...t.parameters,docs:{...(V=t.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => {
    const panel = (cls: string, label: string) => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">\${label || "base / light"}</div>
        <div style="width:260px">
          <zds-collapsible-card heading="Heading" description="Description" expanded>
            <zds-card-body>Themed via ancestor class</zds-card-body>
          </zds-collapsible-card>
        </div>
      </div>\`;
    return html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
      \${panel("", "")}
      \${panel("mode-dark", "mode-dark")}
      \${panel("ext-companion", "ext-companion")}
    </div>\`;
  }
}`,...(U=(_=t.parameters)==null?void 0:_.docs)==null?void 0:U.source},description:{story:"Theming is a class, at any level, cascading to everything inside.",...(G=(q=t.parameters)==null?void 0:q.docs)==null?void 0:G.description}}};const te=["Playground","States","NoDescription","Flavors","Shapes","ListenForToggle","WithImage","ThemingCascade"];export{a as Flavors,o as ListenForToggle,r as NoDescription,n as Playground,c as Shapes,s as States,t as ThemingCascade,i as WithImage,te as __namedExportsOrder,ie as default};
