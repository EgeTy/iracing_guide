// Teaching demos on the setups page. A demo is an inline SVG in a <figure data-demo="name">. Its moving parts read CSS
// variables; draw() turns the control values (0 to 1) into those variables and one sentence for screen readers and
// everyone else. Only transform and opacity change. Reduced motion, or the site's Pause motion (html.paused): no autoplay.
// Reduced motion also drops Play and adds two stills; the sliders stay, because a value you move yourself is not motion.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lerp = (a, b, t) => a + (b - a) * t, ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const bucket = v => v < 0.34 ? 0 : v > 0.66 ? 2 : 1;
  const DEG = 180 / Math.PI;

  // car(values): what the demo does to the 3D car (assets/car3d.js): { set: [[param, 0 to 1]], view, hi: part to tint or null }.
  // own: the viewer's own slider for the same param, kept in step both ways.
  // controls: [name, low end, high end]. start: values on load and after Reset. play: keyframes per control.
  // states: the two stills for reduced motion. draw(values, mode) returns { vars, text }.
  const DEMOS = {
    camber: {
      label: 'Camber', controls: [['Camber', 'Upright', 'More negative']], start: [0], play: [[0, 1]],
      states: [['Upright', [0]], ['More negative', [1]]],
      modes: [['On a straight', 'straight'], ['In a corner', 'corner']],
      car: ([c]) => ({ set: [['camber', c]], view: 'front' }),
      // the yellow bar is grip, a sketch: iRacing's manuals say more negative camber gives more cornering force and less braking and traction grip
      draw([c], mode) {
        return {
          vars: { '--rot': c * 8, '--heat': c, '--ps': mode === 'corner' ? 0.5 + 0.5 * c : 1 - 0.5 * c },
          text: ['Less negative camber: less cornering force, more grip in braking and in a straight line, and the inside edge runs cooler.',
            'Some negative camber: between the two.',
            'More negative camber: more cornering force, less grip in braking and in a straight line, and the inside edge of the tyre runs hotter.'][bucket(c)],
        };
      },
    },
    pressure: {
      label: 'Tyre pressure', controls: [['Tyre pressure', 'Lower', 'Higher']], start: [0.5], play: [[0.5, 0, 1, 0.5]],
      states: [['Lower', [0]], ['Higher', [1]]], own: 'pressure',
      car: ([p]) => ({ set: [['pressure', p]], view: 'front' }),
      draw([p]) {
        return {
          vars: { '--sx': 1.1 - 0.12 * p, '--sy': 0.92 + 0.08 * p, '--ps': 1 - 0.5 * p, '--hm': Math.max(0, (p - 0.5) * 2), '--he': Math.max(0, (0.5 - p) * 2) },
          text: ['Less pressure: more grip, more rolling drag, and heat builds faster. A cool or unworn middle means the pressure is too low, with the edges running hotter.',
            'About right: the middle and the edges run at about the same temperature.',
            'More pressure: less grip, less rolling drag, and less heat build-up. A hot or worn middle means the pressure is too high.'][bucket(p)],
        };
      },
    },
    ride: {
      label: 'Ride height', controls: [['Front ride height', 'Lower', 'Higher'], ['Rear ride height', 'Lower', 'Higher']], start: [0.5, 0.5],
      play: [[0.5, 0.1, 0.9, 0.5], [0.5, 0.9, 0.1, 0.5]],
      states: [['Level', [0.5, 0.5]], ['More rake', [0.1, 0.9]]],
      car: ([f, r]) => ({ set: [['rideFront', f], ['rideRear', r]], view: 'side' }),
      draw([f, r]) {
        const gf = 2 + 10 * f, gr = 2 + 10 * r, d = r - f, a = (f + r) / 2;
        const k = 50 / 72 * (gr - gf); // the gap bars stand in the overhangs, 50 units either side of the middle, so their gap follows the pitch
        const text = Math.abs(d) < 0.15
          ? ['Low at both ends: the car sits close to the track. Set too low, it can bottom out.',
            'A middle ride height at both ends.',
            'High at both ends: more room between the floor and the track.'][bucket(a)]
          : d > 0 ? 'The rear is higher than the front: more rake. On cars with aero, more rake moves the aero balance forward, which gives more rotation.'
            : 'The front is higher than the rear: less rake. On cars with aero, less rake moves the aero balance rearward, which gives more understeer.';
        return { vars: { '--dy': -((gf + gr) / 2 - 8), '--pitch': Math.atan((gr - gf) / 72) * DEG, '--gf': ((gf + gr) / 2 - k) / 12, '--gr': ((gf + gr) / 2 + k) / 12 }, text };
      },
    },
    aero: {
      label: 'Aero balance', controls: [['Downforce balance', 'Rearward', 'Forward']], start: [0.5], play: [[0.5, 0, 1, 0.5]],
      states: [['Rearward', [0]], ['Forward', [1]]],
      car: ([v]) => ({ set: [['wing', 1 - v]], view: 'side' }), // balance rearward = more rear wing
      draw([v]) {
        return {
          vars: { '--af': 0.4 + 0.9 * v, '--ar': 0.4 + 0.9 * (1 - v), '--sh': Math.max(0, 0.5 - v) * 2 * 12, '--rot': -Math.max(0, v - 0.5) * 2 * 22 },
          text: ['Downforce moved rearward, as with more rear wing: the aero balance moves rearward, so more understeer. The car pushes wide.',
            'Balanced: the car follows the line.',
            'Downforce moved forward, as with less rear wing: the aero balance moves forward, so more oversteer. The rear can step out.'][bucket(v)],
        };
      },
    },
    roll: {
      label: 'Anti-roll bar', controls: [['Anti-roll bar', 'Softer', 'Stiffer']], start: [0.5], play: [[0.5, 0, 1, 0.5]],
      states: [['Softer', [0]], ['Stiffer', [1]]],
      // the same roll as the drawing (1 to 9 of 9); where the drawing lifts the inside tyre, the 3D car tints the inside front one
      car: ([v]) => ({ set: [['roll', ((1 - v) * 8 + 1) / 9]], view: 'front', hi: v > 0.7 ? 'tyre-fl' : null }),
      draw([v]) {
        const roll = (1 - v) * 8 + 1;
        return {
          vars: { '--roll': roll, '--lift': Math.max(0, v - 0.7) * 8, '--bar': 0.5 + 2 * v },
          text: ['A softer bar: the body rolls more. A softer front bar means less understeer, and a softer rear bar less oversteer.',
            'A middle bar: between the two.',
            'A stiffer bar: the body rolls less, and more load goes onto this end\u2019s outside tyre, so its inside tyre goes light. A stiffer front bar means more understeer, and a stiffer rear bar more oversteer. Much stiffer here than at the other end, and that inside tyre can lift.'][bucket(v)],
        };
      },
    },
    toe: {
      label: 'Toe', controls: [['Front toe', 'Toe-in', 'Toe-out']], start: [0.5], play: [[0.5, 0, 1, 0.5]],
      states: [['Toe-in', [0]], ['Toe-out', [1]]], own: 'toe',
      car: ([v]) => ({ set: [['toe', v]], view: 'top' }),
      draw([v]) {
        return {
          vars: {},
          text: ['More toe-in at the front: more stability, less heat and a more sluggish response.',
            'The front wheels point straight ahead.',
            'More toe-out at the front: quicker turn-in, less stability in a straight line, and more tyre heat and wear.'][bucket(v)],
        };
      },
    },
  };

  // the 3D car, once assets/car3d.js is ready. A demo sends its values on every change; it moves the camera only while
  // it is being used (a slider, Play, Reset, a still), so scrolling past the demos doesn't swing the car about.
  let car = null, camView = null;
  const mounted = [];
  const push = (d, v, move) => {
    if (!car || !d.car) return;
    const o = d.car(v);
    o.set.forEach(([k, x]) => { car.set(k, x); document.querySelectorAll(`#car3d-viewer input[data-param="${k}"]`).forEach(n => { n.value = x; }); });
    if ('hi' in o) car.highlight(o.hi);
    if (move && camView !== o.view) { camView = o.view; car.view(o.view); }
  };

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  function mount(fig) {
    const d = DEMOS[fig.dataset.demo];
    if (!d) return;
    const id = 'demo-' + fig.dataset.demo;
    let v = d.start.slice(), mode = d.modes ? d.modes[0][1] : null, raf = 0, touched = false, said = '';
    const text = el('p', 'demo__text'); text.id = id + '-text';
    // the visible sentence is not live (dragging would queue one announcement per step); this node says it once a change settles
    const live = el('p', 'visually-hidden'); live.setAttribute('aria-live', 'polite');
    const say = () => { if (text.textContent !== said) live.textContent = said = text.textContent; };
    const ctl = el('div', 'demo__ctl'), inputs = [], states = [];
    const words = ([, lo, hi], x) => [lo + ' end', lo, 'Middle', hi, hi + ' end'][Math.round(x * 4)];
    let play = null;

    const apply = move => {
      const o = d.draw(v, mode);
      push(d, v, move);
      for (const k in o.vars) fig.style.setProperty(k, o.vars[k]);
      if (text.textContent !== o.text) text.textContent = o.text;
      inputs.forEach((n, i) => n.setAttribute('aria-valuetext', words(d.controls[i], v[i])));
    };
    const stop = quiet => {
      cancelAnimationFrame(raf); fig.classList.remove('playing');
      if (play) { play.textContent = 'Play'; play.setAttribute('aria-pressed', 'false'); }
      if (!quiet) say();
    };
    const sync = move => { inputs.forEach((n, i) => { n.value = v[i]; }); states.forEach(([b, vals]) => b.setAttribute('aria-pressed', vals.every((x, i) => Math.abs(x - v[i]) < 0.001))); apply(move); };

    d.controls.forEach(([name, lo, hi], i) => {
      const row = el('label', 'demo__row'), inp = el('input'); inp.type = 'range'; inp.min = 0; inp.max = 1; inp.step = 0.05; inp.value = v[i];
      inp.setAttribute('aria-label', name); inp.setAttribute('aria-describedby', text.id);
      inp.addEventListener('input', () => { touched = true; stop(true); v[i] = +inp.value; sync(true); });
      inp.addEventListener('change', say);
      const ends = el('span', 'ends'); ends.setAttribute('aria-hidden', 'true'); ends.append(el('span', '', lo), el('span', '', hi));
      row.append(el('span', '', name), inp, ends); inputs.push(inp); ctl.append(row);
    });
    if (reduce) {
      // two stills as quick buttons; the slider above still reaches every state in between
      const g = el('div', 'chips'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', d.label + ': jump to an end');
      d.states.forEach(([label, vals]) => {
        const b = el('button', 'chip', label); b.type = 'button';
        b.addEventListener('click', () => { touched = true; v = vals.slice(); sync(true); say(); });
        states.push([b, vals]); g.append(b);
      });
      ctl.append(g);
    }
    const btns = el('div', 'demo__btns'), reset = el('button', 'btn', 'Reset');
    reset.type = 'button';
    reset.addEventListener('click', () => { touched = true; stop(true); v = d.start.slice(); sync(true); say(); });
    if (!reduce) {
      play = el('button', 'btn', 'Play'); play.type = 'button'; play.setAttribute('aria-pressed', 'false');
      const run = () => {
        stop(true); fig.classList.add('playing'); play.textContent = 'Stop'; play.setAttribute('aria-pressed', 'true');
        const dur = 1600 * (d.play[0].length - 1), t0 = performance.now(); // 4.8 s at most: under the 5 s limit for motion that starts by itself
        const step = now => {
          const t = Math.min(1, (now - t0) / dur);
          v = d.play.map(k => { const s = t * (k.length - 1), i = Math.min(k.length - 2, Math.floor(s)); return lerp(k[i], k[i + 1], ease(s - i)); });
          sync(true);
          if (t < 1) raf = requestAnimationFrame(step); else stop();
        };
        raf = requestAnimationFrame(step);
      };
      play.addEventListener('click', () => { touched = true; if (fig.classList.contains('playing')) stop(); else run(); });
      btns.append(play);
      // plays once when it scrolls into view, unless you already touched it or paused motion on the site
      if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); if (!touched && !document.documentElement.classList.contains('paused')) run(); } }), { threshold: 0.6 }).observe(fig);
    }
    btns.append(reset); ctl.append(btns);

    if (d.modes) {
      const g = el('div', 'chips'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', d.label + ': where the car is');
      d.modes.forEach(([label, m]) => {
        const b = el('button', 'chip', label); b.type = 'button'; b.setAttribute('aria-pressed', m === mode);
        b.addEventListener('click', () => { mode = m; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); apply(true); say(); });
        g.append(b);
      });
      ctl.append(g);
    }
    fig.append(text, live, ctl);
    sync(); said = text.textContent;
    mounted.push({ d, fig, btns, get v() { return v; }, own(x) { touched = true; stop(true); v = [x]; sync(false); } });
  }

  document.querySelectorAll('[data-demo]').forEach(mount);

  function ready(api) {
    if (car) return;
    car = api;
    const col = document.querySelector('.setwrap__car'), home = col && col.parentNode, next = col && col.nextSibling;
    mounted.forEach(m => {
      push(m.d, m.v, false);
      if (m.fig.hidden) m.fig.hidden = false; // toe: a control for the 3D car only
      if (!col || !m.d.car || m.d.own === 'toe') return;
      // phones: bring the viewer under this demo, so both show while the slider moves
      const b = el('button', 'btn demo__to3d', 'See it on the 3D car'); b.type = 'button';
      b.addEventListener('click', () => {
        m.fig.append(col); push(m.d, m.v, true);
        const ctl = m.fig.querySelector('.demo__ctl'); // the slider at the top of the screen, the car right under it
        scrollTo({ top: ctl.getBoundingClientRect().top + scrollY - (document.getElementById('top')?.offsetHeight || 0) - 8, behavior: reduce ? 'auto' : 'smooth' });
      });
      m.btns.append(b);
    });
    // wide screens keep the viewer in its sticky column
    if (col) matchMedia('(min-width: 60rem)').addEventListener('change', e => { if (e.matches && col.parentNode !== home) home.insertBefore(col, next); });
    // the viewer's own sliders and camera buttons
    const viewer = document.getElementById('car3d-viewer');
    viewer.addEventListener('input', e => { const p = e.target.dataset.param; mounted.forEach(m => { if (m.d.own === p) m.own(+e.target.value); }); camView = e.target.dataset.view || camView; });
    viewer.addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) camView = b.dataset.view; });
    viewer.addEventListener('pointerdown', e => { if (e.target.matches('canvas')) camView = null; });
  }
  if (window.car3d) ready(window.car3d); else document.addEventListener('car3d:ready', e => ready(e.detail), { once: true });
})();
