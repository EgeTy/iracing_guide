#!/usr/bin/env python3
"""
Reference values for the WO12 dynamics lab (sections 1 to 3 of _team/dynamics-research.md).

Run:  python _team/dynamics-reference.py          (Python 3.9+, numpy only; about a minute)
The builder copies every reference number from this script's printed output (pasted in
section 9 of the research file), never from the text and never from the JavaScript.

A textbook teaching model with REPRESENTATIVE GT3-class parameters, not iRacing's physics.
Each parameter's status (STANDARD, SOURCED, REPRESENTATIVE, SKETCH) is in section 4.
"""
import json
import math

import numpy as np

G = 9.80665          # STANDARD gravity, m/s^2
RHO = 1.225          # STANDARD ISA sea-level air density, kg/m^3
DEG = math.pi / 180

# ---------------------------------------------------------------- parameter set (section 4)
GT3 = {
    # mass and geometry
    'mass': 1480.0, 'frontWeight': 0.45, 'L': 2.70, 'tf': 1.72, 'tr': 1.74,
    'muF': 47.0, 'muR': 50.0, 'hs': 0.43, 'hu': 0.345, 'hrf': 0.030, 'hrr': 0.070,
    'Ixx': 400.0, 'Iyy': 2300.0, 'Iz': 2670.0, 'antiDive': 0.20, 'antiSquat': 0.30,
    # springs (at the spring), motion ratios, bump stops (gap = wheel travel from static, rate at the wheel)
    'ksF': 140e3, 'ksR': 225e3, 'mrsF': 0.85, 'mrsR': 0.80, 'mrdF': 0.85, 'mrdR': 0.80,
    'gbsF': 0.030, 'gbsR': 0.035, 'kbsF': 400e3, 'kbsR': 500e3,
    # dampers at the shaft: bump low/high, rebound low/high (N s/m), knee speeds (m/s)
    'cblF': 8200.0, 'cbhF': 2900.0, 'crlF': 12700.0, 'crhF': 4400.0, 'vkbF': 0.05, 'vkrF': 0.05,
    'cblR': 12300.0, 'cbhR': 4300.0, 'crlR': 19000.0, 'crhR': 6600.0, 'vkbR': 0.05, 'vkrR': 0.05,
    # anti-roll bars: roll stiffness of each bar, N m/rad
    'karbF': 250e3, 'karbR': 60e3,
    # tyre vertical stiffness at the nominal pressure, tyre damping
    'ktF': 330e3, 'ktR': 350e3, 'ct': 500.0,
    # aero at the reference wing and dynamic ride heights; SKETCH sensitivities
    'ClA': 2.6, 'CdA': 0.95, 'aB': 0.42, 'hF0': 0.037, 'hR0': 0.065,
    'sAero': 0.003, 'dClAw': 0.06, 'dCdAw': 0.012,
    # drive and rolling resistance
    'power': 400e3, 'FdMax': 9000.0, 'fr': 0.012,
    # brakes: front/rear brake force per unit line pressure (SKETCH), turns iRacing-style line-pressure bias into force share
    'brakeGain': 1.8,
    # Magic Formula (MF 6.1 names, reduced; section 3.4). Fz0 and the cornering-stiffness scale LKY are per axle.
    'Fz0F': 3500.0, 'Fz0R': 4300.0, 'LKYF': 1.0, 'LKYR': 1.28, 'LMUY': 1.0, 'LMUX': 1.0, 'p0': 200.0,
    'pCy1': 1.40, 'pDy1': 1.70, 'pDy2': -0.12, 'pDy3': 10.0, 'pEy1': -1.0, 'pEy2': 0.0,
    'pKy1': 37.5, 'pKy2': 2.0, 'pKy4': 2.0, 'pKy6': 1.72, 'pVy3': 1.72,
    'pPy1': 0.40, 'pPy2': 0.0, 'pPy3': -0.15, 'pPy4': -2.0,
    'pDx1': 1.65, 'pDx2': -0.12, 'pDx3': 10.0, 'pPx3': -0.15, 'pFz1': 0.7,
    # camber compensation (0 = wheel leans with the body, 1 = stays upright)
    'ccF': 0.35, 'ccR': 0.30,
}
# Setup, with car3d's parameter names where one exists (pressure, camber, toe, rideFront, rideRear, wing)
SETUP = {
    'pressure': 200.0,              # kPa gauge, hot (all four tyres)
    'camberF': -3.5, 'camberR': -2.8,   # deg, negative = top toward the car's centre
    'toeF': 0.0, 'toeR': 0.15,      # deg per wheel, positive = toe-in
    'rideFront': 0.058, 'rideRear': 0.080,  # static ride height, m
    'wing': 0.0,                    # wing steps from the reference
    'brakeBias': 0.56,              # front share of brake LINE PRESSURE (iRacing's definition); force share via brakeGain
    'absCap': 0.95,                 # ABS caps braking force at this share of the limit (1 = no ABS)
}


def derived(P):
    """Masses and geometry derived from the parameter set (section 2.2)."""
    m, L = P['mass'], P['L']
    cornerF = m * P['frontWeight'] / 2          # total static mass on one front corner, kg
    cornerR = m * (1 - P['frontWeight']) / 2
    msF, msR = cornerF - P['muF'], cornerR - P['muR']
    ms = 2 * (msF + msR)
    a = L * (1 - P['frontWeight'])              # whole-car CG to front axle
    b = L - a
    as_ = L * 2 * msR / ms                      # sprung CG to front axle
    bs = L - as_
    h = (ms * P['hs'] + 2 * (P['muF'] + P['muR']) * P['hu']) / m
    h1 = P['hs'] - (P['hrf'] + (P['hrr'] - P['hrf']) * as_ / L)
    kwF, kwR = P['ksF'] * P['mrsF'] ** 2, P['ksR'] * P['mrsR'] ** 2
    return dict(cornerF=cornerF, cornerR=cornerR, msF=msF, msR=msR, ms=ms, a=a, b=b,
                as_=as_, bs=bs, h=h, h1=h1, kwF=kwF, kwR=kwR)


D = derived(GT3)


def corner(P, end):
    """Quarter-car parameter bundle for end 'F' or 'R'."""
    return dict(ms=D['ms' + end], mu=P['mu' + end], kw=D['kw' + end], mrd=P['mrd' + end],
                cbl=P['cbl' + end], cbh=P['cbh' + end], crl=P['crl' + end], crh=P['crh' + end],
                vkb=P['vkb' + end], vkr=P['vkr' + end], kt=P['kt' + end], ct=P['ct'],
                gbs=P['gbs' + end], kbs=P['kbs' + end])


# ---------------------------------------------------------------- section 1: quarter car
def damper(vd, c):
    """Bilinear damper force at the shaft (1.4). vd > 0 is bump."""
    if vd >= 0:
        return c['cbl'] * vd if vd <= c['vkb'] else c['cbl'] * c['vkb'] + c['cbh'] * (vd - c['vkb'])
    s = -vd
    return -(c['crl'] * s if s <= c['vkr'] else c['crl'] * c['vkr'] + c['crh'] * (s - c['vkr']))


def qc_deriv(s, t, c, road, linear_cw=None, bumpstop=True):
    zs, zu, vs, vu = s
    zr, dzr = road(t)
    x, v = zu - zs, vu - vs
    if linear_cw is None:
        fd = c['mrd'] * damper(c['mrd'] * v, c)
    else:
        fd = linear_cw * v
    fb = c['kbs'] * (x - c['gbs']) if (bumpstop and x > c['gbs']) else 0.0
    fsus = c['kw'] * x + fd + fb                 # dynamic part; the static ms*g cancels gravity
    fz = max(0.0, (c['ms'] + c['mu']) * G + c['kt'] * (zr - zu) + c['ct'] * (dzr - vu))
    a_s = fsus / c['ms']
    a_u = (-(c['ms'] * G + fsus) + fz - c['mu'] * G) / c['mu']
    return (vs, vu, a_s, a_u), (x, v, fd, fb, fz, a_s)


def rk4(f, s, t, dt):
    k1, _ = f(s, t)
    k2, _ = f(tuple(s[i] + dt / 2 * k1[i] for i in range(4)), t + dt / 2)
    k3, _ = f(tuple(s[i] + dt / 2 * k2[i] for i in range(4)), t + dt / 2)
    k4, _ = f(tuple(s[i] + dt * k3[i] for i in range(4)), t + dt)
    return tuple(s[i] + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) for i in range(4))


def half_sine(h, Lb, V, t0):
    T = Lb / V

    def road(t):
        if t0 <= t <= t0 + T:
            return h * math.sin(math.pi * (t - t0) / T), h * math.pi / T * math.cos(math.pi * (t - t0) / T)
        return 0.0, 0.0
    return road


def sine_road(A, f):
    w = 2 * math.pi * f
    return lambda t: (A * math.sin(w * t), A * w * math.cos(w * t))


def flat(t):
    return 0.0, 0.0


def qc_run(c, road, T, dt, s0=(0.0, 0.0, 0.0, 0.0), every=1, **kw):
    f = lambda s, t: qc_deriv(s, t, c, road, **kw)
    n = int(round(T / dt))
    s, t = s0, 0.0
    rows = []
    for i in range(n + 1):
        if i % every == 0:
            _, out = f(s, t)
            rows.append((t,) + tuple(s) + out)
        s = rk4(f, s, t, dt)
        t = (i + 1) * dt
    return np.array(rows)   # t, zs, zu, vs, vu, x, v, fd, fb, fz, as


def qc_linear_A(c, cw):
    ms, mu, kw, kt, ct = c['ms'], c['mu'], c['kw'], c['kt'], c['ct']
    return np.array([[0, 0, 1, 0], [0, 0, 0, 1],
                     [-kw / ms, kw / ms, -cw / ms, cw / ms],
                     [kw / mu, -(kw + kt) / mu, cw / mu, -(cw + ct) / mu]])


def modes_from_eig(lam):
    out = []
    for l in lam:
        if l.imag > 1e-9:
            wn = abs(l)
            out.append((wn / (2 * math.pi), -l.real / wn, l.imag / (2 * math.pi)))
    return sorted(out)


def section1():
    print('=' * 78)
    print('SECTION 1: QUARTER CAR (front and rear corners, parameters of section 4)')
    for end in 'FR':
        c = corner(GT3, end)
        ms, mu, kw, kt = c['ms'], c['mu'], c['kw'], c['kt']
        print('-' * 78)
        print(f'corner {end}: ms = {ms:.3f} kg, mu = {mu:.3f} kg, kw = {kw:.1f} N/m (= ks {GT3["ks" + end]:.0f} * MRs^2), kt = {kt:.0f} N/m')
        ds = ms * G / kw
        dt0 = (ms + mu) * G / kt
        print(f'  static spring deflection at the wheel ms*g/kw     = {ds * 1000:.4f} mm  (at the spring: {ds * GT3["mrs" + end] * 1000:.4f} mm, spring force {ms * G / GT3["mrs" + end]:.2f} N)')
        print(f'  static tyre deflection (ms+mu)*g/kt               = {dt0 * 1000:.4f} mm')
        P_ = kw / ms + (kw + kt) / mu
        disc = math.sqrt(P_ ** 2 - 4 * kw * kt / (ms * mu))
        f1, f2 = math.sqrt((P_ - disc) / 2) / (2 * math.pi), math.sqrt((P_ + disc) / 2) / (2 * math.pi)
        kr = kw * kt / (kw + kt)
        print(f'  undamped body mode (exact)                        = {f1:.6f} Hz')
        print(f'  undamped wheel-hop mode (exact)                   = {f2:.6f} Hz')
        print(f'  approx body  sqrt(kr/ms)/2pi, kr = kw*kt/(kw+kt)   = {math.sqrt(kr / ms) / (2 * math.pi):.6f} Hz  (kr = {kr:.1f} N/m)')
        print(f'  approx wheel sqrt((kw+kt)/mu)/2pi                 = {math.sqrt((kw + kt) / mu) / (2 * math.pi):.6f} Hz')
        print(f'  spring-only body frequency sqrt(kw/ms)/2pi         = {math.sqrt(kw / ms) / (2 * math.pi):.6f} Hz')
        for name, cd in (('bump LS', c['cbl']), ('rebound LS', c['crl']), ('bump HS', c['cbh']), ('rebound HS', c['crh'])):
            cw = c['mrd'] ** 2 * cd
            zs_est = cw / (2 * math.sqrt(kw * ms))
            lam = np.linalg.eigvals(qc_linear_A(c, cw))
            md = modes_from_eig(lam)
            txt = '; '.join(f'f_n {m[0]:.4f} Hz zeta {m[1]:.4f} f_d {m[2]:.4f} Hz' for m in md)
            real = sorted(l.real for l in lam if abs(l.imag) <= 1e-9)
            if real:
                txt += '; real (overdamped) eigenvalues ' + ', '.join(f'{v:.4f} 1/s' for v in real)
            print(f'  {name:10s}: cw = MRd^2*cd = {cw:.2f} N s/m, zeta estimate cw/(2 sqrt(kw ms)) = {zs_est:.5f}; eigen: {txt}')
    c = corner(GT3, 'F')
    print('-' * 78)
    print('bilinear damper force at the SHAFT, front (N), shaft velocity in m/s (positive = bump):')
    for vd in (-0.30, -0.10, -0.05, -0.02, 0.0, 0.02, 0.05, 0.10, 0.30):
        print(f'  vd = {vd:+.2f}: Fd = {damper(vd, c):+10.3f}')

    # energy conservation (no damping, flat road, linear region)
    print('-' * 78)
    print('energy check, front corner, flat road, start zs = +10 mm (body raised), zu = 0, all at rest:')
    c0 = dict(c, ct=0.0)
    for dt in (1e-3, 5e-4):
        r = qc_run(c0, flat, 2.0, dt, s0=(0.01, 0.0, 0.0, 0.0), linear_cw=0.0)
        E = 0.5 * c0['ms'] * r[:, 3] ** 2 + 0.5 * c0['mu'] * r[:, 4] ** 2 + 0.5 * c0['kw'] * r[:, 5] ** 2 + 0.5 * c0['kt'] * r[:, 2] ** 2
        print(f'  c = ct = 0, dt = {dt:g} s: E(0) = {E[0]:.9f} J, max |E - E0| / E0 over 2 s = {np.max(np.abs(E - E[0])) / E[0]:.3e}')
    dt = 1e-4
    r = qc_run(c, flat, 2.0, dt, s0=(0.01, 0.0, 0.0, 0.0), bumpstop=False)
    E = 0.5 * c['ms'] * r[:, 3] ** 2 + 0.5 * c['mu'] * r[:, 4] ** 2 + 0.5 * c['kw'] * r[:, 5] ** 2 + 0.5 * c['kt'] * r[:, 2] ** 2
    pdiss = r[:, 7] * r[:, 6] + c['ct'] * r[:, 4] ** 2
    diss = float(np.sum(0.5 * (pdiss[1:] + pdiss[:-1]) * np.diff(r[:, 0])))
    print(f'  bilinear damper + ct, dt = {dt:g} s: E(0) - E(2 s) = {E[0] - E[-1]:.6f} J, integral of (Fdw*v + ct*dzu^2) dt = {diss:.6f} J, relative mismatch {abs(E[0] - E[-1] - diss) / diss:.2e}')
    print(f'  (all damper power samples >= 0: {bool(np.all(r[:, 7] * r[:, 6] >= -1e-12))})')

    # RK4 order check against the exact linear solution
    print('-' * 78)
    cw = c['mrd'] ** 2 * c['cbl']
    A = qc_linear_A(c, cw)
    lam, V = np.linalg.eig(A)
    x0 = np.array([0.01, 0.0, 0.0, 0.0])
    t_end = 0.5
    exact = (V @ np.diag(np.exp(lam * t_end)) @ np.linalg.solve(V, x0)).real
    print(f'RK4 order check, front corner, LINEAR damper cw = {cw:.2f} N s/m (bump LS), ct = {c["ct"]}, no bump stop, zs0 = 10 mm, t = {t_end} s:')
    print(f'  exact zs(t) = {exact[0]:.12e} m, zu(t) = {exact[1]:.12e} m')
    errs = []
    for dt in (2e-3, 1e-3, 5e-4):
        r = qc_run(c, flat, t_end, dt, s0=tuple(x0), linear_cw=cw, bumpstop=False)
        e = abs(r[-1, 1] - exact[0])
        errs.append(e)
        print(f'  dt = {dt:g}: |zs error| = {e:.4e} m')
    print(f'  error ratios (halving dt): {errs[0] / errs[1]:.3f}, {errs[1] / errs[2]:.3f}   (fourth order: about 16)')

    # half-sine bumps
    print('-' * 78)
    print('half-sine bumps, bilinear damper, bump stop on, contact loss allowed; start 0.05 s after t = 0 from static.')
    print('columns: max bump travel, max rebound travel (mm), max |travel rate| (m/s), max and min tyre load (N), airborne time (ms),')
    print('         max |body accel| (m/s^2), max |damper force at wheel| (N), max bump-stop force (N), max body rise (mm)')
    cases = [('B1 road bump', 'F', 0.025, 1.0, 20.0), ('B1 road bump', 'R', 0.025, 1.0, 20.0),
             ('B2 kerb strike', 'F', 0.040, 0.40, 30.0), ('B3 small bump', 'F', 0.010, 0.50, 25.0),
             ('B4 tall kerb', 'F', 0.070, 0.80, 20.0)]
    for name, end, h, Lb, Vv in cases:
        cc = corner(GT3, end)
        res = {}
        for dt in (1e-5, 1e-4, 5e-4):
            r = qc_run(cc, half_sine(h, Lb, Vv, 0.05), 1.2, dt)
            air = float(np.sum(r[:, 9] <= 0.0) * dt * 1000)
            res[dt] = (r[:, 5].max() * 1000, r[:, 5].min() * 1000, np.abs(r[:, 6]).max(), r[:, 9].max(), r[:, 9].min(),
                       air, np.abs(r[:, 10]).max(), np.abs(r[:, 7]).max(), r[:, 8].max(), r[:, 1].max() * 1000)
        print(f'  {name}, corner {end}: h = {h * 1000:.0f} mm, length {Lb} m, V = {Vv} m/s (duration {Lb / Vv * 1000:.2f} ms)')
        for dt, v in res.items():
            print(f'    dt = {dt:7g}: ' + ' '.join(f'{x:10.3f}' for x in v))

    # washboard: sine road at the body and wheel-hop frequencies, mean peak lateral force drop (Jensen)
    print('-' * 78)
    P_ = c['kw'] / c['ms'] + (c['kw'] + c['kt']) / c['mu']
    disc = math.sqrt(P_ ** 2 - 4 * c['kw'] * c['kt'] / (c['ms'] * c['mu']))
    f_body, f_hop = math.sqrt((P_ - disc) / 2) / (2 * math.pi), math.sqrt((P_ + disc) / 2) / (2 * math.pi)
    print('washboard (sine road), front corner, amplitude 3 mm, 5 s run, statistics over the last whole periods filling 1 s, dt = 1e-4:')
    Fs = (c['ms'] + c['mu']) * G
    for name, f in (('at body frequency', f_body), ('at wheel-hop frequency', f_hop)):
        r = qc_run(c, sine_road(0.003, f), 5.0, 1e-4)
        nper = max(1, int(1.0 * f))
        tail = r[r[:, 0] >= 5.0 - nper / f][:-1]
        fz = tail[:, 9]
        Dy = np.array([dy_peak(GT3, v, 'F') for v in fz])
        print(f'  {name} {f:.4f} Hz ({nper} periods): tyre load min {fz.min():.2f} N, max {fz.max():.2f} N, mean {fz.mean():.2f} N (static {Fs:.2f}), std {fz.std():.2f} N,'
              f' travel amplitude {(tail[:, 5].max() - tail[:, 5].min()) / 2 * 1000:.3f} mm, airborne share {100 * np.mean(fz <= 0):.2f} %')
        print(f'     mean peak force Dy {Dy.mean():.3f} N vs Dy(mean load) {dy_peak(GT3, fz.mean(), "F"):.3f} N: drop {dy_peak(GT3, fz.mean(), "F") - Dy.mean():.3f} N'
              f' = closed form |pDy2|*var(Fz)/Fz0 {abs(GT3["pDy2"]) * fz.var() / GT3["Fz0F"]:.3f} N (exact while the wheel stays on the road);'
              f' vs Dy(static load) {dy_peak(GT3, Fs, "F"):.3f} N')


# ---------------------------------------------------------------- section 2: full car
CORNERS = ('FL', 'FR', 'RL', 'RR')


def fullcar_matrices(P, karb_scale=(1.0, 1.0), damping='mean'):
    d = D
    ms, as_, bs = d['ms'], d['as_'], d['bs']
    xs = [as_, as_, -bs, -bs]
    ys = [P['tf'] / 2, -P['tf'] / 2, P['tr'] / 2, -P['tr'] / 2]
    kw = [d['kwF'], d['kwF'], d['kwR'], d['kwR']]
    if damping == 'mean':
        cwF = P['mrdF'] ** 2 * (P['cblF'] + P['crlF']) / 2
        cwR = P['mrdR'] ** 2 * (P['cblR'] + P['crlR']) / 2
    else:
        cwF = cwR = 0.0
    cw = [cwF, cwF, cwR, cwR]
    kt = [P['ktF'], P['ktF'], P['ktR'], P['ktR']]
    mu = [P['muF'], P['muF'], P['muR'], P['muR']]
    T = np.zeros((4, 7))
    for i in range(4):
        T[i, 0], T[i, 1], T[i, 2], T[i, 3 + i] = -1.0, xs[i], -ys[i], 1.0
    kaf = P['karbF'] * karb_scale[0] / P['tf'] ** 2
    kar = P['karbR'] * karb_scale[1] / P['tr'] ** 2
    Karb = np.array([[kaf, -kaf, 0, 0], [-kaf, kaf, 0, 0], [0, 0, kar, -kar], [0, 0, -kar, kar]])
    K = T.T @ np.diag(kw) @ T + T.T @ Karb @ T + np.diag([0, 0, -ms * G * d['h1']] + kt)
    C = T.T @ np.diag(cw) @ T + np.diag([0, 0, 0] + [P['ct']] * 4)
    M = np.diag([ms, P['Iyy'], P['Ixx']] + mu)
    return M, K, C


def roll_stiffness(P, karbF=None, karbR=None):
    karbF = P['karbF'] if karbF is None else karbF
    karbR = P['karbR'] if karbR is None else karbR
    ksf = D['kwF'] * P['tf'] ** 2 / 2 + karbF
    ksr = D['kwR'] * P['tr'] ** 2 / 2 + karbR
    ktf = P['ktF'] * P['tf'] ** 2 / 2
    ktr = P['ktR'] * P['tr'] ** 2 / 2
    kf = ksf * ktf / (ksf + ktf)
    kr = ksr * ktr / (ksr + ktr)
    return kf, kr, ksf, ksr, ktf, ktr


def aero(P, setup, V, hF=None, hR=None):
    """Downforce front/rear and drag (3.6). hF, hR dynamic ride heights in m (None = reference)."""
    hF = P['hF0'] if hF is None else hF
    hR = P['hR0'] if hR is None else hR
    w = setup['wing']
    aB = P['aB'] + P['sAero'] * (-(hF - P['hF0']) * 1000 + (hR - P['hR0']) * 1000 / 3 - 1.5 * w)
    q = 0.5 * RHO * V ** 2
    FL = q * (P['ClA'] + P['dClAw'] * w)
    FD = q * (P['CdA'] + P['dCdAw'] * w)
    return aB * FL, (1 - aB) * FL, FD, aB


def loads(P, ax, ay, V, setup, karbF=None, karbR=None):
    """Quasi-static wheel loads [FL, FR, RL, RR] (2.5), plus the parts. ay > 0 = left turn."""
    d = D
    m, L, ms = P['mass'], P['L'], d['ms']
    FLf, FLr, FD, aB = aero(P, setup, V)
    kf, kr, *_ = roll_stiffness(P, karbF, karbR)
    Kphi = kf + kr
    rsd = kf / Kphi
    h1 = d['h1']
    Mroll = ms * ay * h1 * Kphi / (Kphi - ms * G * h1)
    dF = (rsd * Mroll + ay * ms * d['bs'] / L * P['hrf'] + ay * 2 * P['muF'] * P['hu']) / P['tf']
    dR = ((1 - rsd) * Mroll + ay * ms * d['as_'] / L * P['hrr'] + ay * 2 * P['muR'] * P['hu']) / P['tr']
    dLong = m * ax * d['h'] / L / 2          # per wheel; front loses when ax > 0
    stF = d['cornerF'] * G + FLf / 2
    stR = d['cornerR'] * G + FLr / 2
    Fz = np.array([stF - dF - dLong, stF + dF - dLong, stR - dR + dLong, stR + dR + dLong])
    phi = ms * h1 * ay / (Kphi - ms * G * h1)
    return Fz, dict(dF=dF, dR=dR, rsd=rsd, phi=phi, Kphi=Kphi, FLf=FLf, FLr=FLr, FD=FD, aB=aB, Mroll=Mroll)


def section2():
    P, d = GT3, D
    print('=' * 78)
    print('SECTION 2: FULL CAR')
    print(f'derived: ms = {d["ms"]:.3f} kg, msF corner = {d["msF"]:.3f}, msR corner = {d["msR"]:.3f}, a = {d["a"]:.4f} m, b = {d["b"]:.4f} m,'
          f' as = {d["as_"]:.6f} m, bs = {d["bs"]:.6f} m, h = {d["h"]:.6f} m, h1 = {d["h1"]:.6f} m')
    Fz, _ = loads(P, 0, 0, 0, SETUP)
    print('static wheel loads [FL FR RL RR] N: ' + ' '.join(f'{x:.4f}' for x in Fz) + f'   sum {Fz.sum():.4f} = m*g {P["mass"] * G:.4f}')
    kf, kr, ksf, ksr, ktf, ktr = roll_stiffness(P)
    Kphi = kf + kr
    h1, ms = d['h1'], d['ms']
    print(f'roll stiffness N m/rad: suspension F {ksf:.1f} R {ksr:.1f}; tyres F {ktf:.1f} R {ktr:.1f}; series F {kf:.1f} R {kr:.1f}; total {Kphi:.1f}')
    print(f'  (springs alone F {d["kwF"] * P["tf"] ** 2 / 2:.1f}, R {d["kwR"] * P["tr"] ** 2 / 2:.1f}; bars F {P["karbF"]:.0f}, R {P["karbR"]:.0f})')
    print(f'roll stiffness distribution RSD_f = {kf / Kphi:.6f}')
    rg = ms * G * h1 / (Kphi - ms * G * h1) / DEG
    print(f'roll gradient = {rg:.6f} deg/g   (ms*g*h1 = {ms * G * h1:.3f} N m/rad)')
    for ayg in (1.0, 1.5):
        Fz, x = loads(P, 0, ayg * G, 0, SETUP)
        print(f'steady left turn ay = {ayg} g, no aero: dFz front {x["dF"]:.4f} N, rear {x["dR"]:.4f} N per wheel; front share of LLT (by moment) {x["dF"] * P["tf"] / (x["dF"] * P["tf"] + x["dR"] * P["tr"]):.6f};'
              f' roll {x["phi"] / DEG:.5f} deg')
        print('   loads [FL FR RL RR]: ' + ' '.join(f'{v:.3f}' for v in Fz) + f'  sum {Fz.sum():.3f}')
        print(f'   moment check dF*tf + dR*tr = {x["dF"] * P["tf"] + x["dR"] * P["tr"]:.4f} vs Mroll + ay*(ms*(hs-h1) + mu_tot*hu) = '
              f'{x["Mroll"] + ayg * G * (ms * (P["hs"] - h1) + 2 * (P["muF"] + P["muR"]) * P["hu"]):.4f}; m*ay*h (no gravity term) = {P["mass"] * ayg * G * d["h"]:.4f}')
    Fz, _ = loads(P, -1.5 * G, 0, 0, SETUP)
    print(f'braking ax = -1.5 g, no aero: loads [FL FR RL RR] ' + ' '.join(f'{v:.3f}' for v in Fz) + f'; front axle transfer m*ax*h/L = {P["mass"] * 1.5 * G * d["h"] / P["L"]:.4f} N')

    # anti-roll bar change
    for sc, label in ((1.5, 'front bar x1.5'), (0.5, 'front bar x0.5')):
        kf2, kr2, *_ = roll_stiffness(P, karbF=P['karbF'] * sc)
        _, x2 = loads(P, 0, 1.5 * G, 0, SETUP, karbF=P['karbF'] * sc)
        print(f'{label}: front roll stiffness {kf:.1f} -> {kf2:.1f} N m/rad (bar change {P["karbF"] * (sc - 1):+.0f}), RSD_f {kf / Kphi:.6f} -> {kf2 / (kf2 + kr2):.6f},'
              f' at 1.5 g dF {x2["dF"]:.3f} N, dR {x2["dR"]:.3f} N, roll {x2["phi"] / DEG:.5f} deg')

    # rigid heave/pitch on ride rates, roll estimate
    krF = d['kwF'] * P['ktF'] / (d['kwF'] + P['ktF'])
    krR = d['kwR'] * P['ktR'] / (d['kwR'] + P['ktR'])
    Kf, Kr = 2 * krF, 2 * krR
    as_, bs = d['as_'], d['bs']
    Kp = np.array([[Kf + Kr, -Kf * as_ + Kr * bs], [-Kf * as_ + Kr * bs, Kf * as_ ** 2 + Kr * bs ** 2]])
    Mp = np.diag([ms, P['Iyy']])
    w2 = np.sort(np.linalg.eigvals(np.linalg.solve(Mp, Kp)).real)
    print(f'ride rates per corner krF = {krF:.2f}, krR = {krR:.2f} N/m')
    print(f'rigid body on ride rates (wheel hop removed): heave/pitch coupled frequencies {math.sqrt(w2[0]) / (2 * math.pi):.6f} Hz, {math.sqrt(w2[1]) / (2 * math.pi):.6f} Hz')
    print(f'  uncoupled estimates: heave {math.sqrt((Kf + Kr) / ms) / (2 * math.pi):.6f} Hz, pitch {math.sqrt((Kf * as_ ** 2 + Kr * bs ** 2) / P["Iyy"]) / (2 * math.pi):.6f} Hz,'
          f' front end {math.sqrt(krF / d["msF"]) / (2 * math.pi):.6f} Hz, rear end {math.sqrt(krR / d["msR"]) / (2 * math.pi):.6f} Hz')
    print(f'  roll estimate sqrt((Kphi - ms g h1)/Ixx)/2pi = {math.sqrt((Kphi - ms * G * h1) / P["Ixx"]) / (2 * math.pi):.6f} Hz')

    # 7-DOF eigen
    M, K, C = fullcar_matrices(P)
    w2, vec = np.linalg.eig(np.linalg.solve(M, K))
    order = np.argsort(w2.real)
    print('7-DOF undamped modes, coordinates [z, theta, phi, zuFL, zuFR, zuRL, zuRR]:')
    for j in order:
        v = vec[:, j].real
        e = np.diag(M) * v ** 2
        body, fr, rr = e[:3].sum(), e[3:5].sum(), e[5:].sum()
        if body >= max(fr, rr):
            if e[2] >= max(e[0], e[1]):
                label = 'body roll'
            else:
                zf, zr_ = v[0] - as_ * v[1], v[0] + bs * v[1]
                label = 'body bounce, front end leads' if abs(zf) > abs(zr_) else 'body bounce, rear end leads'
                label += f' (front/rear body amplitude ratio {zf / zr_:+.3f})'
        else:
            i0 = 3 if fr > rr else 5
            same = v[i0] * v[i0 + 1] > 0
            label = ('front' if i0 == 3 else 'rear') + ' wheel hop, ' + ('in phase (springs)' if same else 'anti-phase (springs + bar)')
        print(f'  {math.sqrt(w2[j].real) / (2 * math.pi):10.6f} Hz  {label}; body share of kinetic energy {100 * body / e.sum():.1f} %')
    n = 7
    A = np.block([[np.zeros((n, n)), np.eye(n)], [-np.linalg.solve(M, K), -np.linalg.solve(M, C)]])
    lam = np.linalg.eigvals(A)
    md = modes_from_eig(lam)
    print('7-DOF damped, LINEAR dampers cw = MRd^2 * (bump LS + rebound LS) / 2; oscillatory modes:')
    for fnat, z, fd in md:
        print(f'  f_n {fnat:10.6f} Hz  zeta {z:.6f}  f_d {fd:10.6f} Hz')
    print('  real (overdamped) eigenvalues: ' + ', '.join(f'{v:.4f}' for v in sorted(l.real for l in lam if abs(l.imag) <= 1e-9)) + ' 1/s')

    # steady aero and braking pitch, dynamic ride heights
    print('steady ride heights (static: front {:.1f} mm, rear {:.1f} mm), springs + tyres in series, no bump stop:'.format(SETUP['rideFront'] * 1000, SETUP['rideRear'] * 1000))
    for Vk in (150, 200, 250):
        V = Vk / 3.6
        FLf, FLr, FD, aB = aero(P, SETUP, V)
        dfr = FLf / 2 / krF
        drr = FLr / 2 / krR
        print(f'  {Vk} km/h: downforce F {FLf:.1f} N, R {FLr:.1f} N, drag {FD:.1f} N; ride height front {(SETUP["rideFront"] - dfr) * 1000:.3f} mm, rear {(SETUP["rideRear"] - drr) * 1000:.3f} mm')
    # braking: spring part of the pitch moment
    ax = -1.5 * G
    My = -ms * ax * P['hs'] * (1 - P['antiDive'])
    sol = np.linalg.solve(Kp, np.array([0.0, My]))
    print(f'  braking -1.5 g, no aero, anti-dive {P["antiDive"]}: pitch moment through springs {My:.2f} N m -> heave {sol[0] * 1000:.4f} mm, pitch {sol[1] / DEG:.5f} deg (nose down +),'
          f' front ride height change {(sol[0] - as_ * sol[1]) * 1000:.4f} mm, rear {(sol[0] + bs * sol[1]) * 1000:.4f} mm')


# ---------------------------------------------------------------- section 3: tyre and handling
def mf_lat(P, alpha, Fz, gy=0.0, p=None, axle='F'):
    p = P['p0'] if p is None else p
    Fz0 = P['Fz0' + axle]
    dfz = (Fz - Fz0) / Fz0
    dpi = (p - P['p0']) / P['p0']
    gs = math.sin(gy)
    muy = (P['pDy1'] + P['pDy2'] * dfz) * (1 + P['pPy3'] * dpi + P['pPy4'] * dpi ** 2) * (1 - P['pDy3'] * gs ** 2) * P['LMUY']
    Dy = muy * Fz
    Kya = P['LKY' + axle] * P['pKy1'] * Fz0 * (1 + P['pPy1'] * dpi) * math.sin(P['pKy4'] * math.atan(Fz / (P['pKy2'] * (1 + P['pPy2'] * dpi) * Fz0)))
    Cy = P['pCy1']
    By = Kya / (Cy * Dy)
    Ey = P['pEy1'] + P['pEy2'] * dfz
    SVy = P['pVy3'] * Fz * gs
    SHy = (P['pKy6'] * Fz * gs - SVy) / Kya
    x = alpha + SHy
    Fy = Dy * math.sin(Cy * math.atan(By * x - Ey * (By * x - math.atan(By * x)))) + SVy
    return Fy, dict(Dy=Dy, Kya=Kya, By=By, Cy=Cy, Ey=Ey, SVy=SVy, muy=muy)


def mf_dx(P, Fz, gy=0.0, p=None, axle='F'):
    p = P['p0'] if p is None else p
    Fz0 = P['Fz0' + axle]
    dfz = (Fz - Fz0) / Fz0
    dpi = (p - P['p0']) / P['p0']
    return (P['pDx1'] + P['pDx2'] * dfz) * (1 + P['pPx3'] * dpi) * (1 - P['pDx3'] * math.sin(gy) ** 2) * Fz * P['LMUX']


def dy_peak(P, Fz, axle='F'):
    """Peak lateral force Dy without camber or pressure terms (used for the load-sensitivity checks)."""
    Fz0 = P['Fz0' + axle]
    return (P['pDy1'] + P['pDy2'] * (Fz - Fz0) / Fz0) * Fz * P['LMUY']


def force_share(P, setup):
    """Front share of brake force from the line-pressure bias and the front/rear brake gain ratio."""
    bp = setup['brakeBias']
    return bp * P['brakeGain'] / (bp * P['brakeGain'] + (1 - bp))


def peak_alpha(P, Fz, axle='F'):
    _, k = mf_lat(P, 0.0, Fz, axle=axle)
    target = math.tan(math.pi / (2 * k['Cy']))
    lo, hi = 1e-6, 1.0
    for _ in range(200):
        mid = 0.5 * (lo + hi)
        x = k['By'] * mid
        phi = x - k['Ey'] * (x - math.atan(x))
        lo, hi = (mid, hi) if phi < target else (lo, mid)
    return 0.5 * (lo + hi)


def bicycle(P, V, setup):
    d = D
    FLf, FLr, _, _ = aero(P, setup, V)
    FzF = d['cornerF'] * G + FLf / 2
    FzR = d['cornerR'] * G + FLr / 2
    Cf = 2 * mf_lat(P, 0, FzF, p=setup['pressure'], axle='F')[1]['Kya']
    Cr = 2 * mf_lat(P, 0, FzR, p=setup['pressure'], axle='R')[1]['Kya']
    m, a, b, L, Iz = P['mass'], d['a'], d['b'], P['L'], P['Iz']
    K = m * (b * Cr - a * Cf) / (L * Cf * Cr)
    A = np.array([[-(Cf + Cr) / (m * V), -(a * Cf - b * Cr) / (m * V) - V],
                  [-(a * Cf - b * Cr) / (Iz * V), -(a * a * Cf + b * b * Cr) / (Iz * V)]])
    B = np.array([Cf / m, a * Cf / Iz])
    return dict(Cf=Cf, Cr=Cr, K=K, A=A, B=B, FzF=FzF, FzR=FzR)


def step_steer(bk, V, d0=1.0 * DEG, tr=0.1, T=3.0, dt=1e-4):
    A, B = bk['A'], bk['B']
    x = np.zeros(2)
    f = lambda x, t: A @ x + B * (d0 * min(max(t / tr, 0.0), 1.0))
    ts, rs, ays = [], [], []
    t = 0.0
    for i in range(int(round(T / dt)) + 1):
        dx = f(x, t)
        ts.append(t)
        rs.append(x[1])
        ays.append(dx[0] + V * x[1])
        k1 = dx
        k2 = f(x + dt / 2 * k1, t + dt / 2)
        k3 = f(x + dt / 2 * k2, t + dt / 2)
        k4 = f(x + dt * k3, t + dt)
        x = x + dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
        t = (i + 1) * dt
    ts, rs, ays = np.array(ts), np.array(rs), np.array(ays)
    L = GT3['L']
    rss = V / (L + bk['K'] * V ** 2) * d0
    ayss = V * rss
    t50 = tr / 2
    t90 = ts[np.argmax(rs >= 0.9 * rss)]
    ipk = int(np.argmax(rs))
    ta90 = ts[np.argmax(ays >= 0.9 * ayss)]
    return dict(rss=rss, ayss=ayss, resp=t90 - t50, peak_t=ts[ipk] - t50, over=100 * (rs[ipk] - rss) / rss,
                ay_resp=ta90 - t50, ay_over=100 * (ays.max() - ayss) / ayss, r_end=rs[-1])


def wheel_geom(P):
    d = D
    xs = np.array([d['a'], d['a'], -d['b'], -d['b']])
    ys = np.array([P['tf'] / 2, -P['tf'] / 2, P['tr'] / 2, -P['tr'] / 2])
    return xs, ys


def tyre_forces(P, setup, Fz, phi, vx, vy, r, delta, fx_dem):
    """Per-wheel wheel-frame forces (3.3 to 3.5). Returns FX, FY (body frame), and per-wheel data."""
    xs, ys = wheel_geom(P)
    tF, tR = setup['toeF'] * DEG, setup['toeR'] * DEG
    dl = np.array([delta - tF, delta + tF, -tR, tR])
    cam = [setup['camberF'] * DEG, -setup['camberF'] * DEG, setup['camberR'] * DEG, -setup['camberR'] * DEG]
    cc = [P['ccF'], P['ccF'], P['ccR'], P['ccR']]
    FX, FY, used, alph, fyw, fymax = (np.zeros(4) for _ in range(6))
    for i in range(4):
        axle = 'F' if i < 2 else 'R'
        vxi, vyi = vx - ys[i] * r, vy + xs[i] * r
        al = dl[i] - math.atan2(vyi, max(abs(vxi), 1.0))
        gy = cam[i] - (1 - cc[i]) * phi
        fy0, k = mf_lat(P, al, Fz[i], gy, setup['pressure'], axle)
        Dx = mf_dx(P, Fz[i], gy, setup['pressure'], axle)
        fx = min(max(fx_dem[i], -setup['absCap'] * Dx), Dx)
        fy = fy0 * math.sqrt(max(0.0, 1 - (fx / Dx) ** 2))
        FX[i] = fx * math.cos(dl[i]) - fy * math.sin(dl[i])
        FY[i] = fx * math.sin(dl[i]) + fy * math.cos(dl[i])
        fymax[i] = k['Dy'] + abs(k['SVy'])
        used[i] = math.sqrt((fx / Dx) ** 2 + (fy / fymax[i]) ** 2)
        alph[i], fyw[i] = al, fy
    return FX, FY, used, alph, fyw, fymax


def skidpad(P, setup, R, V, guess=(None, 0.0, 0.0), karbF=None, karbR=None):
    """Quasi-steady circle: unknowns delta, beta, rear drive force. Returns None if Newton fails."""
    xs, ys = wheel_geom(P)
    m = P['mass']

    def resid(u):
        delta, beta, Fd = u
        vx, vy, r = V * math.cos(beta), V * math.sin(beta), V / R
        ay, ax = vx * r, -vy * r
        Fz, x = loads(P, ax, ay, V, setup, karbF, karbR)
        if np.any(Fz <= 0):
            raise ValueError('wheel lift')
        FX, FY, used, al, fyw, fymax = tyre_forces(P, setup, Fz, x['phi'], vx, vy, r, delta, [0, 0, Fd / 2, Fd / 2])
        froll = P['fr'] * Fz.sum()
        res = np.array([FX.sum() - x['FD'] - froll - m * ax, FY.sum() - m * ay, np.sum(xs * FY - ys * FX)])
        axle_used = (abs(fyw[0]) + abs(fyw[1])) / (fymax[0] + fymax[1]), (abs(fyw[2]) + abs(fyw[3])) / (fymax[2] + fymax[3])
        return res, dict(Fz=Fz, used=used, alpha=al, ay=ay, x=x, Fy=fyw, axle_used=axle_used)

    u = np.array([P['L'] / R if guess[0] is None else guess[0], guess[1], guess[2]])
    scale = np.array([1e-6, 1e-6, 1e-2])
    try:
        for _ in range(60):
            res, info = resid(u)
            if np.max(np.abs(res)) < 1e-7:
                return u, info
            J = np.zeros((3, 3))
            for j in range(3):
                du = np.zeros(3)
                du[j] = scale[j]
                J[:, j] = (resid(u + du)[0] - res) / scale[j]
            step = np.linalg.solve(J, -res)
            if abs(step[0]) > 0.05 or abs(step[1]) > 0.05:
                step *= 0.05 / max(abs(step[0]), abs(step[1]))
            u = u + step
    except (ValueError, np.linalg.LinAlgError):
        return None
    return None


def skidpad_sweep(P, setup, R, karbF=None, karbR=None, ay_targets=(2.0, 6.0, 10.0, 12.0)):
    out = {}
    u = None
    V = 8.0
    stepV = 0.5
    last = None
    while stepV > 0.002:
        sol = skidpad(P, setup, R, V, guess=(None, 0, 0) if u is None else tuple(u), karbF=karbF, karbR=karbR)
        if sol is None or (last is not None and sol[1]['ay'] < last[1]['ay']):
            V -= stepV
            stepV /= 2
            V += stepV
            continue
        u, info = sol
        last = (V, info, u.copy())
        V += stepV
    out['limit'] = last
    for ayt in ay_targets:
        res = []
        for dv in (-0.05, 0.0, 0.05):
            Vt = math.sqrt((ayt + dv) * R)
            s = skidpad(P, setup, R, Vt, guess=(None, 0, 0), karbF=karbF, karbR=karbR)
            res.append(s)
        if all(r is not None for r in res):
            K = (res[2][0][0] - res[0][0][0]) / (res[2][1]['ay'] - res[0][1]['ay'])
            out[ayt] = (res[1], K)
        else:
            out[ayt] = None
    return out


def section3():
    P = GT3
    print('=' * 78)
    print('SECTION 3: TYRE AND HANDLING')
    print('Magic Formula (no camber, nominal pressure), Fy0 in N at slip angle alpha; front tyre (Fz0F, LKYF) and rear tyre (Fz0R, LKYR):')
    for axle, loads_ in (('F', (2000.0, 3500.0, 5000.0, 7000.0)), ('R', (2500.0, 4300.0, 6000.0, 8500.0))):
        for Fz in loads_:
            _, k = mf_lat(P, 0, Fz, axle=axle)
            ap = peak_alpha(P, Fz, axle)
            fpk = mf_lat(P, ap, Fz, axle=axle)[0]
            eps = 1e-7
            slope = (mf_lat(P, eps, Fz, axle=axle)[0] - mf_lat(P, -eps, Fz, axle=axle)[0]) / (2 * eps)
            row = ' '.join(f'{mf_lat(P, a_ * DEG, Fz, axle=axle)[0]:9.2f}' for a_ in (1, 2, 4, 7, 10, 15))
            print(f'  {axle} Fz {Fz:6.0f}: mu_y {k["muy"]:.6f}, Dy {k["Dy"]:.4f}, Kya {k["Kya"]:.3f} N/rad ({k["Kya"] * DEG:.4f} N/deg), By {k["By"]:.6f}, Cy {k["Cy"]}, Ey {k["Ey"]}')
            print(f'      numeric slope at 0 = {slope:.3f} (= BCD); peak alpha {ap / DEG:.5f} deg, Fy at peak {fpk:.4f} (= Dy);'
                  f' large-slip limit Dy*sin(Cy*pi/2) = {k["Dy"] * math.sin(k["Cy"] * math.pi / 2):.4f}; Fy at 1,2,4,7,10,15 deg: {row}')
    print(f'  front, alpha_peak with Ey = 0 for comparison at Fz0F: tan(pi/(2Cy))/By = {math.tan(math.pi / (2 * P["pCy1"])) / mf_lat(P, 0, P["Fz0F"])[1]["By"] / DEG:.5f} deg')
    # load sensitivity of an axle
    F, dF, Fz0 = 3500.0, 1000.0, P['Fz0F']
    closed = 2 * P['pDy1'] * F + 2 * P['pDy2'] * F * (F - Fz0) / Fz0 + 2 * P['pDy2'] * dF ** 2 / Fz0
    num = dy_peak(P, F + dF) + dy_peak(P, F - dF)
    print(f'front axle peak force, 2F = {2 * F:.0f} N shared as F+dF / F-dF with dF = {dF:.0f}: closed form {closed:.4f} N, sum of Dy {num:.4f} N,'
          f' loss vs dF = 0: {2 * abs(P["pDy2"]) * dF ** 2 / Fz0:.4f} N')
    A_ = 1500.0
    ts = np.linspace(0, 1, 100001)[:-1]
    fz = F + A_ * np.sin(2 * math.pi * ts)
    meanDy = np.mean([dy_peak(P, v) for v in fz])
    print(f'front tyre, oscillating load F + A sin, F = {F:.0f}, A = {A_:.0f}: mean Dy {meanDy:.4f} N vs Dy(F) {dy_peak(P, F):.4f} N,'
          f' closed-form drop |pDy2| A^2/(2 Fz0F) = {abs(P["pDy2"]) * A_ ** 2 / (2 * Fz0):.4f} N')
    gopt = P['pVy3'] / (2 * P['pDy1'] * P['pDy3'])
    print(f'camber: optimum road inclination gs_opt = pVy3/(2 pDy1 pDy3) = {gopt:.6f} (= {math.asin(gopt) / DEG:.4f} deg), peak gain {P["pVy3"] ** 2 / (4 * P["pDy1"] * P["pDy3"]):.6f} * Fz (at dfz = 0)')
    for gdeg in (-3.0, 0.0, 1.5, math.asin(gopt) / DEG, 4.5):
        best = max(mf_lat(P, a_ * DEG, 3500.0, gdeg * DEG)[0] for a_ in np.linspace(0, 20, 4001))
        print(f'   front Fz 3500, gamma_y {gdeg:+.4f} deg: max Fy over alpha 0..20 deg (0.005 deg grid) = {best:.4f} N, Fy at alpha 0 = {mf_lat(P, 0, 3500.0, gdeg * DEG)[0]:.4f} N')
    print('pressure (hot, kPa gauge): factor on mu_y, factor on Kya at Fz0F, front tyre vertical stiffness ktF*(1 + pFz1*dpi) (N/m):')
    for p in (170.0, 185.0, 192.5, 200.0, 215.0, 230.0):
        dpi = (p - P['p0']) / P['p0']
        print(f'   {p:.1f} kPa: mu factor {1 + P["pPy3"] * dpi + P["pPy4"] * dpi ** 2:.6f}, Kya factor {mf_lat(P, 0, P["Fz0F"], p=p)[1]["Kya"] / mf_lat(P, 0, P["Fz0F"])[1]["Kya"]:.6f}, ktF {P["ktF"] * (1 + P["pFz1"] * dpi):.1f}')
    pa = 101.325
    print(f'gas law check (constant volume, absolute pressures): 140 kPa gauge at 20 C -> at 80 C: {(140 + pa) * (273.15 + 80) / (273.15 + 20) - pa:.3f} kPa gauge;'
          f' temperature at which it reaches 200 kPa gauge: {(200 + pa) / (140 + pa) * (273.15 + 20) - 273.15:.3f} C')
    print('friction ellipse example, front Fz 3500, alpha 4 deg, braking demand -3000 N: ', end='')
    fy0 = mf_lat(P, 4 * DEG, 3500.0)[0]
    Dx = mf_dx(P, 3500.0)
    fy = fy0 * math.sqrt(1 - (3000.0 / Dx) ** 2)
    print(f'Dx {Dx:.4f}, Fy0 {fy0:.4f} -> Fy {fy:.4f}; (Fx/Dx)^2 + (Fy/Dy)^2 = {(3000.0 / Dx) ** 2 + (fy / dy_peak(P, 3500.0)) ** 2:.6f} (<= 1)')

    # bicycle model
    print('-' * 78)
    print('linear bicycle model (axle cornering stiffness from Kya at static + aero corner loads, nominal pressure):')
    for Vk in (80, 120, 200):
        V = Vk / 3.6
        bk = bicycle(P, V, SETUP)
        K = bk['K']
        L = P['L']
        lam = np.linalg.eigvals(bk['A'])
        wn = math.sqrt(abs(np.prod(lam).real))
        zeta = -np.sum(lam).real / (2 * wn)
        print(f'  V = {Vk} km/h ({V:.4f} m/s): FzF {bk["FzF"]:.3f}, FzR {bk["FzR"]:.3f} N per corner; Cf {bk["Cf"]:.2f}, Cr {bk["Cr"]:.2f} N/rad')
        print(f'      K = {K:.8f} rad/(m/s^2) = {K * G / DEG:.6f} deg/g; yaw gain r/delta = {V / (L + K * V ** 2):.6f} 1/s (neutral V/L = {V / L:.6f});'
              f' ay/delta = {V ** 2 / (L + K * V ** 2):.4f} m/s^2/rad')
        if K > 0:
            print(f'      characteristic speed sqrt(L/K) = {math.sqrt(L / K):.4f} m/s ({math.sqrt(L / K) * 3.6:.3f} km/h)')
        else:
            print(f'      critical speed sqrt(-L/K) = {math.sqrt(-L / K):.4f} m/s')
        print(f'      poles {lam[0]:.5f}, {lam[1]:.5f}; wn = {wn:.5f} rad/s ({wn / (2 * math.pi):.5f} Hz), zeta = {zeta:.6f}')
        s = step_steer(bk, V)
        pk = f'peak time {s["peak_t"] * 1000:.2f} ms, overshoot {s["over"]:.3f} %' if s['over'] > 0.01 else 'no overshoot (monotone)'
        apk = f'ay overshoot {s["ay_over"]:.3f} %' if s['ay_over'] > 0.01 else 'no ay overshoot'
        print(f'      step steer 1.0 deg road-wheel, 0.1 s ramp: steady yaw rate {s["rss"]:.6f} rad/s ({s["rss"] / DEG:.4f} deg/s), steady ay {s["ayss"]:.5f} m/s^2;'
              f' yaw-rate response time (50% steer to 90%) {s["resp"] * 1000:.2f} ms, {pk};'
              f' ay response time {s["ay_resp"] * 1000:.2f} ms, {apk}; r(3 s) {s["r_end"]:.6f}')
    # K = 0 check: neutral car
    bk = bicycle(P, 30.0, SETUP)
    print(f'  check: with Cr scaled so that K = 0 (Cr = a*Cf/b = {D["a"] * bk["Cf"] / D["b"]:.2f}), yaw gain = V/L = {30.0 / P["L"]:.6f} at 30 m/s')

    # skidpad
    print('-' * 78)
    R = 80.0
    print(f'quasi-steady skidpad, left turn, R = {R} m, setup of section 4 (camber, toe, pressure), quasi-static loads with aero:')
    variants = (('base', None, None), ('front bar x1.5', P['karbF'] * 1.5, None), ('rear bar x1.5', None, P['karbR'] * 1.5), ('front bar x0.5', P['karbF'] * 0.5, None))
    bk2 = bicycle(P, math.sqrt(2.0 * R), SETUP)
    print(f'  (linear bicycle K at the ay = 2 m/s^2 speed {math.sqrt(2.0 * R):.4f} m/s: {bk2["K"]:.8f} rad/(m/s^2) = {bk2["K"] * G / DEG:.5f} deg/g)')
    for name, kF, kR in variants:
        sw = skidpad_sweep(P, SETUP, R, karbF=kF, karbR=kR)
        print(f'  {name}:')
        for ayt in (2.0, 6.0, 10.0, 12.0):
            v = sw[ayt]
            if v is None:
                print(f'     ay {ayt}: no solution')
                continue
            (u, info), K = v
            print(f'     ay {info["ay"]:.4f} m/s^2: delta {u[0] / DEG:.5f} deg (L/R {P["L"] / R / DEG:.5f}), beta {u[1] / DEG:.5f} deg, rear drive {u[2]:.2f} N,'
                  f' K(ay) = d delta/d ay {K:.8f} rad/(m/s^2) = {K * G / DEG:.5f} deg/g; grip used [FL FR RL RR] ' + ' '.join(f'{x:.4f}' for x in info['used'])
                  + f'; axle use F {info["axle_used"][0]:.4f} R {info["axle_used"][1]:.4f}')
        V, info, u = sw['limit']
        fu, ru = info['axle_used']
        verdict = 'front axle nearer its limit: understeer at the limit' if fu > ru else 'rear axle nearer its limit: oversteer at the limit'
        print(f'     limit: V {V:.4f} m/s, ay {info["ay"]:.4f} m/s^2 ({info["ay"] / G:.5f} g), delta {u[0] / DEG:.5f} deg; grip used ' + ' '.join(f'{x:.4f}' for x in info['used'])
              + f'; axle use F {fu:.4f} R {ru:.4f} -> {verdict}')
        print(f'            loads [FL FR RL RR] ' + ' '.join(f'{x:.2f}' for x in info['Fz']) + f' sum {info["Fz"].sum():.3f} = m g + downforce {P["mass"] * G + info["x"]["FLf"] + info["x"]["FLr"]:.3f};'
              f' roll {info["x"]["phi"] / DEG:.5f} deg; front share of LLT {info["x"]["dF"] * P["tf"] / (info["x"]["dF"] * P["tf"] + info["x"]["dR"] * P["tr"]):.6f}')

    # brake bias
    print('-' * 78)
    m = P['mass']
    for Vk in (100, 250):
        V = Vk / 3.6
        ax = -1.2 * G
        for _ in range(100):
            Fz, x = loads(P, ax, 0, V, SETUP)
            gyF, gyR = SETUP['camberF'] * DEG, SETUP['camberR'] * DEG
            DxF = 2 * mf_dx(P, Fz[0], gyF, SETUP['pressure'], 'F')
            DxR = 2 * mf_dx(P, Fz[2], gyR, SETUP['pressure'], 'R')
            ax_new = -(DxF + DxR + x['FD'] + P['fr'] * Fz.sum()) / m
            if abs(ax_new - ax) < 1e-10:
                break
            ax = ax_new
        FLf, FLr = x['FLf'], x['FLr']
        bb_load = (m * G * D['b'] / P['L'] - m * ax * D['h'] / P['L'] + FLf) / (m * G + FLf + FLr)
        bt = DxF / (DxF + DxR)
        bp_true = bt / (P['brakeGain'] * (1 - bt) + bt)
        print(f'braking from {Vk} km/h, no ABS cap, ideal distribution: max deceleration {-ax:.5f} m/s^2 ({-ax / G:.5f} g);'
              f' ideal FORCE share bb_true = {bt:.6f} (= line-pressure bias {bp_true:.6f} with brakeGain {P["brakeGain"]}); load-share formula bb_ideal = {bb_load:.6f}')
        for bp in (SETUP['brakeBias'], 0.50, 0.60):
            bb = force_share(P, dict(SETUP, brakeBias=bp))
            axb = -1.0 * G
            for _ in range(200):
                Fz, x = loads(P, axb, 0, V, SETUP)
                DxF = 2 * mf_dx(P, Fz[0], gyF, SETUP['pressure'], 'F')
                DxR = 2 * mf_dx(P, Fz[2], gyR, SETUP['pressure'], 'R')
                Fb = min(DxF / bb, DxR / (1 - bb))
                axn = -(Fb + x['FD'] + P['fr'] * Fz.sum()) / m
                if abs(axn - axb) < 1e-10:
                    break
                axb = axn
            lim = 'front locks first' if DxF / bb < DxR / (1 - bb) else 'rear locks first'
            print(f'   line-pressure bias {bp:.2f} (force share {bb:.6f}): max deceleration before a lock {-axb:.5f} m/s^2 ({-axb / G:.5f} g), {lim}')


def section67():
    """References for the scenario catalogue (section 6) and the control-theory tools (section 7)."""
    P = GT3
    print('=' * 78)
    print('SECTIONS 6 AND 7: SCENARIO AND CONTROL REFERENCES')
    # ISO 7401 step steer: 100 km/h, steady-state ay 4 m/s^2, steer ramp 0 to 100 % in 0.1 s (10 to 90 % in 0.08 s)
    V = 100 / 3.6
    bk = bicycle(P, V, SETUP)
    d0 = 4.0 * (P['L'] + bk['K'] * V ** 2) / V ** 2
    s = step_steer(bk, V, d0=d0, tr=0.1, T=4.0)
    pk = f'peak response time {s["peak_t"] * 1000:.2f} ms, overshoot {s["over"]:.3f} %' if s['over'] > 0.01 else 'no overshoot'
    apk = f'ay overshoot {s["ay_over"]:.3f} %' if s['ay_over'] > 0.01 else 'no ay overshoot'
    print(f'ISO 7401-style step steer, linear bicycle, 100 km/h, road-wheel steer {d0 / DEG:.5f} deg for ay = 4 m/s^2 (ramp 0.1 s):'
          f' steady yaw rate {s["rss"] / DEG:.5f} deg/s; yaw-rate response time {s["resp"] * 1000:.2f} ms, {pk}; ay response time {s["ay_resp"] * 1000:.2f} ms, {apk}')
    # bicycle yaw-rate frequency response at 100 km/h
    print('yaw-rate frequency response r/delta, linear bicycle, 100 km/h (gain in 1/s, phase in deg):')
    A, B = bk['A'], bk['B']
    for f in (0.0, 0.2, 0.5, 1.0, 2.0, 4.0):
        w = 2 * math.pi * f
        H = np.linalg.solve(1j * w * np.eye(2) - A, B)[1]
        print(f'   {f:4.1f} Hz: gain {abs(H):.6f}, phase {math.degrees(math.atan2(H.imag, H.real)):+.4f}')
    # quarter-car Bode (front, linear damper at the mean of bump and rebound LS)
    c = corner(P, 'F')
    cw = c['mrd'] ** 2 * (c['cbl'] + c['crl']) / 2
    A = qc_linear_A(c, cw)
    b0 = np.array([0, 0, 0, c['kt'] / c['mu']])
    b1 = np.array([0, 0, 0, c['ct'] / c['mu']])
    print(f'quarter-car frequency response, front corner, linear damper cw = {cw:.2f} N s/m (mean of bump and rebound LS): per metre of road amplitude')
    print('   f (Hz)   |zs/zr|   |x/zr| travel   |Fz_dyn/zr| (N/m)   |body accel/zr| (1/s^2)')

    def frf(f):
        w = 2 * math.pi * f
        X = np.linalg.solve(1j * w * np.eye(4) - A, b0 + 1j * w * b1)
        zs, zu = X[0], X[1]
        fz = (c['kt'] + 1j * w * c['ct']) * (1 - zu)
        return abs(zs), abs(zu - zs), abs(fz), abs(w * w * zs)
    for f in (0.5, 1.0, 2.0, 3.0, 5.0, 10.0, 15.0, 20.0, 30.0):
        g = frf(f)
        print(f'   {f:6.2f}   {g[0]:.6f}   {g[1]:.6f}   {g[2]:.3f}   {g[3]:.3f}')
    fs = np.linspace(0.2, 40, 39801)
    vals = np.array([frf(f) for f in fs])
    for j, name in ((0, '|zs/zr|'), (1, '|x/zr|'), (2, '|Fz_dyn/zr|'), (3, '|body accel/zr|')):
        v = vals[:, j]
        idx = [i for i in range(1, len(v) - 1) if v[i] > v[i - 1] and v[i] >= v[i + 1]]
        txt = '; '.join(f'{fs[i]:.3f} Hz ({v[i]:.6g})' for i in idx) or 'none'
        print(f'   local maxima of {name} on 0.2 to 40 Hz (0.001 Hz grid): {txt}')
    # low grip
    Pw = dict(P, LMUY=0.6, LMUX=0.6)
    sw = skidpad_sweep(Pw, SETUP, 80.0, ay_targets=(6.0,))
    V_, info, u = sw['limit']
    fu, ru = info['axle_used']
    print(f'low grip (LMUY = LMUX = 0.6), skidpad R = 80 m: limit ay {info["ay"]:.4f} m/s^2 ({info["ay"] / G:.5f} g) at V {V_:.4f} m/s; axle use F {fu:.4f} R {ru:.4f}')
    (u6, i6), K6 = sw[6.0]
    print(f'   at ay 6: delta {u6[0] / DEG:.5f} deg, K(ay) {K6 * G / DEG:.5f} deg/g')
    # ISO 3888-2 track widths for the section 4 car
    W = 2.04
    print(f'ISO 3888-2:2011 lane widths for vehicle width {W} m (Table 1): section 1 {1.1 * W + 0.25:.3f} m, section 3 {W + 1:.3f} m, section 5 {max(3.0, 1.3 * W + 0.25):.3f} m;'
          f' lengths 12, 13.5, 11, 12.5, 12 m (total 61 m), lane offset 1 m')


# ---------------------------------------------------------------- section 10: answers to the builder (12b)
def expm(M):
    """Matrix exponential: scaling and squaring of a Taylor series (numpy has none)."""
    nrm = np.abs(M).sum(axis=1).max()
    n = max(0, int(math.ceil(math.log2(nrm))) + 1) if nrm > 0 else 0
    A, E, T = M / 2 ** n, np.eye(len(M)), np.eye(len(M))
    for k in range(1, 18):
        T = T @ A / k
        E = E + T
    for _ in range(n):
        E = E @ E
    return E


def preview_gains(P, V, Tp, dtp):
    """Linear bicycle (3.2) plus y and psi in a frame fixed at the car now, zero-order hold over dtp.
    Returns rows F (free response of y at t_k = k dtp from [vy, r, 0, 0]) and g (y at t_k per radian of held steer)."""
    bk = bicycle(P, V, SETUP)
    M = np.zeros((5, 5))
    M[:2, :2] = bk['A'] * dtp
    M[2, 0], M[2, 3], M[3, 1] = dtp, V * dtp, dtp
    M[:2, 4] = bk['B'] * dtp
    E = expm(M)
    Ad, Bd = E[:4, :4], E[:4, 4]
    N = max(1, int(round(Tp / dtp)))
    F, g, Phi, gam = np.zeros((N, 4)), np.zeros(N), np.eye(4), np.zeros(4)
    for k in range(N):
        gam = Ad @ gam + Bd
        Phi = Ad @ Phi
        F[k], g[k] = Phi[2], gam[2]
    return F, g, dtp * np.arange(1, N + 1)


class PreviewDriver:
    """10.1: the steer held constant over the preview window that best fits (least squares) the path's lateral position at
    t_k = k dtp, k = 1..Tp/dtp, predicted by the linear bicycle at the current speed. No delay. Path: points every ds metres."""

    def __init__(self, P, px, py, Tp=0.4, dtp=0.02, dmax=25 * DEG, ds=0.25):
        self.P, self.px, self.py, self.Tp, self.dtp, self.dmax, self.ds = P, px, py, Tp, dtp, dmax, ds
        self.cache, self.near = {}, 0

    def __call__(self, s, t):
        X, Y, psi, vx, vy, r = s
        V = max(math.hypot(vx, vy), 5.0)
        key = round(V * 2) / 2          # shortcut: gains cached per 0.5 m/s of speed
        if key not in self.cache:
            self.cache[key] = preview_gains(self.P, key, self.Tp, self.dtp)
        F, g, tk = self.cache[key]
        lo, hi = self.near, min(len(self.px), self.near + 200)
        self.near = lo + int(np.argmin((self.px[lo:hi] - X) ** 2 + (self.py[lo:hi] - Y) ** 2))
        j1 = min(len(self.px), self.near + int((V * tk[-1] + 10) / self.ds) + 2)
        dx, dy = self.px[self.near:j1] - X, self.py[self.near:j1] - Y
        c, sn = math.cos(psi), math.sin(psi)
        xl = np.maximum.accumulate(c * dx + sn * dy)   # shortcut: path ahead taken as monotone in the car's x (true for turns under about 60 deg in the window)
        target = np.interp(V * tk, xl, -sn * dx + c * dy)
        d = float((target - F @ np.array([vy, r, 0.0, 0.0])) @ g / (g @ g))
        return min(max(d, -self.dmax), self.dmax)


def speed_hold(P, target, kv=2.0):
    """Speed controller of 7.4 with feedforward: target(s, t) -> (speed, its rate of change). Returns (drive N, brake N)."""
    m = P['mass']

    def drive(s, t, V):
        vt, aff = target(s, t)
        FLf, FLr, FD, _ = aero(P, SETUP, V)
        want = m * (kv * (vt - s[3]) + aff) + FD + P['fr'] * (m * G + FLf + FLr)
        return min(max(want, 0.0), P['FdMax'], P['power'] / max(s[3], 5.0)), max(-want, 0.0)
    return drive


def planar_run(P, setup, s0, T, dt, steer, drive, stop=None):
    """10.1: planar double track, states [X, Y, psi, vx, vy, r]; tyres of 3.3 to 3.5; quasi-static loads (2.5) from the
    previous step's accelerations (no ride DOF: a simpler car than the builder's 7-DOF one). RK4, loads held over a step."""
    xs, ys = wheel_geom(P)
    m, Iz, bb = P['mass'], P['Iz'], force_share(P, setup)
    s, acc, t, out = np.array(s0, float), (0.0, 0.0), 0.0, []
    for _ in range(int(round(T / dt))):
        Fz, x = loads(P, acc[0], acc[1], math.hypot(s[3], s[4]), setup)
        Fz = np.maximum(Fz, 0.0)
        delta = steer(s, t)
        Fd, Fb = drive(s, t, math.hypot(s[3], s[4]))
        fx = [-bb * Fb / 2, -bb * Fb / 2, (Fd - (1 - bb) * Fb) / 2, (Fd - (1 - bb) * Fb) / 2]

        def f(z):
            X, Y, psi, vx, vy, r = z
            FX, FY, used, al, fyw, fymax = tyre_forces(P, setup, Fz, x['phi'], vx, vy, r, delta, fx)
            ax, ay = (FX.sum() - x['FD'] - P['fr'] * Fz.sum()) / m, FY.sum() / m
            return (np.array([vx * math.cos(psi) - vy * math.sin(psi), vx * math.sin(psi) + vy * math.cos(psi), r,
                              ax + vy * r, ay - vx * r, np.sum(xs * FY - ys * FX) / Iz]), (ax, ay, used))
        k1, info = f(s)
        k2, _ = f(s + dt / 2 * k1)
        k3, _ = f(s + dt / 2 * k2)
        k4, _ = f(s + dt * k3)
        s = s + dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
        t += dt
        acc = info[:2]
        out.append((t, s.copy(), delta, info))
        if stop and stop(s):
            break
    return out


# body outline from the CG: WO8b length 4.70 m (SOURCED median), width 2.04 m (SOURCED), overhangs 0.95 / 1.05 m (design)
BODY_FRONT, BODY_REAR, BODY_HALFW = 1.485 + 0.95, 1.215 + 1.05, 1.02
OUTLINE = np.array([(x, y) for x in np.linspace(-BODY_REAR, BODY_FRONT, 11) for y in (-BODY_HALFW, BODY_HALFW)]
                   + [(x, y) for x in (-BODY_REAR, BODY_FRONT) for y in np.linspace(-BODY_HALFW, BODY_HALFW, 5)])


def lane_track(W=2.04):
    """ISO 3888-2:2011 sections 1, 3, 5 as (x0, x1, centre y, width); section 3 to the LEFT (+y) as Figure 1 draws it;
    section 5 on section 1's centreline (SKETCH). Reference path: cosine transitions between the centrelines (10.1)."""
    w1, w3, w5 = 1.1 * W + 0.25, W + 1, max(3.0, 1.3 * W + 0.25)
    y3 = w1 / 2 + 1 + w3 / 2
    secs = [(0.0, 12.0, 0.0, w1), (25.5, 36.5, y3, w3), (49.0, 61.0, 0.0, w5)]
    px = np.arange(-60.0, 140.0001, 0.25)
    u1, u2 = np.clip((px - 12) / 13.5, 0, 1), np.clip((px - 36.5) / 12.5, 0, 1)
    py = np.where(px < 30.5, y3 * (1 - np.cos(np.pi * u1)) / 2, y3 * (1 + np.cos(np.pi * u2)) / 2)
    return secs, px, py, y3


def h9_run(V, Tp=0.4, dtp=0.02, dt=2e-3):
    """Body-outline margin to the section edges (m, negative = a cone hit), peak |ay| and steer inside the track."""
    secs, px, py, _ = lane_track()
    out = planar_run(GT3, SETUP, [-20.0, 0, 0, V, 0, 0], 12.0, dt, PreviewDriver(GT3, px, py, Tp, dtp),
                     speed_hold(GT3, lambda s, t: (V, 0.0)), stop=lambda s: s[0] > 66 or abs(math.atan2(s[4], s[3])) > 20 * DEG)
    marg, aym, dm = [9.0, 9.0, 9.0], 0.0, 0.0
    for t, s, d, info in out:
        c, sn = math.cos(s[2]), math.sin(s[2])
        WX, WY = s[0] + c * OUTLINE[:, 0] - sn * OUTLINE[:, 1], s[1] + sn * OUTLINE[:, 0] + c * OUTLINE[:, 1]
        for k, (x0, x1, yc, w) in enumerate(secs):
            mk = (WX >= x0) & (WX <= x1)
            if mk.any():
                marg[k] = min(marg[k], float(np.min(np.minimum(yc + w / 2 - WY[mk], WY[mk] - (yc - w / 2)))))
        if 0 <= s[0] <= 61:
            aym, dm = max(aym, abs(info[1])), max(dm, abs(d))
    return marg, aym, dm


def brake_decel(P, V, setup=SETUP):
    """Lock-limited steady deceleration at speed V with the setup's bias (the loop of section 3's brake check)."""
    m, bb = P['mass'], force_share(P, setup)
    gyF, gyR, axb = setup['camberF'] * DEG, setup['camberR'] * DEG, -G
    for _ in range(200):
        Fz, x = loads(P, axb, 0, V, setup)
        DxF, DxR = 2 * mf_dx(P, Fz[0], gyF, setup['pressure'], 'F'), 2 * mf_dx(P, Fz[2], gyR, setup['pressure'], 'R')
        axn = -(min(DxF / bb, DxR / (1 - bb)) + x['FD'] + P['fr'] * Fz.sum()) / m
        if abs(axn - axb) < 1e-10:
            break
        axb = axn
    return -axb


def h6_path(R=80.0, ds=0.25):
    x, y, h = [0.0], [0.0], 0.0
    n = int(round(R * math.pi / 2 / ds))
    for i in range(int(200 / ds) + n + int(200 / ds)):
        da = (math.pi / 2) / n if int(200 / ds) <= i < int(200 / ds) + n else 0.0
        x.append(x[-1] + ds * math.cos(h + da / 2))
        y.append(y[-1] + ds * math.sin(h + da / 2))
        h += da
    px, py = np.array(x), np.array(y)
    return px, py, np.concatenate([[0.0], np.cumsum(np.hypot(np.diff(px), np.diff(py)))])


def h6_run(ramp, aplan, V0=250 / 3.6, V1=120 / 3.6, R=80.0, Tp=0.4, dt=2e-3):
    """ramp: seconds from no throttle to full from the apex (0 = a step), or None = hold V1 to the end."""
    px, py, sarr = h6_path(R)
    sArc, sApex, sOut = 200.0, 200.0 + R * math.pi / 4, 200.0 + R * math.pi / 2
    drv = PreviewDriver(GT3, px, py, Tp)
    hold = speed_hold(GT3, lambda s, t: ((V0, 0.0) if math.sqrt(V1 ** 2 + 2 * aplan * max(sArc - sarr[drv.near], 0)) >= V0
                                        else (math.sqrt(V1 ** 2 + 2 * aplan * (sArc - sarr[drv.near])), -aplan)) if sarr[drv.near] < sArc else (V1, 0.0))
    st = {}

    def drive(s, t, V):
        if ramp is None or sarr[drv.near] < sApex:
            return hold(s, t, V)
        st.setdefault('t0', t)
        thr = 1.0 if ramp == 0 else min(1.0, (t - st['t0']) / ramp)
        return thr * min(GT3['FdMax'], GT3['power'] / max(s[3], 5.0)), 0.0
    out = planar_run(GT3, SETUP, [0, 0, 0, V0, 0, 0], 16.0, dt, drv, drive,
                     stop=lambda s: abs(math.atan2(s[4], s[3])) > 15 * DEG or sarr[drv.near] > sarr[-1] - 40)
    beta = err = rear = 0.0
    vapex = vexit = None
    for t, s, d, info in out:
        i = int(np.argmin((px - s[0]) ** 2 + (py - s[1]) ** 2))
        err, beta = max(err, math.hypot(px[i] - s[0], py[i] - s[1])), max(beta, abs(math.atan2(s[4], s[3])))
        if sarr[i] < sApex:
            vapex = math.hypot(s[3], s[4])
        else:
            rear = max(rear, info[2][2], info[2][3])
        if vexit is None and sarr[i] >= sOut + 100:
            vexit = math.hypot(s[3], s[4])
    return dict(spun=beta > 15 * DEG, beta=beta, err=err, rear=rear, vapex=vapex, vexit=vexit)


def h1_run(rate, R=80.0, ay0=2.0, ay_at=10.0, Tp=0.4, dt=2e-3):
    """Skidpad with the speed raised so the target ay = ay0 + rate t (feedforward); steer averaged over +/-0.25 s where ay = ay_at."""
    sol, _ = skidpad(GT3, SETUP, R, math.sqrt(ay0 * R))
    n = int(round(R * 6 * math.pi / 0.25))
    th = np.arange(n + 1) * 0.25 / R
    px, py = R * np.sin(th), R * (1 - np.cos(th))
    V0 = math.sqrt(ay0 * R)

    def target(s, t):
        a = ay0 + rate * t
        return math.sqrt(a * R), rate * R / (2 * math.sqrt(a * R))
    out = planar_run(GT3, SETUP, [0, 0, 0, V0 * math.cos(sol[1]), V0 * math.sin(sol[1]), V0 / R], (ay_at - ay0) / rate + 2.0, dt,
                     PreviewDriver(GT3, px, py, Tp), speed_hold(GT3, target))
    ts = np.array([o[0] for o in out])
    ays = np.array([o[3][1] for o in out])
    ds = np.array([o[2] for o in out])
    tc = ts[np.argmax(ays >= ay_at)]
    w = np.abs(ts - tc) <= 0.25
    return float(ds[w].mean()), float(tc)


def section10():
    P = GT3
    print('=' * 78)
    print('SECTION 10: ANSWERS TO THE BUILDER (12b); planar double track of 10.1, dt 2e-3, preview driver Tp 0.4 s, dtp 0.02 s unless stated')
    secs, px, py, y3 = lane_track()
    print(f'H9 lane change, ISO 3888-2:2011, W 2.04 m: section widths {secs[0][3]:.3f}, {secs[1][3]:.3f}, {secs[2][3]:.3f} m; centre of section 3 at y = +{y3:.4f} m (left);'
          f' body outline {BODY_FRONT:.3f} m ahead of and {BODY_REAR:.3f} m behind the CG, half width {BODY_HALFW} m; speed held; start x = -20 m')
    print('  margin = least distance from the body outline to a section edge while the body is inside that section (m; negative = a cone hit)')
    for Tp in (0.3, 0.4, 0.5):
        for Vk in (40, 50, 60, 70, 75, 80, 90):
            mg, aym, dm = h9_run(Vk / 3.6, Tp)
            k = int(np.argmin(mg))
            print(f'  Tp {Tp} s, {Vk} km/h: margins s1 {mg[0]:+.4f}, s3 {mg[1]:+.4f}, s5 {mg[2]:+.4f}; least {mg[k]:+.4f} in section {2 * k + 1} -> {"pass" if mg[k] >= 0 else "FAIL"};'
                  f' peak |ay| {aym / G:.3f} g, peak steer {dm / DEG:.3f} deg')
    lo, hi = 70.0, 90.0
    for _ in range(7):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if min(h9_run(mid / 3.6)[0]) >= 0 else (lo, mid)
    print(f'  highest passing entry speed with Tp 0.4 s (bisection on 70 to 90 km/h): {lo:.2f} to {hi:.2f} km/h')
    a, b = min(h9_run(70 / 3.6, dt=2e-3)[0]), min(h9_run(70 / 3.6, dt=1e-3)[0])
    c2 = min(h9_run(70 / 3.6, dtp=0.01)[0])
    print(f'  step checks at 70 km/h: least margin dt 2e-3 {a:+.4f}, dt 1e-3 {b:+.4f}; dtp 0.01 {c2:+.4f}')

    V0, V1 = 250 / 3.6, 120 / 3.6
    a250, a120 = brake_decel(P, V0), brake_decel(P, V1)
    Vs = np.linspace(V1, V0, 400)
    dist = float(np.trapezoid(Vs / np.array([brake_decel(P, v) for v in Vs]), Vs))
    aplan = 0.9 * a120
    print(f'H6 corner, path 200 m straight, R 80 m left through 90 deg, 200 m straight; 250 -> 120 km/h:')
    print(f'  lock-limited deceleration (bias {SETUP["brakeBias"]}) {a250:.4f} m/s^2 at 250 km/h, {a120:.4f} at 120 km/h; braking distance with it, integrated over speed, {dist:.3f} m'
          f' (with the 250 km/h value throughout: {(V0 ** 2 - V1 ** 2) / (2 * a250):.3f} m)')
    print(f'  speed target: braking curve V = sqrt(V1^2 + 2 a_plan (s_arc - s)), a_plan = 0.9 x {a120:.4f} = {aplan:.4f} m/s^2, feedforward -a_plan; curve starts {(V0 ** 2 - V1 ** 2) / (2 * aplan):.3f} m before the arc')
    for ramp in (None, 0, 1.0, 1.5, 2.0, 2.5, 3.0):
        r = h6_run(ramp, aplan)
        name = 'hold 120 km/h to the end' if ramp is None else ('full throttle step at the apex' if ramp == 0 else f'throttle ramp 0 to 1 over {ramp} s from the apex')
        vx = f'{r["vexit"] * 3.6:.2f} km/h' if r['vexit'] else 'not reached'
        print(f'  {name}: speed at the apex {r["vapex"] * 3.6:.3f} km/h; peak rear wheel grip use after the apex {r["rear"]:.4f}; peak |beta| {r["beta"] / DEG:.3f} deg;'
              f' peak path error {r["err"]:.3f} m; {"SPIN (|beta| > 15 deg)" if r["spun"] else "no spin"}; speed 100 m after the arc {vx}')

    qs = skidpad(P, SETUP, 80.0, math.sqrt(10.0 * 80.0))
    print(f'H1 skidpad R 80 m, steer where ay first reaches 10 m/s^2 (mean over +/-0.25 s) against the quasi-steady solver at ay 10 ({qs[0][0] / DEG:.5f} deg):')
    for rate in (0.5, 0.25):
        d, tcross = h1_run(rate)
        print(f'  rate {rate} m/s^2 per s: ax at ay 10 = rate R / (2 V) = {rate * 80 / (2 * math.sqrt(800)):.4f} m/s^2; steer {d / DEG:.5f} deg at t {tcross:.3f} s, {100 * (d - qs[0][0]) / qs[0][0]:+.3f} % from the solver')

    c = corner(P, 'F')
    print('settings: front static ride height that gives the manuals\' dynamic front targets at 250 km/h (springs and tyres in series, aero at reference heights as section 2):')
    krF = D['kwF'] * P['ktF'] / (D['kwF'] + P['ktF'])
    FLf, FLr, FD, aB = aero(P, SETUP, V0)
    for tgt in (0.0175, 0.035, 0.040):
        print(f'  dynamic front {tgt * 1000:.1f} mm <- static front {(tgt + FLf / 2 / krF) * 1000:.3f} mm (front drop at 250 km/h {FLf / 2 / krF * 1000:.3f} mm)')
    print('skyhook (7.5), front quarter car, linear: passive cw = mean of bump and rebound LS; c_sky for a body-only damping ratio of 0.7:')
    cw = c['mrd'] ** 2 * (c['cbl'] + c['crl']) / 2
    csky = 2 * 0.7 * math.sqrt(c['kw'] * c['ms'])
    b0, b1 = np.array([0, 0, 0, c['kt'] / c['mu']]), np.array([0, 0, 0, c['ct'] / c['mu']])
    fs = np.linspace(0.2, 40, 39801)
    for name, extra in (('passive', 0.0), (f'passive + skyhook c_sky {csky:.2f} N s/m', csky)):
        A = qc_linear_A(c, cw)
        A[2, 2] -= extra / c['ms']
        zs, fz = [], []
        for f in fs:
            w = 2 * math.pi * f
            X = np.linalg.solve(1j * w * np.eye(4) - A, b0 + 1j * w * b1)
            zs.append(abs(X[0]))
            fz.append(abs((c['kt'] + 1j * w * c['ct']) * (1 - X[1])))
        i, j = int(np.argmax(zs)), int(np.argmax(fz))
        print(f'  {name}: peak |zs/zr| {zs[i]:.6f} at {fs[i]:.3f} Hz; peak |Fz_dyn/zr| {fz[j]:.1f} N/m at {fs[j]:.3f} Hz')
    print(f'  semi-active on/off limits from the model damper slopes (wheel rate): c_min = MRd^2 cbh = {c["mrd"] ** 2 * c["cbh"]:.2f}, c_max = MRd^2 crl = {c["mrd"] ** 2 * c["crl"]:.2f} N s/m')


def main():
    print('dynamics-reference.py: WO12 reference values (teaching model, REPRESENTATIVE GT3 parameters)')
    print('numpy', np.__version__)
    print('PARAMETERS ' + json.dumps(GT3, sort_keys=False))
    print('SETUP ' + json.dumps(SETUP))
    print('DERIVED ' + json.dumps({k: round(v, 9) for k, v in D.items()}))
    section1()
    section2()
    section3()
    section67()
    section10()


if __name__ == '__main__':
    main()
