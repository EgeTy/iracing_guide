// The physics core of the dynamics lab (WO12b). A textbook teaching model, not iRacing's physics.
// No dependency and no build: a plain <script> gives the global `dyn`; Node gets module.exports.
// Units are SI throughout (m, kg, s, N, rad). Tests: node tests/dynamics.test.js
//
// Step 1 (this file so far) is the scaffold that needs no research: the fixed-step RK4 integrator, small dense
// matrix helpers, real eigenvalues of a general matrix (Hessenberg + shifted QR), pole read-outs, a seeded random
// source, and the parameter-table and setting structures. Every number in a parameter table carries a status
// (STANDARD, SOURCED, REPRESENTATIVE or SKETCH) and is filled in from _team/dynamics-research.md, never invented here.
(function (root, factory) {
  const dyn = factory();
  if (typeof module === 'object' && module.exports) module.exports = dyn;
  else root.dyn = dyn;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------- integrator ----------
  // rk4(n) returns step(f, t, x, dt): one classic fourth-order Runge-Kutta step on the n-vector x, in place.
  // f(t, x, dx) writes dx/dt into dx and must not keep references to x or dx. Buffers are reused, so a step allocates nothing.
  function rk4(n) {
    const k1 = new Float64Array(n), k2 = new Float64Array(n), k3 = new Float64Array(n), k4 = new Float64Array(n), y = new Float64Array(n);
    return function step(f, t, x, dt) {
      const h2 = dt / 2;
      f(t, x, k1);
      for (let i = 0; i < n; i++) y[i] = x[i] + h2 * k1[i];
      f(t + h2, y, k2);
      for (let i = 0; i < n; i++) y[i] = x[i] + h2 * k2[i];
      f(t + h2, y, k3);
      for (let i = 0; i < n; i++) y[i] = x[i] + dt * k3[i];
      f(t + dt, y, k4);
      for (let i = 0; i < n; i++) x[i] += dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
      return x;
    };
  }

  // ---------- small dense matrices: arrays of rows ----------
  const zeros = (r, c = r) => Array.from({ length: r }, () => new Array(c).fill(0));
  const identity = n => { const I = zeros(n); for (let i = 0; i < n; i++) I[i][i] = 1; return I; };
  const copy = A => A.map(row => row.slice());
  const transpose = A => A[0].map((_, j) => A.map(row => row[j]));
  function mul(A, B) {
    const n = A.length, m = B[0].length, k = B.length, C = zeros(n, m);
    for (let i = 0; i < n; i++) for (let p = 0; p < k; p++) { const a = A[i][p]; if (a) for (let j = 0; j < m; j++) C[i][j] += a * B[p][j]; }
    return C;
  }
  const matvec = (A, x) => A.map(row => row.reduce((s, a, j) => s + a * x[j], 0));

  // LU with partial pivoting; throws on a singular matrix
  function lu(A) {
    const n = A.length, a = copy(A), piv = Array.from({ length: n }, (_, i) => i);
    let sign = 1;
    for (let k = 0; k < n; k++) {
      let p = k;
      for (let i = k + 1; i < n; i++) if (Math.abs(a[i][k]) > Math.abs(a[p][k])) p = i;
      if (a[p][k] === 0) throw new Error('dyn.lu: singular matrix');
      if (p !== k) { [a[p], a[k]] = [a[k], a[p]]; [piv[p], piv[k]] = [piv[k], piv[p]]; sign = -sign; }
      for (let i = k + 1; i < n; i++) {
        const f = a[i][k] /= a[k][k];
        if (f) for (let j = k + 1; j < n; j++) a[i][j] -= f * a[k][j];
      }
    }
    return { a, piv, sign };
  }
  function luSolve({ a, piv }, b) {
    const n = a.length, x = piv.map(i => b[i]);
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) x[i] -= a[i][j] * x[j];
    for (let i = n - 1; i >= 0; i--) { for (let j = i + 1; j < n; j++) x[i] -= a[i][j] * x[j]; x[i] /= a[i][i]; }
    return x;
  }
  const solve = (A, b) => luSolve(lu(A), b);
  function inv(A) {
    const f = lu(A), n = A.length, cols = [];
    for (let j = 0; j < n; j++) cols.push(luSolve(f, Array.from({ length: n }, (_, i) => (i === j ? 1 : 0))));
    return transpose(cols);
  }
  function det(A) {
    try { const { a, sign } = lu(A); return a.reduce((p, row, i) => p * row[i], sign); }
    catch (e) { return 0; }
  }

  // ---------- eigenvalues of a general real matrix ----------
  // Balance, reduce to upper Hessenberg form by stabilised elimination, then the Francis double-shift QR iteration.
  // The classic EISPACK route (balanc, elmhes, hqr, as in Numerical Recipes). Returns [{ re, im }], complex pairs adjacent.
  function eig(A) {
    const n = A.length;
    if (n === 0) return [];
    const a = zeros(n + 1); // 1-based, to follow the published algorithm line by line
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) a[i + 1][j + 1] = A[i][j];
    for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) if (!Number.isFinite(a[i][j])) throw new Error('dyn.eig: non-finite entry');

    // balance: scale rows and columns by powers of 2 so their norms are close (no rounding error is added)
    for (let done = false; !done;) {
      done = true;
      for (let i = 1; i <= n; i++) {
        let r = 0, c = 0;
        for (let j = 1; j <= n; j++) if (j !== i) { c += Math.abs(a[j][i]); r += Math.abs(a[i][j]); }
        if (c && r) {
          let g = r / 2, f = 1;
          const s = c + r;
          while (c < g) { f *= 2; c *= 4; }
          g = r * 2;
          while (c > g) { f /= 2; c /= 4; }
          if ((c + r) / f < 0.95 * s) {
            done = false;
            for (let j = 1; j <= n; j++) a[i][j] /= f;
            for (let j = 1; j <= n; j++) a[j][i] *= f;
          }
        }
      }
    }

    // Hessenberg by Gaussian elimination with pivoting
    for (let m = 2; m < n; m++) {
      let x = 0, i = m;
      for (let j = m; j <= n; j++) if (Math.abs(a[j][m - 1]) > Math.abs(x)) { x = a[j][m - 1]; i = j; }
      if (i !== m) {
        for (let j = m - 1; j <= n; j++) [a[i][j], a[m][j]] = [a[m][j], a[i][j]];
        for (let j = 1; j <= n; j++) [a[j][i], a[j][m]] = [a[j][m], a[j][i]];
      }
      if (x) {
        for (let r = m + 1; r <= n; r++) {
          let y = a[r][m - 1];
          if (y) {
            y /= x; a[r][m - 1] = y;
            for (let j = m; j <= n; j++) a[r][j] -= y * a[m][j];
            for (let j = 1; j <= n; j++) a[j][m] += y * a[j][r];
          }
        }
      }
    }
    for (let i = 3; i <= n; i++) for (let j = 1; j < i - 1; j++) a[i][j] = 0; // drop the stored multipliers: a true Hessenberg matrix

    // shifted QR on the Hessenberg matrix
    const wr = new Array(n + 1).fill(0), wi = new Array(n + 1).fill(0), EPS = Number.EPSILON;
    let anorm = 0;
    for (let i = 1; i <= n; i++) for (let j = Math.max(i - 1, 1); j <= n; j++) anorm += Math.abs(a[i][j]);
    let nn = n, t = 0;
    while (nn >= 1) {
      let its = 0, l;
      do {
        for (l = nn; l >= 2; l--) {
          let s = Math.abs(a[l - 1][l - 1]) + Math.abs(a[l][l]);
          if (s === 0) s = anorm;
          if (Math.abs(a[l][l - 1]) <= EPS * s) { a[l][l - 1] = 0; break; }
        }
        let x = a[nn][nn];
        if (l === nn) { // one root found
          wr[nn] = x + t; wi[nn--] = 0;
        } else {
          let y = a[nn - 1][nn - 1], w = a[nn][nn - 1] * a[nn - 1][nn];
          if (l === nn - 1) { // two roots found
            const p = 0.5 * (y - x), q = p * p + w;
            let z = Math.sqrt(Math.abs(q));
            x += t;
            if (q >= 0) {
              z = p + (p >= 0 ? Math.abs(z) : -Math.abs(z));
              wr[nn - 1] = wr[nn] = x + z;
              if (z) wr[nn] = x - w / z;
              wi[nn - 1] = wi[nn] = 0;
            } else {
              wr[nn - 1] = wr[nn] = x + p;
              wi[nn - 1] = -(wi[nn] = z);
            }
            nn -= 2;
          } else { // no root yet: one double-shift QR sweep
            if (its === 60) throw new Error('dyn.eig: no convergence');
            if (its && its % 10 === 0) { // exceptional shift
              t += x;
              for (let i = 1; i <= nn; i++) a[i][i] -= x;
              const s = Math.abs(a[nn][nn - 1]) + Math.abs(a[nn - 1][nn - 2]);
              y = x = 0.75 * s;
              w = -0.4375 * s * s;
            }
            ++its;
            let m, p = 0, q = 0, r = 0, z;
            for (m = nn - 2; m >= l; m--) {
              z = a[m][m];
              r = x - z;
              let s = y - z;
              p = (r * s - w) / a[m + 1][m] + a[m][m + 1];
              q = a[m + 1][m + 1] - z - r - s;
              r = a[m + 2][m + 1];
              s = Math.abs(p) + Math.abs(q) + Math.abs(r);
              p /= s; q /= s; r /= s;
              if (m === l) break;
              const u = Math.abs(a[m][m - 1]) * (Math.abs(q) + Math.abs(r));
              const v = Math.abs(p) * (Math.abs(a[m - 1][m - 1]) + Math.abs(z) + Math.abs(a[m + 1][m + 1]));
              if (u <= EPS * v) break;
            }
            for (let i = m + 2; i <= nn; i++) { a[i][i - 2] = 0; if (i !== m + 2) a[i][i - 3] = 0; }
            for (let k = m; k <= nn - 1; k++) {
              if (k !== m) {
                p = a[k][k - 1]; q = a[k + 1][k - 1]; r = 0;
                if (k !== nn - 1) r = a[k + 2][k - 1];
                x = Math.abs(p) + Math.abs(q) + Math.abs(r);
                if (x !== 0) { p /= x; q /= x; r /= x; }
              }
              const s = (p >= 0 ? 1 : -1) * Math.sqrt(p * p + q * q + r * r);
              if (s !== 0) {
                if (k === m) { if (l !== m) a[k][k - 1] = -a[k][k - 1]; } else a[k][k - 1] = -s * x;
                p += s; x = p / s; y = q / s; z = r / s; q /= p; r /= p;
                for (let j = k; j <= nn; j++) {
                  p = a[k][j] + q * a[k + 1][j];
                  if (k !== nn - 1) { p += r * a[k + 2][j]; a[k + 2][j] -= p * z; }
                  a[k + 1][j] -= p * y; a[k][j] -= p * x;
                }
                const mmin = nn < k + 3 ? nn : k + 3;
                for (let i = l; i <= mmin; i++) {
                  p = x * a[i][k] + y * a[i][k + 1];
                  if (k !== nn - 1) { p += z * a[i][k + 2]; a[i][k + 2] -= p * r; }
                  a[i][k + 1] -= p * q; a[i][k] -= p;
                }
              }
            }
          }
        }
      } while (l < nn - 1);
    }
    const out = [];
    for (let i = 1; i <= n; i++) out.push({ re: wr[i], im: wi[i] });
    return out;
  }

  // a pole s = re + i im read out as natural frequency (rad/s and Hz), damping ratio and damped frequency
  function pole({ re, im }) {
    const wn = Math.hypot(re, im);
    return { wn, hz: wn / (2 * Math.PI), zeta: wn ? -re / wn : 1, wd: Math.abs(im) };
  }

  // ---------- linear systems ----------
  // M q'' + C q' + K q = f  as  x' = A x + B f  with x = [q; q'], so A = [[0, I], [-M^-1 K, -M^-1 C]] and B = [0; M^-1].
  function mck(M, C, K) {
    const n = M.length, Mi = inv(M), MiK = mul(Mi, K), MiC = mul(Mi, C), A = zeros(2 * n), B = zeros(2 * n, n);
    for (let i = 0; i < n; i++) {
      A[i][n + i] = 1;
      for (let j = 0; j < n; j++) { A[n + i][j] = -MiK[i][j]; A[n + i][n + j] = -MiC[i][j]; B[n + i][j] = Mi[i][j]; }
    }
    return { A, B };
  }
  // State response X(jw) of x' = A x + (b0 + b1 d/dt) u to u = e^(jwt): (jw I - A) X = b0 + jw b1.
  // The complex solve runs as a real system of twice the size: [[-A, -wI], [wI, -A]] [Xr; Xi] = [b0; w b1].
  function fresp(A, b0, b1, w) {
    const n = A.length, R = zeros(2 * n);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) { R[i][j] = -A[i][j]; R[n + i][n + j] = -A[i][j]; }
      R[i][n + i] = -w; R[n + i][i] = w;
    }
    const x = solve(R, b0.concat(b1 ? b1.map(v => w * v) : new Array(n).fill(0)));
    return { re: x.slice(0, n), im: x.slice(n) };
  }
  // Frequency response of y = c.x + d u for x' = A x + b u at w rad/s: H(jw) = c (jw I - A)^-1 b + d.
  function freq(A, b, c, d, w) {
    const X = fresp(A, b, null, w);
    let re = d || 0, im = 0;
    for (let i = 0; i < A.length; i++) { re += c[i] * X.re[i]; im += c[i] * X.im[i]; }
    return { re, im, mag: Math.hypot(re, im), phase: Math.atan2(im, re) };
  }

  // ---------- seeded random source (mulberry32): the robustness tests must be repeatable ----------
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------- parameter tables and settings ----------
  // Every number the model uses comes from a table entry: { v, unit, status, source?, how?, ref? }.
  // STANDARD: a textbook constant or definition. SOURCED: from a linked document (source required).
  // REPRESENTATIVE: a plausible GT3-class value for teaching (how it was chosen required). SKETCH: visual only, never physics fact.
  // ref names the section of _team/dynamics-research.md the number comes from.
  const STATUS = Object.freeze(['STANDARD', 'SOURCED', 'REPRESENTATIVE', 'SKETCH']);
  function table(name, entries) {
    const bad = [];
    for (const [k, e] of Object.entries(entries)) {
      const nums = Array.isArray(e && e.v) ? e.v : [e && e.v];
      if (!e || !nums.length || !nums.every(Number.isFinite)) bad.push(`${k}: value is not a finite number`);
      else if (typeof e.unit !== 'string') bad.push(`${k}: no unit (use '' for a pure number)`);
      else if (!STATUS.includes(e.status)) bad.push(`${k}: status must be one of ${STATUS.join(', ')}`);
      else if (e.status === 'SOURCED' && !e.source) bad.push(`${k}: SOURCED needs a source`);
      else if (e.status === 'REPRESENTATIVE' && !e.how) bad.push(`${k}: REPRESENTATIVE needs how it was chosen`);
    }
    if (bad.length) throw new Error(`dyn.table ${name}: ${bad.join('; ')}`);
    const frozen = Object.freeze(Object.fromEntries(Object.entries(entries).map(([k, e]) => [k, Object.freeze({ ...e })])));
    return Object.freeze({
      name, entries: frozen,
      value(k) { if (!(k in frozen)) throw new Error(`dyn.table ${name}: no entry ${k}`); return frozen[k].v; },
      values() { return Object.fromEntries(Object.entries(frozen).map(([k, e]) => [k, e.v])); },
    });
  }
  // A setting the visitor moves from 0 to 1 (car3d's names where one exists). apply(params, v) returns new parameter
  // values and never changes its input; the mapping itself comes from research section 5.
  function setting(spec) {
    const { id, label, status, apply } = spec || {};
    if (typeof id !== 'string' || !id) throw new Error('dyn.setting: id required');
    if (typeof label !== 'string' || !label) throw new Error(`dyn.setting ${id}: label required`);
    if (!STATUS.includes(status)) throw new Error(`dyn.setting ${id}: status must be one of ${STATUS.join(', ')}`);
    if (status === 'SOURCED' && !spec.source) throw new Error(`dyn.setting ${id}: SOURCED needs a source`);
    if (status === 'REPRESENTATIVE' && !spec.how) throw new Error(`dyn.setting ${id}: REPRESENTATIVE needs how`);
    if (typeof apply !== 'function') throw new Error(`dyn.setting ${id}: apply(params, v) required`);
    return Object.freeze({ ...spec, apply: (p, v) => apply({ ...p }, Math.min(1, Math.max(0, +v || 0))) });
  }

  // ======================================================================================================
  // Parameters (research section 4). The single source is _team/dynamics-reference.py's GT3 and SETUP; the
  // statuses and reasons are section 4's. A generic GT3-class car with typical numbers, not iRacing's data.
  // ======================================================================================================
  const WO8B = '_team/content-gaps.md, WO8b (iRacing GT3 manuals)';
  const PIRELLI = 'https://www.gt-world-challenge-asia.com/documents/notice/133/GTWCAsia23_01+TechBulletin.pdf';
  const R_ = (v, unit, how) => ({ v, unit, status: 'REPRESENTATIVE', how, ref: '4' });
  const S_ = (v, unit, source) => ({ v, unit, status: 'SOURCED', source, ref: '4' });
  const K_ = (v, unit) => ({ v, unit, status: 'SKETCH', ref: '4' });
  const T_ = (v, unit) => ({ v, unit, status: 'STANDARD', ref: '4' });
  const CONST = table('constants', {
    G: { v: 9.80665, unit: 'm/s^2', status: 'STANDARD', ref: 'conventions' },
    RHO: { v: 1.225, unit: 'kg/m^3', status: 'STANDARD', ref: '3.6' },
  });
  const GT3 = table('GT3', {
    mass: R_(1480, 'kg', 'about the mean of the nine iRacing GT3 manuals, 1411 to 1508 kg'),
    frontWeight: R_(0.45, '', 'front share of static weight, typical of a mid- or front-mid-engined GT3'),
    L: S_(2.7, 'm', WO8B), tf: R_(1.72, 'm', 'WO8b design track'), tr: R_(1.74, 'm', 'WO8b design track'),
    muF: R_(47, 'kg', 'wheel, slick, brake, upright, hub and half the links'), muR: R_(50, 'kg', 'as front, a little heavier'),
    hs: R_(0.43, 'm', 'gives a whole-car CG height near 0.42 m'), hu: R_(0.345, 'm', 'about the loaded tyre radius'),
    hrf: R_(0.03, 'm', 'low front roll centre, constant'), hrr: R_(0.07, 'm', 'rear roll centre above the front'),
    Ixx: R_(400, 'kg m^2', 'roll radius of gyration about 0.56 m'), Iyy: R_(2300, 'kg m^2', 'close to ms as bs'), Iz: R_(2670, 'kg m^2', 'm a b'),
    antiDive: R_(0.2, '', 'one fraction for the whole car'), antiSquat: R_(0.3, '', 'one fraction for the whole car'),
    ksF: R_(140000, 'N/m', 'spring-only body frequency near 3.0 Hz'), ksR: R_(225000, 'N/m', 'about 3.2 Hz'),
    mrsF: R_(0.85, '', 'constant motion ratio'), mrsR: R_(0.8, '', 'constant motion ratio'),
    mrdF: R_(0.85, '', 'coilover: as the spring'), mrdR: R_(0.8, '', 'coilover: as the spring'),
    gbsF: R_(0.03, 'm', 'the part is in the GT3 manuals, the value is not'), gbsR: R_(0.035, 'm', 'as front'),
    kbsF: R_(400000, 'N/m', 'linear bump-rubber rate at the wheel'), kbsR: R_(500000, 'N/m', 'as front'),
    cblF: R_(8200, 'N s/m', 'about 0.55 of critical at the wheel'), cbhF: R_(2900, 'N s/m', 'about 0.35 of low speed'),
    crlF: R_(12700, 'N s/m', 'about 0.85 of critical'), crhF: R_(4400, 'N s/m', 'about 0.35 of low speed'),
    vkbF: R_(0.05, 'm/s', 'knee at the shaft'), vkrF: R_(0.05, 'm/s', 'knee at the shaft'),
    cblR: R_(12300, 'N s/m', 'same damping ratios as the front'), cbhR: R_(4300, 'N s/m', 'as front'),
    crlR: R_(19000, 'N s/m', 'as front'), crhR: R_(6600, 'N s/m', 'as front'),
    vkbR: R_(0.05, 'm/s', 'as front'), vkrR: R_(0.05, 'm/s', 'as front'),
    karbF: R_(250000, 'N m/rad', 'front roll-stiffness share near 0.55, roll gradient near 0.7 deg/g'), karbR: R_(60000, 'N m/rad', 'as front'),
    ktF: R_(330000, 'N/m', 'about three times the wheel rate, wheel hop near 15 Hz'), ktR: R_(350000, 'N/m', 'a little stiffer'),
    ct: R_(500, 'N s/m', 'small tyre damping'),
    ClA: R_(2.6, 'm^2', 'about 7.7 kN at 250 km/h'), CdA: R_(0.95, 'm^2', 'lift-to-drag near 2.7'), aB: R_(0.42, '', 'a little behind the 45 % weight split'),
    hF0: S_(0.037, 'm', WO8B + ': most-downforce target 35 to 40 mm'), hR0: S_(0.065, 'm', WO8B + ': target 55 to 80 mm'),
    sAero: K_(0.003, 'per mm'), dClAw: K_(0.06, 'm^2 per step'), dCdAw: K_(0.012, 'm^2 per step'),
    power: R_(400000, 'W', 'GT3 power after balance of performance'), FdMax: R_(9000, 'N', 'low-gear drive force cap'), fr: R_(0.012, '', 'rolling resistance'),
    brakeGain: K_(1.8, ''),
    Fz0F: R_(3500, 'N', 'near the static front corner load'), Fz0R: R_(4300, 'N', 'larger rear tyre'),
    LKYF: T_(1, ''), LKYR: R_(1.28, '', 'stands in for the larger rear tyre, rear toe-in and compliance steer'),
    LMUY: T_(1, ''), LMUX: T_(1, ''), p0: S_(200, 'kPa', PIRELLI),
    pCy1: R_(1.4, '', 'force past the peak falls to about 81 %'), pDy1: R_(1.7, '', 'slick on a dry track'),
    pDy2: R_(-0.12, '', 'load sensitivity: every balance setting works through it'), pDy3: R_(10, '', 'peak friction loss with camber'),
    pEy1: R_(-1, '', 'front peak near 7 deg'), pEy2: R_(0, '', 'no load effect on curvature'),
    pKy1: R_(37.5, '', 'cornering stiffness about 30 times the load per radian'), pKy2: R_(2, '', 'load at which cornering stiffness peaks'),
    pKy4: T_(2, ''), pKy6: R_(1.72, '', 'equal to pVy3 so SHy = 0'), pVy3: R_(1.72, '', 'best road camber near 2.9 deg'),
    pPy1: K_(0.4, ''), pPy2: K_(0, ''), pPy3: K_(-0.15, ''), pPy4: K_(-2, ''),
    pDx1: R_(1.65, '', 'longitudinal peak friction'), pDx2: R_(-0.12, '', 'longitudinal load sensitivity'), pDx3: R_(10, '', 'cost of camber under braking'),
    pPx3: K_(-0.15, ''), pFz1: K_(0.7, ''),
    ccF: R_(0.35, '', 'camber compensation in roll'), ccR: R_(0.3, '', 'as front'),
  });
  const SETUP = table('SETUP', {
    pressure: S_(200, 'kPa (hot)', PIRELLI),
    camberF: R_(-3.5, 'deg', "inside Pirelli's GT3 maximum, -4.0 deg"), camberR: R_(-2.8, 'deg', 'inside the maximum -3.5 deg'),
    toeF: R_(0, 'deg per wheel', 'zero front toe'), toeR: R_(0.15, 'deg per wheel', 'small rear toe-in'),
    rideFront: R_(0.058, 'm (static)', '37 mm dynamic at 250 km/h'), rideRear: S_(0.08, 'm (static)', WO8B + ': BMW static rear range 50 to 95 mm'),
    wing: R_(0, 'steps', 'reference wing'), brakeBias: R_(0.56, '', 'front share of brake line pressure'), absCap: K_(0.95, ''),
  });
  const G = CONST.value('G'), RHO = CONST.value('RHO'), DEG = Math.PI / 180;

  // masses and geometry derived from a parameter set (section 2.2)
  function derived(P) {
    const m = P.mass, L = P.L, cornerF = m * P.frontWeight / 2, cornerR = m * (1 - P.frontWeight) / 2;
    const msF = cornerF - P.muF, msR = cornerR - P.muR, ms = 2 * (msF + msR);
    const a = L * (1 - P.frontWeight), as_ = L * 2 * msR / ms;
    return {
      cornerF, cornerR, msF, msR, ms, a, b: L - a, as_, bs: L - as_,
      h: (ms * P.hs + 2 * (P.muF + P.muR) * P.hu) / m,
      h1: P.hs - (P.hrf + (P.hrr - P.hrf) * as_ / L),
      kwF: P.ksF * P.mrsF ** 2, kwR: P.ksR * P.mrsR ** 2,
    };
  }

  // ======================================================================================================
  // Section 1: quarter car. State [zs, zu, dzs/dt, dzu/dt], displacements from static, up positive; travel x = zu - zs
  // (positive in bump). The static loads cancel gravity, so only the dynamic parts are integrated (1.7).
  // ======================================================================================================
  // one corner's bundle for end 'F' or 'R'
  function corner(P, end, D = derived(P)) {
    return {
      ms: D['ms' + end], mu: P['mu' + end], kw: D['kw' + end], mrd: P['mrd' + end],
      cbl: P['cbl' + end], cbh: P['cbh' + end], crl: P['crl' + end], crh: P['crh' + end], vkb: P['vkb' + end], vkr: P['vkr' + end],
      kt: P['kt' + end], ct: P.ct, gbs: P['gbs' + end], kbs: P['kbs' + end],
    };
  }
  // bilinear damper force at the shaft (1.4); vd > 0 is bump. Continuous at the knees and always opposes the motion.
  function damper(vd, c) {
    if (vd >= 0) return vd <= c.vkb ? c.cbl * vd : c.cbl * c.vkb + c.cbh * (vd - c.vkb);
    const s = -vd;
    return -(s <= c.vkr ? c.crl * s : c.crl * c.vkr + c.crh * (s - c.vkr));
  }
  // road inputs as functions of time returning [zr, dzr/dt] (closed form, no numerical differentiation)
  const flat = () => [0, 0];
  function halfSine(h, Lb, V, t0) {
    const T = Lb / V;
    return t => (t >= t0 && t <= t0 + T ? [h * Math.sin(Math.PI * (t - t0) / T), h * Math.PI / T * Math.cos(Math.PI * (t - t0) / T)] : [0, 0]);
  }
  function sineRoad(A, f) { const w = 2 * Math.PI * f; return t => [A * Math.sin(w * t), A * w * Math.cos(w * t)]; }

  // derivative and outputs of the quarter car (1.7). opts.linear: a linear damper cw at the wheel; opts.bumpstop: false to drop it.
  function qcEval(c, s, t, road, opts, ds) {
    const [zr, dzr] = road(t), x = s[1] - s[0], v = s[3] - s[2];
    const fd = opts.linear != null ? opts.linear * v : c.mrd * damper(c.mrd * v, c);
    const fb = opts.bumpstop !== false && x > c.gbs ? c.kbs * (x - c.gbs) : 0;
    const fsus = c.kw * x + fd + fb;
    const fz = Math.max(0, (c.ms + c.mu) * G + c.kt * (zr - s[1]) + c.ct * (dzr - s[3]));
    const as = fsus / c.ms;
    if (ds) { ds[0] = s[2]; ds[1] = s[3]; ds[2] = as; ds[3] = (-(c.ms * G + fsus) + fz - c.mu * G) / c.mu; }
    return { x, v, fd, fb, fz, as, zr };
  }
  // fixed-step run; one row per step taken at the start of the step (t = 0 .. T), like the reference script
  function qcRun(c, road, T, dt, s0 = [0, 0, 0, 0], opts = {}) {
    const n = Math.round(T / dt), step = rk4(4), s = Float64Array.from(s0), f = (t, y, d) => qcEval(c, y, t, road, opts, d);
    const cols = ['t', 'zs', 'zu', 'vs', 'vu', 'x', 'v', 'fd', 'fb', 'fz', 'as'], r = Object.fromEntries(cols.map(k => [k, new Float64Array(n + 1)]));
    for (let i = 0; i <= n; i++) {
      const t = i * dt, o = qcEval(c, s, t, road, opts);
      r.t[i] = t; r.zs[i] = s[0]; r.zu[i] = s[1]; r.vs[i] = s[2]; r.vu[i] = s[3];
      r.x[i] = o.x; r.v[i] = o.v; r.fd[i] = o.fd; r.fb[i] = o.fb; r.fz[i] = o.fz; r.as[i] = o.as;
      step(f, t, s, dt);
    }
    return r;
  }
  // energy of the linear part (1.8), flat road
  const qcEnergy = (c, zs, zu, vs, vu) => 0.5 * c.ms * vs * vs + 0.5 * c.mu * vu * vu + 0.5 * c.kw * (zu - zs) ** 2 + 0.5 * c.kt * zu * zu;
  // first-order matrix with a linear damper cw at the wheel (1.8)
  function qcA(c, cw) {
    const { ms, mu, kw, kt, ct } = c;
    return [[0, 0, 1, 0], [0, 0, 0, 1], [-kw / ms, kw / ms, -cw / ms, cw / ms], [kw / mu, -(kw + kt) / mu, cw / mu, -(cw + ct) / mu]];
  }
  // closed forms of 1.8: static deflections and undamped modes
  function qcStatic(c, mrs) {
    const ds = c.ms * G / c.kw, P = c.kw / c.ms + (c.kw + c.kt) / c.mu, disc = Math.sqrt(P * P - 4 * c.kw * c.kt / (c.ms * c.mu)), kr = c.kw * c.kt / (c.kw + c.kt), tp = 2 * Math.PI;
    return {
      spring: ds, atSpring: ds * mrs, springForce: c.ms * G / mrs, tyre: (c.ms + c.mu) * G / c.kt,
      body: Math.sqrt((P - disc) / 2) / tp, hop: Math.sqrt((P + disc) / 2) / tp,
      bodyApprox: Math.sqrt(kr / c.ms) / tp, hopApprox: Math.sqrt((c.kw + c.kt) / c.mu) / tp, springOnly: Math.sqrt(c.kw / c.ms) / tp, kr,
    };
  }
  // oscillatory modes [{ hz, zeta, hzd }] (ascending) and real eigenvalues of a first-order matrix
  function modes(A) {
    const ev = eig(A), osc = [], real = [];
    for (const e of ev) {
      if (e.im > 1e-9) { const p = pole(e); osc.push({ hz: p.hz, zeta: p.zeta, hzd: p.wd / (2 * Math.PI) }); }
      else if (Math.abs(e.im) <= 1e-9) real.push(e.re);
    }
    return { osc: osc.sort((a, b) => a.hz - b.hz), real: real.sort((a, b) => a - b) };
  }
  // peak lateral force Dy without camber or pressure terms (3.4); used by the load-sensitivity checks
  const dyPeak = (P, Fz, axle = 'F') => { const Fz0 = P['Fz0' + axle]; return (P.pDy1 + P.pDy2 * (Fz - Fz0) / Fz0) * Fz * P.LMUY; };

  // ======================================================================================================
  // Section 2: full car. Corners FL, FR, RL, RR. ISO 8855 axes: x forward, y left, z up; pitch positive nose down,
  // roll positive left side up. Load transfer split into elastic (through the springs), geometric and unsprung parts.
  // ======================================================================================================
  // roll stiffness per axle: springs and bar in parallel, the tyres in series (2.5)
  function rollStiffness(P, karbF = P.karbF, karbR = P.karbR, D = derived(P)) {
    const ksf = D.kwF * P.tf ** 2 / 2 + karbF, ksr = D.kwR * P.tr ** 2 / 2 + karbR, ktf = P.ktF * P.tf ** 2 / 2, ktr = P.ktR * P.tr ** 2 / 2;
    const kf = ksf * ktf / (ksf + ktf), kr = ksr * ktr / (ksr + ktr);
    return { kf, kr, ksf, ksr, ktf, ktr, Kphi: kf + kr, rsd: kf / (kf + kr) };
  }
  // downforce front and rear, drag and the front share of downforce (3.6). hF, hR: dynamic ride heights (default: reference)
  function aero(P, S, V, hF = P.hF0, hR = P.hR0) {
    const w = S.wing, aB = P.aB + P.sAero * (-(hF - P.hF0) * 1000 + (hR - P.hR0) * 1000 / 3 - 1.5 * w), q = 0.5 * RHO * V * V;
    const FL = q * (P.ClA + P.dClAw * w);
    return { FLf: aB * FL, FLr: (1 - aB) * FL, FD: q * (P.CdA + P.dCdAw * w), aB };
  }
  // quasi-static wheel loads [FL, FR, RL, RR] at ax, ay (ay > 0: left turn) and speed V (2.5), with the parts
  function quasiLoads(P, S, ax, ay, V, karbF = P.karbF, karbR = P.karbR, D = derived(P)) {
    const { ms, h1 } = D, L = P.L, ae = aero(P, S, V), rs = rollStiffness(P, karbF, karbR, D);
    const Mroll = ms * ay * h1 * rs.Kphi / (rs.Kphi - ms * G * h1);
    const dF = (rs.rsd * Mroll + ay * ms * D.bs / L * P.hrf + ay * 2 * P.muF * P.hu) / P.tf;
    const dR = ((1 - rs.rsd) * Mroll + ay * ms * D.as_ / L * P.hrr + ay * 2 * P.muR * P.hu) / P.tr;
    const dLong = P.mass * ax * D.h / L / 2, stF = D.cornerF * G + ae.FLf / 2, stR = D.cornerR * G + ae.FLr / 2;
    return {
      Fz: [stF - dF - dLong, stF + dF - dLong, stR - dR + dLong, stR + dR + dLong],
      dF, dR, rsd: rs.rsd, Kphi: rs.Kphi, Mroll, phi: ms * h1 * ay / (rs.Kphi - ms * G * h1), ...ae,
    };
  }
  // ride rates per corner (spring and tyre in series) and the rigid heave-pitch stiffness on them (2.5)
  function ridePitch(P, D = derived(P)) {
    const krF = D.kwF * P.ktF / (D.kwF + P.ktF), krR = D.kwR * P.ktR / (D.kwR + P.ktR), Kf = 2 * krF, Kr = 2 * krR, a = D.as_, b = D.bs;
    return { krF, krR, K: [[Kf + Kr, -Kf * a + Kr * b], [-Kf * a + Kr * b, Kf * a * a + Kr * b * b]] };
  }
  // linear 7-DOF matrices on q = [z, theta, phi, zuFL, zuFR, zuRL, zuRR] (2.4). damping: 'mean' = MRd^2 (cbl + crl) / 2, or 'none'.
  function fullCarMatrices(P, karbScale = [1, 1], damping = 'mean', D = derived(P)) {
    const xs = [D.as_, D.as_, -D.bs, -D.bs], ys = [P.tf / 2, -P.tf / 2, P.tr / 2, -P.tr / 2], kw = [D.kwF, D.kwF, D.kwR, D.kwR];
    const cwF = damping === 'mean' ? P.mrdF ** 2 * (P.cblF + P.crlF) / 2 : 0, cwR = damping === 'mean' ? P.mrdR ** 2 * (P.cblR + P.crlR) / 2 : 0;
    const cw = [cwF, cwF, cwR, cwR], kt = [P.ktF, P.ktF, P.ktR, P.ktR], mu = [P.muF, P.muF, P.muR, P.muR];
    const T = zeros(4, 7);
    for (let i = 0; i < 4; i++) { T[i][0] = -1; T[i][1] = xs[i]; T[i][2] = -ys[i]; T[i][3 + i] = 1; }
    const kaf = P.karbF * karbScale[0] / P.tf ** 2, kar = P.karbR * karbScale[1] / P.tr ** 2;
    const Karb = [[kaf, -kaf, 0, 0], [-kaf, kaf, 0, 0], [0, 0, kar, -kar], [0, 0, -kar, kar]];
    const Tt = transpose(T), diag = v => v.map((x, i) => v.map((_, j) => (i === j ? x : 0)));
    const add = (A, B) => A.map((r, i) => r.map((x, j) => x + B[i][j]));
    const K = add(add(mul(mul(Tt, diag(kw)), T), mul(mul(Tt, Karb), T)), diag([0, 0, -D.ms * G * D.h1, ...kt]));
    const C = add(mul(mul(Tt, diag(cw)), T), diag([0, 0, 0, P.ct, P.ct, P.ct, P.ct]));
    return { M: diag([D.ms, P.Iyy, P.Ixx, ...mu]), K, C };
  }

  // The nonlinear 7-DOF car (2.3), built once per parameter set and setup so a step allocates nothing.
  // State y (14): [z, theta, phi, zuFL, zuFR, zuRL, zuRR] and their rates. Displacements from static (without aero).
  function makeCar(P, S, D = derived(P)) {
    const cF = corner(P, 'F', D), cR = corner(P, 'R', D), cs = [cF, cF, cR, cR], dpi = (S.pressure - P.p0) / P.p0;
    const car = {
      P, S, D, cs, ms: D.ms, msi: [D.msF, D.msF, D.msR, D.msR], mui: [P.muF, P.muF, P.muR, P.muR],
      xs: [D.as_, D.as_, -D.bs, -D.bs], ys: [P.tf / 2, -P.tf / 2, P.tr / 2, -P.tr / 2],
      kw: [D.kwF, D.kwF, D.kwR, D.kwR], kt: [P.ktF, P.ktF, P.ktR, P.ktR].map(k => k * (1 + P.pFz1 * dpi)), // tyre stiffness with pressure (3.4)
      kaf: P.karbF / P.tf ** 2, kar: P.karbR / P.tr ** 2,
      muF: 2 * P.muF, muR: 2 * P.muR,
      // per-corner outputs of the last evaluation
      out: { x: new Float64Array(4), v: new Float64Array(4), fs: new Float64Array(4), fd: new Float64Array(4), fb: new Float64Array(4), farb: new Float64Array(4),
        fzDyn: new Float64Array(4), fz: new Float64Array(4), defl: new Float64Array(4), zr: new Float64Array(4), as: 0 },
    };
    return car;
  }
  // derivative of the ride states; ex: { roads: [f(t) -> [zr, dzr]] x4, ax, ay, FLf, FLr } (2.3). Fills car.out.
  function rideEval(car, t, y, dy, ex) {
    const { P, D, cs, xs, ys, kw, kt, msi, mui, out } = car, o = out;
    const z = y[0], th = y[1], ph = y[2], vz = y[7], vth = y[8], vph = y[9];
    for (let i = 0; i < 4; i++) {
      const zb = z - xs[i] * th + ys[i] * ph, vb = vz - xs[i] * vth + ys[i] * vph, c = cs[i];
      o.x[i] = y[3 + i] - zb; o.v[i] = y[10 + i] - vb;
      o.fd[i] = c.mrd * damper(c.mrd * o.v[i], c);
      o.fb[i] = o.x[i] > c.gbs ? c.kbs * (o.x[i] - c.gbs) : 0;
      o.fs[i] = kw[i] * o.x[i];
      const r = ex.roads[i](t); o.zr[i] = r[0];
      o.fzDyn[i] = Math.max(0, (msi[i] + mui[i]) * G + kt[i] * (r[0] - y[3 + i]) + P.ct * (r[1] - y[10 + i]));
      o.defl[i] = o.fzDyn[i] > 0 ? (msi[i] + mui[i]) * G / kt[i] + r[0] - y[3 + i] : 0;
    }
    const af = car.kaf * (o.x[0] - o.x[1]), ar = car.kar * (o.x[2] - o.x[3]);
    o.farb[0] = af; o.farb[1] = -af; o.farb[2] = ar; o.farb[3] = -ar;
    const A = ex.ax >= 0 ? P.antiSquat : P.antiDive, h1 = D.h1, ms = car.ms;
    const Mx = ms * ex.ay * h1 + ms * G * h1 * ph, My = -ms * ex.ax * P.hs * (1 - A) + D.as_ * ex.FLf - D.bs * ex.FLr;
    let Fsum = 0, Msum = 0, Rsum = 0;
    for (let i = 0; i < 4; i++) {
      const Fi = o.fs[i] + o.fd[i] + o.fb[i] + o.farb[i]; // dynamic part of the corner force; the static msi g cancels gravity
      Fsum += Fi; Msum -= xs[i] * Fi; Rsum += ys[i] * Fi;
      if (dy) dy[10 + i] = (-Fi + o.fzDyn[i] - (msi[i] + mui[i]) * G) / mui[i];
      o.fs[i] += msi[i] * G; // report the absolute spring force at the wheel
    }
    o.as = (Fsum - ex.FLf - ex.FLr) / ms;
    if (dy) {
      for (let i = 0; i < 7; i++) dy[i] = y[7 + i];
      dy[7] = o.as; dy[8] = (Msum + My) / P.Iyy; dy[9] = (Rsum + Mx) / P.Ixx;
    }
    // geometric, anti and unsprung transfer go straight to the tyres (2.3); a lifted wheel stays at 0 (no redistribution)
    const gF = ex.ay * ((ms * D.bs / P.L) * P.hrf + car.muF * P.hu) / P.tf, gR = ex.ay * ((ms * D.as_ / P.L) * P.hrr + car.muR * P.hu) / P.tr;
    const gL = ex.ax * (ms * P.hs * A + (car.muF + car.muR) * P.hu) / (2 * P.L);
    const geo = [-gF - gL, gF - gL, -gR + gL, gR + gL];
    for (let i = 0; i < 4; i++) o.fz[i] = Math.max(0, o.fzDyn[i] + geo[i]);
    return o;
  }

  return {
    version: '12b.3-full-car',
    rk4,
    mat: { zeros, identity, copy, transpose, mul, matvec, lu, luSolve, solve, inv, det },
    eig, pole, mck, fresp, freq, rng,
    STATUS, table, setting,
    CONST, GT3, SETUP, G, RHO, DEG, derived,
    corner, damper, flat, halfSine, sineRoad, qcEval, qcRun, qcEnergy, qcA, qcStatic, modes, dyPeak,
    rollStiffness, aero, quasiLoads, ridePitch, fullCarMatrices, makeCar, rideEval,
  };
});
