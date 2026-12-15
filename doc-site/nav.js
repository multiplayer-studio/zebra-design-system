// Shared top bar, sidebar, and site search. The Getting started, Guides, Patterns
// and Tools parts of the sidebar are built from content/docs.js (build-docs.py),
// so they follow the repo's Markdown: groups become headings, files become pages.
try { if (localStorage.getItem('zds-site-theme') === 'dark') document.documentElement.dataset.theme = 'dark'; } catch (e) {}
(function () {
  const C = window.DOCS;
  const file = location.pathname.split('/').pop() || 'index.html';
  const currentSlug = new URLSearchParams(location.search).get('p');

  // Presentation only. Unknown pages fall back to a default icon, so new pages
  // still show up without touching this file.
  // Site UI icons are Phosphor (content/site-icons.js, from build-site-icons.py).
  // Zebra's own icons are shown on the Icons foundation page.
  const ICONS = [
    ['design', 'compass'], ['distribution', 'package'], ['contributing', 'git-branch'], ['versioning', 'tag'],
    ['web-components', 'brackets-curly'], ['react', 'brackets-curly'], ['zeta', 'brackets-curly'], ['tokens', 'swatches'],
    ['icons', 'sparkle'], ['terms', 'book-bookmark'], ['devices', 'device-mobile'], ['binding', 'link'],
    ['composition', 'layout'], ['organisms', 'squares-four'], ['spacing', 'ruler'], ['camera', 'camera'],
    ['navigation', 'path'], ['controls', 'cursor-click'], ['states', 'arrows-clockwise'], ['sizes', 'device-mobile'],
    ['accessibility', 'person-arms-spread'], ['content', 'text-aa'], ['visual', 'palette'], ['ai', 'magic-wand'], ['data', 'chart-bar']
  ];
  const SECTION_ICONS = { start: 'rocket-launch', guides: 'book-open-text', patterns: 'layout', foundations: 'swatches', components: 'squares-four', tools: 'wrench', new: 'sparkle' };
  const svg = name => { const L = window.SITE_ICONS || {}; return L[name] || L['file-text'] || ''; };
  const icon = (name, cls = '') => `<span class="gicon ${cls}" aria-hidden="true">${svg(name)}</span>`;
  const TONES = ['blue', 'lime', 'green', 'sage', 'neutral', 'grey'];
  window.ZDS_SITE = {
    iconFor: slug => icon((ICONS.find(([k]) => slug.includes(k)) || [, 'file-text'])[1]),
    sectionIcon: key => icon(SECTION_ICONS[key] || 'file-text'),
    icon,
    toneFor: i => TONES[i % TONES.length],
    pageUrl: (slug, hash) => `guide.html?p=${slug}${hash ? '#' + hash : ''}`,
    sourceUrl: path => C && C.repo && path ? `${C.repo}/blob/main/${path}` : '',
    groups: C ? C.groups : []
  };
  const S = window.ZDS_SITE;

  const link = (href, label, active, cls = '') =>
    `<a href="${href}" class="${cls}${active ? ' active' : ''}"${active ? ' aria-current="page"' : ''}>${label}</a>`;

  // ---- Site structure ----
  // Top bar = big sections. Left nav = that section's pages.
  // Each group in content/docs.js is tagged with its tab by build-docs.py.
  const SECTIONS = [
    { key: 'start', title: 'Getting started', docs: true, intro: true, extra: [{ title: "What's new", href: 'whats-new.html' }] },
    { key: 'guides', title: 'Guides', docs: true, fallback: true },
    { key: 'patterns', title: 'Patterns', docs: true },
    { key: 'foundations', title: 'Foundations', pages: [
      { title: 'Color', href: 'colors.html' },
      { title: 'Typography', href: 'foundation.html?f=typography', key: 'typography' },
      { title: 'Spacing', href: 'foundation.html?f=spacing', key: 'spacing' },
      { title: 'Border radius', href: 'foundation.html?f=radius', key: 'radius' },
      { title: 'Border width', href: 'foundation.html?f=border', key: 'border' },
      { title: 'Elevation', href: 'foundation.html?f=elevation', key: 'elevation' },
      { title: 'Motion', href: 'foundation.html?f=motion', key: 'motion' },
      { title: 'Sizes', href: 'foundation.html?f=sizes', key: 'sizes' },
      { title: 'Icons', href: 'foundation.html?f=icons', key: 'icons' }
    ] },
    // Status overview first, then every component A to Z (content/components.js, from build-components.py).
    { key: 'components', title: 'Components', pages: [
      { title: 'Status overview', href: 'status.html' },
    ].concat(((window.ZDS_COMPONENTS || {}).components || []).map(c => ({ title: c.name, href: 'component.html?c=' + c.slug }))) },
    { key: 'tools', title: 'Tools', docs: true }
  ];
  const groupSection = g => g.section || 'guides';
  S.groupSection = groupSection;
  S.sections = SECTIONS.map(sec => ({
    ...sec,
    groups: sec.docs ? S.groups.filter(g => g.pages.length && groupSection(g) === sec.key) : null
  }));
  // Hide a docs tab with neither pages nor an overview of its own.
  S.sections = S.sections.filter(sec => (sec.pages && sec.pages.length) || (sec.groups && sec.groups.length) || (C && C.overviews && C.overviews[sec.key]));
  S.bareGroups = [];
  S.isBare = title => S.bareGroups.includes((title || '').trim().toLowerCase());
  S.foundationPages = SECTIONS.find(x => x.key === 'foundations').pages.filter(p => p.key);
  S.sectionUrl = key => `section.html?s=${key}`;
  // The three ways into Getting started (content/docs.js, from build-docs.py), as tiles.
  const ROLE_ICONS = { designer: 'magic-wand', builder: 'brackets-curly', manager: 'compass' };
  S.roles = (C && C.roles) || [];
  S.roleTiles = () => S.roles.map(r => `
      <a class="tile tile-role tile-${r.key}" href="guide.html?p=${r.slug}">
        <span class="tile-top"><span class="gicon" aria-hidden="true">${svg(ROLE_ICONS[r.key])}</span></span>
        <span class="tile-body"><span class="tile-kicker">Getting started as a</span><h2>${r.title}</h2><p>${r.blurb}</p></span>
      </a>`).join('');

  const params = new URLSearchParams(location.search);
  const pageGroup = currentSlug ? S.groups.find(g => g.pages.some(p => p.slug === currentSlug)) : null;
  const area = file === 'index.html' ? 'home'
    : file === 'colors.html' || file === 'foundation.html' ? 'foundations'
    : ['component.html', 'status.html'].includes(file) ? 'components'
    : file === 'whats-new.html' ? 'start'
    : file === 'section.html' ? (params.get('s') || 'guides')
    : pageGroup ? groupSection(pageGroup) : 'guides';
  S.area = area;
  const current = S.sections.find(x => x.key === area);
  const firstHref = sec => sec.pages ? sec.pages[0].href : S.sectionUrl(sec.key);
  const tab = sec => `<a class="tab${area === sec.key ? ' on' : ''}" href="${firstHref(sec)}">${sec.title}</a>`;

  let sidebar = '';
  const slug = t => t.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
  if (current) {
    sidebar = `<div class="nav-title">${current.title}</div>`;
    if (current.groups) {
      sidebar += link(S.sectionUrl(current.key), 'Overview', file === 'section.html');
      sidebar += current.groups.map(g => `
        ${current.groups.length > 1 && g.title && !S.isBare(g.title) && g.title.toLowerCase() !== current.title.toLowerCase() ? `<h4>${g.title}</h4>` : ''}
        ${g.pages.map(p => link(S.pageUrl(p.slug), p.title, file === 'guide.html' && currentSlug === p.slug, 'page-link')).join('')}`).join('');
      if (current.extra) sidebar += `<div class="nav-extra">${current.extra.map(p => link(p.href, p.title, file === p.href, 'page-link')).join('')}</div>`;
    } else {
      const here = file + (params.get('f') ? '?f=' + params.get('f') : params.get('c') ? '?c=' + params.get('c') : '');
      const isHere = p => p.href === here || (file === 'foundation.html' && !params.get('f') && p.key === 'typography');
      sidebar += current.pages.map(p => link(p.href, p.title, isHere(p), 'page-link')).join('');
    }
  }
  if (area === 'home' || (current && current.solo)) document.body.classList.add('no-sidebar');

  document.body.insertAdjacentHTML('afterbegin', `
    <header class="topbar">
      <button class="menu-btn" id="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">☰</button>
      <a class="logo" href="index.html" aria-label="Zebra Design System"><img src="assets/zebra-logo.svg" alt="" width="85" height="28"><span>Design System</span></a>
      <nav class="tabs-top" aria-label="Sections">${S.sections.map(tab).join('')}</nav>
      <span class="spacer"></span>
      <button class="theme-switch" id="theme-switch" type="button" role="switch" aria-checked="false" aria-label="Dark mode">
        <span class="ts-ic ts-sun" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></span><span class="ts-ic ts-moon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg></span><span class="ts-knob" aria-hidden="true"></span>
      </button>
      <div class="search">
        <input id="site-search" type="search" placeholder="Type to search" autocomplete="off" aria-label="Search pages and tokens">
        <span class="search-icon" aria-hidden="true">${svg('magnifying-glass')}</span>
        <kbd class="search-key" aria-hidden="true">/</kbd>
        <div class="search-results" id="search-results" hidden></div>
      </div>
    </header>
    <nav class="sidebar" id="site-nav" aria-label="${current ? current.title : 'Site'}">
      <div class="nav-areas">${S.sections.map(tab).join('')}</div>
      ${sidebar}</nav>
  `);

  // The current page's sections nest under it in the left nav, with scroll spy.
  // Left nav stays high level: pages only. In-page sections are not listed.
  S.mountPageSections = () => {};
  S._mountPageSectionsOld = secs => {
    const active = document.querySelector('.sidebar a.page-link.active');
    if (!active || secs.length < 2) return;
    const sub = document.createElement('div');
    sub.className = 'nav-sub';
    sub.innerHTML = secs.map(x => {
      const n = x.el.querySelector(':scope > .step-badge');
      const num = n ? (n.textContent.match(/\d+/) || [''])[0] + '. ' : '';
      return `<a href="#${x.id}" data-id="${x.id}">${num}${x.title}</a>`;
    }).join('');
    active.after(sub);
    const links = Object.fromEntries([...sub.querySelectorAll('a')].map(a => [a.dataset.id, a]));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      Object.values(links).forEach(a => a.classList.remove('on'));
      links[e.target.id]?.classList.add('on');
    }), { rootMargin: '-80px 0px -70% 0px' });
    secs.forEach(x => io.observe(x.el));
  };

  // Outline scroll spy (Getting started overview).
  S.mountOutlineSpy = () => {
    const links = [...document.querySelectorAll('.sidebar a.outline-link')];
    if (!links.length) return;
    const byId = Object.fromEntries(links.map(a => [a.dataset.id, a]));
    const targets = Object.keys(byId).map(id => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.remove('active'));
      byId[e.target.id]?.classList.add('active');
    }), { rootMargin: '-80px 0px -70% 0px' });
    targets.forEach(t => io.observe(t));
  };

  // Where a page's words live: when the file last changed, and a link to it in the repo.
  S.editLine = (d, note) => {
    if (!d) return '';
    const when = d.updated ? new Date(d.updated + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';
    const url = S.sourceUrl(d.docId);
    return `${note ? `<span>${note}</span>` : ''}${d.docId ? `<span>From <code>${d.docId}</code></span>` : ''}${when ? `<span>Last changed ${when}</span>` : ''}${url ? `<a href="${url}" target="_blank" rel="noopener">View source ↗</a>` : ''}`;
  };

  // Previous / next page inside Foundations and Components.
  S.mountStaticPager = () => {
    if (!current || !current.pages) return;
    const main = document.querySelector('main'); if (!main) return;
    main.querySelector('.page-pager')?.remove();
    const here = file + (params.get('f') ? '?f=' + params.get('f') : params.get('c') ? '?c=' + params.get('c') : '');
    let i = current.pages.findIndex(p => p.href === here);
    if (i < 0 && file === 'foundation.html') i = current.pages.findIndex(p => p.key === 'typography');
    if (i < 0) return;
    const prev = current.pages[i - 1], next = current.pages[i + 1];
    if (!prev && !next) return;
    main.insertAdjacentHTML('beforeend', `<nav class="page-pager">
      ${prev ? `<a href="${prev.href}"><small>Previous</small>${prev.title}</a>` : '<span></span>'}
      ${next ? `<a class="next" href="${next.href}"><small>Next</small>${next.title}</a>` : ''}</nav>`);
  };
  if (file !== 'foundation.html') document.addEventListener('DOMContentLoaded', S.mountStaticPager);

  // Mobile: sidebar slides in from the menu button.
  const menuBtn = document.getElementById('menu-btn');
  menuBtn.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  document.getElementById('site-nav').addEventListener('click', e => {
    if (e.target.closest('a')) document.body.classList.remove('nav-open');
  });

  // Back to top on long pages.
  const top = document.createElement('button');
  top.className = 'to-top'; top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = `<span class="to-top-ic" aria-hidden="true">${(window.SITE_ICONS || {})['caret-up'] || '↑'}</span><span class="to-top-label">Top</span>`;
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.append(top);
  window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 900), { passive: true });

  // ---------- Site search (doc pages, components, tokens and icons) ----------
  const index = [];
  const strip = md => md.replace(/<!--.*?-->/g, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*_>#|]/g, ' ').replace(/\s+/g, ' ').trim();
  const slugify = s => s.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
  if (C) {
    Object.entries(C.pages).forEach(([slug, p]) => {
      const parts = p.markdown.split(/^## /m);
      index.push({ title: p.title, section: '', text: strip(parts[0].replace(/^#.*$/m, '')), url: S.pageUrl(slug) });
      parts.slice(1).forEach(part => {
        const [head, ...body] = part.split('\n');
        index.push({ title: p.title, section: head.trim(), text: strip(body.join(' ')), url: S.pageUrl(slug, slugify(head.trim())) });
      });
    });
  }
  index.push({ title: 'Color', section: '', text: 'Color tokens', url: 'colors.html', icon: '' });

  ((window.ZDS_COMPONENTS || {}).components || []).forEach(c => index.push({ title: c.name, section: '', text: c.description || 'Component', url: 'component.html?c=' + c.slug, icon: '' }));
  if (C) Object.entries(C.overviews || {}).forEach(([key, o]) => {
    if (key === 'start' || !o) return;
    index.push({ title: o.title, section: '', text: strip(o.markdown.replace(/^#.*$/m, '')), url: S.sectionUrl(key) });
  });
  S.sections.forEach(sec => (sec.pages || []).forEach(p => {
    if (!index.some(e => e.url === p.href)) index.push({ title: p.title, section: '', text: sec.title, url: p.href, icon: '' });
  }));
  let tokensLoaded = false;
  const loadTokens = () => {
    if (tokensLoaded) return; tokensLoaded = true;
    const add = () => {
      (window.FOUNDATIONS?.tokens || []).forEach(t => {
        const pg = S.foundationPages.find(p => p.key === t.page);
        if (pg) index.push({ title: pg.title, section: t.name, text: (t.css || '') + ' ' + (t.description || ''), url: pg.href, icon: '' });
      });
      ((window.ZDS_ICONS || {}).icons || []).forEach(i => index.push({ title: 'Icons', section: i.name, text: i.category || '', url: 'foundation.html?f=icons', icon: '' }));
      (window.COLOR_TOKENS?.sets || []).forEach(set => set.tokens.forEach(t => index.push({ title: 'Color · ' + set.title, section: t.name, text: (t.css || '') + ' ' + (t.description || ''), url: 'colors.html#' + set.key, icon: '' })));
    };
    let pending = 0;
    [['FOUNDATIONS', 'content/foundations.js'], ['COLOR_TOKENS', 'content/colors.js']].forEach(([g, src]) => {
      if (window[g]) return;
      pending++; const sc = document.createElement('script'); sc.src = src;
      sc.onload = sc.onerror = () => { if (--pending === 0) { add(); input.dispatchEvent(new Event('input')); } };
      document.head.append(sc);
    });
    if (!pending) add();
  };

  const input = document.getElementById('site-search');
  input.addEventListener('focus', loadTokens, { once: true });
  const box = document.getElementById('search-results');
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { box.hidden = true; return; }
    const words = q.split(/\s+/);
    const hits = index
      .map(e => {
        const hay = (e.title + ' ' + e.section + ' ' + e.text).toLowerCase();
        if (!words.every(w => hay.includes(w))) return null;
        const score = (e.section.toLowerCase().includes(q) ? 3 : 0) + (e.title.toLowerCase().includes(q) ? 2 : 0) + 1;
        return { e, score };
      })
      .filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8);
    box.innerHTML = hits.length ? hits.map(({ e }) => {
      const i = e.text.toLowerCase().indexOf(words[0]);
      const snip = i < 0 ? e.text.slice(0, 90) : (i > 30 ? '…' : '') + e.text.slice(Math.max(0, i - 30), i + 70) + '…';
      return `<a href="${e.url}"><span class="sr-title">${esc(e.section || e.title)}</span>${e.section ? `<span class="sr-page">${esc(e.title)}</span>` : ''}<span class="sr-snip">${esc(snip)}</span></a>`;
    }).join('') : '<div class="sr-none">No matches</div>';
    box.hidden = false;
  });
  let sel = -1;
  const mark = () => box.querySelectorAll('a').forEach((a, i) => a.classList.toggle('sel', i === sel));
  input.addEventListener('input', () => { sel = 0; mark(); });
  input.addEventListener('keydown', e => {
    const items = box.querySelectorAll('a');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!items.length) return;
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; mark();
      items[sel].scrollIntoView({ block: 'nearest' });
    }
    if (e.key === 'Enter') { const a = items[Math.max(sel, 0)]; if (a) location.href = a.href; }
    if (e.key === 'Escape') { input.value = ''; box.hidden = true; input.blur(); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) box.hidden = true; });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); input.focus(); }
  });

  // A small "Copy" tooltip on anything that copies when clicked (token names,
  // icons, code blocks, section links), which changes to "Copied" on click.
  const tip = document.createElement('div');
  tip.className = 'copy-tip'; tip.setAttribute('role', 'status'); tip.hidden = true;
  document.body.appendChild(tip);
  const COPYABLE = '[data-copy], .copy-btn, .h-link';
  let tipFor = null, tipTimer = null;
  const placeTip = (t, text) => {
    tip.textContent = text; tip.hidden = false;
    const r = t.getBoundingClientRect(), w = tip.offsetWidth;
    tip.style.left = Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2)) + 'px';
    tip.style.top = (r.top - tip.offsetHeight - 8 < 64 ? r.bottom + 8 : r.top - tip.offsetHeight - 8) + 'px';
  };
  document.addEventListener('mouseover', e => {
    const t = e.target.closest(COPYABLE);
    if (!t || t === tipFor) return;
    tipFor = t; clearTimeout(tipTimer);
    t.removeAttribute('title');
    placeTip(t, 'Copy');
  });
  document.addEventListener('mouseout', e => {
    if (!tipFor || (e.relatedTarget && tipFor.contains(e.relatedTarget))) return;
    if (e.target.closest(COPYABLE) !== tipFor) return;
    tipFor = null; tipTimer = setTimeout(() => { tip.hidden = true; }, 150);
  });
  document.addEventListener('click', e => {
    const t = e.target.closest(COPYABLE); if (!t) return;
    clearTimeout(tipTimer); tipFor = t;
    placeTip(t, 'Copied');
    tip.classList.add('done');
    tipTimer = setTimeout(() => { tip.classList.remove('done'); if (tipFor === t) placeTip(t, 'Copy'); }, 1300);
  });
  addEventListener('scroll', () => { tip.hidden = true; tipFor = null; }, { passive: true });

  // Light / dark switch. The choice is kept in this browser.
  const themeBtn = document.getElementById('theme-switch');
  const setTheme = dark => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeBtn.setAttribute('aria-checked', String(dark));
    themeBtn.title = dark ? 'Switch to light' : 'Switch to dark';
  };
  setTheme(document.documentElement.dataset.theme === 'dark');
  themeBtn.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    setTheme(dark);
    try { localStorage.setItem('zds-site-theme', dark ? 'dark' : 'light'); } catch (e) {}
    dispatchEvent(new CustomEvent('zds-theme', { detail: dark ? 'dark' : 'light' }));
  });
})();
