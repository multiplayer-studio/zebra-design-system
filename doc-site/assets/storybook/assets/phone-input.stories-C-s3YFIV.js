import{b as d,w as oe}from"./lit-element-D_R2mqmO.js";import{P as Y}from"./phone-input-Cd77ipOA.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./query-BApjzB0v.js";import"./input.styles-nazep46r.js";import"./input-hint-DIWbuqdv.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./dropdown-DzDWKDKf.js";import"./dropdown-menu-nKUJTqTN.js";import"./input-field-uFmgmMoY.js";import"./class-map-DfUhhTl4.js";import"./directive-CvdRHFdJ.js";import"./live-oCp-_riX.js";import"./directive-helpers-CS0XJxlb.js";import"./input-field.styles-SYI35Tml.js";import"./divider-1SkGxRxf.js";import"./menu-item-eGzeO7sI.js";import"./checkbox-CFevqZmK.js";import"./radio-C7yQAq6P.js";const g=["default","invalid","disabled"],ee=["small","medium","large"],re=["rounded","sharp","full"],se=["default","gradient","ghost"],s=e=>d`<zds-phone-input
  label="Phone number"
  hint=${e.state==="invalid"?"Enter a valid phone number":"We only use this for delivery updates"}
  state=${e.state}
  size=${e.size}
  shape=${e.shape}
  flavour=${e.flavour}
  .country=${e.country}
  .value=${e.value}
  .countries=${e.countries??Y}
  ?block=${e.block}
></zds-phone-input>`,xe={title:"Components/Phone Input",component:"zds-phone-input",tags:["autodocs"],argTypes:{state:{control:"inline-radio",options:g},size:{control:"inline-radio",options:ee},shape:{control:"inline-radio",options:re},flavour:{control:"inline-radio",options:se}},args:{state:"default",size:"medium",shape:"rounded",flavour:"default",country:"US",value:"8006535350",block:!1},render:e=>s(e)},c=e=>d`<div style="display:flex;flex-wrap:wrap;gap:32px;align-items:start">${e}</div>`,l={},o={render:e=>c(g.map(r=>s({...e,state:r})))},a={render:e=>c(ee.map(r=>s({...e,size:r})))},t={render:e=>c(re.map(r=>s({...e,shape:r})))},n={render:e=>d`<div style="display:grid;gap:32px">${se.map(r=>c(g.map(u=>s({...e,flavour:r,state:u}))))}</div>`},i={render:e=>c(["GB","NG","DE"].map(r=>s({...e,country:r,value:"8031234567"})))},f=(...e)=>d`<svg viewBox="0 0 3 2" role="presentation">${e.map((r,u)=>oe`<rect x=${u} width="1" height="2" fill=${r} />`)}</svg>`,h={IE:f("#169b62","#fff","#ff883e"),NG:f("#008751","#fff","#008751"),FR:f("#0055a4","#fff","#ef4135")},ae=Y.filter(e=>e.code in h).map(e=>({...e,flag:h[e.code]})),m={args:{country:"NG",value:"8031234567"},render:e=>s({...e,countries:ae})},p={args:{block:!0},render:e=>d`<div style="inline-size:480px">${s(e)}</div>`};var v,S,y;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:"{}",...(y=(S=l.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var $,E,b,z,T;o.parameters={...o.parameters,docs:{...($=o.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: a => row(STATES.map(state => field({
    ...a,
    state
  })))
}`,...(b=(E=o.parameters)==null?void 0:E.docs)==null?void 0:b.source},description:{story:"One state across every part.",...(T=(z=o.parameters)==null?void 0:z.docs)==null?void 0:T.description}}};var w,x,A,O,R;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: a => row(SIZES.map(size => field({
    ...a,
    size
  })))
}`,...(A=(x=a.parameters)==null?void 0:x.docs)==null?void 0:A.source},description:{story:"Height follows size. Only small also reduces the text.",...(R=(O=a.parameters)==null?void 0:O.docs)==null?void 0:R.description}}};var F,P,k,G,I;t.parameters={...t.parameters,docs:{...(F=t.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: a => row(SHAPES.map(shape => field({
    ...a,
    shape
  })))
}`,...(k=(P=t.parameters)==null?void 0:P.docs)==null?void 0:k.source},description:{story:"The country control's start and the number's end share the corner.",...(I=(G=t.parameters)==null?void 0:G.docs)==null?void 0:I.description}}};var N,H,W,B,_;n.parameters={...n.parameters,docs:{...(N=n.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: a => html\`<div style="display:grid;gap:32px">\${FLAVOURS.map(flavour => row(STATES.map(state => field({
    ...a,
    flavour,
    state
  }))))}</div>\`
}`,...(W=(H=n.parameters)==null?void 0:H.docs)==null?void 0:W.source},description:{story:"`default` in a form, `gradient` for a distinct interaction, `ghost` on a surface that already bounds it.",...(_=(B=n.parameters)==null?void 0:B.docs)==null?void 0:_.description}}};var C,U,K,D,L;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: a => row(["GB", "NG", "DE"].map(country => field({
    ...a,
    country,
    value: "8031234567"
  })))
}`,...(K=(U=i.parameters)==null?void 0:U.docs)==null?void 0:K.source},description:{story:"Each country brings its dial code and grouping.",...(L=(D=i.parameters)==null?void 0:D.docs)==null?void 0:L.description}}};var V,Z,j;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    country: "NG",
    value: "8031234567"
  },
  render: a => field({
    ...a,
    countries: WITH_ARTWORK
  })
}`,...(j=(Z=m.parameters)==null?void 0:Z.docs)==null?void 0:j.source}}};var q,J,M,Q,X;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    block: true
  },
  render: a => html\`<div style="inline-size:480px">\${field(a)}</div>\`
}`,...(M=(J=p.parameters)==null?void 0:J.docs)==null?void 0:M.source},description:{story:"Fills the container's width.",...(X=(Q=p.parameters)==null?void 0:Q.docs)==null?void 0:X.description}}};const Ae=["Playground","States","Sizes","Shapes","Flavours","Countries","Flags","Block"];export{p as Block,i as Countries,m as Flags,n as Flavours,l as Playground,t as Shapes,a as Sizes,o as States,Ae as __namedExportsOrder,xe as default};
