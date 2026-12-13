// Tests for assets/dynamics.js (WO12b). Run: node tests/dynamics.test.js
// Prints every check, then a count; exits non-zero if any check fails.
// Physics reference numbers come only from _team/dynamics-reference.py's output (copied in with a comment naming its
// research section), never from this JavaScript. The scaffold checks below use exact mathematical identities instead.
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const dyn = require(path.join(__dirname, '..', 'assets', 'dynamics.js'));

let pass = 0, fail = 0;
function check(name, fn) {
  try { fn(); pass++; console.log(`ok   ${name}`); }
  catch (e) { fail++; console.log(`FAIL ${name}\n     ${String(e && e.message || e).split('\n').join('\n     ')}`); }
}
const near = (a, b, tol, what = '') => assert.ok(Math.abs(a - b) <= tol, `${what} ${a} is not within ${tol} of ${b}`);
const sortC = ev => ev.slice().sort((p, q) => p.re - q.re || p.im - q.im);

// ---------- step 1: scaffold ----------
check('loads as a module with the scaffold API', () => {
  for (const k of ['rk4', 'eig', 'pole', 'mck', 'freq', 'rng', 'table', 'setting']) assert.equal(typeof dyn[k], 'function', k);
  for (const k of ['zeros', 'identity', 'mul', 'matvec', 'solve', 'inv', 'det']) assert.equal(typeof dyn.mat[k], 'function', `mat.${k}`);
  assert.deepEqual([...dyn.STATUS], ['STANDARD', 'SOURCED', 'REPRESENTATIVE', 'SKETCH']);
});

// x' = -x, x(0) = 1 has x(1) = e^-1 exactly
const decay = (dt) => {
  const step = dyn.rk4(1), x = new Float64Array([1]), f = (t, y, d) => { d[0] = -y[0]; };
  const n = Math.round(1 / dt);
  for (let i = 0; i < n; i++) step(f, i * dt, x, dt);
  return Math.abs(x[0] - Math.exp(-1));
};
check('RK4 on x\' = -x reaches e^-1 within 1e-9 at dt = 0.01', () => near(decay(0.01), 0, 1e-9, 'error'));
check('RK4 is fourth order: halving dt cuts the error about 16 times', () => {
  for (const dt of [0.1, 0.05, 0.025]) { const r = decay(dt) / decay(dt / 2); assert.ok(r > 14 && r < 18, `ratio ${r} at dt ${dt}`); }
});
check('RK4 on a harmonic oscillator returns after one period and keeps its energy', () => {
  const step = dyn.rk4(2), x = new Float64Array([1, 0]), f = (t, y, d) => { d[0] = y[1]; d[1] = -y[0]; };
  const n = 2000, dt = 2 * Math.PI / n;
  for (let i = 0; i < n; i++) step(f, i * dt, x, dt);
  near(x[0], 1, 1e-9, 'x'); near(x[1], 0, 1e-9, 'v');
  near(0.5 * (x[0] ** 2 + x[1] ** 2), 0.5, 1e-9, 'energy');
});
check('RK4 is deterministic: the same input gives the same output', () => {
  const go = () => { const s = dyn.rk4(3), x = new Float64Array([1, 2, 3]); for (let i = 0; i < 500; i++) s((t, y, d) => { d[0] = y[1]; d[1] = -y[0] - 0.3 * y[1] + Math.sin(t); d[2] = y[0] * y[1]; }, i * 1e-3, x, 1e-3); return [...x]; };
  assert.deepEqual(go(), go());
});

check('solve, inv and det agree on random well-conditioned matrices', () => {
  const r = dyn.rng(7);
  for (let trial = 0; trial < 20; trial++) {
    const n = 2 + (trial % 7), A = dyn.mat.zeros(n);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) A[i][j] = r() * 2 - 1 + (i === j ? n : 0);
    const I = dyn.mat.mul(A, dyn.mat.inv(A));
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) near(I[i][j], i === j ? 1 : 0, 1e-12, `A inv(A)[${i}][${j}]`);
    const b = Array.from({ length: n }, () => r()), x = dyn.mat.solve(A, b), Ax = dyn.mat.matvec(A, x);
    b.forEach((v, i) => near(Ax[i], v, 1e-12, `residual ${i}`));
    near(dyn.mat.det(dyn.mat.mul(A, A)), dyn.mat.det(A) ** 2, 1e-9 * Math.abs(dyn.mat.det(A)) ** 2, 'det(AA) = det(A)^2');
  }
  assert.throws(() => dyn.mat.solve([[1, 2], [2, 4]], [1, 1]), /singular/);
  assert.equal(dyn.mat.det([[1, 2], [2, 4]]), 0);
});

// a companion matrix has exactly the roots of its polynomial: build the polynomial from chosen roots
function companion(roots) {
  let c = [{ re: 1, im: 0 }]; // coefficients, highest power first, complex while building
  for (const r of roots) {
    const next = c.map(v => ({ ...v })).concat([{ re: 0, im: 0 }]);
    for (let i = 1; i < next.length; i++) { const p = c[i - 1]; next[i].re -= p.re * r.re - p.im * r.im; next[i].im -= p.re * r.im + p.im * r.re; }
    c = next;
  }
  const n = roots.length, A = dyn.mat.zeros(n);
  for (let j = 0; j < n; j++) A[0][j] = -c[j + 1].re;
  for (let i = 1; i < n; i++) A[i][i - 1] = 1;
  return A;
}
check('eig finds the roots of companion matrices built from known roots (real and complex)', () => {
  const sets = [
    [{ re: -1, im: 0 }, { re: -2, im: 0 }, { re: -3, im: 0 }],
    [{ re: -0.5, im: 3 }, { re: -0.5, im: -3 }],
    [{ re: -2, im: 9 }, { re: -2, im: -9 }, { re: -40, im: 0 }, { re: -0.7, im: 1.1 }, { re: -0.7, im: -1.1 }],
    [{ re: -8, im: 60 }, { re: -8, im: -60 }, { re: -1.5, im: 7 }, { re: -1.5, im: -7 }], // quarter-car-like spread of scales
  ];
  for (const roots of sets) {
    const got = sortC(dyn.eig(companion(roots))), want = sortC(roots);
    const scale = Math.max(...roots.map(r => Math.hypot(r.re, r.im)));
    got.forEach((g, i) => { near(g.re, want[i].re, 1e-8 * scale, 're'); near(g.im, want[i].im, 1e-8 * scale, 'im'); });
  }
});
check('eig: diagonal, rotation, trace and determinant identities on random matrices', () => {
  assert.deepEqual(sortC(dyn.eig([[3, 0, 0], [0, -1, 0], [0, 0, 2]])).map(e => e.re), [-1, 2, 3]);
  const rot = sortC(dyn.eig([[0, -1], [1, 0]]));
  near(rot[0].re, 0, 1e-14); near(Math.abs(rot[0].im), 1, 1e-14);
  const r = dyn.rng(11);
  for (let trial = 0; trial < 30; trial++) {
    const n = 2 + (trial % 9), A = dyn.mat.zeros(n);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) A[i][j] = (r() * 2 - 1) * (trial % 3 === 0 ? 1e4 ** r() : 1);
    const ev = dyn.eig(A);
    assert.equal(ev.length, n);
    const tr = A.reduce((s, row, i) => s + row[i], 0), sumRe = ev.reduce((s, e) => s + e.re, 0), sumIm = ev.reduce((s, e) => s + e.im, 0);
    const mag = A.reduce((s, row) => s + row.reduce((t, v) => t + Math.abs(v), 0), 0);
    near(sumRe, tr, 1e-9 * mag, 'sum of eigenvalues = trace'); near(sumIm, 0, 1e-9 * mag, 'imaginary parts cancel');
    let pr = { re: 1, im: 0 };
    for (const e of ev) pr = { re: pr.re * e.re - pr.im * e.im, im: pr.re * e.im + pr.im * e.re };
    const d = dyn.mat.det(A);
    near(pr.re, d, 1e-7 * Math.max(1, Math.abs(d), mag ** n * 1e-12), 'product of eigenvalues = det');
  }
});
check('eig of M^-1 K gives the squared natural frequencies of a symmetric two-mass chain', () => {
  // two masses m, three springs k (wall-k-m-k-m-k-wall): w^2 = k/m and 3k/m exactly
  const m = 2, k = 50, K = [[2 * k, -k], [-k, 2 * k]], Minv = [[1 / m, 0], [0, 1 / m]];
  const w2 = dyn.eig(dyn.mat.mul(Minv, K)).map(e => e.re).sort((a, b) => a - b);
  near(w2[0], k / m, 1e-10); near(w2[1], 3 * k / m, 1e-10);
});
check('pole() reads natural frequency and damping ratio from s = -zeta wn +/- i wn sqrt(1 - zeta^2)', () => {
  for (const [wn, zeta] of [[10, 0.3], [62.8, 0.05], [3, 0.9]]) {
    const ev = dyn.eig(companion([{ re: -zeta * wn, im: wn * Math.sqrt(1 - zeta ** 2) }, { re: -zeta * wn, im: -wn * Math.sqrt(1 - zeta ** 2) }]));
    const p = dyn.pole(ev[0]);
    near(p.wn, wn, 1e-9 * wn, 'wn'); near(p.zeta, zeta, 1e-9, 'zeta'); near(p.hz, wn / (2 * Math.PI), 1e-9 * wn, 'Hz');
  }
});
check('mck: a one-mass oscillator has poles with wn = sqrt(k/m) and zeta = c / (2 sqrt(k m))', () => {
  for (const [m, c, k] of [[1, 0.4, 4], [300, 3000, 9e4], [40, 900, 3e5]]) {
    const { A, B } = dyn.mck([[m]], [[c]], [[k]]);
    assert.deepEqual(B, [[0], [1 / m]]);
    const p = dyn.pole(dyn.eig(A)[0]);
    near(p.wn, Math.sqrt(k / m), 1e-9 * Math.sqrt(k / m), 'wn'); near(p.zeta, c / (2 * Math.sqrt(k * m)), 1e-9, 'zeta');
  }
});
check('mck: an undamped two-mass chain has purely imaginary poles at sqrt(k/m) and sqrt(3k/m)', () => {
  const m = 2, k = 50, { A } = dyn.mck([[m, 0], [0, m]], [[0, 0], [0, 0]], [[2 * k, -k], [-k, 2 * k]]);
  const w = dyn.eig(A).filter(e => e.im > 0).map(e => { near(e.re, 0, 1e-10, 're'); return e.im; }).sort((a, b) => a - b);
  near(w[0], Math.sqrt(k / m), 1e-10); near(w[1], Math.sqrt(3 * k / m), 1e-10);
});
check('freq: force to displacement of one mass is 1 / (k - m w^2 + j c w)', () => {
  const m = 2, c = 3, k = 800, { A } = dyn.mck([[m]], [[c]], [[k]]);
  for (const w of [0, 1, Math.sqrt(k / m), 50, 400]) {
    const h = dyn.freq(A, [0, 1 / m], [1, 0], 0, w), den = (k - m * w * w) ** 2 + (c * w) ** 2;
    near(h.re, (k - m * w * w) / den, 1e-12, `re at ${w}`); near(h.im, -c * w / den, 1e-12, `im at ${w}`);
    near(h.mag, 1 / Math.sqrt(den), 1e-12, `mag at ${w}`);
  }
  near(dyn.freq(A, [0, 1 / m], [1, 0], 0, Math.sqrt(k / m)).phase, -Math.PI / 2, 1e-12, 'phase -90 deg at resonance');
});
check('rng is repeatable from its seed and stays in [0, 1)', () => {
  const a = dyn.rng(42), b = dyn.rng(42), xs = Array.from({ length: 1000 }, () => a());
  assert.deepEqual(xs, Array.from({ length: 1000 }, () => b()));
  assert.ok(xs.every(x => x >= 0 && x < 1));
  assert.notDeepEqual(xs.slice(0, 5), Array.from({ length: 5 }, dyn.rng(43)));
});

check('a parameter table needs a finite value, a unit and a status for every number', () => {
  const t = dyn.table('demo', {
    g: { v: 9.80665, unit: 'm/s^2', status: 'STANDARD' },
    k: { v: 1, unit: 'N/m', status: 'SOURCED', source: 'https://example.org/doc' },
    m: { v: [1, 2], unit: 'kg', status: 'REPRESENTATIVE', how: 'test only' },
    s: { v: 0.5, unit: '', status: 'SKETCH' },
  });
  assert.equal(t.value('g'), 9.80665);
  assert.deepEqual(t.values(), { g: 9.80665, k: 1, m: [1, 2], s: 0.5 });
  assert.ok(Object.isFrozen(t.entries) && Object.isFrozen(t.entries.g));
  assert.throws(() => t.value('nope'), /no entry/);
  assert.throws(() => dyn.table('x', { a: { v: 1, unit: 'm' } }), /status/);
  assert.throws(() => dyn.table('x', { a: { v: NaN, unit: 'm', status: 'STANDARD' } }), /finite/);
  assert.throws(() => dyn.table('x', { a: { v: 1, status: 'STANDARD' } }), /unit/);
  assert.throws(() => dyn.table('x', { a: { v: 1, unit: 'm', status: 'SOURCED' } }), /source/);
  assert.throws(() => dyn.table('x', { a: { v: 1, unit: 'm', status: 'REPRESENTATIVE' } }), /how/);
  assert.throws(() => dyn.table('x', { a: { v: 1, unit: 'm', status: 'GUESS' } }), /status/);
});
check('a setting validates its spec, clamps v to 0..1 and never changes the parameters it is given', () => {
  const s = dyn.setting({ id: 'demo', label: 'Demo', status: 'SKETCH', apply: (p, v) => { p.k = v; return p; } });
  const p = Object.freeze({ k: 5 });
  assert.equal(s.apply(p, 2).k, 1); assert.equal(s.apply(p, -1).k, 0); assert.equal(s.apply(p, 'x').k, 0);
  assert.equal(p.k, 5);
  assert.throws(() => dyn.setting({ id: 'x', label: 'X', status: 'SOURCED', apply: p => p }), /source/);
  assert.throws(() => dyn.setting({ label: 'X', status: 'SKETCH', apply: p => p }), /id/);
  assert.throws(() => dyn.setting({ id: 'x', label: 'X', status: 'SKETCH' }), /apply/);
});

// ---------- reference helpers ----------
// A reference is copied as printed from section 9 of _team/dynamics-research.md (the output of _team/dynamics-reference.py).
// Its tolerance is the larger of the research's tolerance (relative) and half a unit in the last printed digit.
function refTol(str, rel) {
  const v = Number(str), dec = (String(str).split('.')[1] || '').replace(/e.*$/i, '').length, exp = /e([-+]?\d+)/i.exec(str);
  const ulp = 0.5 * 10 ** (-dec + (exp ? +exp[1] : 0));
  return { v, tol: Math.max(rel * Math.abs(v), ulp) };
}
function closeTo(actual, str, rel, what = '') {
  const { v, tol } = refTol(str, rel);
  assert.ok(Number.isFinite(actual) && Math.abs(actual - v) <= tol, `${what}: ${actual} is not within ${tol} of ${str}`);
}
const P = dyn.GT3.values(), SU = dyn.SETUP.values(), G = dyn.G;
const maxOf = a => a.reduce((m, x) => (x > m ? x : m), -Infinity), minOf = a => a.reduce((m, x) => (x < m ? x : m), Infinity);

// ---------- step 2: parameters and quarter car (research sections 4 and 1; references from section 9, SECTION 1) ----------
check('the parameter set is the reference script\'s, number for number (section 9: PARAMETERS and SETUP lines)', () => {
  // pasted from the PARAMETERS and SETUP lines of section 9
  const PARAMETERS = {"mass": 1480.0, "frontWeight": 0.45, "L": 2.7, "tf": 1.72, "tr": 1.74, "muF": 47.0, "muR": 50.0, "hs": 0.43, "hu": 0.345, "hrf": 0.03, "hrr": 0.07, "Ixx": 400.0, "Iyy": 2300.0, "Iz": 2670.0, "antiDive": 0.2, "antiSquat": 0.3, "ksF": 140000.0, "ksR": 225000.0, "mrsF": 0.85, "mrsR": 0.8, "mrdF": 0.85, "mrdR": 0.8, "gbsF": 0.03, "gbsR": 0.035, "kbsF": 400000.0, "kbsR": 500000.0, "cblF": 8200.0, "cbhF": 2900.0, "crlF": 12700.0, "crhF": 4400.0, "vkbF": 0.05, "vkrF": 0.05, "cblR": 12300.0, "cbhR": 4300.0, "crlR": 19000.0, "crhR": 6600.0, "vkbR": 0.05, "vkrR": 0.05, "karbF": 250000.0, "karbR": 60000.0, "ktF": 330000.0, "ktR": 350000.0, "ct": 500.0, "ClA": 2.6, "CdA": 0.95, "aB": 0.42, "hF0": 0.037, "hR0": 0.065, "sAero": 0.003, "dClAw": 0.06, "dCdAw": 0.012, "power": 400000.0, "FdMax": 9000.0, "fr": 0.012, "brakeGain": 1.8, "Fz0F": 3500.0, "Fz0R": 4300.0, "LKYF": 1.0, "LKYR": 1.28, "LMUY": 1.0, "LMUX": 1.0, "p0": 200.0, "pCy1": 1.4, "pDy1": 1.7, "pDy2": -0.12, "pDy3": 10.0, "pEy1": -1.0, "pEy2": 0.0, "pKy1": 37.5, "pKy2": 2.0, "pKy4": 2.0, "pKy6": 1.72, "pVy3": 1.72, "pPy1": 0.4, "pPy2": 0.0, "pPy3": -0.15, "pPy4": -2.0, "pDx1": 1.65, "pDx2": -0.12, "pDx3": 10.0, "pPx3": -0.15, "pFz1": 0.7, "ccF": 0.35, "ccR": 0.3};
  const SETUPREF = {"pressure": 200.0, "camberF": -3.5, "camberR": -2.8, "toeF": 0.0, "toeR": 0.15, "rideFront": 0.058, "rideRear": 0.08, "wing": 0.0, "brakeBias": 0.56, "absCap": 0.95};
  assert.deepEqual(P, PARAMETERS); assert.deepEqual(SU, SETUPREF);
  for (const t of [dyn.GT3, dyn.SETUP]) for (const [k, e] of Object.entries(t.entries)) assert.ok(dyn.STATUS.includes(e.status), `${t.name}.${k} status`);
  assert.equal(G, 9.80665);
});
check('derived masses and geometry (section 9: DERIVED line)', () => {
  const D = dyn.derived(P);
  const want = { cornerF: '333.0', cornerR: '407.0', msF: '286.0', msR: '357.0', ms: '1286.0', a: '1.485', b: '1.215', as_: '1.499066874', bs: '1.200933126', h: '0.418858108', h1: '0.377791602', kwF: '101150.0', kwR: '144000.0' };
  for (const [k, s] of Object.entries(want)) closeTo(D[k], s, 1e-9, k);
});
check('quarter car at rest is static: zero accelerations, tyre load (ms + mu) g, static deflections as printed', () => {
  for (const end of ['F', 'R']) {
    const c = dyn.corner(P, end), ds = new Float64Array(4), o = dyn.qcEval(c, [0, 0, 0, 0], 0, dyn.flat, {}, ds);
    ds.forEach((v, i) => near(v, 0, 1e-12, `derivative ${i}`)); closeTo(o.fz, String((c.ms + c.mu) * G), 1e-12, 'Fz'); // rounding only
  }
  // section 9: "static spring deflection at the wheel ... 27.7281 mm (at the spring: 23.5689 mm, spring force 3299.65 N)", tyre 9.8958 mm; rear 24.3123, 19.4499, 4376.22, 11.4037
  for (const [end, sp, at, fs, ty] of [['F', '27.7281', '23.5689', '3299.65', '9.8958'], ['R', '24.3123', '19.4499', '4376.22', '11.4037']]) {
    const q = dyn.qcStatic(dyn.corner(P, end), P['mrs' + end]);
    closeTo(q.spring * 1000, sp, 1e-6, `${end} spring`); closeTo(q.atSpring * 1000, at, 1e-6, `${end} at spring`);
    closeTo(q.springForce, fs, 1e-6, `${end} spring force`); closeTo(q.tyre * 1000, ty, 1e-6, `${end} tyre`);
  }
});
check('quarter-car natural frequencies: closed forms and the eigenvalues of M^-1 K (section 9: undamped body and wheel-hop modes)', () => {
  const ref = { F: ['2.606447', '15.314375', '2.618562', '15.243525', '2.993092', '77419.7'], R: ['2.674199', '15.916320', '2.690530', '15.819713', '3.196445', '102024.3'] };
  for (const end of ['F', 'R']) {
    const c = dyn.corner(P, end), q = dyn.qcStatic(c, P['mrs' + end]), [b, h, ba, ha, so, kr] = ref[end];
    closeTo(q.body, b, 1e-6, 'body'); closeTo(q.hop, h, 1e-6, 'hop'); closeTo(q.bodyApprox, ba, 1e-6, 'body approx');
    closeTo(q.hopApprox, ha, 1e-6, 'hop approx'); closeTo(q.springOnly, so, 1e-6, 'spring only'); closeTo(q.kr, kr, 1e-6, 'ride rate');
    const w2 = dyn.eig(dyn.mat.mul([[1 / c.ms, 0], [0, 1 / c.mu]], [[c.kw, -c.kw], [-c.kw, c.kw + c.kt]])).map(e => Math.sqrt(e.re) / (2 * Math.PI)).sort((x, y) => x - y);
    closeTo(w2[0], b, 1e-5, 'eig body'); closeTo(w2[1], h, 1e-5, 'eig hop');
  }
});
check('quarter-car damped modes and damping ratios for each damper slope (section 9: bump/rebound LS/HS lines)', () => {
  // [cw, zeta estimate, [f_n, zeta, f_d] per oscillatory mode, real eigenvalues]
  const ref = {
    F: { cbl: ['5924.50', '0.55075', [['2.9035', '0.3723', '2.6948'], ['13.7475', '0.8325', '7.6159']], []],
         crl: ['9175.75', '0.85299', [['3.9278', '0.4913', '3.4211']], ['-192.5229', '-21.1774']],
         cbh: ['2095.25', '0.19478', [['2.6320', '0.1308', '2.6094'], ['15.1654', '0.3055', '14.4405']], []],
         crh: ['3179.00', '0.29553', [['2.6714', '0.1977', '2.6186'], ['14.9423', '0.4407', '13.4128']], []] },
    R: { cbl: ['7872.00', '0.54896', [['2.9843', '0.3186', '2.8287'], ['14.2625', '0.9906', '1.9527']], []],
         crl: ['12160.00', '0.84799', [['3.7360', '0.3921', '3.4369']], ['-248.2102', '-20.6445']],
         cbh: ['2752.00', '0.19191', [['2.7009', '0.1147', '2.6831'], ['15.7591', '0.3477', '14.7758']], []],
         crh: ['4224.00', '0.29456', [['2.7435', '0.1742', '2.7016'], ['15.5144', '0.5145', '13.3034']], []] },
  };
  for (const end of ['F', 'R']) for (const [k, [cwS, zS, osc, real]] of Object.entries(ref[end])) {
    const c = dyn.corner(P, end), cw = c.mrd ** 2 * c[k], m = dyn.modes(dyn.qcA(c, cw));
    closeTo(cw, cwS, 1e-6, `${end} ${k} cw`); closeTo(cw / (2 * Math.sqrt(c.kw * c.ms)), zS, 1e-6, `${end} ${k} zeta estimate`);
    assert.equal(m.osc.length, osc.length, `${end} ${k} oscillatory modes`); assert.equal(m.real.length, real.length, `${end} ${k} real eigenvalues`);
    m.osc.forEach((o, i) => { closeTo(o.hz, osc[i][0], 1e-5, 'f_n'); closeTo(o.zeta, osc[i][1], 1e-5, 'zeta'); closeTo(o.hzd, osc[i][2], 1e-5, 'f_d'); });
    m.real.forEach((r, i) => closeTo(r, real[i], 1e-5, 'real eigenvalue'));
  }
});
check('bilinear damper: the printed force table exactly, sign, continuity at the knees, rebound stiffer than bump (section 9: damper table)', () => {
  const c = dyn.corner(P, 'F');
  const table = [[-0.30, -1735], [-0.10, -855], [-0.05, -635], [-0.02, -254], [0, 0], [0.02, 164], [0.05, 410], [0.10, 555], [0.30, 1135]];
  for (const [vd, f] of table) assert.ok(Math.abs(dyn.damper(vd, c) - f) <= 1e-9, `${vd}: ${dyn.damper(vd, c)}`);
  for (let vd = -1; vd <= 1; vd += 0.001) assert.ok(dyn.damper(vd, c) * vd >= 0, `dissipates at ${vd}`);
  for (const k of [c.vkb, -c.vkr]) near(dyn.damper(k * (1 + 1e-12), c), dyn.damper(k * (1 - 1e-12), c), 1e-6, 'continuous at the knee');
  for (const v of [0.01, 0.05, 0.2, 1]) assert.ok(-dyn.damper(-v, c) > dyn.damper(v, c), `rebound > bump at ${v}`);
});
const energyRun = (c, dt, opts) => {
  const r = dyn.qcRun(c, dyn.flat, 2.0, dt, [0.01, 0, 0, 0], opts), E = Array.from(r.t, (_, i) => dyn.qcEnergy(c, r.zs[i], r.zu[i], r.vs[i], r.vu[i]));
  return { r, E };
};
check('energy is constant without damping (section 9: energy check, c = ct = 0)', () => {
  const c0 = { ...dyn.corner(P, 'F'), ct: 0 };
  for (const dt of [1e-3, 5e-4]) {
    const { E } = energyRun(c0, dt, { linear: 0 });
    closeTo(E[0], '5.057500000', 1e-9, 'E(0)');
    const drift = maxOf(E.map(e => Math.abs(e - E[0]))) / E[0];
    assert.ok(drift < 1e-5, `drift ${drift} at dt ${dt}`); // printed 5.481e-06 at dt = 1e-3, 1.714e-07 at 5e-4
  }
});
check('energy lost equals the integral of damper and tyre-damping power, and the damper only dissipates (section 9: bilinear damper + ct)', () => {
  const c = dyn.corner(P, 'F'), { r, E } = energyRun(c, 1e-4, { bumpstop: false });
  const p = Array.from(r.t, (_, i) => r.fd[i] * r.v[i] + c.ct * r.vu[i] ** 2);
  let diss = 0;
  for (let i = 1; i < p.length; i++) diss += 0.5 * (p[i] + p[i - 1]) * (r.t[i] - r.t[i - 1]);
  closeTo(E[0] - E[E.length - 1], '5.057500', 1e-4, 'E(0) - E(2 s)'); closeTo(diss, '5.057498', 1e-4, 'integral');
  assert.ok(Math.abs(E[0] - E[E.length - 1] - diss) / diss < 1e-4, 'balance');
  assert.ok(Array.from(r.fd).every((f, i) => f * r.v[i] >= -1e-12), 'damper power >= 0');
});
check('RK4 is fourth order on the linear quarter car: error ratios between 14 and 17 (section 9: RK4 order check)', () => {
  const c = dyn.corner(P, 'F'), cw = c.mrd ** 2 * c.cbl, exact = Number('4.510154852153e-05'); // section 9: exact zs(t) at t = 0.5 s
  const errs = [2e-3, 1e-3, 5e-4].map(dt => { const r = dyn.qcRun(c, dyn.flat, 0.5, dt, [0.01, 0, 0, 0], { linear: cw, bumpstop: false }); return Math.abs(r.zs[r.zs.length - 1] - exact); });
  for (let i = 0; i < 2; i++) { const q = errs[i] / errs[i + 1]; assert.ok(q > 14 && q < 17, `ratio ${q}`); }
  assert.ok(errs[0] < 2e-11, `error at dt 2e-3: ${errs[0]}`); // printed 1.0105e-11
});
check('half-sine bumps B1 to B4 at dt = 1e-4 match the reference dt = 1e-5 rows (section 9: half-sine bumps)', () => {
  // h, length, V, corner; the dt = 1e-5 row: max bump, max rebound travel (mm), max |rate| (m/s), max and min Fz (N), airborne (ms),
  // max |body accel| (m/s^2), max |damper force| (N), max bump-stop force (N), max body rise (mm)
  const cases = [
    ['B1 F', 0.025, 1.0, 20, 'F', ['20.098', '-11.234', '0.951', '8269.170', '0.000', '26.200', '12.274', '3374.659', '0.000', '12.207']],
    ['B1 R', 0.025, 1.0, 20, 'R', ['17.806', '-9.003', '0.908', '9445.217', '0.000', '17.970', '12.078', '4329.702', '0.000', '11.589']],
    ['B2 F', 0.040, 0.40, 30, 'F', ['16.212', '-6.669', '1.476', '16120.839', '0.000', '27.380', '14.528', '3317.254', '0.000', '6.258']],
    ['B3 F', 0.010, 0.50, 25, 'F', ['4.847', '-1.298', '0.389', '6181.917', '661.684', '0.000', '4.696', '1210.802', '0.000', '1.670']],
    ['B4 F', 0.070, 0.80, 20, 'F', ['50.059', '-26.985', '2.889', '18826.358', '0.000', '139.020', '52.550', '7307.212', '8023.499', '52.232']],
  ];
  const dt = 1e-4;
  for (const [name, h, Lb, V, end, ref] of cases) {
    const r = dyn.qcRun(dyn.corner(P, end), dyn.halfSine(h, Lb, V, 0.05), 1.2, dt);
    const got = [maxOf(r.x) * 1000, minOf(r.x) * 1000, maxOf(r.v.map(Math.abs)), maxOf(r.fz), minOf(r.fz), Array.from(r.fz).filter(f => f <= 0).length * dt * 1000,
      maxOf(r.as.map(Math.abs)), maxOf(r.fd.map(Math.abs)), maxOf(r.fb), maxOf(r.zs) * 1000];
    const tol = i => ([0, 1, 9].includes(i) ? { abs: 0.05 } : i === 5 ? { abs: 0.5 } : { rel: 0.005 });
    got.forEach((g, i) => {
      const v = Number(ref[i]), t = tol(i), lim = t.abs != null ? t.abs : Math.max(t.rel * Math.abs(v), v === 0 ? 0 : 0.0005);
      assert.ok(Math.abs(g - v) <= lim, `${name} column ${i + 1}: ${g} vs ${ref[i]} (limit ${lim})`);
    });
  }
});
check('washboard: tyre-load swing and the mean grip lost through load sensitivity (section 9: washboard, front corner)', () => {
  const c = dyn.corner(P, 'F'), q = dyn.qcStatic(c, P.mrsF);
  // section 9: body frequency 2.6064 Hz: min 2800.45, max 3709.69, std 320.53, drop 3.522; wheel hop 15.3144 Hz: 2054.88, 4498.26, 859.08, 25.303
  for (const [f, mn, mx, sd, drop] of [[q.body, '2800.45', '3709.69', '320.53', '3.522'], [q.hop, '2054.88', '4498.26', '859.08', '25.303']]) {
    const r = dyn.qcRun(c, dyn.sineRoad(0.003, f), 5.0, 1e-4), nper = Math.max(1, Math.floor(f)), t0 = 5.0 - nper / f;
    const fz = Array.from(r.fz).filter((_, i) => r.t[i] >= t0).slice(0, -1);
    const mean = fz.reduce((s, v) => s + v, 0) / fz.length, varz = fz.reduce((s, v) => s + (v - mean) ** 2, 0) / fz.length;
    closeTo(minOf(fz), mn, 0.01, 'min'); closeTo(maxOf(fz), mx, 0.01, 'max'); closeTo(Math.sqrt(varz), sd, 0.01, 'std');
    assert.ok(minOf(fz) > 0, 'wheel stays on the road');
    const meanDy = fz.reduce((s, v) => s + dyn.dyPeak(P, v, 'F'), 0) / fz.length, dropJS = dyn.dyPeak(P, mean, 'F') - meanDy;
    near(dropJS, Math.abs(P.pDy2) * varz / P.Fz0F, 1e-6 * dropJS, 'Jensen identity'); closeTo(dropJS, drop, 0.01, 'drop');
  }
});

// ---------- step 3: full car (research section 2; references from section 9, SECTION 2) ----------
const deg = x => x / dyn.DEG;
check('static wheel loads follow the weight distribution and sum to m g (section 9: static wheel loads)', () => {
  const q = dyn.quasiLoads(P, SU, 0, 0, 0);
  ['3265.6145', '3265.6145', '3991.3066', '3991.3066'].forEach((s, i) => closeTo(q.Fz[i], s, 1e-6, `Fz ${i}`));
  closeTo(q.Fz.reduce((a, b) => a + b, 0), '14513.8420', 1e-9, 'sum'); closeTo(P.mass * G, '14513.8420', 1e-9, 'm g');
});
check('roll stiffness, its distribution and the roll gradient (section 9: roll stiffness, RSD_f, roll gradient)', () => {
  const r = dyn.rollStiffness(P), D = dyn.derived(P);
  for (const [k, sv] of [['ksf', '399621.1'], ['ksr', '277987.2'], ['ktf', '488136.0'], ['ktr', '529830.0'], ['kf', '219732.9'], ['kr', '182325.9'], ['Kphi', '402058.7']]) closeTo(r[k], sv, 1e-6, k);
  closeTo(D.kwF * P.tf ** 2 / 2, '149621.1', 1e-6, 'springs alone F'); closeTo(D.kwR * P.tr ** 2 / 2, '217987.2', 1e-6, 'springs alone R');
  closeTo(r.rsd, '0.546519', 1e-6, 'RSD_f');
  const mgh = D.ms * G * D.h1;
  closeTo(mgh, '4764.463', 1e-6, 'ms g h1'); closeTo(deg(mgh / (r.Kphi - mgh)), '0.687107', 1e-6, 'roll gradient deg/g');
});
check('lateral load transfer at 1.0 and 1.5 g: per axle, wheel loads, roll, and the moment balance (section 9: steady left turn)', () => {
  const D = dyn.derived(P), muTot = 2 * (P.muF + P.muR);
  for (const [g, dF, dR, share, roll, fz, mom, mah] of [
    [1.0, '1814.7729', '1732.7401', '0.508673', '0.68711', ['1450.842', '5080.387', '2258.566', '5724.047'], '6136.3772', '6079.2404'],
    [1.5, '2722.1594', '2599.1101', '0.508673', '1.03066', ['543.455', '5987.774', '1392.196', '6590.417'], '9204.5657', '9118.8606']]) {
    const ay = g * G, q = dyn.quasiLoads(P, SU, 0, ay, 0);
    closeTo(q.dF, dF, 1e-6, 'dF'); closeTo(q.dR, dR, 1e-6, 'dR'); closeTo(deg(q.phi), roll, 1e-6, 'roll');
    closeTo(q.dF * P.tf / (q.dF * P.tf + q.dR * P.tr), share, 1e-6, 'front share of LLT');
    q.Fz.forEach((f, i) => closeTo(f, fz[i], 1e-6, `Fz ${i}`)); closeTo(q.Fz.reduce((a, b) => a + b, 0), '14513.842', 1e-9, 'sum');
    const lhs = q.dF * P.tf + q.dR * P.tr;
    closeTo(lhs, mom, 1e-6, 'dF tf + dR tr'); closeTo(q.Mroll + ay * (D.ms * (P.hs - D.h1) + muTot * P.hu), mom, 1e-6, 'moment balance');
    closeTo(P.mass * ay * D.h, mah, 1e-6, 'm ay h');
    // without the gravity term (roll stiffness far above ms g h1) the transfer is exactly m ay h / t split by the roll stiffness
    const Pst = { ...P, karbF: P.karbF * 1e6, karbR: P.karbR * 1e6, ktF: P.ktF * 1e6, ktR: P.ktR * 1e6 }, q2 = dyn.quasiLoads(Pst, SU, 0, ay, 0);
    near(q2.dF * P.tf + q2.dR * P.tr, P.mass * ay * D.h, 1e-4 * P.mass * ay * D.h, 'no gravity term: m ay h');
  }
});
check('longitudinal load transfer under braking at 1.5 g (section 9: braking ax = -1.5 g)', () => {
  const q = dyn.quasiLoads(P, SU, -1.5 * G, 0, 0);
  ['4954.292', '4954.292', '2302.629', '2302.629'].forEach((s, i) => closeTo(q.Fz[i], s, 1e-6, `Fz ${i}`));
  closeTo(P.mass * 1.5 * G * dyn.derived(P).h / P.L, '3377.3558', 1e-6, 'm ax h / L');
});
check('a stiffer front bar raises the front roll stiffness by the series amount and moves load transfer forward (section 9: front bar x1.5, x0.5)', () => {
  const base = dyn.rollStiffness(P);
  for (const [sc, kf, rsd, dF, dR, roll] of [[1.5, '252860.7', '0.581040', '2865.085', '2454.036', '0.95133'], [0.5, '175747.2', '0.490814', '2490.969', '2833.775', '1.15897']]) {
    const r = dyn.rollStiffness(P, P.karbF * sc), q = dyn.quasiLoads(P, SU, 0, 1.5 * G, 0, P.karbF * sc);
    closeTo(r.kf, kf, 1e-6, 'front roll stiffness'); closeTo(r.rsd, rsd, 1e-6, 'RSD'); closeTo(q.dF, dF, 1e-6, 'dF'); closeTo(q.dR, dR, 1e-6, 'dR'); closeTo(deg(q.phi), roll, 1e-6, 'roll');
    const dk = P.karbF * (sc - 1), want = (base.ksf + dk) * base.ktf / (base.ksf + dk + base.ktf);
    near(r.kf, want, 1e-9 * want, 'series formula'); assert.ok(Math.abs(r.kf - base.kf) < Math.abs(dk), 'less than the bar change (tyres in series)');
  }
});
check('heave, pitch and roll frequencies of the body on its ride rates (section 9: ride rates, rigid body, roll estimate)', () => {
  const D = dyn.derived(P), rp = dyn.ridePitch(P), r = dyn.rollStiffness(P), tp = 2 * Math.PI;
  closeTo(rp.krF, '77419.69', 1e-6, 'krF'); closeTo(rp.krR, '102024.29', 1e-6, 'krR');
  const w = dyn.eig(dyn.mat.mul([[1 / D.ms, 0], [0, 1 / P.Iyy]], rp.K)).map(e => Math.sqrt(e.re) / tp).sort((a, b) => a - b);
  closeTo(w[0], '2.623081', 1e-5, 'coupled 1'); closeTo(w[1], '2.694731', 1e-5, 'coupled 2');
  closeTo(Math.sqrt(rp.K[0][0] / D.ms) / tp, '2.658760', 1e-6, 'heave'); closeTo(Math.sqrt(rp.K[1][1] / P.Iyy) / tp, '2.659535', 1e-6, 'pitch');
  closeTo(Math.sqrt(rp.krF / D.msF) / tp, '2.618562', 1e-6, 'front end'); closeTo(Math.sqrt(rp.krR / D.msR) / tp, '2.690530', 1e-6, 'rear end');
  closeTo(Math.sqrt((r.Kphi - D.ms * G * D.h1) / P.Ixx) / tp, '5.015870', 1e-6, 'roll');
});
check('7-DOF natural frequencies, undamped and damped, from the builder\'s own matrices (section 9: 7-DOF modes)', () => {
  const { M, K, C } = dyn.fullCarMatrices(P), tp = 2 * Math.PI;
  const f = dyn.eig(dyn.mat.mul(dyn.mat.inv(M), K)).map(e => Math.sqrt(e.re) / tp).sort((a, b) => a - b);
  ['2.610892', '2.678335', '4.865973', '15.314641', '15.916611', '16.601950', '18.360299'].forEach((s, i) => closeTo(f[i], s, 1e-5, `mode ${i + 1}`));
  const m = dyn.modes(dyn.mck(M, C, K).A);
  [['3.260894', '0.472259', '2.874347'], ['3.302674', '0.385582', '3.047290'], ['5.938365', '0.227692', '5.782383'], ['17.762716', '0.815750', '10.274049']].forEach(([fn, z, fd], i) => {
    closeTo(m.osc[i].hz, fn, 1e-5, 'f_n'); closeTo(m.osc[i].zeta, z, 1e-5, 'zeta'); closeTo(m.osc[i].hzd, fd, 1e-5, 'f_d');
  });
  ['-211.4282', '-187.3607', '-134.1679', '-44.2536', '-36.9200', '-35.0963'].forEach((s, i) => closeTo(m.real[i], s, 1e-5, `real ${i}`));
});
check('downforce, drag and the dynamic ride heights at speed; braking dive (section 9: steady ride heights, braking -1.5 g)', () => {
  const rp = dyn.ridePitch(P), D = dyn.derived(P);
  for (const [kmh, F, R, Dr, hf, hr] of [[150, '1161.2', '1603.6', '1010.2', '50.501', '72.141'], [200, '2064.4', '2850.8', '1795.9', '44.668', '66.029'], [250, '3225.5', '4454.3', '2806.1', '37.168', '58.170']]) {
    const a = dyn.aero(P, SU, kmh / 3.6);
    closeTo(a.FLf, F, 1e-6, 'front downforce'); closeTo(a.FLr, R, 1e-6, 'rear'); closeTo(a.FD, Dr, 1e-6, 'drag');
    closeTo((SU.rideFront - a.FLf / 2 / rp.krF) * 1000, hf, 1e-6, 'front height'); closeTo((SU.rideRear - a.FLr / 2 / rp.krR) * 1000, hr, 1e-6, 'rear height');
  }
  const My = -D.ms * (-1.5 * G) * P.hs * (1 - P.antiDive), sol = dyn.mat.solve(rp.K, [0, My]);
  closeTo(My, '6507.46', 1e-6, 'pitch moment'); closeTo(sol[0] * 1000, '-0.3654', 1e-6, 'heave'); closeTo(deg(sol[1]), '0.58097', 1e-6, 'pitch');
  closeTo((sol[0] - D.as_ * sol[1]) * 1000, '-15.5656', 1e-6, 'front change'); closeTo((sol[0] + D.bs * sol[1]) * 1000, '11.8117', 1e-6, 'rear change');
});
const rideSim = (car, ex, T, dt, each) => {
  const y = new Float64Array(14), dy = new Float64Array(14), st = dyn.rk4(14), f = (t, yy, d) => dyn.rideEval(car, t, yy, d, ex);
  for (let i = 0, n = Math.round(T / dt); i <= n; i++) { const t = i * dt; if (each) { const o = dyn.rideEval(car, t, y, dy, ex); each(t, y, dy, o); } st(f, t, y, dt); }
  return y;
};
check('the nonlinear 7-DOF car is static at rest, and settles at 1 g onto the quasi-static loads and roll', () => {
  const car = dyn.makeCar(P, SU), dy = new Float64Array(14);
  dyn.rideEval(car, 0, new Float64Array(14), dy, { roads: [dyn.flat, dyn.flat, dyn.flat, dyn.flat], ax: 0, ay: 0, FLf: 0, FLr: 0 });
  dy.forEach((v, i) => near(v, 0, 1e-12, `rest ${i}`));
  const ex = { roads: [dyn.flat, dyn.flat, dyn.flat, dyn.flat], ax: 0, ay: G, FLf: 0, FLr: 0 }, y = rideSim(car, ex, 5, 1e-3);
  const o = dyn.rideEval(car, 5, y, null, ex), q = dyn.quasiLoads(P, SU, 0, G, 0);
  o.fz.forEach((f, i) => near(f, q.Fz[i], 1e-6 * q.Fz[i], `Fz ${i}`)); near(y[2], q.phi, 1e-9, 'roll');
  assert.ok(y[2] > 0, 'a left turn lifts the left side');
});
check('7-DOF bumps: vertical force balance at every step, a symmetric bump never rolls the car, the rear meets it L/V later (scenarios R1, R2)', () => {
  const V = 20, h = 0.025, Lb = 1.0, t0 = 5 / V, tr = t0 + P.L / V, bump = dyn.halfSine(h, Lb, V, t0), bumpR = dyn.halfSine(h, Lb, V, tr);
  // R2: both fronts, then both rears; with downforce, so the balance includes FL
  const a = dyn.aero(P, SU, V), car = dyn.makeCar(P, SU), ex2 = { roads: [bump, bump, bumpR, bumpR], ax: 0, ay: 0, FLf: a.FLf, FLr: a.FLr };
  let maxRoll = 0, maxBar = 0, worst = 0;
  rideSim(car, ex2, 1.5, 1e-4, (t, y, dy, o) => {
    maxRoll = Math.max(maxRoll, Math.abs(y[2])); maxBar = Math.max(maxBar, ...Array.from(o.farb, Math.abs));
    if (o.fzDyn.every(f => f > 0)) {
      const lhs = o.fz.reduce((s, v) => s + v, 0), rhs = P.mass * G + a.FLf + a.FLr + car.ms * dy[7] + car.mui.reduce((s, m, i) => s + m * dy[10 + i], 0);
      worst = Math.max(worst, Math.abs(lhs - rhs) / rhs);
    }
  });
  assert.equal(maxRoll, 0, 'roll stays exactly 0'); assert.equal(maxBar, 0, 'bar forces stay exactly 0'); assert.ok(worst < 1e-9, `vertical balance ${worst}`);
  // R1: left wheels only; FL travels first, RL L/V later, and roll changes sign as the front then the rear pass
  const ex1 = { roads: [bump, dyn.flat, bumpR, dyn.flat], ax: 0, ay: 0, FLf: 0, FLr: 0 }, c1 = dyn.makeCar(P, SU);
  let tFL = null, tRL = null, rolls = [];
  rideSim(c1, ex1, 1.5, 1e-4, (t, y, dy, o) => { if (tFL == null && o.zr[0] > 0) tFL = t; if (tRL == null && o.zr[2] > 0) tRL = t; rolls.push(y[2]); });
  near(tRL - tFL, P.L / V, 1e-4 + 1e-12, 'the road under RL rises L/V after FL');
  assert.ok(Math.max(...rolls) > 0 && Math.min(...rolls) < 0, 'roll changes sign');
});

console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
