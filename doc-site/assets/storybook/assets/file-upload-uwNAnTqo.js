import{a as z,i as w,b as c,A as u}from"./lit-element-D_R2mqmO.js";import{n as a,t as S}from"./property-Dm4jgkQH.js";import{r as y}from"./state-Dil1y_mb.js";import{e as k}from"./query-BApjzB0v.js";import"./button-yPeZfqHV.js";import"./icon-D1eK0fjK.js";import"./icon-button-DyM33cAH.js";import"./progress-bar-D-nE76-s.js";import"./progress-circle-DBdoEwDu.js";const B=z`
  :host {
    position: relative;
    flex: none;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: var(--control-lg);
    block-size: var(--control-lg);
    border-radius: var(--radius-sm);
    isolation: isolate;
  }
  :host([hidden]) { display: none; }
  :host([shape="sharp"]) { border-radius: var(--radius-none); }
  /* surface/shade at Figma's literal 0.1 paint opacity (spec issue: no token for it). */
  :host::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: var(--surface-shade);
    opacity: 0.1;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    padding-inline: var(--space-xs);
    border-radius: var(--radius-xs);
    font: var(--text-body-xsmall);
    letter-spacing: var(--body-xsmall-letter-spacing);
    color: var(--foreground-secondary);
  }
`;var N=Object.defineProperty,O=Object.getOwnPropertyDescriptor,m=(e,r,t,i)=>{for(var s=i>1?void 0:i?O(r,t):r,o=e.length-1,l;o>=0;o--)(l=e[o])&&(s=(i?l(r,t,s):l(s))||s);return i&&s&&N(r,t,s),s};let f=class extends w{constructor(){super(...arguments),this.type="extension",this.extension="",this.icon="video-play",this.shape="rounded"}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){return c`<span class="badge">${this.type==="icon"?c`<zds-icon name=${this.icon} size="small"></zds-icon>`:this.type==="unknown"?"?":this.extension.slice(0,4).toUpperCase()}</span>`}};f.styles=B;m([a({type:String,reflect:!0})],f.prototype,"type",2);m([a({type:String})],f.prototype,"extension",2);m([a({type:String})],f.prototype,"icon",2);m([a({type:String,reflect:!0})],f.prototype,"shape",2);f=m([S("zds-file-indicator")],f);const E=z`
  :host { display: block; }
  :host([hidden]) { display: none; }

  .row {
    position: relative;
    box-sizing: border-box;
    display: flex;
    align-items: flex-start;
    gap: var(--space-md);
    padding: var(--space-md);
    background: var(--surface-card);
    border: var(--stroke-thin) solid var(--border-subtle);
    border-radius: var(--radius-md);
  }
  :host([shape="sharp"]) .row { border-radius: var(--radius-none); }
  :host([indicator="ring"]) .row { align-items: center; }
  :host([status="error"]) .row { border-color: var(--border-error); }

  .body {
    flex: 1 1 auto;
    min-inline-size: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-xs);
  }
  /* Bar rows sit their text down space/2xs (spec drift note: ring rows have none). */
  :host([indicator="bar"]) .body { padding-block-start: var(--space-2xs); padding-inline-end: var(--space-sm); }
  /* Bar rows: the dismiss sits a space/sm inset from the top and end edges, out of flow, so the
     body runs full width and the percentage ends at the glyph's edge. The name stops short of it. */
  :host([indicator="bar"]) .row > .dismiss { position: absolute; inset-block-start: var(--space-sm); inset-inline-end: var(--space-sm); }
  :host([indicator="bar"]) .name { padding-inline-end: calc(var(--control-sm) - var(--space-md)); }
  .name {
    box-sizing: border-box;
    max-inline-size: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font: var(--text-body-small);
    letter-spacing: var(--body-small-letter-spacing);
    color: var(--foreground-primary);
  }
  .meta {
    display: inline-flex;
    align-items: center;
    gap: var(--space-sm);
    font: var(--text-body-xsmall);
    letter-spacing: var(--body-xsmall-letter-spacing);
    color: var(--foreground-secondary);
  }
  .status {
    display: inline-flex;
    align-items: center;
    gap: var(--space-xs);
    padding-inline-start: var(--space-sm);
    border-inline-start: var(--stroke-thin) solid var(--border-default);
  }
  .status:first-child { padding-inline-start: 0; border-inline-start: 0; }
  :host([status="waiting"]) .status { color: var(--foreground-tertiary); }
  :host([status="complete"]) .status { color: var(--foreground-success); }
  :host([status="error"]) .status { color: var(--foreground-error); }
  .progress {
    align-self: stretch;
    display: flex;
    align-items: center;
    gap: var(--space-md);
    padding-block-start: var(--space-xs);
  }
  .progress zds-progress-bar { flex: 1 1 auto; }
  .percent {
    font: var(--text-body-xsmall);
    letter-spacing: var(--body-xsmall-letter-spacing);
    color: var(--foreground-primary);
    font-variant-numeric: tabular-nums;
  }
  /* Try again sits flush with the text (a text button's padding is its own). */
  .retry { margin-inline-start: calc(-1 * var(--space-sm)); }
  .actions { display: inline-flex; align-items: center; gap: var(--space-2xs); }
  .sr-only {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  @media (prefers-reduced-motion: no-preference) {
    .row {
      animation: enter var(--animations-smooth) both;
      transition: border-color 200ms ease-out;
    }
  }
  @keyframes enter { from { opacity: 0; translate: 0 calc(-1 * var(--space-xs)); } }
`;var M=Object.defineProperty,A=Object.getOwnPropertyDescriptor,h=(e,r,t,i)=>{for(var s=i>1?void 0:i?A(r,t):r,o=e.length-1,l;o>=0;o--)(l=e[o])&&(s=(i?l(r,t,s):l(s))||s);return i&&s&&M(r,t,s),s};const D={waiting:"Waiting",complete:"Complete",failed:"Failed",transferred:"{done} of {total}",transferredPercent:"{done} of {total} · {percent}%",cancel:"Cancel upload of {name}",remove:"Remove {name}",retry:"Try again",retryNamed:"Try uploading {name} again",announce:"{name}: {status}"},g=(e,r)=>e.replace(/\{(\w+)\}/g,(t,i)=>String(r[i]??"")),$=e=>e>=1048576?`${Math.round(e/1048576*10)/10} MB`:`${Math.max(1,Math.round(e/1024))} KB`;let d=class extends w{constructor(){super(...arguments),this.status="waiting",this.indicator="bar",this.shape="rounded",this.showDismiss=!0,this.fileName="",this.extension=null,this.indicatorType="extension",this.size=null,this.progress=0,this.errorText=null,this.strings={},this.announced=""}updated(e){if(e.has("status")&&e.get("status")!==void 0){const r={...D,...this.strings};this.announced=g(r.announce,{name:this.fileName,status:this.statusText(r)||`${this.pct}%`})}}get pct(){return this.status==="complete"?100:Math.round(Math.min(100,Math.max(0,this.progress)))}statusText(e){return this.status==="waiting"?e.waiting:this.status==="complete"?e.complete:this.status==="error"?this.errorText??e.failed:""}fire(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}render(){const e={...D,...this.strings},r=this.indicator==="ring",t=this.status,i=this.pct,s=this.fileName,o=this.extension??(s.includes(".")?s.split(".").pop():""),l=this.size!==null?$(this.size):"",F=this.size!==null?$(this.size*i/100):"",C=t==="waiting"?"schedule":t==="complete"?"check-circle":t==="error"?"error":null,_=this.shape==="sharp"?"sharp":r?"full":"rounded",b=t==="waiting"||t==="uploading",v=this.showDismiss&&!(r&&t==="uploading")?c`<zds-icon-button class="dismiss" flavour="subtle" size=${r?"large":"small"} shape=${_}
          icon=${b?"close":"delete-outline"} label=${g(b?e.cancel:e.remove,{name:s})}
          @click=${()=>this.fire(b?"zds-cancel":"zds-remove")}></zds-icon-button>`:u,T=t==="uploading"?r&&l?g(e.transferredPercent,{done:F,total:l,percent:i}):l?g(e.transferred,{done:F,total:l}):r?`${i}%`:"":l,j=c`<zds-icon-button flavour="subtle" size="large" shape=${_} icon="refresh"
      label=${g(e.retryNamed,{name:s})} @click=${()=>this.fire("zds-retry")}></zds-icon-button>`;return c`<div class="row">
      <zds-file-indicator type=${this.indicatorType} extension=${o} shape=${this.shape}></zds-file-indicator>
      <div class="body">
        <span class="name" title=${s}>${s}</span>
        <span class="meta">
          ${T?c`<span class="size">${T}</span>`:u}
          ${C?c`<span class="status"><zds-icon name=${C} size="small" .iconStyle=${this.shape==="sharp"?"sharp":"rounded"}></zds-icon><span>${this.statusText(e)}</span></span>`:u}
        </span>
        ${!r&&t==="uploading"?c`<span class="progress">
          <zds-progress-bar .value=${i} size="small" shape=${this.shape} .showLabel=${!1} label=${s}></zds-progress-bar>
          <span class="percent">${i}%</span></span>`:u}
        ${!r&&t==="error"?c`<zds-button class="retry" flavour="text" size="small" shape=${this.shape} leading-icon="refresh"
          @click=${()=>this.fire("zds-retry")}>${e.retry}</zds-button>`:u}
      </div>
      ${r&&t==="uploading"?c`<zds-progress-circle .value=${i} size="medium" .rounded=${this.shape!=="sharp"} upload
        .showCancel=${this.showDismiss} cancel-label=${g(e.cancel,{name:s})} label=${s}></zds-progress-circle>`:u}
      ${r?t==="error"||v!==u?c`<span class="actions">${t==="error"?j:u}${v}</span>`:u:v}
      <span class="sr-only" role="status">${this.announced}</span>
    </div>`}};d.styles=E;h([a({type:String,reflect:!0})],d.prototype,"status",2);h([a({type:String,reflect:!0})],d.prototype,"indicator",2);h([a({type:String,reflect:!0})],d.prototype,"shape",2);h([a({type:Boolean,attribute:"show-dismiss",converter:{fromAttribute:e=>e!=="false"}})],d.prototype,"showDismiss",2);h([a({type:String,attribute:"file-name"})],d.prototype,"fileName",2);h([a({type:String})],d.prototype,"extension",2);h([a({type:String,attribute:"indicator-type"})],d.prototype,"indicatorType",2);h([a({type:Number})],d.prototype,"size",2);h([a({type:Number})],d.prototype,"progress",2);h([a({type:String,attribute:"error-text"})],d.prototype,"errorText",2);h([a({attribute:!1})],d.prototype,"strings",2);h([y()],d.prototype,"announced",2);d=h([S("zds-file-upload-item")],d);const R=z`
  :host {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    color: var(--foreground-primary);
  }
  :host([hidden]) { display: none; }

  /* ---- zone ---------------------------------------------------------- */
  .zone {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-xl) var(--space-lg);
    text-align: center;
    background: var(--surface-card);
    /* Dashed 4/4 has no token (spec issue); the browser's dashed border stands in. */
    border: var(--stroke-thin) dashed var(--border-default);
    border-radius: var(--radius-md);
  }
  :host([shape="sharp"]) .zone { border-radius: var(--radius-none); }
  .headline { font: var(--text-title-medium); letter-spacing: var(--title-medium-letter-spacing); color: var(--foreground-primary); }
  .or { font: var(--text-body-xsmall); letter-spacing: var(--body-xsmall-letter-spacing); color: var(--foreground-secondary); }
  .caption, .error { font: var(--text-body-small); letter-spacing: var(--body-small-letter-spacing); color: var(--foreground-secondary); }
  .error { display: inline-flex; align-items: center; gap: var(--space-xs); color: var(--foreground-error); }

  /* ---- state --------------------------------------------------------- */
  :host([state="dragging"]) .zone { background: var(--surface-info); border-style: solid; border-color: var(--border-focus); }
  :host([state="error"]) .zone { border-color: var(--border-error); }
  :host([state="disabled"]) .zone { background: var(--surface-subtle); }
  :host([state="disabled"]) :is(.headline, .or, .caption) { color: var(--foreground-disabled); }

  /* ---- Files slot ---------------------------------------------------- */
  .files { display: flex; flex-direction: column; gap: var(--space-sm); }
  .files[hidden] { display: none; }
`;var U=Object.defineProperty,W=Object.getOwnPropertyDescriptor,p=(e,r,t,i)=>{for(var s=i>1?void 0:i?W(r,t):r,o=e.length-1,l;o>=0;o--)(l=e[o])&&(s=(i?l(r,t,s):l(s))||s);return i&&s&&U(r,t,s),s};const P={headline:"Drop files here to upload",headlineDragging:"Release to upload",or:"or",selectFiles:"Select files",rejectType:"{name} isn't a supported file type.",rejectSize:"{name} is over the {size} limit.",rejectCount:"You can upload up to {count} files."},x=(e,r)=>e.replace(/\{(\w+)\}/g,(t,i)=>String(r[i]??"")),L=(e,r)=>{if(!r)return!0;const t=e.type.toLowerCase(),i=e.name.toLowerCase();return r.split(",").map(s=>s.trim().toLowerCase()).filter(Boolean).some(s=>s.startsWith(".")?i.endsWith(s):s.endsWith("/*")?t.startsWith(s.slice(0,-1)):t===s)};let n=class extends w{constructor(){super(...arguments),this.state=null,this.shape="rounded",this.caption="Supports PDF, PNG and JPG. Max file size 10 MB.",this.showCaption=!0,this.accept=null,this.maxFileBytes=null,this.maxFiles=null,this.multiple=!0,this.error=null,this.disabled=!1,this.strings={},this.dragging=!1,this.refusal=null,this.hasFiles=!1,this.pinned=null,this.depth=0,this.syncRows=()=>{const e=this.renderRoot.querySelector("slot"),r=((e==null?void 0:e.assignedElements())??[]).filter(t=>t.localName==="zds-file-upload-item");r.forEach(t=>t.setAttribute("shape",this.shape)),this.hasFiles=r.length>0||((e==null?void 0:e.assignedElements().length)??0)>0}}willUpdate(e){e.has("state")&&this.state!==this.derived()&&(this.pinned=this.state),this.state=this.pinned??this.derived()}derived(){const e=this.error??this.refusal;return this.disabled?"disabled":this.dragging?"dragging":e?"error":"default"}get off(){return this.disabled||this.state==="disabled"}updated(e){e.has("shape")&&this.syncRows()}take(e){if(!e||this.off)return;const r={...P,...this.strings},t=[],i=[];for(const o of Array.from(e))L(o,this.accept)?this.maxFileBytes!==null&&o.size>this.maxFileBytes?i.push({file:o,reason:"size"}):this.maxFiles!==null&&t.length>=this.maxFiles?i.push({file:o,reason:"count"}):t.push(o):i.push({file:o,reason:"type"});t.length&&this.dispatchEvent(new CustomEvent("zds-files-selected",{detail:{files:t},bubbles:!0,composed:!0})),i.length&&this.dispatchEvent(new CustomEvent("zds-files-rejected",{detail:{rejections:i},bubbles:!0,composed:!0}));const s=i[0];this.refusal=s?s.reason==="type"?x(r.rejectType,{name:s.file.name}):s.reason==="size"?x(r.rejectSize,{name:s.file.name,size:$(this.maxFileBytes??0)}):x(r.rejectCount,{count:this.maxFiles??0}):null}isFiles(e){return!!e.dataTransfer&&Array.from(e.dataTransfer.types).includes("Files")}render(){const e={...P,...this.strings},r=this.error??this.refusal;return c`<div class="zone"
        @dragenter=${t=>{this.off||!this.isFiles(t)||(t.preventDefault(),this.depth+=1,this.dragging=!0)}}
        @dragover=${t=>{!this.off&&this.isFiles(t)&&t.preventDefault()}}
        @dragleave=${()=>{this.depth>0&&--this.depth===0&&(this.dragging=!1)}}
        @drop=${t=>{this.isFiles(t)&&(t.preventDefault(),this.depth=0,this.dragging=!1,this.take(t.dataTransfer.files))}}>
        <span class="headline">${this.state==="dragging"?e.headlineDragging:e.headline}</span>
        <span class="or">${e.or}</span>
        <zds-button flavour="primary" size="small" shape=${this.shape} ?disabled=${this.off} @click=${()=>{var t;return(t=this.input)==null?void 0:t.click()}}>${e.selectFiles}</zds-button>
        ${this.showCaption?c`<span class="caption">${this.caption}</span>`:u}
        ${this.state==="error"&&r?c`<span class="error" role="alert">
          <zds-icon name="error" size="small" .iconStyle=${this.shape==="sharp"?"sharp":"rounded"}></zds-icon><span>${r}</span></span>`:u}
        <input type="file" hidden accept=${this.accept??u} ?multiple=${this.multiple} ?disabled=${this.off}
          @change=${t=>{const i=t.target;this.take(i.files),i.value=""}} />
      </div>
      <div class="files" ?hidden=${!this.hasFiles}><slot @slotchange=${this.syncRows}></slot></div>`}};n.styles=R;p([a({type:String,reflect:!0})],n.prototype,"state",2);p([a({type:String,reflect:!0})],n.prototype,"shape",2);p([a({type:String})],n.prototype,"caption",2);p([a({type:Boolean,attribute:"show-caption",converter:{fromAttribute:e=>e!=="false"}})],n.prototype,"showCaption",2);p([a({type:String})],n.prototype,"accept",2);p([a({type:Number,attribute:"max-file-bytes"})],n.prototype,"maxFileBytes",2);p([a({type:Number,attribute:"max-files"})],n.prototype,"maxFiles",2);p([a({type:Boolean})],n.prototype,"multiple",2);p([a({type:String})],n.prototype,"error",2);p([a({type:Boolean,reflect:!0})],n.prototype,"disabled",2);p([a({attribute:!1})],n.prototype,"strings",2);p([y()],n.prototype,"dragging",2);p([y()],n.prototype,"refusal",2);p([y()],n.prototype,"hasFiles",2);p([k("input")],n.prototype,"input",2);n=p([S("zds-file-upload")],n);
