// Shared shell: header, footer, licence-stripe progress, command palette, reveal, photo fallback.
// Pages put <header id="top">, <footer id="foot"> and <body data-root="./"> (or "../") in the HTML.
(() => {
  const root = document.body.dataset.root || './';
  // Pause motion on the home page holds on every page (the car lane, the setups demos' autoplay)
  try { if (localStorage.getItem('iracing.paused') === '1') document.documentElement.classList.add('paused'); } catch {}
  const page = (document.body.dataset.page || '').toLowerCase();
  const NAV = [['start', 'Start here'], ['buy', 'Buying guide'], ['planner', 'Planner'], ['setups', 'Setups'], ['cars', 'Cars'], ['tracks', 'Tracks'], ['series', 'Series'], ['oval', 'Oval'], ['dirt', 'Dirt'], ['gear', 'Gear']];
  const h = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const stripe = '<i class="stripe" aria-hidden="true"></i>';
  const icon = d => `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${d}</svg>`;
  const SEARCH = icon('<circle cx="6.5" cy="6.5" r="4.5"/><path d="M10 10l4 4"/>'), CLOSE = icon('<path d="M3 3l10 10M13 3L3 13"/>');
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || '');

  // ----- header and footer -----
  const top = document.getElementById('top');
  if (top) top.innerHTML = `<div class="container top__in">
    <a class="brand" href="${root}" aria-label="iRacing Guide, an unofficial fan guide, home">${stripe}<span>iRacing Guide<small>Unofficial fan guide</small></span></a>
    <nav class="nav" aria-label="Main"><ul>${NAV.map(([k, t]) => `<li><a href="${root}${k}/"${page === k ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></nav>
    <button class="find menu" type="button" id="menuBtn" aria-haspopup="dialog">Menu</button>
    <button class="find" type="button" id="findBtn" aria-label="Search the guide">${SEARCH}<span>Search</span><kbd>${mac ? '⌘ K' : 'Ctrl K'}</kbd></button></div>`;
  const foot = document.getElementById('foot');
  if (foot) foot.innerHTML = `<div class="container foot__in">
    <div class="stack"><a class="brand" href="${root}">${stripe}<span>iRacing Guide</span></a>
      <p class="muted">A free, unofficial guide to starting, buying and setting up in iRacing. Made by a fan, for newcomers.</p></div>
    <div><h2>Guides</h2><ul><li><a href="${root}start/">Start here</a></li><li><a href="${root}buy/">Buying guide</a></li><li><a href="${root}setups/">Setups</a></li><li><a href="${root}oval/">Oval</a></li><li><a href="${root}dirt/">Dirt</a></li><li><a href="${root}gear/">Gear</a></li></ul></div>
    <div><h2>Tools</h2><ul><li><a href="${root}planner/">Buy planner</a></li><li><a href="${root}series/">Season series</a></li><li><a href="${root}cars/">Cars</a></li><li><a href="${root}tracks/">Tracks</a></li></ul></div>
    <div><h2>Sources</h2><ul><li><a href="https://ir-core-sites.iracing.com/members/pdfs/iRacing_Sporting_Code.pdf" rel="noopener">iRacing Sporting Code</a></li><li><a href="https://www.iracing.com/membership/" rel="noopener">iRacing membership page</a></li><li><a href="https://github.com/bgenerowicz/iracing_schedule" rel="noopener">Schedule data</a></li><li><a href="https://irpa.racestatcentral.com/buytracks.php" rel="noopener">iRPA prices</a></li><li><a href="https://github.com/EgeTy/iracing_guide" rel="noopener">This site on GitHub</a></li></ul></div></div>
    <div class="container foot__legal"><p>Unofficial fan guide. Not affiliated with or endorsed by iRacing.com Motorsport Simulations. Car and track photographs and series data belong to iRacing.com and are shown for reference.</p>
    <p>Rules and prices checked against iRacing’s own pages on 10 December 2026 (Sporting Code V.2026.12.08). Prices change and exclude tax: check the store before you pay.</p></div>`;

  // ----- menu: below 60rem the section links live in a full-screen dialog -----
  let menu;
  document.addEventListener('click', e => {
    if (!e.target.closest('#menuBtn')) return;
    if (!menu) {
      menu = document.createElement('dialog'); menu.id = 'menu'; menu.setAttribute('aria-label', 'Menu');
      menu.innerHTML = `<button class="btn dlg__x" type="button" aria-label="Close menu">${CLOSE}</button><nav aria-label="Sections"><ol class="tower">${NAV.map(([k, t], i) => `<li><a href="${root}${k}/"${page === k ? ' class="on" aria-current="page"' : ''}><span class="pos">${i + 1}</span><span>${t}</span></a></li>`).join('')}</ol></nav>`;
      document.body.append(menu);
      menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('.dlg__x')) menu.close(); });
      matchMedia('(max-width: 76rem)').addEventListener('change', e => { if (!e.matches && menu.open) menu.close(); });
    }
    menu.showModal();
  });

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
    if (i.hasAttribute('srcset')) { i.removeAttribute('srcset'); i.removeAttribute('sizes'); return; } // retry with the plain src
    const f = i.dataset.fallback;
    if (f && i.getAttribute('src') !== f) i.src = f; else i.classList.add('broken');
  }, true);

  // ----- time-limited offer: the text is in the HTML, hidden once OFFER ends -----
  if (typeof OFFER !== 'undefined' && Date.now() >= OFFER.ends) document.querySelectorAll('[data-offer]').forEach(el => { el.hidden = true; });

  // ----- command palette: Ctrl/Cmd+K or "/" -----
  // guide topics: title, path with the section id, extra words people type
  const TOPICS = [
    ['Safety Rating', 'start/#ratings', 'sr clean racing licence promotion'], ['iRating', 'start/#ratings', 'irating skill rating splits'],
    ['Promotion and licence classes', 'start/#ratings', 'promoted rookie d c b a licence class mpr'], ['Demotion', 'start/#ratings', 'demoted licence'],
    ['Incident points', 'start/#incidents', 'incidents contact off track penalty 1x 2x 4x'], ['How to enter your first race', 'start/#steps', 'register signup join test drive'],
    ['Test drive and ghost racing', 'start/#steps', 'practice time trial time attack ai'], ['Rookie series this season', 'start/#rookie-series', 'free beginner'],
    ['Racing glossary', 'start/#glossary', 'mpr split official strength of field divisions ttrating ranked'], ['First week checklist', 'start/#first-week', 'todo beginner'],
    ['Membership prices', 'buy/#membership', 'cost subscription plan month year auto renew'], ['Free cars and tracks', 'buy/#free', 'included membership'],
    ['Price calculator', 'buy/#basket', 'basket total cost bundle'], ['Discounts', 'buy/#basket', 'volume loyalty bulk 10% 15% 20% 30% first purchase'],
    ['Participation credits', 'buy/#membership', 'credit race 8 weeks refund'], ['Spend less', 'buy/#savings', 'save money cheap budget'],
    ['Ready-made buying plans', 'buy/#plans', 'gt3 formula start cheap'], ['Fixed and open setups', 'setups/#fixed', 'fixed open setup series fixed vs open'],
    ['How a setup works', 'setups/#how', 'setup grip balance stability tyre life loop change one thing five laps'], ['Where to start a setup', 'setups/#order', 'setup order first step begin baseline sprint endurance high downforce tyres first'], ['Every setting, explained', 'setups/#settings', 'setup settings guide animations'],
    ['Camber', 'setups/#camber', 'negative camber wheel tilt inside edge'], ['Tyre pressure', 'setups/#pressure', 'psi inflation cold hot pressure minimum'],
    ['Toe', 'setups/#toe', 'toe in toe out alignment'], ['Aero balance and wings', 'setups/#aero-balance', 'wing downforce front rear understeer oversteer fast corners'],
    ['Springs', 'setups/#springs', 'spring rate stiffer softer suspension perch offset'], ['Dampers', 'setups/#dampers', 'shocks bump rebound compression damping'],
    ['Cross weight', 'setups/#cross-weight', 'crossweight bite wedge oval corner weight'], ['Gearing', 'setups/#gearing', 'gear ratio final drive top speed rev limiter'], ['Anti-roll bar', 'setups/#anti-roll', 'sway bar roll stabiliser body roll arb'],
    ['Ride height', 'setups/#ride-height', 'bottoming out nose down rake floor kerb'], ['Brake bias', 'setups/#brake-bias', 'brakes front rear lock up balance'],
    ['Brake pressure and ABS', 'setups/#brake-pressure', 'brakes anti-lock lockup'], ['Differential', 'setups/#differential', 'diff plates preload coast ramp lock traction'],
    ['Understeer and oversteer', 'setups/#diagnose', 'handling car fighting pushes loose tight rear symptoms fix entry mid exit'], ['Tyre temperatures', 'setups/#tyres', 'camber pressure tyre reader inside middle outside'],
    ['Setups by discipline', 'setups/#discipline', 'road formula oval dirt fixed open manuals start here'],
    ['Where setups live', 'setups/#sources', 'load setup garage my setups shared sto file baseline black box telemetry import export folder'], ['PC requirements', 'gear/#pc', 'system requirements windows graphics card gpu ram'],
    ['Wheels and pedals', 'gear/#controls', 'steering wheel force feedback gamepad direct drive vr'], ['Upgrade order', 'gear/#upgrade', 'pedals first rig display'],
    ['Oval racing for beginners', 'oval/', 'nascar oval stock car speedway free mini stock legends street stock'], ['Free oval cars', 'oval/#cars', 'mini stock legends street stock free'],
    ['Oval rookie series', 'oval/#rookie', 'oval rookie licence'], ['Oval etiquette', 'oval/#etiquette', 'pack racing drafting wall'],
    ['Dirt racing for beginners', 'dirt/', 'dirt oval dirt road rallycross sprint car late model off road'], ['Free dirt cars', 'dirt/#cars', 'mini stock street stock micro sprint pro 2 lite free'],
    ['Dirt rookie series', 'dirt/#rookie', 'dirt oval dirt road rallycross rookie licence'], ['Heavy contact on dirt', 'dirt/#contact', 'incident 2x 4x'],
    ['Career Mode', 'start/#career', 'new 2027 season 1 free path unlock'], ['Your first car', 'start/#first-car', 'free car rookie discipline sports formula oval dirt'],
    ['How to read the schedule', 'start/#schedule', 'min entries split drops official incident dq race length'], ['Promotion and demotion rules', 'start/#rules', 'promoted demoted licence class table'],
    ['Hosted sessions and leagues', 'start/#more', 'private host league unofficial'], ['Team and endurance racing', 'start/#more', 'driver swap team fair share'],
    ['AI racing', 'start/#more', 'adaptive ai v2 practice'], ['Special events', 'start/#events', 'daytona 24 bathurst 12h calendar'],
    ['Wheel and pedal budgets', 'gear/#budgets', 'starter mid high end direct drive logitech moza fanatec thrustmaster simucube'], ['Force feedback settings', 'gear/#ffb', 'ffb clipping auto strength linear min force wheel force direct drive'],
    ['Licence ladder', '#ladder', 'rookie d c b a'], ['Handling checker', '#diag', 'setup fix understeer'],
  ];
  // fold accents and punctuation so "nurburgring" finds Nürburgring and "mx5" finds MX-5
  const fold = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, '');
  const items = () => {
    const mk = (t, s, u, k, i) => ({ t, s, u, i, n: fold(t), k: fold(`${t} ${k}`) });
    const out = NAV.map(([k, t]) => mk(t, 'Page', `${root}${k}/`, ''));
    TOPICS.forEach(([t, u, k]) => out.push(mk(t, 'Guide', root + u, k)));
    if (typeof CARS !== 'undefined') {
      Object.values(CARS).forEach(c => out.push(mk(c.name, `Car, ${c.group}`, `${root}cars/#${c.id}`, `${c.group} car`, c.small || c.img)));
      TRACKS.forEach(t => { if (t.id !== NCOMBINED) out.push(mk(t.name, `Track, ${t.country}`, `${root}tracks/#t${t.id}`, `${t.country} ${t.region} track`, t.img)); });
      SERIES.forEach(s => out.push(mk(s.name, `Series, class ${s.lic}`, `${root}series/#s${RAW.indexOf(s)}`, `series class ${s.lic}`)));
    }
    return out;
  };
  let pal, list, input, sel = 0, hits = [], all;
  const draw = () => {
    const q = fold(input.value).split(/\s+/).filter(Boolean);
    // matches in the title beat matches in the country or class: "spa" finds Spa before Spain
    const rank = x => q.every(w => x.n.startsWith(w)) ? 0 : q.every(w => x.n.includes(w)) ? 1 : 2;
    hits = (q.length ? all.filter(x => q.every(w => x.k.includes(w))).sort((a, b) => rank(a) - rank(b)) : all.slice(0, 8)).slice(0, 12);
    sel = 0;
    input.removeAttribute('aria-activedescendant');
    if (hits.length) input.setAttribute('aria-activedescendant', 'pal-0');
    list.innerHTML = hits.length ? hits.map((x, n) => `<li role="presentation"><a id="pal-${n}" href="${x.u}" role="option" aria-selected="${n === 0}">${x.i ? `<img class="ph" loading="lazy" referrerpolicy="no-referrer" src="${x.i}" alt="">` : '<span></span>'}<span>${h(x.t)}</span><small>${h(x.s)}</small></a></li>`).join('') : '<li class="none" role="presentation">Nothing matches. Try <button class="chip" type="button" data-q="Safety Rating">Safety Rating</button> or <button class="chip" type="button" data-q="GT3">GT3</button>.</li>';
  };
  const move = d => { const a = list.querySelectorAll('a'); if (!a.length) return; a[sel].setAttribute('aria-selected', 'false'); sel = (sel + d + a.length) % a.length; a[sel].setAttribute('aria-selected', 'true'); input.setAttribute('aria-activedescendant', a[sel].id); a[sel].scrollIntoView({ block: 'nearest' }); };
  const open = () => {
    if (!pal) {
      all = items();
      pal = document.createElement('dialog'); pal.id = 'pal'; pal.setAttribute('aria-label', 'Search the guide');
      pal.innerHTML = '<input type="search" role="combobox" aria-expanded="true" aria-controls="palList" aria-autocomplete="list" placeholder="Search cars, tracks, series, guides" aria-label="Search" autocomplete="off"><ul id="palList" role="listbox"></ul>';
      document.body.append(pal); input = pal.querySelector('input'); list = pal.querySelector('ul');
      input.addEventListener('input', draw);
      input.addEventListener('keydown', e => {
        if (e.key === 'Escape') { e.preventDefault(); pal.close(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); move(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
        else if (e.key === 'Enter' && hits[sel]) location.href = hits[sel].u;
      });
      pal.addEventListener('click', e => {
        const b = e.target.closest('[data-q]');
        if (b) { input.value = b.dataset.q; draw(); input.focus(); } else if (e.target === pal) pal.close();
      });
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
    if (o) el.insertAdjacentHTML('afterbegin', photo(o.pic ? { ...o, big: o.pic } : o, '', true).replace(' loading="lazy"', '').replace(/alt="[^"]*"/, 'alt=""'));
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
      return `<article class="pcard${best ? ' pcard--best' : ''}"><div class="thumbs" style="--n:${items.length}">${items.map(o => photo(o)).join('')}</div><div class="pcard__body">${best ? '<span class="best">Best pick</span>' : ''}<span class="fig price">${money(c.total)}</span><h3>${h(p.name)}</h3><p class="muted">${h(p.why)}</p><a class="btn${best ? ' btn--primary' : ''}" href="${root}planner/#plan=${i}">Open in the planner</a></div></article>`;
    },
    // open the item named in the URL hash, e.g. cars/#amg3; returns the id
    hash: () => decodeURIComponent(location.hash.slice(1)),
  };
})();
