// Shared shell: header, footer, licence-stripe progress, command palette, reveal, photo fallback.
// Pages put <header id="top">, <footer id="foot"> and <body data-root="./"> (or "../") in the HTML.
(() => {
  const root = document.body.dataset.root || './';
  const page = (document.body.dataset.page || '').toLowerCase();
  const NAV = [['start', 'Start here'], ['buy', 'Buying guide'], ['planner', 'Planner'], ['cars', 'Cars'], ['tracks', 'Tracks'], ['series', 'Series'], ['setups', 'Setups'], ['gear', 'Gear']];
  const h = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const stripe = '<i class="stripe" aria-hidden="true"></i>';

  // ----- header and footer -----
  const top = document.getElementById('top');
  if (top) top.innerHTML = `<div class="container top__in">
    <a class="brand" href="${root}" aria-label="iRacing Guide, home">${stripe}<span>iRacing Guide</span></a>
    <nav class="nav" aria-label="Main"><ul>${NAV.map(([k, t]) => `<li><a href="${root}${k}/"${page === k ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></nav>
    <button class="find" type="button" id="findBtn" aria-label="Search the guide"><span>Search</span><kbd>Ctrl K</kbd></button></div>`;
  const foot = document.getElementById('foot');
  if (foot) foot.innerHTML = `<div class="container foot__in">
    <div class="stack"><a class="brand" href="${root}">${stripe}<span>iRacing Guide</span></a>
      <p class="muted">A free, unofficial guide to starting, buying and setting up in iRacing. Made by a fan, for newcomers.</p></div>
    <div><h2>Guides</h2><ul><li><a href="${root}start/">Start here</a></li><li><a href="${root}buy/">Buying guide</a></li><li><a href="${root}setups/">Setups</a></li><li><a href="${root}gear/">Gear</a></li></ul></div>
    <div><h2>Tools</h2><ul><li><a href="${root}planner/">Buy planner</a></li><li><a href="${root}series/">Season series</a></li><li><a href="${root}cars/">Cars</a></li><li><a href="${root}tracks/">Tracks</a></li></ul></div>
    <div><h2>Sources</h2><ul><li><a href="https://ir-core-sites.iracing.com/members/pdfs/iRacing_Sporting_Code.pdf" rel="noopener">iRacing Sporting Code</a></li><li><a href="https://www.iracing.com/membership/" rel="noopener">iRacing membership page</a></li><li><a href="https://github.com/bgenerowicz/iracing_schedule" rel="noopener">Schedule data</a></li><li><a href="https://irpa.racestatcentral.com/buytracks.php" rel="noopener">iRPA prices</a></li><li><a href="https://github.com/EgeTy/iracing_guide" rel="noopener">This site on GitHub</a></li></ul></div></div>
    <div class="container foot__legal"><p>Unofficial fan guide. Not affiliated with or endorsed by iRacing.com Motorsport Simulations. Car and track photographs and series data belong to iRacing.com and are shown for reference.</p>
    <p>Rules and prices checked against iRacing’s own pages on 10 December 2026 (Sporting Code V.2026.12.08). Prices change and exclude tax: check the store before you pay.</p></div>`;

  // ----- licence-stripe progress: scroll down the page and you are promoted from red to blue -----
  const bar = document.createElement('div');
  bar.className = 'progress stripe'; bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);
  let tick = false;
  const prog = () => { tick = false; const m = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty('--p', m > 0 ? Math.min(1, scrollY / m) : 0); };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(prog); } }, { passive: true });
  prog();

  // ----- reveal on scroll (content is visible without JS: the hidden state needs html.js) -----
  const rv = [...document.querySelectorAll('[data-reveal]')];
  if ('IntersectionObserver' in window && rv.length) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(el => io.observe(el));
    setTimeout(() => rv.forEach(el => el.classList.add('in')), 2500); // never leave content hidden
  } else rv.forEach(el => el.classList.add('in'));

  // ----- photos: try the small copy if the big one is missing, else show a plain tile -----
  addEventListener('error', e => {
    const i = e.target;
    if (!(i instanceof HTMLImageElement) || !i.classList.contains('ph')) return;
    const f = i.dataset.fallback;
    if (f && i.getAttribute('src') !== f) i.src = f; else i.classList.add('broken');
  }, true);

  // ----- count-up numbers: the final value is already in the HTML -----
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = +el.dataset.count; if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now(), d = 900;
      const step = t => { const k = Math.min(1, (t - t0) / d); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }); io.observe(el);
  });

  // ----- command palette: Ctrl/Cmd+K or "/" -----
  const items = () => {
    const out = NAV.map(([k, t]) => ({ t, s: 'Page', u: `${root}${k}/`, k: t.toLowerCase() }));
    if (typeof CARS !== 'undefined') {
      Object.values(CARS).forEach(c => out.push({ t: c.name, s: `Car, ${c.group}`, u: `${root}cars/#${c.id}`, i: c.img, k: (c.name + ' ' + c.group + ' car').toLowerCase() }));
      TRACKS.forEach(t => { if (t.id !== NCOMBINED) out.push({ t: t.name, s: `Track, ${t.country}`, u: `${root}tracks/#t${t.id}`, i: t.img, k: (t.name + ' ' + t.country + ' ' + t.region + ' track').toLowerCase() }); });
      SERIES.forEach((s, i) => out.push({ t: s.name, s: `Series, class ${s.lic}`, u: `${root}series/#s${RAW.indexOf(s)}`, k: (s.name + ' series class ' + s.lic).toLowerCase() }));
    }
    return out;
  };
  let pal, list, input, sel = 0, hits = [], all;
  const draw = () => {
    const q = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    // matches in the title beat matches in the country or class: "spa" finds Spa before Spain
    const rank = x => { const t = x.t.toLowerCase(); return q.every(w => t.startsWith(w)) ? 0 : q.every(w => t.includes(w)) ? 1 : 2; };
    hits = (q.length ? all.filter(x => q.every(w => x.k.includes(w))).sort((a, b) => rank(a) - rank(b)) : all.slice(0, 8)).slice(0, 12);
    sel = 0;
    list.innerHTML = hits.length ? hits.map((x, n) => `<li><a href="${x.u}" role="option" aria-selected="${n === 0}">${x.i ? `<img class="ph" loading="lazy" referrerpolicy="no-referrer" src="${x.i}" alt="">` : '<span></span>'}<span>${h(x.t)}</span><small>${h(x.s)}</small></a></li>`).join('') : '<li class="none">Nothing matches. Try a car, a track or a series name.</li>';
  };
  const move = d => { const a = list.querySelectorAll('a'); if (!a.length) return; a[sel].setAttribute('aria-selected', 'false'); sel = (sel + d + a.length) % a.length; a[sel].setAttribute('aria-selected', 'true'); a[sel].scrollIntoView({ block: 'nearest' }); };
  const open = () => {
    if (!pal) {
      all = items();
      pal = document.createElement('dialog'); pal.id = 'pal'; pal.setAttribute('aria-label', 'Search the guide');
      pal.innerHTML = '<input type="search" placeholder="Search cars, tracks, series, guides" aria-label="Search" autocomplete="off"><ul role="listbox"></ul>';
      document.body.append(pal); input = pal.querySelector('input'); list = pal.querySelector('ul');
      input.addEventListener('input', draw);
      input.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); move(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
        else if (e.key === 'Enter' && hits[sel]) location.href = hits[sel].u;
      });
      pal.addEventListener('click', e => { if (e.target === pal) pal.close(); });
    }
    input.value = ''; draw(); pal.showModal(); input.focus();
  };
  document.addEventListener('click', e => { if (e.target.closest('#findBtn')) open(); });
  addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) { e.preventDefault(); open(); }
  });

  // ----- decorative page-head photographs: data-photo="car:amg3" or "track:Spa" -----
  document.querySelectorAll('[data-photo]').forEach(el => {
    const [k, v] = el.dataset.photo.split(':');
    const o = k === 'car' ? CARS[v] : TRACKS.find(t => t.name === v);
    if (o) el.insertAdjacentHTML('afterbegin', photo(o, '', true).replace(' loading="lazy"', '').replace(/alt="[^"]*"/, 'alt=""'));
  });

  // ----- helpers for pages -----
  window.GUIDE = {
    root, h,
    // days until the season starts (>0), or the current race week 1..12, or 13 once it is over
    season() {
      const days = Math.floor((Date.now() - SEASON.start) / 864e5);
      return days < 0 ? { before: -days } : { week: Math.min(13, Math.floor(days / 7) + 1) };
    },
    // a priced plan card for PLANS[i]; `best` outlines it in purple
    pcard(i, best) {
      const p = PLANS[i], c = cost(p.cars.filter(x => CARS[x].price), p.tracks);
      const items = [...p.cars.map(x => CARS[x]), ...p.tracks.map(t => TRACKS[t])].slice(0, 4);
      return `<article class="pcard${best ? ' pcard--best' : ''}"><div class="thumbs">${items.map(o => photo(o)).join('')}</div><div class="pcard__body">${best ? '<span class="best">Best pick</span>' : ''}<span class="fig price">${money(c.total)}</span><h3>${h(p.name)}</h3><p class="muted">${h(p.why)}</p><a class="btn${best ? ' btn--primary' : ''}" href="${root}planner/#plan=${i}">Open in the planner</a></div></article>`;
    },
    // open the item named in the URL hash, e.g. cars/#amg3; returns the id
    hash: () => decodeURIComponent(location.hash.slice(1)),
  };
})();
