// The 3D car on the setups page (WO8a). A generic GT3-style car built from three.js primitives: no make, no livery.
// mount(figure) draws it into the figure's canvas, wires the figure's view buttons and sliders, then sets window.car3d
// and fires 'car3d:ready' on document. API: set(param, v), view(name), explode(t), highlight(id | null), parts.
// Renders on demand only (while a change is tweening or the car is dragged). Reduced motion: every change is instant.
// Every colour is read from tokens.css. Angles are exaggerated on purpose, so they can be seen.
import {
  Scene, PerspectiveCamera, WebGLRenderer, Group, Object3D, Mesh, MeshStandardMaterial, MeshBasicMaterial,
  BoxGeometry, CylinderGeometry, CircleGeometry, PlaneGeometry, LatheGeometry, ExtrudeGeometry, TubeGeometry,
  Shape, Curve, Vector2, Vector3, Quaternion, Color, HemisphereLight, DirectionalLight, DoubleSide, SRGBColorSpace,
  OrbitControls,
} from './vendor/three/three.min.js';

// rough GT3 numbers in metres, not sourced yet: WO8b replaces them with the manuals' figures
const DIM = {
  wheelbase: 2.7, trackF: 1.66, trackR: 1.64, width: 2.0, noseZ: 2.42, tailZ: -2.22, roof: 1.17,
  tyreF: { r: 0.34, w: 0.30 }, tyreR: { r: 0.355, w: 0.31 }, rim: 0.23,
};
// how far each control moves the car, exaggerated so it shows: degrees and metres
const RANGE = { camber: 8, toe: 6, roll: 5, wing: [3, 18], ride: [-0.04, 0.06] };
const PARAMS = ['pressure', 'camber', 'toe', 'rideFront', 'rideRear', 'wing', 'roll'];
const START = { pressure: 0.5, camber: 0, toe: 0.5, rideFront: 0.5, rideRear: 0.5, wing: 0.5, roll: 0, explode: 0, xray: 0 };
const VIEWS = {
  'three-quarter': { pos: [4.6, 2.3, 5.4], at: [0, 0.5, 0.1] },
  front: { pos: [0, 0.5, 4.4], at: [0, 0.38, 0] },
  top: { pos: [-0.01, 6.4, 0], at: [0, 0, 0] }, // nose to the right, so the long car fills the wide frame
  side: { pos: [8.2, 0.9, 0], at: [0, 0.5, 0] },
  rear: { pos: [0, 1.3, -7.4], at: [0, 0.6, 0] },
};
const XRAY = { front: 1, top: 1, rear: 1 }; // views where the body turns see-through, so the wheels show
const TEXT = {
  pressure: ['Less pressure: more grip, more rolling drag, and heat builds faster. A cool or unworn middle means the pressure is too low, with the edges running hotter.',
    'About right: the middle and the edges run at about the same temperature.',
    'More pressure: less grip, less rolling drag, and less heat build-up. A hot or worn middle means the pressure is too high.'],
  toe: ['More toe-in at the front: more stability, less heat and a more sluggish response.',
    'The front wheels point straight ahead.',
    'More toe-out at the front: quicker turn-in, less stability in a straight line, and more tyre heat and wear.'],
};

const DEG = Math.PI / 180, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const ease = t => 1 - Math.pow(1 - t, 3), bucket = v => v < 0.34 ? 0 : v > 0.66 ? 2 : 1;
const lerp3 = (lo, mid, hi, t) => t < 0.5 ? lerp(lo, mid, t * 2) : lerp(mid, hi, (t - 0.5) * 2);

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

// a coil spring, one unit tall, standing on the origin
class Helix extends Curve {
  constructor(turns, radius) { super(); this.turns = turns; this.radius = radius; }
  getPoint(t, out = new Vector3()) { const a = t * this.turns * Math.PI * 2; return out.set(Math.cos(a) * this.radius, t, Math.sin(a) * this.radius); }
}

// the side outline of the lower body, as (z, y), with the wheel arches cut out
function bodyShape(bevel) {
  const s = new Shape(), y0 = 0.12, zF = DIM.wheelbase / 2;
  const arch = (z, r) => {
    const rad = r + 0.045 + bevel, dy = r - y0, dx = Math.sqrt(rad * rad - dy * dy), b = Math.atan2(dy, dx);
    s.lineTo(z - dx, y0); s.absarc(z, r, rad, Math.PI + b, -b, true);
  };
  s.moveTo(DIM.tailZ + 0.04, y0);
  arch(-zF, DIM.tyreR.r);
  arch(zF, DIM.tyreF.r);
  s.lineTo(DIM.noseZ - 0.08, y0);
  s.lineTo(DIM.noseZ, 0.2);
  s.lineTo(DIM.noseZ - 0.03, 0.44);
  s.splineThru([new Vector2(1.9, 0.62), new Vector2(1.35, 0.77), new Vector2(0.55, 0.81)]);
  s.lineTo(-1.6, 0.86);
  s.lineTo(DIM.tailZ + 0.02, 0.84);
  s.lineTo(DIM.tailZ, 0.32);
  s.lineTo(DIM.tailZ + 0.04, y0);
  return s;
}

function cabinShape() {
  const s = new Shape();
  s.moveTo(0.62, 0.78);
  s.lineTo(-0.12, 1.14);
  s.lineTo(-0.72, DIM.roof);
  s.splineThru([new Vector2(-1.3, 1.06), new Vector2(-1.8, 0.86)]);
  s.lineTo(0.62, 0.78);
  return s;
}

// an extruded side outline, turned so the extrusion runs across the car (x), centred
function extrudeAcross(shape, width, bevel) {
  const g = new ExtrudeGeometry(shape, { depth: width - 2 * bevel.t, bevelEnabled: true, bevelThickness: bevel.t, bevelSize: bevel.s, bevelSegments: 3, curveSegments: 28 });
  g.rotateY(-Math.PI / 2); g.translate(width / 2 - bevel.t, 0, 0);
  return g;
}

// narrow a slab-sided extrusion: f(y, z) is the share of the full width kept at that height and length
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
function taper(g, f) {
  const a = g.attributes.position.array;
  for (let i = 0; i < a.length; i += 3) a[i] *= f(a[i + 1], a[i + 2]);
  g.computeVertexNormals();
  return g;
}

// the tyre: a lathe of its cross-section, turned so the axle is x. Points are (radius, axial).
function tyreGeometry(r, w) {
  const rim = DIM.rim + 0.004, h = w / 2, side = [[rim, -h + 0.03], [rim + 0.02, -h - 0.002], [r - 0.08, -h - 0.012], [r - 0.035, -h - 0.008], [r, -h + 0.025]];
  const pts = side.map(([a, b]) => new Vector2(a, b)).concat(side.slice().reverse().map(([a, b]) => new Vector2(a, -b)));
  const g = new LatheGeometry(pts, 48);
  g.rotateZ(Math.PI / 2);
  return g;
}

export function mount(fig) {
  const canvas = fig.querySelector('canvas'), stage = canvas.parentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new WebGLRenderer({ canvas, antialias: true }); // throws without WebGL: the loader then hides the figure
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const tok = tokenReader();
  const C = {
    bg: tok('--color-paper-3'), floor: tok('--color-paper-2'), shadow: tok('--color-paper'), paint: tok('--color-ink-2'),
    glass: tok('--color-paper'), carbon: tok('--color-paper-2'), tyre: tok('--color-rule-2'), metal: tok('--color-muted'),
    link: tok('--color-rule-2'), light: tok('--color-ink'), patch: tok('--color-focus'), hi: tok('--color-focus'),
  };
  renderer.setClearColor(C.bg);

  const scene = new Scene(), camera = new PerspectiveCamera(32, 16 / 10, 0.1, 60);
  scene.add(new HemisphereLight(C.light, C.shadow, 1.7));
  const sun = new DirectionalLight(C.light, 2.4); sun.position.set(3, 6, 4); scene.add(sun);
  const back = new DirectionalLight(C.light, 0.9); back.position.set(-4, 3, -5); scene.add(back);

  const floor = new Mesh(new CircleGeometry(4.2, 64), new MeshBasicMaterial({ color: C.floor }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const shade = new Mesh(new PlaneGeometry(2.1, 4.9), new MeshBasicMaterial({ color: C.shadow, transparent: true, opacity: 0.75, depthWrite: false }));
  shade.rotation.x = -Math.PI / 2; shade.position.y = 0.002; scene.add(shade);

  const mat = (color, o = {}) => new MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.1, ...o });
  const car = new Group(); scene.add(car);
  const body = new Group(); car.add(body);
  const parts = [], byId = {};
  const part = (id, label, setting, objs, explode) => { const p = { id, label, setting, objs, explode: new Vector3(...explode) }; parts.push(p); byId[id] = p; return p; };

  // body: lower tub, cabin and roof, all see-through in the x-ray views
  const skin = [];
  // a rounder nose and tail seen from above, and sides that lean in towards the top
  const tubGeo = taper(extrudeAcross(bodyShape(0.04), DIM.width, { t: 0.06, s: 0.04 }),
    (y, z) => 1 - 0.16 * smooth((z - 1.7) / 0.72) - 0.08 * smooth((-1.75 - z) / 0.47) - 0.05 * smooth((y - 0.55) / 0.3));
  const cabGeo = taper(extrudeAcross(cabinShape(), 1.36, { t: 0.05, s: 0.03 }), y => 1 - 0.22 * smooth((y - 0.8) / 0.37));
  const tub = new Mesh(tubGeo, mat(C.paint, { roughness: 0.35, metalness: 0.2, transparent: true }));
  const cabin = new Mesh(cabGeo, mat(C.glass, { roughness: 0.15, metalness: 0.3, transparent: true }));
  const roof = new Mesh(new BoxGeometry(1.0, 0.03, 0.62), mat(C.paint, { roughness: 0.35, metalness: 0.2, transparent: true }));
  roof.position.set(0, DIM.roof + 0.02, -0.44);
  body.add(tub, cabin, roof); skin.push(tub, cabin, roof);
  part('body', 'Body', null, [tub, cabin, roof], [0, 1.0, 0]);

  const splitter = new Mesh(new BoxGeometry(1.9, 0.025, 0.24), mat(C.carbon, { roughness: 0.7 }));
  splitter.position.set(0, 0.1, DIM.noseZ - 0.1); body.add(splitter);
  part('splitter', 'Front splitter', 'aero-balance', [splitter], [0, 0.2, 1.1]);

  const wing = new Group(); wing.position.set(0, 1.13, DIM.tailZ + 0.2); body.add(wing);
  const flap = new Group(); wing.add(flap);
  const plane = new Mesh(new BoxGeometry(1.76, 0.03, 0.32), mat(C.carbon, { roughness: 0.6 }));
  const plates = [-1, 1].map(s => { const m = new Mesh(new BoxGeometry(0.012, 0.22, 0.4), mat(C.carbon, { roughness: 0.6 })); m.position.set(s * 0.885, -0.02, 0); return m; });
  flap.add(plane, ...plates);
  const necks = [-1, 1].map(s => { const m = new Mesh(new BoxGeometry(0.02, 0.29, 0.09), mat(C.carbon, { roughness: 0.6 })); m.position.set(s * 0.36, 0.99, DIM.tailZ + 0.26); body.add(m); return m; });
  part('wing', 'Rear wing', 'aero-balance', [plane, ...plates, ...necks], [0, 1.6, -0.7]);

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

  // the four corners: steer (toe) > tilt (camber) > tyre, wheel, disc, upright
  const marker = (parent, x, y, z) => { const o = new Object3D(); o.position.set(x, y, z); parent.add(o); return o; };
  const corners = [];
  for (const [key, s, front] of [['fl', 1, true], ['fr', -1, true], ['rl', 1, false], ['rr', -1, false]]) {
    const t = front ? DIM.tyreF : DIM.tyreR, half = (front ? DIM.trackF : DIM.trackR) / 2, z = (front ? 1 : -1) * DIM.wheelbase / 2;
    const name = (front ? 'Front ' : 'Rear ') + (s > 0 ? 'left' : 'right');
    const root = new Group(); root.position.set(s * half, t.r, z); car.add(root);
    const steer = new Group(), tilt = new Group(); root.add(steer); steer.add(tilt);

    const geo = tyreGeometry(t.r, t.w), tyre = new Mesh(geo, mat(C.tyre, { roughness: 0.9, side: DoubleSide }));
    const rimMesh = new Mesh(new CylinderGeometry(DIM.rim, DIM.rim, t.w - 0.03, 32), mat(C.metal, { roughness: 0.3, metalness: 0.6 }));
    rimMesh.rotation.z = Math.PI / 2;
    const cap = new Mesh(new CylinderGeometry(0.07, 0.07, 0.02, 20), mat(C.carbon, { metalness: 0.4 }));
    cap.rotation.z = Math.PI / 2; cap.position.x = s * (t.w / 2 - 0.01);
    const wheel = new Group(); wheel.add(rimMesh, cap);
    const disc = new Mesh(new CylinderGeometry(0.18, 0.18, 0.032, 32), mat(C.metal, { roughness: 0.5, metalness: 0.7 }));
    disc.rotation.z = Math.PI / 2; disc.position.x = -s * 0.06;
    const upright = new Mesh(new BoxGeometry(0.06, 0.34, 0.12), mat(C.link, { metalness: 0.4 }));
    upright.position.x = -s * 0.12;
    tilt.add(tyre, wheel, disc, upright);

    const patch = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ color: C.patch, transparent: true, opacity: 0.9, depthWrite: false }));
    patch.rotation.x = -Math.PI / 2; car.add(patch);

    const linkMat = mat(C.link, { metalness: 0.4 });
    const arms = [rod(0.014, linkMat), rod(0.014, linkMat), rod(0.016, linkMat), rod(0.016, linkMat)];
    const spring = new Mesh(springGeo, mat(C.metal, { roughness: 0.4, metalness: 0.5 })); car.add(spring);
    const damper = rod(0.022, mat(C.carbon, { metalness: 0.5 }));
    const dz = front ? -0.07 : 0.07; // coilover sits just inboard of the axle line
    const c = {
      key, s, front, t, z, root, steer, tilt, tyre, wheel, disc, upright, patch, arms, spring, damper,
      base: Float32Array.from(geo.attributes.position.array),
      upUp: marker(tilt, -s * 0.13, 0.15, 0), upLo: marker(tilt, -s * 0.14, -0.14, 0),
      inUp: [marker(body, s * 0.42, t.r + 0.17, z + 0.16), marker(body, s * 0.42, t.r + 0.17, z - 0.16)],
      inLo: [marker(body, s * 0.31, t.r - 0.12, z + 0.21), marker(body, s * 0.31, t.r - 0.12, z - 0.21)],
      top: marker(body, s * 0.46, t.r + 0.36, z + dz), arbEnd: marker(body, s * 0.45, t.r + 0.02, z + (front ? -0.24 : 0.24)),
    };
    const out = front ? 0.5 : -0.5;
    part('tyre-' + key, name + ' tyre', 'pressure', [tyre], [s * 1.5, 0.15, out]);
    part('wheel-' + key, name + ' wheel', 'camber', [rimMesh, cap], [s * 1.05, 0.15, out]);
    part('disc-' + key, name + ' brake disc', 'brake-bias', [disc], [s * 0.72, 0.15, out]);
    part('upright-' + key, name + ' upright', 'toe', [upright], [s * 0.45, 0.2, out]);
    part('wishbone-' + key, name + ' wishbones', 'camber', arms, [s * 0.2, 0.32, out * 0.6]);
    part('spring-' + key, name + ' spring', 'springs', [spring], [s * 0.05, 0.8, out * 0.6]);
    part('damper-' + key, name + ' damper', 'dampers', [damper], [s * 0.3, 0.62, out * 0.6]);
    corners.push(c);
  }

  // anti-roll bars: a bar across the car, a drop link down to each lower wishbone
  const arbs = [true, false].map(front => {
    const m = mat(C.metal, { roughness: 0.35, metalness: 0.6 }), id = front ? 'arb-front' : 'arb-rear';
    const a = { front, bar: rod(0.016, m), links: [rod(0.009, m), rod(0.009, m)], c: corners.filter(c => c.front === front) };
    part(id, front ? 'Front anti-roll bar' : 'Rear anti-roll bar', 'anti-roll', [a.bar, ...a.links], [0, 0.48, front ? 0.85 : -0.85]);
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
    request();
  };
  const D = 320, P = new Vector3(), Q = new Vector3(), off = new Vector3();

  function shapeTyre(c, p) {
    const a = c.tyre.geometry.attributes.position, arr = a.array, b = c.base, r = c.t.r, w = c.t.w;
    const flat = lerp3(0.06, 0.02, 0.006, p), bulge = lerp3(0.045, 0.012, 0, p), grow = 1 + 0.012 * (p - 0.5), floorY = -(r - flat);
    for (let i = 0; i < arr.length; i += 3) {
      let x = b[i], y = b[i + 1] * grow, z = b[i + 2] * grow;
      const rho = Math.hypot(y, z), down = rho ? Math.max(0, -y / rho) : 0, wall = Math.sin(Math.PI * clamp((rho - DIM.rim) / (r - DIM.rim), 0, 1));
      if (Math.abs(x) > w / 2 - 0.02) x += Math.sign(x) * bulge * down * down * wall;
      if (y < floorY) y = floorY;
      arr[i] = x; arr[i + 1] = y; arr[i + 2] = z;
    }
    a.needsUpdate = true; c.tyre.geometry.computeVertexNormals();
    return flat;
  }

  function pose() {
    const [lo, hi] = RANGE.ride, dF = lerp(lo, hi, st.rideFront), dR = lerp(lo, hi, st.rideRear);
    const camber = st.camber * RANGE.camber * DEG, toe = (st.toe - 0.5) * 2 * RANGE.toe * DEG, ex = st.explode;
    body.position.set(0, (dF + dR) / 2, 0);
    body.rotation.set(Math.atan((dR - dF) / DIM.wheelbase), 0, st.roll * RANGE.roll * DEG);
    flap.rotation.x = lerp(RANGE.wing[0], RANGE.wing[1], st.wing) * DEG;
    for (const c of corners) {
      c.tilt.rotation.z = c.s * camber;
      if (c.front) c.steer.rotation.y = c.s * toe;
      if (c.p !== st.pressure) { c.flat = shapeTyre(c, st.pressure); c.p = st.pressure; }
      const flat = c.flat;
      c.root.position.y = c.t.r - flat * 0.5;
      // contact patch: longer and wider with less pressure, narrower and further in with more camber
      const len = 2 * Math.sqrt(c.t.r ** 2 - (c.t.r - flat) ** 2), wid = c.t.w * (0.95 + 0.1 * (1 - st.pressure)) * (1 - 0.45 * st.camber);
      c.patch.scale.set(wid, len, 1);
      c.patch.position.set(c.root.position.x - c.s * st.camber * c.t.w * 0.25, 0.004, c.z);
      c.patch.rotation.z = c.front ? c.s * toe : 0;
      c.patch.visible = ex < 0.02;
    }
    // explode: work out the rods from the assembled car first, then move every part out along its own vector
    car.updateMatrixWorld(true);
    const pt = o => o.getWorldPosition(new Vector3());
    const ends = corners.map(c => ({ c, upUp: pt(c.upUp), upLo: pt(c.upLo), inUp: c.inUp.map(pt), inLo: c.inLo.map(pt), top: pt(c.top), arbEnd: pt(c.arbEnd) }));
    const shift = (id, v) => v.addScaledVector(byId[id].explode, ex);
    body.position.addScaledVector(byId.body.explode, ex);
    wing.position.set(0, 1.13, DIM.tailZ + 0.2).addScaledVector(off.subVectors(byId.wing.explode, byId.body.explode), ex);
    necks.forEach((m, i) => m.position.set((i ? 1 : -1) * 0.36, 0.99, DIM.tailZ + 0.26).addScaledVector(off, ex));
    splitter.position.set(0, 0.1, DIM.noseZ - 0.1).addScaledVector(off.subVectors(byId.splitter.explode, byId.body.explode), ex);
    for (const { c, upUp, upLo, inUp, inLo, top, arbEnd } of ends) {
      const k = c.key;
      c.tyre.position.copy(byId['tyre-' + k].explode).multiplyScalar(ex);
      c.wheel.position.copy(byId['wheel-' + k].explode).multiplyScalar(ex);
      c.disc.position.set(-c.s * 0.06, 0, 0).addScaledVector(byId['disc-' + k].explode, ex);
      c.upright.position.set(-c.s * 0.12, 0, 0).addScaledVector(byId['upright-' + k].explode, ex);
      const wb = 'wishbone-' + k;
      place(c.arms[0], shift(wb, inUp[0].clone()), shift(wb, upUp.clone()));
      place(c.arms[1], shift(wb, inUp[1].clone()), shift(wb, upUp.clone()));
      place(c.arms[2], shift(wb, inLo[0].clone()), shift(wb, upLo.clone()));
      place(c.arms[3], shift(wb, inLo[1].clone()), shift(wb, upLo.clone()));
      const seat = P.copy(inLo[0]).add(inLo[1]).multiplyScalar(0.5).lerp(upLo, 0.72);
      place(c.damper, shift('damper-' + k, seat.clone()), shift('damper-' + k, top.clone()));
      const sa = shift('spring-' + k, seat.clone()), sb = shift('spring-' + k, top.clone());
      tmpD.subVectors(sb, sa); c.spring.position.copy(sa); c.spring.scale.set(1, tmpD.length(), 1);
      c.spring.quaternion.copy(tmpQ.setFromUnitVectors(Y, tmpD.normalize()));
      c.arbFoot = Q.copy(inLo[0]).add(inLo[1]).multiplyScalar(0.5).lerp(upLo, 0.5).clone();
      c.arbTop = arbEnd;
    }
    for (const a of arbs) {
      const id = a.front ? 'arb-front' : 'arb-rear', [l, r] = a.c;
      place(a.bar, shift(id, l.arbTop.clone()), shift(id, r.arbTop.clone()));
      a.links.forEach((m, i) => place(m, shift(id, a.c[i].arbTop.clone()), shift(id, a.c[i].arbFoot.clone())));
    }
    // x-ray: the body fades so the wheels and suspension show through
    const op = lerp(1, 0.12, st.xray * (1 - ex));
    for (const m of skin) { m.material.opacity = op; m.material.depthWrite = op > 0.99; }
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
    pose(); controls.update(); renderer.render(scene, camera);
    if (busy) requestAnimationFrame(frame); else running = false;
  }
  function request() { if (!running) { running = true; requestAnimationFrame(frame); } }
  controls.addEventListener('change', request);
  controls.addEventListener('start', () => { camTween = null; viewName = null; syncViews(); });

  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); request();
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
      const p1 = new Vector3(...v.pos), a1 = new Vector3(...v.at);
      if (reduce) { camTween = null; camera.position.copy(p1); controls.target.copy(a1); request(); return; }
      camTween = { p0: camera.position.clone(), p1, a0: controls.target.clone(), a1, t0: performance.now() }; request();
    },
    explode(t) { t = +t; if (Number.isFinite(t)) go('explode', clamp(t, 0, 1)); },
    highlight(id) {
      for (const p of parts) for (const m of p.objs) m.material.emissive.copy(p.id === id ? C.hi : C.shadow).multiplyScalar(p.id === id ? 0.5 : 0);
      request();
    },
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
