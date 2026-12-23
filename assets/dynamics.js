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
  // matrix exponential: scaling and squaring of the Taylor series to 17 terms (STANDARD; the reference script's method, 10.1)
  function expm(A) {
    const n = A.length, nrm = Math.max(...A.map(row => row.reduce((s, a) => s + Math.abs(a), 0)));
    const sq = nrm > 0 ? Math.max(0, Math.ceil(Math.log2(nrm)) + 1) : 0, As = A.map(row => row.map(a => a / 2 ** sq));
    let E = identity(n), T = identity(n);
    for (let k = 1; k < 18; k++) { T = mul(T, As).map(row => row.map(x => x / k)); E = E.map((row, i) => row.map((x, j) => x + T[i][j])); }
    for (let i = 0; i < sq; i++) E = mul(E, E);
    return E;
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
    wing: R_(0, 'steps', 'reference wing'), brakeBias: R_(0.56, '', 'front share of brake line pressure'),
    // 11.6: no setting for ABS or TC. This fixed cap is our simple model, braking held to 95 % of the tyre's limit, not
    // iRacing's ABS (its positions are published, its logic is not). TC is not modelled; the throttle ramp plays the driver.
    absCap: K_(0.95, ''),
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
  // grip scale per axle, LMUF or LMUR (11.1; 1 when the parameter set has none, as GT3)
  const lmu = (P, axle) => (P['LMU' + axle] != null ? P['LMU' + axle] : 1);
  // peak lateral force Dy without camber or pressure terms (3.4); used by the load-sensitivity checks
  const dyPeak = (P, Fz, axle = 'F') => { const Fz0 = P['Fz0' + axle]; return (P.pDy1 + P.pDy2 * (Fz - Fz0) / Fz0) * Fz * P.LMUY * lmu(P, axle); };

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
  // the steady dynamic ride heights [front, rear] at speed V (11.1): the static setup heights less the downforce on the ride
  // rates (spring and tyre in series, 2.5), a fixed point because the downforce depends on the heights. No pitch from ax.
  function dynHeights(P, S, V, D = derived(P)) {
    const krF = D.kwF * P.ktF / (D.kwF + P.ktF), krR = D.kwR * P.ktR / (D.kwR + P.ktR);
    let hF = S.rideFront, hR = S.rideRear;
    for (let i = 0; i < 50; i++) {
      const ae = aero(P, S, V, hF, hR), nF = S.rideFront - ae.FLf / 2 / krF, nR = S.rideRear - ae.FLr / 2 / krR;
      if (Math.abs(nF - hF) + Math.abs(nR - hR) < 1e-12) break;
      hF = nF; hR = nR;
    }
    return [hF, hR];
  }
  // quasi-static wheel loads [FL, FR, RL, RR] at ax, ay (ay > 0: left turn) and speed V (2.5), with the parts.
  // S.dynHeights (11.1, the lab setup) puts the aero at the dynamic ride heights; without it, at the reference heights.
  function quasiLoads(P, S, ax, ay, V, karbF = P.karbF, karbR = P.karbR, D = derived(P)) {
    const { ms, h1 } = D, L = P.L, ae = S.dynHeights ? aero(P, S, V, ...dynHeights(P, S, V, D)) : aero(P, S, V), rs = rollStiffness(P, karbF, karbR, D);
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

  // ======================================================================================================
  // Section 3: handling. Slip angle positive gives a positive (leftward) force (3.1, the Gillespie and Rajamani sign).
  // ======================================================================================================
  // Magic Formula 6.1, reduced, pure side slip (3.4). gy: road inclination (rad), p: hot pressure (kPa), axle 'F' or 'R'.
  function mfLat(P, alpha, Fz, gy = 0, p = P.p0, axle = 'F') {
    const Fz0 = P['Fz0' + axle], dfz = (Fz - Fz0) / Fz0, dpi = (p - P.p0) / P.p0, gs = Math.sin(gy);
    const muy = (P.pDy1 + P.pDy2 * dfz) * (1 + P.pPy3 * dpi + P.pPy4 * dpi * dpi) * (1 - P.pDy3 * gs * gs) * P.LMUY * lmu(P, axle);
    const Dy = muy * Fz;
    const Kya = P['LKY' + axle] * P.pKy1 * Fz0 * (1 + P.pPy1 * dpi) * Math.sin(P.pKy4 * Math.atan(Fz / (P.pKy2 * (1 + P.pPy2 * dpi) * Fz0)));
    const Cy = P.pCy1, By = Kya / (Cy * Dy), Ey = P.pEy1 + P.pEy2 * dfz, SVy = P.pVy3 * Fz * gs, SHy = (P.pKy6 * Fz * gs - SVy) / Kya;
    const x = alpha + SHy, Bx = By * x;
    return { Fy: Dy * Math.sin(Cy * Math.atan(Bx - Ey * (Bx - Math.atan(Bx)))) + SVy, Dy, Kya, By, Cy, Ey, SVy, muy };
  }
  // longitudinal force limit Dx (3.5), with MF 6.1's PPX4 dpi^2 term (11.3; 0 when the parameter set has no pPx4, as GT3)
  function mfDx(P, Fz, gy = 0, p = P.p0, axle = 'F') {
    const Fz0 = P['Fz0' + axle], dfz = (Fz - Fz0) / Fz0, dpi = (p - P.p0) / P.p0;
    return (P.pDx1 + P.pDx2 * dfz) * (1 + P.pPx3 * dpi + (P.pPx4 || 0) * dpi * dpi) * (1 - P.pDx3 * Math.sin(gy) ** 2) * Fz * P.LMUX * lmu(P, axle);
  }
  // slip angle of the peak force: where Cy atan(phi) = pi/2 (3.4), by bisection
  function peakAlpha(P, Fz, axle = 'F') {
    const k = mfLat(P, 0, Fz, 0, P.p0, axle), target = Math.tan(Math.PI / (2 * k.Cy));
    let lo = 1e-6, hi = 1;
    for (let i = 0; i < 200; i++) { const mid = 0.5 * (lo + hi), x = k.By * mid; if (x - k.Ey * (x - Math.atan(x)) < target) lo = mid; else hi = mid; }
    return 0.5 * (lo + hi);
  }
  // front share of brake FORCE from iRacing-style line-pressure bias and the front/rear brake gain (section 5, SKETCH gain)
  const forceShare = (P, S) => S.brakeBias * P.brakeGain / (S.brakeBias * P.brakeGain + (1 - S.brakeBias));
  // hot pressure from cold by the gas law at constant volume (STANDARD; absolute pressures, kPa gauge in and out)
  const hotPressure = (cold, tCold, tHot, pa = 101.325) => (cold + pa) * (273.15 + tHot) / (273.15 + tCold) - pa;

  // linear bicycle model at speed V (3.2): axle cornering stiffness from Kya at static plus aero corner loads
  function bicycle(P, S, V, D = derived(P)) {
    const ae = aero(P, S, V), FzF = D.cornerF * G + ae.FLf / 2, FzR = D.cornerR * G + ae.FLr / 2;
    const Cf = 2 * mfLat(P, 0, FzF, 0, S.pressure, 'F').Kya, Cr = 2 * mfLat(P, 0, FzR, 0, S.pressure, 'R').Kya;
    const m = P.mass, a = D.a, b = D.b, L = P.L, Iz = P.Iz, K = m * (b * Cr - a * Cf) / (L * Cf * Cr);
    return {
      Cf, Cr, K, FzF, FzR, V,
      A: [[-(Cf + Cr) / (m * V), -(a * Cf - b * Cr) / (m * V) - V], [-(a * Cf - b * Cr) / (Iz * V), -(a * a * Cf + b * b * Cr) / (Iz * V)]],
      B: [Cf / m, a * Cf / Iz],
      yawGain: V / (L + K * V * V), ayGain: V * V / (L + K * V * V), vch: K > 0 ? Math.sqrt(L / K) : null, vcrit: K < 0 ? Math.sqrt(-L / K) : null,
    };
  }
  // ISO 7401-style step steer on the linear bicycle (7.3): steer ramp to d0 over tr; times from 50 % of the steer input
  function stepSteer(bk, P, d0 = DEG, tr = 0.1, T = 3, dt = 1e-4) {
    const { A, B, V, K } = bk, st = rk4(2), x = new Float64Array(2), dx = new Float64Array(2), L = P.L;
    const f = (t, y, d) => { const u = d0 * Math.min(Math.max(t / tr, 0), 1); d[0] = A[0][0] * y[0] + A[0][1] * y[1] + B[0] * u; d[1] = A[1][0] * y[0] + A[1][1] * y[1] + B[1] * u; };
    const rss = V / (L + K * V * V) * d0, ayss = V * rss, n = Math.round(T / dt);
    let t90 = null, ta90 = null, rpk = -Infinity, tpk = 0, aypk = -Infinity;
    for (let i = 0; i <= n; i++) {
      const t = i * dt; f(t, x, dx); const r = x[1], ay = dx[0] + V * x[1];
      if (t90 == null && r >= 0.9 * rss) t90 = t;
      if (ta90 == null && ay >= 0.9 * ayss) ta90 = t;
      if (r > rpk) { rpk = r; tpk = t; }
      if (ay > aypk) aypk = ay;
      if (i < n) st(f, t, x, dt);
    }
    const t50 = tr / 2;
    return { rss, ayss, resp: t90 - t50, peakT: tpk - t50, over: 100 * (rpk - rss) / rss, ayResp: ta90 - t50, ayOver: 100 * (aypk - ayss) / ayss, rEnd: x[1] };
  }

  // per-wheel tyre forces in the body frame (3.3 to 3.5). Fz, fxDem: per wheel [FL, FR, RL, RR]; phi: body roll.
  // xs, ys: wheel positions from the whole-car CG. Writes into out (allocation-free when out is reused).
  function tyreForces(P, S, Fz, phi, vx, vy, r, delta, fxDem, out = newTyreOut(), D = derived(P)) {
    const xs = [D.a, D.a, -D.b, -D.b], ys = [P.tf / 2, -P.tf / 2, P.tr / 2, -P.tr / 2], tF = S.toeF * DEG, tR = S.toeR * DEG;
    const dl = [delta - tF, delta + tF, -tR, tR], cam = [S.camberF * DEG, -S.camberF * DEG, S.camberR * DEG, -S.camberR * DEG], cc = [P.ccF, P.ccF, P.ccR, P.ccR];
    for (let i = 0; i < 4; i++) {
      const axle = i < 2 ? 'F' : 'R', vxi = vx - ys[i] * r, vyi = vy + xs[i] * r, fz = Math.max(Fz[i], 0);
      const al = dl[i] - Math.atan2(vyi, Math.max(Math.abs(vxi), 1));
      const gy = cam[i] - (1 - cc[i]) * phi;
      if (fz <= 0) { out.FX[i] = out.FY[i] = out.fx[i] = out.fy[i] = out.used[i] = 0; out.alpha[i] = al; out.fymax[i] = 0; out.Dx[i] = 0; continue; } // wheel in the air
      const k = mfLat(P, al, fz, gy, S.pressure, axle), Dx = mfDx(P, fz, gy, S.pressure, axle);
      const fx = Math.min(Math.max(fxDem[i], -S.absCap * Dx), Dx), fy = k.Fy * Math.sqrt(Math.max(0, 1 - (fx / Dx) ** 2));
      const c = Math.cos(dl[i]), s = Math.sin(dl[i]);
      out.FX[i] = fx * c - fy * s; out.FY[i] = fx * s + fy * c;
      out.fymax[i] = k.Dy + Math.abs(k.SVy);
      out.used[i] = Math.sqrt((fx / Dx) ** 2 + (fy / out.fymax[i]) ** 2);
      out.alpha[i] = al; out.fx[i] = fx; out.fy[i] = fy; out.Dx[i] = Dx;
    }
    return out;
  }
  function newTyreOut() { const z = () => new Float64Array(4); return { FX: z(), FY: z(), fx: z(), fy: z(), used: z(), alpha: z(), fymax: z(), Dx: z() }; }

  // quasi-steady circle (3.3): unknowns delta, beta and the rear drive force; quasi-static loads with aero.
  // Newton with a numerical Jacobian, as the reference script. Returns null when it fails (a lifted wheel or no convergence).
  function skidpad(P, S, R, V, guess = null, karbF = P.karbF, karbR = P.karbR, D = derived(P)) {
    const xs = [D.a, D.a, -D.b, -D.b], ys = [P.tf / 2, -P.tf / 2, P.tr / 2, -P.tr / 2], m = P.mass;
    const resid = u => {
      const [delta, beta, Fd] = u, vx = V * Math.cos(beta), vy = V * Math.sin(beta), r = V / R, ay = vx * r, ax = -vy * r;
      const q = quasiLoads(P, S, ax, ay, V, karbF, karbR, D);
      if (q.Fz.some(f => f <= 0)) return null;
      const t = tyreForces(P, S, q.Fz, q.phi, vx, vy, r, delta, S.diffPreload == null ? [0, 0, Fd / 2, Fd / 2] : [0, 0, ...rearSplit(P, S, Fd, q.Fz, q.phi, vx, r)], newTyreOut(), D);
      let FX = 0, FY = 0, Mz = 0;
      for (let i = 0; i < 4; i++) { FX += t.FX[i]; FY += t.FY[i]; Mz += xs[i] * t.FY[i] - ys[i] * t.FX[i]; }
      const res = [FX - q.FD - P.fr * q.Fz.reduce((s, f) => s + f, 0) - m * ax, FY - m * ay, Mz];
      const axleUsed = [(Math.abs(t.fy[0]) + Math.abs(t.fy[1])) / (t.fymax[0] + t.fymax[1]), (Math.abs(t.fy[2]) + Math.abs(t.fy[3])) / (t.fymax[2] + t.fymax[3])];
      return { res, info: { Fz: q.Fz, q, used: Array.from(t.used), alpha: Array.from(t.alpha), Fy: Array.from(t.fy), ay, axleUsed } };
    };
    let u = guess ? guess.slice() : [P.L / R, 0, 0];
    const scale = [1e-6, 1e-6, 1e-2];
    for (let it = 0; it < 60; it++) {
      const e = resid(u);
      if (!e) return null;
      if (Math.max(...e.res.map(Math.abs)) < 1e-7) return { u, ...e.info };
      const J = zeros(3);
      for (let j = 0; j < 3; j++) {
        const du = u.slice(); du[j] += scale[j];
        const e2 = resid(du); if (!e2) return null;
        for (let i = 0; i < 3; i++) J[i][j] = (e2.res[i] - e.res[i]) / scale[j];
      }
      let step;
      try { step = solve(J, e.res.map(x => -x)); } catch (err) { return null; }
      const big = Math.max(Math.abs(step[0]), Math.abs(step[1]));
      if (big > 0.05) step = step.map(s => s * 0.05 / big);
      u = u.map((x, i) => x + step[i]);
    }
    return null;
  }
  // the sweep of the reference script: the limit by raising V until the solver fails or ay falls, and K(ay) = d delta / d ay
  // by central differences at fixed R around each target ay
  function skidpadSweep(P, S, R, karbF = P.karbF, karbR = P.karbR, ayTargets = [2, 6, 10, 12]) {
    const D = derived(P), out = { at: {} };
    let u = null, V = 8, stepV = 0.5, last = null;
    while (stepV > 0.002) {
      const sol = skidpad(P, S, R, V, u, karbF, karbR, D);
      if (!sol || (last && sol.ay < last.sol.ay)) { V -= stepV; stepV /= 2; V += stepV; continue; }
      u = sol.u; last = { V, sol }; V += stepV;
    }
    out.limit = last;
    for (const ayt of ayTargets) {
      const res = [-0.05, 0, 0.05].map(dv => skidpad(P, S, R, Math.sqrt((ayt + dv) * R), null, karbF, karbR, D));
      out.at[ayt] = res.every(Boolean) ? { sol: res[1], K: (res[2].u[0] - res[0].u[0]) / (res[2].ay - res[0].ay) } : null;
    }
    return out;
  }
  // the rear drive force Fd (N, both wheels) split [RL, RR] by a clutch limited-slip diff (11.4): locking capacity
  // T = preload + lambda |T_in|, T_in = Fd rw, lambda = lockPerFace x faces. Locked, the axle turns as one, so RL slips
  // tr r / vx less than RR (a left turn), on slip stiffness pKx1 Fz per wheel. Past T the clutch slips and passes T from the
  // faster shaft to the slower; a wheel past its Dx spins up and the clutch passes the rest to the other wheel. Without
  // S.diffPreload: the equal split of sections 3 and 10. Writes into out (no allocation when out is reused).
  const copysign = (x, y) => (y < 0 || Object.is(y, -0) ? -Math.abs(x) : Math.abs(x));
  function rearSplit(P, S, Fd, Fz, phi, vx, r, out = [0, 0]) {
    if (S.diffPreload == null) { out[0] = Fd / 2; out[1] = Fd / 2; return out; }
    if (P.rw == null) throw new Error("dyn.rearSplit: the diff needs the lab car's rw, pKx1 and lockPerFace (dyn.labCar())");
    const rw = P.rw, cap = (S.diffPreload + P.lockPerFace * (S.diffFaces || 0) * Math.abs(Fd) * rw) / rw; // at the ground, N
    const CL = P.pKx1 * Math.max(Fz[2], 0), CR = P.pKx1 * Math.max(Fz[3], 0), dk = P.tr * r / Math.max(Math.abs(vx), 1);
    let fR = (Fd - CL * dk) / Math.max(CL + CR, 1) * CR, fL = Fd - fR;
    if (Math.abs(fL - fR) > cap) { const sg = fL > fR ? 1 : -1; fL = (Fd + sg * cap) / 2; fR = (Fd - sg * cap) / 2; }
    const gy = S.camberR * DEG, DxL = mfDx(P, Math.max(Fz[2], 0), gy - (1 - P.ccR) * phi, S.pressure, 'R'), DxR = mfDx(P, Math.max(Fz[3], 0), -gy - (1 - P.ccR) * phi, S.pressure, 'R');
    if (Math.abs(fL) > DxL) { fL = copysign(DxL, fL); fR = copysign(Math.max(0, Math.min(Math.abs(Fd - fL), DxL + cap, DxR)), Fd - fL); }
    else if (Math.abs(fR) > DxR) { fR = copysign(DxR, fR); fL = copysign(Math.max(0, Math.min(Math.abs(Fd - fR), DxR + cap, DxL)), Fd - fR); }
    out[0] = fL; out[1] = fR; return out;
  }
  // straight-line braking at speed V (3.5): the deceleration with the ideal force share, and with the setup's bias
  function brakeLimit(P, S, V, D = derived(P)) {
    const m = P.mass, gyF = S.camberF * DEG, gyR = S.camberR * DEG, axleDx = q => [2 * mfDx(P, q.Fz[0], gyF, S.pressure, 'F'), 2 * mfDx(P, q.Fz[2], gyR, S.pressure, 'R')];
    let ax = -1.2 * G, q, DxF, DxR;
    for (let i = 0; i < 100; i++) {
      q = quasiLoads(P, S, ax, 0, V, P.karbF, P.karbR, D); [DxF, DxR] = axleDx(q);
      const axn = -(DxF + DxR + q.FD + P.fr * q.Fz.reduce((s, f) => s + f, 0)) / m;
      if (Math.abs(axn - ax) < 1e-10) break;
      ax = axn;
    }
    const bbLoad = (m * G * D.b / P.L - m * ax * D.h / P.L + q.FLf) / (m * G + q.FLf + q.FLr), bt = DxF / (DxF + DxR);
    const ideal = { decel: -ax, bbTrue: bt, bpTrue: bt / (P.brakeGain * (1 - bt) + bt), bbLoad };
    const withBias = bp => {
      const bb = forceShare(P, { ...S, brakeBias: bp });
      let axb = -G, lim;
      for (let i = 0; i < 200; i++) {
        const qq = quasiLoads(P, S, axb, 0, V, P.karbF, P.karbR, D), [F, Rr] = axleDx(qq);
        lim = F / bb < Rr / (1 - bb) ? 'front' : 'rear';
        const axn = -(Math.min(F / bb, Rr / (1 - bb)) + qq.FD + P.fr * qq.Fz.reduce((s, f) => s + f, 0)) / m;
        if (Math.abs(axn - axb) < 1e-10) break;
        axb = axn;
      }
      return { bias: bp, forceShare: bb, decel: -axb, locksFirst: lim };
    };
    return { ideal, withBias };
  }

  // ------------------------------------------------------------------------------------------------------
  // The coupled car: double-track planar motion (3.3) on the 7-DOF ride model (2.3), with Magic Formula tyres, the friction
  // ellipse, brakes, rear drive and aero. State (21): ride 14, then vx, vy, r, X, Y, psi, and the distance travelled. ax and ay for the load transfer come
  // from the previous derivative evaluation (the one-step lag of 3.3). Inputs per time: steer (road-wheel angle, rad), brake
  // force demand (N), throttle 0..1, or a speed to hold, plus an extra rear longitudinal force (N, engine braking < 0).
  // Roads: sim.road(i, profile) puts a profile of distance, profile(s) -> [z, dz/ds], under wheel i; the rear wheels meet
  // the road one wheelbase after the fronts (section 6). A road of time, f(t) -> [zr, dzr], can be set in sim.ex.roads directly.
  // ------------------------------------------------------------------------------------------------------
  function makeSim(P, S, V0 = 0, D = derived(P)) {
    const car = makeCar(P, S, D), y = new Float64Array(21), dy = new Float64Array(21), tyre = newTyreOut(), st = rk4(21);
    y[14] = V0;
    const xs = [D.a, D.a, -D.b, -D.b], ys = [P.tf / 2, -P.tf / 2, P.tr / 2, -P.tr / 2], bb = forceShare(P, S), m = P.mass;
    const ex = { roads: [flat, flat, flat, flat], ax: 0, ay: 0, FLf: 0, FLr: 0, dist: 0, v: V0 }, fxDem = new Float64Array(4), split = [0, 0];
    const sim = { P, S, D, car, y, dy, tyre, t: 0, ex, inputs: { steer: () => 0, brake: () => 0, throttle: () => 0, rearForce: () => 0, hold: null, kv: 2 }, last: { ax: 0, ay: 0, FD: 0, aero: null } };
    sim.road = function (i, profile) {
      const off = i < 2 ? 0 : P.L;
      ex.roads[i] = () => { const r = profile(ex.dist - off); return [r[0], r[1] * ex.v]; };
      return sim;
    };
    function f(t, s, d) {
      const vx = s[14], vy = s[15], r = s[16], inp = sim.inputs;
      const zbF = s[0] - D.as_ * s[1], zbR = s[0] + D.bs * s[1], ae = aero(P, S, vx, S.rideFront + zbF, S.rideRear + zbR);
      ex.FLf = ae.FLf; ex.FLr = ae.FLr; ex.ax = sim.last.ax; ex.ay = sim.last.ay; ex.dist = s[20]; ex.v = Math.hypot(vx, vy);
      const o = rideEval(car, t, s, d, ex);
      // longitudinal demand: a speed to hold, m (kv (V - vx) + dV/dt) plus drag and rolling (7.4 with the feedforward of 10.1),
      // or throttle and brake. hold is a speed, or a function (t, distance) giving a speed, [speed, its rate], or null (pedals).
      const froll = P.fr * (o.fz[0] + o.fz[1] + o.fz[2] + o.fz[3]);
      let drive = 0, brake = 0;
      const h = typeof inp.hold === 'function' ? inp.hold(t, s[20]) : inp.hold;
      if (h != null) {
        const target = typeof h === 'number' ? h : h[0], aff = typeof h === 'number' ? 0 : h[1], want = m * (inp.kv * (target - vx) + aff) + ae.FD + froll;
        if (want >= 0) drive = Math.min(want, P.FdMax, P.power / Math.max(vx, 5)); else brake = -want;
      }
      else { drive = Math.min(1, Math.max(0, inp.throttle(t))) * Math.min(P.FdMax, P.power / Math.max(vx, 5)); brake = Math.max(0, inp.brake(t)); }
      fxDem[0] = fxDem[1] = -bb * brake / 2;
      if (S.diffPreload == null) fxDem[2] = fxDem[3] = (drive - (1 - bb) * brake + inp.rearForce(t)) / 2;
      else { rearSplit(P, S, drive, o.fz, s[2], vx, r, split); const rest = (-(1 - bb) * brake + inp.rearForce(t)) / 2; fxDem[2] = split[0] + rest; fxDem[3] = split[1] + rest; } // the diff splits the drive (11.4)
      tyreForces(P, S, o.fz, s[2], vx, vy, r, inp.steer(t), fxDem, tyre, D);
      let FX = 0, FY = 0, Mz = 0;
      for (let i = 0; i < 4; i++) { FX += tyre.FX[i]; FY += tyre.FY[i]; Mz += xs[i] * tyre.FY[i] - ys[i] * tyre.FX[i]; }
      const ax = (FX - ae.FD - Math.sign(vx) * froll) / m, ay = FY / m;
      d[14] = ax + vy * r; d[15] = ay - vx * r; d[16] = Mz / P.Iz;
      const c = Math.cos(s[19]), sn = Math.sin(s[19]);
      d[17] = vx * c - vy * sn; d[18] = vx * sn + vy * c; d[19] = r; d[20] = Math.hypot(vx, vy);
      sim.pending = { ax, ay, FD: ae.FD, aero: ae };
    }
    sim.f = f;
    // one real-time step: RK4 with the lag values from the start of the step, then refresh them
    sim.step = function (dt) {
      st(f, sim.t, y, dt); sim.t += dt;
      f(sim.t, y, dy); sim.last = sim.pending;
      return sim;
    };
    // the contract 12c draws from: per wheel and body outputs of the current state
    sim.sample = function () {
      const o = car.out, v = Math.hypot(y[14], y[15]);
      return {
        t: sim.t,
        wheels: [0, 1, 2, 3].map(i => ({
          travel: o.x[i], rate: o.v[i], spring: o.fs[i], damper: o.fd[i], bumpStop: o.fb[i], bar: o.farb[i],
          load: o.fz[i], deflection: o.defl[i], slip: tyre.alpha[i], grip: tyre.used[i], fx: tyre.fx[i], fy: tyre.fy[i], fyMax: tyre.fymax[i], fxMax: tyre.Dx[i],
          bodyAccel: dy[7] - car.xs[i] * dy[8] + car.ys[i] * dy[9], // vertical acceleration of the body above this corner
        })),
        steer: sim.inputs.steer(sim.t), heave: y[0], pitch: y[1], roll: y[2], heaveAccel: o.as, yaw: y[19], yawRate: y[16], ax: sim.last.ax, ay: sim.last.ay, speed: v, vx: y[14], vy: y[15], X: y[17], Y: y[18], dist: y[20],
        downforceF: sim.last.aero.FLf, downforceR: sim.last.aero.FLr, drag: sim.last.aero.FD, aeroBalance: sim.last.aero.aB,
      };
    };
    f(0, y, dy); sim.last = sim.pending; // refresh the outputs and lag values for t = 0
    return sim;
  }

  // ======================================================================================================
  // Section 5: the setting map. Each setting moves one model parameter over a physical range, from v = 0 to v = 1, in
  // car3d's direction where car3d has the slider. Ranges and directions are section 5's, plus the front ride height and brake
  // bias of 10.6; the status is the range's. Not offered, per 10.6: cross weight (the model's static loads are symmetric; it
  // would need per-corner spring preloads). The bump-rubber gap and the diff preload are the lab's own (LAB_SETTINGS, 11.4, 11.5).
  // ======================================================================================================
  const lerp = (a, b, v) => a + (b - a) * v;
  const withP = (p, ch) => ({ P: { ...p.P, ...ch }, S: p.S }), withS = (p, ch) => ({ P: p.P, S: { ...p.S, ...ch } });
  const ref5 = (spec) => setting({ ref: '5', ...spec });
  const scaleSetting = (id, label, key, lo, hi) => ref5({ id, label, unit: 'x section 4', range: [lo, hi], status: 'SKETCH', apply: (p, v) => withP(p, { [key]: GT3.value(key) * lerp(lo, hi, v) }) });
  const damperSetting = (key, label) => ref5({ id: key, label, unit: 'clicks 0 to 11', range: [0, 11], status: 'SKETCH', apply: (p, v) => withP(p, { [key]: GT3.value(key) * (0.5 + v) }) }); // c = c_ref (0.5 + click / 11), click = 11 v
  const SETTINGS = [
    ref5({ id: 'pressure', label: 'Tyre pressure (hot)', unit: 'kPa', range: [170, 230], status: 'SKETCH', apply: (p, v) => withS(p, { pressure: lerp(170, 230, v) }) }),
    ref5({ id: 'camberF', label: 'Front camber', unit: 'deg', range: [0, -4], status: 'SOURCED', source: PIRELLI, apply: (p, v) => withS(p, { camberF: lerp(0, -4, v) }) }),
    ref5({ id: 'camberR', label: 'Rear camber', unit: 'deg', range: [0, -3.5], status: 'SOURCED', source: PIRELLI, apply: (p, v) => withS(p, { camberR: lerp(0, -3.5, v) }) }),
    ref5({ id: 'toeF', label: 'Front toe (v 0 = toe-in, 1 = toe-out, as car3d)', unit: 'deg per wheel, toe-in positive', range: [0.5, -0.5], status: 'SKETCH', apply: (p, v) => withS(p, { toeF: lerp(0.5, -0.5, v) }) }),
    ref5({ id: 'toeR', label: 'Rear toe (v 0 = toe-in, 1 = toe-out)', unit: 'deg per wheel, toe-in positive', range: [0.5, -0.5], status: 'SKETCH', apply: (p, v) => withS(p, { toeR: lerp(0.5, -0.5, v) }) }),
    // 10.6: the static front heights that give the manuals' dynamic front 17.5 mm (least drag) to 40.0 mm (most downforce) at
    // 250 km/h in this model (section 9: front drop 20.832 mm); the dynamic targets are SOURCED, the static range is the model's
    ref5({ id: 'rideFront', label: 'Front ride height (static)', unit: 'm', range: [0.038332, 0.060832], status: 'REPRESENTATIVE', ref: '10.6',
      how: "the model's static heights for the GT3 manuals' dynamic front 17.5 to 40.0 mm at 250 km/h", apply: (p, v) => withS(p, { rideFront: lerp(0.038332, 0.060832, v) }) }),
    ref5({ id: 'rideRear', label: 'Rear ride height (static)', unit: 'm', range: [0.05, 0.095], status: 'SOURCED', source: WO8B, apply: (p, v) => withS(p, { rideRear: lerp(0.05, 0.095, v) }) }),
    ref5({ id: 'wing', label: 'Rear wing', unit: 'steps from the reference', range: [-4, 8], status: 'SKETCH', apply: (p, v) => withS(p, { wing: lerp(-4, 8, v) }) }),
    // 10.6: no GT3 manual prints a range; chosen so the lab shows both locks (section 9: rear first at 0.50, front at 0.56 and 0.60)
    ref5({ id: 'brakeBias', label: 'Brake bias (front share of line pressure)', unit: '', range: [0.48, 0.62], status: 'SKETCH', ref: '10.6', apply: (p, v) => withS(p, { brakeBias: lerp(0.48, 0.62, v) }) }),
    scaleSetting('springF', 'Front springs', 'ksF', 0.7, 1.3), scaleSetting('springR', 'Rear springs', 'ksR', 0.7, 1.3),
    scaleSetting('arbF', 'Front anti-roll bar', 'karbF', 0.5, 1.5), scaleSetting('arbR', 'Rear anti-roll bar', 'karbR', 0.5, 1.5),
    damperSetting('cblF', 'Front low-speed bump'), damperSetting('cbhF', 'Front high-speed bump'), damperSetting('crlF', 'Front low-speed rebound'), damperSetting('crhF', 'Front high-speed rebound'),
    damperSetting('cblR', 'Rear low-speed bump'), damperSetting('cbhR', 'Rear high-speed bump'), damperSetting('crlR', 'Rear low-speed rebound'), damperSetting('crhR', 'Rear high-speed rebound'),
  ];
  // apply settings by id: { pressure: 0.3, arbF: 1, ... } -> { P, S }. Each value is a slider position from 0 to 1, clamped
  // (not a physical value): arbF 0.5 is the middle of 0.5x to 1.5x, the default bar; arbF 0 is half stiffness. Also takes the
  // lab's own settings (LAB_SETTINGS, section 11) on the lab car: applySettings({ diffPreload: 1 }, labCar()).
  function applySettings(values, base = { P: GT3.values(), S: SETUP.values() }) {
    let p = base;
    for (const [id, v] of Object.entries(values)) { const s = SETTINGS.find(x => x.id === id) || LAB_SETTINGS.find(x => x.id === id); if (!s) throw new Error(`dyn: no setting ${id}`); p = s.apply(p, v); }
    return p;
  }

  // ======================================================================================================
  // Section 7: control-theory tools. Poles, damping ratio and natural frequency are dyn.eig, dyn.pole and dyn.modes (7.1).
  // ======================================================================================================
  const cx = (re, im = 0) => ({ re, im }), cadd = (a, b) => cx(a.re + b.re, a.im + b.im), csub = (a, b) => cx(a.re - b.re, a.im - b.im);
  const cmul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re), cdiv = (a, b) => { const d = b.re * b.re + b.im * b.im; return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
  const cabs = a => Math.hypot(a.re, a.im);
  // quarter car per metre of road at f Hz, from its state space (7.2): body, travel, dynamic tyre load, body acceleration.
  // csky adds the ideal skyhook force -csky dzs/dt on the body (7.5, 10.7); 0 is the passive car.
  function qcFreq(c, cw, f, csky = 0) {
    const A = qcA(c, cw); A[2][2] -= csky / c.ms;
    const w = 2 * Math.PI * f, X = fresp(A, [0, 0, 0, c.kt / c.mu], [0, 0, 0, c.ct / c.mu], w), zs = cx(X.re[0], X.im[0]), zu = cx(X.re[1], X.im[1]);
    const fz = cmul(cx(c.kt, w * c.ct), csub(cx(1), zu));
    return { zs: cabs(zs), x: cabs(csub(zu, zs)), fz: cabs(fz), acc: w * w * cabs(zs) };
  }
  // the same from the closed-form transfer functions of 7.2: T(s) = kt + ct s, S(s) = cw s + kw
  function qcTF(c, cw, f) {
    const s = cx(0, 2 * Math.PI * f), s2 = cmul(s, s), T = cx(c.kt + 0 * s.re, c.ct * s.im), S = cx(c.kw, cw * s.im);
    const a = cadd(cadd(cx(c.mu * s2.re), cx((cw + c.ct) * s.re, (cw + c.ct) * s.im)), cx(c.kw + c.kt));
    const b = cadd(cadd(cx(c.ms * s2.re), cx(cw * s.re, cw * s.im)), cx(c.kw));
    const den = csub(cmul(a, b), cmul(S, S)), zs = cdiv(cmul(T, S), den), x = cdiv(cmul(cx(c.ms * s2.re), T), den), zu = cdiv(cmul(b, T), den);
    return { zs: cabs(zs), x: cabs(x), fz: cabs(cmul(T, csub(cx(1), zu))), acc: cabs(cmul(s2, zs)) };
  }
  // skyhook benchmark (7.5, 10.7), labelled "what a controlled damper could do", not GT3 hardware: the ideal coefficient for a
  // body-only damping ratio zeta (0.7, SKETCH: a common textbook choice), and the semi-active on/off limits from the model
  // damper's slopes at the wheel (SKETCH). The semi-active time run and LQR are not built: 10.7 gives no reference for the one
  // and leaves the other out.
  function skyhook(c, zeta = LAB.value('skyhookZeta')) {
    return { csky: 2 * zeta * Math.sqrt(c.kw * c.ms), cmin: c.mrd * c.mrd * c.cbh, cmax: c.mrd * c.mrd * c.crl, zeta };
  }
  // yaw-rate response r/delta of the linear bicycle at f Hz (gain 1/s, phase rad)
  function bicycleFreq(bk, f) { const X = fresp(bk.A, bk.B, null, 2 * Math.PI * f); return { gain: Math.hypot(X.re[1], X.im[1]), phase: Math.atan2(X.im[1], X.re[1]) }; }

  // paths for the driver: straight lines and arcs from (0, 0) heading +x, as points every ds metres
  function path(segments, ds = 0.25) {
    const x = [0], y = [0], s = [0];
    let h = 0;
    for (const g of segments) {
      if (g.line != null) { for (let d = ds; d <= g.line + 1e-9; d += ds) { x.push(x[x.length - 1] + ds * Math.cos(h)); y.push(y[y.length - 1] + ds * Math.sin(h)); s.push(s[s.length - 1] + ds); } }
      else if (g.arc) {
        const { R, angle } = g.arc, dir = g.arc.dir || 1, n = Math.round(R * angle / ds), da = angle / n * dir;
        for (let i = 0; i < n; i++) { const hm = h + da / 2; x.push(x[x.length - 1] + ds * Math.cos(hm)); y.push(y[y.length - 1] + ds * Math.sin(hm)); s.push(s[s.length - 1] + ds); h += da; }
      } else if (g.to) { // a straight line to a point (for the lane change)
        const [tx, ty] = g.to, x0 = x[x.length - 1], y0 = y[y.length - 1], L = Math.hypot(tx - x0, ty - y0), n = Math.max(1, Math.round(L / ds));
        for (let i = 1; i <= n; i++) { x.push(x0 + (tx - x0) * i / n); y.push(y0 + (ty - y0) * i / n); s.push(s[s.length - 1] + L / n); }
        h = Math.atan2(ty - y0, tx - x0);
      }
    }
    return { x, y, s, ds };
  }
  // pure pursuit with the linear car's steady steer (7.4): look-ahead l = max(V Tp, lmin); e = lateral offset of the path point
  // at that distance, in the car's frame (left positive); curvature 2 e / l^2; steer (L + K V^2) curvature.
  // Kept as 7.4's simple driver; the scenarios use the least-squares preview driver below (10.1).
  function previewDriver(P, S, pth, Tp = 1.0, lmin = 5) {
    let near = 0;
    return function steer(sim) {
      const X = sim.y[17], Y = sim.y[18], psi = sim.y[19], V = Math.max(Math.hypot(sim.y[14], sim.y[15]), 1);
      let best = Infinity;
      for (let i = near, end = Math.min(pth.x.length, near + 400); i < end; i++) { const d = (pth.x[i] - X) ** 2 + (pth.y[i] - Y) ** 2; if (d < best) { best = d; near = i; } }
      const ld = Math.max(V * Tp, lmin), target = pth.s[near] + ld;
      let j = near; while (j < pth.s.length - 1 && pth.s[j] < target) j++;
      const dx = pth.x[j] - X, dy = pth.y[j] - Y, e = -Math.sin(psi) * dx + Math.cos(psi) * dy, l2 = dx * dx + dy * dy;
      return (P.L + bicycle(P, S, V).K * V * V) * 2 * e / Math.max(l2, 1e-6);
    };
  }
  // the least-squares preview driver's model (10.1): the linear bicycle (3.2) at speed V plus the lateral position y and the
  // heading psi in a frame fixed at the car now (dy/dt = vy + V psi, dpsi/dt = r), held over dtp by the matrix exponential.
  // For t_k = k dtp, k = 1..Tp/dtp: the free response of y from [vy, r, 0, 0] (Fv vy + Fr r) and g, y per radian of held steer.
  function previewGains(P, S, V, Tp = 0.4, dtp = 0.02) {
    const bk = bicycle(P, S, V), M = zeros(5);
    for (let i = 0; i < 2; i++) { M[i][0] = bk.A[i][0] * dtp; M[i][1] = bk.A[i][1] * dtp; M[i][4] = bk.B[i] * dtp; }
    M[2][0] = dtp; M[2][3] = V * dtp; M[3][1] = dtp;
    const E = expm(M), Ad = E.slice(0, 4).map(row => row.slice(0, 4)), Bd = E.slice(0, 4).map(row => row[4]), N = Math.max(1, Math.round(Tp / dtp));
    const Fv = new Float64Array(N), Fr = new Float64Array(N), g = new Float64Array(N), tk = new Float64Array(N);
    let Phi = identity(4), gam = [0, 0, 0, 0], gg = 0;
    for (let k = 0; k < N; k++) {
      gam = matvec(Ad, gam).map((x, i) => x + Bd[i]); Phi = mul(Ad, Phi);
      Fv[k] = Phi[2][0]; Fr[k] = Phi[2][1]; g[k] = gam[2]; tk[k] = (k + 1) * dtp; gg += g[k] * g[k];
    }
    return { V, Fv, Fr, g, gg, tk };
  }
  // the least-squares preview driver (10.1): the steer held over the preview window that best fits the path's lateral position
  // at x = V t_k in the car's frame: delta = sum (e_k - y_free,k) g_k / sum g_k^2, clipped to +/-dmax road-wheel angle, no delay.
  // Tp 0.4 s and dtp 0.02 s are REPRESENTATIVE (10.1). Gains cached per 0.5 m/s, as the reference script.
  // The path ahead is read as monotone in the car's x (a running maximum), true for turns under about 60 deg in the window.
  function lsDriver(P, S, pth, Tp = 0.4, dtp = 0.02, dmax = 25 * DEG) {
    const cache = new Map(), n = pth.x.length, ds = pth.ds || 0.25;
    let near = 0;
    const steer = function (sim) {
      const X = sim.y[17], Y = sim.y[18], psi = sim.y[19], vy = sim.y[15], r = sim.y[16], V = Math.max(Math.hypot(sim.y[14], vy), 5), key = Math.round(V * 2) / 2;
      let gn = cache.get(key);
      if (!gn) cache.set(key, gn = previewGains(P, S, key, Tp, dtp));
      let best = Infinity;
      for (let i = near, end = Math.min(n, near + 200); i < end; i++) { const d = (pth.x[i] - X) ** 2 + (pth.y[i] - Y) ** 2; if (d < best) { best = d; near = i; } }
      const N = gn.g.length, j1 = Math.min(n, near + Math.floor((V * gn.tk[N - 1] + 10) / ds) + 2), c = Math.cos(psi), sn = Math.sin(psi);
      const lx = i => c * (pth.x[i] - X) + sn * (pth.y[i] - Y), ly = i => -sn * (pth.x[i] - X) + c * (pth.y[i] - Y);
      let j = near, xa = lx(j), ya = ly(j), xb = xa, num = 0;
      for (let k = 0; k < N; k++) {
        const xq = V * gn.tk[k]; // linear interpolation on the running maximum of x, held flat outside the points (as np.interp)
        while (j + 1 < j1 && (xb = Math.max(xa, lx(j + 1))) <= xq) { j++; xa = xb; ya = ly(j); }
        const target = xq < xa || j + 1 >= j1 ? ya : ya + (ly(j + 1) - ya) * (xq - xa) / (xb - xa);
        num += (target - gn.Fv[k] * vy - gn.Fr[k] * r) * gn.g[k];
      }
      return Math.min(dmax, Math.max(-dmax, num / gn.gg));
    };
    steer.near = () => near;
    return steer;
  }

  // ======================================================================================================
  // Section 6: the scenario catalogue as data, and one runner. A scenario's road, steer and pedal inputs are data; the
  // runner turns them into input functions. Speeds in m/s, distances in m. "SKETCH" marks a catalogue input with no source:
  // research 10.5 keeps the builder's values for those, as catalogue choices, not physics.
  // ======================================================================================================
  const LAB = table('lab', {
    sampleRate: { v: 60, unit: '1/s', status: 'SOURCED', source: '_team/dynamics-research.md section 6: output sampled every 1/60 s', ref: '6' },
    verdictBand: { v: 0.02, unit: '', status: 'SKETCH', ref: '10.5' }, // front minus rear axle grip use below this reads "neutral"; kept by 10.5
    kv: { v: 2, unit: '1/s', status: 'REPRESENTATIVE', how: 'proportional speed control, section 7.4', ref: '7.4' },
    skyhookZeta: { v: 0.7, unit: '', status: 'SKETCH', ref: '10.7' }, // body-only damping ratio of the ideal skyhook benchmark
  });
  const HS = (h, Lb, s0) => ['hs', h, Lb, s0];
  const SCENARIOS = {
    R1: { title: 'Single-wheel bump', V: 20, T: 1.2, dt: 1e-4, roads: { FL: HS(0.025, 1.0, 5), RL: HS(0.025, 1.0, 5) } },
    R2: { title: 'Two-wheel bump', V: 20, T: 1.2, dt: 1e-4, roads: { FL: HS(0.025, 1.0, 5), FR: HS(0.025, 1.0, 5), RL: HS(0.025, 1.0, 5), RR: HS(0.025, 1.0, 5) } },
    R3: { title: 'Kerb strike, one side', V: 30, T: 1.0, dt: 1e-4, roads: { FL: HS(0.04, 0.4, 5), RL: HS(0.04, 0.4, 5) } },
    R4: { title: 'Tall kerb with bump rubber', V: 20, T: 1.2, dt: 1e-4, roads: { FL: HS(0.07, 0.8, 5), RL: HS(0.07, 0.8, 5) } },
    R5a: { title: 'Washboard at the body frequency', V: 20, T: 3, dt: 1e-4, roads: { all: ['sinT', 0.003, 'body'] } },
    R5b: { title: 'Washboard at the wheel-hop frequency', V: 20, T: 3, dt: 1e-4, roads: { all: ['sinT', 0.003, 'hop'] } },
    // R6: two runs, crest and dip, each from equilibrium (10.5)
    R6a: { title: 'Crest', V: 50, T: 1.5, dt: 1e-3, roads: { all: HS(0.08, 30, 20) } },
    R6b: { title: 'Dip', V: 50, T: 1.5, dt: 1e-3, roads: { all: HS(-0.08, 30, 20) } },
    H3: { title: 'Step steer (ISO 7401 style)', V: 100 / 3.6, T: 3, dt: 1e-3, steer: { ramp: { to: 'iso7401', start: 0.5, tr: 0.1 } } },
    H4: { title: 'Bump mid-corner', V: null, T: 1.0, dt: 1e-3, corner: { R: 80, ay: 12, settle: 3 }, roads: { FR: ['hsAfter', 0.025, 1.0, 0.1] } }, // bump 0.1 s after the start: SKETCH, kept by 10.5 (the 3 s settle reaches steady state first)
    H5: { title: 'Trail braking into a corner', V: 160 / 3.6, T: 5, dt: 1e-3, brake: { lock: true, start: 0.2, tr: 0.15 },
      trigger: { below: 120 / 3.6, steer: { R: 80, tr: 1.5 }, release: 1.5 } }, // steer ramp 1.5 s: SKETCH, kept by 10.5 (it equals the brake release time)
    H7a: { title: 'Power-on in a steady corner', V: null, T: 1.5, dt: 1e-3, corner: { R: 80, ay: 12, settle: 3 }, throttle: { step: { to: 1, start: 0.2 } } },
    H7b: { title: 'Lift-off in a steady corner', V: null, T: 1.5, dt: 1e-3, corner: { R: 80, ay: 12, settle: 3 }, rearForce: { step: { toG: -0.15, start: 0.2 } } },
    H8a: { title: 'Slalom, 0.5 Hz', V: 100 / 3.6, T: 6, dt: 1e-3, steer: { sine: { A: 1 * DEG, f: 0.5 } } },
    H8b: { title: 'Slalom, 1.0 Hz', V: 100 / 3.6, T: 6, dt: 1e-3, steer: { sine: { A: 1 * DEG, f: 1.0 } } },
    B1: { title: 'Straight-line braking', V: 250 / 3.6, T: 2.5, dt: 1e-3, brake: { lock: true, start: 0.2, tr: 0.15 } },
    B2: { title: 'Braking over a bump', V: 150 / 3.6, T: 1.5, dt: 1e-4, brake: { lock: 0.9, start: 0.1, tr: 0.15 }, roads: { FL: ['hsAfter', 0.02, 0.6, 0.6], FR: ['hsAfter', 0.02, 0.6, 0.6] } }, // 0.9 of the lock demand and the bump at 0.6 s: SKETCH, kept by 10.5
    // (0.9 is below the lock limit, so a lock can come only from the bump's load dip)
    B3: { title: 'Squat', V: 60 / 3.6, T: 2, dt: 1e-3, throttle: { step: { to: 1, start: 0.2 } } },
    // driver-led: the least-squares preview driver of 10.1 unless type 'pursuit' (7.4's pure pursuit, Tp 1.0 s, lmin 5 m)
    // H1 (10.4): on the 80 m circle from the quasi-steady state at ay 2, the speed raised so ay rises 0.25 m/s^2 per second (SKETCH,
    // 10.4) with its feedforward, to ay 12 at 40 s; the least-squares driver holds the radius (pure pursuit let it drift to 80.6 m)
    H1: { title: 'Skidpad, speed raised slowly', V: null, T: 40, dt: 1e-3, corner: { R: 80, ay: 2, settle: 0 }, driver: { path: [{ arc: { R: 80, angle: 6 * Math.PI } }] }, speed: { skidpad: { R: 80, ay0: 2, rate: 0.25 } } },
    // H6 (10.3): a braking curve to 120 km/h at the arc with feedforward, a_plan = 0.9 x the lock-limited deceleration at 120 km/h
    // (the 0.9 margin is SKETCH), 120 km/h to the apex, then the throttle from 0 to 1 over 2.5 s (SKETCH; ramp 0 = a step,
    // null = hold 120 km/h to the end). No traction control (10.3). The run stops at 15 deg body slip (a spin) or 40 m before the path's end
    H6: { title: 'Corner entry, mid and exit', V: 250 / 3.6, T: 12, dt: 1e-3, driver: { path: [{ line: 200 }, { arc: { R: 80, angle: Math.PI / 2 } }, { line: 200 }] },
      speed: { corner: { from: 250 / 3.6, to: 120 / 3.6, arcStart: 200, apex: 200 + 80 * Math.PI / 4, margin: 0.9, ramp: 2.5 } }, stop: { beta: 15 * DEG, dist: 360 + 40 * Math.PI } },
    // H9 (10.2): the mirrored track, the cosine reference path and the least-squares driver; speed held (SKETCH, the standard's
    // own procedure is UNCONFIRMED). Start 20 m before the track; stop past 66 m or when the body slip passes 20 deg (as the script)
    H9: { title: 'Lane change (ISO 3888-2:2011 track)', V: 80 / 3.6, T: 12, dt: 1e-3, lane: { W: 2.04, offset: 1 }, driver: { lane: true, Tp: 0.4, dtp: 0.02 },
      start: { X: -20 }, stop: { X: 66, beta: 20 * DEG } },
  };
  // the body outline for the lane-change pass criterion (10.2): length and width SOURCED (WO8b), overhangs a design choice
  const BODY = table('body', {
    length: { v: 4.7, unit: 'm', status: 'SOURCED', source: WO8B + ': median GT3 length', ref: '10.2' },
    width: { v: 2.04, unit: 'm', status: 'SOURCED', source: WO8B, ref: '10.2' },
    overhangF: { v: 0.95, unit: 'm', status: 'SKETCH', ref: '10.2' }, overhangR: { v: 1.05, unit: 'm', status: 'SKETCH', ref: '10.2' },
  });
  // outline points from the CG, as the reference script: 11 along each side, 5 across each end
  function bodyOutline(P, B = BODY.values(), D = derived(P)) {
    const front = D.a + B.overhangF, rear = D.b + B.overhangR, hw = B.width / 2, points = [];
    for (let i = 0; i <= 10; i++) { const x = -rear + (front + rear) * i / 10; points.push([x, -hw], [x, hw]); }
    for (const x of [-rear, front]) for (let i = 0; i <= 4; i++) points.push([x, -hw + hw * i / 2]);
    return { front, rear, halfWidth: hw, points };
  }
  // the ISO 3888-2:2011 Table 1 track for a car of width W (H9, 10.2): sections 12, 13.5, 11, 12.5, 12 m; widths
  // 1.1 W + 0.25, W + 1 and max(3, 1.3 W + 0.25). The offset is the gap between section 1's left edge and section 3's right
  // edge, so section 3 lies to the left (Figures 1 and 3, SOURCED in 10.2). Section 5 on section 1's centreline: SKETCH.
  // The reference path joins the centrelines with cosine transitions (10.2), points every 0.25 m in x from -60 to 140 m.
  function laneChange(W = BODY.value('width'), offset = 1) {
    const w1 = 1.1 * W + 0.25, w3 = W + 1, w5 = Math.max(3, 1.3 * W + 0.25), y3 = w1 / 2 + offset + w3 / 2, x = [], y = [], s = [];
    for (let i = 0; i <= 800; i++) {
      const px = -60 + 0.25 * i, u1 = Math.min(1, Math.max(0, (px - 12) / 13.5)), u2 = Math.min(1, Math.max(0, (px - 36.5) / 12.5));
      x.push(px); y.push(px < 30.5 ? y3 * (1 - Math.cos(Math.PI * u1)) / 2 : y3 * (1 + Math.cos(Math.PI * u2)) / 2);
      s.push(i ? s[i - 1] + Math.hypot(0.25, y[i] - y[i - 1]) : 0);
    }
    return { sections: [{ x0: 0, x1: 12, y: 0, w: w1 }, { x0: 25.5, x1: 36.5, y: y3, w: w3 }, { x0: 49, x1: 61, y: 0, w: w5 }], W, y3, path: { x, y, s, ds: 0.25 } };
  }
  // the 10.2 margin: least distance from the body outline to a section's edges while that part of the body is inside the
  // section's x range (negative = a cone hit). m holds the running minimum per section; a section never reached stays Infinity.
  function laneMargin(lane, body, X, Y, psi, m) {
    const c = Math.cos(psi), sn = Math.sin(psi);
    for (const [px, py] of body.points) {
      const wx = X + c * px - sn * py, wy = Y + sn * px + c * py;
      for (let k = 0; k < 3; k++) { const q = lane.sections[k]; if (wx >= q.x0 && wx <= q.x1) m[k] = Math.min(m[k], q.y + q.w / 2 - wy, wy - (q.y - q.w / 2)); }
    }
  }
  // the steady-state steer for radius R at speed V on the linear car (3.2): delta = (L + K V^2) / R
  const steerForR = (P, S, V, R) => (P.L + bicycle(P, S, V).K * V * V) / R;
  // run a scenario: id or spec, on { P, S }; returns samples at the lab's rate and summary metrics
  function run(scn, ps = { P: GT3.values(), S: SETUP.values() }, opts = {}) {
    const sc = typeof scn === 'string' ? SCENARIOS[scn] : scn, { P, S } = ps, D = derived(P), m = P.mass;
    if (!sc) throw new Error(`dyn.run: no scenario ${scn}`);
    const dt = opts.dt || sc.dt, T = opts.T || sc.T, every = opts.every || Math.max(1, Math.round(1 / LAB.value('sampleRate') / dt));
    let V = sc.V, sim, steer0 = 0, t0 = 0;
    if (sc.corner) { // start on the circle from the quasi-steady solution, then settle with that steer
      V = Math.sqrt(sc.corner.ay * sc.corner.R);
      const sp = skidpad(P, S, sc.corner.R, V);
      if (!sp) throw new Error(`dyn.run ${scn}: no steady corner`);
      sim = makeSim(P, S, V, D); sim.y[14] = V * Math.cos(sp.u[1]); sim.y[15] = V * Math.sin(sp.u[1]); sim.y[16] = V / sc.corner.R;
      steer0 = sp.u[0]; sim.inputs.hold = V; sim.inputs.steer = () => steer0;
      for (let i = 0, n = Math.round((opts.settle != null ? opts.settle : sc.corner.settle) / 1e-3); i < n; i++) sim.step(1e-3);
      t0 = sim.t;
    } else { sim = makeSim(P, S, V, D); sim.inputs.hold = V; }
    if (sc.start && sc.start.X != null) sim.y[17] = sc.start.X;
    const ev = t => t - t0, ramp = (t, start, tr) => Math.min(1, Math.max(0, (ev(t) - start) / tr));
    // roads
    const bodyHop = qcStatic(corner(P, 'F', D), P.mrsF), wheels = { FL: [0], FR: [1], RL: [2], RR: [3], all: [0, 1, 2, 3] };
    for (const [k, spec] of Object.entries(sc.roads || {})) for (const i of wheels[k]) {
      if (spec[0] === 'hs') { const [, h, Lb, s0] = spec; sim.road(i, s => (s >= s0 && s <= s0 + Lb ? [h * Math.sin(Math.PI * (s - s0) / Lb), h * Math.PI / Lb * Math.cos(Math.PI * (s - s0) / Lb)] : [0, 0])); }
      else if (spec[0] === 'hsAfter') { const [, h, Lb, tb] = spec, s0 = sim.y[20] + tb * V, off = i < 2 ? 0 : 0; sim.road(i, s => (s >= s0 + off && s <= s0 + off + Lb ? [h * Math.sin(Math.PI * (s - s0 - off) / Lb), h * Math.PI / Lb * Math.cos(Math.PI * (s - s0 - off) / Lb)] : [0, 0])); }
      else if (spec[0] === 'sinT') { const f = spec[2] === 'body' ? bodyHop.body : spec[2] === 'hop' ? bodyHop.hop : spec[2], w = 2 * Math.PI * f; sim.ex.roads[i] = t => [spec[1] * Math.sin(w * ev(t)), spec[1] * w * Math.cos(w * ev(t))]; }
    }
    // steer
    if (sc.steer && sc.steer.ramp) {
      const r = sc.steer.ramp, to = r.to === 'iso7401' ? 4 * (P.L + bicycle(P, S, V).K * V * V) / (V * V) : r.to;
      sim.inputs.steer = t => steer0 + to * ramp(t, r.start, r.tr);
    } else if (sc.steer && sc.steer.sine) { const { A, f } = sc.steer.sine; sim.inputs.steer = t => A * Math.sin(2 * Math.PI * f * ev(t)); }
    // pedals: brake demand up to the front-lock limit (from the quasi-steady braking solver at the start speed), throttle, rear force
    let lockF = 0;
    if (sc.brake) { const bl = brakeLimit(P, S, V, D).withBias(S.brakeBias); lockF = m * bl.decel * (sc.brake.lock === true ? 1 : sc.brake.lock); sim.inputs.hold = null; }
    // driver and speed profiles (7.4, 10.1)
    const trig = { at: null, apex: null };
    let drv = null, held = steer0, lane = null;
    if (sc.driver) {
      lane = sc.lane ? { ...laneChange(sc.lane.W, sc.lane.offset), body: bodyOutline(P, { ...BODY.values(), width: sc.lane.W }, D), margins: [Infinity, Infinity, Infinity], peakAy: 0, peakSteer: 0 } : null;
      const pth = lane ? lane.path : path(sc.driver.path);
      drv = sc.driver.type === 'pursuit' ? previewDriver(P, S, pth, sc.driver.Tp || 1.0, 5) : lsDriver(P, S, pth, sc.driver.Tp || 0.4, sc.driver.dtp || 0.02);
      sim.inputs.steer = () => held;
    }
    if (sc.speed && sc.speed.skidpad) { // ay = ay0 + rate t at radius R, with the feedforward of the speed's own rate (10.1, 10.4)
      const k = sc.speed.skidpad;
      sim.inputs.hold = t => { const v = Math.sqrt((k.ay0 + k.rate * ev(t)) * k.R); return [v, k.rate * k.R / (2 * v)]; };
    }
    const corner3 = sc.speed && sc.speed.corner;
    if (corner3) { // 10.3: V_t(s) = min(V0, sqrt(V1^2 + 2 a_plan (s_arc - s))) with the feedforward -a_plan, then V1, then the throttle ramp
      const k = corner3, aPlan = k.margin * brakeLimit(P, S, k.to, D).withBias(S.brakeBias).decel;
      sim.inputs.hold = (t, s) => {
        if (trig.apex != null && k.ramp != null) return null; // past the apex: the throttle input below
        if (s >= k.arcStart) return k.to;
        const v = Math.sqrt(k.to * k.to + 2 * aPlan * (k.arcStart - s));
        return v >= k.from ? k.from : [v, -aPlan];
      };
      sim.inputs.throttle = t => (trig.apex == null ? 0 : k.ramp > 0 ? Math.min(1, (t - trig.apex) / k.ramp) : 1);
    }
    if (sc.brake) sim.inputs.brake = t => { const b = lockF * ramp(t, sc.brake.start, sc.brake.tr); return trig.at == null || !sc.trigger ? b : b * Math.max(0, 1 - (t - trig.at) / sc.trigger.release); };
    if (sc.throttle) { sim.inputs.hold = null; const st = sc.throttle.step; sim.inputs.throttle = t => (ev(t) >= st.start ? st.to : 0); if (sc.corner) sim.inputs.brake = () => 0; }
    if (sc.rearForce) { sim.inputs.hold = null; const st = sc.rearForce.step; sim.inputs.rearForce = t => (ev(t) >= st.start ? st.toG * m * G : 0); }
    if (sc.trigger && sc.trigger.steer) {
      const dR = steerForR(P, S, sc.trigger.below, sc.trigger.steer.R), tr = sc.trigger.steer.tr;
      sim.inputs.steer = t => (trig.at == null ? 0 : dR * Math.min(1, (t - trig.at) / tr));
    }
    // run
    const samples = [], n = Math.round(T / dt), ms = D.ms;
    const st0 = quasiLoads(P, S, 0, 0, 0, P.karbF, P.karbR, D).Fz;
    // the balance verdict comes from the sample where an axle works hardest: each axle's NET lateral force over its peak force
    // (opposing toe forces on a straight cancel), front against rear (the script's verdict at the limit, 3.3)
    let peak = { lateralF: 0, lateralR: 0, longitudinal: 0 }, use = null, stoppedBy = null;
    for (let i = 0; i <= n; i++) {
      if (sc.trigger && trig.at == null && sim.y[14] < sc.trigger.below) trig.at = sim.t;
      if (corner3 && trig.apex == null && sim.y[20] >= corner3.apex) trig.apex = sim.t;
      if (lane) {
        laneMargin(lane, lane.body, sim.y[17], sim.y[18], sim.y[19], lane.margins);
        if (sim.y[17] >= 0 && sim.y[17] <= 61) { lane.peakAy = Math.max(lane.peakAy, Math.abs(sim.last.ay)); lane.peakSteer = Math.max(lane.peakSteer, Math.abs(held)); }
      }
      if (sc.stop) stoppedBy = sc.stop.X != null && sim.y[17] > sc.stop.X ? 'X' : sc.stop.dist != null && sim.y[20] > sc.stop.dist ? 'dist'
        : sc.stop.beta != null && Math.abs(Math.atan2(sim.y[15], sim.y[14])) > sc.stop.beta ? 'beta' : null;
      if (i % every === 0 || stoppedBy) {
        const s = sim.sample(); s.t = ev(s.t); samples.push(s);
        const w = s.wheels;
        peak.lateralF = Math.max(peak.lateralF, Math.abs(w[1].load - w[0].load) / 2); peak.lateralR = Math.max(peak.lateralR, Math.abs(w[3].load - w[2].load) / 2);
        peak.longitudinal = Math.max(peak.longitudinal, Math.abs((w[0].load + w[1].load) - (st0[0] + st0[1])) / 2);
        if (w[0].fyMax + w[1].fyMax > 0 && w[2].fyMax + w[3].fyMax > 0) {
          const f = Math.abs(w[0].fy + w[1].fy) / (w[0].fyMax + w[1].fyMax), r = Math.abs(w[2].fy + w[3].fy) / (w[2].fyMax + w[3].fyMax);
          if (!use || Math.max(f, r) > Math.max(use[0], use[1])) use = [f, r];
        }
      }
      if (stoppedBy) break;
      if (drv) held = drv(sim);
      if (i < n) sim.step(dt);
    }
    if (lane) { const k = lane.margins.indexOf(Math.min(...lane.margins)); Object.assign(lane, { least: lane.margins[k], tightest: 2 * k + 1, pass: lane.margins.every(x => Number.isFinite(x) && x >= 0) }); }
    const band = LAB.value('verdictBand'), bk = bicycle(P, S, Math.max(V, 5), D);
    const balance = !use || !(sc.steer || sc.corner || sc.trigger || sc.driver) ? null : use[0] - use[1];
    return {
      id: typeof scn === 'string' ? scn : sc.title, title: sc.title, samples,
      summary: {
        // the car's linear understeer gradient at the scenario's speed (3.2): static axle weights, so the bars and other
        // load-transfer settings don't move it. A property of the car, not this run's balance: read verdict and balance for that.
        linearUndersteerGradient: bk.K, linearUndersteerDegPerG: bk.K * G / DEG,
        // this run's balance, from the nonlinear tyres: front minus rear axle use at the peak sample, so any setting can move it.
        // Only a turning car has a balance to judge; on a straight, bump steer through the toe would read as one.
        balance, verdict: balance == null ? null : balance > band ? 'understeer' : balance < -band ? 'oversteer' : 'neutral', axleUse: use,
        peakLoadTransfer: peak, lane, stoppedBy, finite: samples.every(s => Number.isFinite(s.speed) && s.wheels.every(w => Number.isFinite(w.load) && Number.isFinite(w.travel))),
      },
    };
  }

  // ======================================================================================================
  // Section 11: the lab's own car, its settings, the broken setups and the corners they are read on (12f). GT3 and SETUP stay
  // section 4's, so sections 1 to 10 keep their numbers. LAB_P and LAB_SETUP hold only what the lab car changes; labCar() is
  // the whole set, as the reference script's LAB_P and LAB_SETUP.
  // ======================================================================================================
  const LAB_P = table('LAB_P', {
    // a calibration, not a measurement: the front grip scale (lateral and longitudinal) that makes the reference neutral on the
    // steady corner (bisection 1.122917, rounded); it also raises the limit on R 80 m to 18.27 m/s^2
    LMUF: { v: 1.123, unit: '', status: 'SKETCH', ref: '11.1' },
    pPy3: { v: 0, unit: '', status: 'SKETCH', ref: '11.3' }, pPx3: { v: 0, unit: '', status: 'SKETCH', ref: '11.3' }, // a design choice: the grip peak at the 200 kPa hot target
    pPx4: { v: -2, unit: '', status: 'REPRESENTATIVE', how: 'as pPy4: same sign and order as a measured FSAE slick (PPY4 -1.7279, PPX4 -4.727)', ref: '11.3' },
    pKx1: { v: 20, unit: 'per unit load', status: 'REPRESENTATIVE', how: 'longitudinal slip stiffness per unit load; the measured FSAE slick has 16.405', ref: '11.4' },
    rw: { v: 0.34, unit: 'm', status: 'REPRESENTATIVE', how: 'loaded rolling radius of a GT3 rear tyre about 0.71 m across (the diameter is UNCONFIRMED)', ref: '11.4' },
    lockPerFace: { v: 0.07, unit: 'per friction face', status: 'REPRESENTATIVE', how: "torque bias ratio 2.45 at 6 faces, the paper's 60 deg drive ramp example", ref: '11.4' },
  });
  const LAB_SETUP = table('LAB_SETUP', {
    dynHeights: { v: 1, unit: 'switch, 1 = on', status: 'STANDARD', ref: '11.1' }, // aero at the steady dynamic ride heights in the quasi-steady solver, as the 7-DOF car runs
    diffPreload: { v: 50, unit: 'N m', status: 'SKETCH', ref: '11.4' }, diffFaces: { v: 4, unit: 'friction faces', status: 'SKETCH', ref: '11.4' },
  });
  const labCar = () => ({ P: { ...GT3.values(), ...LAB_P.values() }, S: { ...SETUP.values(), ...LAB_SETUP.values() } });
  // a change on a parameter set, as the reference script's lab_apply: arbF, arbR, springF and springR are factors on the bar and
  // spring rates; every other key is a setup value. Returns new { P, S }.
  function labApply(ps, change) {
    const P = { ...ps.P }, S = { ...ps.S };
    for (const [k, v] of Object.entries(change)) {
      if (k === 'arbF' || k === 'arbR') P['karb' + k.slice(-1)] = ps.P['karb' + k.slice(-1)] * v;
      else if (k === 'springF' || k === 'springR') P['ks' + k.slice(-1)] = ps.P['ks' + k.slice(-1)] * v;
      else S[k] = v;
    }
    return { P, S };
  }
  // the lab's own settings, kept off SETTINGS so section 5's map stays as it was: v from 0 to 1, as SETTINGS. For labCar():
  // the diff needs its rw, pKx1 and lockPerFace. Faces stay at 4 (11.4).
  const LAB_SETTINGS = [
    setting({ id: 'diffPreload', label: 'Diff preload', unit: 'N m', range: [0, 300], status: 'REPRESENTATIVE', ref: '11.4',
      how: "the paper's examples use 80 and 300 N m; no iRacing manual prints a number", apply: (p, v) => withS(p, { diffPreload: lerp(0, 300, v) }) }),
    // 11.5 replaces 10.6's "leave out": shown in the tall-kerb situation (R4) only; a linear rubber, real ones are progressive
    setting({ id: 'bumpGapF', label: 'Front bump rubber gap', unit: 'm of wheel travel from static', range: [0, 0.05], status: 'REPRESENTATIVE', ref: '11.5',
      how: 'no manual prints a gap; 0 to 50 mm of wheel travel, 0 to 42.5 mm at the damper', apply: (p, v) => withP(p, { gbsF: lerp(0, 0.05, v) }) }),
  ];
  // front minus rear axle use on the steady circle (11.1), from the quasi-steady solver, and the solution; null if it fails
  function steadyBalance(ps, ay = 12, R = 80) {
    const sol = skidpad(ps.P, ps.S, R, Math.sqrt(ay * R));
    return sol ? { balance: sol.axleUsed[0] - sol.axleUsed[1], front: sol.axleUsed[0], rear: sol.axleUsed[1], steer: sol.u[0], beta: sol.u[1], sol } : null;
  }
  // each axle as one tyre (11.1): hypot(sum Fx / sum Dx, sum Fy / sum Fy,max), forces signed, so the rear toe-in pair cancels.
  // With no Fx it is the steady corner's axle use; under braking or drive it says which axle is nearer its friction ellipse,
  // the end that lets go first. t: a sim's tyre outputs (sim.tyre). Returns [front, rear].
  function axleUse(t, out = [0, 0]) {
    for (let a = 0; a < 2; a++) {
      const i = 2 * a, j = i + 1;
      out[a] = Math.hypot((t.fx[i] + t.fx[j]) / Math.max(t.Dx[i] + t.Dx[j], 1), (t.fy[i] + t.fy[j]) / Math.max(t.fymax[i] + t.fymax[j], 1));
    }
    return out;
  }
  // the verdict on a change in balance (11.1): band 0.02, as the scenarios
  const labVerdict = (d, band = LAB.value('verdictBand')) => (d == null || d !== d ? null : d > band ? 'understeer' : d < -band ? 'oversteer' : 'neutral');
  // the lab corner (11.1, SKETCH): a straight Ls0, an entry clothoid (curvature 0 to 1/R over Le), an arc of radius R, an exit
  // clothoid (1/R to 0 over Lx) and a straight Ls1, a 90 deg left. The apex is the middle of the arc. Points every ds m, the
  // heading integrated by the trapezoid rule, as the script; marks gives where each part starts.
  function labPath(R = 80, Le = 50, Lx = 60, Ls0 = 250, Ls1 = 150, ds = 0.25) {
    const La = R * Math.PI / 2 - (Le + Lx) / 2, mk = { entry: Ls0, arc: Ls0 + Le, apex: Ls0 + Le + La / 2, arcEnd: Ls0 + Le + La, out: Ls0 + Le + La + Lx, La };
    const n = Math.round((mk.out + Ls1) / ds) + 1, s = new Float64Array(n), k = new Float64Array(n), x = new Float64Array(n), y = new Float64Array(n);
    const xp = [0, mk.entry, mk.arc, mk.arcEnd, mk.out, (n - 1) * ds], fp = [0, 0, 1 / R, 1 / R, 0, 0];
    for (let i = 0, g = 0; i < n; i++) { // np.interp
      s[i] = i * ds;
      while (g < 4 && s[i] > xp[g + 1]) g++;
      k[i] = s[i] === xp[g + 1] ? fp[g + 1] : fp[g] + (fp[g + 1] - fp[g]) / (xp[g + 1] - xp[g]) * (s[i] - xp[g]);
    }
    let h = 0;
    for (let i = 1; i < n; i++) { const h1 = h + (k[i] + k[i - 1]) / 2 * ds, hm = (h + h1) / 2; x[i] = x[i - 1] + ds * Math.cos(hm); y[i] = y[i - 1] + ds * Math.sin(hm); h = h1; }
    return { x, y, s, k, ds, marks: mk };
  }
  // the lab speed plan (11.1): Vmid = sqrt(ayMid R) from the arc start to the apex; before it, trail braking on the entry
  // clothoid, ax = a_b sqrt(1 - (V^2 k / ayMid)^2) (an ellipse), integrated back from the arc start, and straight braking at a_b.
  // a_b = 0.9 x the reference car's lock-limited deceleration at Vmid, fixed, so a brake-bias change cannot move the plan.
  function labSpeed(pth, V0, ayMid, R) {
    const ref = labCar(), Vmid = Math.sqrt(ayMid * R), ab = 0.9 * brakeLimit(ref.P, ref.S, Vmid).withBias(ref.S.brakeBias).decel;
    const { s, k, marks } = pth, n = s.length, V2 = new Float64Array(n).fill(V0 * V0), V = new Float64Array(n), dVds = new Float64Array(n);
    let i0 = 0; while (i0 < n && s[i0] < marks.arc) i0++;
    for (let i = i0; i < n; i++) V2[i] = Vmid * Vmid;
    for (let i = i0; i > 0; i--) V2[i - 1] = Math.min(V0 * V0, V2[i] + 2 * ab * Math.sqrt(Math.max(0, 1 - (V2[i] * k[i] / ayMid) ** 2)) * (s[i] - s[i - 1]));
    for (let i = 0; i < n; i++) V[i] = Math.sqrt(V2[i]);
    for (let i = 0; i < n; i++) dVds[i] = i === 0 ? (V[1] - V[0]) / (s[1] - s[0]) : i === n - 1 ? (V[i] - V[i - 1]) / (s[i] - s[i - 1]) : (V[i + 1] - V[i - 1]) / (s[i + 1] - s[i - 1]); // np.gradient
    return { V, dVds, ab, Vmid };
  }
  const LAB_CORNERS = Object.freeze({
    corner: Object.freeze({ title: 'Lab corner: 90 deg left, R 80 m', R: 80, V0: 200 / 3.6, Le: 50, Lx: 60 }),
    // the throttle-out situation: the manuals put the diff's effect in slow corners (11.1, 11.4)
    hairpin: Object.freeze({ title: 'Hairpin: R 30 m', R: 30, V0: 150 / 3.6, Le: 25, Lx: 30 }),
  });
  const PHASES = ['entry', 'mid', 'exit'];
  // drive a lab corner (11.1) on the 7-DOF car: the least-squares preview driver (10.1) and the speed plan to the apex, then the
  // throttle from 0 to 1 over opts.ramp s (2.5; 0.5 is the aggressive replay of 11.4). Phases by the path station: entry is the
  // whole entry clothoid, mid from 10 m into the arc to the apex (none on the hairpin, its arc is too short), exit from the apex
  // to the middle of the exit clothoid. Each phase is the mean, over every step in it, of front minus rear axleUse. Stops at
  // 15 deg body slip (a spin) or 40 m past the exit clothoid. Samples at the lab's rate carry the station and axleUse.
  function labRun(ps = labCar(), opts = {}) {
    const c = typeof opts.corner === 'object' ? opts.corner : LAB_CORNERS[opts.corner || 'corner'];
    if (!c) throw new Error(`dyn.labRun: no corner ${opts.corner}`);
    const ramp = opts.ramp != null ? opts.ramp : 2.5, ayMid = opts.ayMid || 12, dt = opts.dt || 1e-3, T = opts.T || 40;
    const { P, S } = ps, D = derived(P), pth = labPath(c.R, c.Le, c.Lx), mk = pth.marks, sa = pth.s, plan = labSpeed(pth, c.V0, ayMid, c.R);
    const sim = makeSim(P, S, c.V0, D), drv = lsDriver(P, S, pth, opts.Tp || 0.4, 0.02);
    let held = 0, tApex = null;
    sim.inputs.steer = () => held;
    sim.inputs.hold = () => { if (tApex != null) return null; const i = drv.near(); return [plan.V[i], plan.V[i] * plan.dVds[i]]; };
    sim.inputs.throttle = t => (tApex == null ? 0 : ramp > 0 ? Math.min(1, (t - tApex) / ramp) : 1);
    const ph = { entry: [mk.entry, mk.arc], mid: [mk.arc + 10, mk.apex], exit: [mk.apex, (mk.arcEnd + mk.out) / 2] };
    const acc = { entry: [0, 0, 0, 0, 0], mid: [0, 0, 0, 0, 0], exit: [0, 0, 0, 0, 0] }, err = { entry: 0, mid: 0, exit: 0 }, u = [0, 0], samples = [];
    const every = Math.max(1, Math.round(1 / LAB.value('sampleRate') / dt)), n = Math.round(T / dt);
    let j = 0, beta = 0, vApex = null, vOut = null, rear = 0, stoppedBy = null;
    for (let i = 0; i <= n; i++) {
      const y = sim.y;
      let best = Infinity, jb = j;
      for (let q = j, e = Math.min(sa.length, j + 400); q < e; q++) { const d = (pth.x[q] - y[17]) ** 2 + (pth.y[q] - y[18]) ** 2; if (d < best) { best = d; jb = q; } }
      j = jb;
      const sp = sa[j], b = Math.abs(Math.atan2(y[15], y[14])), V = Math.hypot(y[14], y[15]);
      beta = Math.max(beta, b); axleUse(sim.tyre, u);
      for (const p of PHASES) if (ph[p][0] <= sp && sp < ph[p][1]) { const A = acc[p]; A[0] += u[0] - u[1]; A[1] += u[0]; A[2] += u[1]; A[3] += sim.last.ax; A[4]++; err[p] = Math.max(err[p], Math.sqrt(best)); }
      if (sp < mk.apex) vApex = V; else rear = Math.max(rear, sim.tyre.used[2], sim.tyre.used[3]);
      if (vOut == null && sp >= mk.out) vOut = V;
      stoppedBy = b > 15 * DEG ? 'beta' : sa[drv.near()] > mk.out + 40 ? 'end' : null;
      if (i % every === 0 || stoppedBy) { const smp = sim.sample(); smp.station = sp; smp.axleUse = [u[0], u[1]]; samples.push(smp); }
      if (stoppedBy) break;
      held = drv(sim);
      if (tApex == null && sa[drv.near()] >= mk.apex) tApex = sim.t;
      if (i < n) sim.step(dt);
    }
    const phases = {};
    for (const p of PHASES) { const A = acc[p]; phases[p] = A[4] ? { balance: A[0] / A[4], front: A[1] / A[4], rear: A[2] / A[4], ax: A[3] / A[4] } : null; }
    return { corner: c, path: pth, marks: mk, ab: plan.ab, phases, beta, spun: beta > 15 * DEG, vApex, vOut, rear, err, stoppedBy, samples };
  }
  // the verdict for a setup (11.1): its change from the reference in the same phase, band 0.02 (on exit the reference itself
  // reads rear-heavy, as any rear-drive car on a 2.5 s ramp). r, ref: labRun results on the same corner. null where n/a.
  function labChange(r, ref) {
    const out = {};
    for (const p of PHASES) out[p] = r.phases[p] && ref.phases[p] ? { change: r.phases[p].balance - ref.phases[p].balance, verdict: labVerdict(r.phases[p].balance - ref.phases[p].balance) } : null;
    return out;
  }
  // the "My car..." buttons (11.1): lab choices (SKETCH) inside the setting ranges, read on their corner against the reference;
  // phase and verdict are what the button claims. The fix is the reference value of each changed key. labApply applies a change.
  const LAB_BROKEN = Object.freeze([
    { id: 'pushEntry', label: 'My car pushes on entry', corner: 'corner', phase: 'entry', verdict: 'understeer', change: { brakeBias: 0.62 } },
    { id: 'looseEntry', label: 'My car is loose on entry', corner: 'corner', phase: 'entry', verdict: 'oversteer', change: { brakeBias: 0.48 } },
    { id: 'pushMid', label: 'My car pushes mid-corner', corner: 'corner', phase: 'mid', verdict: 'understeer', change: { arbF: 1.5, arbR: 0.5, springF: 1.3, springR: 0.7, wing: 8, rideRear: 0.05 } },
    { id: 'looseMid', label: 'My car is loose mid-corner', corner: 'corner', phase: 'mid', verdict: 'oversteer', change: { arbF: 0.5, arbR: 1.5, springF: 0.7, springR: 1.3, rideFront: 0.038332 } },
    { id: 'pushExit', label: 'My car pushes on exit', corner: 'hairpin', phase: 'exit', verdict: 'understeer', change: { diffPreload: 300 } },
    { id: 'looseExit', label: 'My car is loose on exit', corner: 'hairpin', phase: 'exit', verdict: 'oversteer', change: { diffPreload: 0, diffFaces: 0 } },
  ].map(b => Object.freeze({ ...b, change: Object.freeze(b.change) })));
  // metres off the line (11.2): the radius of the steady circle at speed V with the steer held at delta (secant on R, as the
  // script), and the distance off the ideal circle of radius R after arc length s on that circle (+ = outside, wide). Draw the
  // gap between a car and its ghost, never between a car and the circle; any drawn scale is a display choice (x4, SKETCH).
  function heldRadius(P, S, R, V, delta) {
    const f = Rr => { const sol = skidpad(P, S, Rr, V); if (!sol) throw new Error('dyn.heldRadius: no steady state'); return sol.u[0] - delta; };
    let R0 = R, R1 = R * 1.01, f0 = f(R0), f1 = f(R1);
    for (let i = 0; i < 40; i++) {
      if (Math.abs(f1) < 1e-11 || f1 === f0) break;
      const R2 = R1 - f1 * (R1 - R0) / (f1 - f0); R0 = R1; f0 = f1; R1 = R2; f1 = f(R1);
    }
    return R1;
  }
  const circleOffset = (R, R2, s) => Math.hypot(R2 * Math.sin(s / R2), R2 * (1 - Math.cos(s / R2)) - R) - R;

  return {
    version: '12f.1-lab',
    SETTINGS, applySettings, LAB, SCENARIOS, run, steerForR, qcFreq, qcTF, bicycleFreq, skyhook, path, previewDriver, previewGains, lsDriver, laneChange, BODY, bodyOutline, laneMargin,
    rk4,
    mat: { zeros, identity, copy, transpose, mul, matvec, lu, luSolve, solve, inv, det, expm },
    eig, pole, mck, fresp, freq, rng,
    STATUS, table, setting,
    CONST, GT3, SETUP, G, RHO, DEG, derived,
    corner, damper, flat, halfSine, sineRoad, qcEval, qcRun, qcEnergy, qcA, qcStatic, modes, dyPeak,
    rollStiffness, aero, quasiLoads, ridePitch, fullCarMatrices, makeCar, rideEval,
    mfLat, mfDx, peakAlpha, forceShare, hotPressure, bicycle, stepSteer, tyreForces, newTyreOut, skidpad, skidpadSweep, brakeLimit, makeSim,
    dynHeights, rearSplit, LAB_P, LAB_SETUP, labCar, labApply, LAB_SETTINGS, steadyBalance, axleUse, labVerdict, labPath, labSpeed, LAB_CORNERS, labRun, labChange, LAB_BROKEN, heldRadius, circleOffset,
  };
});
