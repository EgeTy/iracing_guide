// Fills the oval and dirt guide pages from data.js and times.js, so the lists follow the season data.
// Hooks: <table data-cats="do" data-lic="R"> rows, <div class="grid" data-free="do dr"> free car tiles,
// <p data-freetracks="o"> free track names, <div class="facts" data-licfacts="o"> series per licence class.
(() => {
  const $$ = s => [...document.querySelectorAll(s)];
  const carsOf = s => s.byWeek ? [...new Set(s.byWeek.flat())] : s.cars;
  const cheapest = s => carsOf(s).map(c => CARS[c]).sort((a, b) => a.price - b.price)[0];
  const racing = s => s.weeks.filter(t => t !== null);
  const inCats = list => SERIES.filter(s => list.split(' ').includes(s.cat));
  const NAMES = { R: 'Rookie', D: 'D', C: 'C', B: 'B', A: 'A' };

  $$('table[data-lic]').forEach(t => {
    const rows = inCats(t.dataset.cats).filter(s => s.lic === t.dataset.lic);
    t.insertAdjacentHTML('beforeend', rows.map(s => {
      const c = cheapest(s), w = racing(s), free = w.filter(x => TRACKS[x].price === 0).length;
      const r = typeof RACE_TIMES !== 'undefined' && RACE_TIMES[s.name];
      const what = s.byWeek ? 'A different car every week' : esc(needs(s));
      return `<tr><td><span class="lic ${s.lic}">${s.lic}</span>${esc(s.name)}${s.cat === 'u' ? ' <span class="muted">(unranked)</span>' : ''}</td>
        <td>${photo(c, 'mini', false, true)}${what} ${s.byWeek ? '' : tag(c.price)}</td><td class="num">${free} of ${w.length}</td>
        <td>${r ? `${esc(r.every)}<br><span class="muted">${esc(r.len)}</span>` : ''}</td></tr>`;
    }).join(''));
    // when every row says "12 of 12", say it once under the table instead of repeating it
    const body = [...t.rows].slice(1), same = body.length && body.every(r => /^(\d+) of \1$/.test(r.cells[2].textContent));
    if (same) {
      [...t.rows].forEach(r => r.cells[2].remove());
      t.parentElement.insertAdjacentHTML('afterend', '<p class="small muted">Every week of these series races on a track that costs nothing.</p>');
    }
    t.createTHead().append(t.rows[0]);
    t.querySelectorAll('thead th').forEach(th => th.scope = 'col');
  });

  $$('[data-free]').forEach(g => {
    const list = inCats(g.dataset.free);
    const ids = [...new Set(list.flatMap(carsOf))].filter(id => CARS[id].price === 0);
    g.innerHTML = ids.map(id => {
      const c = CARS[id], n = list.filter(s => carsOf(s).includes(id)).length;
      return `<a class="tile" href="../cars/#${c.id}">${photo(c, '', false, true)}<span class="tile__cap"><b>${esc(c.name)}</b><span class="free">Free, ${n} series</span></span></a>`;
    }).join('');
  });

  $$('[data-freetracks]').forEach(p => {
    const ids = [...new Set(inCats(p.dataset.freetracks).flatMap(racing))].filter(t => TRACKS[t].price === 0);
    p.textContent = `${ids.length} free tracks come with membership and host these series: ${ids.map(t => TRACKS[t].name).sort().join(', ')}.`;
  });

  $$('[data-licfacts]').forEach(f => {
    const list = inCats(f.dataset.licfacts);
    f.innerHTML = [...'RDCBA'].map(l => `<div class="fact" style="--c:var(--lic-${l.toLowerCase()})"><span class="fig">${list.filter(s => s.lic === l && s.cat !== 'u').length}</span><span>${NAMES[l]} class series</span></div>`).join('');
  });
})();
