import{a as $,i as x,A as h,b as a}from"./lit-element-D_R2mqmO.js";import{n as l,t as S}from"./property-Dm4jgkQH.js";import{r as f}from"./state-Dil1y_mb.js";import{e as k}from"./query-BApjzB0v.js";import{e as y}from"./class-map-DfUhhTl4.js";import{o as g}from"./style-map-D2SEVPGE.js";import"./search-BkrEbNAR.js";import"./avatar-8oBMecke.js";import"./icon-D1eK0fjK.js";import"./pagination-CqfVcu4y.js";import"./checkbox-CFevqZmK.js";import"./icon-button-DyM33cAH.js";import"./dropdown-menu-nKUJTqTN.js";import"./menu-item-eGzeO7sI.js";import"./divider-1SkGxRxf.js";import"./select-4dvy_6oL.js";import"./tooltip-DXybOHas.js";import"./badge-label-at9_yfwY.js";const C=$`
  :host {
    display: flex;
    flex-direction: column;
    gap: var(--space-none);
    min-inline-size: 0;
    box-sizing: border-box;
    color: var(--foreground-primary);
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- shape ------------------------------------------------------------
     rounded: the table's outer corners take radius/element-md and clip its
     content, so the bars and cells follow the curve; they keep square
     corners of their own. sharp: square (spec gap: Figma leaves it a raw 0,
     radius/none is the token for it). */
  :host([shape="rounded"]) {
    border-radius: var(--radius-element-md);
    overflow: clip;
  }
  :host([shape="sharp"]) {
    border-radius: var(--radius-none);
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  /* ---- Table Controls / Table Footer: shared bar ---------------------- */
  .controls,
  .footer {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-md) var(--space-lg);
    background: var(--surface-section);
  }

  /* ---- Table Controls ------------------------------------------------- */
  .controls {
    justify-content: flex-end;
  }

  /* The selected count (Badge Label, info) holds the bar's start; the search
     and controls stay at its end. */
  .selected-count {
    display: flex;
    align-items: center;
    margin-inline-end: auto;
  }

  /* The search keeps its start width and gives way when the bar is tight. */
  .controls zds-search {
    flex: 0 1 auto;
  }

  .controls-slot {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }

  /* ---- Table Footer --------------------------------------------------- */
  .footer {
    justify-content: space-between;
  }

  /* The footer's start: the summary, then rows per page. */
  .footer-start {
    display: flex;
    align-items: center;
    gap: var(--space-xl);
    min-inline-size: 0;
  }

  .page-size {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }

  .page-size-label {
    font-family: var(--body-small-font-family);
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
    color: var(--foreground-secondary);
    white-space: nowrap;
  }

  /* The value can't size the field (it truncates), so the field is sized from
     the widest option: its digits, the field's padding, the gap and the
     chevron. The list grows to fit its rows. */
  .page-size zds-select {
    --zds-select-field-min-inline-size: calc(var(--digits) * 1ch + 2 * var(--space-md) + var(--space-2xs) + var(--control-icon-sm));
    --zds-select-list-min-inline-size: max-content;
    inline-size: max-content;
    font-variant-numeric: tabular-nums;
  }

  .page-details {
    margin: 0;
    font-family: var(--body-small-font-family);
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
    color: var(--foreground-secondary);
  }

  .pagination-slot {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    /* Stays at the inline end when there is no page summary. */
    margin-inline-start: auto;
  }

  /* ---- Table Content -------------------------------------------------- */
  .scroller {
    overflow-x: auto;
    overflow-y: visible;
  }

  /* verticalScroll (max-height): rows scroll inside the content under a header
     that sticks to its top. The header sits above the body, its frozen cells
     above both, so a frozen corner stays put whichever way it scrolls. */
  .scroller[data-capped] {
    overflow-y: auto;
  }
  .scroller[data-capped] thead th {
    position: sticky;
    inset-block-start: 0;
    z-index: 3;
  }
  .scroller[data-capped] thead th.frozen {
    z-index: 4;
  }
  .scroller[data-capped] thead th.frozen:not(.frozen-last) {
    z-index: 5;
  }

  table {
    /* separate, not collapse: sticky cells keep their own borders only in
       the separate model. */
    border-collapse: separate;
    border-spacing: 0;
    /* max-content, not 100%: a 100%-wide table squeezes the set column
       widths, which throws the frozen sticky offsets out. It grows past the
       container instead and the scroller scrolls; min 100% fills it when the
       columns are narrower. */
    inline-size: max-content;
    min-inline-size: 100%;
  }

  /* Once a column is resized every column holds its own width and the table
     their total: a resize only moves width between columns, and fixed layout
     lands each one exactly. Narrow content clips and ends in an ellipsis; a
     header clips its contents, not itself, so the resize grip still reaches
     over the cell's borders. */
  table[data-sized] {
    min-inline-size: 0;
    table-layout: fixed;
  }
  table[data-sized] td,
  table[data-sized] .head {
    overflow: hidden;
  }
  table[data-sized] td {
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  table[data-sized] .head,
  table[data-sized] .sort,
  table[data-sized] .titles {
    min-inline-size: 0;
  }
  table[data-sized] .text {
    display: block;
  }
  table[data-sized] .label,
  table[data-sized] .text,
  table[data-sized] .title,
  table[data-sized] .subtitle {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Visually hidden: the caption and the actions header's name. */
  .sr,
  caption {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  th,
  td {
    /* A set column width includes the padding. */
    box-sizing: border-box;
    padding: var(--space-md) var(--space-lg);
    background: var(--zds-table-cell-bg);
    text-align: start;
    vertical-align: middle;
  }

  /* ---- _Header Cell --------------------------------------------------- */
  th {
    --zds-table-cell-bg: var(--interactive-neutral-background-default);
    border-block: var(--stroke-thin) solid var(--border-default);
    font-weight: inherit;
  }

  th:hover {
    --zds-table-cell-bg: var(--interactive-neutral-background-hover);
  }

  /* Keyboard focus on the sort or filter button marks the whole cell. */
  th:has(:focus-visible) {
    --zds-table-cell-bg: var(--interactive-neutral-background-focused);
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: calc(-1 * var(--stroke-thick));
  }

  .head {
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
  }

  /* ---- _Label --------------------------------------------------------- */
  .label {
    font-family: var(--label-medium-font-family);
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
    color: var(--foreground-primary);
  }

  button {
    all: unset;
    box-sizing: border-box;
    cursor: pointer;
  }

  /* The sort control covers the label and glyph and grows to the cell. */
  .sort {
    flex: 1 1 auto;
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
    min-inline-size: 0;
  }

  .head > .label {
    flex: 1 1 auto;
  }

  /* ---- _Sort ---------------------------------------------------------- */
  /* Figma's _Sort is a two-tone vector (each caret its own colour). The code
     version draws one glyph per state: caret-sort unsorted, caret-up /
     caret-down once sorted (spec note: caret-sort can't colour its carets
     separately). */
  .sort-glyph {
    flex: none;
    color: var(--foreground-tertiary);
  }

  .sort:hover .sort-glyph {
    color: var(--foreground-secondary);
  }

  /* Spec warn: the active direction is bound to foreground/cursor, the
     text-caret token, not an interactive or brand token. Kept as specced. */
  th[aria-sort="ascending"] .sort-glyph,
  th[aria-sort="descending"] .sort-glyph {
    color: var(--foreground-cursor);
  }

  /* ---- trailing filter glyph ------------------------------------------ */
  /* Shown only on hover and focus (spec: _Header Cell shows the filter glyph
     on hover/focus). Opacity, not display, so it stays in the a11y tree and
     reachable by Tab — focusing it reveals it through :focus-within. */
  .filter {
    flex: none;
    display: inline-flex;
    margin-inline-start: auto;
    color: var(--foreground-primary);
    opacity: 0;
  }

  th:hover .filter,
  th:focus-within .filter,
  .filter.active,
  .filter[aria-expanded="true"] {
    opacity: 1;
  }

  /* _Label Filtered: a filtered column keeps its glyph showing, coloured as
     the active sort glyph is. */
  .filter.active {
    color: var(--foreground-cursor);
  }

  /* ---- _Header Cell Resize ---------------------------------------------- */
  /* A grip on the trailing edge, over the cell's own borders so it runs the
     full height. Hover shows interactive/neutral/border/hover; it stays while
     dragging; keyboard focus draws border/focus. */
  th.resizable:not(.frozen) {
    position: relative;
  }
  .resizer {
    position: absolute;
    inset-block: calc(-1 * var(--stroke-thin));
    inset-inline-end: 0;
    inline-size: var(--space-sm);
    cursor: col-resize;
    touch-action: none;
    outline: none;
    z-index: 1;
  }
  .resizer::after {
    content: "";
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    inline-size: var(--stroke-thick);
  }
  .resizer:hover::after,
  th.resizing .resizer::after {
    background: var(--interactive-neutral-border-hover);
  }
  .resizer:focus-visible::after {
    background: var(--border-focus);
  }
  :host(:has(th.resizing)) {
    user-select: none;
    cursor: col-resize;
  }

  /* ---- _Data Cell ----------------------------------------------------- */
  td {
    --zds-table-cell-bg: var(--interactive-neutral-background-default);
    border-block-end: var(--stroke-thin) solid var(--border-subtle);
    font-family: var(--body-small-font-family);
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
    color: var(--foreground-primary);
  }

  tbody tr:not([aria-disabled="true"], .empty):hover td {
    --zds-table-cell-bg: var(--interactive-neutral-background-hover);
  }

  tbody tr[aria-selected="true"] td {
    --zds-table-cell-bg: var(--interactive-neutral-background-selected);
  }

  /* Disabled: one state across the row (spec _Data Cell). Every cell, frozen
     ones included, keeps the plain fill (a disabled fill would hide the row's
     disabled checkbox), text turns foreground/disabled, and avatars and
     slotted content dim. No opacity token exists, so 0.5 is raw (spec gap). */
  tbody tr[aria-disabled="true"] td {
    --zds-table-cell-bg: var(--interactive-neutral-background-default);
    color: var(--foreground-disabled);
  }
  tbody tr[aria-disabled="true"] zds-avatar,
  tbody tr[aria-disabled="true"] td ::slotted(*) {
    opacity: 0.5;
    filter: grayscale(1);
  }
  /* Slotted controls in a disabled row don't take the pointer, unless
     disabled rows are open to selection. */
  :host(:not([allow-disabled-selection])) tbody tr[aria-disabled="true"] td ::slotted(*) {
    pointer-events: none;
  }

  :host([data-clickable]) tbody tr:not([aria-disabled="true"], .empty),
  :host([data-clickable][allow-disabled-selection]) tbody tr[aria-disabled="true"] {
    cursor: pointer;
  }

  /* ---- _Select Cell / _Actions Cell ---------------------------------------- */
  /* Fixed edge columns; the checkbox's or button's own target sets the row
     height. After a resize they keep the width they were locked at. */
  .select-col,
  th.select,
  td.select {
    inline-size: var(--select-width, calc(var(--control-target-min) + 2 * var(--space-md)));
  }
  .actions-col,
  th.actions,
  td.actions {
    inline-size: var(--actions-width, calc(var(--control-target-min) + 2 * var(--space-md)));
  }
  th.select,
  td.select,
  th.actions,
  td.actions {
    padding-block: 0;
    padding-inline: var(--space-md);
  }
  th.actions,
  td.actions {
    text-align: end;
  }

  /* ---- _Empty Row -------------------------------------------------------- */
  tr.empty td {
    text-align: center;
    color: var(--foreground-secondary);
  }

  /* ---- _Avatar and text ----------------------------------------------- */
  .avatar-text {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }

  .avatar-text zds-avatar {
    flex: none;
  }

  .titles {
    display: flex;
    flex-direction: column;
    min-inline-size: 0;
  }

  .title {
    color: var(--foreground-primary);
  }

  .subtitle {
    font-family: var(--body-xsmall-font-family);
    font-size: var(--body-xsmall-font-size);
    font-weight: var(--body-xsmall-font-weight);
    line-height: var(--body-xsmall-line-height);
    letter-spacing: var(--body-xsmall-letter-spacing);
    color: var(--foreground-secondary);
  }

  tr[aria-disabled="true"] .title,
  tr[aria-disabled="true"] .subtitle {
    color: var(--foreground-disabled);
  }

  /* ---- Table Content: columnPosition=frozen --------------------------- */
  .frozen {
    position: sticky;
    /* inset-inline-start is set per cell from the preceding column widths. */
    z-index: 1;
  }

  /* Earlier frozen columns sit above the last one, so its shadow blur falls
     only on the scrolling side. */
  .frozen:not(.frozen-last) {
    z-index: 2;
  }

  .frozen-last {
    border-inline-end: var(--stroke-thin) solid var(--border-default);
  }

  /* Shadow/medium-horizontal, cast once the columns have scrolled under the
     frozen ones. Spec warn: Figma binds offsetX to shadow/medium/y and
     offsetY to shadow/medium/x (same for small) — that swap is what makes it
     horizontal, and no horizontal-offset tokens exist, so it is kept. */
  .scroller[data-scrolled] .frozen-last {
    box-shadow:
      var(--shadow-medium-y) var(--shadow-medium-x) var(--shadow-medium-blur) var(--shadow-soft),
      var(--shadow-small-y) var(--shadow-small-x) var(--shadow-small-blur) var(--shadow-soft);
    /* Each row's cell casts its own shadow, and its blur bleeds up onto the
       row above (painted earlier at the same z-index), leaving a smudge at
       every row boundary. Clip to the inline-end side only; the large extent
       is just "unclipped", not a design value. */
    clip-path: inset(0 -100vw 0 0);
  }

  /* inline-end is the left in RTL. */
  :host(:dir(rtl)) .scroller[data-scrolled] .frozen-last {
    clip-path: inset(0 0 0 -100vw);
  }

  /* ---- _Table Menu --------------------------------------------------------- */
  /* A manual popover in the top layer at the position the table sets, holding
     a compact zds-dropdown-menu; the UA popover box is undone. */
  .menu[popover] {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    overflow: visible;
    color: inherit;
  }
  .menu [role="group"] {
    display: flex;
    flex-direction: column;
  }
  .menu-heading {
    padding: var(--space-xs) var(--space-md) var(--space-2xs);
    font-family: var(--label-small-font-family);
    font-size: var(--label-small-font-size);
    font-weight: var(--label-small-font-weight);
    line-height: var(--label-small-line-height);
    letter-spacing: var(--label-small-letter-spacing);
    color: var(--foreground-secondary);
  }
  .menu-divider {
    margin-block: var(--space-xs);
  }
`;var A=Object.defineProperty,L=Object.getOwnPropertyDescriptor,n=(e,t,s,i)=>{for(var r=i>1?void 0:i?L(t,s):t,d=e.length-1,p;d>=0;d--)(p=e[d])&&(r=(i?p(t,s,r):p(r))||r);return i&&r&&A(t,s,r),r};const z=e=>typeof e=="number"?`${e}px`:e??void 0,b=e=>e==null?"":typeof e=="string"?e:e.title,w=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),R=".text, .title, .subtitle, .label";let o=class extends x{constructor(){super(...arguments),this.columns=[],this.rows=[],this.hasControl=!0,this.hasFooter=!0,this.showSearch=!0,this.searchValue="",this.searchPlaceholder="Search",this.pageDetails="",this.pageDetailsFormat="Showing {from}-{to} of {total}",this.page=1,this.pageCount=1,this.sort=null,this.clientSide=!1,this.pageSize=0,this.pageSizeOptions=[],this.pageSizeLabel="Rows per page",this.filters={},this.clearFilterLabel="Clear filter",this.emptyLabel="No results",this.frozenColumns=0,this.maxHeight=null,this.selectable=!1,this.selectedRows=[],this.selectedCountFormat="{count} selected",this.selectAllLabel="Select all rows",this.selectRowLabel="Select row",this.disabledRows=[],this.allowDisabledSelection=!1,this.rowActions=[],this.onRowAction=null,this.actionsLabel="Actions",this.columnConfigure=!1,this.hiddenColumns=[],this.columnsLabel="Columns",this.showColumnsLabel="Show columns",this.freezeColumnsLabel="Freeze up to",this.noFrozenLabel="None",this.resizable=!1,this.minColumnWidth=80,this.tooltipDelay=500,this.caption=null,this.shape="rounded",this.scrolled=!1,this.frozenOffsets=[],this.menuFor=null,this.widths={},this.resizing=null,this.sized=!1,this.tipText="",this.tipAnchor=null,this.view=[],this.total=0,this.selectionSet=!1,this.menuTrigger=null,this.edgeWidths={},this.lockedWidths={},this.tipTimer=null,this.rowClickListeners=0,this.frozenObserver=null,this.onOutsideClick=e=>{const t=e.composedPath();!t.includes(this.menuEl)&&!(this.menuTrigger&&t.includes(this.menuTrigger))&&this.closeMenu(!1)}}addEventListener(e,t,s){super.addEventListener(e,t,s),e==="zds-row-click"&&t&&this.setRowClickListeners(this.rowClickListeners+1)}removeEventListener(e,t,s){super.removeEventListener(e,t,s),e==="zds-row-click"&&t&&this.setRowClickListeners(Math.max(0,this.rowClickListeners-1))}setRowClickListeners(e){this.rowClickListeners=e,this.toggleAttribute("data-clickable",e>0)}willUpdate(e){if(e.has("selectedRows")&&e.get("selectedRows")!==void 0&&(this.selectionSet=!0),e.has("rows")&&!this.selectionSet){const t=this.rows.filter(s=>s.selected).map(s=>s.key);t.join()!==this.selectedRows.join()&&(this.selectedRows=t)}this.computeView()}updated(e){for(const t of this.renderRoot.querySelectorAll(".resizer"))t.setAttribute("aria-valuenow",String(Math.round(t.closest("th").getBoundingClientRect().width)));(e.has("frozenColumns")||e.has("columns")||e.has("hiddenColumns")||e.has("selectable"))&&this.observeFrozen()}disconnectedCallback(){var e;super.disconnectedCallback(),this.closeMenu(!1),this.hideTip(),(e=this.frozenObserver)==null||e.disconnect(),this.frozenObserver=null}get shown(){return this.columns.filter(e=>!this.hiddenColumns.includes(e.key))}computeView(){if(!this.clientSide){this.view=this.rows,this.total=this.rows.length;return}const e=this.searchValue.trim().toLowerCase(),t=Object.entries(this.filters).filter(([,d])=>d.length);let s=this.rows.filter(d=>t.some(([p,c])=>!c.includes(b(d.cells[p])))?!1:e?this.shown.some(p=>{const c=d.cells[p.key];return(typeof c=="object"&&c?`${c.title} ${c.subtitle??""}`:b(c)).toLowerCase().includes(e)}):!0);const i=this.sort,r=i&&this.columns.find(d=>d.key===i.key);if(i&&r){const d=r.compare??((c,u)=>w.compare(b(c.cells[i.key]),b(u.cells[i.key]))),p=i.direction==="descending"?-1:1;s=[...s].sort((c,u)=>p*d(c,u))}if(this.total=s.length,this.pageSize>0){const d=Math.max(1,Math.ceil(s.length/this.pageSize));this.page>d&&(this.page=d),this.page<1&&(this.page=1),s=s.slice((this.page-1)*this.pageSize,this.page*this.pageSize)}this.view=s}get pages(){return this.clientSide&&this.pageSize>0?Math.max(1,Math.ceil(this.total/this.pageSize)):this.pageCount}get summary(){if(this.pageDetails||!this.clientSide)return this.pageDetails;const e=this.pageSize>0?this.pageSize:this.total,t=this.total?(this.page-1)*e+1:0,s=this.total?Math.min(this.total,t+e-1):0;return this.pageDetailsFormat.replace("{from}",String(t)).replace("{to}",String(s)).replace("{total}",String(this.total))}restart(){this.clientSide&&(this.page=1)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}isDisabled(e){return!!e.disabled||this.disabledRows.includes(e.key)}isActionable(e){return!this.isDisabled(e)||this.allowDisabledSelection}isSelected(e){return this.selectedRows.includes(e.key)}rowName(e){var t;return b(e.cells[(t=this.shown[0])==null?void 0:t.key])||e.key}setSelection(e,t){if(!e.length)return;const s=new Set(this.selectedRows);e.forEach(i=>t?s.add(i.key):s.delete(i.key)),this.selectionSet=!0,this.selectedRows=Array.from(s),this.emit("zds-selection-change",{selectedRows:this.selectedRows,rows:e,selected:t})}toggleAll(){const e=this.view.filter(s=>this.isActionable(s)),t=e.length>0&&e.every(s=>this.isSelected(s));this.setSelection(t?e:e.filter(s=>!this.isSelected(s)),!t)}onRowClick(e){this.isActionable(e)&&this.emit("zds-row-click",{row:e})}actionsFor(e){var t;return e.actions===null?[]:(t=e.actions)!=null&&t.length?e.actions:this.rowActions}get hasActions(){return this.rowActions.length>0||this.rows.some(e=>{var t;return!!((t=e.actions)!=null&&t.length)})}get lead(){return this.selectable?1:0}observeFrozen(){var s;(s=this.frozenObserver)==null||s.disconnect(),this.frozenObserver=null;const e=Math.min(this.frozenColumns,this.shown.length);if(e<=0){this.frozenOffsets.length&&(this.frozenOffsets=[]);return}const t=Array.from(this.renderRoot.querySelectorAll("thead th")).slice(0,e+this.lead);this.frozenObserver=new ResizeObserver(()=>this.measureFrozen(t)),t.forEach(i=>this.frozenObserver.observe(i)),this.measureFrozen(t)}measureFrozen(e){let t=0;const s=e.map(r=>{const d=t;return t+=r.getBoundingClientRect().width,d});s.length===this.frozenOffsets.length&&s.every((r,d)=>r===this.frozenOffsets[d])||(this.frozenOffsets=s)}frozenFor(e){return e>=this.frozenColumns?null:{classes:{frozen:!0,"frozen-last":e===Math.min(this.frozenColumns,this.shown.length)-1},insetInlineStart:`${this.frozenOffsets[e+this.lead]??0}px`}}edgeCell(e){const t=e==="select"&&this.frozenColumns>0;return{classes:{[e]:!0,frozen:t},style:t?g({insetInlineStart:"0px"}):h}}onScroll(e){this.hideTip(),this.menuFor&&this.closeMenu(!1);const t=Math.abs(e.currentTarget.scrollLeft)>0;t!==this.scrolled&&(this.scrolled=t)}onSearchInput(e){const t=e.currentTarget.value??"";t!==this.searchValue&&(this.searchValue=t,this.restart(),this.emit("zds-search-change",{value:t}))}cycleSort(e){var i;const t=((i=this.sort)==null?void 0:i.key)===e.key?this.sort.direction:null,s=t===null?{key:e.key,direction:"ascending"}:t==="ascending"?{key:e.key,direction:"descending"}:null;this.sort=s,this.restart(),this.emit("zds-sort-change",{sort:s})}onPageChange(e){this.page=e.detail.page}onPageSize(e){const t=Number(e.detail.value);!t||t===this.pageSize||(this.pageSize=t,this.page=1,this.emit("zds-page-size-change",{pageSize:t}))}filterOptionsFor(e){return e.filterOptions?e.filterOptions:Array.from(new Set(this.rows.map(t=>b(t.cells[e.key])).filter(Boolean))).sort((t,s)=>w.compare(t,s))}setFilter(e,t){const s={...this.filters};t.length?s[e]=t:delete s[e],this.filters=s,this.restart(),this.emit("zds-filter-change",{filters:s,key:e})}onFilterClick(e,t){this.emit("zds-filter",{key:e.key}),this.clientSide&&this.toggleMenu("filter",e.key,t.currentTarget)}setColumnShown(e,t){const s=this.hiddenColumns.filter(i=>i!==e.key);this.hiddenColumns=t?s:[...s,e.key],this.frozenColumns=Math.min(this.frozenColumns,this.shown.length),this.emit("zds-column-settings-change",{hiddenColumns:this.hiddenColumns,frozenColumns:this.frozenColumns})}setFrozen(e){e!==this.frozenColumns&&(this.frozenColumns=e,this.emit("zds-column-settings-change",{hiddenColumns:this.hiddenColumns,frozenColumns:this.frozenColumns}))}isOpen(e,t){var s;return((s=this.menuFor)==null?void 0:s.kind)===e&&this.menuFor.key===t}menuItems(){var e;return Array.from(((e=this.menuEl)==null?void 0:e.querySelectorAll("zds-menu-item:not([disabled])"))??[])}focusItem(e){var t,s;(s=(t=e==null?void 0:e.shadowRoot)==null?void 0:t.querySelector(".row"))==null||s.focus()}focusTrigger(e){var t,s;(s=((t=e==null?void 0:e.shadowRoot)==null?void 0:t.querySelector("button"))??e)==null||s.focus()}async toggleMenu(e,t,s){if(this.isOpen(e,t))return this.closeMenu();this.closeMenu(!1),this.menuTrigger=s,this.menuFor={kind:e,key:t},await this.updateComplete;const i=this.menuEl;i.matches(":popover-open")||i.showPopover(),this.placeMenu(e==="filter"?"start":"end"),document.addEventListener("click",this.onOutsideClick,!0),await Promise.all(this.menuItems().map(r=>r.updateComplete)),this.focusItem(this.menuItems()[0])}placeMenu(e){const t=this.menuEl,s=this.menuTrigger.getBoundingClientRect(),i=t.getBoundingClientRect(),r=parseFloat(getComputedStyle(this).getPropertyValue("--space-2xs"))||0,d=getComputedStyle(this).direction==="rtl";let c=e==="start"!==d?s.left:s.right-i.width;c=Math.min(Math.max(0,c),window.innerWidth-i.width);const u=s.bottom+r,m=u+i.height>window.innerHeight&&s.top-r-i.height>0?s.top-r-i.height:u;t.style.left=`${c}px`,t.style.top=`${m}px`}closeMenu(e=!0){var t;this.menuFor&&(document.removeEventListener("click",this.onOutsideClick,!0),(t=this.menuEl)!=null&&t.matches(":popover-open")&&this.menuEl.hidePopover(),this.menuFor=null,e&&this.focusTrigger(this.menuTrigger),this.menuTrigger=null)}onMenuKeydown(e){const t=this.menuItems(),s=t.findIndex(i=>e.composedPath().includes(i));e.key==="Escape"?this.closeMenu():e.key==="Tab"?this.closeMenu(!1):e.key==="ArrowDown"||e.key==="ArrowUp"?(e.preventDefault(),this.focusItem(t[(s+(e.key==="ArrowDown"?1:-1)+t.length)%t.length])):(e.key==="Home"||e.key==="End")&&(e.preventDefault(),this.focusItem(t[e.key==="Home"?0:t.length-1]))}runAction(e,t){var i;if(e.disabled)return;this.closeMenu();const s=this.rows.indexOf(t);(i=this.onRowAction)==null||i.call(this,e.key,t,s),this.emit("zds-row-action",{action:e.key,row:t,rowIndex:s})}isResizable(e){return this.resizable&&e.resizable!==!1}widthOf(e){const t=this.widths[e.key];return t!==void 0?`${t}px`:z(e.width)}lockWidths(){if(this.sized)return;const e={...this.widths};for(const t of this.renderRoot.querySelectorAll("thead th")){const s=t.getBoundingClientRect().width;t.classList.contains("select")?this.edgeWidths.select=s:t.classList.contains("actions")?this.edgeWidths.actions=s:t.dataset.key&&(this.lockedWidths[t.dataset.key]=s,e[t.dataset.key]===void 0&&(e[t.dataset.key]=s))}this.widths=e,this.sized=!0}lockedTotal(){const e=this.shown.map(t=>this.widthOf(t)??"0px");return this.selectable&&this.edgeWidths.select&&e.push(`${this.edgeWidths.select}px`),this.hasActions&&this.edgeWidths.actions&&e.push(`${this.edgeWidths.actions}px`),`calc(${e.join(" + ")})`}neighbours(e){const t=this.shown,s=t.indexOf(e),i=t.slice(s+1).filter(r=>this.isResizable(r));return i.length?i:t.slice(0,s).reverse().filter(r=>this.isResizable(r))}declaredWidth(e){const t=e.width;return typeof t=="number"?t:typeof t=="string"&&/^\d+(\.\d+)?px$/.test(t)?parseFloat(t):this.lockedWidths[e.key]}setWidth(e,t,s){this.lockWidths();const i=s??this.widths,r={...i},d=i[e.key],p=this.neighbours(e);let c=Math.max(this.minColumnWidth,Math.round(t??this.declaredWidth(e)))-d;if(c>0){let u=c;for(const m of p){const v=Math.min(u,Math.max(0,r[m.key]-this.minColumnWidth));if(r[m.key]-=v,u-=v,!u)break}c-=u}else c<0&&p.length?r[p[0].key]-=c:c=0;r[e.key]=d+c,!this.shown.every(u=>r[u.key]===this.widths[u.key])&&(this.widths=r,this.emit("zds-column-resize",{key:e.key,width:r[e.key],widths:r}))}startResize(e,t){if(t.button!==0)return;t.preventDefault();const s=t.currentTarget,i=t.clientX;this.lockWidths();const r={...this.widths},d=r[e.key],p=getComputedStyle(this).direction==="rtl"?-1:1;try{s.setPointerCapture(t.pointerId)}catch{}this.resizing=e.key;const c=m=>this.setWidth(e,d+p*(m.clientX-i),r),u=()=>{s.removeEventListener("pointermove",c),s.removeEventListener("pointerup",u),s.removeEventListener("pointercancel",u),this.resizing=null};s.addEventListener("pointermove",c),s.addEventListener("pointerup",u),s.addEventListener("pointercancel",u)}onResizeKey(e,t){const s=t.shiftKey?64:16,i=getComputedStyle(this).direction==="rtl"?"ArrowLeft":"ArrowRight",r=i==="ArrowRight"?"ArrowLeft":"ArrowRight";this.lockWidths();const d=this.widths[e.key];if(t.key===i)this.setWidth(e,d+s);else if(t.key===r)this.setWidth(e,d-s);else if(t.key==="Home")this.setWidth(e,this.minColumnWidth);else if(t.key==="Escape"||t.key==="Delete")this.setWidth(e,null);else return;t.preventDefault()}onPointerOver(e){const t=e.composedPath().find(i=>i instanceof HTMLElement&&i.matches(R));if(t===this.tipAnchor&&t||(this.hideTip(),!t))return;const s=this.columns.find(i=>{var r;return i.key===((r=t.closest("td, th"))==null?void 0:r.dataset.key)});!s||s.tooltip===!1||s.tooltip!==!0&&s.tooltipOnEllipsisOnly===!1||s.tooltip!==!0&&t.scrollWidth<=t.clientWidth||(this.tipTimer=setTimeout(()=>{var i;this.tipText=((i=t.textContent)==null?void 0:i.trim())??"",this.tipAnchor=t,this.updateComplete.then(()=>this.tipEl&&(this.tipEl.open=!0))},this.tooltipDelay))}hideTip(){this.tipTimer&&clearTimeout(this.tipTimer),this.tipTimer=null,this.tipAnchor=null}renderSelectedCount(){if(!this.selectable)return h;const e=this.selectedRows.length;return a`<div class="selected-count" role="status">
      ${e?a`<zds-badge-label variant="info" shape=${this.shape}>${this.selectedCountFormat.replace("{count}",String(e))}</zds-badge-label>`:h}
    </div>`}renderSettingsButton(){return this.columnConfigure?a`<zds-icon-button
      class="column-settings"
      flavour="outline-subtle"
      size="small"
      shape=${this.shape}
      icon="settings"
      label=${this.columnsLabel}
      .expanded=${this.isOpen("columns","")}
      @click=${e=>this.toggleMenu("columns","",e.currentTarget)}
    ></zds-icon-button>`:h}renderSelectAll(){if(!this.selectable)return h;const e=this.view.filter(i=>this.isActionable(i)),t=e.filter(i=>this.isSelected(i)).length,s=this.edgeCell("select");return a`<th scope="col" class=${y(s.classes)} style=${s.style}>
      <zds-checkbox
        size="medium"
        aria-label=${this.selectAllLabel}
        .checked=${e.length>0&&t===e.length}
        .indeterminate=${t>0&&t<e.length}
        .disabled=${e.length===0}
        @change=${this.toggleAll}
      ></zds-checkbox>
    </th>`}renderSelectCell(e){if(!this.selectable)return h;const t=this.edgeCell("select");return a`<td class=${y(t.classes)} style=${t.style} @click=${s=>s.stopPropagation()}>
      <zds-checkbox
        size="medium"
        aria-label=${`${this.selectRowLabel}: ${this.rowName(e)}`}
        .checked=${this.isSelected(e)}
        .disabled=${!this.isActionable(e)}
        @change=${()=>this.isActionable(e)&&this.setSelection([e],!this.isSelected(e))}
      ></zds-checkbox>
    </td>`}renderActionsCell(e){if(!this.hasActions)return h;const t=this.actionsFor(e);return a`<td class="actions" @click=${s=>s.stopPropagation()}>
      ${t.length?a`<zds-icon-button
            flavour="subtle"
            size="small"
            shape=${this.shape}
            icon="more-vertical"
            label=${`${this.actionsLabel}: ${this.rowName(e)}`}
            .expanded=${this.isOpen("row",e.key)}
            .disabled=${!this.isActionable(e)}
            @click=${s=>this.toggleMenu("row",e.key,s.currentTarget)}
          ></zds-icon-button>`:h}
    </td>`}renderResizer(e){return!this.isResizable(e)||!this.neighbours(e).length?h:a`<div
      class="resizer"
      role="separator"
      aria-orientation="vertical"
      aria-label=${`Resize ${e.header}`}
      aria-valuemin=${this.minColumnWidth}
      tabindex="0"
      @pointerdown=${t=>this.startResize(e,t)}
      @dblclick=${()=>this.setWidth(e,null)}
      @keydown=${t=>this.onResizeKey(e,t)}
      @click=${t=>t.stopPropagation()}
    ></div>`}renderHeader(e,t){var u,m;const s=this.frozenFor(t),i=this.widthOf(e),r={...i?{inlineSize:i,minInlineSize:i}:{},...s?{insetInlineStart:s.insetInlineStart}:{}},d=((u=this.sort)==null?void 0:u.key)===e.key?this.sort.direction:null,p=d==="ascending"?"caret-up":d==="descending"?"caret-down":"caret-sort",c=a`<span class="label">${e.header}</span>`;return a`<th
      scope="col"
      data-key=${e.key}
      class=${y({...s==null?void 0:s.classes,resizable:this.isResizable(e),resizing:this.resizing===e.key})}
      style=${g(r)}
      aria-sort=${e.sortable?d??"none":h}
    >
      <div class="head">
        ${e.sortable?a`<button class="sort" type="button" @click=${()=>this.cycleSort(e)}>
              ${c}<zds-icon class="sort-glyph" name=${p} size="small" .iconStyle=${"rounded"}></zds-icon>
            </button>`:c}
        ${e.filterable?a`<button
              class=${y({filter:!0,active:!!((m=this.filters[e.key])!=null&&m.length)})}
              type="button"
              aria-label=${`Filter ${e.header}`}
              aria-expanded=${this.clientSide?String(this.isOpen("filter",e.key)):h}
              @click=${v=>this.onFilterClick(e,v)}
            >
              <zds-icon name="filter" size="small" .iconStyle=${"rounded"}></zds-icon>
            </button>`:h}
      </div>
      ${this.renderResizer(e)}
    </th>`}renderValue(e){if(e==null)return"";if(typeof e=="string")return a`<span class="text">${e}</span>`;const t=e.avatar;return a`<div class="avatar-text">
      ${t?a`<zds-avatar
            size="xxxsmall"
            type=${t.src?"photo":"initials"}
            src=${t.src??h}
            initials=${t.initials??h}
            alt=${e.title}
            .showRing=${!1}
            .showStatus=${!1}
            .showClose=${!1}
          ></zds-avatar>`:h}
      <div class="titles">
        <span class="title">${e.title}</span>
        ${e.subtitle?a`<span class="subtitle">${e.subtitle}</span>`:h}
      </div>
    </div>`}renderRow(e){const t=this.selectable?this.isSelected(e):!!e.selected;return a`<tr
      aria-selected=${t?"true":h}
      aria-disabled=${this.isDisabled(e)?"true":h}
      @click=${()=>this.onRowClick(e)}
    >
      ${this.renderSelectCell(e)}
      ${this.shown.map((s,i)=>{const r=this.frozenFor(i);return a`<td data-key=${s.key} class=${y((r==null?void 0:r.classes)??{})} style=${r?g({insetInlineStart:r.insetInlineStart}):h}>
          <slot name=${`cell-${e.key}-${s.key}`}>${this.renderValue(e.cells[s.key])}</slot>
        </td>`})}
      ${this.renderActionsCell(e)}
    </tr>`}renderMenuItems(){const e=this.menuFor;if((e==null?void 0:e.kind)==="row"){const t=this.rows.find(s=>s.key===e.key);return(t?this.actionsFor(t):[]).map(s=>a`<zds-menu-item leading-icon=${s.icon??h} .disabled=${!!s.disabled} @click=${()=>t&&this.runAction(s,t)}>${s.label}</zds-menu-item>`)}if((e==null?void 0:e.kind)==="filter"){const t=this.columns.find(i=>i.key===e.key);if(!t)return h;const s=this.filters[t.key]??[];return a`${this.filterOptionsFor(t).map(i=>a`<zds-menu-item
          type="checkbox"
          .selected=${s.includes(i)}
          @change=${r=>{const d=r.currentTarget.selected;this.setFilter(t.key,d?[...s.filter(p=>p!==i),i]:s.filter(p=>p!==i))}}
          >${i}</zds-menu-item
        >`)}${s.length?a`<zds-menu-item
            leading-icon="close"
            @click=${()=>{this.setFilter(t.key,[]),this.closeMenu()}}
            >${this.clearFilterLabel}</zds-menu-item
          >`:h}`}if((e==null?void 0:e.kind)==="columns"){const t=this.shown;return a`<div role="group" aria-labelledby="show-columns">
          <div class="menu-heading" id="show-columns">${this.showColumnsLabel}</div>
          ${this.columns.map(s=>{const i=!this.hiddenColumns.includes(s.key);return a`<zds-menu-item
              type="checkbox"
              .selected=${i}
              .disabled=${s.hideable===!1||i&&t.length===1}
              @change=${r=>this.setColumnShown(s,r.currentTarget.selected)}
              >${s.header}</zds-menu-item
            >`})}
        </div>
        <zds-divider class="menu-divider" aria-hidden="true"></zds-divider>
        <div role="group" aria-labelledby="freeze-columns">
          <div class="menu-heading" id="freeze-columns">${this.freezeColumnsLabel}</div>
          ${[{label:this.noFrozenLabel,count:0},...t.map((s,i)=>({label:s.header,count:i+1}))].map(s=>a`<zds-menu-item type="radio" .selected=${Math.min(this.frozenColumns,t.length)===s.count} @change=${()=>this.setFrozen(s.count)}
              >${s.label}</zds-menu-item
            >`)}
        </div>`}return h}renderMenu(){var s;const e=this.menuFor,t=(e==null?void 0:e.kind)==="columns"?this.columnsLabel:(e==null?void 0:e.kind)==="filter"?`Filter ${((s=this.columns.find(i=>i.key===e.key))==null?void 0:s.header)??""}`:this.actionsLabel;return a`<div class="menu" popover="manual" role="menu" aria-label=${t} @keydown=${this.onMenuKeydown}>
      ${e?a`<zds-dropdown-menu compact ?rounded=${this.shape==="rounded"}>${this.renderMenuItems()}</zds-dropdown-menu>`:h}
    </div>`}renderPageSize(){if(!this.pageSizeOptions.length)return h;const e=Math.max(...this.pageSizeOptions.map(t=>String(t).length));return a`<div class="page-size">
      <span class="page-size-label" aria-hidden="true">${this.pageSizeLabel}</span>
      <zds-select
        size="small"
        compact
        shape=${this.shape}
        style=${g({"--digits":String(e)})}
        accessible-label=${this.pageSizeLabel}
        .options=${this.pageSizeOptions.map(t=>({value:String(t)}))}
        .value=${String(this.pageSize)}
        @zds-value-change=${this.onPageSize}
      ></zds-select>
    </div>`}render(){const e=this.maxHeight!==null&&this.maxHeight!=="";return a`
      ${this.hasControl?a`<div part="controls" class="controls">
            ${this.renderSelectedCount()}
            ${this.showSearch?a`<zds-search
                  shape=${this.shape}
                  size="small"
                  flavour="default"
                  .value=${this.searchValue}
                  placeholder=${this.searchPlaceholder}
                  label=${this.searchPlaceholder}
                  @input=${this.onSearchInput}
                ></zds-search>`:h}
            <div class="controls-slot"><slot name="controls"></slot>${this.renderSettingsButton()}</div>
          </div>`:h}
      <div
        part="scroller"
        class="scroller"
        ?data-scrolled=${this.scrolled}
        ?data-capped=${e}
        style=${e?g({maxBlockSize:z(this.maxHeight)}):h}
        @scroll=${this.onScroll}
      >
        <table
          part="table"
          ?data-sized=${this.sized}
          style=${this.sized?g({inlineSize:this.lockedTotal(),"--select-width":this.edgeWidths.select?`${this.edgeWidths.select}px`:void 0,"--actions-width":this.edgeWidths.actions?`${this.edgeWidths.actions}px`:void 0}):h}
          @pointerover=${this.onPointerOver}
          @pointerleave=${this.hideTip}
        >
          ${this.caption?a`<caption>${this.caption}</caption>`:h}
          <colgroup>
            ${this.selectable?a`<col class="select-col" />`:h}
            ${this.shown.map(t=>a`<col style=${this.widthOf(t)?g({width:this.widthOf(t)}):h} />`)}
            ${this.hasActions?a`<col class="actions-col" />`:h}
          </colgroup>
          <thead>
            <tr>
              ${this.renderSelectAll()}${this.shown.map((t,s)=>this.renderHeader(t,s))}${this.hasActions?a`<th scope="col" class="actions"><span class="sr">${this.actionsLabel}</span></th>`:h}
            </tr>
          </thead>
          <tbody>
            ${this.view.length?this.view.map(t=>this.renderRow(t)):a`<tr class="empty">
                  <td colspan=${this.shown.length+this.lead+(this.hasActions?1:0)}>${this.emptyLabel}</td>
                </tr>`}
          </tbody>
        </table>
      </div>
      ${this.hasFooter?a`<div part="footer" class="footer">
            <div class="footer-start">
              ${this.summary?a`<p class="page-details" aria-live="polite">${this.summary}</p>`:h}${this.renderPageSize()}
            </div>
            <div class="pagination-slot">
              <slot name="pagination"
                ><zds-pagination
                  outline
                  ?rounded=${this.shape==="rounded"}
                  .page=${this.page}
                  .pageCount=${this.pages}
                  @zds-page-change=${this.onPageChange}
                ></zds-pagination
              ></slot>
            </div>
          </div>`:h}
      ${this.renderMenu()}
      ${this.tipAnchor?a`<zds-tooltip class="cell-tip" no-describe shape=${this.shape} .anchor=${this.tipAnchor}>${this.tipText}</zds-tooltip>`:h}
    `}};o.styles=C;n([l({attribute:!1})],o.prototype,"columns",2);n([l({attribute:!1})],o.prototype,"rows",2);n([l({type:Boolean,attribute:"has-control",reflect:!0})],o.prototype,"hasControl",2);n([l({type:Boolean,attribute:"has-footer",reflect:!0})],o.prototype,"hasFooter",2);n([l({type:Boolean,attribute:"show-search",reflect:!0})],o.prototype,"showSearch",2);n([l({type:String,attribute:"search-value"})],o.prototype,"searchValue",2);n([l({type:String,attribute:"search-placeholder"})],o.prototype,"searchPlaceholder",2);n([l({type:String,attribute:"page-details"})],o.prototype,"pageDetails",2);n([l({type:String,attribute:"page-details-format"})],o.prototype,"pageDetailsFormat",2);n([l({type:Number})],o.prototype,"page",2);n([l({type:Number,attribute:"page-count"})],o.prototype,"pageCount",2);n([l({attribute:!1})],o.prototype,"sort",2);n([l({type:Boolean,attribute:"client-side",reflect:!0})],o.prototype,"clientSide",2);n([l({type:Number,attribute:"page-size"})],o.prototype,"pageSize",2);n([l({attribute:!1})],o.prototype,"pageSizeOptions",2);n([l({type:String,attribute:"page-size-label"})],o.prototype,"pageSizeLabel",2);n([l({attribute:!1})],o.prototype,"filters",2);n([l({type:String,attribute:"clear-filter-label"})],o.prototype,"clearFilterLabel",2);n([l({type:String,attribute:"empty-label"})],o.prototype,"emptyLabel",2);n([l({type:Number,attribute:"frozen-columns"})],o.prototype,"frozenColumns",2);n([l({attribute:"max-height",converter:e=>e!==null&&/^\d+(\.\d+)?$/.test(e)?Number(e):e})],o.prototype,"maxHeight",2);n([l({type:Boolean,reflect:!0})],o.prototype,"selectable",2);n([l({attribute:!1})],o.prototype,"selectedRows",2);n([l({type:String,attribute:"selected-count-format"})],o.prototype,"selectedCountFormat",2);n([l({type:String,attribute:"select-all-label"})],o.prototype,"selectAllLabel",2);n([l({type:String,attribute:"select-row-label"})],o.prototype,"selectRowLabel",2);n([l({type:Array,attribute:"disabled-rows"})],o.prototype,"disabledRows",2);n([l({type:Boolean,attribute:"allow-disabled-selection",reflect:!0})],o.prototype,"allowDisabledSelection",2);n([l({attribute:!1})],o.prototype,"rowActions",2);n([l({attribute:!1})],o.prototype,"onRowAction",2);n([l({type:String,attribute:"actions-label"})],o.prototype,"actionsLabel",2);n([l({type:Boolean,attribute:"column-configure",reflect:!0})],o.prototype,"columnConfigure",2);n([l({attribute:!1})],o.prototype,"hiddenColumns",2);n([l({type:String,attribute:"columns-label"})],o.prototype,"columnsLabel",2);n([l({type:String,attribute:"show-columns-label"})],o.prototype,"showColumnsLabel",2);n([l({type:String,attribute:"freeze-columns-label"})],o.prototype,"freezeColumnsLabel",2);n([l({type:String,attribute:"no-frozen-label"})],o.prototype,"noFrozenLabel",2);n([l({type:Boolean,reflect:!0})],o.prototype,"resizable",2);n([l({type:Number,attribute:"min-column-width"})],o.prototype,"minColumnWidth",2);n([l({type:Number,attribute:"tooltip-delay"})],o.prototype,"tooltipDelay",2);n([l({type:String})],o.prototype,"caption",2);n([l({type:String,reflect:!0})],o.prototype,"shape",2);n([f()],o.prototype,"scrolled",2);n([f()],o.prototype,"frozenOffsets",2);n([f()],o.prototype,"menuFor",2);n([f()],o.prototype,"widths",2);n([f()],o.prototype,"resizing",2);n([f()],o.prototype,"sized",2);n([f()],o.prototype,"tipText",2);n([f()],o.prototype,"tipAnchor",2);n([k(".menu")],o.prototype,"menuEl",2);n([k(".cell-tip")],o.prototype,"tipEl",2);o=n([S("zds-table")],o);
