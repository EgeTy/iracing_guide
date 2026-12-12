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

console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
