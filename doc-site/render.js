// Turns a Markdown page from the repo (content/docs.js) into an interactive page.
//
// Everything here keys off the *shape* of the markdown (headings, lists,
// tables, checkboxes, bold labels), never off specific wording, so pages keep
// rendering when the Markdown changes. Things it does:
//   - links between repo files arrive as site links (build-docs.py); others open in a new tab
//   - each "## Heading" becomes a section; the right-hand "On this page" list
//   - "## ⚡ ..." tips become tip cards: matched to their section, plus one at the top
//   - groups of "### Heading" become accordions (checklist groups stay open)
//   - "- [ ]" lists become checklists you can tick (saved in this browser)
//   - a table whose first column is "Step" becomes a clickable step flow, and
//     the matching "## Step" sections get "Step n of N" badges + next/prev
//   - bold values like **Breaking** or **Yes** in tables become colored chips
//   - lists of "**Term:** definition" become a term grid (filterable if long)
//   - lists where every item starts with a link become cards
//   - code blocks get a Copy button; a missing image falls back to a link to the source
window.ZdsRender = (function () {
  const C = window.DOCS;
  const S = window.ZDS_SITE;
  const slugify = s => s.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
  // Bold values that read better as chips. Unknown values are left alone.
  const CHIPS = {
    'bug / fix': 'blue', 'update': 'green', 'new': 'lime', 'breaking': 'dark',
    'yes': 'green', 'good candidate': 'lime', 'not now': 'neutral', 'no': 'grey'
  };

  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  function fixLinks(root) {
    root.querySelectorAll('a[href]').forEach(a => {
      const href = a.getAttribute('href');
      if (/^(guide|section|component|foundation|colors|status|whats-new)\.html/.test(href)) { a.classList.add('internal'); return; }
      if (/^https?:/.test(href)) {
        a.target = '_blank'; a.rel = 'noopener';
        const host = new URL(href).hostname;
        const svc = /figma/.test(host) ? 'Figma' : /github/.test(host) ? 'GitHub' : '';
        a.classList.add('ext');
        if (svc) a.dataset.svc = svc;
      }
    });
  }

  function chips(root) {
    root.querySelectorAll('td strong, th strong').forEach(s => {
      const tone = CHIPS[s.textContent.trim().toLowerCase()];
      if (tone) s.classList.add('chip', 'chip-' + tone);
    });
  }

  function checklists(root, key) {
    root.querySelectorAll('ul, ol').forEach((list, li) => {
      const boxes = [...list.children].filter(i => i.querySelector(':scope > input[type=checkbox], :scope > p > input[type=checkbox]'));
      if (!boxes.length) return;
      list.classList.add('checklist');
      const store = `zds-check:${key}:${li}`;
      const saved = JSON.parse(localStorage.getItem(store) || '{}');
      const head = el('div', 'check-head');
      const count = el('span', 'check-count');
      const bar = el('span', 'check-bar', '<span></span>');
      const reset = el('button', 'link-btn', 'Reset');
      head.append(count, bar, reset);
      list.before(head);
      const update = () => {
        const done = boxes.filter(i => i.querySelector('input').checked).length;
        count.textContent = `${done} of ${boxes.length} done`;
        bar.firstChild.style.width = (100 * done / boxes.length) + '%';
        head.classList.toggle('complete', done === boxes.length);
      };
      boxes.forEach(item => {
        const input = item.querySelector('input');
        const id = item.textContent.trim().slice(0, 60);
        input.disabled = false;
        input.checked = !!saved[id];
        item.classList.toggle('done', input.checked);
        // Make the whole row clickable.
        const label = el('label');
        const text = el('span', 'check-text');
        input.remove();
        while (item.childNodes.length) text.append(item.firstChild);
        // Tasks in loose lists arrive wrapped in <p>; unwrap so the text flows.
        text.querySelectorAll(':scope > p').forEach(pp => pp.replaceWith(...pp.childNodes));
        label.append(input, text);
        item.append(label);
        input.addEventListener('change', () => {
          saved[id] = input.checked; localStorage.setItem(store, JSON.stringify(saved));
          item.classList.toggle('done', input.checked); update();
        });
      });
      reset.addEventListener('click', () => {
        boxes.forEach(i => { i.querySelector('input').checked = false; i.classList.remove('done'); });
        localStorage.removeItem(store); Object.keys(saved).forEach(k => delete saved[k]); update();
      });
      update();
    });
  }

  function termLists(root) {
    let total = 0;
    root.querySelectorAll('ul').forEach(ul => {
      if (ul.closest('.tip')) return;
      const items = [...ul.children];
      const termish = items.filter(li => {
        const f = li.firstElementChild;
        return f && f.tagName === 'STRONG' && li.firstChild === f && /:$/.test(f.textContent.trim());
      });
      if (items.length >= 2 && termish.length / items.length >= 0.7 && !ul.classList.contains('checklist')) {
        ul.classList.add('terms');
        termish.forEach(li => {
          const term = li.firstElementChild;
          term.textContent = term.textContent.trim().replace(/:$/, '');
          const def = el('span', 'term-def');
          while (term.nextSibling) def.append(term.nextSibling);
          li.append(def);
        });
        total += items.length;
      }
    });
    return total;
  }

  function linkCards(root) {
    root.querySelectorAll('ul').forEach(ul => {
      const items = [...ul.children];
      if (!items.length || ul.classList.contains('checklist')) return;
      const ok = items.every(li => li.firstElementChild && li.firstElementChild.tagName === 'A' && li.firstChild === li.firstElementChild);
      if (!ok) return;
      const grid = el('div', 'cards link-cards');
      items.forEach(li => {
        const a = li.firstElementChild;
        const card = el('a', 'card');
        card.href = a.href; if (a.target) { card.target = a.target; card.rel = 'noopener'; }
        const slug = (a.getAttribute('href').match(/[?&]p=([^#&]+)/) || [])[1];
        const icon = slug ? S.iconFor(slug) : S.icon(a.dataset.svc === 'Figma' ? 'figma-logo' : 'file-text');
        a.remove();
        const desc = li.innerHTML.replace(/^\s*[:–-]\s*/, '');
        card.innerHTML = `<span class="card-ic">${icon}</span><h3>${a.innerHTML}${a.target ? ' ↗' : ''}</h3><p>${desc}</p>`;
        grid.append(card);
      });
      ul.replaceWith(grid);
    });
  }

  function codeCopy(root) {
    root.querySelectorAll('pre').forEach(pre => {
      const b = el('button', 'copy-btn', 'Copy');
      b.addEventListener('click', () => {
        navigator.clipboard?.writeText(pre.innerText.replace(/Copy(ied)?$/, '').trim());
        b.textContent = 'Copied'; setTimeout(() => (b.textContent = 'Copy'), 1200);
      });
      pre.append(b);
    });
  }

  // Pages whose screenshot "peeks" up from the bottom of its frame (the bottom
  // of the image is cut off). Diagrams elsewhere show in full.
  const PEEK_PAGES = [];
  function images(root, sourceUrl, peek) {
    // Images show in a grey frame. An image alone in a paragraph replaces
    // that paragraph, so no empty gap is left around it.
    root.querySelectorAll('img').forEach(img => {
      const fig = el('figure', 'figure-box' + (peek ? ' peek' : ''));
      const p = img.parentElement;
      const alone = p && p.tagName === 'P' && p.children.length === 1 && !p.textContent.trim();
      (alone ? p : img).replaceWith(fig); fig.append(img);
      img.loading = 'lazy';
      img.addEventListener('click', () => window.open(img.src, '_blank'));
      img.addEventListener('error', () => {
        fig.className = 'img-missing';
        fig.innerHTML = sourceUrl ? `<span>🖼️</span><a href="${sourceUrl}" target="_blank" rel="noopener">Image: view it in the source ↗</a>` : '';
      });
    });
  }

  // "Prefer a picture?" and "See an example" paragraphs that link to a Figma frame also show that
  // frame live, embedded under the paragraph. Viewers need to be signed in to Figma.
  function figmaEmbeds(root) {
    root.querySelectorAll('p').forEach(p => {
      if (!/^(prefer a picture\?|see an example)/i.test(p.textContent.trim())) return;
      const a = [...p.querySelectorAll('a')].find(a => /figma\.com\/design\/[^/]+\/.*node-id=/.test(a.href));
      if (!a) return;
      const u = new URL(a.href);
      const key = u.pathname.split('/')[2];
      const node = u.searchParams.get('node-id');
      const src = `https://embed.figma.com/design/${key}/?node-id=${encodeURIComponent(node)}&embed-host=zebra-docs&footer=false`;
      const fig = el('figure', 'figma-embed');
      fig.innerHTML = `<iframe src="${src}" title="${a.textContent.trim()}" loading="lazy" allowfullscreen></iframe>
        <figcaption>Live from Figma. Not loading? Sign in to Figma, or <a href="${a.href}" target="_blank" rel="noopener">open it in Figma ↗</a></figcaption>`;
      p.after(fig);
    });
  }

  function tables(root) {
    root.querySelectorAll('table').forEach(t => {
      // Tables with a blank header row: drop the empty header.
      const head = t.querySelector('thead');
      if (head && !head.textContent.trim()) { head.remove(); t.classList.add('kv'); }
      const wrap = el('div', 'table-wrap'); t.replaceWith(wrap); wrap.append(t);
    });
  }

  // "Step | What happens | Who" tables -> a clickable flow, colored by who leads
  // each step, with arrows between steps and a legend.
  // Steps not every change needs (Early feedback) get a dashed border.
  const OPTIONAL_STEPS = ['early feedback'];
  const ownerOf = who => {
    const first = (who[0] || '').toLowerCase();
    return /engineering/.test(first) ? 'eng' : /anyone/.test(first) ? 'any' : 'ds';
  };
  function stepFlow(root, sectionIds) {
    const steps = [];
    root.querySelectorAll('table').forEach(t => {
      const heads = [...t.querySelectorAll('thead th')].map(th => th.textContent.trim().toLowerCase());
      if (heads[0] !== 'step') return;
      const rows = [...t.querySelectorAll('tbody tr')];
      const flow = el('ol', 'stepper flow');
      rows.forEach((tr, i) => {
        const cells = [...tr.children];
        const name = cells[0].textContent.trim();
        const id = slugify(name);
        steps.push({ name, id });
        const who = (cells[2] ? cells[2].textContent : '').split('+').map(s => s.trim()).filter(Boolean);
        const optional = OPTIONAL_STEPS.includes(name.toLowerCase());
        const li = el('li', `st-${ownerOf(who)}${optional ? ' st-optional' : ''}`);
        // Tiles show the step, what happens, and who's involved (one pill each, stacked).
        li.innerHTML = `<a ${sectionIds.has(id) ? `href="#${id}"` : ''}>
          <span class="st-num">${i + 1}</span>
          <span class="st-name">${name}</span>
          <span class="st-what">${cells[1] ? cells[1].innerHTML : ''}</span>
          <span class="st-who">${who.map(w => `<span class="who">${w[0].toUpperCase() + w.slice(1)}</span>`).join('')}</span></a>`;
        flow.append(li);
      });
      const legend = el('div', 'st-legend', `
        <span><i class="sw st-ds"></i>Design system team</span>
        <span><i class="sw st-eng"></i>Engineering</span>
        <span><i class="sw st-any"></i>Anyone</span>
        <span><i class="sw st-optional"></i>Not every change needs this step</span>`);
      const wrap = t.closest('.table-wrap') || t;
      wrap.before(flow); flow.after(legend);
      wrap.remove();
    });
    return steps;
  }
  // Split top-level content into <section>s by H2; H3 groups into accordions.
  function sectionize(root) {
    const out = el('div', 'doc');
    let sec = el('section', 'sec intro');
    out.append(sec);
    [...root.childNodes].forEach(n => {
      if (n.nodeType === 1 && n.tagName === 'H2') {
        sec = el('section', 'sec');
        const text = n.textContent.trim();
        sec.id = slugify(text);
        n.id = '';
        if (/^⚡/.test(text)) sec.classList.add('tips');
        sec.dataset.title = text.replace(/^⚡\s*/, '');
        out.append(sec);
      }
      sec.append(n);
    });
    out.querySelectorAll('section.sec').forEach(s => {
      // Drop trailing/leading horizontal rules inside a section; sections already have dividers.
      [...s.children].filter(c => c.tagName === 'HR').forEach(hr => hr.remove());
      const h3s = [...s.children].filter(c => c.tagName === 'H3');
      if (!h3s.length) return;
      const blocks = h3s.map(h => {
        const nodes = [h];
        let n = h.nextElementSibling;
        while (n && n.tagName !== 'H3') { nodes.push(n); n = n.nextElementSibling; }
        return nodes;
      });
      const anyChecklist = blocks.some(b => b.some(n => n.querySelector && n.querySelector('input[type=checkbox]')));
      if (anyChecklist || blocks.length < 2 || noAccordions) {
        blocks.forEach(b => {
          const card = el('div', 'sub-card');
          card.id = slugify(b[0].textContent);
          b[0].before(card); b.forEach(n => card.append(n));
        });
        return;
      }
      blocks.forEach((b, i) => {
        const d = el('details', 'acc');
        d.id = slugify(b[0].textContent);
        if (i === 0) d.open = true;
        const sum = el('summary'); sum.innerHTML = `<span>${b[0].innerHTML}</span>`;
        b[0].before(d); d.append(sum);
        b.slice(1).forEach(n => d.append(n));
        b[0].remove();
      });
    });
    return out;
  }


  // "⚡ ..." section -> one tip card, kept where the page has it.
  function placeTips(doc) {
    const sec = doc.querySelector('section.sec.tips');
    if (!sec) return;
    const h2 = sec.querySelector('h2');
    const tipTitle = h2 ? h2.textContent.replace(/^⚡\s*/, '').trim() : '';
    h2?.remove();
    const inner = [...sec.children].map(n => n.outerHTML).join('');
    const c = el('aside', 'tip bottom');
    c.innerHTML = `<span class="tip-ic">⚡</span><div class="tip-body"><span class="tip-label">${tipTitle}</span>${inner}</div>`;
    sec.replaceChildren(c);
  }
  // Set per render: show "### " groups as open cards instead of accordions.
  let noAccordions = false;
  function render(markdown, opts) {
    noAccordions = !!opts.noAccordions;
    const md = markdown.replace(/<!--[\s\S]*?-->/g, '');
    const root = el('div');
    root.innerHTML = marked.parse(md, { gfm: true });

    const h1 = root.querySelector('h1');
    const title = h1 ? h1.textContent.trim() : opts.title;
    if (h1) h1.remove();

    // A leading blockquote is a banner (e.g. "Draft: ..."); others are callouts.
    root.querySelectorAll('blockquote').forEach((q, i) => {
      const isFirst = q === root.firstElementChild || (i === 0 && !q.previousElementSibling);
      q.className = isFirst ? 'banner' : 'callout';
    });
    // The intro paragraphs (before any H2) form the page lead: the first one,
    // plus any paragraphs right after it, so the intro reads as one block.
    let lead = null;
    for (const n of root.children) {
      if (n.tagName === 'H2') break;
      if (n.tagName === 'P') { lead = n; break; }
    }
    // Only when the intro is just paragraphs; an intro with a table or list keeps
    // a single lead so the rest reads as normal text.
    const introEls = [];
    for (const n of root.children) { if (n.tagName === 'H2') break; if (n.tagName !== 'H1') introEls.push(n); }
    const onlyParas = introEls.every(n => n.tagName === 'P' || n.tagName === 'HR');
    if (lead) lead.classList.add('lead');
    if (onlyParas) for (let n = lead && lead.nextElementSibling; n && n.tagName === 'P'; n = n.nextElementSibling) n.classList.add('lead');

    // Notes marked "**Draft:** …" stay off the site.
    root.querySelectorAll('p').forEach(p => {
      const f = p.firstElementChild;
      if (f && f.tagName === 'STRONG' && p.firstChild === f && /^draft[:.]?$/i.test(f.textContent.trim())) p.remove();
    });
    fixLinks(root);
    tables(root);
    chips(root);
    if (opts.linkCards) linkCards(root);
    const doc = sectionize(root);
    const sectionIds = new Set([...doc.querySelectorAll('section.sec[id]')].map(s => s.id));
    // Step flows are off unless a page asks: a pattern table whose first column is "Step" is a plain table.
    const steps = opts.stepFlow ? stepFlow(doc, sectionIds) : [];
    checklists(doc, opts.key);
    placeTips(doc);
    const termCount = termLists(doc);
    codeCopy(doc);
    images(doc, opts.sourceUrl, PEEK_PAGES.includes(opts.key));
    figmaEmbeds(doc);

    // A paragraph that is only bold text is a sub-heading
    // ("**Making a change**"): give it heading spacing so groups separate.
    doc.querySelectorAll('p').forEach(p => {
      const kids = [...p.childNodes].filter(n => !(n.nodeType === 3 && !n.textContent.trim()));
      if (kids.length === 1 && kids[0].tagName === 'STRONG') p.classList.add('p-sub');
    });
    // Tables that share the same headers line their columns up.
    const byHead = {};
    doc.querySelectorAll('table').forEach(t => {
      const key = [...t.querySelectorAll('thead th')].map(th => th.textContent.trim()).join('|');
      if (key) (byHead[key] = byHead[key] || []).push(t);
    });
    Object.values(byHead).filter(g => g.length > 1).forEach(g => g.forEach(t => t.classList.add('aligned')));

    // Bold, used strategically: a bold label that starts a paragraph, list item,
    // or the first table column stays bold; bold in the middle of a sentence
    // (or in other table columns) is softened so pages are easier to scan.
    doc.querySelectorAll('strong').forEach(b => {
      if (b.classList.contains('chip')) return;
      const cell = b.closest('td, th');
      if (cell) { if (cell.cellIndex > 0) b.classList.add('soft-b'); return; }
      let n = b.previousSibling, leading = true;
      while (n) { if (n.nodeType === 3 ? n.textContent.trim() : n.nodeType === 1 && n.tagName !== 'INPUT') { leading = false; break; } n = n.previousSibling; }
      const parent = b.parentElement;
      if (!leading || !parent.matches('p, li, .check-text, label, .term-def, div')) b.classList.add('soft-b');
    });

    // Paragraphs that start with a bold question ("Making a change?") stand out.
    doc.querySelectorAll('p').forEach(p => {
      const f = p.firstElementChild;
      if (f && f.tagName === 'STRONG' && p.firstChild === f && /\?$/.test(f.textContent.trim())) p.classList.add('ask');
    });

    // Step badges + step pager on sections that match the step flow.
    if (steps.length) {
      steps.forEach((st, i) => {
        const s = doc.querySelector(`section.sec[id="${st.id}"]`);
        if (!s) return;
        s.classList.add('step-sec');
        const h = s.querySelector('h2');
        // "Step X of N" sits on its own line above the heading.
        h.insertAdjacentHTML('beforebegin', `<span class="step-badge">Step ${i + 1} of ${steps.length}</span>`);
        // Previous / next as buttons, side by side on the left.
        const prev = steps[i - 1], next = steps[i + 1];
        const chev = d => `<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        const LEFT = chev('M10 3.5 5.5 8l4.5 4.5'), RIGHT = chev('M6 3.5 10.5 8 6 12.5');
        s.insertAdjacentHTML('beforeend', `<div class="step-pager">${prev ? `<a class="step-btn" href="#${prev.id}">${LEFT}${prev.name}</a>` : ''}${next ? `<a class="step-btn next" href="#${next.id}">Next: ${next.name}${RIGHT}</a>` : ''}</div>`);
      });
    }
    // Hover link on section headings, to share a link to that spot.
    doc.querySelectorAll('section.sec[id] > h2, .sub-card[id] > h3').forEach(h => {
      const id = h.closest('[id]').id;
      const a = el('a', 'h-link'); a.href = '#' + id; a.title = 'Copy link to this section'; a.textContent = '#';
      a.addEventListener('click', e => {
        e.preventDefault(); history.replaceState(null, '', '#' + id);
        navigator.clipboard?.writeText(location.href);
        a.textContent = 'Copied'; setTimeout(() => (a.textContent = '#'), 1200);
      });
      h.append(a);
    });
    return { title, doc, steps, termCount };
  }

  return { render, slugify };
})();
