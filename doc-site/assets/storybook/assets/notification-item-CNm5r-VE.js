import{a as m,i as u,A as n,b as c}from"./lit-element-D_R2mqmO.js";import{n as a,t as v}from"./property-Dm4jgkQH.js";import{r as y}from"./state-Dil1y_mb.js";import"./icon-D1eK0fjK.js";import"./notification-indicator-CqpNgrCm.js";import"./icon-indicator-C6tNQdef.js";import"./avatar-8oBMecke.js";const b=m`
  :host {
    display: block;
  }
  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  /* ---- root (anatomy) ------------------------------------------------- */
  .card {
    position: relative; /* anchors the group bar */
    box-sizing: border-box;
    display: flex;
    align-items: flex-start;
    gap: var(--space-sm);
    /* Fills its list; Figma's 360 is a fixed frame width with no token. */
    width: 100%;
    padding: var(--space-gutter) var(--space-card);
    border-radius: var(--radius-md);
    /* stroke/base is zero by default: a theming hook for high-contrast sets. */
    border: var(--stroke-base) solid var(--border-default);
    background: var(--surface-card);
    color: var(--foreground-primary);
  }

  /* ---- read ------------------------------------------------------------- */
  :host([read]) .card {
    background: transparent;
  }

  /* ---- content column --------------------------------------------------- */
  .content {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    flex: 1 1 auto;
    min-width: 0;
  }

  .message {
    display: flex;
    flex-direction: column;
    gap: var(--space-2xs);
  }

  .header {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }

  /* Fixed-width wrapper with space/sm top/bottom padding around the dot. */
  .dot-wrap {
    display: inline-flex;
    flex: none;
    padding: var(--space-sm) 0;
  }

  /* Spec issue "Dependency overrides": the unread dot is primary, not
     zds-notification-indicator's destructive. Recoloured through its public
     root part; a \`fill\` property on it would be the cleaner hook. */
  .dot::part(root) {
    background: var(--interactive-primary-background-default);
  }

  .title {
    flex: 1 1 auto;
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--label-large-font-family), system-ui, sans-serif;
    font-size: var(--label-large-font-size);
    font-weight: var(--label-large-font-weight);
    line-height: var(--label-large-line-height);
    letter-spacing: var(--label-large-letter-spacing);
    color: var(--foreground-primary);
  }
  /* Read follows Figma: label/large -> body/medium (spec issue
     "Metadata vs extracted"). */
  :host([read]) .title {
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    font-weight: var(--body-medium-font-weight);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
  }

  .meta {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: var(--space-2xs);
    padding: var(--space-3xs) 0;
  }

  .timestamp {
    white-space: nowrap;
    font-family: var(--label-small-font-family), system-ui, sans-serif;
    font-size: var(--label-small-font-size);
    font-weight: var(--label-small-font-weight);
    line-height: var(--label-small-line-height);
    letter-spacing: var(--label-small-letter-spacing);
    color: var(--foreground-tertiary);
  }

  /* Body: max two lines, truncated at the end. The full text stays in the DOM. */
  .body {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
    color: var(--foreground-primary);
  }

  /* The glyph is currentColor; the row carries foreground/link so the
     paperclip and the filename read as one. */
  .attachment {
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
    min-width: 0;
    color: var(--foreground-link);
  }

  .filename {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--label-small-font-family), system-ui, sans-serif;
    font-size: var(--label-small-font-size);
    font-weight: var(--label-small-font-weight);
    line-height: var(--label-small-line-height);
    letter-spacing: var(--label-small-letter-spacing);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--space-2xs);
    padding: var(--space-none) 0;
  }
  /* The slot itself is transparent to layout, so slotted buttons are the
     flex items and take the gap. */
  .actions slot {
    display: contents;
  }

  /* ---- group ------------------------------------------------------------
     Absolute, hanging from the card's bottom edge; width less space/md each
     side (Figma's "width less 24" at any width, not a fixed 336); height
     space/xs (4, no dedicated token); only the bottom corners rounded. */
  .group {
    position: absolute;
    top: 100%;
    left: var(--space-md);
    right: var(--space-md);
    height: var(--space-2xs);
    background: var(--border-focus);
    border-radius: 0 0 var(--radius-md) var(--radius-md);
  }
`,w=m`
    :host {
      box-sizing: border-box;
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      /* control/sm on all three flavours (spec issue "Binding drift": image
         was hug/unbound in Figma). */
      width: var(--control-sm);
      height: var(--control-sm);
      border-radius: var(--radius-pill);
      overflow: hidden;
    }
    :host([flavour="image"]) {
      background-position: center;
      background-size: cover;
      background-repeat: no-repeat;
    }
    /* Spec issue "Gaps": Figma's icon flavour carries a weight-1
       border/default stroke with no stroke token; bound to stroke/thin (1px). */
    :host([flavour="icon"]) {
      border: var(--stroke-thin) solid var(--border-default);
      color: var(--foreground-primary);
    }
`;var x=Object.defineProperty,z=Object.getOwnPropertyDescriptor,g=(t,r,l,o)=>{for(var i=o>1?void 0:o?z(r,l):r,d=t.length-1,p;d>=0;d--)(p=t[d])&&(i=(o?p(r,l,i):p(i))||i);return o&&i&&x(r,l,i),i};let h=class extends u{constructor(){super(...arguments),this.flavour="avatar",this.src=null,this.initials=null,this.icon="verified"}updated(){this.setAttribute("aria-hidden","true"),this.flavour==="image"&&this.src?this.style.backgroundImage=`url("${this.src}")`:this.style.removeProperty("background-image")}render(){return this.flavour==="avatar"?c`<zds-avatar
        size="xxsmall"
        type=${this.src?"photo":"initials"}
        src=${this.src??n}
        .initials=${this.initials}
        alt=""
        .showStatus=${!1}
        .showRing=${!1}
        .showClose=${!1}
      ></zds-avatar>`:this.flavour==="icon"?c`<zds-icon name=${this.icon} size="medium" .iconStyle=${"rounded"}></zds-icon>`:n}};h.styles=w;g([a({type:String,reflect:!0})],h.prototype,"flavour",2);g([a({type:String})],h.prototype,"src",2);g([a({type:String})],h.prototype,"initials",2);g([a({type:String})],h.prototype,"icon",2);h=g([v("zds-notification-leading-visual")],h);var $=Object.defineProperty,S=Object.getOwnPropertyDescriptor,s=(t,r,l,o)=>{for(var i=o>1?void 0:o?S(r,l):r,d=t.length-1,p;d>=0;d--)(p=t[d])&&(i=(o?p(r,l,i):p(i))||i);return o&&i&&$(r,l,i),i};const f=t=>t.assignedNodes().some(r=>r.nodeType===Node.ELEMENT_NODE||(r.textContent??"").trim()!=="");let e=class extends u{constructor(){super(),this.read=!1,this.group=!1,this.heading="Urgent Message",this.timestamp="Just now",this.message=null,this.attachment=null,this.urgent=!1,this.urgentLabel="Urgent",this.leading="avatar",this.src=null,this.initials=null,this.icon="verified",this.hasBody=!1,this.hasActions=!1,this.internals=this.attachInternals(),this.internals.role="article"}willUpdate(t){(t.has("heading")||t.has("read")||t.has("urgent")||t.has("urgentLabel"))&&(this.internals.ariaLabel=[this.heading,this.read?"read":"unread",this.urgent?this.urgentLabel.toLowerCase():""].filter(Boolean).join(", "))}onBodySlot(t){this.hasBody=f(t.target)}onActionsSlot(t){this.hasActions=f(t.target)}render(){const t=this.hasBody||!!this.message;return c`
      <div part="card" class="card">
        <zds-notification-leading-visual
          flavour=${this.leading}
          src=${this.src??n}
          .initials=${this.initials}
          .icon=${this.icon}
        ></zds-notification-leading-visual>

        <div class="content">
          <div class="message">
            <div class="header">
              ${this.read?n:c`<span class="dot-wrap" aria-hidden="true"
                    ><zds-notification-indicator class="dot" size="small"></zds-notification-indicator
                  ></span>`}
              <span part="title" class="title">${this.heading}</span>
              <span class="meta">
                <span class="timestamp">${this.timestamp}</span>
                ${this.urgent?c`<zds-icon-indicator
                      size="small"
                      icon="important-notification"
                      fill="--interactive-destructive-background-default"
                      label=${this.urgentLabel}
                    ></zds-icon-indicator>`:n}
              </span>
            </div>
            <div part="body" class="body" ?hidden=${!t}>
              ${this.message??n}<slot @slotchange=${this.onBodySlot}></slot>
            </div>
          </div>

          ${this.attachment?c`<div class="attachment">
                <zds-icon name="attachment" size="small"></zds-icon>
                <span class="filename">${this.attachment}</span>
              </div>`:n}

          <div class="actions" ?hidden=${!this.hasActions}>
            <slot name="actions" @slotchange=${this.onActionsSlot}></slot>
          </div>
        </div>

        ${this.group&&!this.read?c`<span class="group" aria-hidden="true"></span>`:n}
      </div>
    `}};e.styles=b;s([a({type:Boolean,reflect:!0})],e.prototype,"read",2);s([a({type:Boolean,reflect:!0})],e.prototype,"group",2);s([a({type:String})],e.prototype,"heading",2);s([a({type:String})],e.prototype,"timestamp",2);s([a({type:String})],e.prototype,"message",2);s([a({type:String})],e.prototype,"attachment",2);s([a({type:Boolean,reflect:!0})],e.prototype,"urgent",2);s([a({type:String,attribute:"urgent-label"})],e.prototype,"urgentLabel",2);s([a({type:String})],e.prototype,"leading",2);s([a({type:String})],e.prototype,"src",2);s([a({type:String})],e.prototype,"initials",2);s([a({type:String})],e.prototype,"icon",2);s([y()],e.prototype,"hasBody",2);s([y()],e.prototype,"hasActions",2);e=s([v("zds-notification-item")],e);
