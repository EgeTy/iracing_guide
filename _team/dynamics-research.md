# Dynamics lab research (WO12, 12a)

Research for the physics core of the setups-page lab (`assets/dynamics.js`, branch `wo/12-dynamics-core`). This is a **textbook teaching model**, not iRacing's physics. Every parameter carries a status:

- **STANDARD**: a textbook definition or a physical constant; the equation is derived or stated here.
- **SOURCED**: read in a document, with the link next to it.
- **REPRESENTATIVE**: a plausible GT3-class value chosen for teaching; the row says how it was chosen. Never shown on the page as a fact about a real car.
- **SKETCH**: visual or qualitative only; the number has no physical source.

Reference numbers come only from `_team/dynamics-reference.py` (run it with `python _team/dynamics-reference.py`; numpy only). Its output is pasted into section 9. The builder copies reference numbers from there, never from this text and never from the JavaScript.

## Status (read this before each build step)

| Section | Content | Status |
|---|---|---|
| 1 | Quarter car, bilinear damper, motion ratio, tyre | READY |
| 2 | Full-car ride (7 DOF), roll, pitch, load transfer | READY |
| 3 | Handling: bicycle model, double-track, Magic Formula tyre, aero | READY |
| 9 | Reference values for sections 1 to 3, 6, 7, 10 and 11 (script output) | READY |
| 4 | Representative GT3 parameter set | READY |
| 5 | Setting map (iRacing controls to model parameters) | READY |
| 6 | Scenario catalogue (exact inputs, expected results) | READY |
| 7 | Control-theory tools | READY |
| 8 | References, each checked | READY |
| 10 | Answers to the builder (12b): H9 driver, H6 exit, H1 rate, inputs, ranges, skyhook | READY |
| 11 | Lab gaps (12f): neutral reference and broken setups, metres off the line, pressure window, diff, bump rubbers, TC and ABS, H1 and H6 | READY |

Conventions used everywhere (STANDARD; vehicle axes as in ISO 8855: x forward, y to the left, z up):
- Displacements are measured from static equilibrium unless the symbol says "absolute". Vertical displacements are positive **up**.
- Suspension travel `x` is positive in **compression** (bump): the wheel moves up relative to the body. Travel rate `v = dx/dt` is positive in bump, negative in rebound.
- Forces in suspension elements are positive when they push the body up and the wheel down.
- SI units throughout: m, kg, s, N, rad. `g = 9.80665 m/s^2` (STANDARD, the conventional standard gravity).
- Angles shown on the page may be in degrees; the model works in radians.

---

## 1. Quarter car, damper and tyre

### 1.1 What it is
Two masses on a vertical line: the corner's share of the sprung mass on top, the unsprung mass (wheel, tyre, upright, brake, half the links) below, a spring and a damper between them, and the tyre as a spring and a small damper between the wheel and the road. Two degrees of freedom: body height `zs` and wheel height `zu`. It is the standard first model of ride (Gillespie, ch. 5; Milliken, ch. 16 and 22: chapter numbers UNCONFIRMED, see section 8).

### 1.2 Symbols

| Symbol | Meaning | Unit | Status |
|---|---|---|---|
| `ms` | sprung mass carried by this corner | kg | per car, section 4 |
| `mu` | unsprung mass of this corner | kg | per car, section 4 |
| `ks` | spring rate, measured at the spring | N/m | per car |
| `MRs` | spring motion ratio = spring compression / wheel travel (small-motion, constant) | - | per car |
| `kw` | wheel rate of the spring = `ks * MRs^2` | N/m | STANDARD (derived 1.3) |
| `MRd` | damper motion ratio = damper shaft travel / wheel travel | - | per car |
| `cbl, cbh` | damper bump coefficient below and above the knee, at the damper shaft | N s/m | per car |
| `crl, crh` | damper rebound coefficient below and above the knee, at the damper shaft | N s/m | per car |
| `vkb, vkr` | knee velocity in bump and in rebound, at the damper shaft (positive numbers) | m/s | per car |
| `kt` | tyre vertical stiffness | N/m | per car |
| `ct` | tyre vertical damping | N s/m | per car |
| `gbs` | bump-stop gap: wheel travel from static at which the bump rubber starts to act | m | per car |
| `kbs` | bump-stop rate at the wheel (linear, active only beyond `gbs`) | N/m | per car |
| `zs, zu` | body and wheel vertical displacement from static | m | state |
| `zr` | road height under the tyre, from the static road level | m | input |
| `x = zu - zs` | suspension travel, positive in bump | m | derived |
| `v = dx/dt` | travel rate at the wheel | m/s | derived |
| `Fz` | absolute tyre vertical load (what the page calls tyre load) | N | derived |

### 1.3 Motion ratio (STANDARD)
With a constant motion ratio the spring compresses `MRs * x` when the wheel moves `x`. By virtual work the force the spring puts on the wheel is `MRs` times the spring force, so the **wheel rate** is

```
kw = ks * MRs^2
```

The same holds for the damper: a damper shaft velocity `vd = MRd * v` and a force at the wheel `Fdw = MRd * Fd(vd)`. A linear damper of coefficient `cd` therefore acts at the wheel as `cw = cd * MRd^2`.

The model uses a constant motion ratio (no rising or falling rate with travel). That is a simplification, labelled as such on the page.

### 1.4 Bilinear damper with separate bump and rebound (STANDARD form, REPRESENTATIVE numbers)
Force at the damper shaft as a function of shaft velocity `vd` (positive = bump):

```
bump    (vd >= 0):  Fd = cbl * vd                              if vd <= vkb
                    Fd = cbl * vkb + cbh * (vd - vkb)          if vd >  vkb
rebound (vd <  0):  Fd = crl * vd                              if -vd <= vkr
                    Fd = -(crl * vkr + crh * (-vd - vkr))      if -vd >  vkr
```

`Fd` has the sign of `vd` (it always opposes the motion), so `Fd * vd >= 0`: the damper only dissipates. The curve is continuous at the knees. "Low speed" (below the knee) and "high speed" (above it) match the LS and HS clicks in iRacing's GT3 garages: the BMW M4 GT3 manual describes low-speed damping as body motion from driver inputs and high-speed damping as kerb strikes and bumps, with settings from 0 (least) to 11 (most) ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), SOURCED). A real damper curve is smooth and may be digressive; the two straight lines with a knee are the standard teaching shape (iRacing's [Shock Tuning guide](https://s100.iracing.com/wp-content/uploads/2021/08/Shock-Tuning-User-Guide.pdf) shows progressive, digressive and linear shapes, SOURCED).

Force at the wheel: `Fdw = MRd * Fd(MRd * v)`.

### 1.5 Bump stop (STANDARD form, REPRESENTATIVE numbers)
```
Fbs = kbs * (x - gbs)   if x > gbs,   else 0
```
Linear and undamped. It stops the wheel hitting the chassis on a kerb. The Acura, Corvette, McLaren, Mercedes and Mustang GT3 manuals mention a bump rubber gap that the garage keeps when springs change (SOURCED, links in section 4), so the part exists; its rate here is REPRESENTATIVE.

### 1.6 Tyre (STANDARD form)
A point-contact spring and damper that can only push:

```
Fz = max(0, (ms + mu) * g + kt * (zr - zu) + ct * (dzr/dt - dzu/dt))
```

`Fz = 0` means the wheel is in the air (it happens on a sharp kerb or a crest). Tyre deflection (the "squash" the page draws) is `dt = (ms + mu) * g / kt + (zr - zu)` while in contact, and 0 when airborne (the wheel can go above the road). Limitation: a real tyre envelops short bumps and filters them; a point contact does not. Good enough for bumps longer than the contact patch (about 0.15 to 0.2 m); say so on the page (SKETCH).

### 1.7 Equations of motion (STANDARD)
Absolute forces, displacements from static (gravity terms cancel at rest):

```
x  = zu - zs                 v = dzu/dt - dzs/dt
Fsusp = ms * g + kw * x + Fdw(v) + Fbs(x)          (positive pushes the body up)
ms * d2zs/dt2 =  Fsusp - ms * g
mu * d2zu/dt2 = -Fsusp + Fz - mu * g
```

At rest (`zs = zu = zr = 0`): `Fsusp = ms g`, `Fz = (ms + mu) g`, both accelerations zero. State vector for the integrator: `[zs, zu, dzs/dt, dzu/dt]`. The road enters through `zr(t)` and `dzr/dt(t)`, both given in closed form by the scenario (section 6), so no numerical differentiation is needed.

Outputs per step for the lab (section 12b contract): travel `x`, travel rate `v`, spring force `ms g + kw x` (at the wheel; at the spring divide by `MRs`), damper force `Fdw` (at the wheel; at the damper divide by `MRd`), bump-stop force, tyre load `Fz`, tyre deflection `dt`, body acceleration `d2zs/dt2`.

### 1.8 Closed-form checks (STANDARD)
**Static deflection.** Spring at the wheel: `ds = ms g / kw`. At the spring itself: `MRs * ds`, carrying `ms g / MRs`. Tyre: `dt0 = (ms + mu) g / kt`. Total drop of the body from unloaded to static: `ds + dt0`.

**Undamped natural frequencies** (linear: no bump stop, tyre in contact, damping off). Mass and stiffness matrices for `[zs, zu]`:

```
M = [[ms, 0], [0, mu]]        K = [[kw, -kw], [-kw, kw + kt]]
w^2 = ( P -/+ sqrt(P^2 - 4 kw kt / (ms mu)) ) / 2,    P = kw/ms + (kw + kt)/mu
f = w / (2 pi)          (the lower root is the body or "ride" mode, the higher one is wheel hop)
```

Approximations used in setup texts (STANDARD): body mode `fs ~ sqrt(kr / ms) / (2 pi)` with the **ride rate** `kr = kw kt / (kw + kt)` (spring and tyre in series); wheel hop `fu ~ sqrt((kw + kt) / mu) / (2 pi)`. The reference script prints both, so the builder can test the exact roots tightly and the approximations loosely.

**Damped modes and damping ratio** (linear damper `cw` at the wheel, tyre damping `ct`). First-order form, state `q = [zs, zu, dzs, dzu]`:

```
A = [[ 0,          0,             1,        0          ],
     [ 0,          0,             0,        1          ],
     [ -kw/ms,     kw/ms,        -cw/ms,    cw/ms      ],
     [  kw/mu,   -(kw + kt)/mu,   cw/mu,  -(cw + ct)/mu ]]
```

For each complex pair of eigenvalues `lambda = sigma +/- i wd`: natural frequency `wn = |lambda|`, damping ratio `zeta = -sigma / |lambda|`, damped frequency `wd`. The single-mass estimate used in setup texts is `zeta_s ~ cw / (2 sqrt(kw ms))` (STANDARD); the script prints both. With a bilinear damper there is no single damping ratio: quote the bump and the rebound low-speed values separately, each computed with the estimate above (`cw = MRd^2 * cbl` and `MRd^2 * crl`).

**Energy balance.** With the road flat (`zr` constant), the tyre in contact and the bump stop not touched:

```
E = 1/2 ms dzs^2 + 1/2 mu dzu^2 + 1/2 kw x^2 + 1/2 kt (zu - zr)^2
dE/dt = -Fdw(v) * v - ct * dzu^2          (both terms <= 0)
```

So with `cw = ct = 0` the energy is constant, and otherwise `E(0) - E(t) = integral of (Fdw v + ct dzu^2) dt`. Derivation: differentiate `E` and substitute the equations of motion of 1.7; the gravity terms cancel because `Fsusp` and `Fz` include the static loads. The test checks this to integration accuracy.

**Half-sine bump** (the road input of the first scenario; full catalogue in section 6). Height `h`, length `Lb`, speed `V`, start time `t0`; duration `T = Lb / V`:

```
zr(t)  = h sin(pi (t - t0) / T)               for t0 <= t <= t0 + T, else 0
dzr(t) = h (pi / T) cos(pi (t - t0) / T)      inside the same window, else 0
```

There is no simple closed form for the peak response of the two-mass system with a bilinear damper, so the reference values (peak travel, peak body acceleration, minimum and maximum tyre load, whether the wheel leaves the road) come from the reference script, integrated with RK4 at a step of 10 microseconds and checked against a step of 5 microseconds.

**Integrator check.** Classic fourth-order Runge-Kutta: for a smooth run (linear damper, no contact loss, no bump stop) the error at a fixed time falls by about `2^4 = 16` when the step is halved (STANDARD property of a fourth-order method). Kinks (the damper knee, contact loss, the bump stop) lower the observed order; test the factor of 16 only on the smooth case.

### 1.9 What section 1 does not model (say so on the page)
Constant motion ratios (no rising rate), no friction or hysteresis in the damper, no gas force, no tyre enveloping, no tyre lateral or rotational dynamics (those are in section 3), no temperature. All of these exist in real cars and in iRacing; the lab shows the textbook principle.

---

## 2. Full-car ride (7 DOF), roll, pitch and load transfer

### 2.1 What it is
One rigid sprung body with three motions (heave, pitch, roll) on four quarter-car corners (four wheel-hop motions): 7 degrees of freedom. Each corner has the spring, bilinear damper, bump stop and tyre of section 1; each axle adds an anti-roll bar that couples left and right. Handling (section 3) feeds it lateral and longitudinal acceleration and aero downforce; it returns the per-wheel tyre loads. The chassis is rigid (no twist).

### 2.2 Geometry and symbols
Corner index `i` in `FL, FR, RL, RR`. Positions of the corners relative to the **sprung-mass** centre of gravity (CG), in ISO 8855 axes (x forward, y left):

```
x_FL = x_FR = as        x_RL = x_RR = -bs        (as + bs = L)
y_FL = +tf/2   y_FR = -tf/2   y_RL = +tr/2   y_RR = -tr/2
```

| Symbol | Meaning | Unit | Status |
|---|---|---|---|
| `L` | wheelbase | m | section 4 |
| `tf, tr` | front and rear track | m | section 4 |
| `m` | total mass | kg | section 4 |
| `msi, mui` | sprung and unsprung mass of corner `i` (static) | kg | section 4 |
| `ms = sum msi` | sprung mass | kg | derived |
| `as, bs` | sprung CG to front and rear axle: `as = L (msRL + msRR) / ms`, `bs = L - as` | m | derived |
| `a, b` | whole-car CG to front and rear axle: `a = L * (rear axle mass) / m` | m | derived |
| `h` | whole-car CG height | m | section 4 |
| `hs` | sprung CG height | m | section 4 |
| `hu` | unsprung CG height (about the wheel centre) | m | section 4 |
| `hrf, hrr` | front and rear roll-centre heights | m | section 4 |
| `Ixx, Iyy` | sprung-mass roll and pitch inertia about its CG | kg m^2 | section 4 |
| `KarbF, KarbR` | anti-roll bar roll stiffness of each axle (body roll moment per radian, wheels held) | N m/rad | section 4 |
| `z` | heave of the sprung CG, up positive | m | state |
| `theta` | pitch, **positive nose down** (ISO 8855) | rad | state |
| `phi` | roll, **positive left side up** (ISO 8855, rotation about +x) | rad | state |
| `zui` | wheel `i` vertical displacement | m | state |

Small angles throughout. Body height at corner `i`:

```
zbi = z - x_i * theta + y_i * phi
xi  = zui - zbi           (travel, positive in bump)
vi  = dxi/dt
```

### 2.3 Forces and equations of motion (STANDARD)
Corner force on the body (positive up):

```
Fi = msi * g + kwi * xi + Fdwi(vi) + Fbsi(xi) + Farbi
```

Anti-roll bar, front (same form at the rear with `kar = KarbR / tr^2`):

```
kaf = KarbF / tf^2
Farb_FL = +kaf * (x_FL - x_FR)
Farb_FR = -kaf * (x_FL - x_FR)
```

With the wheels held and the body rolled by `phi`, `x_FL - x_FR = -tf * phi`, which gives a restoring roll moment of exactly `-KarbF * phi`. Defining the bar by its roll stiffness avoids the two incompatible "bar rate at the wheel" conventions in the literature.

Equations of motion:

```
ms  * d2z/dt2     =  sum_i Fi - ms * g - FLf - FLr
Iyy * d2theta/dt2 = -sum_i x_i * Fi + My
Ixx * d2phi/dt2   =  sum_i y_i * Fi + Mx
mui * d2zui/dt2   = -Fi + Fzi_dyn - mui * g
Fzi_dyn = max(0, (msi + mui) * g + kti * (zri - zui) + cti * (dzri - dzui))
```

External loads from section 3 (zero for a pure ride scenario):

```
Mx = ms * ay * h1 + ms * g * h1 * phi            (roll moment about the roll axis, with the gravity term)
My = -ms * ax * hs * (1 - A) + as * FLf - bs * FLr
h1 = hs - (hrf + (hrr - hrf) * as / L)           (sprung CG height above the roll axis)
A  = Ad if ax < 0 (braking, anti-dive), As if ax >= 0 (drive, anti-squat)
```

`ay` is the lateral acceleration (positive = toward +y, a left turn), `ax` the longitudinal acceleration (positive = speeding up), `FLf, FLr` the front and rear downforce (positive down). Sign check: a left turn (`ay > 0`) gives `Mx > 0`, the left side rises and the body leans to the right, outward. Braking (`ax < 0`) gives `My > 0`, nose down. Both match the road.

The parts of the load transfer that do not pass through the springs (roll-centre "geometric" transfer, the anti-dive or anti-squat part, and the unsprung masses' own transfer) go **straight to the tyre loads** and do not move the body:

```
Fzi = Fzi_dyn + dFgeo_i
front, per wheel:  dFgeo = -/+ ay * ((ms * bs / L) * hrf + muF * hu) / tf      (- left, + right)
rear,  per wheel:  dFgeo = -/+ ay * ((ms * as / L) * hrr + muR * hu) / tr
both axles, per wheel: -/+ ax * (ms * hs * A + (muF + muR) * hu) / (2 L)      (- front, + rear)
muF, muR = total unsprung mass of the front and of the rear axle
```

If a corner's total `Fzi` would fall below zero, the lab shows the wheel lifted (`Fzi = 0`); the remainder of that corner's force is not redistributed in this model (a known limit, rare at GT3 roll stiffness except on kerbs).

Road input: each wheel has its own `zri(t)`. For a car at speed `V`, the rear wheel on the same side meets the same road `L / V` seconds later: `zr_RL(t) = zr_FL(t - L/V)` (STANDARD wheelbase delay).

### 2.4 Linear matrices for the eigen test
For the natural-frequency test, linearise: linear damper `cwi` at each wheel, tyres in contact, bump stops off. With `q = [z, theta, phi, zu_FL, zu_FR, zu_RL, zu_RR]` the travel vector is `x = T q`, where row `i` of `T` is

```
T_i = [ -1,  x_i,  -y_i,  e_i ]          (e_i = unit vector picking zui)
K = T' diag(kwi) T + T' Karb T + diag(0, 0, -ms g h1, kt_FL, kt_FR, kt_RL, kt_RR)
C = T' diag(cwi) T + diag(0, 0, 0, ct_FL, ct_FR, ct_RL, ct_RR)
M = diag(ms, Iyy, Ixx, mu_FL, mu_FR, mu_RL, mu_RR)
Karb (4x4, on the travel vector) = [[ kaf, -kaf, 0, 0], [-kaf, kaf, 0, 0], [0, 0, kar, -kar], [0, 0, -kar, kar]]
```

Undamped frequencies: eigenvalues of `M^-1 K`, `f = sqrt(eig) / (2 pi)`. Damped: eigenvalues of `[[0, I], [-M^-1 K, -M^-1 C]]`, with `zeta = -Re / |lambda|` as in 1.8. The minus sign on `ms g h1` is the gravity term of `Mx` (it softens roll).

### 2.5 Closed-form checks (STANDARD)
**Static loads.** `Fzi = (msi + mui) g`; front axle load `m g b / L`, rear `m g a / L`.

**Roll stiffness per axle**, springs and bar in parallel, then the tyres in series:

```
Ksusp_f = kwf * tf^2 / 2 + KarbF            Ktyre_f = ktf * tf^2 / 2
Kphi_f  = Ksusp_f * Ktyre_f / (Ksusp_f + Ktyre_f)          (rear the same with r)
Kphi    = Kphi_f + Kphi_r
RSD_f   = Kphi_f / Kphi          (roll stiffness distribution, front share)
```

**Roll gradient** (steady state, rigid body, including the gravity term):

```
phi / ay = ms * h1 / (Kphi - ms * g * h1)            [rad per m/s^2]
roll gradient in deg/g = (180 / pi) * ms * g * h1 / (Kphi - ms * g * h1)
```

**Lateral load transfer per axle** (steady state; the textbook split into elastic, geometric and unsprung parts; Milliken ch. 18, Gillespie ch. 7: chapter numbers UNCONFIRMED). The change in load on each outside wheel (and minus that on each inside wheel):

```
Mroll = ms * ay * h1 * Kphi / (Kphi - ms * g * h1)          (roll moment including the gravity term)
dFzf  = [ RSD_f * Mroll + ay * (ms * bs / L) * hrf + ay * muF * hu ] / tf
dFzr  = [ (1 - RSD_f) * Mroll + ay * (ms * as / L) * hrr + ay * muR * hu ] / tr
```

Check (STANDARD, moment balance): `dFzf * tf + dFzr * tr = Mroll + ay * (ms * (hs - h1) + (muF + muR) * hu)`. Without the gravity term (`Kphi` much larger than `ms g h1`) this is exactly `m * ay * h`, with `h = (ms * hs + (muF + muR) * hu) / m` (section 4 defines `h` this way). The front share of the lateral load transfer, `dFzf / (dFzf + dFzr)` (equal tracks), is what the lab calls the **balance lever**: raising `KarbF` raises `RSD_f`, moves load transfer to the front, and because tyre grip grows less than proportionally with load (section 3.4), the front loses grip relative to the rear: more understeer. That is the lab's key teaching claim.

**Longitudinal load transfer** (STANDARD):

```
front axle load = m g b / L - m * ax * h / L          rear = m g a / L + m * ax * h / L
```

of which `ms * ax * hs * (1 - A) / L` goes through the springs (it pitches the body) and the rest goes straight to the tyres (2.3).

**Anti-dive and anti-squat** (STANDARD definition; Milliken ch. 17, chapter UNCONFIRMED): the anti percentage is the share of the axle's longitudinal load transfer carried by the suspension links instead of the springs. For a front axle with outboard brakes, `%anti-dive = (front brake share) * tan(theta_F) * (L / h) * 100`, `theta_F` being the side-view angle from the tyre contact point to the suspension's side-view instant centre. The model uses one fraction per direction (`Ad`, `As`), applied to the whole car. That is a teaching simplification: real anti geometry differs front and rear and depends on where the brakes and drive act. Values are REPRESENTATIVE (section 4).

**Pitch.** With ride rates `krf = kwf ktf / (kwf + ktf)` per corner and `Kf = 2 krf`, `Kr = 2 krr` per axle, the steady pitch and heave under a pitch moment `My` and a vertical load `Fv` solve

```
[[Kf + Kr, -Kf as + Kr bs], [-Kf as + Kr bs, Kf as^2 + Kr bs^2]] * [z, theta] = [Fv, My]
```

so braking dive, acceleration squat and aero squat are one linear solve. The same matrix with `diag(ms, Iyy)` gives the **heave and pitch frequencies** of the rigid body on its ride rates (the wheel-hop modes removed). Uncoupled estimates: `fheave = sqrt((Kf + Kr) / ms) / (2 pi)`, `fpitch = sqrt((Kf as^2 + Kr bs^2) / Iyy) / (2 pi)`, front and rear "end" frequencies `sqrt(krf / msFcorner) / (2 pi)`.

**Roll frequency** (rigid body on its roll stiffness, wheel hop removed): `froll = sqrt((Kphi - ms g h1) / Ixx) / (2 pi)`. The 7-DOF eigenvalues differ slightly because the wheels move too; the reference script prints both, and the test compares the 7-DOF model with the script's 7-DOF eigenvalues tightly and with these estimates loosely.

**Anti-roll bar change.** A bar change `dKarbF` changes the front roll stiffness to `(Ksusp_f + dKarbF) Ktyre_f / (Ksusp_f + dKarbF + Ktyre_f)`: less than `dKarbF` because the tyre is in series. The script prints a worked case for the test "a stiffer anti-roll bar raises roll stiffness by the expected amount".

### 2.6 What section 2 does not model (say so on the page)
A rigid chassis (no torsional flex), constant roll-centre heights (they move with roll and heave in a real car), one anti fraction for the whole car, no jacking forces, no load redistribution after a wheel lifts, no aero platform change with roll. Each is a real effect; the lab shows the textbook mechanism.

---

## 3. Handling: bicycle model, double-track model, Magic Formula tyre, aero

### 3.1 Sign conventions for handling (STANDARD, stated so nobody guesses)
- Body axes as in 2.2: `vx` forward speed, `vy` lateral speed (positive to the left), `r` yaw rate (positive anticlockwise seen from above, a left turn), `ay` lateral acceleration (positive to the left).
- Road-wheel steer angle `delta` positive to the left.
- **Slip angle `alpha` is defined so that a positive slip angle gives a positive (leftward) lateral force**: `alpha_i = delta_i - atan2(vy_i, |vx_i|)`. This is the sign used by Gillespie and Rajamani for the bicycle model. ISO 8855 and TYDEX tyre files use the opposite sign (their cornering stiffness coefficient `PKY1` is usually negative); a tyre file from outside must have its signs flipped before use.
- Understeer gradient `K` is positive for understeer.

### 3.2 Linear bicycle model (STANDARD; Gillespie ch. 6, Rajamani ch. 2 and 3: chapter numbers UNCONFIRMED)
Both wheels of an axle are lumped into one, with the axle cornering stiffness `Cf`, `Cr` (both tyres together, N/rad), at constant forward speed `V`:

```
alpha_f = delta - (vy + a r) / V            alpha_r = -(vy - b r) / V
Fyf = Cf alpha_f                            Fyr = Cr alpha_r
m (dvy/dt + V r) = Fyf + Fyr
Iz dr/dt         = a Fyf - b Fyr
```

State space, `q = [vy, r]`, input `delta`:

```
A = [[ -(Cf + Cr) / (m V),          -(a Cf - b Cr) / (m V) - V ],
     [ -(a Cf - b Cr) / (Iz V),     -(a^2 Cf + b^2 Cr) / (Iz V) ]]
B = [ Cf / m,  a Cf / Iz ]
```

Steady-state results (STANDARD):

```
K   = m b / (L Cf) - m a / (L Cr) = m (b Cr - a Cf) / (L Cf Cr)      [rad per m/s^2]
      (= Wf/Cf - Wr/Cr with Wf = m g b / L, Wr = m g a / L, divided by g; in deg/g multiply by g * 180/pi)
delta = L / R + K ay                     (steer needed on a radius R at lateral acceleration ay = V^2 / R)
r / delta   = V / (L + K V^2)            (yaw-rate gain; = V / L when K = 0, "neutral steer")
ay / delta  = V^2 / (L + K V^2)
beta / delta = (b - m a V^2 / (L Cr)) / (L + K V^2)       (body slip angle at the CG, beta = vy / V)
Vch   = sqrt(L / K)       if K > 0: characteristic speed, where the yaw gain peaks at Vch / (2 L)
Vcrit = sqrt(-L / K)      if K < 0: critical speed, above which the linear car is unstable
```

Poles: `s^2 + 2 zeta wn s + wn^2 = 0` with

```
wn^2 = Cf Cr L^2 / (m Iz V^2) + (b Cr - a Cf) / Iz      = (Cf Cr L^2 / (m Iz V^2)) (1 + K V^2 / L)
2 zeta wn = (Cf + Cr) / (m V) + (a^2 Cf + b^2 Cr) / (Iz V)
```

The car is stable while `wn^2 > 0`. As speed rises the yaw response gets less damped (`zeta` falls). The test compares the builder's eigenvalues with these.

**What the linear model cannot show.** Anti-roll bars, springs and roll stiffness have **no effect** in the linear bicycle model: they change only how load is shared between the two tyres of an axle, and with linear tyres the axle force does not depend on that. Their balance effect appears only in the nonlinear double-track model (3.3), through tyre load sensitivity (3.4). The page must not claim the bicycle model shows an anti-roll bar change.

**Effective axle cornering stiffness for the bicycle model.** Use `Cf = 2 Kya(Fz_f_corner)` and `Cr = 2 Kya(Fz_r_corner)`, each at the static corner load plus that corner's share of downforce at speed `V` (3.4, 3.6). So aero changes `K` with speed, which is a real effect worth showing.

### 3.3 Nonlinear double-track model (STANDARD form)
Planar body motion with four tyres. States: position `X, Y`, heading `psi`, `vx`, `vy`, `r` (plus the ride states of section 2 when coupled).

```
m (dvx/dt - vy r) = sum_i FX_i - FD - Froll
m (dvy/dt + vx r) = sum_i FY_i
Iz dr/dt          = sum_i (x_i FY_i - y_i FX_i)
dX/dt = vx cos psi - vy sin psi       dY/dt = vx sin psi + vy cos psi       dpsi/dt = r
```

Corner positions `x_i, y_i` relative to the **whole-car** CG (`a`, `b`, `tf/2`, `tr/2`). Tyre forces in the wheel frame (`Fx_i` along the wheel, `Fy_i` across it) are turned into the body frame by each wheel's steer angle `delta_i`:

```
FX_i = Fx_i cos(delta_i) - Fy_i sin(delta_i)        FY_i = Fx_i sin(delta_i) + Fy_i cos(delta_i)
vx_i = vx - y_i r          vy_i = vy + x_i r          (velocity of the wheel centre)
alpha_i = delta_i - atan2(vy_i, max(|vx_i|, 1 m/s))  (the floor avoids dividing by zero at a standstill)
```

Steer angles from the driver's road-wheel angle `delta` and the static toe (STANDARD geometry; toe-in positive, per wheel):

```
delta_FL = delta - toe_f        delta_FR = delta + toe_f        (toe-in points both fronts at the centreline)
delta_RL = -toe_r               delta_RR = +toe_r
```

Parallel steer (no Ackermann): Ackermann geometry is real but a GT3's value is not public (SKETCH; leave it out).

Wheel loads `Fz_i`: either the quasi-static formulas of 2.5 (for steady-state tests and the skidpad solver) or the 7-DOF model of 2.3 (for the animated lab). In the coupled model, `ax` and `ay` for the load-transfer terms are taken from the previous derivative evaluation (a one-step lag; harmless at a 1 ms step). `ax = dvx/dt - vy r`, `ay = dvy/dt + vx r`.

Drag `FD = 1/2 rho CdA vx^2` (3.6). Rolling resistance `Froll = fr * sum Fz_i` (REPRESENTATIVE `fr`, section 4).

**Quasi-steady skidpad solver** (for tests and for the balance verdict). On a circle of radius `R` at speed `V` (so `r = V / R`, `ay = V^2 / R`), find `delta` and `beta` such that the lateral force and yaw-moment equations balance (`dvy/dt = dr/dt = 0`), with loads from 2.5 and the tyres of 3.4. Two unknowns, two equations: Newton's method with a numerical Jacobian converges in a few steps from `delta = L / R`, `beta = 0`. The longitudinal equation is closed by a drive force on the rear wheels equal to the drag plus the `FX` from steering (both small). The understeer gradient of the nonlinear car is the slope `K(ay) = d(delta)/d(ay)` at fixed `R` (the `L/R` term is constant). This is what the anti-roll bar test must use (section 6).

### 3.4 Magic Formula tyre (Pacejka MF 6.1, reduced; equation form SOURCED, coefficients REPRESENTATIVE)
The equation forms below follow MF 6.1 (Besselink, Schmeitz and Pacejka 2010; Pacejka, *Tire and Vehicle Dynamics*, 3rd ed., equations 4.E19 to 4.E30 for pure side slip). I checked them against the open-source MF 6.1 implementation by T. Teasdale ([teasit/magic-formula-tyre-library, `src/+magicformula/+v61/Fy0.m`](https://github.com/teasit/magic-formula-tyre-library), GPL-3.0; only the equation form is used here, no code is copied). Terms not listed are set to zero (no ply-steer or conicity offsets, no turn slip). The book itself is not open: equation numbers are as the library's comments and MathWorks' [Combined Slip Wheel 2DOF page](https://www.mathworks.com/help/vdynblks/ref/combinedslipwheel2dof.html) cite them.

Normalised load and pressure, and the camber term:

```
dfz = (Fz - Fz0) / Fz0                  Fz0 = nominal load (FNOMIN)
dpi = (p - p0) / p0                     p0 = nominal (hot) inflation pressure
gs  = sin(gamma_y)                      gamma_y = inclination of the wheel to the road, positive when the top leans toward +y
```

Pure side slip:

```
mu_y = (pDy1 + pDy2 dfz) (1 + pPy3 dpi + pPy4 dpi^2) (1 - pDy3 gs^2)
Dy   = mu_y Fz
Kya  = pKy1 Fz0 (1 + pPy1 dpi) sin(pKy4 atan(Fz / (pKy2 (1 + pPy2 dpi) Fz0)))      (cornering stiffness, N/rad)
Cy   = pCy1
By   = Kya / (Cy Dy)
Ey   = pEy1 + pEy2 dfz                                  (must stay <= 1)
SVy  = pVy3 Fz gs                                       (camber thrust)
SHy  = (pKy6 Fz gs - SVy) / Kya                         (= 0 when pKy6 = pVy3, the choice in section 4)
x    = alpha + SHy
Fy0  = Dy sin(Cy atan(By x - Ey (By x - atan(By x)))) + SVy
```

(MF 6.1 also has `pKy3`, `pKy5`, `pEy3` to `pEy5` camber and asymmetry terms; they are zero here.)

Closed-form checks (STANDARD properties of the formula):
- Slope at the origin (no camber): `dFy0/dalpha = By Cy Dy = Kya`. This is why `BCD` is the cornering stiffness.
- Peak value `Dy` (+ `SVy`) whenever `Cy >= 1`; it is reached where `Cy atan(phi) = pi/2`, i.e. `phi = By x - Ey (By x - atan(By x)) = tan(pi / (2 Cy))`. With `Ey = 0`: `alpha_peak = tan(pi / (2 Cy)) / By`. With `Ey` not zero: solve numerically (the script prints it).
- Large-slip value: `Fy0 -> Dy sin(Cy pi / 2)` (with `Ey < 1`), so `Cy` sets how much grip is left past the peak.

**Load sensitivity, the mechanism behind every balance setting.** With `pDy2 < 0` the friction coefficient falls as load rises, so the peak force `Dy = (pDy1 + pDy2 dfz) Fz` grows less than in proportion to load. Exact consequence in this model (STANDARD algebra, no pressure or camber terms): if an axle's two tyres share a load of `2F` as `F + dF` (outside) and `F - dF` (inside), the axle's peak lateral force is

```
Fy_axle_peak = 2 pDy1 F + 2 pDy2 F (F - Fz0) / Fz0 + 2 pDy2 dF^2 / Fz0
```

so lateral load transfer `dF` costs `2 |pDy2| dF^2 / Fz0` of axle grip. Moving load transfer to the front (stiffer front anti-roll bar) costs the front grip and gives the rear grip: more understeer. The same algebra for a load that oscillates as `F + A sin(w t)` (a bump mid-corner, wheel staying on the road) gives a mean peak force lower by `|pDy2| A^2 / (2 Fz0)` (Jensen's inequality for a concave function). The script prints both for the tests.

**Camber.** The road camber that gives the highest peak force (at `dfz = 0`, `dpi = 0`, small angles) is `gs_opt = pVy3 / (2 pDy1 pDy3)`, and the gain over an upright tyre is `pVy3^2 / (4 pDy1 pDy3)` times `Fz`. Body roll changes the road camber of each wheel:

```
gamma_y_i = gamma_static_y_i - (1 - cc) * phi
gamma_static_y_FL = +camber_FL        gamma_static_y_FR = -camber_FR      (camber in the usual sign: negative = top toward the car's centre)
```

`phi` is the roll angle of 2.2 (positive = left side up), `cc` the camber compensation of the suspension (0: the wheel leans fully with the body; 1: it stays upright). A left turn rolls the body to the right (`phi > 0`), which leans the outside (right) wheel's top outward and removes some of its static negative camber. Static negative camber exists to give that loaded wheel a good road camber in the corner. The flip side, also in the model: the longitudinal friction `mu_x` falls with camber (3.5), so too much static camber costs braking and traction in a straight line.

**Pressure** enters four ways, all with MF 6.1 coefficient names: `pPy1` (cornering stiffness), `pPy3`, `pPy4` (peak friction), `pPx3` (longitudinal friction), plus the tyre's vertical stiffness `kt = kt0 (1 + pFz1 dpi)` (MF 6.1 has a coefficient `PFZ1` for the pressure effect on vertical stiffness, listed in the library's `Parameters.m`; the exact form `(1 + pFz1 dpi)` is UNCONFIRMED against the book). The signs chosen in section 4 make lower pressure give a softer, slower but slightly grippier tyre within the window, which matches iRacing's own direction (the site's tyre-pressure text). The size of each effect is REPRESENTATIVE.

### 3.5 Longitudinal force, combined slip and brake bias (one documented method: friction ellipse with force demand)
The lab does not model wheel spin (no slip ratio state): wheel rotation at a 60 fps teaching rate would need a very small step, and slip-ratio tyre data for GT3 slicks are not public. Instead each wheel receives a **longitudinal force demand** from the brakes and the engine, and the tyre limits it:

```
mu_x  = (pDx1 + pDx2 dfz) (1 + pPx3 dpi) (1 - pDx3 gs^2)
Dx    = mu_x Fz                                   (longitudinal force limit)
Fx    = clamp(Fx_demand, -abs_cap * Dx, +Dx)      (abs_cap = 1 with no ABS; a wheel asked for more than Dx locks or spins)
Fy    = Fy0(alpha) * sqrt(max(0, 1 - (Fx / Dx)^2))
grip used = sqrt((Fx / Dx)^2 + (Fy / Dy_peak)^2)  (0 to 1; shown per wheel)
```

This is the friction ellipse (the combined force cannot leave an ellipse with half-axes `Dx` and `Dy`), the standard simple combined-slip method (friction circle and ellipse: Milliken & Milliken RCVD ch. 2, chapter number UNCONFIRMED). It gives the two teaching facts the lab needs: braking or driving hard on a tyre leaves it less side force, and a locked wheel (`|Fx| = Dx`) has none, so locked fronts cannot steer the car and locked rears let it spin. The full MF 6.1 combined-slip method (weighting functions `Gyk`, `Gxa` of slip ratio, Pacejka 4.E50 to 4.E67) is more accurate but needs wheel-spin states; it is not used. A locked wheel's sliding force direction is simplified to "along the wheel"; that is a SKETCH.

**Brakes and brake bias.** The driver's brake demand is a total braking force `Fb` (or a target deceleration times mass). Brake bias `bb` is the front share:

```
Fx_demand_FL = Fx_demand_FR = -bb Fb / 2        Fx_demand_RL = Fx_demand_RR = -(1 - bb) Fb / 2
```

iRacing defines brake bias as the front share of brake **line pressure** (Audi R8 LMS EVO II GT3 manual: "Current Brake Bias setting (%Front brake line pressure)", [manual](https://s100.iracing.com/wp-content/uploads/2024/07/Audi-R8-LMS-EVO-II-GT3_Manual.pdf), SOURCED). Line pressure share is not force share (calipers, discs and master cylinders differ front and rear), so the lab's `bb` is the **force** share, and the page must say the numbers do not transfer to the sim.

Ideal brake force share (STANDARD): both axles reach their limit together when the front share equals the front axle's share of the dynamic load,

```
bb_ideal(ax) = (m g b / L - m ax h / L + FLf) / (m g + FLf + FLr)        (ax < 0 when braking)
```

A bias above `bb_ideal` locks the fronts first (the car runs straight on, understeer); below it the rears lock first (the car turns or spins). Load sensitivity makes the true ideal a little different from this load share; the script prints both.

**Drive.** Rear-wheel drive, the engine force split equally between the rear wheels. Force demand `Fd = throttle * min(Fd_max, P_max / max(vx, 5 m/s))`. No differential model: a limited-slip differential changes the yaw moment and is a strong real setting, but its GT3 characteristics in the sim are not public (SKETCH; not offered as a setting in the lab).

### 3.6 Aero (STANDARD form; magnitudes REPRESENTATIVE; ride-height effect SKETCH)
```
q   = 1/2 rho vx^2                 rho = 1.225 kg/m^3 (ISA sea level, STANDARD)
FL  = q * ClA                      (total downforce, positive down)
FLf = aB * FL,  FLr = (1 - aB) * FL        aB = aero balance, the front share of downforce
FD  = q * CdA                      (drag, at the CG height: its pitch moment is neglected; SKETCH)
```

Wing and ride height change `ClA`, `CdA` and `aB`. Directions are SOURCED from iRacing's GT3 manuals ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), "Aerodynamic targets and adjustments", already in `_team/content-gaps.md`): a higher rear wing gives more downforce and more drag and moves the balance rearward; more rake (rear higher than the front) moves the balance forward. One ratio is SOURCED: on the BMW M4 GT3 each +1 of rear wing is offset by the front ride height -1.5 mm or the rear +4.5 mm. The lab uses a linear SKETCH of the balance:

```
aB = aB0 + s_aero * ( -(hF - hF0) + (hR - hR0) / 3 - 1.5 * (w - w0) )        hF, hR in mm (dynamic), w in wing steps
ClA = ClA0 + dClA_w (w - w0)          CdA = CdA0 + dCdA_w (w - w0)
```

The ratio (1 : 1/3 : 1.5) comes from the BMW manual; the size `s_aero` and the per-step coefficient changes are SKETCH (section 4). Downforce change with ride height, floor stall and bottoming are not modelled (SKETCH, say so).

### 3.7 What section 3 does not model (say so on the page)
No wheel spin or slip ratio, no tyre relaxation length (forces follow slip and load at once; an optional first-order lag with relaxation length `sigma`, `d(alpha_t)/dt = (|vx| / sigma) (alpha - alpha_t)`, is the standard upgrade, Pacejka ch. 7, chapter UNCONFIRMED), no tyre temperature or wear, no aligning moment or steering feel, no differential, no Ackermann, no steering compliance, no track camber or banking, no kerb geometry beyond the vertical profile. The lab's verdicts are directions, not lap times.

---

## 9. Reference values for sections 1 to 3, 6, 7, 10 and 11 (real output of `_team/dynamics-reference.py`)

Run with `python _team/dynamics-reference.py` (Python 3.14.3, numpy 2.5.2 here; about a minute and a half). The block below is pasted by script from that run, unedited. If the parameter set changes, re-run and re-paste; never edit a number by hand.

**Tolerances for the builder's tests (12b).** The JavaScript uses the same parameters (the `PARAMETERS`, `SETUP` and `DERIVED` lines are JSON and can be pasted into a test fixture).

| What | Test against | Tolerance |
|---|---|---|
| Closed forms: static deflections and loads, wheel and ride rates, roll stiffness, RSD, roll gradient, load transfer, moment check, Magic Formula values, `Kya`, `BCD` slope, bicycle `K`, gains, characteristic speed, poles, ideal brake share | the printed value | relative 1e-6 |
| Eigenvalues (quarter car, 7-DOF, bicycle) from the builder's own matrices | the printed frequencies and damping ratios | relative 1e-5 |
| Magic Formula peak slip angle | printed `peak alpha` | 1e-4 deg |
| Energy with `c = ct = 0`, RK4 at dt = 1e-3 s over 2 s | `max abs(E - E0) / E0` | below 1e-5 |
| Dissipation balance, bilinear damper, dt = 1e-4 s | `E(0) - E(2 s)` equals the integral of `Fdw v + ct dzu^2` | relative 1e-4 |
| RK4 order, linear quarter car, dt = 2e-3, 1e-3, 5e-4 s | error ratio on halving dt | between 14 and 17 |
| Half-sine bumps (B1 to B4) at the builder's dt = 1e-4 s | the dt = 1e-5 row | travel 0.05 mm; forces and accelerations 0.5 %; airborne time 0.5 ms; bump-stop force 0.5 % |
| Bilinear damper table | printed force | exact to 1e-9 N |
| Washboard, front corner, 3 mm sine | tyre-load min, max, std; mean `Dy` drop equals `abs(pDy2) var(Fz) / Fz0F` | 1 %; the identity to 1e-6 relative |
| Step steer (bicycle, dt = 1e-4 s) | response times; overshoot | 1 ms; 0.05 percentage points |
| Skidpad solver, R = 80 m | `delta` at each ay; `K(ay)`; limit ay | 0.001 deg; 2 %; 0.05 m/s^2 |
| Anti-roll bar directions at ay = 12 m/s^2 | front bar x1.5 raises `delta` and `K(ay)` over base; rear bar x1.5 lowers them; front bar x0.5 lowers them | sign must match exactly |
| Brake bias | maximum deceleration; which axle locks first | relative 1e-4; exact |

Notes on reading the output:
- The steady ride heights at 250 km/h land inside iRacing's most-downforce targets (front 35 to 40 mm, rear 55 to 80 mm, `_team/content-gaps.md`, WO8b). That is because the static heights, springs and aero numbers were **chosen** to do so (section 4); it is a consistency check, not evidence about a real car.
- With `Iyy` close to `ms * as * bs` (dynamic index near 1) the front and rear ends bounce almost independently: the two bounce modes are "front end leads" and "rear end leads" rather than pure heave and pure pitch.
- The quasi-steady skidpad holds the inside front at a few hundred newtons near the limit (one wheel lightly loaded, not lifted); with the front bar x1.5 it falls further. That is the C41 teaching point (a stiffer bar loads the outside wheel at that end more and can lift the inside one), shown by the model, not measured.

```text
dynamics-reference.py: WO12 reference values (teaching model, REPRESENTATIVE GT3 parameters)
numpy 2.5.2
PARAMETERS {"mass": 1480.0, "frontWeight": 0.45, "L": 2.7, "tf": 1.72, "tr": 1.74, "muF": 47.0, "muR": 50.0, "hs": 0.43, "hu": 0.345, "hrf": 0.03, "hrr": 0.07, "Ixx": 400.0, "Iyy": 2300.0, "Iz": 2670.0, "antiDive": 0.2, "antiSquat": 0.3, "ksF": 140000.0, "ksR": 225000.0, "mrsF": 0.85, "mrsR": 0.8, "mrdF": 0.85, "mrdR": 0.8, "gbsF": 0.03, "gbsR": 0.035, "kbsF": 400000.0, "kbsR": 500000.0, "cblF": 8200.0, "cbhF": 2900.0, "crlF": 12700.0, "crhF": 4400.0, "vkbF": 0.05, "vkrF": 0.05, "cblR": 12300.0, "cbhR": 4300.0, "crlR": 19000.0, "crhR": 6600.0, "vkbR": 0.05, "vkrR": 0.05, "karbF": 250000.0, "karbR": 60000.0, "ktF": 330000.0, "ktR": 350000.0, "ct": 500.0, "ClA": 2.6, "CdA": 0.95, "aB": 0.42, "hF0": 0.037, "hR0": 0.065, "sAero": 0.003, "dClAw": 0.06, "dCdAw": 0.012, "power": 400000.0, "FdMax": 9000.0, "fr": 0.012, "brakeGain": 1.8, "Fz0F": 3500.0, "Fz0R": 4300.0, "LKYF": 1.0, "LKYR": 1.28, "LMUY": 1.0, "LMUX": 1.0, "p0": 200.0, "pCy1": 1.4, "pDy1": 1.7, "pDy2": -0.12, "pDy3": 10.0, "pEy1": -1.0, "pEy2": 0.0, "pKy1": 37.5, "pKy2": 2.0, "pKy4": 2.0, "pKy6": 1.72, "pVy3": 1.72, "pPy1": 0.4, "pPy2": 0.0, "pPy3": -0.15, "pPy4": -2.0, "pDx1": 1.65, "pDx2": -0.12, "pDx3": 10.0, "pPx3": -0.15, "pFz1": 0.7, "ccF": 0.35, "ccR": 0.3}
SETUP {"pressure": 200.0, "camberF": -3.5, "camberR": -2.8, "toeF": 0.0, "toeR": 0.15, "rideFront": 0.058, "rideRear": 0.08, "wing": 0.0, "brakeBias": 0.56, "absCap": 0.95}
DERIVED {"cornerF": 333.0, "cornerR": 407.0, "msF": 286.0, "msR": 357.0, "ms": 1286.0, "a": 1.485, "b": 1.215, "as_": 1.499066874, "bs": 1.200933126, "h": 0.418858108, "h1": 0.377791602, "kwF": 101150.0, "kwR": 144000.0}
==============================================================================
SECTION 1: QUARTER CAR (front and rear corners, parameters of section 4)
------------------------------------------------------------------------------
corner F: ms = 286.000 kg, mu = 47.000 kg, kw = 101150.0 N/m (= ks 140000 * MRs^2), kt = 330000 N/m
  static spring deflection at the wheel ms*g/kw     = 27.7281 mm  (at the spring: 23.5689 mm, spring force 3299.65 N)
  static tyre deflection (ms+mu)*g/kt               = 9.8958 mm
  undamped body mode (exact)                        = 2.606447 Hz
  undamped wheel-hop mode (exact)                   = 15.314375 Hz
  approx body  sqrt(kr/ms)/2pi, kr = kw*kt/(kw+kt)   = 2.618562 Hz  (kr = 77419.7 N/m)
  approx wheel sqrt((kw+kt)/mu)/2pi                 = 15.243525 Hz
  spring-only body frequency sqrt(kw/ms)/2pi         = 2.993092 Hz
  bump LS   : cw = MRd^2*cd = 5924.50 N s/m, zeta estimate cw/(2 sqrt(kw ms)) = 0.55075; eigen: f_n 2.9035 Hz zeta 0.3723 f_d 2.6948 Hz; f_n 13.7475 Hz zeta 0.8325 f_d 7.6159 Hz
  rebound LS: cw = MRd^2*cd = 9175.75 N s/m, zeta estimate cw/(2 sqrt(kw ms)) = 0.85299; eigen: f_n 3.9278 Hz zeta 0.4913 f_d 3.4211 Hz; real (overdamped) eigenvalues -192.5229 1/s, -21.1774 1/s
  bump HS   : cw = MRd^2*cd = 2095.25 N s/m, zeta estimate cw/(2 sqrt(kw ms)) = 0.19478; eigen: f_n 2.6320 Hz zeta 0.1308 f_d 2.6094 Hz; f_n 15.1654 Hz zeta 0.3055 f_d 14.4405 Hz
  rebound HS: cw = MRd^2*cd = 3179.00 N s/m, zeta estimate cw/(2 sqrt(kw ms)) = 0.29553; eigen: f_n 2.6714 Hz zeta 0.1977 f_d 2.6186 Hz; f_n 14.9423 Hz zeta 0.4407 f_d 13.4128 Hz
------------------------------------------------------------------------------
corner R: ms = 357.000 kg, mu = 50.000 kg, kw = 144000.0 N/m (= ks 225000 * MRs^2), kt = 350000 N/m
  static spring deflection at the wheel ms*g/kw     = 24.3123 mm  (at the spring: 19.4499 mm, spring force 4376.22 N)
  static tyre deflection (ms+mu)*g/kt               = 11.4037 mm
  undamped body mode (exact)                        = 2.674199 Hz
  undamped wheel-hop mode (exact)                   = 15.916320 Hz
  approx body  sqrt(kr/ms)/2pi, kr = kw*kt/(kw+kt)   = 2.690530 Hz  (kr = 102024.3 N/m)
  approx wheel sqrt((kw+kt)/mu)/2pi                 = 15.819713 Hz
  spring-only body frequency sqrt(kw/ms)/2pi         = 3.196445 Hz
  bump LS   : cw = MRd^2*cd = 7872.00 N s/m, zeta estimate cw/(2 sqrt(kw ms)) = 0.54896; eigen: f_n 2.9843 Hz zeta 0.3186 f_d 2.8287 Hz; f_n 14.2625 Hz zeta 0.9906 f_d 1.9527 Hz
  rebound LS: cw = MRd^2*cd = 12160.00 N s/m, zeta estimate cw/(2 sqrt(kw ms)) = 0.84799; eigen: f_n 3.7360 Hz zeta 0.3921 f_d 3.4369 Hz; real (overdamped) eigenvalues -248.2102 1/s, -20.6445 1/s
  bump HS   : cw = MRd^2*cd = 2752.00 N s/m, zeta estimate cw/(2 sqrt(kw ms)) = 0.19191; eigen: f_n 2.7009 Hz zeta 0.1147 f_d 2.6831 Hz; f_n 15.7591 Hz zeta 0.3477 f_d 14.7758 Hz
  rebound HS: cw = MRd^2*cd = 4224.00 N s/m, zeta estimate cw/(2 sqrt(kw ms)) = 0.29456; eigen: f_n 2.7435 Hz zeta 0.1742 f_d 2.7016 Hz; f_n 15.5144 Hz zeta 0.5145 f_d 13.3034 Hz
------------------------------------------------------------------------------
bilinear damper force at the SHAFT, front (N), shaft velocity in m/s (positive = bump):
  vd = -0.30: Fd =  -1735.000
  vd = -0.10: Fd =   -855.000
  vd = -0.05: Fd =   -635.000
  vd = -0.02: Fd =   -254.000
  vd = +0.00: Fd =     +0.000
  vd = +0.02: Fd =   +164.000
  vd = +0.05: Fd =   +410.000
  vd = +0.10: Fd =   +555.000
  vd = +0.30: Fd =  +1135.000
------------------------------------------------------------------------------
energy check, front corner, flat road, start zs = +10 mm (body raised), zu = 0, all at rest:
  c = ct = 0, dt = 0.001 s: E(0) = 5.057500000 J, max |E - E0| / E0 over 2 s = 5.481e-06
  c = ct = 0, dt = 0.0005 s: E(0) = 5.057500000 J, max |E - E0| / E0 over 2 s = 1.714e-07
  bilinear damper + ct, dt = 0.0001 s: E(0) - E(2 s) = 5.057500 J, integral of (Fdw*v + ct*dzu^2) dt = 5.057498 J, relative mismatch 3.82e-07
  (all damper power samples >= 0: True)
------------------------------------------------------------------------------
RK4 order check, front corner, LINEAR damper cw = 5924.50 N s/m (bump LS), ct = 500.0, no bump stop, zs0 = 10 mm, t = 0.5 s:
  exact zs(t) = 4.510154852153e-05 m, zu(t) = -7.141295271137e-05 m
  dt = 0.002: |zs error| = 1.0105e-11 m
  dt = 0.001: |zs error| = 6.7355e-13 m
  dt = 0.0005: |zs error| = 4.3394e-14 m
  error ratios (halving dt): 15.002, 15.522   (fourth order: about 16)
------------------------------------------------------------------------------
half-sine bumps, bilinear damper, bump stop on, contact loss allowed; start 0.05 s after t = 0 from static.
columns: max bump travel, max rebound travel (mm), max |travel rate| (m/s), max and min tyre load (N), airborne time (ms),
         max |body accel| (m/s^2), max |damper force at wheel| (N), max bump-stop force (N), max body rise (mm)
  B1 road bump, corner F: h = 25 mm, length 1.0 m, V = 20.0 m/s (duration 50.00 ms)
    dt =   1e-05:     20.098    -11.234      0.951   8269.170      0.000     26.200     12.274   3374.659      0.000     12.207
    dt =  0.0001:     20.097    -11.234      0.951   8268.658      0.000     26.200     12.274   3374.610      0.000     12.208
    dt =  0.0005:     20.093    -11.236      0.951   8265.560      0.000     26.500     12.270   3374.424      0.000     12.211
  B1 road bump, corner R: h = 25 mm, length 1.0 m, V = 20.0 m/s (duration 50.00 ms)
    dt =   1e-05:     17.806     -9.003      0.908   9445.217      0.000     17.970     12.078   4329.702      0.000     11.589
    dt =  0.0001:     17.805     -9.003      0.908   9444.780      0.000     17.900     12.077   4329.642      0.000     11.589
    dt =  0.0005:     17.802     -9.005      0.908   9442.598      0.000     18.000     12.074   4329.312      0.000     11.592
  B2 kerb strike, corner F: h = 40 mm, length 0.4 m, V = 30.0 m/s (duration 13.33 ms)
    dt =   1e-05:     16.212     -6.669      1.476  16120.839      0.000     27.380     14.528   3317.254      0.000      6.258
    dt =  0.0001:     16.222     -6.675      1.476  16118.360      0.000     27.400     14.534   3318.008      0.000      6.265
    dt =  0.0005:     16.266     -6.701      1.476  16093.211      0.000     27.500     14.547   3317.425      0.000      6.294
  B3 small bump, corner F: h = 10 mm, length 0.5 m, V = 25.0 m/s (duration 20.00 ms)
    dt =   1e-05:      4.847     -1.298      0.389   6181.917    661.684      0.000      4.696   1210.802      0.000      1.670
    dt =  0.0001:      4.848     -1.298      0.389   6181.473    661.264      0.000      4.697   1210.899      0.000      1.671
    dt =  0.0005:      4.850     -1.298      0.389   6177.659    659.390      0.000      4.697   1211.338      0.000      1.671
  B4 tall kerb, corner F: h = 70 mm, length 0.8 m, V = 20.0 m/s (duration 40.00 ms)
    dt =   1e-05:     50.059    -26.985      2.889  18826.358      0.000    139.020     52.550   7307.212   8023.499     52.232
    dt =  0.0001:     50.058    -26.985      2.889  18824.289      0.000    139.000     52.547   7306.984   8023.077     52.234
    dt =  0.0005:     50.043    -26.985      2.887  18814.013      0.000    139.000     52.537   7305.321   8017.148     52.243
------------------------------------------------------------------------------
washboard (sine road), front corner, amplitude 3 mm, 5 s run, statistics over the last whole periods filling 1 s, dt = 1e-4:
  at body frequency 2.6064 Hz (2 periods): tyre load min 2800.45 N, max 3709.69 N, mean 3265.61 N (static 3265.61), std 320.53 N, travel amplitude 2.536 mm, airborne share 0.00 %
     mean peak force Dy 5574.252 N vs Dy(mean load) 5577.774 N: drop 3.522 N = closed form |pDy2|*var(Fz)/Fz0 3.522 N (exact while the wheel stays on the road); vs Dy(static load) 5577.787 N
  at wheel-hop frequency 15.3144 Hz (15 periods): tyre load min 2054.88 N, max 4498.26 N, mean 3265.70 N (static 3265.61), std 859.08 N, travel amplitude 2.005 mm, airborne share 0.00 %
     mean peak force Dy 5552.614 N vs Dy(mean load) 5577.917 N: drop 25.303 N = closed form |pDy2|*var(Fz)/Fz0 25.303 N (exact while the wheel stays on the road); vs Dy(static load) 5577.787 N
==============================================================================
SECTION 2: FULL CAR
derived: ms = 1286.000 kg, msF corner = 286.000, msR corner = 357.000, a = 1.4850 m, b = 1.2150 m, as = 1.499067 m, bs = 1.200933 m, h = 0.418858 m, h1 = 0.377792 m
static wheel loads [FL FR RL RR] N: 3265.6145 3265.6145 3991.3066 3991.3066   sum 14513.8420 = m*g 14513.8420
roll stiffness N m/rad: suspension F 399621.1 R 277987.2; tyres F 488136.0 R 529830.0; series F 219732.9 R 182325.9; total 402058.7
  (springs alone F 149621.1, R 217987.2; bars F 250000, R 60000)
roll stiffness distribution RSD_f = 0.546519
roll gradient = 0.687107 deg/g   (ms*g*h1 = 4764.463 N m/rad)
steady left turn ay = 1.0 g, no aero: dFz front 1814.7729 N, rear 1732.7401 N per wheel; front share of LLT (by moment) 0.508673; roll 0.68711 deg
   loads [FL FR RL RR]: 1450.842 5080.387 2258.566 5724.047  sum 14513.842
   moment check dF*tf + dR*tr = 6136.3772 vs Mroll + ay*(ms*(hs-h1) + mu_tot*hu) = 6136.3772; m*ay*h (no gravity term) = 6079.2404
steady left turn ay = 1.5 g, no aero: dFz front 2722.1594 N, rear 2599.1101 N per wheel; front share of LLT (by moment) 0.508673; roll 1.03066 deg
   loads [FL FR RL RR]: 543.455 5987.774 1392.196 6590.417  sum 14513.842
   moment check dF*tf + dR*tr = 9204.5657 vs Mroll + ay*(ms*(hs-h1) + mu_tot*hu) = 9204.5657; m*ay*h (no gravity term) = 9118.8606
braking ax = -1.5 g, no aero: loads [FL FR RL RR] 4954.292 4954.292 2302.629 2302.629; front axle transfer m*ax*h/L = 3377.3558 N
front bar x1.5: front roll stiffness 219732.9 -> 252860.7 N m/rad (bar change +125000), RSD_f 0.546519 -> 0.581040, at 1.5 g dF 2865.085 N, dR 2454.036 N, roll 0.95133 deg
front bar x0.5: front roll stiffness 219732.9 -> 175747.2 N m/rad (bar change -125000), RSD_f 0.546519 -> 0.490814, at 1.5 g dF 2490.969 N, dR 2833.775 N, roll 1.15897 deg
ride rates per corner krF = 77419.69, krR = 102024.29 N/m
rigid body on ride rates (wheel hop removed): heave/pitch coupled frequencies 2.623081 Hz, 2.694731 Hz
  uncoupled estimates: heave 2.658760 Hz, pitch 2.659535 Hz, front end 2.618562 Hz, rear end 2.690530 Hz
  roll estimate sqrt((Kphi - ms g h1)/Ixx)/2pi = 5.015870 Hz
7-DOF undamped modes, coordinates [z, theta, phi, zuFL, zuFR, zuRL, zuRR]:
    2.610892 Hz  body bounce, front end leads (front/rear body amplitude ratio +18.066); body share of kinetic energy 99.0 %
    2.678335 Hz  body bounce, rear end leads (front/rear body amplitude ratio -0.073); body share of kinetic energy 98.8 %
    4.865973 Hz  body roll; body share of kinetic energy 93.6 %
   15.314641 Hz  front wheel hop, in phase (springs); body share of kinetic energy 1.0 %
   15.916611 Hz  rear wheel hop, in phase (springs); body share of kinetic energy 1.2 %
   16.601950 Hz  rear wheel hop, anti-phase (springs + bar); body share of kinetic energy 1.6 %
   18.360299 Hz  front wheel hop, anti-phase (springs + bar); body share of kinetic energy 4.7 %
7-DOF damped, LINEAR dampers cw = MRd^2 * (bump LS + rebound LS) / 2; oscillatory modes:
  f_n   3.260894 Hz  zeta 0.472259  f_d   2.874347 Hz
  f_n   3.302674 Hz  zeta 0.385582  f_d   3.047290 Hz
  f_n   5.938365 Hz  zeta 0.227692  f_d   5.782383 Hz
  f_n  17.762716 Hz  zeta 0.815750  f_d  10.274049 Hz
  real (overdamped) eigenvalues: -211.4282, -187.3607, -134.1679, -44.2536, -36.9200, -35.0963 1/s
steady ride heights (static: front 58.0 mm, rear 80.0 mm), springs + tyres in series, no bump stop:
  150 km/h: downforce F 1161.2 N, R 1603.6 N, drag 1010.2 N; ride height front 50.501 mm, rear 72.141 mm
  200 km/h: downforce F 2064.4 N, R 2850.8 N, drag 1795.9 N; ride height front 44.668 mm, rear 66.029 mm
  250 km/h: downforce F 3225.5 N, R 4454.3 N, drag 2806.1 N; ride height front 37.168 mm, rear 58.170 mm
  braking -1.5 g, no aero, anti-dive 0.2: pitch moment through springs 6507.46 N m -> heave -0.3654 mm, pitch 0.58097 deg (nose down +), front ride height change -15.5656 mm, rear 11.8117 mm
==============================================================================
SECTION 3: TYRE AND HANDLING
Magic Formula (no camber, nominal pressure), Fy0 in N at slip angle alpha; front tyre (Fz0F, LKYF) and rear tyre (Fz0R, LKYR):
  F Fz   2000: mu_y 1.751429, Dy 3502.8571, Kya 69339.623 N/rad (1210.2047 N/deg), By 14.139401, Cy 1.4, Ey -1.0
      numeric slope at 0 = 69339.623 (= BCD); peak alpha 6.21993 deg, Fy at peak 3502.8571 (= Dy); large-slip limit Dy*sin(Cy*pi/2) = 2833.8710; Fy at 1,2,4,7,10,15 deg:   1184.97   2204.78   3294.07   3492.36   3381.99   3225.39
  F Fz   3500: mu_y 1.700000, Dy 5950.0000, Kya 105000.000 N/rad (1832.5957 N/deg), By 12.605042, Cy 1.4, Ey -1.0
      numeric slope at 0 = 105000.000 (= BCD); peak alpha 6.97706 deg, Fy at peak 5950.0000 (= Dy); large-slip limit Dy*sin(Cy*pi/2) = 4813.6511; Fy at 1,2,4,7,10,15 deg:   1802.48   3408.20   5370.77   5949.98   5817.89   5550.87
  F Fz   5000: mu_y 1.648571, Dy 8242.8571, Kya 124155.405 N/rad (2166.9206 N/deg), By 10.758701, Cy 1.4, Ey -1.0
      numeric slope at 0 = 124155.405 (= BCD); peak alpha 8.17442 deg, Fy at peak 8242.8571 (= Dy); large-slip limit Dy*sin(Cy*pi/2) = 6668.6115; Fy at 1,2,4,7,10,15 deg:   2141.22   4116.02   6903.71   8190.22   8176.15   7835.49
  F Fz   7000: mu_y 1.580000, Dy 11060.0000, Kya 131250.000 N/rad (2290.7446 N/deg), By 8.476492, Cy 1.4, Ey -1.0
      numeric slope at 0 = 131250.000 (= BCD); peak alpha 10.37529 deg, Fy at peak 11060.0000 (= Dy); large-slip limit Dy*sin(Cy*pi/2) = 8947.7280; Fy at 1,2,4,7,10,15 deg:   2274.05   4441.97   7981.06  10544.88  11056.34  10804.62
  R Fz   2500: mu_y 1.750233, Dy 4375.5814, Kya 110649.545 N/rad (1931.1989 N/deg), By 18.062831, Cy 1.4, Ey -1.0
      numeric slope at 0 = 110649.545 (= BCD); peak alpha 4.86890 deg, Fy at peak 4375.5814 (= Dy); large-slip limit Dy*sin(Cy*pi/2) = 3539.9197; Fy at 1,2,4,7,10,15 deg:   1864.03   3297.60   4329.50   4277.05   4103.99   3928.01
  R Fz   4300: mu_y 1.700000, Dy 7310.0000, Kya 165120.000 N/rad (2881.8877 N/deg), By 16.134454, Cy 1.4, Ey -1.0
      numeric slope at 0 = 165120.000 (= BCD); peak alpha 5.45083 deg, Fy at peak 7310.0000 (= Dy); large-slip limit Dy*sin(Cy*pi/2) = 5913.9142; Fy at 1,2,4,7,10,15 deg:   2802.76   5090.73   7106.95   7222.92   6948.92   6636.33
  R Fz   6000: mu_y 1.652558, Dy 9915.3488, Kya 193711.168 N/rad (3380.8977 N/deg), By 13.954640, Cy 1.4, Ey -1.0
      numeric slope at 0 = 193711.168 (= BCD); peak alpha 6.30228 deg, Fy at peak 9915.3488 (= Dy); large-slip limit Dy*sin(Cy*pi/2) = 8021.6857; Fy at 1,2,4,7,10,15 deg:   3312.29   6175.60   9286.04   9891.61   9587.67   9143.32
  R Fz   8500: mu_y 1.582791, Dy 13453.7209, Kya 206385.883 N/rad (3602.1132 N/deg), By 10.957451, Cy 1.4, Ey -1.0
      numeric slope at 0 = 206385.883 (= BCD); peak alpha 8.02614 deg, Fy at peak 13453.7209 (= Dy); large-slip limit Dy*sin(Cy*pi/2) = 10884.2889; Fy at 1,2,4,7,10,15 deg:   3557.75   6827.91  11377.94  13387.70  13326.34  12760.94
  front, alpha_peak with Ey = 0 for comparison at Fz0F: tan(pi/(2Cy))/By = 9.43876 deg
front axle peak force, 2F = 7000 N shared as F+dF / F-dF with dF = 1000: closed form 11831.4286 N, sum of Dy 11831.4286 N, loss vs dF = 0: 68.5714 N
front tyre, oscillating load F + A sin, F = 3500, A = 1500: mean Dy 5911.4286 N vs Dy(F) 5950.0000 N, closed-form drop |pDy2| A^2/(2 Fz0F) = 38.5714 N
camber: optimum road inclination gs_opt = pVy3/(2 pDy1 pDy3) = 0.050588 (= 2.8997 deg), peak gain 0.043506 * Fz (at dfz = 0)
   front Fz 3500, gamma_y -3.0000 deg: max Fy over alpha 0..20 deg (0.005 deg grid) = 5471.9639 N, Fy at alpha 0 = -315.0625 N
   front Fz 3500, gamma_y +0.0000 deg: max Fy over alpha 0..20 deg (0.005 deg grid) = 5949.9999 N, Fy at alpha 0 = 0.0000 N
   front Fz 3500, gamma_y +1.5000 deg: max Fy over alpha 0..20 deg (0.005 deg grid) = 6066.8139 N, Fy at alpha 0 = 157.5852 N
   front Fz 3500, gamma_y +2.8997 deg: max Fy over alpha 0..20 deg (0.005 deg grid) = 6102.2705 N, Fy at alpha 0 = 304.5412 N
   front Fz 3500, gamma_y +4.5000 deg: max Fy over alpha 0..20 deg (0.005 deg grid) = 6056.0517 N, Fy at alpha 0 = 472.3238 N
pressure (hot, kPa gauge): factor on mu_y, factor on Kya at Fz0F, front tyre vertical stiffness ktF*(1 + pFz1*dpi) (N/m):
   170.0 kPa: mu factor 0.977500, Kya factor 0.940000, ktF 295350.0
   185.0 kPa: mu factor 1.000000, Kya factor 0.970000, ktF 312675.0
   192.5 kPa: mu factor 1.002812, Kya factor 0.985000, ktF 321337.5
   200.0 kPa: mu factor 1.000000, Kya factor 1.000000, ktF 330000.0
   215.0 kPa: mu factor 0.977500, Kya factor 1.030000, ktF 347325.0
   230.0 kPa: mu factor 0.932500, Kya factor 1.060000, ktF 364650.0
gas law check (constant volume, absolute pressures): 140 kPa gauge at 20 C -> at 80 C: 189.393 kPa gauge; temperature at which it reaches 200 kPa gauge: 92.885 C
friction ellipse example, front Fz 3500, alpha 4 deg, braking demand -3000 N: Dx 5775.0000, Fy0 5370.7708 -> Fy 4589.2285; (Fx/Dx)^2 + (Fy/Dy)^2 = 0.864762 (<= 1)
------------------------------------------------------------------------------
linear bicycle model (axle cornering stiffness from Kya at static + aero corner loads, nominal pressure):
  V = 80 km/h (22.2222 m/s): FzF 3430.763, FzR 4219.368 N per corner; Cf 207471.21, Cr 326473.28 N/rad
      K = 0.00071677 rad/(m/s^2) = 0.402739 deg/g; yaw gain r/delta = 7.276524 1/s (neutral V/L = 8.230453); ay/delta = 161.7005 m/s^2/rad
      characteristic speed sqrt(L/K) = 61.3750 m/s (220.950 km/h)
      poles -16.03427+5.39557j, -16.03427-5.39557j; wn = 16.91774 rad/s (2.69254 Hz), zeta = 0.947778
      step steer 1.0 deg road-wheel, 0.1 s ramp: steady yaw rate 0.126999 rad/s (7.2765 deg/s), steady ay 2.82221 m/s^2; yaw-rate response time (50% steer to 90%) 136.20 ms, peak time 370.20 ms, overshoot 0.093 %; ay response time 202.20 ms, no ay overshoot; r(3 s) 0.126999
  V = 120 km/h (33.3333 m/s): FzF 3637.198, FzR 4504.445 N per corner; Cf 214797.88, Cr 339334.47 N/rad
      K = 0.00070178 rad/(m/s^2) = 0.394314 deg/g; yaw gain r/delta = 9.579229 1/s (neutral V/L = 12.345679); ay/delta = 319.3076 m/s^2/rad
      characteristic speed sqrt(L/K) = 62.0273 m/s (223.298 km/h)
      poles -11.09155+5.73994j, -11.09155-5.73994j; wn = 12.48877 rad/s (1.98765 Hz), zeta = 0.888122
      step steer 1.0 deg road-wheel, 0.1 s ramp: steady yaw rate 0.167189 rad/s (9.5792 deg/s), steady ay 5.57297 m/s^2; yaw-rate response time (50% steer to 90%) 150.80 ms, peak time 324.90 ms, overshoot 1.337 %; ay response time 267.10 ms, ay overshoot 0.132 %; r(3 s) 0.167189
  V = 200 km/h (55.5556 m/s): FzF 4297.790, FzR 5416.692 N per corner; Cf 234091.37, Cr 372305.67 N/rad
      K = 0.00065867 rad/(m/s^2) = 0.370092 deg/g; yaw gain r/delta = 11.738104 1/s (neutral V/L = 20.576132); ay/delta = 652.1169 m/s^2/rad
      characteristic speed sqrt(L/K) = 64.0249 m/s (230.490 km/h)
      poles -7.28024+6.18990j, -7.28024-6.18990j; wn = 9.55598 rad/s (1.52088 Hz), zeta = 0.761852
      step steer 1.0 deg road-wheel, 0.1 s ramp: steady yaw rate 0.204869 rad/s (11.7381 deg/s), steady ay 11.38159 m/s^2; yaw-rate response time (50% steer to 90%) 134.10 ms, peak time 284.50 ms, overshoot 9.650 %; ay response time 302.80 ms, ay overshoot 1.846 %; r(3 s) 0.204869
  check: with Cr scaled so that K = 0 (Cr = a*Cf/b = 259556.15), yaw gain = V/L = 11.111111 at 30 m/s
------------------------------------------------------------------------------
quasi-steady skidpad, left turn, R = 80.0 m, setup of section 4 (camber, toe, pressure), quasi-static loads with aero:
  (linear bicycle K at the ay = 2 m/s^2 speed 12.6491 m/s: 0.00072506 rad/(m/s^2) = 0.40740 deg/g)
  base:
     ay 1.9999 m/s^2: delta 2.01878 deg (L/R 1.93373), beta 0.59212 deg, rear drive 291.19 N, K(ay) = d delta/d ay 0.00073043 rad/(m/s^2) = 0.41042 deg/g; grip used [FL FR RL RR] 0.0477 0.1711 0.0244 0.2087; axle use F 0.1158 R 0.1138
     ay 6.0000 m/s^2: delta 2.21265 deg (L/R 1.93373), beta 0.01386 deg, rear drive 621.48 N, K(ay) = d delta/d ay 0.00102497 rad/(m/s^2) = 0.57591 deg/g; grip used [FL FR RL RR] 0.2986 0.3602 0.2475 0.3906; axle use F 0.3389 R 0.3320
     ay 9.9993 m/s^2: delta 2.53558 deg (L/R 1.93373), beta -0.66756 deg, rear drive 1133.63 N, K(ay) = d delta/d ay 0.00196689 rad/(m/s^2) = 1.10515 deg/g; grip used [FL FR RL RR] 0.5839 0.5501 0.5148 0.5585; axle use F 0.5585 R 0.5374
     ay 11.9978 m/s^2: delta 2.81672 deg (L/R 1.93373), beta -1.09906 deg, rear drive 1500.50 N, K(ay) = d delta/d ay 0.00305633 rad/(m/s^2) = 1.71729 deg/g; grip used [FL FR RL RR] 0.7207 0.6573 0.6527 0.6441; axle use F 0.6700 R 0.6353
     limit: V 36.7852 m/s, ay 16.8888 m/s^2 (1.72218 g), delta 6.32428 deg; grip used 0.8351 0.9937 0.9277 0.9018; axle use F 0.9819 R 0.8454 -> front axle nearer its limit: understeer at the limit
            loads [FL FR RL RR] 486.07 6736.78 1738.86 7707.02 sum 16668.730 = m g + downforce 16668.730; roll 1.18332 deg; front share of LLT 0.508673
  front bar x1.5:
     ay 1.9999 m/s^2: delta 2.01674 deg (L/R 1.93373), beta 0.59150 deg, rear drive 291.17 N, K(ay) = d delta/d ay 0.00071803 rad/(m/s^2) = 0.40345 deg/g; grip used [FL FR RL RR] 0.0475 0.1706 0.0243 0.2093; axle use F 0.1158 R 0.1138
     ay 6.0000 m/s^2: delta 2.21382 deg (L/R 1.93373), beta 0.01442 deg, rear drive 621.40 N, K(ay) = d delta/d ay 0.00107807 rad/(m/s^2) = 0.60574 deg/g; grip used [FL FR RL RR] 0.3005 0.3590 0.2464 0.3924; axle use F 0.3392 R 0.3317
     ay 9.9993 m/s^2: delta 2.56713 deg (L/R 1.93373), beta -0.65731 deg, rear drive 1134.49 N, K(ay) = d delta/d ay 0.00221231 rad/(m/s^2) = 1.24305 deg/g; grip used [FL FR RL RR] 0.5914 0.5501 0.5090 0.5604; axle use F 0.5598 R 0.5365
     ay 11.9979 m/s^2: delta 2.88718 deg (L/R 1.93373), beta -1.07647 deg, rear drive 1503.22 N, K(ay) = d delta/d ay 0.00350857 rad/(m/s^2) = 1.97139 deg/g; grip used [FL FR RL RR] 0.7302 0.6593 0.6438 0.6450; axle use F 0.6723 R 0.6337
     limit: V 36.7070 m/s, ay 16.8208 m/s^2 (1.71525 g), delta 6.66938 deg; grip used 0.8364 0.9933 0.9148 0.8877; axle use F 0.9850 R 0.8382 -> front axle nearer its limit: understeer at the limit
            loads [FL FR RL RR] 341.74 6894.17 1905.65 7518.02 sum 16659.586 = m g + downforce 16659.586; roll 1.08785 deg; front share of LLT 0.535765
  rear bar x1.5:
     ay 1.9999 m/s^2: delta 2.01970 deg (L/R 1.93373), beta 0.59270 deg, rear drive 291.19 N, K(ay) = d delta/d ay 0.00073586 rad/(m/s^2) = 0.41346 deg/g; grip used [FL FR RL RR] 0.0477 0.1713 0.0244 0.2084; axle use F 0.1158 R 0.1138
     ay 6.0000 m/s^2: delta 2.21190 deg (L/R 1.93373), beta 0.01450 deg, rear drive 621.37 N, K(ay) = d delta/d ay 0.00099890 rad/(m/s^2) = 0.56126 deg/g; grip used [FL FR RL RR] 0.2977 0.3609 0.2479 0.3897; axle use F 0.3387 R 0.3320
     ay 9.9993 m/s^2: delta 2.52009 deg (L/R 1.93373), beta -0.67066 deg, rear drive 1132.71 N, K(ay) = d delta/d ay 0.00184811 rad/(m/s^2) = 1.03841 deg/g; grip used [FL FR RL RR] 0.5803 0.5502 0.5174 0.5576; axle use F 0.5579 R 0.5378
     ay 11.9978 m/s^2: delta 2.78239 deg (L/R 1.93373), beta -1.10730 deg, rear drive 1498.32 N, K(ay) = d delta/d ay 0.00283695 rad/(m/s^2) = 1.59402 deg/g; grip used [FL FR RL RR] 0.7163 0.6564 0.6568 0.6436; axle use F 0.6689 R 0.6359
     limit: V 36.8281 m/s, ay 16.9262 m/s^2 (1.72599 g), delta 6.24061 deg; grip used 0.8352 0.9949 0.9355 0.9093; axle use F 0.9813 R 0.8484 -> front axle nearer its limit: understeer at the limit
            loads [FL FR RL RR] 555.95 6659.90 1660.61 7797.30 sum 16673.767 = m g + downforce 16673.767; roll 1.14992 deg; front share of LLT 0.495772
  front bar x0.5:
     ay 1.9999 m/s^2: delta 2.02209 deg (L/R 1.93373), beta 0.59312 deg, rear drive 291.23 N, K(ay) = d delta/d ay 0.00075071 rad/(m/s^2) = 0.42181 deg/g; grip used [FL FR RL RR] 0.0479 0.1719 0.0245 0.2078; axle use F 0.1158 R 0.1138
     ay 6.0000 m/s^2: delta 2.21104 deg (L/R 1.93373), beta 0.01265 deg, rear drive 621.69 N, K(ay) = d delta/d ay 0.00094202 rad/(m/s^2) = 0.52930 deg/g; grip used [FL FR RL RR] 0.2957 0.3625 0.2494 0.3876; axle use F 0.3384 R 0.3323
     ay 9.9993 m/s^2: delta 2.48657 deg (L/R 1.93373), beta -0.68600 deg, rear drive 1133.00 N, K(ay) = d delta/d ay 0.00158446 rad/(m/s^2) = 0.89028 deg/g; grip used [FL FR RL RR] 0.5723 0.5508 0.5248 0.5557; axle use F 0.5566 R 0.5390
     ay 11.9976 m/s^2: delta 2.70699 deg (L/R 1.93373), beta -1.13950 deg, rear drive 1498.01 N, K(ay) = d delta/d ay 0.00234796 rad/(m/s^2) = 1.31927 deg/g; grip used [FL FR RL RR] 0.7058 0.6551 0.6678 0.6433; axle use F 0.6666 R 0.6379
     limit: V 36.8867 m/s, ay 16.9731 m/s^2 (1.73078 g), delta 5.56473 deg; grip used 0.8338 0.9937 0.9516 0.9294; axle use F 0.9761 R 0.8561 -> front axle nearer its limit: understeer at the limit
            loads [FL FR RL RR] 721.72 6470.15 1474.63 8014.15 sum 16680.645 = m g + downforce 16680.645; roll 1.33729 deg; front share of LLT 0.464933
------------------------------------------------------------------------------
braking from 100 km/h, no ABS cap, ideal distribution: max deceleration 17.08172 m/s^2 (1.74185 g); ideal FORCE share bb_true = 0.677923 (= line-pressure bias 0.539034 with brakeGain 1.8); load-share formula bb_ideal = 0.696785
   line-pressure bias 0.56 (force share 0.696133): max deceleration before a lock 16.45987 m/s^2 (1.67844 g), front locks first
   line-pressure bias 0.50 (force share 0.642857): max deceleration before a lock 16.11590 m/s^2 (1.64336 g), rear locks first
   line-pressure bias 0.60 (force share 0.729730): max deceleration before a lock 15.42466 m/s^2 (1.57288 g), front locks first
braking from 250 km/h, no ABS cap, ideal distribution: max deceleration 24.66416 m/s^2 (2.51504 g); ideal FORCE share bb_true = 0.668594 (= line-pressure bias 0.528481 with brakeGain 1.8); load-share formula bb_ideal = 0.694772
   line-pressure bias 0.56 (force share 0.696133): max deceleration before a lock 23.44450 m/s^2 (2.39067 g), front locks first
   line-pressure bias 0.50 (force share 0.642857): max deceleration before a lock 23.68887 m/s^2 (2.41559 g), rear locks first
   line-pressure bias 0.60 (force share 0.729730): max deceleration before a lock 22.12023 m/s^2 (2.25564 g), front locks first
==============================================================================
SECTIONS 6 AND 7: SCENARIO AND CONTROL REFERENCES
ISO 7401-style step steer, linear bicycle, 100 km/h, road-wheel steer 0.96467 deg for ay = 4 m/s^2 (ramp 0.1 s): steady yaw rate 8.25059 deg/s; yaw-rate response time 147.00 ms, peak response time 342.90 ms, overshoot 0.479 %; ay response time 240.70 ms, ay overshoot 0.031 %
yaw-rate frequency response r/delta, linear bicycle, 100 km/h (gain in 1/s, phase in deg):
    0.0 Hz: gain 8.552781, phase +0.0000
    0.2 Hz: gain 8.537699, phase -4.4278
    0.5 Hz: gain 8.455196, phase -11.0951
    1.0 Hz: gain 8.131021, phase -22.1920
    2.0 Hz: gain 6.854540, phase -41.8945
    4.0 Hz: gain 4.353076, phase -63.5760
quarter-car frequency response, front corner, linear damper cw = 7550.12 N s/m (mean of bump and rebound LS): per metre of road amplitude
   f (Hz)   |zs/zr|   |x/zr| travel   |Fz_dyn/zr| (N/m)   |body accel/zr| (1/s^2)
     0.50   1.037725   0.028194   3397.832   10.242
     1.00   1.149102   0.116131   14911.646   45.365
     2.00   1.545050   0.503157   78564.667   243.984
     3.00   1.782463   1.037394   201355.059   633.320
     5.00   1.018005   1.114371   317874.579   1004.731
    10.00   0.281418   0.655073   364541.557   1110.995
    15.00   0.120613   0.426317   375612.868   1071.362
    20.00   0.062577   0.296199   375863.562   988.178
    30.00   0.023041   0.164104   372592.707   818.660
   local maxima of |zs/zr| on 0.2 to 40 Hz (0.001 Hz grid): 2.881 Hz (1.78795)
   local maxima of |x/zr| on 0.2 to 40 Hz (0.001 Hz grid): 3.909 Hz (1.20528)
   local maxima of |Fz_dyn/zr| on 0.2 to 40 Hz (0.001 Hz grid): 17.427 Hz (376345)
   local maxima of |body accel/zr| on 0.2 to 40 Hz (0.001 Hz grid): 10.273 Hz (1111.18)
low grip (LMUY = LMUX = 0.6), skidpad R = 80 m: limit ay 10.4040 m/s^2 (1.06091 g) at V 28.8555 m/s; axle use F 0.9443 R 0.8940
   at ay 6: delta 2.22750 deg, K(ay) 0.70202 deg/g
ISO 3888-2:2011 lane widths for vehicle width 2.04 m (Table 1): section 1 2.494 m, section 3 3.040 m, section 5 3.000 m; lengths 12, 13.5, 11, 12.5, 12 m (total 61 m), lane offset 1 m
==============================================================================
SECTION 10: ANSWERS TO THE BUILDER (12b); planar double track of 10.1, dt 2e-3, preview driver Tp 0.4 s, dtp 0.02 s unless stated
H9 lane change, ISO 3888-2:2011, W 2.04 m: section widths 2.494, 3.040, 3.000 m; centre of section 3 at y = +3.7670 m (left); body outline 2.435 m ahead of and 2.265 m behind the CG, half width 1.02 m; speed held; start x = -20 m
  margin = least distance from the body outline to a section edge while the body is inside that section (m; negative = a cone hit)
  Tp 0.3 s, 40 km/h: margins s1 +0.1568, s3 +0.1587, s5 +0.1040; least +0.1040 in section 5 -> pass; peak |ay| 0.979 g, peak steer 12.492 deg
  Tp 0.3 s, 50 km/h: margins s1 +0.1402, s3 +0.1532, s5 +0.0836; least +0.0836 in section 5 -> pass; peak |ay| 1.320 g, peak steer 13.792 deg
  Tp 0.3 s, 60 km/h: margins s1 +0.1214, s3 +0.0527, s5 -0.0821; least -0.0821 in section 5 -> FAIL; peak |ay| 1.524 g, peak steer 17.103 deg
  Tp 0.3 s, 70 km/h: margins s1 +0.1012, s3 -0.2387, s5 -0.1816; least -0.2387 in section 3 -> FAIL; peak |ay| 1.585 g, peak steer 17.887 deg
  Tp 0.3 s, 75 km/h: margins s1 +0.0935, s3 -0.3948, s5 -0.6076; least -0.6076 in section 5 -> FAIL; peak |ay| 1.612 g, peak steer 22.879 deg
  Tp 0.3 s, 80 km/h: margins s1 +0.0846, s3 -0.4902, s5 -1.0823; least -1.0823 in section 5 -> FAIL; peak |ay| 1.635 g, peak steer 25.000 deg
  Tp 0.3 s, 90 km/h: margins s1 +0.0635, s3 -0.5999, s5 -2.1032; least -2.1032 in section 5 -> FAIL; peak |ay| 1.663 g, peak steer 25.000 deg
  Tp 0.4 s, 40 km/h: margins s1 +0.1193, s3 +0.2094, s5 +0.1694; least +0.1193 in section 1 -> pass; peak |ay| 0.776 g, peak steer 9.765 deg
  Tp 0.4 s, 50 km/h: margins s1 +0.0890, s3 +0.2220, s5 +0.1838; least +0.0890 in section 1 -> pass; peak |ay| 0.982 g, peak steer 8.795 deg
  Tp 0.4 s, 60 km/h: margins s1 +0.0540, s3 +0.2365, s5 +0.1955; least +0.0540 in section 1 -> pass; peak |ay| 1.189 g, peak steer 8.259 deg
  Tp 0.4 s, 70 km/h: margins s1 +0.0215, s3 +0.2150, s5 +0.1676; least +0.0215 in section 1 -> pass; peak |ay| 1.376 g, peak steer 8.374 deg
  Tp 0.4 s, 75 km/h: margins s1 +0.0033, s3 +0.1829, s5 +0.1084; least +0.0033 in section 1 -> pass; peak |ay| 1.460 g, peak steer 8.529 deg
  Tp 0.4 s, 80 km/h: margins s1 -0.0145, s3 +0.1237, s5 -0.0082; least -0.0145 in section 1 -> FAIL; peak |ay| 1.551 g, peak steer 9.432 deg
  Tp 0.4 s, 90 km/h: margins s1 -0.0484, s3 -0.0270, s5 -0.6277; least -0.6277 in section 5 -> FAIL; peak |ay| 1.658 g, peak steer 13.413 deg
  Tp 0.5 s, 40 km/h: margins s1 +0.0742, s3 +0.2496, s5 +0.2164; least +0.0742 in section 1 -> pass; peak |ay| 0.626 g, peak steer 7.883 deg
  Tp 0.5 s, 50 km/h: margins s1 +0.0275, s3 +0.2407, s5 +0.1716; least +0.0275 in section 1 -> pass; peak |ay| 0.832 g, peak steer 7.150 deg
  Tp 0.5 s, 60 km/h: margins s1 -0.0271, s3 +0.1406, s5 +0.0638; least -0.0271 in section 1 -> FAIL; peak |ay| 1.066 g, peak steer 6.964 deg
  Tp 0.5 s, 70 km/h: margins s1 -0.0764, s3 +0.0320, s5 -0.0673; least -0.0764 in section 1 -> FAIL; peak |ay| 1.334 g, peak steer 7.235 deg
  Tp 0.5 s, 75 km/h: margins s1 -0.1013, s3 -0.0217, s5 -0.1571; least -0.1571 in section 5 -> FAIL; peak |ay| 1.421 g, peak steer 7.482 deg
  Tp 0.5 s, 80 km/h: margins s1 -0.1321, s3 -0.0746, s5 -0.2767; least -0.2767 in section 5 -> FAIL; peak |ay| 1.516 g, peak steer 7.867 deg
  Tp 0.5 s, 90 km/h: margins s1 -0.1796, s3 -0.1865, s5 -0.6274; least -0.6274 in section 5 -> FAIL; peak |ay| 1.642 g, peak steer 9.014 deg
  highest passing entry speed with Tp 0.4 s (bisection on 70 to 90 km/h): 75.62 to 75.78 km/h
  step checks at 70 km/h: least margin dt 2e-3 +0.0215, dt 1e-3 +0.0192; dtp 0.01 +0.0256
H6 corner, path 200 m straight, R 80 m left through 90 deg, 200 m straight; 250 -> 120 km/h:
  lock-limited deceleration (bias 0.56) 23.4445 m/s^2 at 250 km/h, 17.0778 at 120 km/h; braking distance with it, integrated over speed, 92.089 m (with the 250 km/h value throughout: 79.153 m)
  speed target: braking curve V = sqrt(V1^2 + 2 a_plan (s_arc - s)), a_plan = 0.9 x 17.0778 = 15.3700 m/s^2, feedforward -a_plan; curve starts 120.736 m before the arc
  hold 120 km/h to the end: speed at the apex 118.798 km/h; peak rear wheel grip use after the apex 0.7598; peak |beta| 1.919 deg; peak path error 0.274 m; no spin; speed 100 m after the arc 119.99 km/h
  full throttle step at the apex: speed at the apex 118.798 km/h; peak rear wheel grip use after the apex 1.0000; peak |beta| 15.006 deg; peak path error 1.018 m; SPIN (|beta| > 15 deg); speed 100 m after the arc not reached
  throttle ramp 0 to 1 over 1.0 s from the apex: speed at the apex 118.798 km/h; peak rear wheel grip use after the apex 1.0000; peak |beta| 15.048 deg; peak path error 1.057 m; SPIN (|beta| > 15 deg); speed 100 m after the arc not reached
  throttle ramp 0 to 1 over 1.5 s from the apex: speed at the apex 118.798 km/h; peak rear wheel grip use after the apex 1.0000; peak |beta| 15.036 deg; peak path error 1.748 m; SPIN (|beta| > 15 deg); speed 100 m after the arc 166.88 km/h
  throttle ramp 0 to 1 over 2.0 s from the apex: speed at the apex 118.798 km/h; peak rear wheel grip use after the apex 0.9815; peak |beta| 2.867 deg; peak path error 0.478 m; no spin; speed 100 m after the arc 172.69 km/h
  throttle ramp 0 to 1 over 2.5 s from the apex: speed at the apex 118.798 km/h; peak rear wheel grip use after the apex 0.9229; peak |beta| 2.075 deg; peak path error 0.382 m; no spin; speed 100 m after the arc 169.83 km/h
  throttle ramp 0 to 1 over 3.0 s from the apex: speed at the apex 118.798 km/h; peak rear wheel grip use after the apex 0.8726; peak |beta| 1.919 deg; peak path error 0.334 m; no spin; speed 100 m after the arc 166.59 km/h
H1 skidpad R 80 m, steer where ay first reaches 10 m/s^2 (mean over +/-0.25 s) against the quasi-steady solver at ay 10 (2.53558 deg):
  rate 0.5 m/s^2 per s: ax at ay 10 = rate R / (2 V) = 0.7071 m/s^2; steer 2.59437 deg at t 16.324 s, +2.318 % from the solver
  rate 0.25 m/s^2 per s: ax at ay 10 = rate R / (2 V) = 0.3536 m/s^2; steer 2.56888 deg at t 32.640 s, +1.313 % from the solver
settings: front static ride height that gives the manuals' dynamic front targets at 250 km/h (springs and tyres in series, aero at reference heights as section 2):
  dynamic front 17.5 mm <- static front 38.332 mm (front drop at 250 km/h 20.832 mm)
  dynamic front 35.0 mm <- static front 55.832 mm (front drop at 250 km/h 20.832 mm)
  dynamic front 40.0 mm <- static front 60.832 mm (front drop at 250 km/h 20.832 mm)
skyhook (7.5), front quarter car, linear: passive cw = mean of bump and rebound LS; c_sky for a body-only damping ratio of 0.7:
  passive: peak |zs/zr| 1.787951 at 2.881 Hz; peak |Fz_dyn/zr| 376344.8 N/m at 17.427 Hz
  passive + skyhook c_sky 7529.98 N s/m: peak |zs/zr| 0.989998 at 0.200 Hz; peak |Fz_dyn/zr| 378752.4 N/m at 17.289 Hz
  semi-active on/off limits from the model damper slopes (wheel rate): c_min = MRd^2 cbh = 2095.25, c_max = MRd^2 crl = 9175.75 N s/m
==============================================================================
SECTION 11: LAB GAPS (12f); the lab car LAB_P / LAB_SETUP; GT3 and SETUP (sections 1 to 10) are unchanged
  LAB_P differs from GT3 in: pPy3 0.0, pPx3 0.0, LMUF 1.123, pPx4 -2.0, pKx1 20.0, rw 0.34, lockPerFace 0.07
  LAB_SETUP differs from SETUP in: dynHeights True, diffPreload 50.0, diffFaces 4
11.1 steady corner R 80.0 m, ay 12.0 m/s^2 (V 30.9839 m/s): front minus rear axle use (|sum Fy| / sum Fy,max), quasi-steady solver of 3.3
  GT3 + SETUP (aero at reference heights, as H4): +0.03476 (F 0.67002, R 0.63526)
  GT3 + SETUP, aero at dynamic heights: +0.04497 (F 0.67591, R 0.63094)
  GT3 + LAB_SETUP (dynamic heights, diff), LMUF 1: +0.07294 (F 0.69173, R 0.61880)
  dynamic ride heights of LAB_SETUP at 30.984 m/s: front 54.262 mm, rear 75.344 mm; aero balance there 0.37856
  front grip scale LMUF that zeroes it (bisection): 1.122917; LAB_P uses 1.123
  lab reference at ay 4.0: -0.00598 -> neutral (F 0.21196, R 0.21794); steer 2.15014 deg, beta 0.32635 deg
  lab reference at ay 8.0: -0.01188 -> neutral (F 0.41393, R 0.42582); steer 2.40939 deg, beta -0.27725 deg
  lab reference at ay 12.0: -0.00004 -> neutral (F 0.61919, R 0.61923); steer 2.87590 deg, beta -1.04563 deg
  lab reference at ay 14.0: +0.00160 -> neutral (F 0.71828, R 0.71669); steer 3.18395 deg, beta -1.60554 deg
  lab reference limit on R 80.0: ay 18.2663 m/s^2 at 38.3281 m/s; axle use F 0.9319 R 0.9241
  lab corner: straight 250 m, entry clothoid 50 m, arc 70.6637 m (apex at its middle, s 335.3319 m), exit clothoid 60 m, straight 150 m; 90 deg left
  speed plan: 200 km/h, braking from s 219.00 m at a_b 16.3241 m/s^2 (0.9 x lock-limited at Vmid), trail braking on the entry clothoid, 111.542 km/h from the arc start; throttle ramp 0 to 1 over 2.5 s from the apex
  phases: entry = the whole entry clothoid (turn-in under braking); mid = arc start + 10 m to the apex; exit = apex to the middle of the exit clothoid
  per phase: mean front minus rear axle use, each axle as one tyre: hypot(sum Fx / sum Dx, sum Fy / sum Fy,max); verdict band +/-0.02
  reference, lab corner R 80: entry -0.0023 (F 0.7149 R 0.7172) mid -0.0092 (F 0.6198 R 0.6290) exit -0.0698 (F 0.5613 R 0.6310); peak |beta| 1.668 deg; peak rear wheel use after the apex 0.7395; peak path error 0.174 m; apex 110.66 km/h, end of exit clothoid 137.86 km/h
  reference with a 4.0 s throttle ramp: exit -0.0445 (the 2.5 s ramp: -0.0698)
  hairpin for the throttle-out situation: R 30 m, entry clothoid 25 m, arc 19.6239 m, exit clothoid 30 m, from 150 km/h, ay 12 on the arc
  reference, hairpin R 30: entry +0.0040 (F 0.7388 R 0.7348) mid n/a exit -0.0391 (F 0.5548 R 0.5940); peak |beta| 0.717 deg; peak rear wheel use after the apex 0.6798; peak path error 0.145 m; apex 67.42 km/h, end of exit clothoid 81.28 km/h
  broken setups ("My car..." buttons): verdict = change from the reference in the same phase, band +/-0.02
  My car pushes on entry [corner; brakeBias 0.62; steady corner -0.0000]: entry +0.0847 (F 0.7576 R 0.6729) mid -0.0049 (F 0.6096 R 0.6145) exit -0.0704 (F 0.5621 R 0.6324) | change from the reference: entry +0.0870 understeer, mid +0.0043 neutral, exit -0.0006 neutral; peak |beta| 1.609 deg; peak rear wheel use after the apex 0.7389; peak path error 0.195 m; apex 110.68 km/h, end of exit clothoid 137.86 km/h
  My car is loose on entry [corner; brakeBias 0.48; steady corner -0.0000]: entry -0.1245 (F 0.6572 R 0.7817) mid -0.0142 (F 0.6315 R 0.6458) exit -0.0692 (F 0.5604 R 0.6296) | change from the reference: entry -0.1222 oversteer, mid -0.0050 neutral, exit +0.0005 neutral; peak |beta| 2.220 deg; peak rear wheel use after the apex 0.7399; peak path error 0.175 m; apex 110.65 km/h, end of exit clothoid 137.83 km/h
  My car pushes mid-corner [corner; arbF 1.5, arbR 0.5, springF 1.3, springR 0.7, wing 8.0, rideRear 0.05; steady corner +0.0344]: entry +0.0577 (F 0.7188 R 0.6612) mid +0.0238 (F 0.6162 R 0.5924) exit -0.0243 (F 0.5798 R 0.6041) | change from the reference: entry +0.0600 understeer, mid +0.0330 understeer, exit +0.0455 understeer; peak |beta| 1.277 deg; peak rear wheel use after the apex 0.6896; peak path error 0.211 m; apex 110.61 km/h, end of exit clothoid 137.40 km/h
  My car is loose mid-corner [corner; arbF 0.5, arbR 1.5, springF 0.7, springR 1.3, rideFront 0.038332; steady corner -0.0344]: entry -0.0430 (F 0.7004 R 0.7434) mid -0.0483 (F 0.6137 R 0.6620) exit -0.1119 (F 0.5344 R 0.6462) | change from the reference: entry -0.0407 oversteer, mid -0.0391 oversteer, exit -0.0421 oversteer; peak |beta| 2.300 deg; peak rear wheel use after the apex 0.7799; peak path error 0.152 m; apex 110.66 km/h, end of exit clothoid 137.86 km/h
  My car pushes on exit [hairpin; diffPreload 300.0; steady corner +0.0109]: entry +0.0306 (F 0.7481 R 0.7174) mid n/a exit -0.0081 (F 0.5708 R 0.5790) | change from the reference: entry +0.0266 understeer, mid n/a n/a, exit +0.0310 understeer; peak |beta| 0.506 deg; peak rear wheel use after the apex 0.7058; peak path error 0.150 m; apex 67.38 km/h, end of exit clothoid 81.23 km/h
  My car is loose on exit [hairpin; diffPreload 0.0, diffFaces 0; steady corner -0.0260]: entry -0.0015 (F 0.7368 R 0.7383) mid n/a exit -0.0756 (F 0.5347 R 0.6103) | change from the reference: entry -0.0055 neutral, mid n/a n/a, exit -0.0365 oversteer; peak |beta| 0.768 deg; peak rear wheel use after the apex 0.6793; peak path error 0.139 m; apex 67.44 km/h, end of exit clothoid 81.36 km/h
  (tried) loose on exit from a stiff rear and low wing [hairpin; arbR 1.5, springR 1.3, wing -4.0, camberR 0.0; steady corner -0.0198]: entry -0.0139 (F 0.7386 R 0.7525) mid n/a exit -0.0537 (F 0.5538 R 0.6075) | change from the reference: entry -0.0179 neutral, mid n/a n/a, exit -0.0145 neutral; peak |beta| 1.011 deg; peak rear wheel use after the apex 0.7901; peak path error 0.143 m; apex 67.43 km/h, end of exit clothoid 81.31 km/h
11.2 metres off the line, steering held: steady circle R 80.0 m at V 30.9839 m/s (ay 12.0), each setting from the reference to each end of its range
  reference steer 2.87590 deg; quasi-steady: radius R2 of the circle at the held steer and speed; offset = distance off the ideal circle after 90 and 180 deg of arc (+ = wide)
  pressure: 170: balance +0.0022, R2 81.524 m, off +1.493 m at 90 deg, +3.044 m at 180 deg | 230: balance -0.0014, R2 79.093 m, off -0.918 m at 90 deg, -1.813 m at 180 deg
  camberF: 0: balance +0.0072, R2 83.682 m, off +3.508 m at 90 deg, +7.330 m at 180 deg | -4: balance +0.0014, R2 79.573 m, off -0.429 m at 90 deg, -0.854 m at 180 deg
  camberR: 0: balance -0.0091, R2 78.298 m, off -1.742 m at 90 deg, -3.400 m at 180 deg | -3.5: balance +0.0001, R2 80.329 m, off +0.328 m at 90 deg, +0.658 m at 180 deg
  arbF: 0.5: balance -0.0059, R2 77.529 m, off -2.556 m at 90 deg, -4.930 m at 180 deg | 1.5: balance +0.0037, R2 81.378 m, off +1.353 m at 90 deg, +2.754 m at 180 deg
  arbR: 0.5: balance +0.0020, R2 80.797 m, off +0.789 m at 90 deg, +1.594 m at 180 deg | 1.5: balance -0.0018, R2 79.283 m, off -0.724 m at 90 deg, -1.434 m at 180 deg
  springF: 0.7: balance -0.0027, R2 79.220 m, off -0.789 m at 90 deg, -1.560 m at 180 deg | 1.3: balance +0.0020, R2 80.613 m, off +0.608 m at 90 deg, +1.226 m at 180 deg
  springR: 0.7: balance +0.0052, R2 81.891 m, off +1.844 m at 90 deg, +3.777 m at 180 deg | 1.3: balance -0.0037, R2 78.505 m, off -1.526 m at 90 deg, -2.988 m at 180 deg
  rideFront: 0.038332: balance -0.0143, R2 78.818 m, off -1.201 m at 90 deg, -2.362 m at 180 deg | 0.060832: balance +0.0020, R2 80.168 m, off +0.167 m at 90 deg, +0.336 m at 180 deg
  rideRear: 0.05: balance +0.0072, R2 80.590 m, off +0.586 m at 90 deg, +1.180 m at 180 deg | 0.095: balance -0.0037, R2 79.702 m, off -0.299 m at 90 deg, -0.595 m at 180 deg
  wing: -4: balance -0.0052, R2 79.766 m, off -0.234 m at 90 deg, -0.467 m at 180 deg | 8: balance +0.0122, R2 80.604 m, off +0.599 m at 90 deg, +1.208 m at 180 deg
  smallest |offset| at 90 deg: 0.167 m (rideFront 0.060832); largest 3.508 m (camberF 0); 12 of 20 ends under 1 m; drawn scale for the smallest to reach 1 m: x5.97
  gap drawn x2: smallest 0.335 m, largest 7.016 m, 5 of 20 ends under 1 m at 90 deg
  gap drawn x3: smallest 0.502 m, largest 10.525 m, 4 of 20 ends under 1 m at 90 deg
  gap drawn x4: smallest 0.670 m, largest 14.033 m, 2 of 20 ends under 1 m at 90 deg
  dynamic check (planar run, steer and speed held): the ghost (reference car) ends -0.892 m off at 90 deg, -1.311 m at 180 deg; gap = car minus ghost:
  arbF 0.5: gap -2.430 m at 90 deg, -4.841 m at 180 deg (quasi-steady -2.556, -4.930)
  camberF 0: gap +3.421 m at 90 deg, +7.293 m at 180 deg (quasi-steady +3.508, +7.330)
  pressure 170: gap +1.477 m at 90 deg, +2.934 m at 180 deg (quasi-steady +1.493, +3.044)
  wing -4: gap -0.188 m at 90 deg, -0.421 m at 180 deg (quasi-steady -0.234, -0.467)
11.3 tyre pressure window (hot, all four tyres): grip factors at Fz0 (pressure terms of 3.4 and 3.5), lab car limit on R 80 and lock-limited braking at 120 km/h
  160 kPa: lateral grip x0.95000 (GT3, peak 192.5 kPa) x0.92000 (lab, peak 200 kPa); longitudinal x0.92000 (lab); cornering stiffness x0.9200; lab limit ay 16.7342 m/s^2; braking 17.6418 m/s^2
  170 kPa: lateral grip x0.97750 (GT3, peak 192.5 kPa) x0.95500 (lab, peak 200 kPa); longitudinal x0.95500 (lab); cornering stiffness x0.9400; lab limit ay 17.3746 m/s^2; braking 18.0075 m/s^2
  180 kPa: lateral grip x0.99500 (GT3, peak 192.5 kPa) x0.98000 (lab, peak 200 kPa); longitudinal x0.98000 (lab); cornering stiffness x0.9600; lab limit ay 17.8577 m/s^2; braking 18.2615 m/s^2
  190 kPa: lateral grip x1.00250 (GT3, peak 192.5 kPa) x0.99500 (lab, peak 200 kPa); longitudinal x0.99500 (lab); cornering stiffness x0.9800; lab limit ay 18.1556 m/s^2; braking 18.4110 m/s^2
  200 kPa: lateral grip x1.00000 (GT3, peak 192.5 kPa) x1.00000 (lab, peak 200 kPa); longitudinal x1.00000 (lab); cornering stiffness x1.0000; lab limit ay 18.2663 m/s^2; braking 18.4605 m/s^2
  210 kPa: lateral grip x0.98750 (GT3, peak 192.5 kPa) x0.99500 (lab, peak 200 kPa); longitudinal x0.99500 (lab); cornering stiffness x1.0200; lab limit ay 18.1884 m/s^2; braking 18.4110 m/s^2
  220 kPa: lateral grip x0.96500 (GT3, peak 192.5 kPa) x0.98000 (lab, peak 200 kPa); longitudinal x0.98000 (lab); cornering stiffness x1.0400; lab limit ay 17.9188 m/s^2; braking 18.2615 m/s^2
  230 kPa: lateral grip x0.93250 (GT3, peak 192.5 kPa) x0.95500 (lab, peak 200 kPa); longitudinal x0.95500 (lab); cornering stiffness x1.0600; lab limit ay 17.4690 m/s^2; braking 18.0075 m/s^2
  240 kPa: lateral grip x0.89000 (GT3, peak 192.5 kPa) x0.92000 (lab, peak 200 kPa); longitudinal x0.92000 (lab); cornering stiffness x1.0800; lab limit ay 16.8503 m/s^2; braking 17.6418 m/s^2
11.4 limited-slip diff (rear_split): lock torque = preload + 0.07 x faces x |input torque|; rolling radius 0.34 m; slip stiffness 20.0 x Fz
  torque bias ratio on power, TB = (1 + lambda) / (1 - lambda), lambda = lockPerFace x faces: 2 faces lambda 0.14 TB 1.326, 4 faces lambda 0.28 TB 1.778, 6 faces lambda 0.42 TB 2.448, 8 faces lambda 0.56 TB 3.545
  split at R 30 m, 20 m/s, loads RL 2500 RR 6500 N, Fd 0 N: 0/0: RL 0.0 RR 0.0 | 0/2: RL 0.0 RR 0.0 | 50/4: RL 73.5 RR -73.5 | 150/4: RL 220.6 RR -220.6 | 300/8: RL 441.2 RR -441.2
  split at R 30 m, 20 m/s, loads RL 2500 RR 6500 N, Fd 1500 N: 0/0: RL 750.0 RR 750.0 | 0/2: RL 855.0 RR 645.0 | 50/4: RL 1033.5 RR 466.5 | 150/4: RL 1180.6 RR 319.4 | 300/8: RL 1611.2 RR -111.2
  split at R 30 m, 20 m/s, loads RL 2500 RR 6500 N, Fd 4500 N: 0/0: RL 2250.0 RR 2250.0 | 0/2: RL 2565.0 RR 1935.0 | 50/4: RL 2953.5 RR 1546.5 | 150/4: RL 3100.6 RR 1399.4 | 300/8: RL 3344.4 RR 1155.6
  split at R 30 m, 20 m/s, loads RL 2500 RR 6500 N, Fd 9000 N: 0/0: RL 4149.1 RR 4149.1 | 0/2: RL 4149.1 RR 4850.9 | 50/4: RL 4149.1 RR 4850.9 | 150/4: RL 4149.1 RR 4850.9 | 300/8: RL 4149.1 RR 4850.9
  steady corner R 80, ay 12 (balance; Fd about 1500 N): preload/faces
   0/0: -0.0260 | 0/2: -0.0165 | 0/4: -0.0068 | 0/6: +0.0029 | 0/8: +0.0109
   50/0: -0.0193 | 50/2: -0.0097 | 50/4: -0.0000 | 50/6: +0.0097 | 50/8: +0.0109
   150/0: -0.0058 | 150/2: +0.0038 | 150/4: +0.0109 | 150/6: +0.0109 | 150/8: +0.0109
   300/0: +0.0109 | 300/2: +0.0109 | 300/4: +0.0109 | 300/6: +0.0109 | 300/8: +0.0109
  hairpin R 30, exit phase (ramp 2.5 s) and an aggressive throttle (ramp 0.5 s):
   0 Nm / 0 faces: entry -0.0015, exit -0.0756, peak |beta| 0.768 deg, end of exit 81.36 km/h | ramp 0.5 s: exit -0.0744, peak |beta| 3.957 deg, peak rear wheel use 1.0000
   0 Nm / 2 faces: entry -0.0015, exit -0.0607, peak |beta| 0.768 deg, end of exit 81.34 km/h | ramp 0.5 s: exit -0.0649, peak |beta| 6.087 deg, peak rear wheel use 1.0000
   50 Nm / 4 faces: entry +0.0040, exit -0.0391, peak |beta| 0.717 deg, end of exit 81.28 km/h | ramp 0.5 s: exit -0.0569, peak |beta| 6.332 deg, peak rear wheel use 1.0000
   150 Nm / 4 faces: entry +0.0151, exit -0.0260, peak |beta| 0.622 deg, end of exit 81.27 km/h | ramp 0.5 s: exit -0.0541, peak |beta| 6.320 deg, peak rear wheel use 1.0000
   300 Nm / 4 faces: entry +0.0306, exit -0.0081, peak |beta| 0.506 deg, end of exit 81.23 km/h | ramp 0.5 s: exit -0.0514, peak |beta| 6.253 deg, peak rear wheel use 1.0000
   50 Nm / 8 faces: entry +0.0040, exit -0.0170, peak |beta| 0.717 deg, end of exit 81.25 km/h | ramp 0.5 s: exit -0.0516, peak |beta| 6.422 deg, peak rear wheel use 1.0000
   300 Nm / 8 faces: entry +0.0306, exit +0.0060, peak |beta| 0.506 deg, end of exit 81.18 km/h | ramp 0.5 s: exit -0.0494, peak |beta| 6.158 deg, peak rear wheel use 1.0000
  lab corner R 80, exit phase (ramp 2.5 s), for comparison with the hairpin:
   0 Nm / 0 faces: exit -0.0650 (reference 50 Nm / 4 faces -0.0698)
   0 Nm / 2 faces: exit -0.0739 (reference 50 Nm / 4 faces -0.0698)
   300 Nm / 8 faces: exit -0.0632 (reference 50 Nm / 4 faces -0.0698)
11.5 bump rubber, front quarter car (section 1), gap as wheel travel from static (damper travel = gap x MRd 0.85), linear rate kbsF at the wheel; dt 1e-5
         max travel (mm), max bump-rubber force (N), max tyre load (N), airborne (ms), max |body accel| (m/s^2), max body rise (mm)
  B4 tall kerb: h 70 mm, length 0.8 m, 20.0 m/s
    gap  0.0 mm (damper  0.0 mm):   32.306    12922.4    19277.6   173.98   61.566   68.312
    gap 10.0 mm (damper  8.5 mm):   39.673    11869.0    18829.3   153.25   61.348   58.975
    gap 20.0 mm (damper 17.0 mm):   45.501    10200.6    18826.4   143.06   58.225   54.356
    gap 30.0 mm (damper 25.5 mm):   50.059     8023.5    18826.4   139.02   52.550   52.232
    gap 40.0 mm (damper 34.0 mm):   53.562     5424.9    18826.4   137.98   44.409   51.424
    gap 50.0 mm (damper 42.5 mm):   55.985     2394.0    18826.4   138.05   34.696   51.178
    no rubber:   56.649        0.0    18826.4   138.14   34.696   51.113
  B2 kerb strike: h 40 mm, length 0.4 m, 30.0 m/s
    gap  0.0 mm (damper  0.0 mm):   11.663     4665.2    16138.7    11.13   24.902   11.679
    gap 10.0 mm (damper  8.5 mm):   15.296     2118.4    16120.8    21.57   16.394    7.130
    gap 20.0 mm (damper 17.0 mm):   16.212        0.0    16120.8    27.38   14.528    6.258
    gap 30.0 mm (damper 25.5 mm):   16.212        0.0    16120.8    27.38   14.528    6.258
    gap 40.0 mm (damper 34.0 mm):   16.212        0.0    16120.8    27.38   14.528    6.258
    gap 50.0 mm (damper 42.5 mm):   16.212        0.0    16120.8    27.38   14.528    6.258
    no rubber:   16.212        0.0    16120.8    27.38   14.528    6.258
  roll at the steady corner (ay 12.0): 0.8408 deg; outside front wheel travel from roll alone 12.620 mm (closes the gap by that much mid-corner)
```

---

## 4. Representative GT3 parameter set

One generic GT3-class car, matching no real make (the site's rule for the 3D car too). The values below are pasted by script from the `GT3` and `SETUP` dictionaries in `_team/dynamics-reference.py`; that file is the single source. Derived values (sprung masses, CG distances, wheel rates, CG height) are on the `DERIVED` line of section 9. Setting keys use car3d's names where one exists (`pressure`, `rideFront`, `rideRear`, `wing`; camber and toe are split front and rear here, car3d has one slider each).

What is honest to say on the page about this set: "a generic GT3-class car with typical numbers; the masses and dimensions are the middle of iRacing's GT3 manuals, the rest are textbook-typical values chosen for teaching, not data from iRacing or any maker".

### 4.1 Car (`GT3`)

| Key (JS name) | Value | Unit | Symbol | Status | How chosen, or source |
|---|---|---|---|---|---|
| `mass` | 1480 | kg | `m` | REPRESENTATIVE | About the mean of the nine iRacing GT3 manuals' weights with driver, 1411 (BMW) to 1508 kg (Ferrari) (SOURCED range, `_team/content-gaps.md`, WO8b). |
| `frontWeight` | 0.45 | - | `b/L` | REPRESENTATIVE | Front share of static weight. Not printed in the manuals; a mid-engined or front-mid GT3 sits near 45 %. |
| `L` | 2.7 | m | `L` | SOURCED | Middle of the nine iRacing GT3 wheelbases, 2.507 to 2.916 m, median 2.696 (`_team/content-gaps.md`, WO8b). |
| `tf` | 1.72 | m | `tf` | REPRESENTATIVE | WO8b design track width (marked UNCONFIRMED there, `_team/content-gaps.md`, WO8b). |
| `tr` | 1.74 | m | `tr` | REPRESENTATIVE | WO8b design track width (`_team/content-gaps.md`, WO8b). |
| `muF` | 47 | kg | `mu (front corner)` | REPRESENTATIVE | 18 in wheel, slick, brake disc and caliper, upright, hub and half the links; no published GT3 figure. |
| `muR` | 50 | kg | `mu (rear corner)` | REPRESENTATIVE | As front, a little heavier (wider wheel, drive shaft share). |
| `hs` | 0.43 | m | `hs` | REPRESENTATIVE | Sprung CG height. No published GT3 figure; gives a whole-car CG height h near 0.42 m (DERIVED line). |
| `hu` | 0.345 | m | `hu` | REPRESENTATIVE | About the loaded radius of the 680 mm front and 710 mm rear tyres (diameters SOURCED, `_team/content-gaps.md`, WO8b). |
| `hrf` | 0.03 | m | `hrf` | REPRESENTATIVE | Front roll-centre height; race cars keep it low. Constant in the model (it moves in a real car). |
| `hrr` | 0.07 | m | `hrr` | REPRESENTATIVE | Rear roll-centre height, above the front (the usual layout). |
| `Ixx` | 400 | kg m^2 | `Ixx` | REPRESENTATIVE | Sprung roll inertia; roll radius of gyration about 0.56 m. |
| `Iyy` | 2300 | kg m^2 | `Iyy` | REPRESENTATIVE | Sprung pitch inertia, close to ms * as * bs (dynamic index about 1). |
| `Iz` | 2670 | kg m^2 | `Iz` | REPRESENTATIVE | Yaw inertia, m * a * b (dynamic index 1, the textbook approximation). |
| `antiDive` | 0.2 | - | `Ad` | REPRESENTATIVE | Share of braking load transfer carried by the links (2.5). One fraction for the whole car (simplification). |
| `antiSquat` | 0.3 | - | `As` | REPRESENTATIVE | Same, under drive. |
| `ksF` | 140000 | N/m | `ks (front)` | REPRESENTATIVE | Chosen for a spring-only body frequency near 3.0 Hz front (printed in section 9). The GT3 manuals print no spring rates. |
| `ksR` | 225000 | N/m | `ks (rear)` | REPRESENTATIVE | Chosen for about 3.2 Hz rear. |
| `mrsF` | 0.85 | - | `MRs` | REPRESENTATIVE | Spring motion ratio (constant). |
| `mrsR` | 0.8 | - | `MRs` | REPRESENTATIVE | Spring motion ratio (constant). |
| `mrdF` | 0.85 | - | `MRd` | REPRESENTATIVE | Damper motion ratio, same as the spring (coilover). |
| `mrdR` | 0.8 | - | `MRd` | REPRESENTATIVE | As front. |
| `gbsF` | 0.03 | m | `gbs` | REPRESENTATIVE | Bump-rubber gap as wheel travel. The part and its garage setting ("Bump rubber gap") are SOURCED ([Acura GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/12/Acura-GT3_Manual_V2.pdf) and four other GT3 manuals); the value is not. |
| `gbsR` | 0.035 | m | `gbs` | REPRESENTATIVE | As front. |
| `kbsF` | 400000 | N/m | `kbs` | REPRESENTATIVE | Bump-rubber rate at the wheel, linear. |
| `kbsR` | 500000 | N/m | `kbs` | REPRESENTATIVE | As front. |
| `cblF` | 8200 | N s/m | `cbl` | REPRESENTATIVE | Low-speed bump at the shaft: about 0.55 of critical at the wheel (single-mass estimate, printed). |
| `cbhF` | 2900 | N s/m | `cbh` | REPRESENTATIVE | High-speed bump slope, about 0.35 of the low-speed slope. |
| `crlF` | 12700 | N s/m | `crl` | REPRESENTATIVE | Low-speed rebound, about 0.85 of critical. |
| `crhF` | 4400 | N s/m | `crh` | REPRESENTATIVE | High-speed rebound slope, about 0.35 of low speed. |
| `vkbF` | 0.05 | m/s | `vkb` | REPRESENTATIVE | Knee (low to high speed) at the shaft, bump. |
| `vkrF` | 0.05 | m/s | `vkr` | REPRESENTATIVE | Knee, rebound. |
| `cblR` | 12300 | N s/m | `cbl` | REPRESENTATIVE | Rear, same damping ratios as the front. |
| `cbhR` | 4300 | N s/m | `cbh` | REPRESENTATIVE | Rear. |
| `crlR` | 19000 | N s/m | `crl` | REPRESENTATIVE | Rear. |
| `crhR` | 6600 | N s/m | `crh` | REPRESENTATIVE | Rear. |
| `vkbR` | 0.05 | m/s | `vkb` | REPRESENTATIVE | Rear. |
| `vkrR` | 0.05 | m/s | `vkr` | REPRESENTATIVE | Rear. |
| `karbF` | 250000 | N m/rad | `KarbF` | REPRESENTATIVE | Front bar roll stiffness: with the rear bar, gives a front roll-stiffness share near 0.55 and a roll gradient near 0.7 deg/g (printed). |
| `karbR` | 60000 | N m/rad | `KarbR` | REPRESENTATIVE | Rear bar roll stiffness. |
| `ktF` | 330000 | N/m | `kt (front)` | REPRESENTATIVE | Tyre vertical stiffness at the nominal hot pressure, about three times the wheel rate; puts wheel hop near 15 Hz. No published GT3 slick figure. |
| `ktR` | 350000 | N/m | `kt (rear)` | REPRESENTATIVE | Rear tyre, a little stiffer (larger). |
| `ct` | 500 | N s/m | `ct` | REPRESENTATIVE | Tyre vertical damping, small. |
| `ClA` | 2.6 | m^2 | `ClA` | REPRESENTATIVE | Downforce coefficient times area at the reference wing and ride heights: about 7.7 kN at 250 km/h (printed). Not published by iRacing or the makers read for WO8b. |
| `CdA` | 0.95 | m^2 | `CdA` | REPRESENTATIVE | Drag area; lift-to-drag near 2.7. |
| `aB` | 0.42 | - | `aB` | REPRESENTATIVE | Front share of downforce, a little behind the 45 % static weight split (the manuals' aero calculator shows this number per car, but the manuals print no value). |
| `hF0` | 0.037 | m | `hF0` | SOURCED range | Reference dynamic front ride height, inside iRacing's most-downforce target 35 to 40 mm (`_team/content-gaps.md`, WO8b). |
| `hR0` | 0.065 | m | `hR0` | SOURCED range | Reference dynamic rear ride height, inside the target 55 to 80 mm. |
| `sAero` | 0.003 | per mm | `s_aero` | SKETCH | Size of the balance shift per mm of front ride height (3.6). Only the ratio front : rear : wing = 1 : 1/3 : 1.5 is SOURCED ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf): +1 wing = front -1.5 mm or rear +4.5 mm). |
| `dClAw` | 0.06 | m^2 per step | `dClA_w` | SKETCH | Downforce gain per wing step; direction SOURCED (higher wing, more downforce and drag). |
| `dCdAw` | 0.012 | m^2 per step | `dCdA_w` | SKETCH | Drag gain per wing step. |
| `power` | 400000 | W | `P_max` | REPRESENTATIVE | Engine power after balance of performance; GT3 power differs by car and by BoP (UNCONFIRMED figure). |
| `FdMax` | 9000 | N | `Fd_max` | REPRESENTATIVE | Low-gear drive force cap. |
| `fr` | 0.012 | - | `fr` | REPRESENTATIVE | Rolling-resistance coefficient. |
| `brakeGain` | 1.8 | - | `brake gain` | SKETCH | Front/rear brake force per unit line pressure (bigger front discs and calipers). Turns iRacing's line-pressure bias ([Audi R8 LMS EVO II GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/Audi-R8-LMS-EVO-II-GT3_Manual.pdf)) into a force share; chosen so a 0.56 bias locks the fronts first by a small margin (printed). |
| `Fz0F` | 3500 | N | `Fz0 (front)` | REPRESENTATIVE | Magic Formula nominal load, near the static front corner load. |
| `Fz0R` | 4300 | N | `Fz0 (rear)` | REPRESENTATIVE | Rear nominal load, larger: the rear tyre is larger (31/71-18 against 30/68-18, SOURCED, `_team/content-gaps.md`, WO8b). |
| `LKYF` | 1 | - | `lambda_Ky (front)` | STANDARD | MF scaling factor, 1 = unscaled. |
| `LKYR` | 1.28 | - | `lambda_Ky (rear)` | REPRESENTATIVE | Rear cornering-stiffness scale. Stands in for the larger rear tyre, rear toe-in and roll and compliance steer, which the model lacks; chosen for a linear understeer gradient near +0.4 deg/g (printed). Without it the 45/55 car would oversteer in the linear range. |
| `LMUY` | 1 | - | `lambda_muy` | STANDARD | MF scaling factor on lateral friction, 1 = unscaled; the low-grip scenario sets 0.6 (section 6). |
| `LMUX` | 1 | - | `lambda_mux` | STANDARD | MF scaling factor on longitudinal friction; as LMUY. |
| `p0` | 200 | kPa | `p0` | SOURCED | Nominal hot pressure: Pirelli's hot target for GT3, 2.00 bar ([Pirelli GTWC Asia 2023 bulletin](https://www.gt-world-challenge-asia.com/documents/notice/133/GTWCAsia23_01+TechBulletin.pdf); `_team/content-gaps.md`, WO8b). |
| `pCy1` | 1.4 | - | `pCy1` | REPRESENTATIVE | Shape factor: force past the peak falls toward about 81 % of the peak (sin(1.4 pi/2)). |
| `pDy1` | 1.7 | - | `pDy1` | REPRESENTATIVE | Peak friction 1.70 at the nominal load (a slick on a dry track; GT3 data not public). |
| `pDy2` | -0.12 | - | `pDy2` | REPRESENTATIVE | Load sensitivity: friction falls 12 % per 100 % load rise. Every balance setting in the lab works through this number (3.4). |
| `pDy3` | 10 | - | `pDy3` | REPRESENTATIVE | Peak-friction loss with camber; with pVy3 sets the best road camber (below). |
| `pEy1` | -1 | - | `pEy1` | REPRESENTATIVE | Curvature; puts the front peak near 7 deg slip at the nominal load (printed). |
| `pEy2` | 0 | - | `pEy2` | REPRESENTATIVE | Zero (no load effect on curvature). |
| `pKy1` | 37.5 | - | `pKy1` | REPRESENTATIVE | Cornering stiffness: about 30 times the load per radian at the nominal load. Positive in this model's sign convention (3.1). |
| `pKy2` | 2 | - | `pKy2` | REPRESENTATIVE | Load (times Fz0) at which cornering stiffness peaks. |
| `pKy4` | 2 | - | `pKy4` | STANDARD | The value fixed at 2 in MF 5.2; MF 6.1 frees it. |
| `pKy6` | 1.72 | - | `pKy6` | REPRESENTATIVE | Camber stiffness; equal to pVy3 so that SHy = 0 (camber thrust is a constant offset). |
| `pVy3` | 1.72 | - | `pVy3` | REPRESENTATIVE | Camber thrust at large slip. With pDy3 gives a best road camber near 2.9 deg (top leaning into the turn) and a peak gain near 2.6 % (printed); chosen so the best static front camber in this model lands near the -3.5 deg the setup uses. It stands in for carcass deflection under side load, which the model does not have. |
| `pPy1` | 0.4 | - | `pPy1` | SKETCH | Cornering stiffness rises with pressure (+4 % per +10 %). Direction is the usual tyre behaviour; size not sourced. |
| `pPy2` | 0 | - | `pPy2` | SKETCH | Zero. |
| `pPy3` | -0.15 | - | `pPy3` | SKETCH | With pPy4, peak friction peaks at 192.5 kPa (printed) and falls faster above it; above the optimum this follows the manuals' "higher pressures ... decrease grip" (BMW M4 GT3 manual, cold air pressure). |
| `pPy4` | -2 | - | `pPy4` | SKETCH | See pPy3. |
| `pDx1` | 1.65 | - | `pDx1` | REPRESENTATIVE | Longitudinal peak friction at the nominal load. |
| `pDx2` | -0.12 | - | `pDx2` | REPRESENTATIVE | Longitudinal load sensitivity. |
| `pDx3` | 10 | - | `pDx3` | REPRESENTATIVE | Longitudinal friction loss with camber: the cost of static camber under braking and traction. |
| `pPx3` | -0.15 | - | `pPx3` | SKETCH | Longitudinal friction falls with pressure. |
| `pFz1` | 0.7 | - | `pFz1` | SKETCH | Tyre vertical stiffness rises with pressure, kt0 (1 + pFz1 dpi) (form UNCONFIRMED, 3.4). |
| `ccF` | 0.35 | - | `cc (front)` | REPRESENTATIVE | Camber compensation in roll (0 = the wheel leans with the body). |
| `ccR` | 0.3 | - | `cc (rear)` | REPRESENTATIVE | As front. |

### 4.2 Setup (`SETUP`)

| Key (JS name) | Value | Unit | Symbol | Status | How chosen, or source |
|---|---|---|---|---|---|
| `pressure` | 200 | kPa gauge (hot) | `pressure` | SOURCED | Pirelli hot target 2.00 bar ([Pirelli GTWC Asia 2023 bulletin](https://www.gt-world-challenge-asia.com/documents/notice/133/GTWCAsia23_01+TechBulletin.pdf)). |
| `camberF` | -3.5 | deg | `camber (front)` | REPRESENTATIVE | Inside Pirelli's GT3 maximum, -4.0 deg front ([Pirelli GTWC Asia 2023 bulletin](https://www.gt-world-challenge-asia.com/documents/notice/133/GTWCAsia23_01+TechBulletin.pdf)). |
| `camberR` | -2.8 | deg | `camber (rear)` | REPRESENTATIVE | Inside the maximum -3.5 deg rear. |
| `toeF` | 0 | deg per wheel | `toe (front)` | REPRESENTATIVE | Zero front toe. |
| `toeR` | 0.15 | deg per wheel | `toe (rear)` | REPRESENTATIVE | Small rear toe-in. |
| `rideFront` | 0.058 | m (static) | `rideFront` | REPRESENTATIVE | Static front height; with the springs gives 37 mm dynamic at 250 km/h (printed). The static front range is UNCONFIRMED in WO8b. |
| `rideRear` | 0.08 | m (static) | `rideRear` | SOURCED range | Inside the BMW static rear range 50 to 95 mm (`_team/content-gaps.md`, WO8b). |
| `wing` | 0 | steps | `wing` | REPRESENTATIVE | Reference wing (0 = the car's reference setting; the sim's scale differs per car, WO8b). |
| `brakeBias` | 0.56 | - | `brakeBias` | REPRESENTATIVE | Front share of brake line pressure (iRacing's definition, [Audi R8 LMS EVO II GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/Audi-R8-LMS-EVO-II-GT3_Manual.pdf)). |
| `absCap` | 0.95 | - | `absCap` | SKETCH | ABS caps braking force at this share of the tyre limit (iRacing GT3s have adjustable ABS; its behaviour is not public). |

### 4.3 What could not be sourced
No public source gives a GT3's spring rates, damper curves, anti-roll bar rates, roll-centre heights, inertias, CG height, tyre vertical stiffness or Magic Formula coefficients, downforce or drag coefficients, aero balance values, or brake hardware ratios. iRacing's GT3 manuals give weights, dimensions, setting names and directions, and dynamic ride-height targets, and those are used. Every other number above is labelled REPRESENTATIVE or SKETCH and must not be presented as a fact about a real car.

---

## 5. Setting map: iRacing controls to model parameters

Directions marked SOURCED come from iRacing's GT3 manuals (BMW M4 GT3: [manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf); bump rubber: [Acura GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/12/Acura-GT3_Manual_V2.pdf), the same text is in the Corvette, McLaren, Mercedes and Mustang GT3 manuals). "Model" says what the physics core changes; "shows" says what the lab can honestly show; "cannot" says what it must not claim. Slider ranges are physical; car3d draws angles larger than real (WO8b caption), so 12c maps each physical range onto car3d's 0 to 1 slider linearly and keeps the exaggeration visual only.

| Setting (car3d name) | iRacing control | Model parameter and formula | SOURCED direction | Lab shows | Cannot (say so or leave out) |
|---|---|---|---|---|---|
| Tyre pressure (`pressure`) | Cold air pressure, read hot after a run | `SETUP.pressure` (hot, kPa). Enters `kt = kt0 (1 + pFz1 dpi)`, `Kya` (pPy1), `mu_y` (pPy3, pPy4), `mu_x` (pPx3) (3.4). Range 170 to 230 kPa hot (SKETCH). Cold to hot by the gas law at a chosen tyre temperature (STANDARD; 140 kPa cold reaches 200 kPa hot at about 93 C, section 9) | Higher pressure: less rolling drag and heat build-up, less grip; lower: the reverse (BMW manual, "Cold air pressure") | Squash (tyre deflection) and wheel-hop frequency change with `kt`; slower or quicker steering response (`Kya`); grip peak near the hot target | Temperature build-up through a run, rolling drag, wear, the contact-patch pressure distribution. The grip optimum's position is SKETCH |
| Camber (`camber`, split front and rear here) | Camber per corner | `SETUP.camberF`, `camberR` (deg). Road inclination per wheel `gamma_y = gamma_static_y - (1 - cc) phi` into the Magic Formula (`pDy3`, `pVy3`) and `mu_x` (`pDx3`) (3.4). Range 0 to -4.0 deg front, 0 to -3.5 deg rear (Pirelli maxima, SOURCED in section 4) | More negative camber: more cornering force, less braking grip; more front camber, more front grip mid to high speed but worse braking (BMW manual, "Camber") | The loaded outside tyre leaning nearer its best angle in a corner; cornering grip up, braking grip down: the same trade the manual states | Tyre temperature spread across the tread (iRacing's own camber method), wear, carcass roll-over. The best static camber in the model follows from REPRESENTATIVE `pVy3`, `pDy3` |
| Toe (`toe`, split front and rear here) | Toe-in per end | `SETUP.toeF`, `toeR` (deg per wheel, toe-in positive) into each wheel's steer angle (3.3). Range -0.5 to +0.5 deg per wheel (SKETCH) | Front: "adding toe-out will increase slip in the inside tire while adding toe-in will reduce the slip" (BMW manual, "Toe-in"). See the flag below | Static slip angles and scrub drag in a straight line; with load transfer, toe changes how the two front tyres share the work on turn-in | Steering feel, compliance steer, tyre heat from scrub. Straight-line stability needs tyre relaxation and a driver model; claim only the slip-angle geometry |
| Ride height (`rideFront`, `rideRear`) | Ride height via spring perch offset; GT3 aero calculator reads dynamic heights | Static heights set the dynamic heights under downforce and pitch (2.5). Aero balance by the 3.6 sketch (ratio SOURCED). CG height `hs` moves by the mean height change (STANDARD geometry); roll centres move with the local height (SKETCH, one to one). Bottoming warning when a dynamic height reaches 0 (SKETCH) | More rake moves aero balance forward (more rotation) (Hyundai Elantra N TCR manual, in `_team/content-gaps.md`); keep the platform with the wing: +1 wing = front -1.5 mm or rear +4.5 mm (BMW manual) | Rake and dynamic heights at speed; balance moving with rake; nose dive under braking | Floor stall, pitch sensitivity of downforce, ground effect magnitude. Absolute downforce change with height is not modelled (only the balance sketch) |
| Springs (no car3d slider) | Spring rate per end (discrete steps per car) | `ksF`, `ksR` (wheel rate `kw = ks MRs^2`). Range 0.7 to 1.3 times the section 4 value (SKETCH). Static ride height held constant when a spring changes, as iRacing's garage does ("the spring perch is automatically adjusted to maintain the bump rubber gap and return the car to the ride height", Acura manual) | Stiffer: less ride-height change between load cases, better aero platform; more tyre-load variation, less mechanical grip, worse on rough tracks (BMW and Acura manuals, "Spring rate") | Ride frequency, aero ride-height drop at speed (section 9), tyre-load swing on the washboard, roll stiffness share | iRacing's actual spring steps per car (not published) |
| Dampers (no car3d slider) | LS and HS compression, LS and HS rebound, 0 (least) to 11 (most) | Coefficient `c = c_ref * (0.5 + click / 11)`, so click 5.5 = the section 4 value, 0 = half, 11 = 1.5 times (SKETCH mapping), applied to the matching slope of 1.4 (`cbl`, `cbh`, `crl`, `crh`) | LS: body motion from driver inputs; HS: kerb strikes and bumps; more HS compression stiffer over kerbs, less absorbs bumps but may hurt the aero platform; high rebound can unload the wheel when the suspension cannot extend (BMW manual) | Kerb strike (B2, B4): travel, damper force, airborne time; transient roll on turn-in; wheel unloading with high rebound | iRacing's click-to-force curves, gas pressure, hysteresis, damper heat |
| Anti-roll bar (no car3d slider; car3d has the bar part) | ARB blades / arms per end | `karbF`, `karbR` (bar roll stiffness, 2.3). Range 0.5 to 1.5 times (SKETCH) | More front ARB arms: more front roll stiffness, less roll, more mechanical understeer, sharper steering; fewer: the reverse (BMW manual, "ARB blades"). A stiffer bar loads the outside tyre at that end more (2010 setup guide, C41 note in `_team/content-gaps.md`) | Roll angle, front share of lateral load transfer, inside-wheel unloading, `K(ay)` and the steer needed at 12 m/s^2 (section 9) | Bar preload, link geometry, droop limits |
| Rear wing (`wing`) | Rear wing angle (steps; scale differs per car) | Wing steps `w` into `ClA`, `CdA`, `aB` (3.6). Range -4 to +8 steps from the reference (SKETCH; WO8b found about 5 to 12 steps between least drag and most downforce) | More wing: more total cornering grip in medium and high-speed corners, lower straight-line speed, aero balance rearward (BMW manual, "Wing setting") | Downforce and drag arrows growing with speed squared; understeer gradient rising with speed; top speed where drag meets power | Real per-car wing curves |
| Brake bias (no car3d slider) | Brake pressure bias (in-car dial) | Force share `bp g / (bp g + 1 - bp)` with `brakeGain` g (SKETCH), then per wheel as 3.5 | Above 50 %: more front line pressure, more tendency to lock the fronts, possibly more stability (BMW manual, "Brake pressure bias"); iRacing's number is a share of line pressure (Audi GT3 manual) | Which axle locks first and the deceleration it costs (section 9: 0.56 locks the fronts, 0.50 the rears); a locked front cannot steer | Brake heat, pad and disc friction change, ABS logic |
| Bump rubber gap (no car3d slider) | Bump rubber gap | `gbsF`, `gbsR` (1.5) | Smaller gap engages the bump rubber sooner: stiffer, better aero platform and high-speed stability, less grip in slow corners and over rough surfaces (Acura manual) | Kerb B4 hitting the bump rubber; ride height held off the floor at speed | Progressive rubber rates |
| Cross weight (optional) | Cross weight % | Diagonal static load shift `dW` on FR and RL (`+dW`) and FL and RR (`-dW`), with `cross = (Fz_FR + Fz_RL) / (m g)` (STANDARD) | 50 % is generally optimal on road courses; above 50 % more understeer in left-hand corners, more oversteer in right-hand corners (BMW manual, "Cross weight") | Different balance left and right through load sensitivity | - |
| Body roll (`roll`) | (an output, not a setting) | `phi` from section 2; car3d's `roll` slider shows it | - | The body leaning in the corner | - |

**Not offered as settings, because the model cannot represent them honestly:** differential (preload, ramps), traction control and ABS maps (only a crude ABS cap exists), caster, steering ratio and Ackermann, fuel load beyond a mass change, tyre compound and temperature, track temperature and rubber. The page should say the lab leaves these out.

**Flag for the coordinator (toe wording).** The site's car3d text says more front toe-in gives "more stability ... and a more sluggish response" and toe-out "quicker turn-in". The BMW M4 GT3 manual's front toe paragraph says the reverse of the second half: "Toe-in will decrease straight-line stability but will increase turn-in responsiveness". The common textbook statement matches the site (front toe-out quickens turn-in), so the BMW sentence may be a slip in the manual; it is UNCONFIRMED which one iRacing's GT3 physics follows. The lab should claim only the slip-angle geometry, which both agree with.

---

## 6. Scenario catalogue (exact inputs and sanity targets)

**Section 10 replaces the H1 rate, the H6 speed target and exit, and the H9 track, driver and pass criterion below.**

Common rules for every scenario:
- Car and setup: section 4 unless the row says otherwise. Start from static equilibrium (all states zero, loads static) unless the row gives another start. Integrator: RK4, fixed step 1e-4 s for ride scenarios with kerbs, 1e-3 s allowed for the rest; output sampled every 1/60 s for the animation.
- Road inputs are closed forms of distance travelled `s` (so `zr(t) = profile(s(t))` and `dzr/dt = profile'(s) * vx`); the rear wheels see the same profile `L / vx` later (wheelbase delay, 2.3). A half-sine is `HS(h, Lb, s0)`: `h sin(pi (s - s0) / Lb)` for `s0 <= s <= s0 + Lb`, else 0.
- "Section 9: X" means the target number is printed in section 9 under X; the builder takes it from there. Targets without a number are direction or invariant checks that must hold exactly.
- Invariants for every scenario (tests): total tyre load `sum Fz = m g + FL + ms d2z/dt2 + sum mu_i d2zu_i/dt2` (the 7-DOF vertical balance), so in steady phases it equals `m g + downforce` to 1e-6 relative; damper power `Fd * vd >= 0` at every step; no tyre load below 0.

| Id | Scenario | Models | Exact input | Show | Sanity targets |
|---|---|---|---|---|---|
| R1 | Single-wheel bump | 7-DOF ride, `vx` = 20 m/s constant | Left wheels only: `HS(0.025 m, 1.0 m, 5 m)`; right wheels flat | FL then RL travel, damper and spring forces, tyre squash, body roll and pitch | FL peak travel near the quarter-car value (section 9: B1 road bump, corner F) but not equal (the bar couples FR); RL event starts `L / vx` later; roll changes sign as front then rear pass |
| R2 | Two-wheel bump | 7-DOF ride, 20 m/s | Both front wheels (then rears by delay): `HS(0.025, 1.0, 5)` | Heave and pitch only | Roll and bar forces stay exactly 0 (symmetry); peak travel close to section 9: B1 |
| R3 | Kerb strike (one side) | 7-DOF ride, 30 m/s | Left wheels: `HS(0.040, 0.40, 5)` (sausage-kerb proxy) | Short spike in travel and tyre load, wheel leaving the road | Front-corner values close to section 9: B2 kerb strike (the full car adds roll coupling); airborne time > 0 |
| R4 | Tall kerb with bump rubber | 7-DOF ride, 20 m/s | Left wheels: `HS(0.070, 0.80, 5)` | Bump rubber engaging, body roll | Bump-rubber force > 0 (section 9: B4 tall kerb); a smaller `gbs` raises peak force and body acceleration |
| R5 | Washboard at resonance | quarter car or 7-DOF, all wheels | `zr = 0.003 sin(2 pi f t)` with `f` = body frequency, then wheel-hop frequency (section 9: washboard) | Tyre-load swing; mean grip loss | Load swing much larger at wheel hop than at body frequency; mean peak lateral force lower by `abs(pDy2) var(Fz) / Fz0` (section 9: washboard) |
| R6 | Crest and dip | 7-DOF ride with aero, 50 m/s | All wheels (rear delayed): `HS(+0.08, 30, 20)` (crest), then `HS(-0.08, 30, 20)` (dip) | Load falling over the crest, rising in the dip | Tyre loads fall below static over the crest and rise above it in the dip; ride heights go the other way |
| H1 | Skidpad | double track, quasi-steady and dynamic | `R` = 80 m, speed raised slowly (ay rising about 0.5 m/s^2 per second) | `delta` against `ay`, grip used per wheel, verdict | Section 9: quasi-steady skidpad (delta, K(ay), limit, verdict). The dynamic run, slow enough, matches the quasi-steady solver within 2 % of `delta` |
| H2 | Anti-roll bar comparison | as H1 | Front bar x1.5, rear bar x1.5, front bar x0.5 | Ghost car with the other setting | Directions exactly as section 9 (front bar x1.5 needs more steer at 12 m/s^2) |
| H3 | Step steer (ISO 7401 style) | linear bicycle, then double track | 100 km/h; road-wheel steer for 4 m/s^2 steady ay, ramp 0.1 s (10 to 90 % in 0.08 s, inside the standard's 0.15 s) | Yaw rate and ay against time with the 50 % and 90 % marks | Section 9: ISO 7401-style step steer (response times, overshoot). The double track at 4 m/s^2 lands within 5 % of the bicycle's steady yaw rate |
| H4 | Bump mid-corner | double track + 7-DOF | Steady state of H1 at ay 12 m/s^2; then outside front (FR) meets `HS(0.025, 1.0, s1)` | FR load spike and dip, FR grip used, yaw rate | Mean FR lateral force over 0.5 s after the bump below its steady value (load sensitivity, 3.4); yaw rate dips (front loses grip: understeer moment) |
| B1 | Straight-line braking | double track + 7-DOF, aero on | From 250 km/h, brake demand ramps from 0 to the front-lock limit in 0.15 s | Pitch (nose down), front ride height, front and rear grip used | Max deceleration and which axle locks first: section 9 (braking from 250 km/h, bias 0.56, 0.50, 0.60). Nose dives; with bias 0.50 the rears reach the limit first |
| B2 | Braking over a bump | as B1 at 150 km/h | Mid-stop, both fronts meet `HS(0.02, 0.6, s1)` | Front load dip, momentary lock (with `absCap` = 1) | Front grip used reaches 1 during the load dip even below the steady lock limit; with `absCap` 0.95 the lock is avoided at the cost of stopping distance |
| B3 | Squat | double track + 7-DOF | From 60 km/h, full throttle in a straight line | Nose-up pitch, rear load rise | Rear axle load gains `m ax h / L` (2.5); pitch opposite in sign to braking; anti-squat reduces the pitch, not the load transfer |
| H5 | Trail braking into a corner | double track | From 160 km/h on a straight, brake to the front limit; at 120 km/h start a steer ramp to the steer for `R` = 80 m while the brake demand falls linearly to 0 over 1.5 s | Friction ellipse per front tyre, yaw rate | Front grip used near 1 during the overlap (combined slip); yaw rate lags the no-brake case: understeer on entry. Moving brake bias rearward or softening the front bar reduces it (guided fix for 12d) |
| H6 | Corner entry, mid, exit | double track with the preview driver (7.4) | Path: 200 m straight, arc `R` = 80 m through 90 deg, 200 m straight; speed profile: brake 250 to 120 km/h, hold, full throttle from the apex | Phase-by-phase verdict (entry, mid, exit) | Entry: front grip used highest (understeer); mid: K(ay) as H1 at that ay; exit: rear grip used rises with throttle (combined slip, 3.5) |
| H7 | Power-on and lift-off | double track | Steady state of H1 at ay 12 m/s^2, then (a) full throttle, (b) throttle closed with engine braking `-0.15 m g` on the rear wheels | Yaw rate, rear grip used | (a) rear grip used rises toward 1, yaw rate rises (power oversteer) unless the front saturates first; (b) load moves forward, rear grip used rises, yaw rate rises within 0.5 s (lift-off tuck-in) |
| H8 | Slalom | double track or bicycle | 100 km/h, road-wheel steer `delta = A sin(2 pi f t)` with A = 1.0 deg and f = 0.5, 1.0 Hz | Yaw-rate lag behind steer | Gain and phase of the bicycle model at those frequencies: section 9 (yaw-rate frequency response) |
| H9 | Lane change (ISO 3888-2 track) | double track with the preview driver | Track of ISO 3888-2:2011 Table 1: sections 12, 13.5, 11, 12.5, 12 m (61 m); widths 1.1 W + 0.25, (section 3) W + 1, (section 5) 1.3 W + 0.25 but at least 3 m; lane offset 1 m (section 9 prints the widths for W = 2.04 m). Entry speed 80 km/h, raised in 5 km/h steps | Cones, path, grip used | The car passes at low speed; above some entry speed it hits a cone or saturates the front first (understeer) with the section 4 setup. The offset's exact reference line is drawn in the standard's Figure 1, which I could not read as text: UNCONFIRMED (draw it as the gap between the right edge of section 1 and the left edge of section 3) |
| H10 | Low grip | as H1 | `LMUY = LMUX = 0.6` | Same skidpad, lower limit | Section 9: low grip (limit ay and verdict); the limit falls roughly with the grip scale, not exactly (aero and load sensitivity) |

Scenario values not printed in section 9 (R1, R2, R6, H4 to H7, H9, and the dynamic runs of H1 to H3) have **direction targets only**: the builder may record its own numbers once the tests pass, but they are not references.

---

## 7. Control-theory tools

### 7.1 State space, poles, damping ratio, natural frequency (STANDARD)
Every linear model here is `dq/dt = A q + B u`, `y = C q + D u`: the quarter car (1.8), the 7-DOF car (2.4, first-order form `[[0, I], [-M^-1 K, -M^-1 C]]`) and the bicycle (3.2). For each complex eigenvalue pair `lambda = sigma +/- i wd`: `wn = |lambda|`, `zeta = -sigma / wn`, `f = wn / (2 pi)`. A real eigenvalue is an overdamped (non-oscillating) mode with time constant `-1 / lambda`. The lab can show the poles on a small s-plane plot that moves as settings change (pole positions in section 9).

### 7.2 Quarter-car transfer functions for Bode plots (STANDARD, derived from 1.7 with a linear damper `cw`)
Laplace variable `s`; `T(s) = kt + ct s` (tyre), `S(s) = cw s + kw` (suspension):

```
Den(s)   = (mu s^2 + (cw + ct) s + kw + kt) (ms s^2 + cw s + kw) - S(s)^2
Zs/Zr    = T(s) S(s) / Den(s)                         (body displacement transmissibility)
X/Zr     = ms s^2 T(s) / Den(s)                       (suspension travel, bump positive)
Zu/Zr    = (ms s^2 + cw s + kw) T(s) / Den(s)
Fz/Zr    = T(s) (1 - Zu/Zr)                           (dynamic tyre load per metre of road)
As/Zr    = s^2 Zs/Zr                                  (body acceleration)
```

Evaluate at `s = i 2 pi f`. Section 9 prints magnitudes at 0.5 to 30 Hz and the local maxima for the front corner with `cw` = the mean of the bump and rebound low-speed coefficients (tests: the builder's own state-space frequency response must equal these closed forms to 1e-6 relative). The teaching reading: body motion peaks near the body mode and is filtered above it; tyre-load variation (lost grip) peaks near wheel hop, so stiffer springs and dampers trade body control against tyre-load variation, which is the manuals' platform-against-grip statement (section 5). With the bilinear damper the system is not linear; the Bode plot is labelled "linearised".

### 7.3 Step-steer metrics (ISO 7401:2011, SOURCED)
Checked in the official preview of [ISO 7401:2011](https://cdn.standards.iteh.ai/samples/54144/0ac5e593024f4cfab57c2b09aa5295d1/ISO-7401-2011.pdf) (clauses 9.4, 10.1, 10.2): the reference instant is where the steering-wheel angle change is 50 % complete; **response time** is from that instant until the response first reaches 90 % of its new steady-state value; **peak response time** is from that instant to the response's peak; **overshoot** is (peak minus steady state) divided by steady state. The standard test speed is 100 km/h; the standard steady-state lateral acceleration is 4 m/s^2 (2 and 6 m/s^2 optional); the 10 % to 90 % rise of the steering input should take no more than 0.15 s. Section 9's "ISO 7401-style step steer" follows these choices on the linear bicycle model (road-wheel angle instead of steering-wheel angle: the model has no steering ratio).

### 7.4 Preview driver model (for H6 and H9)
Recommended (simple, stable, explainable): **pure pursuit plus the bicycle model's steady-state steer**.

```
l_d   = max(V * T_p, l_min)                    (look-ahead distance; T_p = 0.8 to 1.2 s, l_min = 5 m: REPRESENTATIVE tuning)
e     = lateral offset of the path point at distance l_d, in the car's frame (left positive)
kappa = 2 e / l_d^2                            (pure-pursuit curvature, small-angle form of 2 sin(eta) / l_d)
delta = (L + K V^2) * kappa                    (steer that the linear car needs for that curvature, 3.2)
```

The pure-pursuit geometry is from Coulter, "Implementation of the Pure Pursuit Path Tracking Algorithm", CMU-RI-TR-92-01, January 1992 ([CMU page](https://www.ri.cmu.edu/publications/implementation-of-the-pure-pursuit-path-tracking-algorithm/), [DTIC ADA255524](https://apps.dtic.mil/sti/tr/pdf/ADA255524.pdf)); the steer mapping is 3.2. A driver with an optimal multi-point preview is Sharp, Casanova and Symonds, "A mathematical model for driver steering control, with design, tuning and performance results", *Vehicle System Dynamics* 33(5), 2000, pp. 289 to 326 (bibliographic record found; DOI UNCONFIRMED). The optimal-preview line goes back to MacAdam, *IEEE Transactions on Systems, Man, and Cybernetics* 11(6), 1981 (section 8). The lab only needs the simple one; it should say the driver is a simple path follower, not a racing driver. Pure pursuit is enough for H1; H6 and H9 need the least-squares preview driver of section 10.1.

Speed control for H6: a speed profile `V_target(s)` and a proportional throttle and brake demand `F_x,demand = m k_v (V_target - vx)` with `k_v` about 2 1/s (REPRESENTATIVE), clipped by the brakes and engine of 3.5.

### 7.5 Optional benchmarks (not GT3 hardware; label as "what a controlled damper could do")
- **Skyhook damping**: an ideal damper force `F = -c_sky dzs/dt` on the body, referenced to the "sky"; the semi-active version sets the damper coefficient to `c_max` when `dzs/dt * v < 0` and to `c_min` otherwise (with `v` the travel rate, bump positive as 1.2, so `v = dzu/dt - dzs/dt`; the condition is the usual `dzs/dt (dzs/dt - dzu/dt) > 0`: the damper force then opposes the body's velocity). Karnopp, Crosby and Harwood, "Vibration Control Using Semi-Active Force Generators", *ASME Journal of Engineering for Industry*, 1974, pp. 619 to 626 (DOI 10.1115/1.3438373 per a Sciencegate record, UNCONFIRMED at ASME). Quarter car only.
- **LQR**: full-state feedback `u = -Kx` minimising `integral of (q1 as^2 + q2 x^2 + q3 (zu - zr)^2 + r u^2) dt` on the quarter car, solved from the Riccati equation (numpy has no Riccati solver; use the Hamiltonian-eigenvector method). Rajamani's book covers active suspension control (chapter numbers UNCONFIRMED). Skip unless time allows; it adds nothing a GT3 driver can set.

### 7.6 Road roughness (optional input for R5 and for "rough track")
ISO 8608 describes road profiles by a displacement power spectral density `Gd(n) = Gd(n0) (n / n0)^(-2)`, `n0 = 0.1` cycles/m. The class values `Gd(n0)` = 16e-6 (A), 64e-6 (B), 256e-6 m^3 (C) are the geometric means of each class range as quoted from the 1995 edition by secondary sources (found by search; the standard's own table UNCONFIRMED). A random profile is a sum of sines: `zr(s) = sum_i sqrt(2 Gd(n_i) dn) cos(2 pi n_i s + phi_i)` with random phases `phi_i` (STANDARD spectral synthesis). A race track is smoother than class A; the lab may use class A scaled down and must call it "a rough-track sketch".

### 7.7 Comfort weighting (reference only)
ISO 2631-1 (whole-body vibration) weights body acceleration by frequency for human comfort. It is irrelevant to a race car's lap time and is not used in the lab (status in section 8).

---

## 8. References, each checked

"Checked" says how I verified the reference exists and says what is claimed (13 Dec 2026). Paid standards and books were not read in full: where the text above relies on their content beyond the abstract or preview, it says UNCONFIRMED. Nothing is copied beyond short phrases.

### 8.1 Books

| Reference | Used for | Checked | Status |
|---|---|---|---|
| W. F. Milliken, D. L. Milliken, *Race Car Vehicle Dynamics*, SAE International, 1995, R-146, ISBN 978-1-56091-526-3 | Load transfer split, roll stiffness, tyre load sensitivity, the skidpad and understeer gradient language | SAE and library listings found by search (title, R-146, ISBN) | Book verified; chapter numbers quoted in sections 1 to 3 UNCONFIRMED |
| T. D. Gillespie, *Fundamentals of Vehicle Dynamics*, SAE International, 1992, R-114; revised edition 2021, R-506, DOI 10.4271/R-506 | Quarter car, ride frequencies, bicycle model, understeer gradient, braking | SAE listings found by search | Book verified; chapter numbers UNCONFIRMED |
| H. B. Pacejka (with I. Besselink), *Tire and Vehicle Dynamics*, 3rd ed., Butterworth-Heinemann, 2012, ISBN 978-0-08-097016-5 | Magic Formula form and parameter names, camber and pressure terms | Publisher listing found by search | Book verified; equations taken from the code check in 8.3, not from the book |
| R. Rajamani, *Vehicle Dynamics and Control*, 2nd ed., Springer, 2012, DOI 10.1007/978-1-4614-1433-9 | Bicycle model state space, lateral control, active suspension (7.5) | Springer DOI page found by search | Book verified; chapter numbers UNCONFIRMED |

### 8.2 Papers and reports

| Reference | Used for | Checked | Status |
|---|---|---|---|
| I. J. M. Besselink, A. J. C. Schmeitz, H. B. Pacejka, "An improved Magic Formula/Swift tyre model that can handle inflation pressure changes", *Vehicle System Dynamics* 48 (supplement), 2010, pp. 337 to 352, DOI 10.1080/00423111003748088 | The pressure terms `pPy1` to `pPy4`, `pPx3` (3.4) | [TRID record](https://trid.trb.org/view/1086180) and the TU/e repository record (DOI from TU/e) | Paper verified; DOI not opened at the publisher; the exact pressure equations come from 8.3 |
| D. Karnopp, M. J. Crosby, R. A. Harwood, "Vibration Control Using Semi-Active Force Generators", *ASME Journal of Engineering for Industry*, 1974, pp. 619 to 626 | Skyhook (7.5) | Citation in an ASME paper; DOI 10.1115/1.3438373 from a Sciencegate record | Paper verified; DOI UNCONFIRMED at ASME |
| C. C. MacAdam, "Application of an Optimal Preview Control for Simulation of Closed-Loop Automobile Driving", *IEEE Transactions on Systems, Man, and Cybernetics* 11(6), 1981, pp. 393 to 399, DOI 10.1109/TSMC.1981.4308705 | Background for the preview driver (7.4) | [University of Michigan Deep Blue record](https://deepblue.lib.umich.edu/items/4ef3b17d-eb9e-4ce2-8824-a0fc6b369d67) | Verified |
| R. S. Sharp, D. Casanova, P. Symonds, "A mathematical model for driver steering control, with design, tuning and performance results", *Vehicle System Dynamics* 33(5), 2000, pp. 289 to 326 | Multi-point preview driver, background for 7.4 | Bibliographic record found by search (journal, volume, pages) | Paper verified; DOI UNCONFIRMED |
| R. C. Coulter, "Implementation of the Pure Pursuit Path Tracking Algorithm", Carnegie Mellon University, CMU-RI-TR-92-01, January 1992 | The driver model of 7.4 | [CMU page](https://www.ri.cmu.edu/publications/implementation-of-the-pure-pursuit-path-tracking-algorithm/), [DTIC ADA255524](https://apps.dtic.mil/sti/tr/pdf/ADA255524.pdf) | Verified |
| "Extended Pacejka Tire Model for Enhanced Vehicle Stability Control", arXiv 2305.18422 | A second look at the MF pressure terms (3.4) | [arXiv PDF](https://arxiv.org/pdf/2305.18422), downloaded and read | Verified; secondary source only |

### 8.3 Code checked (form only, nothing copied)

| Reference | Used for | Checked | Status |
|---|---|---|---|
| teasit, *magic-formula-tyre-library* (MATLAB, GPL-3.0), [github.com/teasit/magic-formula-tyre-library](https://github.com/teasit/magic-formula-tyre-library) | The MF 6.1 pure lateral and longitudinal equations (`Fy0`, `Fx0`) and parameter names in 3.4 | Source files `v61/Fy0.m`, `Fx0.m`, `Fy.m`, `Parameters` and `LICENSE` read; the 3.4 equations re-derived and written in our own form | Verified. GPL code must not be pasted into the site; the builder writes its own code from 3.4 |

### 8.4 Standards

| Standard | Used for | Checked | Status |
|---|---|---|---|
| ISO 8855:2011, *Road vehicles: vehicle dynamics and road-holding ability, vocabulary* | The axis system and sign words (x forward, y left, z up) | [iso.org/standard/51180](https://www.iso.org/standard/51180.html): current edition, confirmed 2024 | Standard verified; text not read (paid). The axis directions are the usual ISO statement, UNCONFIRMED against the text. The slip-angle sign in this file deliberately differs from ISO and TYDEX (3.4 says so) |
| ISO 7401:2011, *Road vehicles: lateral transient response test methods, open-loop test methods* | Step-steer metrics (7.3, H3) | [Official preview](https://cdn.standards.iteh.ai/samples/54144/0ac5e593024f4cfab57c2b09aa5295d1/ISO-7401-2011.pdf), clauses 9.4, 10.1, 10.2 read | Verified (definitions, 100 km/h, 4 m/s^2, 0.15 s) |
| ISO 3888-2:2011, *Passenger cars: test track for a severe lane-change manoeuvre, part 2: obstacle avoidance* | The H9 track | [Official preview](https://cdn.standards.iteh.ai/samples/57253/5e8cdcc7c2fe4c0c8fe6f1de8beb5dba/ISO-3888-2-2011.pdf), clause 4.1 and Table 1 read | 2011 dimensions verified. A 2025 edition has replaced it ([iso.org/standard/86381](https://www.iso.org/standard/86381.html)); whether its dimensions changed is UNCONFIRMED. The lane-offset reference line (Figure 1) UNCONFIRMED |
| ISO 3888-1:2018, *part 1: double lane-change* | Not used (named only as the other lane-change test) | [iso.org/standard/67973](https://www.iso.org/standard/67973.html): current, confirmed 2024; a new edition is at draft stage | Verified status; dimensions not read |
| ISO 4138:2021, *Passenger cars: steady-state circular driving behaviour, open-loop test methods* | The idea behind H1 (constant radius, speed raised, steer measured) | [iteh catalogue entry](https://standards.iteh.ai/catalog/standards/iso/d98b7944-45f2-477d-80f3-cba545998a68/iso-4138-2021) and BSI abstract: constant-radius among the methods | Verified status and method name; procedure details UNCONFIRMED (H1 does not claim to follow it) |
| ISO 8608:2016, *Mechanical vibration: road surface profiles, reporting of measured data* | The rough-road option (7.6) | [iso.org/standard/71202](https://www.iso.org/standard/71202.html): current, confirmed 2021 | Standard verified; class values A to C from secondary sources UNCONFIRMED against its table |
| ISO 2631-1:1997 (with Amd 1:2010), *whole-body vibration, part 1: general requirements* | Not used (7.7) | ISO pages found by search: published, a revision is at final-draft stage | Verified status |

### 8.5 iRacing sources (official)

| Source | Used for |
|---|---|
| [BMW M4 GT3 manual V3](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf) | Setting directions (section 5): pressure, camber, toe, springs, dampers, ARB, wing and ride height, brake bias, cross weight |
| [Acura GT3 manual V2](https://s100.iracing.com/wp-content/uploads/2024/12/Acura-GT3_Manual_V2.pdf); [Mercedes-AMG GT3](https://s100.iracing.com/wp-content/uploads/2026/09/Mercedes-AMG-GT3-2020-Manual_V10.pdf), [Corvette Z06 GT3](https://s100.iracing.com/wp-content/uploads/2024/06/Chevrolet-Corvette-Z06-GT3_manual_V2.pdf), [McLaren 720S GT3](https://s100.iracing.com/wp-content/uploads/2024/09/Mclaren-720S-GT3_V2.pdf), [Mustang GT3](https://s100.iracing.com/wp-content/uploads/2024/06/Mustang-GT3_Manual_V2.pdf) | Bump rubber gap, the garage keeping ride height when springs change, springs against ARB |
| [Audi R8 LMS EVO II GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/Audi-R8-LMS-EVO-II-GT3_Manual.pdf) | Brake bias as a share of line pressure (3.5, section 5) |
| [Hyundai Elantra N TCR manual V3](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf) | Rake moves aero balance forward (section 5) |
| [Commodore's Garage #24, "Camber"](https://www.iracing.com/commodores-garage-23-camber/) (iRacing.com, 15 Apr 2017; the URL says 23, the page title says 24) | Camber thrust acts at the contact patch "in the direction of lean" (the sign of `pVy3` in 3.4) |
| GT3 numbers of WO8b and the manual ranges in `_team/content-gaps.md` | Section 4 (the links are there) |

### 8.6 What I could not verify

- Chapter numbers in the four books (marked in the text).
- The DOIs of Karnopp 1974 (not opened at ASME) and Sharp 2000 (not found).
- ISO 3888-2:2025 dimensions; which edge of section 5 lines up with section 1 (the lane offset itself is now read from Figures 1 and 3, section 10.2); ISO 8608 class table; ISO 8855 axis text; ISO 4138 procedure.
- Which way iRacing's GT3 physics treats front toe (the BMW manual against the common statement, section 5).
- Every REPRESENTATIVE and SKETCH value in section 4 is by definition not sourced; the honesty labels in the lab must say so.

---

## 10. Answers to the builder (12b)

These answer the questions under "Needs from researcher" in `_team/build-log.md` on branch `wo/12-dynamics-core` (dd28c58). Every number below is printed in section 9 under "SECTION 10". It comes from the planar model of 10.1, which is simpler than the builder's 7-DOF car. The builder's runs should therefore match directions, pass or fail, and the tolerances given here, not the digits.

### 10.1 The reference model and the driver

- **Planar double track** (STANDARD equations, parameters from section 4).
  - States X, Y, psi, vx, vy, r; tyres as in 3.3 to 3.5.
  - Quasi-static loads (2.5), computed from the previous step's accelerations; no ride DOF.
  - RK4 with dt 2e-3 s. At 70 km/h, dt 1e-3 changes the H9 margin by 2.3 mm.
- **Speed controller**: the one in 7.4, plus feedforward of the target's own rate: `F = m (kv (V_t - vx) + dV_t/dt) + drag + rolling`, kv = 2 1/s (REPRESENTATIVE, as in 7.4). Without the feedforward, the speed lags a braking curve by about `a / kv`, which is 8 m/s here, and the car reaches the corner too fast.
- **Least-squares preview driver** (replaces pure pursuit for H6 and H9; it also works for H1). At every step:
  1. Take the linear bicycle (3.2) at the current speed. Add the lateral position `y` and heading `psi` in a frame fixed at the car now: `dy/dt = vy + V psi`, `dpsi/dt = r`.
  2. Discretise with a zero-order hold over `dtp`: the matrix exponential of `[[A, B], [0, 0]] dtp`, or RK4 sub-steps of the linear model.
  3. For `k = 1 .. N`, `N = Tp / dtp`, compute two things:
     - the free response `y_free,k`: `y` at `t_k` from `[vy, r, 0, 0]` with zero steer;
     - the step response `g_k`: `y` at `t_k` per radian of steer held from now.
  4. Set the target `e_k` to the path's lateral position at the car's local `x = V t_k`: move the path ahead into the car's frame and interpolate.
  5. Steer `delta = sum_k (e_k - y_free,k) g_k / sum_k g_k^2`, clipped to +/-25 deg of road-wheel angle. The driver has no delay.
- **Driver parameters**: `Tp = 0.4 s`, `dtp = 0.02 s`.
  - Status: REPRESENTATIVE, chosen from the H9 runs in section 9, which also show Tp 0.3 and 0.5 s. With dtp 0.01, the margin at 70 km/h changes by 4 mm.
  - The method is a least-squares fit (STANDARD) on a STANDARD model.
  - Origin: holding the control constant over a preview window while minimising the previewed path error is MacAdam's idea (1981, section 8). I could not read the paper: IEEE's copy is paywalled, and the repository copy refused automated access. The form above is therefore ours, and the attribution in detail is UNCONFIRMED.
  - Not used: the multi-point preview of Sharp et al. (2000), because its gains are not available without the paper.

### 10.2 H9: the ISO 3888-2 lane change (priority 1)

**Track facts, read from Figures 1 and 3 of the [official preview](https://cdn.standards.iteh.ai/samples/57253/5e8cdcc7c2fe4c0c8fe6f1de8beb5dba/ISO-3888-2-2011.pdf), rendered as images (SOURCED):**
- The lane offset is the gap between section 1's left edge and section 3's right edge, so section 3 lies to the driver's left. The centre shift is `w1/2 + 1 + w3/2` = 3.767 m for W = 2.04 m.
- The builder's track puts section 3 on the right. Mirror it: the car is symmetric, so only the picture changes.
- Cones: five per side in each of sections 1, 3 and 5, evenly spaced (a to e, f to j, k to o). Sections 2 and 4 have none. The track limits are "tangential to the base circles of the cones" (clause 4.2).
- Section 5: both figures draw its edges on section 1's lines, although its width differs, so which edge lines up is UNCONFIRMED. Keep it on section 1's centreline (SKETCH); section 5 is never the tightest section below 80 km/h.

**Why pure pursuit failed.** It is not a speed problem; there are two causes:
- The reference path ramps between the centrelines in straight lines, so it has kinks.
- A single look-ahead point at least 5 m away cuts the corner of that path, so the car swings out of section 1 too early.

**Answer: a smooth path plus the 10.1 driver with Tp 0.4 s.** The reference path joins the centrelines with cosine transitions:
- `y = 0` for `x <= 12`
- `y3 (1 - cos(pi (x - 12) / 13.5)) / 2` for `12 < x < 25.5`
- `y3` for `25.5 <= x <= 36.5`
- `y3 (1 + cos(pi (x - 36.5) / 12.5)) / 2` for `36.5 < x < 49`
- `0` after 49 m

**Honest pass criterion.** No point of the body outline may lie outside a section's edges while that part of the body is within the section's x range (sections 1, 3 and 5 only).
- Body outline: 2.435 m ahead of the CG, 2.265 m behind it, +/-1.02 m wide. Length 4.70 m and width 2.04 m are SOURCED (WO8b); the front and rear overhangs are a design choice.
- Checking only the centre of gravity is not honest, because it ignores the body.

**Reference (section 9, Tp 0.4 s, speed held):**
- Least margin by entry speed:

  | Entry speed | Least margin (m) |
  |---|---|
  | 40 km/h | +0.119 |
  | 50 km/h | +0.089 |
  | 60 km/h | +0.054 |
  | 70 km/h | +0.022 |
  | 75 km/h | +0.003 |
  | 80 km/h | -0.015 (fails) |
  | 90 km/h | -0.628 (fails) |

- Highest passing entry speed: 75.6 to 75.8 km/h.
- Section 1 is the tightest up to 80 km/h, because the car has to start turning while its rear is still in section 1.
- Peak lateral acceleration rises from 0.78 g at 40 km/h to 1.55 g at 80 km/h.

**What the page may claim:** "this simple model driver gets the representative car through up to about 75 km/h".
- That limit belongs to the driver model as much as to the car. With Tp 0.3 s the car fails from 60 km/h (section 5); with Tp 0.5 s it also fails from 60 km/h (section 1).
- The standard is a closed-loop test "for subjectively determining" obstacle avoidance (its scope). Its result belongs to a human driver, so the page must not present the model's number as an ISO result.
- The standard's own procedure (entry speed, throttle) is not in the preview, so it is UNCONFIRMED. The runs here hold the speed (SKETCH).

**Builder tolerance** (UNCONFIRMED until run): with the same driver, the 7-DOF car should pass at 40 to 70 km/h and fail at 90 km/h, with least margins within about +/-0.03 m of the table. The exact limit speed may move by a few km/h.

### 10.3 H6: corner exit (priority 2)

**Traction control.**
- SOURCED: iRacing's GT3 cars have traction control. On the BMW M4 GT3 the ECU cuts engine torque in reaction to rear-wheel spin. It has 10 positions: 1 is the least intervention, 9 the most, 10 is off, and 6 is the baseline ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), "Traction control setting").
- iRacing does not publish the TC logic or its thresholds, and this model has no wheel-spin state (its forces come from demands, 3.5). Any TC model here would be SKETCH, so **leave TC out**.

**Answer: a throttle ramp.** It is a driver input, not car physics: throttle from 0 to 1 linearly over **2.5 s from the apex** (SKETCH catalogue input, chosen from these runs):

| Throttle after the apex | Result |
|---|---|
| Full throttle at the apex | spins (\|beta\| > 15 deg) |
| Ramp over 1.0 s | spins |
| Ramp over 1.5 s | spins |
| Ramp over 2.0 s | exits, peak rear grip use 0.98 (no margin) |
| Ramp over 2.5 s | exits, rear use 0.92, beta 2.1 deg, path error 0.38 m, 169.8 km/h 100 m after the arc |
| Ramp over 3.0 s | exits, rear use 0.87 |
| Holding 120 km/h | rear use 0.76 |

**Brake point: integrate over speed; don't use the 250 km/h deceleration.**
- Downforce falls with speed, so the lock-limited deceleration drops from 23.44 m/s^2 at 250 km/h to 17.08 m/s^2 at 120 km/h. A single 250 km/h value gives a braking distance of 79.2 m; integrating over speed gives 92.1 m.
- Speed target: a braking curve `V_t(s) = min(V0, sqrt(V1^2 + 2 a_plan (s_arc - s)))`.
  - `a_plan = 0.9 x a(120 km/h)` = 15.37 m/s^2 (the 0.9 margin is SKETCH).
  - Feedforward: `-a_plan` (10.1).
- The curve starts 120.7 m before the arc. The car reached the apex at 118.8 km/h.

### 10.4 H1: skidpad rate (priority 3)

**Confirmed: use 0.25 m/s^2 per second and keep the 2 % target.**
- The reason: the speed has to rise with ay, so there is a longitudinal acceleration `ax = rate R / (2 V)`. At ay 10 that is 0.71 m/s^2 for 0.5 per second, or 0.35 for 0.25.
- That ax moves load rearward and adds rear drive force. The quasi-steady solver has `ax = -vy r` only, so the dynamic steer drifts away from it.
- Independent check in the planar model: +2.32 % at 0.5 per second, +1.31 % at 0.25. The builder measured 2.8 % and under 2 %.
- Status: the rate is a SKETCH catalogue input. ISO 4138 may specify a rate for its slowly-increasing-speed method, but its preview could not be read: UNCONFIRMED.

### 10.5 Scenario inputs the catalogue did not give (priority 4)

All of these are catalogue choices, not physics, and none has a source. Keep the builder's values, marked SKETCH:
- **H5, steer ramp 1.5 s:** keep it; it equals the brake-release time.
- **H4, bump 0.1 s after the start:** keep it. The 3 s settle puts the car in steady state first.
- **B2, 0.9 of the front-lock demand with the bump at 0.6 s:** keep it. 0.9 is below the lock limit, so a lock can come only from the load dip over the bump, which is the point of B2.
- **H6 brake point:** see 10.3.
- **R6:** two runs, crest and dip, each starting from equilibrium.
- **Verdict band 0.02:** keep it. For scale, the base car at the skidpad limit has front 0.98 against rear 0.85, and at 12 m/s^2 it has 0.670 against 0.635 (gap 0.035, which reads as understeer) (section 9).

### 10.6 Setting ranges (priority 5)

| Setting | Range | Status and source |
|---|---|---|
| Front static ride height (`rideFront`) | 38.3 to 60.8 mm static | REPRESENTATIVE. In this model that range gives 17.5 mm (least drag) to 40.0 mm (most downforce) dynamic at 250 km/h (section 9). The dynamic targets are SOURCED: eight GT3 manuals print front 35.0 to 40.0 mm for most downforce and 17.5 mm for least drag (`_team/content-gaps.md`). The static range comes from the model's springs and aero. iRacing's garage limits for the front are UNCONFIRMED (they need the sim). |
| Rear static ride height (`rideRear`), for completeness | 50.0 to 95.0 mm | SOURCED: the BMW M4 GT3 manual gives a legal minimum of 50.0 mm and maximum of 95.0 mm (Ferrari 296: 50.0 to 92.5). |
| Brake bias (line pressure) | 0.48 to 0.62 | SKETCH. No GT3 manual prints a range. Chosen so the lab shows both locks: section 9 has the rear locking first at 0.50, the front at 0.56 and 0.60, and the ideal at 0.528 to 0.539. |
| Bump-rubber gap | leave out (replaced by 11.5: 0 to 50 mm of wheel travel, in the kerb situation) | No manual prints a number. R4 shows the bump rubber with the fixed gap from section 4. |
| Cross weight | leave out | The direction is SOURCED (section 5), but the model's static loads are symmetric. Cross weight would need per-corner spring preloads (perch offsets) in the 7-DOF statics, and no scenario compares left and right corners. |

### 10.7 Skyhook and LQR (priority 6, optional)

- **Ideal skyhook**: linear, front quarter car, added to the passive mean-LS damper.
  - `c_sky = 2 x 0.7 x sqrt(kw ms)` = 7529.98 N s/m. SKETCH: a body-only damping ratio of 0.7, a common textbook choice; its source is UNCONFIRMED.
  - Reference (section 9): the body transmissibility peak of 1.788 at 2.881 Hz (passive) disappears; the largest value left is 0.990 at the lowest frequency checked (0.2 Hz).
  - The tyre-load peak gets slightly worse: 376 345 N/m becomes 378 752 N/m.
  - The lesson for the page: skyhook calms the body but does not add grip.
- **Semi-active on/off**: `c_min` = 2095.25 and `c_max` = 9175.75 N s/m, the model damper's slopes at the wheel (SKETCH). Use the switching law of 7.5. There are no reference numbers, because they would need a time run.
- **LQR: leave it out.** The weights q1 to q3 and r have no source, and it shows nothing a GT3 driver can set.

## 11. Lab gaps (12f)

Every number here is in the SECTION 11 part of the block in section 9, printed by `section11()` in `_team/dynamics-reference.py`.

**A lab car of its own.** Section 11 uses `LAB_P` and `LAB_SETUP`, defined next to `section11()`. `GT3` and `SETUP` are unchanged, so sections 1 to 10 and the builder's tests keep their numbers. I checked this: the section 1 to 10 output is identical to the previous paste, line for line.
- `LAB_P` is `GT3` with these changes: `LMUF` 1.123 (11.1), `pPy3` 0, `pPx3` 0, `pPx4` -2 (11.3), and `pKx1` 20, `rw` 0.34, `lockPerFace` 0.07 (11.4).
- `LAB_SETUP` is `SETUP` plus `dynHeights` true, `diffPreload` 50 and `diffFaces` 4.

**Code changes the builder mirrors.** Each one changes nothing unless the new key is set:
- `loads()`: with `setup.dynHeights`, the aero acts at the steady dynamic ride heights from `dyn_heights()`. That is a fixed point: static height minus downforce over the ride rate, with springs and tyres in series, and no pitch from `ax`. The 7-DOF car already does this as it runs; the quasi-steady solver now can too.
- `roll_stiffness()` and `loads()` take the springs from `P`, so the spring settings act.
- `mf_dx` has the MF 6.1 term `PPX4 dpi^2`. `mf_lat`, `mf_dx` and `dy_peak` multiply by a grip scale per axle, `LMUF` or `LMUR` (default 1).
- `rear_split()` replaces the equal rear drive split when `setup.diffPreload` exists. It is used in `skidpad()` and `planar_run()`.
- `planar_run()` also returns each step's loads and forces (a fourth item in `info`), for the phase readings.

### 11.1 A near-neutral reference and the broken setups (priority 1)

**Why H4 read 13.7 %.** The verdict took the peak sample, which falls during the road bump on the outside front. On the steady corner (R 80 m, ay 12), the base car reads:
- +0.03476 in the solver with aero at the reference heights, as H4 does;
- +0.04497 with aero at the dynamic heights;
- +0.07294 with the lab's diff (50 Nm, 4 faces) as well.

A node run of `assets/dynamics.js` with H4's bump removed gave +0.0431, a diagnostic and not a reference value. Each in-range setting moves the steady balance by 0.0143 at most (the balance column of 11.2), so no setting can close a gap of 0.07.

**The reference: front grip x1.123 (`LMUF`, SKETCH, a calibration).** Both the lateral and the longitudinal grip of the front tyres are scaled.
- The script finds the value by bisection (1.122917). `LAB_P` rounds it to 1.123.
- Why a grip scale and not a setting: a real baseline setup is balanced by its engineer. Our gap comes from sketch tyre and load-transfer numbers, none sourced to that precision. One number named as a calibration is more honest than moving several REPRESENTATIVE ones.
- Why both directions: a tyre's grip coefficient is one property.
- Side effect: the limit on R 80 m rises to 18.2663 m/s^2 (the base car's is in section 9), and the car is near neutral at the limit too (axle use F 0.9319, R 0.9241). If the lab must keep the base car's grip level, split the scale between the axles instead, `LMUF` above 1 and `LMUR` below 1, and re-run the bisection. That is not done here.

Reference on the steady corner (section 11.1 of the output): ay 4 -0.00598, ay 8 -0.01188, ay 12 -0.00004, ay 14 +0.00160. All four are neutral (band 0.02).

**The lab corner.** A 90-degree left turn (SKETCH; a catalogue choice like H6):
- 250 m straight, entry clothoid 50 m, arc R 80 m (70.6637 m, apex at its middle), exit clothoid 60 m, then 150 m straight.
- Speed plan:
  - 200 km/h on the straight, braking at a_b = 0.9 x the reference car's lock-limited deceleration at Vmid (16.3241 m/s^2).
  - On the entry clothoid, trail braking with `ax = a_b sqrt(1 - (V^2 k / 12)^2)`, integrated back from the arc start (an ellipse).
  - 111.542 km/h (ay 12) from the arc start to the apex, then a throttle ramp of 0 to 1 over 2.5 s (10.3).
  - a_b is the reference car's for every setup, so a brake-bias change cannot move the plan.
- Driver: the preview driver of 10.1. Car: the planar model of 10.1 with the diff.
- Hairpin for the throttle-out situation: R 30 m, entry clothoid 25 m, arc 19.6239 m, exit clothoid 30 m, from 150 km/h, ay 12 on the arc. The manuals put the diff's effect in slow corners.

**Phases and the reading.**
- Entry is the whole entry clothoid (turn-in under braking). Mid runs from 10 m into the arc to the apex; the hairpin's arc is too short for a mid phase. Exit runs from the apex to the middle of the exit clothoid.
- Each phase reads the mean of front minus rear axle use. Each axle counts as one tyre: `hypot(sum Fx / sum Dx, sum Fy / sum Fy,max)`, with the forces signed.
- With no Fx it is exactly the builder's axle use. Under braking or drive, it says which axle is nearer its friction ellipse, which is the end that lets go first.
- I rejected two other readings, both run:
  - Summing magnitudes over the whole exit clothoid: past its middle only the rear drives, so every setup read strongly rear-heavy (trial runs, not in the script).
  - Lateral use against the grip left after Fx: it reads the normal trail-braking rotation as oversteer at every bias.

**The reference on the corners.**
- Lab corner: entry -0.0023, mid -0.0092, exit -0.0698.
- Hairpin: entry +0.0040, exit -0.0391.
- The reference is neutral on the steady corner, on entry and mid-corner.
- On exit it reads rear-heavy because the rear tyres carry the drive. Any rear-drive car does on a 2.5 s ramp; a 4.0 s ramp still reads -0.0445.
- So **the verdict for a broken setup is its change from the reference in the same phase**, band 0.02. Show the absolute values too.

**The broken setups.** Every value is inside its range (10.6 and `SETTINGS`), and the fix is to set the changed values back to the reference. The combinations are lab choices (SKETCH). The directions they show are SOURCED where section 5 has the manual's direction (bars, springs, ride heights, wing), and here for the diff (11.4).

| Button | Where | Changes from the reference | Steady corner | Change in entry / mid / exit | Reads |
|---|---|---|---|---|---|
| My car pushes on entry | corner | `brakeBias` 0.62 | -0.0000 | +0.0870 / +0.0043 / -0.0006 | understeer on entry only |
| My car is loose on entry | corner | `brakeBias` 0.48 | -0.0000 | -0.1222 / -0.0050 / +0.0005 | oversteer on entry only |
| My car pushes mid-corner | corner | `arbF` 1.5, `arbR` 0.5, `springF` 1.3, `springR` 0.7, `wing` 8, `rideRear` 0.050 | +0.0344 | +0.0600 / +0.0330 / +0.0455 | understeer in all three |
| My car is loose mid-corner | corner | `arbF` 0.5, `arbR` 1.5, `springF` 0.7, `springR` 1.3, `rideFront` 0.038332 | -0.0344 | -0.0407 / -0.0391 / -0.0421 | oversteer in all three |
| My car pushes on exit | hairpin | `diffPreload` 300 | +0.0109 | +0.0266 / n/a / +0.0310 | understeer on entry and exit |
| My car is loose on exit | hairpin | `diffPreload` 0, `diffFaces` 0 (open) | -0.0260 | -0.0055 / n/a / -0.0365 | oversteer on exit only |

Notes:
- Mid-corner needs five or six settings together, because each one alone moves the balance by under 0.015. A balance change from springs and bars also shows in entry and exit, as it would in a real car.
- I also tried a "loose on exit" from the rear (`arbR` 1.5, `springR` 1.3, `wing` -4, `camberR` 0). On the exit it changed only -0.0145 (neutral), so don't use it.
- The open diff reads loose on exit at a 2.5 s ramp because it loses the locked axle's yaw moment against the turn. That matches the manuals' advice to add preload for over-rotation in slow corners (11.4).
- No broken setup spins. The largest |beta| is 2.300 deg ("loose mid-corner").

### 11.2 Metres off the line per setting (priority 2)

Steady circle R 80 m at 30.9839 m/s (ay 12), steer held at the reference's 2.87590 deg and speed held.
- Each setting goes from the reference to each end of its range.
- The quasi-steady radius R2 comes from the solver, at the held steer and speed.
- The offset is the distance off the ideal circle after 90 and 180 degrees of arc, + = wide.

| Setting | Low end: balance, metres off at 90 / 180 deg | High end: balance, metres off at 90 / 180 deg |
|---|---|---|
| Pressure 170 / 230 kPa | +0.0022, +1.493 / +3.044 | -0.0014, -0.918 / -1.813 |
| Front camber 0 / -4 deg | +0.0072, +3.508 / +7.330 | +0.0014, -0.429 / -0.854 |
| Rear camber 0 / -3.5 deg | -0.0091, -1.742 / -3.400 | +0.0001, +0.328 / +0.658 |
| Front bar x0.5 / x1.5 | -0.0059, -2.556 / -4.930 | +0.0037, +1.353 / +2.754 |
| Rear bar x0.5 / x1.5 | +0.0020, +0.789 / +1.594 | -0.0018, -0.724 / -1.434 |
| Front springs x0.7 / x1.3 | -0.0027, -0.789 / -1.560 | +0.0020, +0.608 / +1.226 |
| Rear springs x0.7 / x1.3 | +0.0052, +1.844 / +3.777 | -0.0037, -1.526 / -2.988 |
| Front ride height 38.3 / 60.8 mm | -0.0143, -1.201 / -2.362 | +0.0020, +0.167 / +0.336 |
| Rear ride height 50 / 95 mm | +0.0072, +0.586 / +1.180 | -0.0037, -0.299 / -0.595 |
| Wing -4 / +8 | -0.0052, -0.234 / -0.467 | +0.0122, +0.599 / +1.208 |

- **Dynamic check.** A planar run with the steer and speed held, against a ghost that is the reference car driven the same way:
  - The gap matches the quasi-steady offset within 0.13 m at 90 deg (front bar x0.5: -2.430 against -2.556; front camber 0: +3.421 against +3.508; pressure 170: +1.477 against +1.493; wing -4: -0.188 against -0.234).
  - The ghost itself ends -0.892 m off the circle at 90 deg, because the planar model's speed hold is not exact. So draw the gap as car minus ghost, never car minus circle.
- **Visible at real size?**
  - 8 of the 20 ends are 1 m or more off after 90 deg; the largest is 3.508 m (front camber 0).
  - 12 are under 1 m; the smallest is 0.167 m (front ride height at the top of its range).
  - A balance change of 0.01 is small, but a small change in radius adds up: the front bar at x1.5 gives R2 81.378 m, 1.7 % larger, and 1.353 m off after 90 deg. Pressure barely moves the balance (+0.0022) but runs 1.493 m wide, through the lower cornering stiffness (11.3).
- **The exaggerate switch.** Scale the drawn gap between car and ghost, not the physics or the setting: a setting pushed past its range leaves the model's tested region.
  - Recommendation: x4 (2 of 20 ends stay under 1 m; the smallest drawn gap is 0.670 m and the largest 14.033 m). x3 leaves 4 under 1 m.
  - Label it "gap drawn 4x real".
  - Any ×k is a display choice (SKETCH).

### 11.3 The tyre pressure window (priority 3)

- **The target, SOURCED:** a hot pressure of 200 kPa. Pirelli's GT3 bulletin gives "Target pressure (hot tyre): Class GT3: 2.00 bar" ([Pirelli bulletin GTWCAsia23_01](https://www.gt-world-challenge-asia.com/documents/notice/133/GTWCAsia23_01+TechBulletin.pdf); see `_team/content-gaps.md`). iRacing's own in-sim target is UNCONFIRMED. No iRacing GT3 manual prints a kPa window; they say only to work upward from lower pressures.
- **The form, STANDARD (MF 6.1):** `mu_y` carries `(1 + PPY3 dpi + PPY4 dpi^2)` and `mu_x` carries `(1 + PPX3 dpi + PPX4 dpi^2)`, with `dpi = (p - p0) / p0`. The `PPX4` term was missing from `mf_dx` and is now in.
- **The lab's numbers:**
  - `pPy3` = `pPx3` = 0 puts the peak at the target. This is a design choice; the base car's peak is at 192.5 kPa.
  - `pPy4` = `pPx4` = -2 is REPRESENTATIVE: same sign and order as one measured FSAE slick, which has `PPY4` -1.7279 and `PPX4` -4.727 (the `doc/examples/ttc/obfuscated.tir` file of [teasit/magic-formula-tyre-library](https://github.com/teasit/magic-formula-tyre-library), from TTC data).
  - Cornering stiffness rises with pressure through `pPy1` 0.4 (section 4).

| Hot pressure (kPa) | 160 | 170 | 180 | 190 | 200 | 210 | 220 | 230 | 240 |
|---|---|---|---|---|---|---|---|---|---|
| Lab grip factor, lateral = longitudinal | 0.92000 | 0.95500 | 0.98000 | 0.99500 | 1.00000 | 0.99500 | 0.98000 | 0.95500 | 0.92000 |
| Base car (GT3) lateral grip factor | 0.95000 | 0.97750 | 0.99500 | 1.00250 | 1.00000 | 0.98750 | 0.96500 | 0.93250 | 0.89000 |
| Cornering stiffness factor | 0.9200 | 0.9400 | 0.9600 | 0.9800 | 1.0000 | 1.0200 | 1.0400 | 1.0600 | 1.0800 |
| Lab limit ay on R 80 m (m/s^2) | 16.7342 | 17.3746 | 17.8577 | 18.1556 | 18.2663 | 18.1884 | 17.9188 | 17.4690 | 16.8503 |
| Lab braking at 120 km/h (m/s^2) | 17.6418 | 18.0075 | 18.2615 | 18.4110 | 18.4605 | 18.4110 | 18.2615 | 18.0075 | 17.6418 |

- **Recommended range:** keep 170 to 230 kPa hot (REPRESENTATIVE), now centred on the SOURCED target. Grip falls 4.5 % at both ends. Low pressure also makes the car lazier through the cornering stiffness, and high pressure sharper. The limit is not symmetric (17.3746 against 17.4690) for that reason.
- **Cannot show:** cold-to-hot build-up, per-tyre pressures, tyre temperature.

### 11.4 Diff preload (priority 4)

**The model** (`rear_split`, quasi-static, rear axle):
- Locking torque `T_lock = preload + lambda |T_in|`, with `T_in = Fd rw` and `lambda = lockPerFace x faces`.
- **Locked axle.** It turns as one, so the slip of the left rear minus the right rear is `dk = tr r / vx`, with slip stiffness `C = pKx1 Fz` per wheel. Then `F_RR = (Fd - C_RL dk) C_RR / (C_RL + C_RR)` and `F_RL = Fd - F_RR`.
- **Clutch slipping.** If `|F_RL - F_RR| > T_lock / rw`, the clutch slips and passes `T_lock` from the faster shaft to the slower: `(Fd +/- T_lock / rw) / 2`.
- **Wheelspin.** If a wheel's demand exceeds its `Dx`, it spins up. The clutch then sends torque the other way, and the other wheel gets `min(|Fd - Dx_i|, Dx_i + T_lock / rw, Dx_j)`.
- **Open diff** (0 Nm, 0 faces): an equal split, up to twice the inside wheel's `Dx`.

**Sources and statuses:**
- **The form, SOURCED.**
  - Ramp (Salisbury) diffs lock in proportion to input torque, plus a preload, and friction faces multiply the locking (Gadola, Chindamo and Lenzo, "Revisiting the mechanical limited-slip differential for high-performance and race car applications", *Engineering Letters* 29(3), 2021, 824-839, [SHURA 30090](https://shura.shu.ac.uk/30090/), eqs. 27 to 33).
  - iRacing's GT3 manuals give the same picture: preload adds a constant locking torque that is there even at zero input torque, and friction faces dominate at high input torque. The faces act as a multiplier: 8 lock twice as hard as 4, and 4 twice as hard as 2. The text appears in the [BMW M4 GT3](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), Acura, Audi, Corvette, Ferrari 296, McLaren, Mercedes and Mustang manuals (links in 8.5).
- **`lockPerFace` 0.07, REPRESENTATIVE.** It gives a torque bias ratio `TB = (1 + lambda) / (1 - lambda)` of 1.326, 1.778, 2.448 and 3.545 at 2, 4, 6 and 8 faces. The 6-face value matches the paper's example of TB 2.45 for a 60-degree drive ramp.
- **`pKx1` 20, REPRESENTATIVE:** longitudinal slip stiffness per unit load. The measured FSAE slick above has 16.405.
- **`rw` 0.34 m, REPRESENTATIVE:** a loaded rolling radius for a GT3 rear tyre of about 0.71 m diameter. The diameter is UNCONFIRMED.
- **Preload range 0 to 300 Nm, REPRESENTATIVE:** the paper's examples use 80 and 300 Nm. No iRacing manual prints a number (UNCONFIRMED).
- **Lab reference 50 Nm with 4 faces:** SKETCH.

**What the script shows** (11.4 of the output):
- **Split.** At R 30 m and 20 m/s:
  - With no drive force, preload alone gives a small force pair: 50 Nm gives ±73.5 N, the inside wheel pushing and the outside wheel dragging. That is a yaw moment against the turn.
  - At 9000 N the open diff delivers 4149.1 N to each wheel (the inside wheel's limit). Any locking passes the rest to the outside wheel: 4850.9 N.
- **Steady corner.** More preload or faces means more understeer, from -0.0260 (open) to +0.0109 (fully locked from 150 Nm with 4 faces).
- **Hairpin exit at a 2.5 s ramp.** More locking pushes, from -0.0756 (open) to +0.0060 (300 Nm, 8 faces).
- **Aggressive throttle (0.5 s ramp).** Any locking slides further: peak |beta| 3.957 deg open, against 6.087 to 6.422 deg with locking.
- **Agreement with the manuals.** Both effects match: more preload gives more off-throttle and part-throttle understeer and less over-rotation, and more faces give more oversteer on an aggressive throttle and less inside wheelspin.

**Recommendations:**
- **Not modelled:** engine braking, so the coast ramp and lift-off at high input torque are not shown. Preload still acts in trail braking: hairpin entry +0.0306 at 300 Nm against +0.0040 at 50 Nm.
- **For the lab:**
  - A preload slider, 0 to 300 Nm, reference 50.
  - Faces fixed at 4, or a 2/4/6/8 selector if the throttle-out situation gets its own aggressive-throttle replay.
  - Show it in the hairpin, not in the R 80 corner. There the diff barely moves the exit: -0.0650 open, -0.0739 at 0 Nm with 2 faces, -0.0632 at 300 Nm with 8 faces, against -0.0698 for the reference.

### 11.5 Bump rubbers (priority 5)

**The part and its values:**
- **The setting is SOURCED.** The Acura, Corvette, McLaren, Mercedes and Mustang manuals list a bump rubber gap. A smaller gap engages the rubber sooner, which stiffens the suspension and costs grip in slow corners and over bumps (section 5).
- **The numbers are not.** No manual prints a gap or a rate.
- **Recommended gap range:** 0 to 50 mm of wheel travel from static, which is 0 to 42.5 mm at the damper (x MRd 0.85). REPRESENTATIVE. Reference 30 mm, as in section 4.
- **Rate:** the linear 400 kN/m at the wheel of 1.5 (REPRESENTATIVE). Real rubbers are progressive; the model cannot show that.

Front quarter car, dt 1e-5 (11.5 of the output):

| Gap (wheel, mm) | 0 | 10 | 20 | 30 | 40 | 50 | none |
|---|---|---|---|---|---|---|---|
| B4 tall kerb (70 mm, 0.8 m, 20 m/s): max bump-rubber force (N) | 12922.4 | 11869.0 | 10200.6 | 8023.5 | 5424.9 | 2394.0 | 0.0 |
| B4: max body acceleration (m/s^2) | 61.566 | 61.348 | 58.225 | 52.550 | 44.409 | 34.696 | 34.696 |
| B4: airborne (ms) | 173.98 | 153.25 | 143.06 | 139.02 | 137.98 | 138.05 | 138.14 |
| B4: max body rise (mm) | 68.312 | 58.975 | 54.356 | 52.232 | 51.424 | 51.178 | 51.113 |
| B2 kerb strike (40 mm, 0.4 m, 30 m/s): max bump-rubber force (N) | 4665.2 | 2118.4 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

What the table shows:
- On the tall kerb every gap engages the rubber (travel without it reaches 56.649 mm). A smaller gap gives more force, more body acceleration, more body rise and a longer airborne time.
- The short kerb strike reaches the rubber only with a gap of 10 mm or less.
- The peak tyre load hardly moves (19277.6 N at 0 mm, 18829.3 N at 10 mm, 18826.4 N from 20 mm up). It is set by the kerb's leading edge.
- Mid-corner, the roll at ay 12 (0.8408 deg) closes the outside front gap by 12.620 mm. A kerb taken mid-corner meets the rubber sooner, so say so on the page.

**Recommendation:** show the gap slider in the kerb situation (R4 tall kerb) only. Read out the bump-rubber force, the body acceleration and the airborne time. This replaces 10.6's "leave out".

### 11.6 TC and ABS (priority 6)

- **iRacing has both and publishes the positions, not the logic.**
  - BMW M4 GT3: traction control has 10 positions, 1 to 9 from least to most intervention. It cuts engine torque when the rear wheels spin.
  - ABS has 12 positions: 1 to 6 for dry slicks, 7 to 11 for the wet, and 12 turns it off ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), SOURCED).
  - How either works (slip targets, cut rates) is UNCONFIRMED.
- **Recommendation: no setting chips for TC or ABS.**
  - **ABS:** keep the fixed `absCap` 0.95 (SKETCH) and label it as our simple model: braking capped at 95 % of the tyre's limit, not iRacing's ABS.
  - **TC:** leave it out. The lab's throttle ramp (2.5 s, 10.3; 0.5 s for the aggressive replay of 11.4) plays the driver's part. A TC model would need a slip target and a cut rate that nobody publishes. If the page mentions TC, say it is not modelled.

### 11.7 Yunus's H1 question and the H6 1.5 s ramp (priority 7)

- **H1: measure the 2 % from the car's own steady steer.** H1 asks whether a slow ramp gives the steady-state steer. The 7-DOF car's own steady offset from the quasi-steady solver (0.86 %) is a model difference (ride, roll and dynamic-height aero), and no slower rate can remove it. So test two things:
  - The rate effect: the ramp's steer at ay 10 against the 7-DOF car's own steady steer at constant speed and steer, within 2 %. The builder measures 1.49 % at 0.25 m/s^2 per s; my planar model's comparable figure is +1.313 % (section 9).
  - The model offset: the 7-DOF car's own steady steer against the solver, within 1 %. The builder has 0.86 %. The 1 % is SKETCH.

  No slower rate is needed.
- **H6 at 1.5 s: don't test spin or no spin there.**
  - 1.5 s is not a catalogue value. It sits at the edge: in the planar reference, 1.5 s spins (|beta| 15.036 deg) and 2.0 s does not (2.867 deg).
  - Near that edge, small model differences (ride and roll motion, dynamic heights) decide whether the car spins. That is why the 7-DOF car slides to 7.2 deg and recovers.
  - Test at 1.5 s only that the rear saturates: peak rear wheel use 1.0000 in the planar reference.
  - Keep spin and no-spin for the step (spins) and the catalogue's 2.5 s (no spin, |beta| 2.075 deg).
