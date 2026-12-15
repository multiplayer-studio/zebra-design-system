import{b as a}from"./lit-element-D_R2mqmO.js";import"./lightbox-bZyaJpAi.js";import"./button-yPeZfqHV.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./query-BApjzB0v.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./icon-button-DyM33cAH.js";import"./button.styles-B-KEXxd9.js";import"./chip-C5ZXw1wG.js";import"./dialog-Bz1l-zyx.js";import"./scrim-BNg1VOTC.js";const d=(e,l,p)=>{const t=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="${l}"/><circle cx="250" cy="60" r="32" fill="#ffd34d"/><path d="M0 240 120 110l70 70 50-50 80 80v30z" fill="${p}"/></svg>`;return{file:new File([t],e,{type:"image/svg+xml"})}},r=[d("Morning-ridge.svg","#bfe0ff","#2f7a4b"),d("Evening-dunes.svg","#ffd9b0","#a3541f"),d("Night-pass.svg","#1d2a4a","#0e1527")],k={file:new File(["zebra"],"Inventory-export.zip",{type:"application/zip"})},Z={title:"Components/Lightbox",component:"zds-lightbox",tags:["autodocs"],parameters:{docs:{description:{component:"A full-size preview over the page: images, videos and PDFs render themselves; anything else shows a drawn file sheet and “no preview”. The toolbar offers open in a new tab, download and close; previous / next page through the items with buttons or arrow keys, sliding a mounted track so nothing reloads, while the stage’s height follows the current frame. Built on the native `<dialog>` with `showModal()`, as `zds-dialog`. `inline` renders the panel in flow, always open, for documentation. Spec: specs/lightbox."}}},argTypes:{shape:{control:"inline-radio",options:["rounded","sharp"]},showOpenInNew:{control:"boolean"},showDownload:{control:"boolean"},showNavigation:{control:"boolean"},animated:{control:"boolean"}},args:{shape:"rounded",showOpenInNew:!0,showDownload:!0,showNavigation:!0,animated:!0}},n={render:e=>a`
    <zds-button
      flavour="primary"
      @click=${l=>{var t;((t=l.target.parentElement)==null?void 0:t.querySelector("zds-lightbox")).show(0)}}
      >Open the lightbox</zds-button
    >
    <zds-lightbox
      shape=${e.shape}
      show-open-in-new=${String(e.showOpenInNew)}
      show-download=${String(e.showDownload)}
      show-navigation=${String(e.showNavigation)}
      animated=${String(e.animated)}
      .items=${r}
    ></zds-lightbox>
  `},o={render:e=>a`
    <div style="display:grid; gap: var(--space-xl); max-inline-size: 800px;">
      <zds-lightbox inline shape=${e.shape} .items=${r} index="1"></zds-lightbox>
      <zds-lightbox inline shape=${e.shape} .items=${[k]}></zds-lightbox>
    </div>
  `},s={render:()=>a`
    <div style="display:grid; gap: var(--space-xl); max-inline-size: 800px;">
      <zds-lightbox inline shape="rounded" .items=${r}></zds-lightbox>
      <zds-lightbox inline shape="sharp" .items=${[k]}></zds-lightbox>
    </div>
  `},i={render:()=>a`
    <zds-lightbox
      inline
      show-open-in-new="false"
      show-download="false"
      show-navigation="false"
      .items=${r}
      style="max-inline-size: 800px;"
    ></zds-lightbox>
  `};var h,g,m,c,w;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: args => html\`
    <zds-button
      flavour="primary"
      @click=\${(e: Event) => {
    const lb = (e.target as HTMLElement).parentElement?.querySelector("zds-lightbox") as ZdsLightbox;
    lb.show(0);
  }}
      >Open the lightbox</zds-button
    >
    <zds-lightbox
      shape=\${args.shape}
      show-open-in-new=\${String(args.showOpenInNew)}
      show-download=\${String(args.showDownload)}
      show-navigation=\${String(args.showNavigation)}
      animated=\${String(args.animated)}
      .items=\${IMAGES}
    ></zds-lightbox>
  \`
}`,...(m=(g=n.parameters)==null?void 0:g.docs)==null?void 0:m.source},description:{story:"Opens over the page from a trigger; arrow keys and the side arrows page through three images.",...(w=(c=n.parameters)==null?void 0:c.docs)==null?void 0:w.description}}};var x,b,v,u,z;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: args => html\`
    <div style="display:grid; gap: var(--space-xl); max-inline-size: 800px;">
      <zds-lightbox inline shape=\${args.shape} .items=\${IMAGES} index="1"></zds-lightbox>
      <zds-lightbox inline shape=\${args.shape} .items=\${[OTHER]}></zds-lightbox>
    </div>
  \`
}`,...(v=(b=o.parameters)==null?void 0:b.docs)==null?void 0:v.source},description:{story:"The panel in flow (`inline`), one specimen per kind.",...(z=(u=o.parameters)==null?void 0:u.docs)==null?void 0:z.description}}};var f,y,$,S,E;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display:grid; gap: var(--space-xl); max-inline-size: 800px;">
      <zds-lightbox inline shape="rounded" .items=\${IMAGES}></zds-lightbox>
      <zds-lightbox inline shape="sharp" .items=\${[OTHER]}></zds-lightbox>
    </div>
  \`
}`,...($=(y=s.parameters)==null?void 0:y.docs)==null?void 0:$.source},description:{story:"Rounded beside sharp, inline.",...(E=(S=s.parameters)==null?void 0:S.docs)==null?void 0:E.description}}};var M,O,I,N,T;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => html\`
    <zds-lightbox
      inline
      show-open-in-new="false"
      show-download="false"
      show-navigation="false"
      .items=\${IMAGES}
      style="max-inline-size: 800px;"
    ></zds-lightbox>
  \`
}`,...(I=(O=i.parameters)==null?void 0:O.docs)==null?void 0:I.source},description:{story:"Every toolbar control hidden, leaving only close.",...(T=(N=i.parameters)==null?void 0:N.docs)==null?void 0:T.description}}};const j=["Playground","Kinds","Shapes","MinimalToolbar"];export{o as Kinds,i as MinimalToolbar,n as Playground,s as Shapes,j as __namedExportsOrder,Z as default};
