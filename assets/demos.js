// Teaching demos on the setups page. A demo is an inline SVG in a <figure data-demo="name">. Its moving parts read CSS
// variables; draw() turns the control values (0 to 1) into those variables and one sentence for screen readers and
// everyone else. Only transform and opacity change. Reduced motion: no auto-play, no Play button, no sliders: a two-state
// toggle shows the two ends as stills.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lerp = (a, b, t) => a + (b - a) * t, ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const bucket = v => v < 0.34 ? 0 : v > 0.66 ? 2 : 1;
  const DEG = 180 / Math.PI;

  // controls: [name, low end, high end]. start: values on load and after Reset. play: keyframes per control.
  // states: the two stills for reduced motion. draw(values, mode) returns { vars, text }.
  const DEMOS = {
    camber: {
      label: 'Camber', controls: [['Camber', 'Upright', 'More negative']], start: [0], play: [[0, 1]],
      states: [['Upright', [0]], ['More negative', [1]]],
      modes: [['On a straight', 'straight'], ['In a corner', 'corner']],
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
      states: [['Lower', [0]], ['Higher', [1]]],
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
      draw([f, r]) {
        const gf = 2 + 10 * f, gr = 2 + 10 * r, d = r - f, a = (f + r) / 2;
        const text = Math.abs(d) < 0.15
          ? ['Low at both ends: the car sits close to the track. Set too low, it can bottom out.',
            'A middle ride height at both ends.',
            'High at both ends: more room between the floor and the track.'][bucket(a)]
          : d > 0 ? 'The rear is higher than the front: more rake. On cars with aero, more rake moves the aero balance forward, which gives more rotation.'
            : 'The front is higher than the rear: less rake. On cars with aero, less rake moves the aero balance rearward, which gives more understeer.';
        return { vars: { '--dy': -((gf + gr) / 2 - 8), '--pitch': Math.atan((gr - gf) / 72) * DEG, '--gf': gf / 12, '--gr': gr / 12 }, text };
      },
    },
    aero: {
      label: 'Aero balance', controls: [['Downforce balance', 'Rearward', 'Forward']], start: [0.5], play: [[0.5, 0, 1, 0.5]],
      states: [['Rearward', [0]], ['Forward', [1]]],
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
      draw([v]) {
        const roll = (1 - v) * 8 + 1;
        return {
          vars: { '--roll': roll, '--lift': Math.max(0, roll - 5) * 0.9, '--bar': 0.5 + 2 * v },
          text: ['A softer bar: the body rolls more. A softer front bar means less understeer, and a softer rear bar less oversteer.',
            'A middle bar: between the two.',
            'A stiffer bar: the body rolls less. A stiffer front bar means more understeer, and a stiffer rear bar more oversteer.'][bucket(v)],
        };
      },
    },
  };

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  function mount(fig) {
    const d = DEMOS[fig.dataset.demo];
    if (!d) return;
    const id = 'demo-' + fig.dataset.demo;
    let v = d.start.slice(), mode = d.modes ? d.modes[0][1] : null, raf = 0, touched = false;
    const text = el('p', 'demo__text'); text.id = id + '-text'; text.setAttribute('aria-live', 'polite');
    const ctl = el('div', 'demo__ctl'), inputs = [], states = [];

    const apply = () => {
      const o = d.draw(v, mode);
      for (const k in o.vars) fig.style.setProperty(k, o.vars[k]);
      if (text.textContent !== o.text) text.textContent = o.text;
    };
    const stop = () => { cancelAnimationFrame(raf); fig.classList.remove('playing'); text.setAttribute('aria-live', 'polite'); };
    const sync = () => { inputs.forEach((n, i) => { n.value = v[i]; }); states.forEach(([b, vals]) => b.setAttribute('aria-pressed', vals.every((x, i) => Math.abs(x - v[i]) < 0.001))); apply(); };

    if (reduce) {
      // two stills, one toggle: the end state shows first
      const g = el('div', 'chips'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', d.label + ': pick a still');
      d.states.forEach(([label, vals]) => {
        const b = el('button', 'chip', label); b.type = 'button';
        b.addEventListener('click', () => { v = vals.slice(); sync(); });
        states.push([b, vals]); g.append(b);
      });
      ctl.append(g); v = d.states[1][1].slice();
    } else {
      d.controls.forEach(([name, lo, hi], i) => {
        const row = el('label', 'demo__row'), inp = el('input'); inp.type = 'range'; inp.min = 0; inp.max = 1; inp.step = 0.05; inp.value = v[i];
        inp.setAttribute('aria-describedby', text.id);
        inp.addEventListener('input', () => { touched = true; stop(); v[i] = +inp.value; apply(); });
        const ends = el('span', 'ends'); ends.append(el('span', '', lo), el('span', '', hi));
        row.append(el('span', '', name), inp, ends); inputs.push(inp); ctl.append(row);
      });
      const btns = el('div', 'demo__btns'), play = el('button', 'btn', 'Play'), reset = el('button', 'btn', 'Reset');
      play.type = reset.type = 'button';
      const run = () => {
        stop(); fig.classList.add('playing'); text.setAttribute('aria-live', 'off');
        const dur = 1700 * (d.play[0].length - 1), t0 = performance.now();
        const step = now => {
          const t = Math.min(1, (now - t0) / dur);
          v = d.play.map(k => { const s = t * (k.length - 1), i = Math.min(k.length - 2, Math.floor(s)); return lerp(k[i], k[i + 1], ease(s - i)); });
          sync();
          if (t < 1) raf = requestAnimationFrame(step); else stop();
        };
        raf = requestAnimationFrame(step);
      };
      play.addEventListener('click', () => { touched = true; run(); });
      reset.addEventListener('click', () => { touched = true; stop(); v = d.start.slice(); sync(); });
      btns.append(play, reset); ctl.append(btns);
      // plays once when it scrolls into view, unless you already touched it
      if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); if (!touched) run(); } }), { threshold: 0.6 }).observe(fig);
    }

    if (d.modes) {
      const g = el('div', 'chips'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', d.label + ': where the car is');
      d.modes.forEach(([label, m]) => {
        const b = el('button', 'chip', label); b.type = 'button'; b.setAttribute('aria-pressed', m === mode);
        b.addEventListener('click', () => { mode = m; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); apply(); });
        g.append(b);
      });
      ctl.append(g);
    }
    fig.append(text, ctl);
    sync();
  }

  document.querySelectorAll('[data-demo]').forEach(mount);
})();
