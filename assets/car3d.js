// The 3D car on the setups page (API from WO8a, realistic car from WO8f). A generic GT3-style car: no make, no logo, no livery.
// mount(figure) draws it into the figure's canvas, wires the figure's view buttons and sliders, then sets window.car3d
// and fires 'car3d:ready' on document. API: set(param, v), view(name), explode(t), highlight(id | null), parts, and for the
// dynamics lab (WO8g) pose(p | null) and points(). pose() is true scale; everything set() shows is exaggerated.
// Renders on demand only (while a change is tweening or the car is dragged). Reduced motion: every change is instant.
// Every colour is read from tokens.css. Angles are exaggerated on purpose, so they can be seen.
import {
  Scene, PerspectiveCamera, WebGLRenderer, Group, Object3D, Mesh, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial,
  BufferGeometry, Float32BufferAttribute, BoxGeometry, CylinderGeometry, CircleGeometry, PlaneGeometry, LatheGeometry, ExtrudeGeometry,
  TubeGeometry, SphereGeometry, Shape, Path, Curve, SplineCurve, Vector2, Vector3, Quaternion, Color, DirectionalLight, DataTexture,
  PMREMGenerator, ACESFilmicToneMapping, DoubleSide, SRGBColorSpace, OrbitControls, RoomEnvironment,
} from './vendor/three/three.min.js';

// Generic GT3 proportions in metres, from WO8b (_team/content-gaps.md, "WO8b", item 1): the middle of nine iRacing GT3 cars.
// "design" means no official number exists: a typical shape, not a fact.
const GT3 = {
  length: 4.70, width: 2.04, height: 1.16, wheelbase: 2.70,
  overhangFront: 1.05, overhangRear: 0.95, // design: the split of length - wheelbase; modern GT3s carry a short, chopped tail
  trackFront: 1.72, trackRear: 1.74, // design, UNCONFIRMED
  rim: 0.457, // 18 in
  tyreFront: { width: 0.300, diameter: 0.680 }, tyreRear: { width: 0.310, diameter: 0.710 }, // Michelin 30/68-18 and 31/71-18
  wing: { span: 1.90, chord: 0.30, height: 1.20 }, // design, UNCONFIRMED
};
const DEG = Math.PI / 180, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const ease = t => 1 - Math.pow(1 - t, 3), bucket = v => v < 0.34 ? 0 : v > 0.66 ? 2 : 1;
const lerp3 = (lo, mid, hi, t) => t < 0.5 ? lerp(lo, mid, t * 2) : lerp(mid, hi, (t - 0.5) * 2);
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

const ZF = GT3.wheelbase / 2, NOSE = ZF + GT3.overhangFront, TAIL = -ZF - GT3.overhangRear, RIM = GT3.rim / 2;
const TY = { f: { r: GT3.tyreFront.diameter / 2, w: GT3.tyreFront.width }, r: { r: GT3.tyreRear.diameter / 2, w: GT3.tyreRear.width } };
// the tyres' outer faces sit 1 cm inside the body's widest point: the design rear track would poke out of the arches
const HALF = { f: Math.min(GT3.trackFront, GT3.width - TY.f.w - 0.02) / 2, r: Math.min(GT3.trackRear, GT3.width - TY.r.w - 0.02) / 2 };
// how far each control moves the car, exaggerated so it shows: degrees and metres
const RANGE = { camber: 8, toe: 10, roll: 5, wing: [2, 16], ride: [-0.03, 0.06] };
const RIDE0 = lerp(RANGE.ride[0], RANGE.ride[1], 0.5); // the body's lift at the neutral ride height; body heights below are above that
const ARCH = [{ z: ZF, y: TY.f.r - RIDE0, R: TY.f.r + 0.02, well: 0.6 }, { z: -ZF, y: TY.r.r - RIDE0, R: TY.r.r + 0.02, well: 0.635 }];
// pose() (WO8g) follows the physics core, assets/dynamics.js: the body turns about the centre of gravity, 1.485 m behind the
// front axle and 0.419 m up (dyn's derived a and h), and a wheel at rest has dyn's static tyre deflection at 200 kPa
// (9.9 mm front, 11.4 mm rear: dyn.makeSim(...).sample() at rest). All REPRESENTATIVE, as dyn's parameter set.
const CG = { z: ZF - 1.485, y: 0.419 }, SQUASH0 = { f: 0.0099, r: 0.0114 };

const PARAMS = ['pressure', 'camber', 'toe', 'rideFront', 'rideRear', 'wing', 'roll', 'lift']; // lift: the inside front tyre (fl) leaves the road
const START = { pressure: 0.5, camber: 0, toe: 0.5, rideFront: 0.5, rideRear: 0.5, wing: 0.5, roll: 0, lift: 0, explode: 0, xray: 0 };
const VIEWS = {
  'three-quarter': { pos: [5.2, 1.7, 6.9], at: [0, 0.45, 0.05] },
  front: { pos: [0, 0.75, 8.6], at: [0, 0.48, 0] },
  top: { pos: [-0.01, 8.4, 0], at: [0, 0, 0] }, // nose to the right, so the long car fills the wide frame
  side: { pos: [10.6, 0.8, 0], at: [0, 0.5, -0.05] },
  rear: { pos: [0, 1.6, -9.0], at: [0, 0.58, 0] },
};
const XRAY = { front: 1, top: 1, rear: 1 }; // views where the body turns see-through, so the wheels show
// a rough hull of the assembled car (right half; x mirrors): each view keeps its direction and backs off until all of it fits
const HULL = [[0.75, 0, NOSE + 0.08], [0.72, 0.56, NOSE], [1.03, 0, ZF + 0.4], [1.03, 0.95, ZF], [1.03, 0, -ZF - 0.4], [1.03, 1.02, -ZF],
  [0.6, 1.17, 0.4], [0.6, 1.17, -0.4], [1.08, 1.0, 0.6], [0.98, 1.04, TAIL], [0.98, 0.05, TAIL], [0.98, 1.22, TAIL + 0.42], [0.98, 1.22, TAIL - 0.02]]
  .flatMap(([x, y, z]) => [[x, y, z], [-x, y, z]]);
function fitPos(pos, at, fovY, aspect) {
  const d = pos.clone().sub(at).normalize(), r = new Vector3(0, 1, 0).cross(d).normalize(), u = d.clone().cross(r);
  const ty = Math.tan(fovY / 2), tx = ty * aspect, v = new Vector3();
  let D = 0;
  for (const p of HULL) { v.set(...p).sub(at); D = Math.max(D, v.dot(d) + Math.abs(v.dot(r)) / tx, v.dot(d) + Math.abs(v.dot(u)) / ty); }
  return at.clone().addScaledVector(d, D * 1.08);
}
const TEXT = {
  pressure: ['Less pressure: more grip, more rolling drag, and heat builds faster. A cool or unworn middle means the pressure is too low, with the edges running hotter.',
    'About right: the middle and the edges run at about the same temperature.',
    'More pressure: less grip, less rolling drag, and less heat build-up. A hot or worn middle means the pressure is too high.'],
  toe: ['More toe-in at the front: more stability, less heat and a more sluggish response.',
    'The front wheels point straight ahead.',
    'More toe-out at the front: quicker turn-in, less stability in a straight line, and more tyre heat and wear.'],
};

// tokens are oklch(); a 1x1 canvas turns any CSS colour into sRGB bytes
function tokenReader() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true }), css = getComputedStyle(document.documentElement);
  return name => {
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#808080'; cx.fillStyle = css.getPropertyValue(name).trim(); cx.fillRect(0, 0, 1, 1); // grey only if the token is missing
    const [r, g, b] = cx.getImageData(0, 0, 1, 1).data;
    return new Color().setRGB(r / 255, g / 255, b / 255, SRGBColorSpace);
  };
}

// a smooth curve through [z, value] keys that never overshoots them (monotone cubic Hermite)
function curve(keys) {
  const n = keys.length, X = keys.map(k => k[0]), Y = keys.map(k => k[1]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((Y[i + 1] - Y[i]) / (X[i + 1] - X[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
  return z => {
    if (z <= X[0]) return Y[0];
    if (z >= X[n - 1]) return Y[n - 1];
    let i = 0; while (z > X[i + 1]) i++;
    const h = X[i + 1] - X[i], t = (z - X[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * Y[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

// the body's lines along its length (z from the tail, -2.40, to the nose, +2.30), heights above the body's own zero
const K = {
  floor: curve([[TAIL, 0.3], [-1.95, 0.2], [-1.55, 0.07], [-1.2, 0.06], [1.85, 0.06], [NOSE, 0.07]]),
  sill: curve([[TAIL, 0.38], [-1.8, 0.24], [-1.7, 0.16], [-0.9, 0.12], [0.9, 0.12], [1.85, 0.13], [NOSE, 0.15]]),
  side: curve([[TAIL, 0.975], [-2.0, 1.0], [-1.75, 1.015], [-1.35, 1.02], [-0.95, 1.0], [-0.65, 0.935], [0.45, 0.935], [0.85, 1.0], [1.35, 1.02], [1.85, 1.005], [2.15, 0.985], [NOSE, 0.95]]),
  sideY: curve([[TAIL, 0.6], [-1.35, 0.52], [0, 0.46], [1.35, 0.47], [NOSE, 0.36]]),
  shoulder: curve([[TAIL, 0.9], [-1.35, 0.9], [-0.8, 0.8], [0.5, 0.77], [0.95, 0.77], [1.35, 0.82], [1.95, 0.66], [NOSE, 0.47]]),
  crownX: curve([[TAIL, 0.86], [-1.35, 0.82], [-0.7, 0.83], [0.5, 0.83], [1.0, 0.81], [1.35, 0.8], [1.9, 0.76], [NOSE, 0.7]]),
  crownY: curve([[TAIL, 0.99], [-1.35, 1.0], [-0.8, 0.86], [0.5, 0.85], [0.9, 0.84], [1.1, 0.875], [1.35, 0.9], [1.6, 0.87], [1.85, 0.79], [2.1, 0.68], [NOSE, 0.53]]),
  deck: curve([[TAIL, 1.03], [-2.18, 1.0], [-1.9, 0.975], [-1.5, 0.965], [-1.0, 0.96], [0, 0.9], [0.86, 0.8], [1.2, 0.7], [1.6, 0.645], [2.0, 0.6], [NOSE, 0.5]]),
  valley: curve([[TAIL, 0.6], [-1.2, 0.55], [0.8, 0.52], [1.35, 0.55], [NOSE, 0.48]]),
  roofX: curve([[-1.0, 0.5], [-0.4, 0.565], [0.3, 0.58], [0.8, 0.58]]),
  roofY: curve([[-1.0, 1.03], [-0.6, 1.085], [-0.25, 1.105], [0.1, 1.095], [0.4, 1.065], [0.8, 1.04]]),
  roofC: curve([[-1.0, 1.08], [-0.6, 1.125], [-0.25, GT3.height - RIDE0], [0.1, 1.135], [0.4, 1.1], [0.8, 1.07]]),
};
// the side intake ahead of each rear wheel: the side dips in, deepest at the back, where its mouth faces forward
const scoop = z => z > -0.5 || z < -0.885 ? 0 : 0.13 * smooth((-0.5 - z) / 0.33) * (1 - smooth((-0.855 - z) / 0.03));
// 0 where there is no cabin, 1 under the full roof: windscreen from a to b, rear slope from c to d
const cabin = (z, a, b, c, d) => z > a ? 0 : z > b ? smooth((a - z) / (a - b)) : z > c ? 1 : z > d ? 1 - smooth((c - z) / (c - d)) : 0;

// the cross-section at length z, as a half profile from the floor centre round to the roof centre:
// [x, y, fillet radius, samples to the next point, optional bend point for that stretch]
function section(z) {
  const a = ARCH.find(a => Math.abs(z - a.z) < a.R);
  const side = K.side(z), lip = side - 0.012, floor = K.floor(z);
  const ya = a ? a.y + Math.sqrt(a.R ** 2 - (z - a.z) ** 2) : K.sill(z), xw = a ? a.well : lip - 0.03;
  const c = cabin(z, 0.86, 0.1, -0.72, -1.95), ce = cabin(z, 0.74, 0.02, -0.92, -2.08); // the centre leads the edges: a curved screen
  const deck = K.deck(z), xv = K.valley(z), top = lerp(deck + 0.018, K.roofC(z), c);
  const p7 = [lerp(xv, 0.74, ce), lerp(deck, 0.86, ce)], p8 = [lerp(xv * 0.5, K.roofX(z), ce), lerp(deck + 0.008, K.roofY(z), ce)];
  const sc = scoop(z), band = a ? ya + 0.012 : ya + 0.1;
  return [
    [0, floor, 0, 6], // 0 floor centre
    [xw, floor, 0.02, 3], // 1 floor edge, or the wheel well's inner wall
    [xw, ya, 0.05, 4], // 2 top of the well (the arch liner), or the sill's inside
    [lip - 0.45 * sc, ya, 0.012, 3], // 3 arch lip, or the bottom of the side
    [lip + 0.006 - 0.6 * sc, band, 0.02, 5], // 4 top of the lower band (carbon sills and bumper corners)
    [side - sc, Math.max(K.sideY(z), band + 0.05), 0.1, 6], // 5 widest point: a crease along the side
    [side - 0.035 - 0.15 * sc, K.shoulder(z), 0.04, 5], // 6 shoulder line
    [K.crownX(z), K.crownY(z), 0.06, 4], // 7 fender crown, or the shelf under the side windows
    [...p7, 0.025, 6], // 8 foot of the side glass, or the bonnet's valley
    [...p8, 0.06, 8, [p8[0] * 0.5, top]], // 9 roof edge
    [0, top], // 10 roof centre
  ];
}

// sample a half profile: straight or bent stretches between the points, each corner rounded with its fillet.
// Every sample carries a tag: stretch i is i, the corner at point i is 10 + i, plus a fraction for how far along it the sample is.
const NC = 5;
function sample(P) {
  const n = P.length, out = [], L = [], tin = [], tout = [], d = [0];
  const dir = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); return l < 1e-6 ? [0, 0] : [x / l, y / l]; };
  const bez = (a, k, b, t) => [0, 1].map(i => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * k[i] + t * t * b[i]);
  for (let i = 0; i < n - 1; i++) {
    L[i] = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]);
    tout[i] = dir(P[i], P[i][4] || P[i + 1]); tin[i + 1] = dir(P[i][4] || P[i], P[i + 1]);
  }
  for (let i = 1; i < n - 1; i++) d[i] = Math.min(P[i][2], 0.45 * L[i - 1], 0.45 * L[i]);
  d[n - 1] = 0;
  for (let i = 0; i < n - 1; i++) {
    if (i > 0) {
      const A = [0, 1].map(k => P[i][k] - d[i] * tin[i][k]), B = [0, 1].map(k => P[i][k] + d[i] * tout[i][k]);
      for (let j = 0; j < NC; j++) out.push([...bez(A, P[i], B, j / NC), 10 + i + 0.99 * j / NC]);
    }
    const k = P[i][4] || [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2];
    const s0 = 2 * Math.hypot(k[0] - P[i][0], k[1] - P[i][1]), s1 = 2 * Math.hypot(P[i + 1][0] - k[0], P[i + 1][1] - k[1]);
    const ta = s0 > 1e-6 ? d[i] / s0 : 0, tb = 1 - (s1 > 1e-6 ? d[i + 1] / s1 : 0);
    for (let j = 0; j < P[i][3]; j++) out.push([...bez(P[i], k, P[i + 1], ta + (tb - ta) * j / P[i][3]), i + 0.99 * j / P[i][3]]);
  }
  out.push([P[n - 1][0], P[n - 1][1], n - 2 + 0.99]);
  return out;
}

// the side windows' front and rear edges lean like pillars: points on the side glass slide along z by how far up it they are
const WIN = [{ n: 0.62, lo: 0.06, hi: -0.08 }, { n: -0.5, lo: -0.12, hi: 0.17 }], WW = 0.24, FRAME = 0.014;
function warp(z, tag) {
  const id = Math.floor(tag), t = id === 8 ? (tag - 8) / 0.83 : id === 19 && tag - 19 < 0.3 ? 1 : -1;
  if (t < 0) return z;
  for (const e of WIN) {
    const d = z - e.n, s = lerp(e.lo, e.hi, t);
    if (Math.abs(d) < WW) return d < 0 ? e.n - WW + (d + WW) * (WW + s) / WW : e.n + s + d * (WW - s) / WW;
  }
  return z;
}

const YM = 0.3; // the line the nose closes onto
// round the nose and the tail: each half of the section closes onto a line, along a quarter ellipse
function rounded(z, x, y) {
  const nose = z > 0, ym = nose ? YM : 0.6, dist = Math.abs((nose ? NOSE : TAIL) - z);
  const k = L => { const u = dist < L ? 1 - dist / L : 0; return Math.sqrt(1 - u * u); };
  const L = nose ? (y > ym ? 0.26 : 0.06) : (y > ym ? 0.025 : 0.05);
  return [x * (1 - (nose ? 0.3 : 0.07) * (1 - k(nose ? 0.42 : 0.2))), ym + (y - ym) * k(L)];
}

// the body as one lofted surface. pick(z, tag) names the material of each strip. Stations at the arch edges are doubled
// (creases), so the arch walls do not smear the shading of the sides.
function bodyGeometry(pick) {
  const st = [];
  for (let z = TAIL; z < NOSE - 1e-6; z += 0.04) st.push({ z });
  for (let z = -0.895; z < -0.83; z += 0.01) st.push({ z }); // the side intake's sharp back edge
  for (const d of SHUT) st.push({ z: d - 0.004 }, { z: d + 0.004 }); // the door's shut lines
  for (const e of WIN) st.push({ z: e.n - FRAME }, { z: e.n }, { z: e.n + FRAME }); // the side windows' edges and frames
  for (const [end, L] of [[NOSE, 0.42], [NOSE, 0.26], [NOSE, 0.06], [TAIL, 0.2], [TAIL, 0.025], [TAIL, 0.05]])
    for (let i = 1; i <= 8; i++) st.push({ z: end - Math.sign(end) * L * (1 - Math.sin(i / 8 * Math.PI / 2)) });
  const creases = [];
  for (const a of ARCH) for (const e of [a.z - a.R, a.z + a.R]) creases.push({ z: e - 0.0015, crease: true }, { z: e + 0.0015, crease: true });
  const all = [];
  for (const s of st.filter(s => creases.every(c => Math.abs(c.z - s.z) > 0.012)).concat(creases).sort((a, b) => a.z - b.z))
    if (!all.length || s.crease || s.z - all[all.length - 1].z > 0.002 || s.z > NOSE - 1e-9) all.push(s); // keep the nose's closing station
  console.assert(all[0].z === TAIL && all[all.length - 1].z > NOSE - 1e-9, 'car3d: the body is not closed at both ends');
  return loft(all.map(s => {
    const half = sample(section(s.z)).map(([x, y, id], j) => {
      const z = warp(s.z, id);
      if (z !== s.z) [x, y] = sample(section(z))[j];
      return [...rounded(z, x, y), id, z];
    });
    return { z: s.z, crease: s.crease, m: half.length, ring: half.concat(half.slice(1, -1).reverse().map(([x, y, id, z]) => [-x, y, id, z])) };
  }), pick);
}
// join rings of [x, y, id] (counter-clockwise seen from the nose, z rising) into one surface; m: where a mirrored half starts
function loft(list, pick) {
  const pos = [], rings = [];
  for (const s of list) {
    const add = () => { const base = pos.length / 3; for (const [x, y, , z] of s.ring) pos.push(x, y, z ?? s.z); return base; };
    const a = add();
    rings.push({ z: s.z, ids: s.ring.map(p => p[2]), in: a, out: s.crease ? add() : a, m: s.m || Infinity });
  }
  const N = rings[0].ids.length, groups = new Map();
  for (let i = 0; i < rings.length - 1; i++) {
    const A = rings[i].out, B = rings[i + 1].in, zm = (rings[i].z + rings[i + 1].z) / 2, m = rings[i].m;
    for (let j = 0; j < N; j++) {
      const j1 = (j + 1) % N, key = pick(zm, rings[i].ids[j < m - 1 ? j : j1]); // the mirrored half names each strip by its upper end
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(A + j, A + j1, B + j, A + j1, B + j1, B + j);
    }
  }
  const g = new BufferGeometry(), index = [], keys = [];
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  for (const [k, tri] of groups) { g.addGroup(index.length, tri.length, keys.length); keys.push(k); for (const v of tri) index.push(v); }
  g.setIndex(index); g.computeVertexNormals();
  console.assert(!pos.some(Number.isNaN), 'car3d: a lofted part has NaN vertices');
  return { g, keys };
}

// which material each strip of the body gets, from z along the car and the sample's tag. Stretches (corners are 10 + the point):
// 0 floor, 1 well wall, 2 arch liner, 3 lower band, 4 lower side, 5 upper side, 6 fender top, 7 shelf, 8 side glass, 9 roof
const inZ = (z, a, b) => z > a && z < b, SHUT = [0.78, -0.46], SIDE = [3, 4, 5, 13, 14, 15];
function pick(z, tag) {
  const id = Math.floor(tag), t = tag - id;
  if (z > NOSE - 0.03 && (id <= 2 || id === 11 || id === 12)) return 'paint'; // the nose's lower face, under the grille (facePatch)
  if (id <= 2 || id === 11 || id === 12) return 'under'; // floor and wheel wells
  if (z < TAIL + 0.05 && (id <= 5 || (id >= 11 && id <= 15))) return 'dark'; // the open rear panel above the diffuser
  if (z < TAIL + 0.02) return 'dark'; // the tail's face, under the ducktail's lip; the light bar sits on it
  if (inZ(z, -0.89, -0.76) && SIDE.includes(id)) return 'dark'; // the side intake's opening
  if (SHUT.some(d => Math.abs(z - d) < 0.002) && (SIDE.includes(id) || id === 16)) return 'trim'; // door shut lines
  if ((inZ(z, 0.83, 0.93) || inZ(z, -1.88, -1.79)) && (id === 5 || id === 15)) return 'dark'; // vents behind the front and rear wheels
  if (id === 3 || id === 13 || id === 14) return 'carbon'; // the lower band: sills and bumper corners
  if (inZ(z, 1.0, 1.28) && id === 9) return 'dark'; // bonnet vent
  if (inZ(z, 0.98, 1.3) && id === 6) return 'dark'; // under the louvres on the front fenders
  if (id === 8 && inZ(z, WIN[1].n, WIN[0].n)) return 'glass'; // side windows: warp() leans their edges
  if ((id === 8 || (id === 19 && t < 0.15)) && inZ(z, WIN[1].n - FRAME, WIN[0].n + FRAME)) return 'trim'; // the windows' black frames
  if (id === 18 && inZ(z, WIN[1].n + WIN[1].lo - FRAME, WIN[0].n + WIN[0].lo + FRAME)) return 'trim'; // seal along the windows' foot
  if ((inZ(z, 0.12, 0.86) || inZ(z, -1.16, -0.74)) && id === 9) return 'glass'; // windscreen and rear window
  return 'paint';
}

// patches that lie on the body, for lamps and grilles: a grid of rows (along z or y) and columns, facing out
function gridGeometry(pos, rows, cols, uv) {
  const index = [];
  for (let i = 0; i < rows; i++) for (let k = 0; k < cols; k++) { const A = i * (cols + 1) + k, B = A + cols + 1; index.push(A, A + 1, B, A + 1, B + 1, B); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  if (uv) g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(index); g.computeVertexNormals(); return g;
}
// on the body's right half, lifted off it by off: from z0 to z1 (u from 0 to 1), and across the profile between the sample tags
// a and b, from fraction lo(u) to hi(u) of that stretch
const ord = tag => { const id = Math.floor(tag), f = tag - id; return id < 10 ? 2 * id + f : 2 * (id - 10) - 1 + f; };
function bodyPatch(z0, z1, a, b, edge, off, nz = 28, nu = 6) {
  const pos = [];
  for (let i = 0; i <= nz; i++) {
    const u = i / nz, z = lerp(z0, z1, u), [lo, hi] = edge(u);
    const pts = sample(section(z)).filter(p => ord(p[2]) >= ord(a) && ord(p[2]) <= ord(b)).map(([x, y]) => rounded(z, x, y));
    const L = [0]; for (let j = 1; j < pts.length; j++) L.push(L[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
    for (let k = 0; k <= nu; k++) {
      const at = lerp(lo, hi, k / nu) * L[L.length - 1]; let j = 1;
      while (j < L.length - 1 && L[j] < at) j++;
      const p = pts[j - 1], q = pts[j], t = clamp((at - L[j - 1]) / (L[j] - L[j - 1] || 1), 0, 1), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1;
      pos.push(lerp(p[0], q[0], t) + off * dy / l, lerp(p[1], q[1], t) - off * dx / l, z);
    }
  }
  return gridGeometry(pos, nz, nu);
}
// on the nose's lower face, which curves under to the floor: rows from y0 to y1, each narrowed by inset(v) at both ends
const faceZ = y => { const k = clamp((YM - y) / (YM - K.floor(NOSE)), 0, 0.999); return NOSE - 0.06 * (1 - Math.sqrt(1 - k * k)); };
function facePatch(x0, x1, y0, y1, off, inset, nx = 16, ny = 12) {
  const pos = [], uv = [];
  for (let i = 0; i <= ny; i++) for (let k = 0; k <= nx; k++) {
    const v = i / ny, y = lerp(y0, y1, v), d = inset(v);
    pos.push(lerp(x0 + d, x1 - d, k / nx), y, faceZ(y) + off); uv.push(k / nx, v);
  }
  return gridGeometry(pos, ny, nx, uv);
}

// a coil spring, one unit tall, standing on the origin
class Helix extends Curve {
  constructor(turns, radius) { super(); this.turns = turns; this.radius = radius; }
  getPoint(t, out = new Vector3()) { const a = t * this.turns * Math.PI * 2; return out.set(Math.cos(a) * this.radius, t, Math.sin(a) * this.radius); }
}

// glue geometries into one (position and normal only), so a part with many pieces is one draw call
function merge(geos) {
  const g = new BufferGeometry(), list = geos.map(x => x.index ? x.toNonIndexed() : x);
  for (const k of ['position', 'normal']) {
    const arr = new Float32Array(list.reduce((n, x) => n + x.attributes[k].array.length, 0));
    let o = 0; for (const x of list) { arr.set(x.attributes[k].array, o); o += x.attributes[k].array.length; }
    g.setAttribute(k, new Float32BufferAttribute(arr, 3));
  }
  return g;
}
// an extruded outline drawn in the side view (shape x = backwards along the car, y = up), thickness across the car
function sideExtrude(shape, depth, bevel = 0) {
  const g = new ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 16 });
  g.translate(0, 0, -depth / 2); g.rotateY(Math.PI / 2);
  return g;
}
// lathe points (radius, along the axle), turned so the axle is x and positive is outwards
function lathe(pts, segments) {
  const g = new LatheGeometry(pts.map(([r, a]) => new Vector2(r, a)), segments);
  g.rotateZ(-Math.PI / 2);
  return g;
}

// the tyre: a slick with real sidewalls and rounded shoulders
function tyreGeometry(r, w) {
  const rf = RIM + 0.012, h = w / 2;
  const half = new SplineCurve([[rf - 0.006, h - 0.028], [rf + 0.012, h + 0.001], [rf + 0.05, h + 0.009], [r - 0.045, h + 0.006], [r - 0.012, h - 0.008], [r - 0.001, h - 0.03], [r + 0.002, h * 0.4], [r + 0.002, 0]]
    .map(([a, b]) => new Vector2(a, b))).getPoints(28);
  return lathe(half.concat(half.slice(0, -1).reverse().map(p => new Vector2(p.x, -p.y))).map(p => [p.x, p.y]), 72);
}
// the rim's barrel and outer lip
const rimGeometry = w => {
  const h = w / 2;
  return lathe([[RIM + 0.013, h - 0.016], [RIM + 0.016, h - 0.026], [RIM + 0.004, h - 0.03], [RIM - 0.006, h - 0.04], [RIM - 0.012, h - 0.06], [RIM - 0.014, -h + 0.04], [RIM - 0.004, -h + 0.025], [RIM + 0.012, -h + 0.018]], 64);
};
// ten straight spokes cut from one dished disc, with a centre-lock hub and nut
function wheelFaceGeometry(w, n = 10) {
  const R = RIM - 0.008, r0 = 0.075, r1 = R - 0.022, sw = 0.03, s = new Shape();
  s.absarc(0, 0, R, 0, Math.PI * 2, false);
  for (let k = 0; k < n; k++) {
    const hole = new Path(), mid = (k + 0.5) * 2 * Math.PI / n, half = r => Math.PI / n - Math.asin(sw / 2 / r), pts = [];
    for (let i = 0; i <= 6; i++) { const r = lerp(r0 + 0.012, r1, i / 6); pts.push([r, mid - half(r)]); }
    for (let i = 1; i < 6; i++) pts.push([r1 + 0.004 * Math.sin(i / 6 * Math.PI), lerp(mid - half(r1), mid + half(r1), i / 6)]);
    for (let i = 6; i >= 0; i--) { const r = lerp(r0 + 0.012, r1, i / 6); pts.push([r, mid + half(r)]); }
    pts.forEach(([r, a], i) => hole[i ? 'lineTo' : 'moveTo'](r * Math.cos(a), r * Math.sin(a)));
    s.holes.push(hole);
  }
  const face = new ExtrudeGeometry(s, { depth: 0.016, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.003, bevelSegments: 2, curveSegments: 48 });
  face.rotateY(Math.PI / 2);
  const p = face.attributes.position.array, h = w / 2;
  for (let i = 0; i < p.length; i += 3) p[i] += h - 0.05 - 0.05 * (1 - smooth((Math.hypot(p[i + 1], p[i + 2]) - r0) / (r1 - r0))); // dished: the hub sits deeper
  face.computeVertexNormals();
  const hub = new CylinderGeometry(r0 + 0.004, r0 + 0.012, 0.05, 32); hub.rotateZ(Math.PI / 2); hub.translate(h - 0.095, 0, 0);
  const nut = new CylinderGeometry(0.04, 0.045, 0.032, 6); nut.rotateZ(Math.PI / 2); nut.translate(h - 0.058, 0, 0);
  const pin = new CylinderGeometry(0.012, 0.012, 0.03, 12); pin.rotateZ(Math.PI / 2); pin.translate(h - 0.035, 0, 0);
  return merge([face, hub, nut, pin]);
}
// a vented disc: two plates with vanes between, and the bell that bolts it to the hub
function discGeometry(rOut, rIn) {
  const plate = (a0, a1) => new LatheGeometry([[rIn, a0], [rOut, a0], [rOut, a1], [rIn, a1], [rIn, a0]].map(([r, a]) => new Vector2(r, a)), 48);
  const parts = [plate(0.006, 0.016), plate(-0.016, -0.006)];
  for (let i = 0; i < 36; i++) { const v = new BoxGeometry(rOut - rIn - 0.008, 0.012, 0.006); v.translate((rOut + rIn) / 2, 0, 0); v.rotateY(i / 36 * Math.PI * 2); parts.push(v); }
  const bell = new CylinderGeometry(rIn + 0.004, rIn + 0.004, 0.06, 32, 1, true); bell.translate(0, 0.04, 0); parts.push(bell);
  const g = merge(parts); g.rotateZ(-Math.PI / 2);
  return g;
}
// the caliper wraps the disc's rear top edge
function caliperGeometry(rOut) {
  const s = new Shape(), a0 = 0.45, a1 = 1.55, r0 = rOut - 0.055, r1 = rOut + 0.022;
  s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); s.closePath();
  return sideExtrude(s, 0.07, 0.008);
}
function uprightGeometry() {
  const s = new Shape();
  s.moveTo(-0.05, -0.16); s.lineTo(0.05, -0.16); s.lineTo(0.065, 0); s.lineTo(0.04, 0.17); s.lineTo(-0.04, 0.17); s.lineTo(-0.065, 0); s.closePath();
  return sideExtrude(s, 0.05, 0.01);
}
// an upside-down cambered aerofoil (NACA four-digit shape), so it pushes down; x from the leading edge backwards
function aerofoil(chord, t = 0.11, m = 0.07, p = 0.45) {
  const up = [], lo = [];
  for (let i = 0; i <= 24; i++) {
    const x = (1 - Math.cos(i / 24 * Math.PI)) / 2;
    const yt = 5 * t * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
    const yc = x < p ? m / (p * p) * (2 * p * x - x * x) : m / (1 - p) ** 2 * (1 - 2 * p + 2 * p * x - x * x);
    up.push(new Vector2(x * chord, (yt - yc) * chord)); lo.push(new Vector2(x * chord, (-yt - yc) * chord));
  }
  return new Shape(up.concat(lo.reverse().slice(1, -1)));
}
// a strip along a cubic curve, a wide at its start and b wide at its end (the swan-neck wing mounts)
function strip(p, a, b) {
  const pts = [], back = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20, u = 1 - t, w = lerp(a, b, t) / 2;
    const q = [0, 1].map(k => u ** 3 * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t ** 3 * p[3][k]);
    const dq = [0, 1].map(k => 3 * u * u * (p[1][k] - p[0][k]) + 6 * u * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k]));
    const l = Math.hypot(...dq), nx = -dq[1] / l, ny = dq[0] / l;
    pts.push(new Vector2(q[0] + nx * w, q[1] + ny * w)); back.push(new Vector2(q[0] - nx * w, q[1] - ny * w));
  }
  return new Shape(pts.concat(back.reverse()));
}
// an alpha mask computed per texel (u and v from -1 to 1): the floor's fade and the soft shadow under the car
function alphaTexture(w, h, f) {
  const d = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const a = Math.round(clamp(f((i + 0.5) / w * 2 - 1, (j + 0.5) / h * 2 - 1), 0, 1) * 255);
    d.set([a, a, a, 255], (j * w + i) * 4);
  }
  const t = new DataTexture(d, w, h); t.needsUpdate = true;
  return t;
}

export function mount(fig) {
  const canvas = fig.querySelector('canvas'), stage = canvas.parentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new WebGLRenderer({ canvas, antialias: true }); // throws without WebGL: the loader then hides the figure
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  const tok = tokenReader();
  const C = {
    bg: tok('--color-paper-3'), floor: tok('--color-paper-2'), shadow: tok('--color-paper'), paint: tok('--color-muted'),
    dark: tok('--color-paper'), rubber: tok('--color-paper-2'), rim: tok('--color-rule-2'), disc: tok('--color-muted'),
    caliper: tok('--color-ink'), lens: tok('--color-ink-2'), link: tok('--color-rule-2'), light: tok('--color-ink'),
    patch: tok('--color-focus'), hi: tok('--color-focus'),
  };
  renderer.setClearColor(C.bg);

  const scene = new Scene(), camera = new PerspectiveCamera(26, 16 / 10, 0.1, 80);
  const pmrem = new PMREMGenerator(renderer); // studio light from a generated room: no image files
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; pmrem.dispose(); scene.environmentIntensity = 0.8;
  const key = new DirectionalLight(C.light, 2.2); key.position.set(-3, 6, 4); scene.add(key);
  const rim = new DirectionalLight(C.light, 1.2); rim.position.set(4, 2.5, -6); scene.add(rim);

  // the floor fades into the background; a soft shadow sits under the car
  const fade = alphaTexture(64, 64, (u, v) => 1 - smooth((Math.hypot(u, v) - 0.35) / 0.65));
  const floor = new Mesh(new CircleGeometry(7, 64), new MeshBasicMaterial({ color: C.floor, alphaMap: fade, transparent: true, depthWrite: false, toneMapped: false }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const SW = 3.0, SL = 6.0, wheelsAt = [[HALF.f, ZF], [-HALF.f, ZF], [HALF.r, -ZF], [-HALF.r, -ZF]];
  const shadeMap = alphaTexture(96, 192, (u, v) => {
    const x = u * SW / 2, z = v * SL / 2, qx = Math.abs(x) - 0.62, qz = Math.abs(z) - 1.95;
    const sd = Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - 0.36; // a rounded rectangle the size of the car
    let a = 0.6 * (1 - smooth((sd + 0.12) / 0.55));
    for (const [wx, wz] of wheelsAt) a += 0.55 * Math.exp(-(((x - wx) / 0.17) ** 2) - (((z - wz) / 0.34) ** 2));
    return a;
  });
  const shade = new Mesh(new PlaneGeometry(SW, SL), new MeshBasicMaterial({ color: C.shadow.clone().multiplyScalar(0.25), alphaMap: shadeMap, transparent: true, depthWrite: false, toneMapped: false }));
  shade.rotation.x = -Math.PI / 2; shade.position.y = 0.002; scene.add(shade);

  // materials: each part gets its own copies (see part()), so highlight() tints one part only
  const M = {
    paint: new MeshPhysicalMaterial({ color: C.paint, metalness: 0.45, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.03 }),
    under: new MeshStandardMaterial({ color: C.dark, roughness: 0.7, metalness: 0.1 }),
    dark: new MeshStandardMaterial({ color: C.dark, roughness: 0.55, metalness: 0.2 }),
    carbon: new MeshPhysicalMaterial({ color: C.dark, roughness: 0.4, metalness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.12 }),
    glass: new MeshPhysicalMaterial({ color: C.dark, roughness: 0.04, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02 }),
    trim: new MeshStandardMaterial({ color: C.dark, roughness: 0.35, metalness: 0.3 }),
    lens: new MeshPhysicalMaterial({ color: C.lens, roughness: 0.08, metalness: 0.5, clearcoat: 1 }),
    smoke: new MeshPhysicalMaterial({ color: C.dark, roughness: 0.1, metalness: 0.4, clearcoat: 1 }),
    rubber: new MeshStandardMaterial({ color: C.rubber, roughness: 0.85, metalness: 0, side: DoubleSide }),
    rim: new MeshStandardMaterial({ color: C.rim, roughness: 0.32, metalness: 0.85, side: DoubleSide }),
    disc: new MeshStandardMaterial({ color: C.disc, roughness: 0.42, metalness: 0.9, side: DoubleSide }),
    caliper: new MeshPhysicalMaterial({ color: C.caliper, roughness: 0.3, metalness: 0.1, clearcoat: 1 }),
    link: new MeshStandardMaterial({ color: C.link, roughness: 0.4, metalness: 0.6 }),
    spring: new MeshStandardMaterial({ color: C.disc, roughness: 0.35, metalness: 0.7 }),
  };
  const car = new Group(); scene.add(car);
  const body = new Group(); car.add(body);
  const parts = [], byId = {};
  // a part: meshes to tint and fade (objs), objects that fly out when exploded (movers) and how far, relative to their parent (rel)
  const part = (id, label, setting, objs, explode, movers = [], rel = explode) => {
    for (const o of objs) o.material = Array.isArray(o.material) ? o.material.map(m => m.clone()) : o.material.clone();
    for (const o of movers) o.userData.home = o.position.clone();
    const p = { id, label, setting, objs, movers, explode: new Vector3(...explode), rel: new Vector3(...rel) };
    parts.push(p); byId[id] = p; return p;
  };
  const mesh = (geo, m, parent, x = 0, y = 0, z = 0) => { const o = new Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const fromBody = (v, b = [0, 1.1, 0]) => v.map((x, i) => x - b[i]); // body parts fly out relative to the body, which flies too

  // body: one lofted shell, plus mirrors and the louvres on the front fenders; all see-through in the x-ray views
  const { g: shellGeo, keys } = bodyGeometry(pick);
  const shell = mesh(shellGeo, keys.map(k => M[k]), body);
  const skin = [shell];
  const mirrorGeo = new LatheGeometry([[0, 0], [0.018, 0.006], [0.03, 0.03], [0.036, 0.08], [0.035, 0.13], [0.033, 0.16], [0, 0.16]].map(([r, y]) => new Vector2(r, y)), 24);
  mirrorGeo.rotateX(-Math.PI / 2); mirrorGeo.scale(1.8, 1, 1); // nose forward, wider than tall
  for (const s of [1, -1]) {
    const mirror = mesh(mirrorGeo, M.paint, body, s * 1.0, 0.97, 0.6); // aero housing, its glass facing back
    const glassM = mesh(new CircleGeometry(1, 24), M.glass, body, s * 1.0, 0.97, 0.6 - 0.161); glassM.scale.set(0.06, 0.033, 1); glassM.rotation.y = Math.PI;
    const arm = mesh(new BoxGeometry(0.2, 0.012, 0.07), M.paint, body, s * 0.9, 0.925, 0.6); arm.rotation.z = s * 0.42;
    skin.push(mirror, glassM, arm);
    for (let i = 0; i < 6; i++) { // louvres: slats across the opening on top of each front fender
      const z = 1.02 + i * 0.045, P = section(z), a = P[6], b = P[7], len = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.6;
      const slat = mesh(new BoxGeometry(len, 0.008, 0.026), M.paint, body, s * lerp(a[0], b[0], 0.55), lerp(a[1], b[1], 0.55) + 0.006, z);
      slat.rotation.set(-0.5, 0, s * Math.atan2(b[1] - a[1], Math.abs(b[0] - a[0])) * -1);
      skin.push(slat);
    }
    for (const [y, z0] of [[0.19, NOSE - 0.3], [0.3, NOSE - 0.35]]) { // canards (dive planes) on the bumper's corners
      const sh = new Shape(); sh.moveTo(0, 0); sh.lineTo(0.13, 0.04); sh.lineTo(0.12, 0.16); sh.lineTo(0, 0.26); sh.closePath();
      const g = new ExtrudeGeometry(sh, { depth: 0.01, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 1 }); g.rotateX(Math.PI / 2);
      const cn = mesh(g, M.carbon, body, s * (K.side(z0 + 0.13) - 0.07), y, z0); cn.scale.x = s; cn.rotation.set(-0.42, 0, s * 0.12);
      skin.push(cn);
    }
    const skirt = []; // carbon side skirt along the sill, between the arches
    for (let z = -0.93; z <= 0.93; z += 0.06) {
      const x = K.side(z), e = Math.abs(z) > 0.9 ? 0.25 : 1; // the ends taper shut
      skirt.push({ z, ring: [[x - 0.05, 0.055, 0], [x + 0.022 * e, 0.06, 0], [x + 0.016 * e, 0.075 + 0.05 * e, 0], [x - 0.05, 0.075 + 0.07 * e, 0]] });
    }
    const sk = mesh(loft(skirt, () => 0).g, M.carbon, body); sk.scale.x = s;
    skin.push(sk);
  }
  for (const x of [-0.62, -0.31, 0, 0.31, 0.62]) { // the diffuser's fins under the tail, up to the rising floor
    const s = new Shape(); s.moveTo(1.5, K.floor(-1.5));
    for (let z = -1.6; z > TAIL; z -= 0.1) s.lineTo(-z, K.floor(z));
    s.lineTo(-TAIL - 0.02, 0.24); s.lineTo(-TAIL - 0.02, 0.07); s.lineTo(1.5, 0.06); s.closePath();
    skin.push(mesh(sideExtrude(s, 0.008), M.carbon, body, x, 0, 0));
  }
  // lamps and grille: patches on the shell, pulled towards the camera so they never sink into it
  const decal = m => { const c = m.clone(); c.polygonOffset = true; c.polygonOffsetFactor = -2; c.polygonOffsetUnits = -4; return c; };
  const lampM = decal(M.smoke), drlM = new MeshBasicMaterial({ color: C.light, toneMapped: false }), holeM = decal(M.under);
  drlM.polygonOffset = true; drlM.polygonOffsetFactor = -4; drlM.polygonOffsetUnits = -8;
  const slatM = decal(M.carbon); slatM.alphaMap = alphaTexture(4, 128, (u, v) => ((v + 1) * 7) % 1 < 0.55 ? 1 : 0); slatM.alphaTest = 0.5; slatM.side = DoubleSide;
  const lampGeo = bodyPatch(NOSE - 0.48, NOSE - 0.03, 5, 8, u => [lerp(0.4, 0.1, smooth(u * 1.4)), lerp(0.5, 0.62, smooth(u * 1.2))], 0.003);
  const drlGeo = bodyPatch(NOSE - 0.4, NOSE - 0.035, 5, 8, u => { const hi = lerp(0.5, 0.62, smooth((0.18 + u * 0.82) * 1.2)) - 0.03; return [hi - 0.025, hi]; }, 0.005, 24, 2);
  for (const s of [1, -1]) for (const [g, m] of [[lampGeo, lampM], [drlGeo, drlM]]) { const o = mesh(g, m, body); o.scale.x = s; skin.push(o); }
  const bar = (w, h, d) => { const r = h / 2, b = new Shape(); b.moveTo(-w / 2 + r, -r); b.lineTo(w / 2 - r, -r); b.absarc(w / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2); b.lineTo(-w / 2 + r, r); b.absarc(-w / 2 + r, 0, r, Math.PI / 2, Math.PI * 1.5); return new ExtrudeGeometry(b, { depth: d, bevelEnabled: false, curveSegments: 6 }); };
  skin.push(mesh(bar(1.62, 0.05, 0.012), M.smoke, body, 0, 0.9, TAIL - 0.008)); // the light bar across the tail, and its lit line
  skin.push(mesh(bar(1.56, 0.008, 0.004), M.lens, body, 0, 0.9, TAIL - 0.011));
  const round = (v, a, r) => r * (1 - Math.sqrt(1 - clamp((Math.abs(2 * v - 1) - (1 - a)) / a, 0, 1) ** 2)); // rounded corners for a facePatch
  skin.push(mesh(facePatch(-0.47, 0.47, 0.1, 0.285, 0.002, v => 0.07 * (1 - v) + round(v, 0.35, 0.04)), holeM, body));
  skin.push(mesh(facePatch(-0.47, 0.47, 0.1, 0.285, 0.012, v => 0.07 * (1 - v) + round(v, 0.35, 0.04)), slatM, body));
  for (const s of [1, -1]) { const d = mesh(facePatch(0.5, 0.64, 0.11, 0.225, 0.002, v => 0.03 * v + round(v, 0.5, 0.015), 6, 6), holeM, body); d.scale.x = s; skin.push(d); }
  part('body', 'Body', 'ride-height', skin, [0, 1.1, 0]);
  for (const o of skin) for (const m of [].concat(o.material)) m.transparent = true;

  // front splitter
  const edge = []; // its outline: the nose's plan, 3 cm out at the sides and 7 cm out in front
  for (let z = 1.78; z < NOSE + 1e-6; z += 0.03) edge.push(new Vector2(rounded(z, K.side(z), 0.2)[0] + 0.03, z + 0.07 * smooth((z - NOSE + 0.42) / 0.42)));
  const sp = new Shape(edge.concat(edge.slice().reverse().map(p => new Vector2(-p.x, p.y))));
  const spGeo = new ExtrudeGeometry(sp, { depth: 0.016, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 1 }); spGeo.rotateX(Math.PI / 2);
  const splitter = mesh(spGeo, M.carbon, body, 0, 0.065, 0);
  part('splitter', 'Front splitter', 'aero-balance', [splitter], [0, 0.2, 1.2], [splitter], fromBody([0, 0.2, 1.2]));

  // rear wing: an aerofoil on swan-neck mounts, with endplates and a gurney flap; the angle turns the wing about its mount
  const W = GT3.wing, wing = new Group(); wing.position.set(0, W.height - RIDE0 - 0.07, TAIL + 0.2); body.add(wing);
  const flap = new Group(); wing.add(flap);
  const planeGeo = new ExtrudeGeometry(aerofoil(W.chord), { depth: W.span, bevelEnabled: false, curveSegments: 4 });
  planeGeo.rotateY(Math.PI / 2); planeGeo.translate(-W.span / 2, 0, 0.1);
  const plane = mesh(planeGeo, M.carbon, flap);
  const gurney = mesh(new BoxGeometry(W.span, 0.022, 0.004), M.carbon, flap, 0, 0.01, 0.1 - W.chord);
  const ep = new Shape(); ep.moveTo(-0.15, 0.07); ep.lineTo(0.3, 0.1); ep.quadraticCurveTo(0.36, 0.1, 0.35, 0.04); ep.lineTo(0.3, -0.15);
  ep.quadraticCurveTo(0.27, -0.2, 0.2, -0.2); ep.lineTo(-0.08, -0.16); ep.quadraticCurveTo(-0.16, -0.14, -0.16, -0.06); ep.closePath();
  const plates = [-1, 1].map(s => mesh(sideExtrude(ep, 0.008, 0.002), M.carbon, flap, s * (W.span / 2 + 0.004), 0, 0));
  const wy = wing.position.y, wz = -wing.position.z, neckShape = strip([[wz - 0.24, 0.95], [wz - 0.22, wy + 0.04], [wz - 0.06, wy + 0.07], [wz + 0.02, wy + 0.025]], 0.04, 0.026);
  const necks = [-1, 1].map(s => mesh(sideExtrude(neckShape, 0.016, 0.003), M.carbon, body, s * 0.42, 0, 0));
  part('wing', 'Rear wing', 'aero-balance', [plane, gurney, ...plates, ...necks], [0, 1.6, -0.7], [wing, ...necks], fromBody([0, 1.6, -0.7]));

  // pose() inputs: a finite number replaces the old value; an array-like fills by index, skipping what isn't finite
  const num = (v, old) => (typeof v === 'number' && Number.isFinite(v) ? v : old);
  const fill = (dst, src) => { if (src && typeof src.length === 'number') for (let i = 0; i < dst.length; i++) dst[i] = num(src[i], dst[i]); };
  // a rod between two points: unit cylinder along y, stretched and turned each frame
  const Y = new Vector3(0, 1, 0), tmpQ = new Quaternion(), tmpD = new Vector3();
  const rodGeo = new CylinderGeometry(1, 1, 1, 10); rodGeo.translate(0, 0.5, 0);
  const rod = (radius, m) => { const r = new Mesh(rodGeo, m); r.userData.radius = radius; car.add(r); return r; };
  const place = (r, a, b) => {
    tmpD.subVectors(b, a); const len = tmpD.length();
    r.position.copy(a); r.quaternion.copy(tmpQ.setFromUnitVectors(Y, tmpD.normalize()));
    r.scale.set(r.userData.radius, len, r.userData.radius);
  };
  const springGeo = new TubeGeometry(new Helix(7, 0.055), 140, 0.009, 6, false);

  // the four corners: steer (toe) > tilt (camber) > side (mirrored for the right) > tyre, wheel, disc, caliper, upright
  const marker = (parent, x, y, z) => { const o = new Object3D(); o.position.set(x, y, z); parent.add(o); return o; };
  const corners = [];
  for (const [key, s, front] of [['fl', 1, true], ['fr', -1, true], ['rl', 1, false], ['rr', -1, false]]) {
    const t = front ? TY.f : TY.r, half = front ? HALF.f : HALF.r, z = (front ? 1 : -1) * ZF;
    const name = (front ? 'Front ' : 'Rear ') + (s > 0 ? 'left' : 'right');
    const root = new Group(); root.position.set(s * half, t.r, z); car.add(root);
    const steer = new Group(), tilt = new Group(), side = new Group(); side.scale.x = s;
    root.add(steer); steer.add(tilt); tilt.add(side);

    const geo = tyreGeometry(t.r, t.w), tyre = mesh(geo, M.rubber, side);
    const rimMesh = mesh(rimGeometry(t.w), M.rim, side), face = mesh(wheelFaceGeometry(t.w), M.rim, side);
    const [rOut, rIn] = front ? [0.19, 0.125] : [0.175, 0.115];
    const disc = mesh(discGeometry(rOut, rIn), M.disc, side, -0.03), caliper = mesh(caliperGeometry(rOut), M.caliper, side, -0.03);
    const upright = mesh(uprightGeometry(), M.link, side, -0.1);

    const patch = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ color: C.patch, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }));
    patch.rotation.x = -Math.PI / 2; car.add(patch);

    const arms = [rod(0.013, M.link), rod(0.013, M.link), rod(0.015, M.link), rod(0.015, M.link)];
    const spring = new Mesh(springGeo, M.spring); car.add(spring);
    const damper = rod(0.02, M.carbon);
    const dz = front ? -0.07 : 0.07; // coilover sits just inboard of the axle line
    const c = {
      key, s, front, t, z, root, steer, tilt, tyre, patch, arms, spring, damper,
      base: Float32Array.from(geo.attributes.position.array),
      upUp: marker(tilt, -s * 0.13, 0.15, 0), upLo: marker(tilt, -s * 0.14, -0.14, 0),
      inUp: [marker(body, s * 0.42, t.r + 0.15, z + 0.16), marker(body, s * 0.42, t.r + 0.15, z - 0.16)],
      inLo: [marker(body, s * 0.32, t.r - 0.14, z + 0.21), marker(body, s * 0.32, t.r - 0.14, z - 0.21)],
      top: marker(body, s * 0.5, t.r + 0.36, z + dz), arbEnd: marker(body, s * 0.47, t.r + 0.02, z + (front ? -0.24 : 0.24)),
    };
    const out = front ? 0.5 : -0.5, loc = v => [v[0] * s, v[1], v[2]]; // side is mirrored for the right-hand wheels
    const ex = { tyre: [s * 1.6, 0.15, out], wheel: [s * 1.15, 0.15, out], disc: [s * 0.78, 0.15, out], upright: [s * 0.48, 0.2, out] };
    part('tyre-' + key, name + ' tyre', 'pressure', [tyre], ex.tyre, [tyre], loc(ex.tyre));
    part('wheel-' + key, name + ' wheel', 'camber', [rimMesh, face], ex.wheel, [rimMesh, face], loc(ex.wheel));
    part('disc-' + key, name + ' brake disc', 'brake-bias', [disc, caliper], ex.disc, [disc, caliper], loc(ex.disc));
    part('upright-' + key, name + ' upright', 'toe', [upright], ex.upright, [upright], loc(ex.upright));
    part('wishbone-' + key, name + ' wishbones', 'camber', arms, [s * 0.22, 0.32, out * 0.6]);
    part('spring-' + key, name + ' spring', 'springs', [spring], [s * 0.05, 0.85, out * 0.6]);
    part('damper-' + key, name + ' damper', 'dampers', [damper], [s * 0.3, 0.65, out * 0.6]);
    corners.push(c);
  }

  // anti-roll bars: a bar across the car, a drop link down to each lower wishbone
  const arbs = [true, false].map(front => {
    const a = { front, bar: rod(0.016, M.spring), links: [rod(0.009, M.spring), rod(0.009, M.spring)], c: corners.filter(c => c.front === front) };
    part(front ? 'arb-front' : 'arb-rear', front ? 'Front anti-roll bar' : 'Rear anti-roll bar', 'anti-roll', [a.bar, ...a.links], [0, 0.48, front ? 0.85 : -0.85]);
    return a;
  });

  // state, tweens and the render loop
  const st = { ...START }, tw = new Map(), cam = { pos: new Vector3(...VIEWS['three-quarter'].pos), at: new Vector3(...VIEWS['three-quarter'].at) };
  let viewName = 'three-quarter', lastText = null, running = false, camTween = null;
  camera.position.copy(cam.pos);
  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(cam.at); controls.enableZoom = false; controls.enablePan = false; controls.rotateSpeed = 0.7;
  controls.minPolarAngle = 0.02; controls.maxPolarAngle = Math.PI * 0.48;
  canvas.style.touchAction = 'pan-y'; // a vertical swipe still scrolls the page; a sideways one turns the car
  controls.update();

  const go = (key, v) => {
    if (reduce) { st[key] = v; tw.delete(key); } else tw.set(key, { a: st[key], b: v, t0: performance.now() });
    applied = false; request();
  };
  const D = 320;

  // the tyre's shape: flat is how far its bottom is pushed up (m), bulge how far the sidewalls bow out, grow its size
  const tyreFlat = p => lerp3(0.05, 0.016, 0.005, p), tyreBulge = p => lerp3(0.03, 0.008, 0, p);
  function shapeTyre(c, flat, bulge, grow) {
    const g = c.tyre.geometry, a = g.attributes.position, arr = a.array, b = c.base, r = c.t.r, w = c.t.w, rf = RIM + 0.012, floorY = -(r - flat);
    for (let i = 0; i < arr.length; i += 3) {
      let x = b[i], y = b[i + 1] * grow, z = b[i + 2] * grow;
      const rho = Math.hypot(y, z), down = rho ? Math.max(0, -y / rho) : 0, wall = Math.sin(Math.PI * clamp((rho - rf) / (r - rf), 0, 1));
      if (Math.abs(x) > w / 2 - 0.035) x += Math.sign(x) * bulge * down * down * wall;
      if (y < floorY) y = floorY;
      arr[i] = x; arr[i + 1] = y; arr[i + 2] = z;
    }
    a.needsUpdate = true;
    // smooth normals as BufferGeometry.computeVertexNormals() makes them (area-weighted faces), without its temporary vectors,
    // because pose() reshapes the tyres every frame
    const nAttr = g.attributes.normal, n = nAttr.array, idx = g.index.array;
    n.fill(0);
    for (let t = 0; t < idx.length; t += 3) {
      const ia = idx[t] * 3, ib = idx[t + 1] * 3, ic = idx[t + 2] * 3;
      const cbx = arr[ic] - arr[ib], cby = arr[ic + 1] - arr[ib + 1], cbz = arr[ic + 2] - arr[ib + 2];
      const abx = arr[ia] - arr[ib], aby = arr[ia + 1] - arr[ib + 1], abz = arr[ia + 2] - arr[ib + 2];
      const nx = cby * abz - cbz * aby, ny = cbz * abx - cbx * abz, nz = cbx * aby - cby * abx;
      n[ia] += nx; n[ia + 1] += ny; n[ia + 2] += nz; n[ib] += nx; n[ib + 1] += ny; n[ib + 2] += nz; n[ic] += nx; n[ic + 1] += ny; n[ic + 2] += nz;
    }
    for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; }
    nAttr.needsUpdate = true;
  }

  // the pose for the lab (WO8g), in dyn's units and signs; see api.pose. rest() is the car standing still
  const PZ = { on: false, heave: 0, pitch: 0, roll: 0, travel: [0, 0, 0, 0], squash: [0, 0, 0, 0], steer: [0, 0] };
  const rest = () => { PZ.heave = PZ.pitch = PZ.roll = 0; PZ.travel.fill(0); PZ.steer.fill(0); corners.forEach((c, i) => { PZ.squash[i] = c.front ? SQUASH0.f : SQUASH0.r; }); };
  rest();
  const PIV = new Vector3(0, CG.y - RIDE0, CG.z), PIV0 = new Vector3(), PIV1 = new Vector3(); // the CG in the body's own coordinates
  const skinMats = skin.flatMap(o => [].concat(o.material)), A = new Vector3(), B = new Vector3();
  const PTS = {}; // what points() returns: the same object every time, refreshed by apply()
  for (const c of corners) {
    PTS[c.key] = { spring: [new Vector3(), new Vector3()], damper: [new Vector3(), new Vector3()] };
    c.w = { upUp: new Vector3(), upLo: new Vector3(), inUp0: new Vector3(), inUp1: new Vector3(), inLo0: new Vector3(), inLo1: new Vector3(), top: new Vector3(), arbEnd: new Vector3(), seat: new Vector3(), arbFoot: new Vector3() };
    c.ex = { wb: byId['wishbone-' + c.key].explode, spring: byId['spring-' + c.key].explode, damper: byId['damper-' + c.key].explode };
  }
  let applied = false;
  const moved = (v, from, dir, ex) => v.copy(from).addScaledVector(dir, ex);

  // put the whole car in its current state: set()'s values, and the pose on top while one is active. Allocates nothing.
  function apply() {
    const lo = RANGE.ride[0], hi = RANGE.ride[1], dF = lerp(lo, hi, st.rideFront), dR = lerp(lo, hi, st.rideRear);
    const camber = st.camber * RANGE.camber * DEG, toe = (st.toe - 0.5) * 2 * RANGE.toe * DEG, ex = st.explode, on = PZ.on;
    body.position.set(0, (dF + dR) / 2, 0);
    body.rotation.set(Math.atan((dR - dF) / GT3.wheelbase), 0, on ? 0 : st.roll * RANGE.roll * DEG);
    if (on) { // the pose turns the body about the CG, on top of set()'s static ride heights: position + R0 c - R c, then heave
      PIV0.copy(PIV).applyEuler(body.rotation);
      body.rotation.x += PZ.pitch; body.rotation.z = PZ.roll;
      PIV1.copy(PIV).applyEuler(body.rotation);
      body.position.add(PIV0).sub(PIV1); body.position.y += PZ.heave;
    }
    flap.rotation.x = lerp(RANGE.wing[0], RANGE.wing[1], st.wing) * DEG;
    for (let i = 0; i < corners.length; i++) {
      const c = corners[i];
      c.tilt.rotation.z = c.s * camber;
      if (c.front) c.steer.rotation.y = c.s * toe + (on ? PZ.steer[i] : 0);
      const l = on ? 0 : c.key === 'fl' ? st.lift : 0; // set()'s lift: the inside front wheel in a left-hand corner, which roll lifts
      const p = st.pressure, grow = 1 + 0.012 * (p - 0.5);
      let flat, bulge;
      if (on) { flat = clamp(PZ.squash[i], 0, c.t.r - RIM - 0.02); bulge = flat * tyreBulge(p) / tyreFlat(p); } // a lifted tyre (squash 0) is round
      else { flat = tyreFlat(p) * (1 - l); bulge = tyreBulge(p) * (1 - l); }
      if (c.flat !== flat || c.bulge !== bulge || c.grow !== grow) { shapeTyre(c, flat, bulge, grow); c.flat = flat; c.bulge = bulge; c.grow = grow; }
      // the wheel: set() lowers it by half the squash; the pose puts its centre at dyn's zu = zb + travel above the rest height
      const zb = PZ.heave - (c.z - CG.z) * PZ.pitch + c.root.position.x * PZ.roll;
      c.root.position.y = on ? c.t.r - (c.front ? SQUASH0.f : SQUASH0.r) + zb + PZ.travel[i] : c.t.r - flat * 0.5 + l * 0.05;
      // contact patch: longer and wider with less pressure, narrower and further in with more camber; under the tyre's bottom
      const len = 2 * Math.sqrt(Math.max(0, c.t.r ** 2 - (c.t.r - flat) ** 2)), wid = c.t.w * (0.95 + 0.1 * (1 - p)) * (1 - 0.45 * st.camber);
      c.patch.scale.set(wid, len, 1);
      c.patch.position.set(c.root.position.x - c.s * st.camber * c.t.w * 0.25, on ? c.root.position.y - (c.t.r - flat) + 0.004 : 0.004, c.z);
      c.patch.rotation.z = c.front ? c.s * toe + (on ? PZ.steer[i] : 0) : 0;
      c.patch.visible = ex < 0.02 && (on ? flat > 0 : l < 0.2);
    }
    // explode: work out the rods from the assembled car first, then move every part out along its own vector
    car.updateMatrixWorld(true);
    for (const c of corners) {
      const w = c.w;
      c.upUp.getWorldPosition(w.upUp); c.upLo.getWorldPosition(w.upLo); c.top.getWorldPosition(w.top); c.arbEnd.getWorldPosition(w.arbEnd);
      c.inUp[0].getWorldPosition(w.inUp0); c.inUp[1].getWorldPosition(w.inUp1); c.inLo[0].getWorldPosition(w.inLo0); c.inLo[1].getWorldPosition(w.inLo1);
    }
    body.position.addScaledVector(byId.body.explode, ex);
    for (const p of parts) for (const o of p.movers) o.position.copy(o.userData.home).addScaledVector(p.rel, ex);
    for (const c of corners) {
      const w = c.w, e = c.ex, pt = PTS[c.key];
      place(c.arms[0], moved(A, w.inUp0, e.wb, ex), moved(B, w.upUp, e.wb, ex));
      place(c.arms[1], moved(A, w.inUp1, e.wb, ex), moved(B, w.upUp, e.wb, ex));
      place(c.arms[2], moved(A, w.inLo0, e.wb, ex), moved(B, w.upLo, e.wb, ex));
      place(c.arms[3], moved(A, w.inLo1, e.wb, ex), moved(B, w.upLo, e.wb, ex));
      // the coilover's lower end sits on the lower wishbone, 72 % of the way out to the upright; its top on the body
      w.seat.copy(w.inLo0).add(w.inLo1).multiplyScalar(0.5).lerp(w.upLo, 0.72);
      place(c.damper, moved(pt.damper[1], w.seat, e.damper, ex), moved(pt.damper[0], w.top, e.damper, ex));
      const sa = moved(pt.spring[1], w.seat, e.spring, ex), sb = moved(pt.spring[0], w.top, e.spring, ex);
      tmpD.subVectors(sb, sa); c.spring.position.copy(sa); c.spring.scale.set(1, tmpD.length(), 1);
      c.spring.quaternion.copy(tmpQ.setFromUnitVectors(Y, tmpD.normalize()));
      w.arbFoot.copy(w.inLo0).add(w.inLo1).multiplyScalar(0.5).lerp(w.upLo, 0.5);
    }
    for (const a of arbs) {
      const e = byId[a.front ? 'arb-front' : 'arb-rear'].explode, [l, r] = a.c;
      place(a.bar, moved(A, l.w.arbEnd, e, ex), moved(B, r.w.arbEnd, e, ex));
      for (let i = 0; i < 2; i++) place(a.links[i], moved(A, a.c[i].w.arbEnd, e, ex), moved(B, a.c[i].w.arbFoot, e, ex));
    }
    shade.material.opacity = 1 - ex;
    // x-ray: the body fades so the wheels and suspension show through
    const op = lerp(1, 0.2, st.xray * (1 - ex));
    for (const m of skinMats) { m.opacity = op; m.depthWrite = op > 0.99; }
    applied = true;
  }

  function frame(now) {
    let busy = false;
    for (const [k, t] of tw) {
      const u = Math.min(1, (now - t.t0) / D); st[k] = lerp(t.a, t.b, ease(u));
      if (u < 1) busy = true; else tw.delete(k);
    }
    if (camTween) {
      const u = Math.min(1, (now - camTween.t0) / (D * 1.6)), e = ease(u);
      camera.position.lerpVectors(camTween.p0, camTween.p1, e); controls.target.lerpVectors(camTween.a0, camTween.a1, e);
      if (u < 1) busy = true; else camTween = null;
    }
    apply(); controls.update(); renderer.render(scene, camera);
    if (busy) requestAnimationFrame(frame); else running = false;
  }
  function request() { if (!running) { running = true; requestAnimationFrame(frame); } }
  controls.addEventListener('change', request);
  controls.addEventListener('start', () => { camTween = null; viewName = null; syncViews(); });

  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    const fit = (p, a) => fitPos(p, a, camera.fov * DEG, camera.aspect);
    if (camTween) camTween.p1 = fit(camTween.p1, camTween.a1); else { camera.position.copy(fit(camera.position, controls.target)); controls.update(); }
    request();
  };
  new ResizeObserver(resize).observe(stage);

  // the figure's own controls
  const text = fig.querySelector('.demo__text'), viewBtns = [...fig.querySelectorAll('button[data-view]')];
  function syncViews() { viewBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.view === viewName)); }
  const say = (param, v) => { const s = TEXT[param] && TEXT[param][bucket(v)]; if (text && s && s !== lastText) { text.textContent = s; lastText = s; } };

  const api = {
    parts: parts.map(({ id, label, setting }) => ({ id, label, setting })),
    set(param, v) {
      v = +v; if (!PARAMS.includes(param) || !Number.isFinite(v)) return;
      go(param, clamp(v, 0, 1));
    },
    view(name) {
      const v = VIEWS[name]; if (!v) return;
      viewName = name; syncViews(); go('xray', XRAY[name] ? 1 : 0);
      const a1 = new Vector3(...v.at), p1 = fitPos(new Vector3(...v.pos), a1, camera.fov * DEG, camera.aspect);
      if (reduce) { camTween = null; camera.position.copy(p1); controls.target.copy(a1); request(); return; }
      camTween = { p0: camera.position.clone(), p1, a0: controls.target.clone(), a1, t0: performance.now() }; request();
    },
    explode(t) { t = +t; if (Number.isFinite(t)) go('explode', clamp(t, 0, 1)); },
    highlight(id) {
      for (const p of parts) for (const o of p.objs) for (const m of [].concat(o.material)) if (m.emissive) m.emissive.copy(C.hi).multiplyScalar(p.id === id ? 0.5 : 0); // lit lines have none
      request();
    },
    // pose(p): the car as the physics core (assets/dynamics.js) has it, for the dynamics lab. True scale, metres and radians, in
    // dyn's signs (ISO 8855: x forward, y left, z up; dyn's section 2). Every key is optional; a missing one keeps its last value.
    // Applied at once, no tween and no allocation: call it every frame. It never scales (the lab's "exaggerate" switch scales
    // the values before the call).
    //   heave   m, the body up from rest                                (dyn sample().heave)
    //   pitch   rad, nose down positive                                 (sample().pitch)
    //   roll    rad, left side up positive (a left-hand corner rolls the body that way)   (sample().roll)
    //     The body turns about the CG (1.485 m behind the front axle, 0.419 m up, dyn's a and h), so above a wheel it moves
    //     zb = heave - xs pitch + ys roll, xs metres ahead of the CG, ys metres to the left (dyn's 2.3, small angles).
    //   travel  [fl, fr, rl, rr] m, x = zu - zs: the wheel up towards the body, positive in bump  (sample().wheels[i].travel)
    //     The wheel centre sits at its rest height + zb + travel: dyn's zu.
    //   squash  [fl, fr, rl, rr] m, the tyre's whole deflection, as dyn's sample().wheels[i].deflection (it includes the
    //     static 9.9 mm front and 11.4 mm rear). It flattens the tyre below the wheel centre and does not move the wheel, so on
    //     a flat road dyn's values put the tyre's bottom on the ground and over a kerb on top of it. 0 is a tyre off the road:
    //     round, with no contact patch. That is how a pose lifts a wheel; set('lift') is set()'s own picture of it.
    //   steer   [left, right] rad, road-wheel angle of each front wheel, positive to the left (sample().steer for both).
    //     Rear wheels never steer.
    // While a pose is active, set() keeps taking values and tweening them, and the pose does not touch them: camber, toe and
    // wing still show, and the tyre's pressure still shapes its sidewall bulge and patch width; the static ride heights stay
    // under the pose (heave is from there). set()'s roll and lift wait. pose(null) hands the car back to set() and resets the
    // pose to rest, so the next pose() starts from the car standing still.
    pose(p) {
      if (p === null) { PZ.on = false; rest(); applied = false; request(); return; }
      if (typeof p !== 'object') return;
      PZ.heave = num(p.heave, PZ.heave); PZ.pitch = num(p.pitch, PZ.pitch); PZ.roll = num(p.roll, PZ.roll);
      fill(PZ.travel, p.travel); fill(PZ.squash, p.squash); fill(PZ.steer, p.steer);
      PZ.on = true; applied = false; request();
    },
    // points(): each corner's spring and damper ends in world space, metres: { fl: { spring: [top, bottom], damper: [top,
    // bottom] }, fr, rl, rr }, each end a three.js Vector3. World axes are three.js's: x to the car's left, y up, z forward,
    // origin on the ground under the middle of the wheelbase. The tops sit on the body, the bottoms on the lower wishbone,
    // so they move with the body, travel and steer as the drawn coilovers do (and fly out with explode()). The same object
    // comes back every call, current after the last pose() or set(): copy what you keep.
    points() { if (!applied) apply(); return PTS; },
  };

  viewBtns.forEach(b => b.addEventListener('click', () => api.view(b.dataset.view)));
  fig.querySelectorAll('input[data-param]').forEach(inp => {
    inp.addEventListener('input', () => {
      const { param, view } = inp.dataset;
      api.set(param, inp.value); say(param, +inp.value);
      if (view && viewName !== view) api.view(view);
    });
  });
  syncViews(); resize();
  fig.classList.add('ready');
  window.car3d = api;
  document.dispatchEvent(new CustomEvent('car3d:ready', { detail: api }));
  return api;
}
