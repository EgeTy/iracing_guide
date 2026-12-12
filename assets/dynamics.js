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
  // Frequency response of y = c.x + d u for x' = A x + b u at w rad/s: H(jw) = c (jw I - A)^-1 b + d.
  // The complex solve runs as a real system of twice the size: [[-A, -wI], [wI, -A]] [xr; xi] = [b; 0].
  function freq(A, b, c, d, w) {
    const n = A.length, R = zeros(2 * n);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) { R[i][j] = -A[i][j]; R[n + i][n + j] = -A[i][j]; }
      R[i][n + i] = -w; R[n + i][i] = w;
    }
    const x = solve(R, b.concat(new Array(n).fill(0)));
    let re = d || 0, im = 0;
    for (let i = 0; i < n; i++) { re += c[i] * x[i]; im += c[i] * x[n + i]; }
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

  return {
    version: '12b.1-scaffold',
    rk4,
    mat: { zeros, identity, copy, transpose, mul, matvec, lu, luSolve, solve, inv, det },
    eig, pole, mck, freq, rng,
    STATUS, table, setting,
  };
});
