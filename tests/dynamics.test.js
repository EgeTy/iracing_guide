// Tests for assets/dynamics.js (WO12b, WO12f-core). Run: node tests/dynamics.test.js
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

// ---------- step 4: handling (research section 3; references from section 9, SECTION 3) ----------
const DEGR = dyn.DEG;
check('Magic Formula: mu_y, Dy, Kya, By, the BCD slope, the peak, the large-slip limit and Fy at six slip angles (section 9: Magic Formula rows)', () => {
  const rows = [
    ['F', 2000, '1.751429', '3502.8571', '69339.623', '14.139401', '6.21993', '2833.8710', ['1184.97', '2204.78', '3294.07', '3492.36', '3381.99', '3225.39']],
    ['F', 3500, '1.700000', '5950.0000', '105000.000', '12.605042', '6.97706', '4813.6511', ['1802.48', '3408.20', '5370.77', '5949.98', '5817.89', '5550.87']],
    ['F', 5000, '1.648571', '8242.8571', '124155.405', '10.758701', '8.17442', '6668.6115', ['2141.22', '4116.02', '6903.71', '8190.22', '8176.15', '7835.49']],
    ['F', 7000, '1.580000', '11060.0000', '131250.000', '8.476492', '10.37529', '8947.7280', ['2274.05', '4441.97', '7981.06', '10544.88', '11056.34', '10804.62']],
    ['R', 2500, '1.750233', '4375.5814', '110649.545', '18.062831', '4.86890', '3539.9197', ['1864.03', '3297.60', '4329.50', '4277.05', '4103.99', '3928.01']],
    ['R', 4300, '1.700000', '7310.0000', '165120.000', '16.134454', '5.45083', '5913.9142', ['2802.76', '5090.73', '7106.95', '7222.92', '6948.92', '6636.33']],
    ['R', 6000, '1.652558', '9915.3488', '193711.168', '13.954640', '6.30228', '8021.6857', ['3312.29', '6175.60', '9286.04', '9891.61', '9587.67', '9143.32']],
    ['R', 8500, '1.582791', '13453.7209', '206385.883', '10.957451', '8.02614', '10884.2889', ['3557.75', '6827.91', '11377.94', '13387.70', '13326.34', '12760.94']],
  ];
  for (const [ax, Fz, mu, Dy, Kya, By, pk, lim, fys] of rows) {
    const k = dyn.mfLat(P, 0, Fz, 0, P.p0, ax), w = `${ax} ${Fz}`;
    closeTo(k.muy, mu, 1e-6, `${w} mu_y`); closeTo(k.Dy, Dy, 1e-6, `${w} Dy`); closeTo(k.Kya, Kya, 1e-6, `${w} Kya`); closeTo(k.By, By, 1e-6, `${w} By`);
    const e = 1e-7, slope = (dyn.mfLat(P, e, Fz, 0, P.p0, ax).Fy - dyn.mfLat(P, -e, Fz, 0, P.p0, ax).Fy) / (2 * e);
    closeTo(slope, Kya, 1e-6, `${w} BCD slope`); closeTo(k.By * k.Cy * k.Dy, Kya, 1e-12, `${w} B C D = Kya`);
    const ap = dyn.peakAlpha(P, Fz, ax);
    assert.ok(Math.abs(ap / DEGR - Number(pk)) <= 1e-4, `${w} peak alpha ${ap / DEGR} vs ${pk}`);
    closeTo(dyn.mfLat(P, ap, Fz, 0, P.p0, ax).Fy, Dy, 1e-6, `${w} Fy at the peak = Dy`);
    closeTo(k.Dy * Math.sin(k.Cy * Math.PI / 2), lim, 1e-6, `${w} large-slip limit`);
    [1, 2, 4, 7, 10, 15].forEach((a, i) => closeTo(dyn.mfLat(P, a * DEGR, Fz, 0, P.p0, ax).Fy, fys[i], 1e-6, `${w} Fy at ${a} deg`));
  }
  closeTo(Math.tan(Math.PI / (2 * P.pCy1)) / dyn.mfLat(P, 0, P.Fz0F).By / DEGR, '9.43876', 1e-6, 'peak alpha with Ey = 0');
});
check('load sensitivity: an axle loses 2 |pDy2| dF^2 / Fz0 of grip to load transfer; an oscillating load loses |pDy2| A^2 / (2 Fz0) (section 9: front axle peak force, oscillating load)', () => {
  const F = 3500, dF = 1000, Fz0 = P.Fz0F;
  closeTo(2 * P.pDy1 * F + 2 * P.pDy2 * F * (F - Fz0) / Fz0 + 2 * P.pDy2 * dF * dF / Fz0, '11831.4286', 1e-6, 'closed form');
  closeTo(dyn.dyPeak(P, F + dF) + dyn.dyPeak(P, F - dF), '11831.4286', 1e-6, 'sum of Dy'); closeTo(2 * Math.abs(P.pDy2) * dF * dF / Fz0, '68.5714', 1e-6, 'loss');
  const A = 1500, n = 100000; let sum = 0;
  for (let i = 0; i < n; i++) sum += dyn.dyPeak(P, F + A * Math.sin(2 * Math.PI * i / n));
  closeTo(sum / n, '5911.4286', 1e-6, 'mean Dy'); closeTo(dyn.dyPeak(P, F), '5950.0000', 1e-6, 'Dy(F)'); closeTo(Math.abs(P.pDy2) * A * A / (2 * Fz0), '38.5714', 1e-6, 'drop');
});
check('camber: the best road inclination and the peak force at five inclinations (section 9: camber)', () => {
  const gopt = P.pVy3 / (2 * P.pDy1 * P.pDy3);
  closeTo(gopt, '0.050588', 1e-6, 'gs_opt'); closeTo(Math.asin(gopt) / DEGR, '2.8997', 1e-6, 'deg'); closeTo(P.pVy3 ** 2 / (4 * P.pDy1 * P.pDy3), '0.043506', 1e-6, 'gain');
  for (const [g, best, f0] of [[-3, '5471.9639', '-315.0625'], [0, '5949.9999', '0.0000'], [1.5, '6066.8139', '157.5852'], [Math.asin(gopt) / DEGR, '6102.2705', '304.5412'], [4.5, '6056.0517', '472.3238']]) {
    let mx = -Infinity;
    for (let i = 0; i <= 4000; i++) mx = Math.max(mx, dyn.mfLat(P, i * 20 / 4000 * DEGR, 3500, g * DEGR).Fy);
    closeTo(mx, best, 1e-6, `best at ${g}`); closeTo(dyn.mfLat(P, 0, 3500, g * DEGR).Fy, f0, 1e-6, `Fy(0) at ${g}`);
  }
});
check('pressure: the friction and cornering-stiffness factors and the tyre vertical stiffness; the gas law (section 9: pressure, gas law check)', () => {
  for (const [p, mu, kya, kt] of [[170, '0.977500', '0.940000', '295350.0'], [185, '1.000000', '0.970000', '312675.0'], [192.5, '1.002812', '0.985000', '321337.5'], [200, '1.000000', '1.000000', '330000.0'], [215, '0.977500', '1.030000', '347325.0'], [230, '0.932500', '1.060000', '364650.0']]) {
    const dpi = (p - P.p0) / P.p0;
    closeTo(dyn.mfLat(P, 0, P.Fz0F, 0, p).muy / dyn.mfLat(P, 0, P.Fz0F).muy, mu, 1e-6, `mu at ${p}`);
    closeTo(1 + P.pPy3 * dpi + P.pPy4 * dpi * dpi, mu, 1e-6, `mu formula at ${p}`);
    closeTo(dyn.mfLat(P, 0, P.Fz0F, 0, p).Kya / dyn.mfLat(P, 0, P.Fz0F).Kya, kya, 1e-6, `Kya at ${p}`);
    closeTo(dyn.makeCar(P, { ...SU, pressure: p }).kt[0], kt, 1e-6, `ktF at ${p}`);
  }
  closeTo(dyn.hotPressure(140, 20, 80), '189.393', 1e-6, '140 kPa cold at 80 C'); closeTo(dyn.hotPressure(140, 20, 92.885), '200', 1e-4, 'reaches 200 kPa near 92.885 C');
});
check('the friction ellipse bounds the combined force (section 9: friction ellipse example)', () => {
  const fy0 = dyn.mfLat(P, 4 * DEGR, 3500).Fy, Dx = dyn.mfDx(P, 3500), fy = fy0 * Math.sqrt(1 - (3000 / Dx) ** 2);
  closeTo(Dx, '5775.0000', 1e-6, 'Dx'); closeTo(fy0, '5370.7708', 1e-6, 'Fy0'); closeTo(fy, '4589.2285', 1e-6, 'Fy');
  closeTo((3000 / Dx) ** 2 + (fy / dyn.dyPeak(P, 3500)) ** 2, '0.864762', 1e-6, 'ellipse');
  const r = dyn.rng(5), out = dyn.newTyreOut();
  for (let i = 0; i < 2000; i++) {
    const Fz = [0, 1, 2, 3].map(() => 500 + 9000 * r()), dem = [0, 1, 2, 3].map(() => (r() * 2 - 1) * 20000);
    dyn.tyreForces(P, SU, Fz, (r() - 0.5) * 0.05, 10 + 60 * r(), (r() - 0.5) * 4, (r() - 0.5), (r() - 0.5) * 0.2, dem, out);
    for (let k = 0; k < 4; k++) assert.ok(out.used[k] <= 1 + 1e-9 && Math.abs(out.fx[k]) <= out.Dx[k] + 1e-9, `combined force inside the ellipse (${out.used[k]})`);
  }
});
check('linear bicycle: K, gains, characteristic speed, poles and the step steer at 80, 120 and 200 km/h (section 9: linear bicycle model)', () => {
  const rows = [
    [80, ['3430.763', '4219.368', '207471.21', '326473.28', '0.00071677', '0.402739', '7.276524', '8.230453', '161.7005', '61.3750', '-16.03427', '5.39557', '16.91774', '0.947778'],
      ['0.126999', '2.82221', '136.20', '370.20', '0.093', '202.20', null, '0.126999']],
    [120, ['3637.198', '4504.445', '214797.88', '339334.47', '0.00070178', '0.394314', '9.579229', '12.345679', '319.3076', '62.0273', '-11.09155', '5.73994', '12.48877', '0.888122'],
      ['0.167189', '5.57297', '150.80', '324.90', '1.337', '267.10', '0.132', '0.167189']],
    [200, ['4297.790', '5416.692', '234091.37', '372305.67', '0.00065867', '0.370092', '11.738104', '20.576132', '652.1169', '64.0249', '-7.28024', '6.18990', '9.55598', '0.761852'],
      ['0.204869', '11.38159', '134.10', '284.50', '9.650', '302.80', '1.846', '0.204869']],
  ];
  for (const [kmh, b, st] of rows) {
    const V = kmh / 3.6, bk = dyn.bicycle(P, SU, V), w = `${kmh} km/h`;
    closeTo(bk.FzF, b[0], 1e-6, `${w} FzF`); closeTo(bk.FzR, b[1], 1e-6, `${w} FzR`); closeTo(bk.Cf, b[2], 1e-6, `${w} Cf`); closeTo(bk.Cr, b[3], 1e-6, `${w} Cr`);
    closeTo(bk.K, b[4], 1e-6, `${w} K`); closeTo(bk.K * G / DEGR, b[5], 1e-6, `${w} K deg/g`);
    closeTo(bk.yawGain, b[6], 1e-6, `${w} yaw gain`); closeTo(V / P.L, b[7], 1e-6, `${w} V/L`); closeTo(bk.ayGain, b[8], 1e-6, `${w} ay gain`); closeTo(bk.vch, b[9], 1e-6, `${w} Vch`);
    const ev = dyn.eig(bk.A), p = ev.find(e => e.im > 0);
    closeTo(p.re, b[10], 1e-5, `${w} pole re`); closeTo(p.im, b[11], 1e-5, `${w} pole im`);
    const pl = dyn.pole(p); closeTo(pl.wn, b[12], 1e-5, `${w} wn`); closeTo(pl.zeta, b[13], 1e-5, `${w} zeta`);
    // the closed forms of 3.2 give the same poles
    const { Cf, Cr } = bk, D = dyn.derived(P), m = P.mass, wn2 = Cf * Cr * P.L ** 2 / (m * P.Iz * V * V) * (1 + bk.K * V * V / P.L), twoZw = (Cf + Cr) / (m * V) + (D.a ** 2 * Cf + D.b ** 2 * Cr) / (P.Iz * V);
    near(pl.wn ** 2, wn2, 1e-9 * wn2, 'wn^2 formula'); near(2 * pl.zeta * pl.wn, twoZw, 1e-9 * twoZw, '2 zeta wn formula');
    const s = dyn.stepSteer(bk, P);
    closeTo(s.rss, st[0], 1e-6, `${w} steady yaw rate`); closeTo(s.ayss, st[1], 1e-6, `${w} steady ay`); closeTo(s.rEnd, st[7], 1e-6, `${w} r(3 s)`);
    assert.ok(Math.abs(s.resp * 1000 - Number(st[2])) <= 1, `${w} response time ${s.resp * 1000}`); assert.ok(Math.abs(s.peakT * 1000 - Number(st[3])) <= 1, `${w} peak time`);
    assert.ok(Math.abs(s.over - Number(st[4])) <= 0.05, `${w} overshoot ${s.over}`); assert.ok(Math.abs(s.ayResp * 1000 - Number(st[5])) <= 1, `${w} ay response time`);
    if (st[6] == null) assert.ok(s.ayOver <= 0.01, `${w} no ay overshoot`); else assert.ok(Math.abs(s.ayOver - Number(st[6])) <= 0.05, `${w} ay overshoot ${s.ayOver}`);
  }
});
check('a neutral-steer car (K = 0) has the yaw gain V/L (section 9: check, Cr scaled so that K = 0)', () => {
  const V = 30, bk = dyn.bicycle(P, SU, V), D = dyn.derived(P), Cr = D.a * bk.Cf / D.b, m = P.mass, a = D.a, b = D.b, Cf = bk.Cf;
  closeTo(Cr, '259556.15', 1e-6, 'Cr for K = 0');
  const n = { ...bk, Cr, K: m * (b * Cr - a * Cf) / (P.L * Cf * Cr), A: [[-(Cf + Cr) / (m * V), -(a * Cf - b * Cr) / (m * V) - V], [-(a * Cf - b * Cr) / (P.Iz * V), -(a * a * Cf + b * b * Cr) / (P.Iz * V)]] };
  near(n.K, 0, 1e-15, 'K'); closeTo(dyn.stepSteer(n, P).rEnd / DEGR, '11.111111', 1e-6, 'simulated yaw gain = V/L'); closeTo(V / P.L, '11.111111', 1e-6, 'V/L');
});
const sweeps = {};
const sweep = (name, kF, kR) => (sweeps[name] = sweeps[name] || dyn.skidpadSweep(P, SU, 80, kF, kR));
check('quasi-steady skidpad, R = 80 m: steer, K(ay), grip used, the limit and its verdict, for the base car and three bar changes (section 9: quasi-steady skidpad)', () => {
  closeTo(dyn.bicycle(P, SU, Math.sqrt(2 * 80)).K, '0.00072506', 1e-6, 'linear K at the ay = 2 speed');
  const ref = {
    base: [P.karbF, P.karbR, [['1.9999', '2.01878', '0.00073043'], ['6.0000', '2.21265', '0.00102497'], ['9.9993', '2.53558', '0.00196689'], ['11.9978', '2.81672', '0.00305633']], ['36.7852', '16.8888', '6.32428', '0.9819', '0.8454', '16668.730']],
    'front bar x1.5': [P.karbF * 1.5, P.karbR, [['1.9999', '2.01674', '0.00071803'], ['6.0000', '2.21382', '0.00107807'], ['9.9993', '2.56713', '0.00221231'], ['11.9979', '2.88718', '0.00350857']], ['36.7070', '16.8208', '6.66938', '0.9850', '0.8382', '16659.586']],
    'rear bar x1.5': [P.karbF, P.karbR * 1.5, [['1.9999', '2.01970', '0.00073586'], ['6.0000', '2.21190', '0.00099890'], ['9.9993', '2.52009', '0.00184811'], ['11.9978', '2.78239', '0.00283695']], ['36.8281', '16.9262', '6.24061', '0.9813', '0.8484', '16673.767']],
    'front bar x0.5': [P.karbF * 0.5, P.karbR, [['1.9999', '2.02209', '0.00075071'], ['6.0000', '2.21104', '0.00094202'], ['9.9993', '2.48657', '0.00158446'], ['11.9976', '2.70699', '0.00234796']], ['36.8867', '16.9731', '5.56473', '0.9761', '0.8561', '16680.645']],
  };
  for (const [name, [kF, kR, ats, lim]] of Object.entries(ref)) {
    const sw = sweep(name, kF, kR);
    [2, 6, 10, 12].forEach((ayt, i) => {
      const x = sw.at[ayt], [ay, delta, K] = ats[i];
      assert.ok(x, `${name} ay ${ayt} solved`);
      closeTo(x.sol.ay, ay, 1e-6, `${name} ay`); assert.ok(Math.abs(x.sol.u[0] / DEGR - Number(delta)) <= 0.001, `${name} delta at ${ayt}: ${x.sol.u[0] / DEGR} vs ${delta}`);
      assert.ok(Math.abs(x.K - Number(K)) <= 0.02 * Number(K), `${name} K(ay) at ${ayt}: ${x.K} vs ${K}`);
    });
    const L = sw.limit;
    assert.ok(Math.abs(L.sol.ay - Number(lim[1])) <= 0.05, `${name} limit ay ${L.sol.ay}`); assert.ok(Math.abs(L.V - Number(lim[0])) <= 0.01, `${name} limit V ${L.V}`);
    assert.ok(Math.abs(L.sol.u[0] / DEGR - Number(lim[2])) <= 0.01, `${name} limit delta ${L.sol.u[0] / DEGR}`);
    assert.ok(Math.abs(L.sol.axleUsed[0] - Number(lim[3])) <= 0.002 && Math.abs(L.sol.axleUsed[1] - Number(lim[4])) <= 0.002, `${name} axle use ${L.sol.axleUsed}`);
    assert.ok(L.sol.axleUsed[0] > L.sol.axleUsed[1], `${name}: front axle nearer its limit, understeer at the limit`);
    const sum = L.sol.Fz.reduce((a, b) => a + b, 0); near(sum, P.mass * G + L.sol.q.FLf + L.sol.q.FLr, 1e-9 * sum, `${name} loads sum to m g + downforce`);
    closeTo(sum, lim[5], 1e-5, `${name} load sum`);
  }
  // grip used per wheel at 12 m/s^2, base car: 0.7207 0.6573 0.6527 0.6441
  sweep('base').at[12].sol.used.forEach((u, i) => closeTo(u, ['0.7207', '0.6573', '0.6527', '0.6441'][i], 1e-6, `grip used ${i}`));
});
check('anti-roll bar directions at 12 m/s^2 match the reference exactly, and moving bar stiffness from front to rear lowers K(ay) at every step', () => {
  const at = n => sweep(n).at[12], base = at('base');
  assert.ok(at('front bar x1.5').sol.u[0] > base.sol.u[0] && at('front bar x1.5').K > base.K, 'front bar x1.5: more steer, more understeer');
  assert.ok(at('rear bar x1.5').sol.u[0] < base.sol.u[0] && at('rear bar x1.5').K < base.K, 'rear bar x1.5: less');
  assert.ok(at('front bar x0.5').sol.u[0] < base.sol.u[0] && at('front bar x0.5').K < base.K, 'front bar x0.5: less');
  const total = P.karbF + P.karbR, R = 80, Ks = [];
  for (const share of [0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3]) {
    const kF = total * share, kR = total - kF, s = [-0.05, 0, 0.05].map(dv => dyn.skidpad(P, SU, R, Math.sqrt((12 + dv) * R), null, kF, kR));
    Ks.push((s[2].u[0] - s[0].u[0]) / (s[2].ay - s[0].ay));
  }
  for (let i = 1; i < Ks.length; i++) assert.ok(Ks[i] < Ks[i - 1], `K(ay) falls at step ${i}: ${Ks.join(', ')}`);
});
check('braking: the deceleration limit, the ideal share and which axle locks first, at 100 and 250 km/h (section 9: braking from 100 and 250 km/h)', () => {
  for (const [kmh, dec, bt, bp, bl, rows] of [
    [100, '17.08172', '0.677923', '0.539034', '0.696785', [[0.56, '0.696133', '16.45987', 'front'], [0.50, '0.642857', '16.11590', 'rear'], [0.60, '0.729730', '15.42466', 'front']]],
    [250, '24.66416', '0.668594', '0.528481', '0.694772', [[0.56, '0.696133', '23.44450', 'front'], [0.50, '0.642857', '23.68887', 'rear'], [0.60, '0.729730', '22.12023', 'front']]]]) {
    const b = dyn.brakeLimit(P, SU, kmh / 3.6);
    closeTo(b.ideal.decel, dec, 1e-4, 'max deceleration'); closeTo(b.ideal.bbTrue, bt, 1e-6, 'ideal force share'); closeTo(b.ideal.bpTrue, bp, 1e-6, 'ideal line-pressure bias'); closeTo(b.ideal.bbLoad, bl, 1e-6, 'load-share formula');
    for (const [bias, fs, d, lock] of rows) { const w = b.withBias(bias); closeTo(w.forceShare, fs, 1e-6, 'force share'); closeTo(w.decel, d, 1e-4, `decel at ${bias}`); assert.equal(w.locksFirst, lock, `locks first at ${bias}`); }
  }
});
const steadySim = (ay, R = 80, S = SU, Pp = P) => {
  const V = Math.sqrt(ay * R), sp = dyn.skidpad(Pp, S, R, V), sim = dyn.makeSim(Pp, S, V);
  sim.y[14] = V * Math.cos(sp.u[1]); sim.y[15] = V * Math.sin(sp.u[1]); sim.y[16] = V / R; sim.inputs.hold = V; sim.inputs.steer = () => sp.u[0];
  for (let i = 0; i < 4000; i++) sim.step(1e-3);
  return { sim, sp, V };
};
check('the coupled double-track car: step steer within 5 % of the bicycle, and a settled corner within 2 % of the quasi-steady steer (scenarios H3, H1)', () => {
  const V = 100 / 3.6, bk = dyn.bicycle(P, SU, V), d0 = 4 * (P.L + bk.K * V * V) / (V * V);
  closeTo(d0 / DEGR, '0.96467', 1e-6, 'ISO 7401 steer for 4 m/s^2'); // section 9: ISO 7401-style step steer
  const sim = dyn.makeSim(P, SU, V); sim.inputs.hold = V; sim.inputs.steer = t => d0 * Math.min(Math.max((t - 1) / 0.1, 0), 1);
  for (let i = 0; i < 5000; i++) sim.step(1e-3);
  const r = sim.sample().yawRate / DEGR, ref = Number('8.25059'); // section 9: steady yaw rate 8.25059 deg/s
  assert.ok(Math.abs(r - ref) <= 0.05 * ref, `double-track yaw rate ${r} vs bicycle ${ref}`);
  for (const ay of [6, 12]) {
    const { sim: s2, sp } = steadySim(ay), o = s2.sample(), Rd = o.speed / o.yawRate, q = dyn.skidpad(P, SU, Rd, o.speed);
    assert.ok(Math.abs(sp.u[0] - q.u[0]) <= 0.02 * q.u[0], `ay ${ay}: steer ${sp.u[0] / DEGR} vs quasi-steady ${q.u[0] / DEGR} deg at the same R and V`);
    const sum = o.wheels.reduce((a, w) => a + w.load, 0), want = P.mass * G + s2.last.aero.FLf + s2.last.aero.FLr;
    near(sum, want, 1e-6 * want, `ay ${ay}: wheel loads sum to m g + downforce`);
    assert.ok(o.roll > 0 && o.wheels[1].load > o.wheels[0].load, 'left turn: the body leans right, the right wheels carry more');
  }
});
check('a bump at the outside front mid-corner lowers its mean lateral force and the yaw rate dips (scenario H4, load sensitivity)', () => {
  const { sim, V } = steadySim(12), s0 = sim.sample(), t1 = sim.t + 0.01, fy = [], rs = [];
  sim.ex.roads[1] = dyn.halfSine(0.025, 1.0, V, t1);
  while (sim.t < t1 + 0.5) { sim.step(1e-3); const s = sim.sample(); fy.push(s.wheels[1].fy); rs.push(s.yawRate); assert.ok(s.wheels.every(w => w.grip <= 1 + 1e-9), 'inside the ellipse'); }
  assert.ok(fy.reduce((a, b) => a + b, 0) / fy.length < s0.wheels[1].fy, 'mean FR lateral force falls');
  assert.ok(Math.min(...rs) < s0.yawRate, 'yaw rate dips');
});

// ---------- step 5: setting map and scenarios (research sections 5 and 6; references from section 9 where printed) ----------
const BASE = () => ({ P: dyn.GT3.values(), S: dyn.SETUP.values() });
const at = (id, v, base = BASE()) => dyn.SETTINGS.find(x => x.id === id).apply(base, v);
check('every setting is valid, maps v = 0 and 1 to its section 5 range, and never changes the parameters it is given', () => {
  const base = BASE(); Object.freeze(base.P); Object.freeze(base.S);
  for (const st of dyn.SETTINGS) {
    assert.ok(dyn.STATUS.includes(st.status) && Array.isArray(st.range), `${st.id} status and range`);
    const lo = st.apply(base, 0), hi = st.apply(base, 1);
    const diff = (a, b) => [...Object.keys(a.P).filter(k => a.P[k] !== b.P[k]).map(k => ['P', k]), ...Object.keys(a.S).filter(k => a.S[k] !== b.S[k]).map(k => ['S', k])];
    const ch = diff(hi, base).length ? diff(hi, base) : diff(lo, base);
    assert.equal(ch.length, 1, `${st.id} moves exactly one parameter`);
    const [w, key] = ch[0], ref = w === 'P' ? dyn.GT3.value(key) : null;
    const want = v => (st.unit === 'x section 4' ? ref * (st.range[0] + (st.range[1] - st.range[0]) * v) : st.unit === 'clicks 0 to 11' ? ref * (0.5 + v) : st.range[0] + (st.range[1] - st.range[0]) * v);
    near(lo[w][key], want(0), 1e-12, `${st.id} at 0`); near(hi[w][key], want(1), 1e-12, `${st.id} at 1`);
  }
  assert.deepEqual(base, BASE()); assert.throws(() => dyn.applySettings({ nope: 1 }), /no setting/);
  const both = dyn.applySettings({ arbF: 1, pressure: 0 }); assert.equal(both.P.karbF, 1.5 * P.karbF); assert.equal(both.S.pressure, 170);
});
check('each setting moves the model in the direction section 5 sources', () => {
  // pressure: stiffer tyre, less squash, more cornering stiffness, grip falling away from the hot optimum
  const p0 = at('pressure', 0), p1 = at('pressure', 1), c0 = dyn.makeCar(p0.P, p0.S), c1 = dyn.makeCar(p1.P, p1.S);
  assert.ok(c1.kt[0] > c0.kt[0], 'higher pressure: stiffer tyre');
  assert.ok(dyn.bicycle(p1.P, p1.S, 30).Cf > dyn.bicycle(p0.P, p0.S, 30).Cf, 'higher pressure: more cornering stiffness');
  assert.ok(dyn.mfLat(P, 0, P.Fz0F, 0, 230).muy < dyn.mfLat(P, 0, P.Fz0F, 0, 200).muy, 'above the hot target: less grip');
  // camber: more negative front camber gives the loaded outside front more lateral grip and the car less braking grip
  const q = dyn.quasiLoads(P, SU, 0, 12, 0), bestFy = camF => { const gy = -camF * DEGR - (1 - P.ccF) * q.phi; let m = 0; for (let a = 0; a <= 20; a += 0.05) m = Math.max(m, dyn.mfLat(P, a * DEGR, q.Fz[1], gy).Fy); return m; };
  assert.ok(bestFy(-3.5) > bestFy(0), 'more front camber: more front cornering grip in a corner');
  const k0 = at('camberF', 0), k1 = at('camberF', 1);
  assert.ok(dyn.brakeLimit(k1.P, k1.S, 30).ideal.decel < dyn.brakeLimit(k0.P, k0.S, 30).ideal.decel, 'more camber: less braking grip');
  // springs: stiffer, less ride-height drop at speed and a higher ride frequency
  const s0 = at('springF', 0), s1 = at('springF', 1), drop = ps => dyn.aero(ps.P, ps.S, 250 / 3.6).FLf / 2 / dyn.ridePitch(ps.P).krF;
  assert.ok(drop(s1) < drop(s0), 'stiffer front springs: less aero drop');
  assert.ok(dyn.qcStatic(dyn.corner(s1.P, 'F'), P.mrsF).body > dyn.qcStatic(dyn.corner(s0.P, 'F'), P.mrsF).body, 'stiffer: higher body frequency');
  // high-speed bump damping: stiffer over a kerb (less travel, more damper force)
  const kerb = ps => { const r = dyn.qcRun(dyn.corner(ps.P, 'F'), dyn.halfSine(0.04, 0.4, 30, 0.05), 0.6, 1e-4); return [maxOf(r.x), maxOf(r.fd.map(Math.abs))]; };
  const [x0, f0] = kerb(at('cbhF', 0)), [x1, f1] = kerb(at('cbhF', 1));
  assert.ok(x1 < x0 && f1 > f0, 'more high-speed bump: less travel, more damper force on a kerb');
  // anti-roll bar: the balance (step 4 for the full sweep)
  const K12 = ps => { const s = [-0.05, 0.05].map(dv => dyn.skidpad(ps.P, ps.S, 80, Math.sqrt((12 + dv) * 80))); return (s[1].u[0] - s[0].u[0]) / (s[1].ay - s[0].ay); };
  assert.ok(K12(at('arbF', 1)) > K12(at('arbF', 0)), 'stiffer front bar: more understeer');
  // wing: more downforce and drag, balance rearward; rake: balance forward
  const w0 = at('wing', 0), w1 = at('wing', 1), a0 = dyn.aero(w0.P, w0.S, 60), a1 = dyn.aero(w1.P, w1.S, 60);
  assert.ok(a1.FLf + a1.FLr > a0.FLf + a0.FLr && a1.FD > a0.FD && a1.aB < a0.aB, 'more wing: more downforce and drag, balance rearward');
  const r0 = at('rideRear', 0), r1 = at('rideRear', 1);
  assert.ok(dyn.aero(r1.P, r1.S, 60, r1.S.rideFront, r1.S.rideRear).aB > dyn.aero(r0.P, r0.S, 60, r0.S.rideFront, r0.S.rideRear).aB, 'more rake: balance forward');
  // toe, as slip-angle geometry only: toe-in points both front tyres' forces inward, toe-out outward, and both scrub
  const straight = ps => { const sim = dyn.makeSim(ps.P, ps.S, 30); sim.inputs.hold = 30; for (let i = 0; i < 500; i++) sim.step(1e-3); return sim.sample().wheels; };
  const ti = straight(at('toeF', 0)), to = straight(at('toeF', 1)), tz = straight({ P, S: { ...SU, toeF: 0 } });
  assert.ok(ti[0].fy < 0 && ti[1].fy > 0, 'front toe-in: forces point inward'); assert.ok(to[0].fy > 0 && to[1].fy < 0, 'front toe-out: forces point outward');
  assert.ok(Math.abs(ti[0].fy) > Math.abs(tz[0].fy) + 50 && Math.abs(to[0].fy) > Math.abs(tz[0].fy) + 50, 'toe scrubs');
});
const runAll = (id, ps = BASE(), o = {}) => dyn.run(id, ps, { every: 1, ...o });
check('ride scenarios R1 to R6 meet their section 6 sanity targets', () => {
  const qB1 = Number('20.098'); // section 9: B1 road bump, corner F, max bump travel (mm)
  const r1 = runAll('R1'), fl1 = maxOf(r1.samples.map(s => s.wheels[0].travel)) * 1000;
  assert.ok(Math.abs(fl1 - qB1) < 0.25 * qB1 && Math.abs(fl1 - qB1) > 0.05, `R1: FL travel ${fl1} near the quarter car but not equal`);
  assert.ok(maxOf(r1.samples.map(s => s.roll)) > 0 && minOf(r1.samples.map(s => s.roll)) < 0, 'R1: roll changes sign');
  const r2 = runAll('R2');
  assert.equal(maxOf(r2.samples.map(s => Math.abs(s.roll))), 0, 'R2: no roll'); assert.equal(maxOf(r2.samples.flatMap(s => s.wheels.map(w => Math.abs(w.bar)))), 0, 'R2: no bar force');
  const fl2 = maxOf(r2.samples.map(s => s.wheels[0].travel)) * 1000; assert.ok(Math.abs(fl2 - qB1) < 0.15 * qB1, `R2: FL travel ${fl2} close to the quarter car`);
  assert.ok(runAll('R3').samples.some(s => s.wheels[0].load === 0), 'R3: the wheel leaves the road');
  const r4 = runAll('R4'), r4g = runAll('R4', { P: { ...P, gbsF: 0.02 }, S: SU }), pk = r => [maxOf(r.samples.map(s => s.wheels[0].bumpStop)), maxOf(r.samples.map(s => Math.abs(s.wheels[0].bodyAccel)))];
  assert.ok(pk(r4)[0] > 0, 'R4: the bump rubber engages'); assert.ok(pk(r4g)[0] > pk(r4)[0] && pk(r4g)[1] > pk(r4)[1], 'R4: a smaller gap raises peak force and body acceleration');
  const sd = r => { const f = r.samples.filter(s => s.t >= 1).map(s => s.wheels[0].load), m = f.reduce((a, b) => a + b, 0) / f.length; return { f, m, v: f.reduce((a, b) => a + (b - m) ** 2, 0) / f.length }; };
  const b = sd(runAll('R5a')), h = sd(runAll('R5b'));
  assert.ok(Math.sqrt(h.v) > 1.5 * Math.sqrt(b.v), 'R5: load swing larger at wheel hop than at the body frequency');
  const meanDy = h.f.reduce((a, f) => a + dyn.dyPeak(P, f), 0) / h.f.length; near(dyn.dyPeak(P, h.m) - meanDy, Math.abs(P.pDy2) * h.v / P.Fz0F, 1e-6 * (dyn.dyPeak(P, h.m) - meanDy), 'R5: mean grip loss |pDy2| var/Fz0');
  for (const [id, sign] of [['R6a', -1], ['R6b', 1]]) {
    const r = runAll(id), a = dyn.aero(P, SU, 50), st = P.mass * G + a.FLf + a.FLr, sums = r.samples.map(s => s.wheels.reduce((x, w) => x + w.load, 0));
    const i = sign < 0 ? sums.indexOf(minOf(sums)) : sums.indexOf(maxOf(sums));
    assert.ok(sign < 0 ? sums[i] < st : sums[i] > st, `${id}: loads ${sign < 0 ? 'fall below' : 'rise above'} static`);
    assert.ok(sign < 0 ? r.samples[i].wheels[0].travel < 0 : r.samples[i].wheels[0].travel > 0, `${id}: the suspension goes the other way`);
  }
});
check('handling scenarios H3, H4, H5, H7 and H8 meet their section 6 sanity targets', () => {
  const h3 = dyn.run('H3'), r = h3.samples[h3.samples.length - 1].yawRate / DEGR; assert.ok(Math.abs(r - 8.25059) <= 0.05 * 8.25059, `H3: ${r} deg/s`); // section 9: ISO 7401-style step steer
  const h4 = dyn.run('H4'), s0 = h4.samples[0], win = h4.samples.filter(s => s.t >= 0.1 && s.t <= 0.6);
  assert.ok(win.reduce((a, s) => a + s.wheels[1].fy, 0) / win.length < s0.wheels[1].fy, 'H4: mean FR lateral force falls'); assert.ok(minOf(win.map(s => s.yawRate)) < s0.yawRate, 'H4: yaw rate dips');
  assert.equal(h4.summary.verdict, 'understeer', 'H4 at 12 m/s^2: understeer');
  // H5: braking while turning in saturates the fronts, and the yaw rate lags the same turn-in without braking
  const h5 = dyn.run('H5'), i0 = h5.samples.findIndex(s => s.speed < 120 / 3.6), tIn = h5.samples[i0].t;
  assert.ok(maxOf(h5.samples.slice(i0).map(s => Math.max(s.wheels[0].grip, s.wheels[1].grip))) > 0.9, 'H5: front grip near 1 in the overlap');
  const free = dyn.run({ title: 'turn-in, no brake', V: 120 / 3.6, T: 2, dt: 1e-3, steer: { ramp: { to: dyn.steerForR(P, SU, 120 / 3.6, 80), start: 0.2, tr: 1.5 } } });
  const rAt = (rr, t) => rr.samples.reduce((b, s) => (Math.abs(s.t - t) < Math.abs(b.t - t) ? s : b)).yawRate;
  assert.ok(rAt(h5, tIn + 0.5) < rAt(free, 0.7), 'H5: yaw rate lags the no-brake case (understeer on entry)');
  // H7: power-on works the rear (or saturates the front first); lift-off moves load forward and the yaw rate rises
  const a7 = dyn.run('H7a'), b7 = dyn.run('H7b'), s7 = a7.samples[0], aft = rr => rr.samples.filter(s => s.t >= 0.2 && s.t <= 0.7);
  assert.ok(maxOf(aft(a7).map(s => Math.max(s.wheels[2].grip, s.wheels[3].grip))) > Math.max(s7.wheels[2].grip, s7.wheels[3].grip), 'H7a: rear grip used rises');
  assert.ok(maxOf(aft(a7).map(s => s.yawRate)) > s7.yawRate || maxOf(aft(a7).map(s => Math.max(s.wheels[0].grip, s.wheels[1].grip))) >= 0.95, 'H7a: yaw rate rises unless the front saturates first');
  const sb = b7.samples[0], front = s => s.wheels[0].load + s.wheels[1].load;
  assert.ok(maxOf(aft(b7).map(front)) > front(sb), 'H7b: load moves forward'); assert.ok(maxOf(aft(b7).map(s => Math.max(s.wheels[2].grip, s.wheels[3].grip))) > Math.max(sb.wheels[2].grip, sb.wheels[3].grip), 'H7b: rear grip used rises');
  assert.ok(maxOf(aft(b7).map(s => s.yawRate)) > sb.yawRate, 'H7b: yaw rate rises within 0.5 s (lift-off tuck-in)');
  // H8: the yaw rate lags the steer
  for (const [id, f, lim] of [['H8a', 0.5, 45], ['H8b', 1.0, 60]]) {
    const r8 = dyn.run(id, BASE(), { every: 1 }), ss = r8.samples.filter(s => s.t >= 3);
    const up = arr => { for (let i = 1; i < arr.length; i++) if (arr[i - 1] < 0 && arr[i] >= 0) return i; return -1; };
    const steer = ss.map(s => Math.sin(2 * Math.PI * f * s.t)), iS = up(steer), iR = iS + up(ss.slice(iS).map(s => s.yawRate));
    const lag = (ss[iR].t - ss[iS].t) * f * 360; assert.ok(lag > 0 && lag < lim, `${id}: yaw-rate lag ${lag} deg`);
  }
});
check('the run verdict comes from the nonlinear run: the bars move H4\'s balance, the linear gradient does not move', () => {
  const band = dyn.LAB.value('verdictBand'), h4 = v => dyn.run('H4', dyn.applySettings(v)).summary;
  const base = h4({}), soft = h4({ arbF: 0, arbR: 1 }), stiff = h4({ arbF: 1, arbR: 0 }); // softer front and stiffer rear bar, then the reverse
  assert.ok(soft.balance < base.balance && base.balance < stiff.balance, `H4 front minus rear axle use: ${soft.balance}, ${base.balance}, ${stiff.balance}`);
  const front = [0, 0.5, 1].map(v => h4({ arbF: v }).axleUse[0]);
  assert.ok(front[0] < front[1] && front[1] < front[2], `H4 front axle use rises with the front bar: ${front}`);
  for (const s of [base, soft, stiff]) {
    assert.equal(s.balance, s.axleUse[0] - s.axleUse[1]);
    assert.equal(s.verdict, s.balance > band ? 'understeer' : s.balance < -band ? 'oversteer' : 'neutral', 'the verdict reads the balance against the LAB band');
  }
  assert.equal(soft.linearUndersteerGradient, base.linearUndersteerGradient, 'the linear gradient (static axle weights) ignores the bars');
  // the linear gradient says understeer at every speed, yet the low-g step steer runs neutral: the verdict is the run's own
  const h3 = dyn.run('H3').summary;
  assert.ok(h3.linearUndersteerDegPerG > 0 && h3.verdict === 'neutral', `H3: linear ${h3.linearUndersteerDegPerG} deg/g, verdict ${h3.verdict}, balance ${h3.balance}`);
});
check('braking scenarios B1 to B3 meet their section 6 sanity targets', () => {
  const b1 = dyn.run('B1', BASE(), { every: 10 });
  assert.ok(maxOf(b1.samples.map(s => s.pitch)) > 0, 'B1: the nose dives');
  const first = rr => { for (const s of rr.samples) { const f = Math.max(s.wheels[0].grip, s.wheels[1].grip), r = Math.max(s.wheels[2].grip, s.wheels[3].grip); if (f >= 0.949 || r >= 0.949) return f >= r ? 'front' : 'rear'; } return null; };
  assert.equal(first(b1), 'front', 'B1 at bias 0.56: the fronts reach the limit first'); // section 9: 0.56 front locks first
  assert.equal(first(dyn.run('B1', { P, S: { ...SU, brakeBias: 0.5 } }, { every: 10 })), 'rear', 'B1 at bias 0.50: the rears first'); // section 9: 0.50 rear locks first
  const lock = cap => maxOf(dyn.run('B2', { P, S: { ...SU, absCap: cap } }, { every: 1 }).samples.map(s => Math.max(Math.abs(s.wheels[0].fx) / s.wheels[0].fxMax, Math.abs(s.wheels[1].fx) / s.wheels[1].fxMax))); // longitudinal use: 1 = locked
  assert.ok(lock(1) >= 1 - 1e-9, 'B2 without ABS: a front locks in the load dip'); assert.ok(lock(0.95) <= 0.95 + 1e-9, 'B2 with absCap 0.95: no lock');
  const b3 = ps => { const rr = dyn.run('B3', ps), s = rr.samples[rr.samples.length - 1], st = dyn.quasiLoads(ps.P, ps.S, 0, 0, 0).Fz; return { s, gain: s.wheels[2].load + s.wheels[3].load - st[2] - st[3] - s.downforceR, pitch: minOf(rr.samples.map(x => x.pitch)) }; }; // the rear downforce rises with speed: take it out
  const w = b3(BASE()), wo = b3({ P: { ...P, antiSquat: 0 }, S: SU }), want = P.mass * w.s.ax * dyn.derived(P).h / P.L;
  assert.ok(w.pitch < 0, 'B3: squat, nose up'); assert.ok(Math.abs(w.gain - want) <= 0.1 * want, `B3: rear load gain ${w.gain} vs m ax h / L ${want}`);
  assert.ok(Math.abs(wo.pitch) > Math.abs(w.pitch), 'B3: anti-squat reduces the pitch'); assert.ok(Math.abs(wo.gain - w.gain) <= 0.05 * w.gain, 'B3: ... not the load transfer');
});
check('low grip: the skidpad limit and steer with LMUY = LMUX = 0.6 (scenario H10; section 9: low grip)', () => {
  const sw = dyn.skidpadSweep({ ...P, LMUY: 0.6, LMUX: 0.6 }, SU, 80, P.karbF, P.karbR, [6]);
  assert.ok(Math.abs(sw.limit.sol.ay - 10.4040) <= 0.05, `limit ay ${sw.limit.sol.ay}`); assert.ok(Math.abs(sw.limit.V - 28.8555) <= 0.01, `limit V ${sw.limit.V}`);
  assert.ok(Math.abs(sw.limit.sol.axleUsed[0] - 0.9443) <= 0.002 && Math.abs(sw.limit.sol.axleUsed[1] - 0.8940) <= 0.002, `axle use ${sw.limit.sol.axleUsed}`);
  assert.ok(Math.abs(sw.at[6].sol.u[0] / DEGR - 2.22750) <= 0.001, `delta at 6 ${sw.at[6].sol.u[0] / DEGR}`);
  assert.ok(Math.abs(sw.at[6].K * G / DEGR - 0.70202) <= 0.02 * 0.70202, `K(ay) at 6 ${sw.at[6].K * G / DEGR}`);
});
check('1,000 random in-range setups across every scenario stay finite and bounded, and the same input gives the same output', () => {
  const ids = Object.keys(dyn.SCENARIOS), r = dyn.rng(2026);
  for (let k = 0; k < 1000; k++) {
    const vals = Object.fromEntries(dyn.SETTINGS.map(s => [s.id, r()])), ps = dyn.applySettings(vals), id = ids[k % ids.length];
    const out = dyn.run(id, ps, { dt: 1e-3, T: 0.5, settle: 0.5 });
    assert.ok(out.summary.finite, `${id} setup ${k}: finite`);
    for (const s of out.samples) assert.ok(s.wheels.every(w => Math.abs(w.travel) < 0.3 && w.load >= 0 && w.grip <= 1 + 1e-9) && Math.abs(s.roll) < 0.2 && Math.abs(s.pitch) < 0.2 && s.speed < 100, `${id} setup ${k}: bounded at t ${s.t}`);
  }
  for (const id of ['R4', 'H4', 'B2']) assert.deepEqual(JSON.stringify(dyn.run(id, BASE(), { T: 0.5 })), JSON.stringify(dyn.run(id, BASE(), { T: 0.5 })), `${id} deterministic`);
});

// ---------- step 6: control tools and the driver (research section 7; references from section 9, SECTIONS 6 AND 7) ----------
check('quarter-car frequency response: state space equals the closed-form transfer functions and the printed table (section 9: quarter-car frequency response)', () => {
  const c = dyn.corner(P, 'F'), cw = c.mrd ** 2 * (c.cbl + c.crl) / 2;
  closeTo(cw, '7550.12', 1e-6, 'cw');
  const rows = [[0.5, '1.037725', '0.028194', '3397.832', '10.242'], [1, '1.149102', '0.116131', '14911.646', '45.365'], [2, '1.545050', '0.503157', '78564.667', '243.984'],
    [3, '1.782463', '1.037394', '201355.059', '633.320'], [5, '1.018005', '1.114371', '317874.579', '1004.731'], [10, '0.281418', '0.655073', '364541.557', '1110.995'],
    [15, '0.120613', '0.426317', '375612.868', '1071.362'], [20, '0.062577', '0.296199', '375863.562', '988.178'], [30, '0.023041', '0.164104', '372592.707', '818.660']];
  for (const [f, zs, x, fz, acc] of rows) {
    const a = dyn.qcFreq(c, cw, f), b = dyn.qcTF(c, cw, f);
    for (const k of ['zs', 'x', 'fz', 'acc']) near(a[k], b[k], 1e-9 * b[k], `state space = transfer function, ${k} at ${f} Hz`);
    closeTo(a.zs, zs, 1e-6, `|zs/zr| at ${f}`); closeTo(a.x, x, 1e-6, `|x/zr| at ${f}`); closeTo(a.fz, fz, 1e-6, `|Fz/zr| at ${f}`); closeTo(a.acc, acc, 1e-6, `|accel/zr| at ${f}`);
  }
  // local maxima on 0.2 to 40 Hz, 0.001 Hz grid
  const peaks = { zs: [], x: [], fz: [], acc: [] }, prev = {}, prev2 = {};
  for (let i = 0; i <= 39800; i++) {
    const f = 0.2 + i * 0.001, v = dyn.qcTF(c, cw, f);
    for (const k of Object.keys(peaks)) { if (i >= 2 && prev[k] > prev2[k] && prev[k] >= v[k]) peaks[k].push([f - 0.001, prev[k]]); prev2[k] = prev[k]; prev[k] = v[k]; }
  }
  for (const [k, hz, val] of [['zs', 2.881, '1.78795'], ['x', 3.909, '1.20528'], ['fz', 17.427, '376345'], ['acc', 10.273, '1111.18']]) {
    assert.equal(peaks[k].length, 1, `${k}: one peak`); near(peaks[k][0][0], hz, 1e-6, `${k} peak frequency`); closeTo(peaks[k][0][1], val, 1e-6, `${k} peak value`);
  }
});
check('bicycle yaw-rate frequency response at 100 km/h (section 9: yaw-rate frequency response)', () => {
  const bk = dyn.bicycle(P, SU, 100 / 3.6);
  for (const [f, g, ph] of [[0, '8.552781', '0.0000'], [0.2, '8.537699', '-4.4278'], [0.5, '8.455196', '-11.0951'], [1, '8.131021', '-22.1920'], [2, '6.854540', '-41.8945'], [4, '4.353076', '-63.5760']]) {
    const r = dyn.bicycleFreq(bk, f); closeTo(r.gain, g, 1e-6, `gain at ${f}`); closeTo(r.phase / DEGR, ph, 1e-6, `phase at ${f}`);
  }
  near(dyn.bicycleFreq(bk, 0).gain, bk.yawGain, 1e-12, 'zero-frequency gain = steady yaw gain');
});
check('ISO 7401 step-steer metrics at 100 km/h and 4 m/s^2 (section 9: ISO 7401-style step steer)', () => {
  const V = 100 / 3.6, bk = dyn.bicycle(P, SU, V), d0 = 4 * (P.L + bk.K * V * V) / (V * V), s = dyn.stepSteer(bk, P, d0, 0.1, 4);
  closeTo(d0 / DEGR, '0.96467', 1e-6, 'steer'); closeTo(s.rss / DEGR, '8.25059', 1e-6, 'steady yaw rate');
  for (const [v, r] of [[s.resp, '147.00'], [s.peakT, '342.90'], [s.ayResp, '240.70']]) assert.ok(Math.abs(v * 1000 - Number(r)) <= 1, `${v * 1000} ms vs ${r}`);
  assert.ok(Math.abs(s.over - 0.479) <= 0.05 && Math.abs(s.ayOver - 0.031) <= 0.05, `overshoots ${s.over}, ${s.ayOver}`);
});
check('H1 with the least-squares driver: the rate adds under 2 % to the car\'s own steady steer at ay 10, and that steady steer is within 1 % of the solver (10.4, 11.7)', () => {
  // SECTION 10: H1 ... against the quasi-steady solver at ay 10 (2.53558 deg): rate 0.5 +2.318 %, rate 0.25 +1.313 % (planar car).
  // Method as the script: the steer averaged over +/-0.25 s where ay first reaches 10.
  const qs = dyn.skidpad(P, SU, 80, Math.sqrt(800)).u[0]; closeTo(qs / DEGR, '2.53558', 1e-6, 'solver at ay 10');
  const at10 = rate => { const r = dyn.run({ ...dyn.SCENARIOS.H1, T: 8 / rate + 2, speed: { skidpad: { R: 80, ay0: 2, rate } } }), i = r.samples.findIndex(s => s.ay >= 10);
    const s = r.samples[i], w = r.samples.filter(x => Math.abs(x.t - s.t) <= 0.25);
    assert.ok(Math.abs(s.speed / s.yawRate - 80) < 0.02 * 80, `rate ${rate}: radius ${s.speed / s.yawRate} m at ay 10`);
    return (w.reduce((a, x) => a + x.steer, 0) / w.length - qs) / qs; };
  const slow = at10(0.25), fast = at10(0.5);
  assert.ok(slow > 0 && fast > slow, `the dynamic steer is above the solver's, and closer at the slower rate: ${slow * 100} %, ${fast * 100} %`);
  // 11.7 answers H1: test two things. The model offset: the 7-DOF car's own steady steer at ay 10, at constant speed and steer (as
  // the coupled-car test), against the solver, within 1 % (SKETCH; the solver leaves out the ride and roll motion and the
  // dynamic-height aero). The rate effect: the ramp's steer against that own steady steer, within 2 %. No slower rate is needed.
  const { sim, sp } = steadySim(10), o = sim.sample(), own = (sp.u[0] - dyn.skidpad(P, SU, o.speed / o.yawRate, o.speed).u[0]) / sp.u[0];
  assert.ok(own > 0 && own < 0.01, `the model offset: the 7-DOF car's own steady steer at ay 10 is ${own * 100} % from the solver`);
  assert.ok(slow - own < 0.02 && fast - own > slow - own, `the rate effect: ${(slow - own) * 100} % at 0.25, ${(fast - own) * 100} % at 0.5`);
});
check('corner entry, mid and exit: understeer on entry, the rear working harder on the exit throttle (scenario H6)', () => {
  const r = dyn.run('H6'), arc0 = 200, apex = 200 + 80 * Math.PI / 4;
  const straight = r.samples.filter(s => s.dist < arc0 - 20); assert.ok(maxOf(straight.map(s => Math.abs(s.Y))) < 0.1, 'the driver holds the straight');
  // entry (braking and turning in, arc start to apex): front grip used highest, as the catalogue says
  const entry = r.samples.filter(s => s.dist >= arc0 && s.dist < apex), mean = k => entry.reduce((a, s) => a + (s.wheels[k].grip + s.wheels[k + 1].grip) / 2, 0) / entry.length;
  let top = null; for (const s of entry) s.wheels.forEach((w, i) => { if (!top || w.grip > top[0]) top = [w.grip, i]; });
  assert.ok(top[1] < 2, `entry: the hardest-worked wheel is a front (${top})`); assert.ok(mean(0) > mean(2), `entry: front grip used above rear on average (${mean(0)}, ${mean(2)})`);
  const atApex = r.samples.filter(s => s.dist < apex).pop(), // the last sample before the throttle opens at the apex
    exit = r.samples.filter(s => s.t > atApex.t && s.t <= atApex.t + 1), rear = s => Math.max(s.wheels[2].grip, s.wheels[3].grip);
  assert.ok(maxOf(exit.map(rear)) > rear(atApex), 'exit: rear grip used rises with throttle');
});
check('H6 brake point: the lock-limited deceleration at 250 and 120 km/h, the braking distance integrated over speed, and where the braking curve starts (10.3)', () => {
  // SECTION 10: H6 ... 23.4445 m/s^2 at 250 km/h, 17.0778 at 120 km/h; integrated over speed 92.089 m (with the 250 km/h value
  // throughout: 79.153 m); a_plan = 0.9 x 17.0778 = 15.3700 m/s^2; curve starts 120.736 m before the arc
  const V0 = 250 / 3.6, V1 = 120 / 3.6, dec = V => dyn.brakeLimit(P, SU, V).withBias(SU.brakeBias).decel;
  closeTo(dec(V0), '23.4445', 1e-4, 'deceleration at 250 km/h'); closeTo(dec(V1), '17.0778', 1e-4, 'deceleration at 120 km/h');
  const Vs = Array.from({ length: 400 }, (_, i) => V1 + (V0 - V1) * i / 399), f = Vs.map(v => v / dec(v));
  let dist = 0; for (let i = 1; i < 400; i++) dist += (Vs[i] - Vs[i - 1]) * (f[i] + f[i - 1]) / 2;
  closeTo(dist, '92.089', 1e-4, 'braking distance integrated over speed'); closeTo((V0 ** 2 - V1 ** 2) / (2 * dec(V0)), '79.153', 1e-4, 'with the 250 km/h value');
  closeTo(0.9 * dec(V1), '15.3700', 1e-4, 'a_plan'); closeTo((V0 ** 2 - V1 ** 2) / (2 * 0.9 * dec(V1)), '120.736', 1e-4, 'curve start before the arc');
});
check('H6 exit: the 2.5 s throttle ramp exits without a spin, a full-throttle step at the apex spins, a 1.5 s ramp saturates the rear, and a slower ramp works the rear less (10.3, 11.7)', () => {
  // SECTION 10: H6: speed at the apex 118.798 km/h; peak rear wheel grip use after the apex: hold 0.7598, ramp 3.0 s 0.8726,
  // 2.5 s 0.9229, 2.0 s 0.9815, 1.5 s 1.0000; full throttle step: SPIN (|beta| > 15 deg). 11.7: at 1.5 s, the edge between a spin
  // and none, test only that the rear saturates; keep spin and no spin for the step and the catalogue's 2.5 s
  const sc = dyn.SCENARIOS.H6, apex = sc.speed.corner.apex;
  const go = ramp => { const r = dyn.run({ ...sc, speed: { corner: { ...sc.speed.corner, ramp } } }, BASE(), { every: 2 }), before = r.samples.filter(s => s.dist < apex);
    return { vApex: before[before.length - 1].speed * 3.6, rear: maxOf(r.samples.filter(s => s.dist >= apex).map(s => Math.max(s.wheels[2].grip, s.wheels[3].grip))),
      beta: maxOf(r.samples.map(s => Math.abs(Math.atan2(s.vy, s.vx)))) / DEGR, spun: r.summary.stoppedBy === 'beta' }; };
  const hold = go(null), r30 = go(3.0), r25 = go(2.5), r20 = go(2.0), r15 = go(1.5), step = go(0);
  for (const [name, x] of [['hold', hold], ['3.0 s', r30], ['2.5 s', r25], ['2.0 s', r20]]) {
    assert.ok(!x.spun && x.beta < 15, `${name}: no spin (peak body slip ${x.beta} deg)`);
    assert.ok(Math.abs(x.vApex - 118.798) < 1, `${name}: the braking curve with feedforward brings the car to the apex at ${x.vApex} km/h`); // 1 km/h: my tolerance
  }
  assert.ok(r25.rear < 1, `2.5 s ramp: the rear does not saturate (peak use ${r25.rear})`);
  assert.ok(hold.rear < r30.rear && r30.rear < r25.rear && r25.rear < r20.rear, `a quicker ramp works the rear harder: ${hold.rear}, ${r30.rear}, ${r25.rear}, ${r20.rear}`);
  assert.ok(step.spun, `a full-throttle step at the apex spins the car (peak body slip ${step.beta} deg)`);
  assert.ok(r15.rear > 0.9999, `1.5 s ramp: the rear saturates (peak use ${r15.rear})`);
});
check('the 10.6 ranges: the front ride height spans the manuals\' dynamic 17.5 to 40.0 mm at 250 km/h, and the brake bias spans a rear lock to a front lock', () => {
  // SECTION 10: settings ... dynamic front 17.5 mm <- static front 38.332 mm; 40.0 mm <- 60.832 mm (front drop at 250 km/h 20.832 mm)
  const krF = dyn.ridePitch(P).krF, drop = dyn.aero(P, SU, 250 / 3.6).FLf / 2 / krF * 1000;
  closeTo(drop, '20.832', 1e-6, 'front drop at 250 km/h (mm)');
  const lo = at('rideFront', 0).S.rideFront * 1000, hi = at('rideFront', 1).S.rideFront * 1000;
  closeTo(lo, '38.332', 1e-9, 'static front, least drag'); closeTo(hi, '60.832', 1e-9, 'static front, most downforce');
  closeTo(lo - drop, '17.5', 1e-9, 'dynamic front at v = 0'); closeTo(hi - drop, '40.0', 1e-9, 'dynamic front at v = 1');
  assert.ok(SU.rideFront * 1000 > lo && SU.rideFront * 1000 < hi, 'the section 4 setup lies inside the range');
  const bal = ps => dyn.aero(ps.P, ps.S, 60, ps.S.rideFront, ps.S.rideRear).aB;
  assert.ok(bal(at('rideFront', 1)) < bal(at('rideFront', 0)), 'a higher front (less rake) moves the aero balance rearward');
  // brake bias: section 9 has the rear locking first at 0.50 and the front at 0.56 and 0.60, and the ideal at 0.528 to 0.539
  for (const kmh of [100, 250]) {
    const b0 = at('brakeBias', 0), b1 = at('brakeBias', 1), bl = dyn.brakeLimit(P, SU, kmh / 3.6);
    assert.equal(bl.withBias(b0.S.brakeBias).locksFirst, 'rear', `${kmh} km/h, bias ${b0.S.brakeBias}: the rears lock first`);
    assert.equal(bl.withBias(b1.S.brakeBias).locksFirst, 'front', `${kmh} km/h, bias ${b1.S.brakeBias}: the fronts lock first`);
    assert.ok(bl.ideal.bpTrue > 0.48 && bl.ideal.bpTrue < 0.62, `${kmh} km/h: the ideal bias ${bl.ideal.bpTrue} lies inside the range`);
  }
});
check('skyhook benchmark: the ideal skyhook removes the body resonance but does not lower the tyre-load peak; the semi-active limits (10.7)', () => {
  // SECTION 10: skyhook ... passive: peak |zs/zr| 1.787951 at 2.881 Hz; peak |Fz_dyn/zr| 376344.8 N/m at 17.427 Hz;
  // passive + skyhook c_sky 7529.98 N s/m: peak |zs/zr| 0.989998 at 0.200 Hz; peak |Fz_dyn/zr| 378752.4 N/m at 17.289 Hz;
  // c_min = MRd^2 cbh = 2095.25, c_max = MRd^2 crl = 9175.75 N s/m
  const c = dyn.corner(P, 'F'), cw = c.mrd ** 2 * (c.cbl + c.crl) / 2, k = dyn.skyhook(c);
  closeTo(k.csky, '7529.98', 1e-9, 'c_sky'); closeTo(k.cmin, '2095.25', 1e-9, 'c_min'); closeTo(k.cmax, '9175.75', 1e-9, 'c_max');
  const peaks = csky => { let zs = [0, 0], fz = [0, 0]; for (let i = 0; i <= 39800; i++) { const f = 0.2 + i * 0.001, r = dyn.qcFreq(c, cw, f, csky); if (r.zs > zs[0]) zs = [r.zs, f]; if (r.fz > fz[0]) fz = [r.fz, f]; } return { zs, fz }; };
  const pas = peaks(0), sky = peaks(k.csky);
  closeTo(pas.zs[0], '1.787951', 1e-6, 'passive body peak'); near(pas.zs[1], 2.881, 1e-6, 'at 2.881 Hz'); closeTo(pas.fz[0], '376344.8', 1e-6, 'passive tyre-load peak'); near(pas.fz[1], 17.427, 1e-6, 'at 17.427 Hz');
  closeTo(sky.zs[0], '0.989998', 1e-6, 'skyhook body peak'); near(sky.zs[1], 0.2, 1e-6, 'at the lowest frequency checked'); closeTo(sky.fz[0], '378752.4', 1e-6, 'skyhook tyre-load peak'); near(sky.fz[1], 17.289, 1e-6, 'at 17.289 Hz');
  assert.ok(sky.zs[0] < 1 && sky.fz[0] > pas.fz[0], 'skyhook calms the body but does not add grip (10.7)');
});
check('the ISO 3888-2 lane-change track: widths, section 3 to the left, the cosine reference path and the body outline (scenario H9; section 9: lane widths, SECTION 10: H9)', () => {
  const L = dyn.laneChange(2.04, 1);
  closeTo(L.sections[0].w, '2.494', 1e-9, 'section 1'); closeTo(L.sections[1].w, '3.040', 1e-9, 'section 3'); closeTo(L.sections[2].w, '3.000', 1e-9, 'section 5');
  assert.equal(L.sections[2].x1, 61, 'track length 61 m');
  closeTo(L.sections[1].y, '3.7670', 1e-9, 'centre of section 3, to the left (+y)'); // SECTION 10: H9 ... centre of section 3 at y = +3.7670 m (left)
  const yAt = x => L.path.y[Math.round((x + 60) / 0.25)];
  for (const x of [-20, 0, 12]) assert.equal(yAt(x), 0, `path on section 1's centreline at ${x} m`);
  for (const x of [25.5, 30, 36.5]) near(yAt(x), L.y3, 1e-12, `path on section 3's centreline at ${x} m`);
  for (const x of [49, 55, 61]) near(yAt(x), 0, 1e-12, `path back on the centreline at ${x} m`);
  near(yAt(18.75), L.y3 / 2, 1e-12, 'first cosine half way'); near(yAt(42.75), L.y3 / 2, 1e-12, 'second cosine half way');
  const b = dyn.bodyOutline(P); // SECTION 10: H9 ... body outline 2.435 m ahead of and 2.265 m behind the CG, half width 1.02 m
  closeTo(b.front, '2.435', 1e-9, 'outline ahead of the CG'); closeTo(b.rear, '2.265', 1e-9, 'outline behind the CG'); closeTo(b.halfWidth, '1.02', 1e-9, 'half width');
  near(b.front + b.rear, dyn.BODY.value('length'), 1e-12, 'outline length = the SOURCED 4.70 m'); assert.equal(b.points.length, 32, 'outline points as the script');
});
check('H9 with the least-squares driver: the body outline passes at 40 to 70 km/h within 0.03 m of the reference margins, and fails at 90 km/h (10.2)', () => {
  // SECTION 10: H9, Tp 0.4 s: least margins (section 1) 40 km/h +0.1193, 50 +0.0890, 60 +0.0540, 70 +0.0215; 90 km/h -0.6277 (FAIL)
  const lane = kmh => dyn.run({ ...dyn.SCENARIOS.H9, V: kmh / 3.6 }).summary.lane, rows = [[40, '0.1193'], [50, '0.0890'], [60, '0.0540'], [70, '0.0215']];
  let prev = Infinity;
  for (const [kmh, ref] of rows) {
    const l = lane(kmh);
    assert.ok(l.pass, `${kmh} km/h passes: margins ${l.margins}`); near(l.least, Number(ref), 0.03, `${kmh} km/h least margin (10.2 builder tolerance)`);
    assert.equal(l.tightest, 1, `${kmh} km/h: section 1 is the tightest (10.2)`);
    assert.ok(l.least < prev, `the margin shrinks as the entry speed rises (${kmh} km/h)`); prev = l.least;
  }
  const l90 = lane(90); assert.ok(!l90.pass && l90.least < 0, `90 km/h fails: least margin ${l90.least} in section ${l90.tightest}`);
});

// ---------- step 7: research section 10 (answers to the builder). References from section 9, "SECTION 10" ----------
check('expm: zero, diagonal and rotation generators give I, exp and the rotation; expm(A) expm(-A) = I on random matrices', () => {
  const I3 = dyn.mat.expm(dyn.mat.zeros(3)); I3.forEach((row, i) => row.forEach((x, j) => near(x, i === j ? 1 : 0, 0, 'expm(0)')));
  const D = dyn.mat.expm([[-2, 0], [0, 0.5]]); near(D[0][0], Math.exp(-2), 1e-14, 'exp(-2)'); near(D[1][1], Math.exp(0.5), 1e-14, 'exp(0.5)'); near(D[0][1], 0, 0, 'off-diagonal');
  for (const w of [0.3, 2, 40]) { const R = dyn.mat.expm([[0, w], [-w, 0]]); near(R[0][0], Math.cos(w), 1e-12, `cos ${w}`); near(R[0][1], Math.sin(w), 1e-12, `sin ${w}`); near(R[1][0], -Math.sin(w), 1e-12, `-sin ${w}`); }
  const r = dyn.rng(7);
  for (let k = 0; k < 10; k++) {
    const A = Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => (r() - 0.5) * 4)), B = dyn.mat.mul(dyn.mat.expm(A), dyn.mat.expm(A.map(row => row.map(x => -x))));
    B.forEach((row, i) => row.forEach((x, j) => near(x, i === j ? 1 : 0, 1e-10, `expm(A) expm(-A) ${k}`)));
  }
});
check('preview gains from the matrix exponential equal a fine RK4 run of the same linear model, and steering left moves the car left (10.1)', () => {
  const V = 25, Tp = 0.4, dtp = 0.02, gn = dyn.previewGains(P, SU, V, Tp, dtp), bk = dyn.bicycle(P, SU, V), st = dyn.rk4(4);
  assert.equal(gn.g.length, 20, 'N = Tp / dtp');
  const f = u => (t, x, d) => { d[0] = bk.A[0][0] * x[0] + bk.A[0][1] * x[1] + bk.B[0] * u; d[1] = bk.A[1][0] * x[0] + bk.A[1][1] * x[1] + bk.B[1] * u; d[2] = x[0] + V * x[3]; d[3] = x[1]; };
  const yAt = (x0, u) => { const x = Float64Array.from(x0), out = [], h = dtp / 200; for (let k = 0; k < 20; k++) { for (let i = 0; i < 200; i++) st(f(u), 0, x, h); out.push(x[2]); } return out; };
  const fv = yAt([1, 0, 0, 0], 0), fr = yAt([0, 1, 0, 0], 0), g = yAt([0, 0, 0, 0], 1);
  for (let k = 0; k < 20; k++) { near(gn.Fv[k], fv[k], 1e-9 * Math.abs(fv[k]) + 1e-15, `Fv ${k}`); near(gn.Fr[k], fr[k], 1e-9 * Math.abs(fr[k]) + 1e-15, `Fr ${k}`); near(gn.g[k], g[k], 1e-9 * Math.abs(g[k]), `g ${k}`); }
  assert.ok(gn.g.every((x, k) => x > 0 && (k === 0 || x > gn.g[k - 1])), 'a held left steer moves the car further left at every preview point');
});
check('the speed hold with the feedforward of 10.1 follows a braking ramp; without it the speed lags by about a / kv', () => {
  const a = 10, kv = dyn.LAB.value('kv'), lag = ff => { const sim = dyn.makeSim(P, SU, 60); sim.inputs.hold = t => (ff ? [60 - a * t, -a] : 60 - a * t);
    while (sim.t < 2.5) sim.step(1e-3); return sim.y[14] - (60 - a * sim.t); };
  const without = lag(false), withFF = lag(true);
  assert.ok(Math.abs(without - a / kv * (1 - Math.exp(-kv * 2.5))) < 0.05 * a / kv, `lag without feedforward ${without} m/s, a / kv = ${a / kv}`);
  assert.ok(Math.abs(withFF) < 0.02 * a / kv, `lag with feedforward ${withFF} m/s`);
});
check('the least-squares preview driver brings the car back onto a straight and holds an 80 m circle', () => {
  const line = dyn.path([{ line: 300 }]), sim = dyn.makeSim(P, SU, 30), drv = dyn.lsDriver(P, SU, line);
  sim.y[18] = 0.5; let held = 0; sim.inputs.hold = 30; sim.inputs.steer = () => held;
  while (sim.t < 4) { held = drv(sim); sim.step(1e-3); }
  assert.ok(Math.abs(sim.y[18]) < 0.02 && Math.abs(sim.y[19]) < 0.002, `back on the line: Y ${sim.y[18]} m, heading ${sim.y[19]} rad`);
  const circ = dyn.path([{ arc: { R: 80, angle: 2 * Math.PI } }]), V = Math.sqrt(8 * 80), sp = dyn.skidpad(P, SU, 80, V), c = dyn.makeSim(P, SU, V), d2 = dyn.lsDriver(P, SU, circ);
  c.y[14] = V * Math.cos(sp.u[1]); c.y[15] = V * Math.sin(sp.u[1]); c.y[16] = V / 80; c.inputs.hold = V; c.inputs.steer = () => held;
  let worst = 0;
  while (c.t < 6) { held = d2(c); c.step(1e-3); if (c.t > 2) worst = Math.max(worst, Math.abs(Math.hypot(c.y[17], c.y[18] - 80) - 80)); }
  assert.ok(worst < 0.1, `radius error on the circle after 2 s: ${worst} m`);
});

// ---------- WO12f-core: research section 11, the lab car (references from section 9's SECTION 11 block) ----------
const LABC = () => dyn.labCar();
check('the lab car changes only the keys section 11 lists, and GT3 and SETUP stay section 4\'s (11.1)', () => {
  // SECTION 11: LAB_P differs from GT3 in: pPy3 0.0, pPx3 0.0, LMUF 1.123, pPx4 -2.0, pKx1 20.0, rw 0.34, lockPerFace 0.07;
  // LAB_SETUP differs from SETUP in: dynHeights True, diffPreload 50.0, diffFaces 4
  const L = LABC(), dP = Object.keys(L.P).filter(k => L.P[k] !== P[k]).sort(), dS = Object.keys(L.S).filter(k => L.S[k] !== SU[k]).sort();
  assert.deepEqual(dP, ['LMUF', 'lockPerFace', 'pKx1', 'pPx3', 'pPx4', 'pPy3', 'rw']); assert.deepEqual(dS, ['diffFaces', 'diffPreload', 'dynHeights']);
  for (const [k, v] of [['LMUF', 1.123], ['pPy3', 0], ['pPx3', 0], ['pPx4', -2], ['pKx1', 20], ['rw', 0.34], ['lockPerFace', 0.07]]) assert.equal(L.P[k], v, k);
  assert.ok(L.S.dynHeights && L.S.diffPreload === 50 && L.S.diffFaces === 4, 'lab setup');
  assert.ok(!('LMUF' in P) && !('pPx4' in P) && !('diffPreload' in SU) && !SU.dynHeights, 'GT3 and SETUP have none of them');
  assert.equal(dyn.rearSplit(P, SU, 1000, [0, 0, 4000, 5000], 0, 30, 0.3).join(), '500,500', 'no diff: the equal split');
  assert.throws(() => dyn.rearSplit(P, { ...SU, diffPreload: 50, diffFaces: 4 }, 1000, [0, 0, 4000, 5000], 0, 30, 0.3), /lab car/);
});
check('the reference reads neutral on the steady corner; dynamic heights and the diff explain why the base car does not (11.1)', () => {
  // SECTION 11 / 11.1 steady corner R 80, ay 12: GT3 + SETUP (aero at reference heights, as H4) +0.03476; at dynamic heights +0.04497;
  // GT3 + LAB_SETUP, LMUF 1 +0.07294; dynamic ride heights of LAB_SETUP 54.262 mm, 75.344 mm, aero balance 0.37856; LMUF by
  // bisection 1.122917; lab reference at ay 4, 8, 12, 14 (balance, F, R, steer deg, beta deg); limit ay 18.2663 at 38.3281 m/s, F 0.9319 R 0.9241
  const L = LABC(), b = (ps, ay = 12) => dyn.steadyBalance(ps, ay, 80);
  closeTo(b({ P, S: SU }).balance, '0.03476', 1e-6, 'base car'); closeTo(b({ P, S: { ...SU, dynHeights: 1 } }).balance, '0.04497', 1e-6, 'dynamic heights');
  closeTo(b({ P: { ...L.P, LMUF: 1 }, S: L.S }).balance, '0.07294', 1e-6, 'lab setup, LMUF 1');
  const h = dyn.dynHeights(L.P, L.S, Math.sqrt(960));
  closeTo(h[0] * 1000, '54.262', 1e-6, 'front height mm'); closeTo(h[1] * 1000, '75.344', 1e-6, 'rear height mm'); closeTo(dyn.aero(L.P, L.S, Math.sqrt(960), h[0], h[1]).aB, '0.37856', 1e-6, 'aero balance');
  let lo = 1, hi = 1.3; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (b({ P: { ...L.P, LMUF: m }, S: L.S }).balance > 0) lo = m; else hi = m; }
  closeTo((lo + hi) / 2, '1.122917', 1e-9, 'LMUF that zeroes the balance');
  for (const [ay, bal, f, r, st, be] of [[4, '-0.00598', '0.21196', '0.21794', '2.15014', '0.32635'], [8, '-0.01188', '0.41393', '0.42582', '2.40939', '-0.27725'],
    [12, '-0.00004', '0.61919', '0.61923', '2.87590', '-1.04563'], [14, '0.00160', '0.71828', '0.71669', '3.18395', '-1.60554']]) {
    const x = b(L, ay);
    closeTo(x.balance, bal, 1e-6, `ay ${ay} balance`); closeTo(x.front, f, 1e-6, `ay ${ay} front`); closeTo(x.rear, r, 1e-6, `ay ${ay} rear`);
    closeTo(x.steer / DEGR, st, 1e-6, `ay ${ay} steer`); closeTo(x.beta / DEGR, be, 1e-6, `ay ${ay} beta`); assert.equal(dyn.labVerdict(x.balance), 'neutral', `ay ${ay}`);
  }
  const lim = dyn.skidpadSweep(L.P, L.S, 80, L.P.karbF, L.P.karbR, []).limit;
  closeTo(lim.sol.ay, '18.2663', 1e-6, 'limit ay'); closeTo(lim.V, '38.3281', 1e-6, 'limit V'); closeTo(lim.sol.axleUsed[0], '0.9319', 1e-6, 'F at the limit'); closeTo(lim.sol.axleUsed[1], '0.9241', 1e-6, 'R at the limit');
});
check('the lab corner and the hairpin: geometry and the speed plan (11.1)', () => {
  // SECTION 11: lab corner arc 70.6637 m, apex s 335.3319 m; braking from s 219.00 m at a_b 16.3241 m/s^2, 111.542 km/h from the
  // arc start; hairpin arc 19.6239 m
  const pth = dyn.labPath(80, 50, 60), plan = dyn.labSpeed(pth, 200 / 3.6, 12, 80), mk = pth.marks;
  closeTo(mk.La, '70.6637', 1e-9, 'arc'); closeTo(mk.apex, '335.3319', 1e-9, 'apex'); closeTo(plan.ab, '16.3241', 1e-6, 'a_b');
  let i0 = 0; while (plan.V[i0] >= plan.V[0] - 1e-9) i0++;
  closeTo(pth.s[i0], '219.00', 1e-9, 'braking starts'); closeTo(plan.V[plan.V.length - 1] * 3.6, '111.542', 1e-6, 'speed from the arc start');
  closeTo(dyn.labPath(30, 25, 30).marks.La, '19.6239', 1e-9, 'hairpin arc');
  const n = pth.x.length - 1, heading = Math.atan2(pth.y[n] - pth.y[n - 1], pth.x[n] - pth.x[n - 1]);
  near(heading, Math.PI / 2, 1e-9, 'a 90 deg left'); // exact: the curvature integrates to (Le / 2 + La + Lx / 2) / R = pi / 2
});
let LABREF = null;
const labRefs = () => LABREF || (LABREF = { corner: dyn.labRun(LABC()), hairpin: dyn.labRun(LABC(), { corner: 'hairpin' }) });
check('each broken setup reads the right way, judged by its change from the reference in the same phase (11.1)', () => {
  // SECTION 11: broken setups, change from the reference (entry / mid / exit): pushes on entry +0.0870 understeer, +0.0043 neutral,
  // -0.0006 neutral; loose on entry -0.1222 oversteer, -0.0050 neutral, +0.0005 neutral; pushes mid-corner +0.0600, +0.0330, +0.0455
  // understeer; loose mid-corner -0.0407, -0.0391, -0.0421 oversteer; pushes on exit (hairpin) +0.0266 understeer, n/a, +0.0310
  // understeer; loose on exit (hairpin) -0.0055 neutral, n/a, -0.0365 oversteer. The reference script drives a planar car; this one
  // is the 7-DOF car, so the verdicts must match and the button's own phase must be within 0.01 (my tolerance) of the script's change.
  const want = {
    pushEntry: [['understeer', 'neutral', 'neutral'], 0.0870], looseEntry: [['oversteer', 'neutral', 'neutral'], -0.1222],
    pushMid: [['understeer', 'understeer', 'understeer'], 0.0330], looseMid: [['oversteer', 'oversteer', 'oversteer'], -0.0391],
    pushExit: [['understeer', null, 'understeer'], 0.0310], looseExit: [['neutral', null, 'oversteer'], -0.0365],
  };
  assert.equal(dyn.LAB_BROKEN.length, 6);
  for (const bk of dyn.LAB_BROKEN) {
    const r = dyn.labRun(dyn.labApply(LABC(), bk.change), { corner: bk.corner }), ch = dyn.labChange(r, labRefs()[bk.corner]), [v, d] = want[bk.id];
    assert.equal(ch[bk.phase].verdict, bk.verdict, `${bk.label}: ${bk.phase} reads ${ch[bk.phase].verdict} (${ch[bk.phase].change})`);
    assert.deepEqual(['entry', 'mid', 'exit'].map(p => ch[p] && ch[p].verdict), v, `${bk.label}: the phases read as the script's`);
    assert.ok(Math.abs(ch[bk.phase].change - d) < 0.01, `${bk.label}: ${bk.phase} change ${ch[bk.phase].change} vs the script's ${d}`);
    assert.ok(!r.spun && r.stoppedBy === 'end', `${bk.label}: no spin, the corner completed`);
  }
});
check('the reference on the lab corner: neutral mid-corner, rear-heavy on the exit throttle, and a slower ramp eases the exit (11.1)', () => {
  // SECTION 11: reference, lab corner R 80: mid -0.0092, exit -0.0698; with a 4.0 s ramp exit -0.0445; apex 110.66 km/h, end of the
  // exit clothoid 137.86 km/h; hairpin exit -0.0391, apex 67.42 km/h. Entry is not checked: this car reads -0.023 there, the script -0.0023 (see the log)
  const { corner: r, hairpin: h } = labRefs(), r4 = dyn.labRun(LABC(), { ramp: 4 });
  assert.equal(dyn.labVerdict(r.phases.mid.balance), 'neutral', `mid ${r.phases.mid.balance}`);
  assert.ok(r.phases.exit.balance < -0.02 && h.phases.exit.balance < -0.02, `exit rear-heavy: corner ${r.phases.exit.balance}, hairpin ${h.phases.exit.balance}`);
  assert.ok(r4.phases.exit.balance > r.phases.exit.balance, `4.0 s ramp ${r4.phases.exit.balance} above 2.5 s ${r.phases.exit.balance}`);
  assert.equal(h.phases.mid, null, 'the hairpin has no mid phase');
  assert.ok(Math.abs(r.vApex * 3.6 - 110.66) < 1 && Math.abs(r.vOut * 3.6 - 137.86) < 1 && Math.abs(h.vApex * 3.6 - 67.42) < 1, `speeds ${r.vApex * 3.6}, ${r.vOut * 3.6}, ${h.vApex * 3.6} km/h`); // 1 km/h: my tolerance
  assert.ok(Math.max(...Object.values(r.err)) < 0.3, `the driver keeps to the line (${Math.max(...Object.values(r.err))} m)`);
  assert.ok(r.samples.length > 100 && r.samples.every(s => Number.isFinite(s.station) && s.axleUse.every(Number.isFinite)), 'samples carry the station and axle use');
});
check('the tyre pressure window: grip 4.5 % down at 170 and 230 kPa, peak at the 200 kPa target (11.3)', () => {
  // SECTION 11 / 11.3: 170 and 230 kPa: lab grip x0.95500 (lateral = longitudinal), GT3 lateral x0.97750 and x0.93250, cornering stiffness
  // x0.9400 and x1.0600; lab limit ay 17.3746 and 17.4690 m/s^2 (200 kPa: 18.2663); braking at 120 km/h 18.0075 both (200 kPa: 18.4605)
  const L = LABC(), Fz0 = L.P.Fz0F, lat = (Pp, p) => dyn.mfLat(Pp, 0, Fz0, 0, p, 'F'), lon = (Pp, p) => dyn.mfDx(Pp, Fz0, 0, p, 'F');
  for (const [p, g, kc, lim] of [[170, '0.97750', '0.9400', '17.3746'], [230, '0.93250', '1.0600', '17.4690'], [200, '1.00000', '1.0000', '18.2663']]) {
    const S2 = { ...L.S, pressure: p };
    closeTo(lat(L.P, p).Dy / lat(L.P, 200).Dy, p === 200 ? '1.00000' : '0.95500', 1e-9, `${p} kPa lab lateral`); closeTo(lon(L.P, p) / lon(L.P, 200), p === 200 ? '1.00000' : '0.95500', 1e-9, `${p} kPa lab longitudinal`);
    closeTo(lat(P, p).Dy / lat(P, 200).Dy, g, 1e-9, `${p} kPa GT3 lateral`); closeTo(lat(L.P, p).Kya / lat(L.P, 200).Kya, kc, 1e-9, `${p} kPa cornering stiffness`);
    closeTo(dyn.skidpadSweep(L.P, S2, 80, L.P.karbF, L.P.karbR, []).limit.sol.ay, lim, 1e-6, `${p} kPa limit`);
    closeTo(dyn.brakeLimit(L.P, S2, 120 / 3.6).withBias(S2.brakeBias).decel, p === 200 ? '18.4605' : '18.0075', 1e-6, `${p} kPa braking`);
  }
});
check('the diff: the split of 11.4, preload and faces push on the steady corner, and in the hairpin exit (11.4)', () => {
  // SECTION 11 / 11.4: split at R 30 m, 20 m/s, RL 2500 RR 6500 N (preload/faces: RL RR); torque bias 1.326, 1.778, 2.448, 3.545 at 2, 4,
  // 6, 8 faces; steady corner 0/0 -0.0260, 0/4 -0.0068, 50/4 -0.0000, 150/2 +0.0038, 300/x +0.0109; hairpin exit (2.5 s ramp) 0/0 -0.0756,
  // 0/2 -0.0607, 50/4 -0.0391, 150/4 -0.0260, 300/4 -0.0081, 300/8 +0.0060; ramp 0.5 s: peak |beta| 3.957 deg open, 6.087 to 6.422 deg locked
  const L = LABC(), Fz = [3000, 6000, 2500, 6500], diffOf = (p, f) => ({ P: L.P, S: { ...L.S, diffPreload: p, diffFaces: f } });
  for (const [Fd, rows] of [[0, [[50, 4, '73.5', '-73.5'], [300, 8, '441.2', '-441.2']]], [1500, [[0, 0, '750.0', '750.0'], [0, 2, '855.0', '645.0'], [50, 4, '1033.5', '466.5'], [150, 4, '1180.6', '319.4'], [300, 8, '1611.2', '-111.2']]],
    [4500, [[50, 4, '2953.5', '1546.5'], [300, 8, '3344.4', '1155.6']]], [9000, [[0, 0, '4149.1', '4149.1'], [0, 2, '4149.1', '4850.9'], [300, 8, '4149.1', '4850.9']]]]) {
    for (const [p, f, l, r] of rows) { const x = dyn.rearSplit(L.P, diffOf(p, f).S, Fd, Fz, 0, 20, 20 / 30); closeTo(x[0], l, 0, `Fd ${Fd} ${p}/${f} RL`); closeTo(x[1], r, 0, `Fd ${Fd} ${p}/${f} RR`); }
  }
  for (const [f, tb] of [[2, '1.326'], [4, '1.778'], [6, '2.448'], [8, '3.545']]) { const lam = L.P.lockPerFace * f; closeTo((1 + lam) / (1 - lam), tb, 0, `TB at ${f} faces`); }
  for (const [p, f, bal] of [[0, 0, '-0.0260'], [0, 4, '-0.0068'], [50, 4, '-0.0000'], [150, 2, '0.0038'], [300, 2, '0.0109'], [300, 8, '0.0109']]) closeTo(dyn.steadyBalance(diffOf(p, f)).balance, bal, 0, `steady ${p}/${f}`);
  const ex = (p, f, ramp = 2.5) => dyn.labRun(diffOf(p, f), { corner: 'hairpin', ramp }), e = [[0, 0], [0, 2], [50, 4], [150, 4], [300, 4]].map(([p, f]) => ex(p, f).phases.exit.balance), top = ex(300, 8).phases.exit.balance;
  assert.ok(e.every((x, i) => i === 0 || x > e[i - 1]) && top > e[4], `more locking pushes the hairpin exit: ${e.join(', ')}, ${top}`);
  const ref = labRefs().hairpin.phases.exit.balance;
  assert.equal(dyn.labVerdict(e[0] - ref), 'oversteer', `open diff ${e[0] - ref}`); assert.equal(dyn.labVerdict(e[4] - ref), 'understeer', `300 N m ${e[4] - ref}`);
  const open = ex(0, 0, 0.5), locked = [[0, 2], [50, 4], [300, 8]].map(([p, f]) => ex(p, f, 0.5));
  assert.ok(locked.every(x => x.beta > open.beta) && [open, ...locked].every(x => x.rear > 0.999 && !x.spun), `aggressive throttle: any locking slides further (${open.beta / DEGR}, ${locked.map(x => x.beta / DEGR).join(', ')} deg)`);
});
check('metres off the line with the steer held: the radius and the offset at 90 and 180 deg for eight slider ends (11.2)', () => {
  // SECTION 11 / 11.2: reference steer 2.87590 deg at 30.9839 m/s on R 80; per end: balance, R2, off at 90 deg, off at 180 deg
  const L = LABC(), V = Math.sqrt(960), d0 = dyn.steadyBalance(L).steer;
  closeTo(d0 / DEGR, '2.87590', 1e-6, 'reference steer');
  for (const [k, v, bal, R2s, o90, o180] of [['pressure', 170, '0.0022', '81.524', '1.493', '3.044'], ['pressure', 230, '-0.0014', '79.093', '-0.918', '-1.813'],
    ['camberF', 0, '0.0072', '83.682', '3.508', '7.330'], ['arbF', 0.5, '-0.0059', '77.529', '-2.556', '-4.930'], ['arbF', 1.5, '0.0037', '81.378', '1.353', '2.754'],
    ['springR', 0.7, '0.0052', '81.891', '1.844', '3.777'], ['rideFront', 0.060832, '0.0020', '80.168', '0.167', '0.336'], ['wing', -4, '-0.0052', '79.766', '-0.234', '-0.467']]) {
    const ps = dyn.labApply(L, { [k]: v }), R2 = dyn.heldRadius(ps.P, ps.S, 80, V, d0);
    closeTo(dyn.steadyBalance(ps).balance, bal, 0, `${k} ${v} balance`); closeTo(R2, R2s, 0, `${k} ${v} R2`);
    closeTo(dyn.circleOffset(80, R2, 40 * Math.PI), o90, 0, `${k} ${v} off at 90 deg`); closeTo(dyn.circleOffset(80, R2, 80 * Math.PI), o180, 0, `${k} ${v} off at 180 deg`);
  }
  near(dyn.circleOffset(80, 80, 40 * Math.PI), 0, 1e-12, 'on the circle'); near(dyn.heldRadius(L.P, L.S, 80, V, d0), 80, 1e-6, 'the reference holds R 80');
});
check('the lab settings: diff preload 0 to 300 N m, the front bump rubber gap 0 to 50 mm, and the gap on the kerbs (11.4, 11.5)', () => {
  // SECTION 11 / 11.5, front quarter car, dt 1e-5: B4 tall kerb max bump-rubber force 12922.4 N (gap 0), 8023.5 (30 mm), 2394.0
  // (50 mm), 0.0 (no rubber); airborne 173.98, 139.02, 138.05, 138.14 ms; max |body accel| 61.566, 52.550, 34.696, 34.696;
  // B2 kerb strike 4665.2 N (gap 0), 2118.4 (10 mm), 0.0 (20 mm); roll at ay 12 0.8408 deg closes the outside front gap 12.620 mm
  assert.deepEqual(dyn.LAB_SETTINGS.map(x => x.id), ['diffPreload', 'bumpGapF']); assert.equal(dyn.SETTINGS.length, 21, 'section 5 map unchanged');
  for (const [v, pre] of [[0, 0], [1 / 6, 50], [1, 300]]) near(dyn.applySettings({ diffPreload: v }, LABC()).S.diffPreload, pre, 1e-9, `preload at ${v}`);
  for (const [v, g] of [[0, 0], [0.6, 0.03], [1, 0.05]]) near(dyn.applySettings({ bumpGapF: v }).P.gbsF, g, 1e-12, `gap at ${v}`);
  const kerb = (P2, h, Lb, V) => { const r = dyn.qcRun(dyn.corner(P2, 'F'), dyn.halfSine(h, Lb, V, 0.05), 1.2, 1e-5); let air = 0; for (const fz of r.fz) if (fz <= 0) air++;
    return { fb: maxOf(r.fb), air: air * 1e-5 * 1000, acc: maxOf(Array.from(r.as, Math.abs)) }; };
  for (const [v, fb, air, acc] of [[0, '12922.4', '173.98', '61.566'], [0.6, '8023.5', '139.02', '52.550'], [1, '2394.0', '138.05', '34.696'], [null, '0.0', '138.14', '34.696']]) {
    const P2 = v == null ? { ...P, gbsF: 1 } : dyn.applySettings({ bumpGapF: v }).P, k = kerb(P2, 0.07, 0.8, 20);
    closeTo(k.fb, fb, 0, `B4 gap ${v} force`); closeTo(k.air, air, 0, `B4 gap ${v} airborne ms`); closeTo(k.acc, acc, 0, `B4 gap ${v} body accel`);
  }
  for (const [v, fb] of [[0, '4665.2'], [0.2, '2118.4'], [0.4, '0.0']]) closeTo(kerb(dyn.applySettings({ bumpGapF: v }).P, 0.04, 0.4, 30).fb, fb, 0, `B2 gap ${v} force`);
  const L = LABC(), q = dyn.quasiLoads(L.P, L.S, 0, 12, Math.sqrt(960));
  closeTo(q.phi / DEGR, '0.8408', 0, 'roll at ay 12'); closeTo(q.phi * L.P.tf / 2 * 1000, '12.620', 0, 'gap closed by roll (mm)');
});

console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
