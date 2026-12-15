import{a as p,i as g,b as r,A as i}from"./lit-element-D_R2mqmO.js";import{n as s,t as v}from"./property-Dm4jgkQH.js";import{a as b,i as z}from"./codepoints-DpncRXOs.js";const f=p`
  :host {
    position: relative;
    display: inline-flex;
    flex: none;
    box-sizing: border-box;
    vertical-align: middle;
    width: var(--zds-avatar-size);
    height: var(--zds-avatar-size);
    border-radius: var(--radius-pill);
    /* Badge size is never token-bound at any step. */
    --zds-avatar-badge-size: calc(var(--zds-avatar-size) / 3);
  }

  :host([hidden]) {
    display: none;
  }

  .content {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: var(--radius-pill);
  }

  .swatch {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .photo {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .initials {
    font-family: var(--label-large-font-family), system-ui, sans-serif;
    /* Scales with the avatar (--zds-avatar-size / 3, same ratio as the
       badge); only medium binds the real label-large token — see size below. */
    font-size: var(--zds-avatar-initials-font-size);
    font-weight: var(--label-large-font-weight);
    line-height: 1;
    letter-spacing: var(--label-large-letter-spacing);
    /* Raw white — the spec records no token or style on this fill (spec issue). */
    color: #ffffff;
  }

  .content-icon {
    font-size: calc(var(--zds-avatar-size) * 0.5);
    /* Matches the badge glyph convention (foreground-inverse on a
       chart-series swatch); the spec doesn't separately bind this fill. */
    color: var(--foreground-inverse);
    line-height: 1;
  }

  .ring {
    /* Expanded outward by its own weight so the ring surrounds the content
       circle instead of overlapping its outer rim — confirmed intent;
       Figma's own raw stroke is inside-aligned on a same-size ellipse. */
    position: absolute;
    inset: calc(var(--zds-avatar-ring-weight) * -1);
    box-sizing: border-box;
    border-radius: var(--radius-pill);
    border: var(--zds-avatar-ring-weight) solid var(--border-default);
  }

  .badge {
    position: absolute;
    box-sizing: border-box;
    width: var(--zds-avatar-badge-size);
    height: var(--zds-avatar-badge-size);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-pill);
    /* The Figma "void" layer: a full-badge-size foreground-inverse circle
       behind the fill, on every status including Close — not just Offline.
       Measured ratio (badgeSize ÷ 16), not a token. */
    border: calc(var(--zds-avatar-badge-size) / 16) solid var(--foreground-inverse);
    padding: 0;
    color: var(--foreground-inverse);
  }

  .badge--close {
    top: 0;
    right: 0;
    background: var(--chart-series-12);
    cursor: pointer;
  }

  .badge--status {
    bottom: 0;
    right: 0;
  }

  .badge-icon {
    /* Measured ratio from the Status Indicator subcomponent (7.5px icon
       inside a 12px badge = 0.625), not a token — the spec has no
       glyph-size binding. */
    font-size: calc(var(--zds-avatar-badge-size) * 0.625);
    line-height: 1;
  }

  /* ---- status colour ----------------------------------------------- */
  .badge--status[data-status="available"] { background: var(--chart-positive); }
  .badge--status[data-status="away"] { background: var(--chart-series-8); }
  .badge--status[data-status="busy"] { background: var(--chart-negative); }
  .badge--status[data-status="dnd"] { background: var(--chart-series-4); }
  .badge--status[data-status="on-shift"] { background: var(--chart-series-1); }
  .badge--status[data-status="icon"] { background: var(--chart-series-1); }
  /* Offline is the only status where the border (void) switches colour —
     foreground-secondary instead of the universal foreground-inverse — which
     is what makes it read as "hollow" rather than a solid dot with a ring. */
  .badge--status[data-status="offline"] {
    background: var(--foreground-inverse);
    color: var(--foreground-secondary);
    border-color: var(--foreground-secondary);
  }

  /* ---- swatch colour (behind initials / a content icon) ------------- */
  .swatch[data-swatch-color="purple"] { background: var(--chart-series-4); }
  .swatch[data-swatch-color="blue"] { background: var(--chart-series-1); }
  .swatch[data-swatch-color="sea"] { background: var(--chart-series-9); }
  .swatch[data-swatch-color="yellow"] { background: var(--chart-series-7); }
  .swatch[data-swatch-color="orange"] { background: var(--chart-series-11); }
  .swatch[data-swatch-color="green"] { background: var(--chart-series-6); }
  .swatch[data-swatch-color="burgundy"] { background: var(--chart-series-5); }

  /* ---- size -----------------------------------------------------------
     Only medium is token-bound (control-lg, stroke-thick); every other size
     is an authored raw value, exactly as extracted from Figma (spec issue). */
  :host([size="xxxsmall"]) { --zds-avatar-size: 24px; --zds-avatar-ring-weight: 1px; --zds-avatar-initials-font-size: 8px; }
  :host([size="xxsmall"]) { --zds-avatar-size: 32px; --zds-avatar-ring-weight: 1.33px; --zds-avatar-initials-font-size: 10.67px; }
  :host([size="xsmall"]) { --zds-avatar-size: 36px; --zds-avatar-ring-weight: 1.5px; --zds-avatar-initials-font-size: 12px; }
  :host([size="small"]) { --zds-avatar-size: 40px; --zds-avatar-ring-weight: 1.67px; --zds-avatar-initials-font-size: 13.33px; }
  :host,
  :host([size="medium"]) { --zds-avatar-size: var(--control-lg); --zds-avatar-ring-weight: var(--stroke-thick); --zds-avatar-initials-font-size: var(--label-large-font-size); }
  :host([size="large"]) { --zds-avatar-size: 60px; --zds-avatar-ring-weight: 2.5px; --zds-avatar-initials-font-size: 20px; }
  :host([size="xlarge"]) { --zds-avatar-size: 80px; --zds-avatar-ring-weight: 3.33px; --zds-avatar-initials-font-size: 26.67px; }
  :host([size="xxlarge"]) { --zds-avatar-size: 120px; --zds-avatar-ring-weight: 5px; --zds-avatar-initials-font-size: 40px; }
  :host([size="xxxlarge"]) { --zds-avatar-size: 200px; --zds-avatar-ring-weight: 8.33px; --zds-avatar-initials-font-size: 66.67px; }
`;var y=Object.defineProperty,w=Object.getOwnPropertyDescriptor,a=(e,o,l,d)=>{for(var n=d>1?void 0:d?w(o,l):o,h=e.length-1,c;h>=0;h--)(c=e[h])&&(n=(d?c(o,l,n):c(n))||n);return d&&n&&y(o,l,n),n};const u=["purple","blue","sea","yellow","orange","green","burgundy"],x=e=>e.startsWith("--")?`var(${e})`:/^[a-z][\w-]*(\/[\w-]+)+$/i.test(e)?`var(--${e.replace(/\//g,"-")})`:e;let t=class extends g{constructor(){super(...arguments),this.size="medium",this.type="initials",this.initials=null,this.swatchColor="purple",this.src=null,this.alt=null,this.icon=null,this.showClose=!1,this.closeLabel=null,this.showStatus=!0,this.status="available",this.statusIcon=null,this.statusLabel=null,this.showRing=!1}renderGlyph(e,o){const l=z[e];return l||console.warn(`<zds-avatar>: unknown icon "${e}"`),r`<span part=${o} class=${o} style="font-family:'${b.rounded}', sans-serif" aria-hidden="true"
      >${l??""}</span
    >`}render(){return r`
      <span part="avatar" class="content" data-type=${this.type}>
        ${this.type==="photo"?r`<img class="photo" src=${this.src??i} alt=${this.alt??""} />`:r`<span class="swatch" data-swatch-color=${u.includes(this.swatchColor)?this.swatchColor:"custom"}
              style=${u.includes(this.swatchColor)?i:`background: ${x(this.swatchColor)}`}>
              ${this.type==="initials"?r`<span class="initials">${this.initials??i}</span>`:this.icon?this.renderGlyph(this.icon,"content-icon"):i}
            </span>`}
      </span>

      ${this.showRing?r`<span part="ring" class="ring" aria-hidden="true"></span>`:i}

      ${this.showClose?r`<button
            part="close"
            class="badge badge--close"
            type="button"
            aria-label=${this.closeLabel??(this.alt?`Remove ${this.alt}`:"Remove")}
            @click=${()=>this.dispatchEvent(new Event("close",{bubbles:!0,composed:!0}))}
          >
            ${this.renderGlyph("close","badge-icon")}
          </button>`:i}
      ${this.showStatus?r`<span
            part="status"
            class="badge badge--status"
            data-status=${this.status}
            role=${this.statusLabel?"img":i}
            aria-label=${this.statusLabel??i}
            aria-hidden=${this.statusLabel?i:"true"}
          >
            ${this.status==="icon"?this.statusIcon?this.renderGlyph(this.statusIcon,"badge-icon"):i:this.renderGlyph(t.STATUS_GLYPH[this.status],"badge-icon")}
          </span>`:i}
    `}};t.styles=f;t.STATUS_GLYPH={available:"available",away:"away",busy:"busy",dnd:"dnd","on-shift":"on-shift",offline:"offline"};a([s({type:String,reflect:!0})],t.prototype,"size",2);a([s({type:String,reflect:!0})],t.prototype,"type",2);a([s({type:String})],t.prototype,"initials",2);a([s({type:String,attribute:"swatch-color",reflect:!0})],t.prototype,"swatchColor",2);a([s({type:String})],t.prototype,"src",2);a([s({type:String})],t.prototype,"alt",2);a([s({type:String})],t.prototype,"icon",2);a([s({type:Boolean,attribute:"show-close",reflect:!0})],t.prototype,"showClose",2);a([s({type:String,attribute:"close-label"})],t.prototype,"closeLabel",2);a([s({type:Boolean,attribute:"show-status",reflect:!0})],t.prototype,"showStatus",2);a([s({type:String,reflect:!0})],t.prototype,"status",2);a([s({type:String,attribute:"status-icon"})],t.prototype,"statusIcon",2);a([s({type:String,attribute:"status-label"})],t.prototype,"statusLabel",2);a([s({type:Boolean,attribute:"show-ring",reflect:!0})],t.prototype,"showRing",2);t=a([v("zds-avatar")],t);
