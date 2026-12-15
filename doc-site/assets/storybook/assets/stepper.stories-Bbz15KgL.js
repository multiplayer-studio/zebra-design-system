import{b as s,A as o}from"./lit-element-D_R2mqmO.js";import"./stepper-B8tA3nZh.js";import"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";const a=[{label:"Account",status:"complete"},{label:"Shipping",status:"complete"},{label:"Payment",subtitle:"Card",status:"active"},{label:"Confirm",status:"default"},{label:"Review",status:"default"}],c=["default","complete","active","partial","error","disabled"],z=e=>s`<div style="font:var(--text-label-small);color:var(--foreground-secondary);margin-block-end:var(--space-sm)">${e}</div>`,Q={title:"Components/Stepper",component:"zds-horizontal-stepper",tags:["autodocs"],parameters:{docs:{description:{component:"Shows where a person is in a fixed sequence of steps. `<zds-horizontal-stepper>` holds `<zds-step-horizontal>`s, or on `compact` a summary above one `<zds-step-segment>` per step. `<zds-vertical-stepper>` holds `<zds-step-vertical>`s, or with `card` a column of `<zds-step-card>`s. Each step sets its own `status`; keep exactly one `active`. Steps number themselves and the last drops its line. Spec: specs/stepper."}}},argTypes:{size:{control:"inline-radio",options:["default","compact"]},showSubtitle:{control:"boolean"}},args:{size:"default",showSubtitle:!0},render:e=>s`<div style="inline-size:${e.size==="compact"?340:640}px">
    <zds-horizontal-stepper size=${e.size} accessible-label="Checkout" current-step="3" total-steps="5" label="Payment" subtitle="Card" .showSubtitle=${e.showSubtitle}>
      ${e.size==="compact"?a.map(t=>s`<zds-step-segment status=${t.status}></zds-step-segment>`):a.map(t=>s`<zds-step-horizontal status=${t.status} label=${t.label} subtitle=${t.subtitle??o}></zds-step-horizontal>`)}
    </zds-horizontal-stepper>
  </div>`},u={},i={render:()=>s`<div style="display:grid;gap:var(--space-3xl)">
    <div style="inline-size:640px">
      <zds-horizontal-stepper accessible-label="Checkout">
        ${a.map(e=>s`<zds-step-horizontal status=${e.status} label=${e.label} subtitle=${e.subtitle??o}></zds-step-horizontal>`)}
      </zds-horizontal-stepper>
    </div>
    <div style="inline-size:340px">
      <zds-horizontal-stepper size="compact" accessible-label="Checkout" current-step="3" total-steps="5" label="Payment" subtitle="Card or invoice">
        ${a.map((e,t)=>s`<zds-step-segment status=${t===2?"partial":e.status}></zds-step-segment>`)}
      </zds-horizontal-stepper>
    </div>
  </div>`},r={render:()=>s`<div style="display:flex;flex-wrap:wrap;align-items:flex-start;gap:var(--space-3xl)">
    <div style="inline-size:220px">
      <zds-vertical-stepper accessible-label="Setup">
        ${a.map(e=>s`<zds-step-vertical status=${e.status} label=${e.label} subtitle=${e.subtitle??o}></zds-step-vertical>`)}
      </zds-vertical-stepper>
    </div>
    ${[!1,!0].map(e=>s`<div style="inline-size:220px">
      <zds-vertical-stepper card ?rounded=${e} accessible-label="Setup">
        ${a.slice(1,4).map(t=>s`<zds-step-card status=${t.status} label=${t.label} subtitle=${t.subtitle??o}></zds-step-card>`)}
      </zds-vertical-stepper>
    </div>`)}
  </div>`},p={render:()=>s`<div style="display:flex;flex-wrap:wrap;gap:var(--space-3xl)">
    <div style="inline-size:220px">${z("Step / Vertical")}
      <zds-vertical-stepper accessible-label="Statuses">
        ${c.map(e=>s`<zds-step-vertical status=${e} label=${e} subtitle=${e==="active"?"Subtitle":o}></zds-step-vertical>`)}
      </zds-vertical-stepper>
    </div>
    <div style="inline-size:220px">${z("Step Card")}
      <zds-vertical-stepper card rounded accessible-label="Statuses">
        ${c.map(e=>s`<zds-step-card status=${e} label=${e}></zds-step-card>`)}
      </zds-vertical-stepper>
    </div>
    <div style="inline-size:220px">${z("Step Segment")}
      ${c.map(e=>s`<div style="display:flex;align-items:center;gap:var(--space-sm);margin-block-end:var(--space-sm)">
        <div style="display:flex;flex:1"><zds-step-segment status=${e}></zds-step-segment></div>
        <span style="font:var(--text-body-small);inline-size:64px">${e}</span>
      </div>`)}
    </div>
    <div style="inline-size:100%">${z("Step / Horizontal")}
      <div style="inline-size:760px">
        <zds-horizontal-stepper accessible-label="Statuses">
          ${c.map(e=>s`<zds-step-horizontal status=${e} label=${e}></zds-step-horizontal>`)}
        </zds-horizontal-stepper>
      </div>
    </div>
  </div>`},n={render:()=>s`<div style="display:grid;gap:var(--space-3xl)">
    <div style="inline-size:640px">
      <zds-horizontal-stepper accessible-label="Subtitles">
        ${a.map(e=>s`<zds-step-horizontal status=${e.status} label=${e.label} subtitle="Subtitle"></zds-step-horizontal>`)}
      </zds-horizontal-stepper>
    </div>
    <div style="inline-size:220px">
      <zds-vertical-stepper accessible-label="Subtitles">
        ${a.map(e=>s`<zds-step-vertical status=${e.status} label=${e.label} subtitle="A longer subtitle that wraps"></zds-step-vertical>`)}
      </zds-vertical-stepper>
    </div>
  </div>`},d={render:()=>{const e=(t,l)=>{[...t.children].forEach((v,b)=>{v.setAttribute("status",b<l?"complete":b===l?"active":"default"),v.toggleAttribute("selectable",b<l)})};return s`<div style="inline-size:640px">
      <zds-horizontal-stepper accessible-label="Checkout" @zds-step-select=${t=>e(t.currentTarget,t.detail.position-1)}>
        ${a.map((t,l)=>s`<zds-step-horizontal label=${t.label} status=${l<2?"complete":l===2?"active":"default"} ?selectable=${l<2}></zds-step-horizontal>`)}
      </zds-horizontal-stepper>
    </div>`}};var m,h,$;u.parameters={...u.parameters,docs:{...(m=u.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...($=(h=u.parameters)==null?void 0:h.docs)==null?void 0:$.source}}};var S,y,g,x,f;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:var(--space-3xl)">
    <div style="inline-size:640px">
      <zds-horizontal-stepper accessible-label="Checkout">
        \${STEPS.map(s => html\`<zds-step-horizontal status=\${s.status} label=\${s.label} subtitle=\${s.subtitle ?? nothing}></zds-step-horizontal>\`)}
      </zds-horizontal-stepper>
    </div>
    <div style="inline-size:340px">
      <zds-horizontal-stepper size="compact" accessible-label="Checkout" current-step="3" total-steps="5" label="Payment" subtitle="Card or invoice">
        \${STEPS.map((s, i) => html\`<zds-step-segment status=\${i === 2 ? "partial" : s.status}></zds-step-segment>\`)}
      </zds-horizontal-stepper>
    </div>
  </div>\`
}`,...(g=(y=i.parameters)==null?void 0:y.docs)==null?void 0:g.source},description:{story:"Horizontal Stepper `size`: default names every step; compact names the current one above the bar.",...(f=(x=i.parameters)==null?void 0:x.docs)==null?void 0:f.description}}};var T,w,E,A,C;r.parameters={...r.parameters,docs:{...(T=r.parameters)==null?void 0:T.docs,source:{originalSource:'{\n  render: () => html`<div style="display:flex;flex-wrap:wrap;align-items:flex-start;gap:var(--space-3xl)">\n    <div style="inline-size:220px">\n      <zds-vertical-stepper accessible-label="Setup">\n        ${STEPS.map(s => html`<zds-step-vertical status=${s.status} label=${s.label} subtitle=${s.subtitle ?? nothing}></zds-step-vertical>`)}\n      </zds-vertical-stepper>\n    </div>\n    ${[false, true].map(rounded => html`<div style="inline-size:220px">\n      <zds-vertical-stepper card ?rounded=${rounded} accessible-label="Setup">\n        ${STEPS.slice(1, 4).map(s => html`<zds-step-card status=${s.status} label=${s.label} subtitle=${s.subtitle ?? nothing}></zds-step-card>`)}\n      </zds-vertical-stepper>\n    </div>`)}\n  </div>`\n}',...(E=(w=r.parameters)==null?void 0:w.docs)==null?void 0:E.source},description:{story:"Vertical Stepper `card` × `rounded`: a rail, sharp cards and rounded cards.",...(C=(A=r.parameters)==null?void 0:A.docs)==null?void 0:C.description}}};var k,P,H,U,V;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:'{\n  render: () => html`<div style="display:flex;flex-wrap:wrap;gap:var(--space-3xl)">\n    <div style="inline-size:220px">${cap("Step / Vertical")}\n      <zds-vertical-stepper accessible-label="Statuses">\n        ${STATUSES.map(s => html`<zds-step-vertical status=${s} label=${s} subtitle=${s === "active" ? "Subtitle" : nothing}></zds-step-vertical>`)}\n      </zds-vertical-stepper>\n    </div>\n    <div style="inline-size:220px">${cap("Step Card")}\n      <zds-vertical-stepper card rounded accessible-label="Statuses">\n        ${STATUSES.map(s => html`<zds-step-card status=${s} label=${s}></zds-step-card>`)}\n      </zds-vertical-stepper>\n    </div>\n    <div style="inline-size:220px">${cap("Step Segment")}\n      ${STATUSES.map(s => html`<div style="display:flex;align-items:center;gap:var(--space-sm);margin-block-end:var(--space-sm)">\n        <div style="display:flex;flex:1"><zds-step-segment status=${s}></zds-step-segment></div>\n        <span style="font:var(--text-body-small);inline-size:64px">${s}</span>\n      </div>`)}\n    </div>\n    <div style="inline-size:100%">${cap("Step / Horizontal")}\n      <div style="inline-size:760px">\n        <zds-horizontal-stepper accessible-label="Statuses">\n          ${STATUSES.map(s => html`<zds-step-horizontal status=${s} label=${s}></zds-step-horizontal>`)}\n        </zds-horizontal-stepper>\n      </div>\n    </div>\n  </div>`\n}',...(H=(P=p.parameters)==null?void 0:P.docs)==null?void 0:H.source},description:{story:"Every `status` on every step part, numbered by position.",...(V=(U=p.parameters)==null?void 0:U.docs)==null?void 0:V.description}}};var L,G,B,M,_;n.parameters={...n.parameters,docs:{...(L=n.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:var(--space-3xl)">
    <div style="inline-size:640px">
      <zds-horizontal-stepper accessible-label="Subtitles">
        \${STEPS.map(s => html\`<zds-step-horizontal status=\${s.status} label=\${s.label} subtitle="Subtitle"></zds-step-horizontal>\`)}
      </zds-horizontal-stepper>
    </div>
    <div style="inline-size:220px">
      <zds-vertical-stepper accessible-label="Subtitles">
        \${STEPS.map(s => html\`<zds-step-vertical status=\${s.status} label=\${s.label} subtitle="A longer subtitle that wraps"></zds-step-vertical>\`)}
      </zds-vertical-stepper>
    </div>
  </div>\`
}`,...(B=(G=n.parameters)==null?void 0:G.docs)==null?void 0:B.source},description:{story:"`show-subtitle` and `show-line` on a step. The last step drops its line on its own.",...(_=(M=n.parameters)==null?void 0:M.docs)==null?void 0:_.description}}};var q,O,R,j,D;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => {
    const paint = (stepper: HTMLElement, at: number) => {
      [...stepper.children].forEach((el, i) => {
        el.setAttribute("status", i < at ? "complete" : i === at ? "active" : "default");
        el.toggleAttribute("selectable", i < at);
      });
    };
    return html\`<div style="inline-size:640px">
      <zds-horizontal-stepper accessible-label="Checkout" @zds-step-select=\${(e: CustomEvent) => paint(e.currentTarget as HTMLElement, e.detail.position - 1)}>
        \${STEPS.map((s, i) => html\`<zds-step-horizontal label=\${s.label} status=\${i < 2 ? "complete" : i === 2 ? "active" : "default"} ?selectable=\${i < 2}></zds-step-horizontal>\`)}
      </zds-horizontal-stepper>
    </div>\`;
  }
}`,...(R=(O=d.parameters)==null?void 0:O.docs)==null?void 0:R.source},description:{story:"Going back: with `selectable`, a step's text is a button that fires `zds-step-select`.",...(D=(j=d.parameters)==null?void 0:j.docs)==null?void 0:D.description}}};const W=["Playground","HorizontalSizes","VerticalArrangements","Statuses","SubtitlesAndLines","GoingBack"];export{d as GoingBack,i as HorizontalSizes,u as Playground,p as Statuses,n as SubtitlesAndLines,r as VerticalArrangements,W as __namedExportsOrder,Q as default};
