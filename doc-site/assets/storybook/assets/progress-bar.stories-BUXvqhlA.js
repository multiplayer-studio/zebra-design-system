import{b as r,A as G}from"./lit-element-D_R2mqmO.js";import"./progress-bar-D-nE76-s.js";import"./icon-D1eK0fjK.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./codepoints-DpncRXOs.js";const l=e=>r`<div style="font:500 12px/1.4 system-ui;color:var(--foreground-secondary)">${e}</div>`,s=e=>r`<div style="display:grid;gap:20px;max-width:408px">${e}</div>`,a=(e,n=G)=>r`<zds-progress-bar
  .value=${e.value===void 0?0:e.value}
  ?buffering=${e.buffering??!1}
  .buffer=${e.buffer??null}
  .label=${e.label??""}
  .showLabel=${e.showLabel??!0}
  .showTrack=${e.showTrack??!0}
  shape=${e.shape??"rounded"}
  size=${e.size??"small"}
>${n}</zds-progress-bar>`,Z={title:"Components/Progress Indicators/Progress Bar",component:"zds-progress-bar",tags:["autodocs"],parameters:{docs:{description:{component:'A horizontal track that fills to show how far a process has got. `value` is a real number (null = indeterminate, a sliding segment); `buffering` turns on the band, up to `buffer` (preloaded); `value` never runs past it. `role="progressbar"` with aria-valuenow/min/max/valuetext. Spec: specs/progress-bar.'}}},argTypes:{value:{control:{type:"number",min:0,max:100}},buffering:{control:"boolean"},buffer:{control:{type:"number",min:0,max:100}},shape:{control:"inline-radio",options:["rounded","sharp"]},size:{control:"inline-radio",options:["small","large"]},label:{control:"text"}},args:{value:40,buffering:!1,buffer:null,label:"Uploading quarterly-report.pdf",showLabel:!0,showTrack:!0,shape:"rounded",size:"small"},render:e=>s(a(e))},u={},o={render:e=>s(r`
    ${a({...e,value:0,label:"Preparing upload"})}
    ${a({...e,value:25,label:"25% complete"})}
    ${a({...e,value:50,label:"50% complete"})}
    ${a({...e,value:100,label:"Complete"})}
    ${a({...e,value:null,label:"Uploading photos"})}
    ${a({...e,value:null,buffering:!0,buffer:75,label:"Indeterminate: no band, even with buffering on"})}
    ${a({...e,value:30,buffering:!0,buffer:75,label:"Playing — 30% watched, 75% buffered"})}
    ${a({...e,value:90,buffering:!0,buffer:60,label:"Value 90, preloaded 60: stops at 60"})}
    ${a({...e,value:30,buffer:75,label:"buffer set, buffering off: no band"})}
  `)},d={render:e=>s(["rounded","sharp"].map(n=>r`${l(`shape=${n}`)}
    ${a({...e,shape:n,size:"small",value:60,label:"Syncing contacts"})}
    ${a({...e,shape:n,size:"large",value:60,label:"Syncing contacts"})}`))},c={render:e=>s(["small","large"].map(n=>r`${l(`size=${n}`)}${a({...e,size:n,value:70,label:"Installing update"})}`))},t={render:e=>s(r`
    ${l("showLabel · label")}${a({...e,value:45,label:"Exporting 1,240 rows"})}
    ${l("showLabel · no label (formatted value)")}${a({...e,value:45,label:""})}
    ${l("showLabel=false")}${a({...e,value:45,showLabel:!1,label:"Exporting 1,240 rows"})}
  `)},i={render:e=>s(r`
    ${l("showTrack")}${a({...e,value:40,label:"Downloading maps"})}
    ${l("showTrack=false")}${a({...e,value:40,showTrack:!1,label:"Downloading maps"})}
    ${l("showTrack=false · buffering")}${a({...e,value:30,buffering:!0,buffer:75,showTrack:!1,label:"Playing video"})}
  `)},p={render:e=>s(r`
    ${a({...e,value:62,label:"Uploading 12 photos"},r`<span slot="trailing" style="display:inline-flex;align-items:center;gap:var(--space-2xs)"><zds-icon name="hourglass" size="small"></zds-icon> 2 min left</span>`)}
    ${a({...e,value:62,label:"Uploading 12 photos"},r`<span slot="trailing">7 of 12</span>`)}
  `)},b={render:e=>r`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(360px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(n=>r`<div class=${n} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:16px">
        ${l(n||"base / light")}
        ${a({...e,value:55,label:"Uploading report.pdf"})}
        ${a({...e,value:30,buffering:!0,buffer:75,size:"large",label:"Playing video"})}
      </div>`)}
  </div>`};var f,m,g;u.parameters={...u.parameters,docs:{...(f=u.parameters)==null?void 0:f.docs,source:{originalSource:"{}",...(g=(m=u.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var h,v,$,w,y;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: a => col(html\`
    \${bar({
    ...a,
    value: 0,
    label: "Preparing upload"
  })}
    \${bar({
    ...a,
    value: 25,
    label: "25% complete"
  })}
    \${bar({
    ...a,
    value: 50,
    label: "50% complete"
  })}
    \${bar({
    ...a,
    value: 100,
    label: "Complete"
  })}
    \${bar({
    ...a,
    value: null,
    label: "Uploading photos"
  })}
    \${bar({
    ...a,
    value: null,
    buffering: true,
    buffer: 75,
    label: "Indeterminate: no band, even with buffering on"
  })}
    \${bar({
    ...a,
    value: 30,
    buffering: true,
    buffer: 75,
    label: "Playing — 30% watched, 75% buffered"
  })}
    \${bar({
    ...a,
    value: 90,
    buffering: true,
    buffer: 60,
    label: "Value 90, preloaded 60: stops at 60"
  })}
    \${bar({
    ...a,
    value: 30,
    buffer: 75,
    label: "buffer set, buffering off: no band"
  })}
  \`)
}`,...($=(v=o.parameters)==null?void 0:v.docs)==null?void 0:$.source},description:{story:"Figma's Progress axis: four samples of the value, then the two modes without a known extent.",...(y=(w=o.parameters)==null?void 0:w.docs)==null?void 0:y.description}}};var x,z,k;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: a => col((["rounded", "sharp"] as const).map(s => html\`\${note(\`shape=\${s}\`)}
    \${bar({
    ...a,
    shape: s,
    size: "small",
    value: 60,
    label: "Syncing contacts"
  })}
    \${bar({
    ...a,
    shape: s,
    size: "large",
    value: 60,
    label: "Syncing contacts"
  })}\`))
}`,...(k=(z=d.parameters)==null?void 0:z.docs)==null?void 0:k.source}}};var S,T,P;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:'{\n  render: a => col((["small", "large"] as const).map(s => html`${note(`size=${s}`)}${bar({\n    ...a,\n    size: s,\n    value: 70,\n    label: "Installing update"\n  })}`))\n}',...(P=(T=c.parameters)==null?void 0:T.docs)==null?void 0:P.source}}};var L,U,C,D,E;t.parameters={...t.parameters,docs:{...(L=t.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: a => col(html\`
    \${note("showLabel · label")}\${bar({
    ...a,
    value: 45,
    label: "Exporting 1,240 rows"
  })}
    \${note("showLabel · no label (formatted value)")}\${bar({
    ...a,
    value: 45,
    label: ""
  })}
    \${note("showLabel=false")}\${bar({
    ...a,
    value: 45,
    showLabel: false,
    label: "Exporting 1,240 rows"
  })}
  \`)
}`,...(C=(U=t.parameters)==null?void 0:U.docs)==null?void 0:C.source},description:{story:"Without a label the row reads the formatted value; hidden, the label still names the bar for assistive tech.",...(E=(D=t.parameters)==null?void 0:D.docs)==null?void 0:E.description}}};var I,A,B,F,V;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: a => col(html\`
    \${note("showTrack")}\${bar({
    ...a,
    value: 40,
    label: "Downloading maps"
  })}
    \${note("showTrack=false")}\${bar({
    ...a,
    value: 40,
    showTrack: false,
    label: "Downloading maps"
  })}
    \${note("showTrack=false · buffering")}\${bar({
    ...a,
    value: 30,
    buffering: true,
    buffer: 75,
    showTrack: false,
    label: "Playing video"
  })}
  \`)
}`,...(B=(A=i.parameters)==null?void 0:A.docs)==null?void 0:B.source},description:{story:"Hiding the track keeps the buffer band, so Buffering still reads as buffering.",...(V=(F=i.parameters)==null?void 0:F.docs)==null?void 0:V.description}}};var _,q,H,M,O;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: a => col(html\`
    \${bar({
    ...a,
    value: 62,
    label: "Uploading 12 photos"
  }, html\`<span slot="trailing" style="display:inline-flex;align-items:center;gap:var(--space-2xs)"><zds-icon name="hourglass" size="small"></zds-icon> 2 min left</span>\`)}
    \${bar({
    ...a,
    value: 62,
    label: "Uploading 12 photos"
  }, html\`<span slot="trailing">7 of 12</span>\`)}
  \`)
}`,...(H=(q=p.parameters)==null?void 0:q.docs)==null?void 0:H.source},description:{story:"Figma's Right Slot (Show More Details): supporting detail at the trailing end of the label row.",...(O=(M=p.parameters)==null?void 0:M.docs)==null?void 0:O.description}}};var R,W,j;b.parameters={...b.parameters,docs:{...(R=b.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: a => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(360px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`<div class=\${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:16px">
        \${note(cls || "base / light")}
        \${bar({
    ...a,
    value: 55,
    label: "Uploading report.pdf"
  })}
        \${bar({
    ...a,
    value: 30,
    buffering: true,
    buffer: 75,
    size: "large",
    label: "Playing video"
  })}
      </div>\`)}
  </div>\`
}`,...(j=(W=b.parameters)==null?void 0:W.docs)==null?void 0:j.source}}};const ee=["Playground","Progress","Shape","Size","ShowLabel","ShowTrack","Trailing","ThemingCascade"];export{u as Playground,o as Progress,d as Shape,t as ShowLabel,i as ShowTrack,c as Size,b as ThemingCascade,p as Trailing,ee as __namedExportsOrder,Z as default};
