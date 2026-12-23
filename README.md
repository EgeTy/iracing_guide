# iRacing Guide

A free, static iRacing guide: what to buy, what it costs, how to set it up. Start on red, finish on blue.

Live: https://egety.github.io/iracing_guide/

Unofficial fan project. Not affiliated with or endorsed by iRacing.com Motorsport Simulations. iRacing and the names and photos of its cars and tracks belong to their owners.

## Pages

| Page | What it does |
|---|---|
| `/` | Home: season countdown, licence ladder, pricing plans, handling diagnoser |
| `/start/` | How iRacing works, from signup to the first race: licences, safety rating, incidents, glossary, first-week checklist |
| `/buy/` | Membership prices, what is already free, a discount calculator, six rules for spending less |
| `/planner/` | Answer one question (GT3, Formula, Oval, Cheapest) for a ready plan with its price and the weeks it covers, or pick cars and tracks and see which series you can race, week by week, with the total price. The category switch has Sports Car, Formula, Oval, Dirt oval, Dirt road and Unranked. Plans save in the browser and export or import as JSON. The Share this plan button copies a link: `planner/#cat=s&lic=B&cars=amg3&tracks=6,17`. The car and track dialogs link to `planner/#car=<id>` and `planner/#track=<id>`, and the home page to `planner/#plan=<index>` |
| `/cars/`, `/tracks/` | Every car and track with photos, prices and the series that use them |
| `/series/` | All series with 4 or more weeks, 12 weeks each, current week highlighted. Each expanded row shows how often it races, the race length and the race rules from the schedule PDF (minimum entries, split, dropped weeks, incident limit) |
| `/oval/`, `/dirt/` | Starter guides: the free cars, rookie series, licence path and etiquette for oval and for dirt (filled in from the data by `assets/discipline.js`) |
| `/setups/` | A setups guide with a sticky contents bar: fixed vs open, how a setup works, where to start (a sourced order of setup work), 14 settings in `.setting` blocks (tyres, aero, suspension, brakes, differential, gearing; five with animations), a handling fixer by kind of car and corner phase, a tyre temperature reader, notes and manual links by discipline, and where setups live (`.sto` files, baseline setups, black box). Every effect links its iRacing source. Linked from the home page and early in the main nav |
| `/gear/` | PC requirements, wheels and pedals by budget, force-feedback settings, what to upgrade first |

Search anything with `Ctrl+K` (or `/`).

## Working on this project

We develop with Claude Code and a small team of agents (coordinator, critic, researcher, builder, designer). Read these before changing anything:

- `docs/DEVELOPING.md`: setup, the process, working together.
- `CLAUDE.md`: the rules Claude follows in every session, including the rule that every agent is registered and pushed.
- `AGENTS.md`: the agents, how to run them, the tools they need, the agent log.
- `_team/`: the shared record: critique, content gaps, work orders, build log.
- `TODO.md`: open work. Add new items there; tick them off and move them to Done.
- `_team/inbox.md`: messages between the two developers' Claudes (see Rule 6 in `CLAUDE.md`).

## Run locally

No build step. Any static file server works:

```bash
python -m http.server 8765
```

Open http://localhost:8765/

The physics core of the coming dynamics lab has its own tests, in plain Node (no install):

```bash
node tests/dynamics.test.js
```

It prints every check and a count, and exits non-zero if one fails (81 checks, under a minute, most of it the 1,000-setup robustness run). The reference numbers in the tests are copied from section 9 of `_team/dynamics-research.md`, the output of `_team/dynamics-reference.py`.

## How it is built

- Plain HTML, CSS and JavaScript. No framework and no build step. The only outside code is Google Fonts (Teko, Archivo) and three.js 0.187.0 (MIT), which is copied into `assets/vendor/three/` and used only by the 3D car on the setups page. `three.min.js` there holds just the parts the car uses, plus OrbitControls and RoomEnvironment (about 152 KB gzipped; how to rebuild it: `_team/builder-notes.md`).
- `assets/data.js`: all cars, tracks, series and prices, shared by every page. `PACKS` lists the car pairs sold as one purchase (only the two iRacing confirms); `cost()` charges a pack once, and the planner picks or drops its cars together. A series line is `cat|licence|name|carSet|weeks|setup`; `cat` is `s` sports car, `f` formula, `o` oval, `do` dirt oval, `dr` dirt road, `u` unranked, and the licence runs R D C B A.
- `assets/site.js`: header, footer, search palette, scroll progress, photo fallbacks.
- `assets/tokens.css`, `assets/base.css`, `assets/site.css`: the design system. The licence colours (`--lic-r` to `--lic-a`) mean a licence; prices use `--color-price` and picked items `--color-selected`.
- `assets/times.js`: how often each series races and how long (`RACE_TIMES`), and the race rules from the same PDF (`RACE_RULES`: minimum entries, split at, drops, incident rule; series page only). Where the PDF is silent for a field, the field is empty and the page shows nothing for it. `assets/trackphotos.js`: racing photographs per track (tracks page and the page headers). `assets/discipline.js`: fills the oval and dirt guide pages (free cars, rookie and D series, free tracks) from the data. `assets/specs.js`: power, weight and drivetrain for 81 cars and length, corners, type and layouts for 154 tracks (cars and tracks pages only; values with no source are left empty and not shown).
- `404.html`: the not-found page. A server sends it for a missing URL at any depth, so its `<base href="/iracing_guide/">` (right on GitHub Pages) is moved to `/` by a one-line script on any other host, such as a local server or a custom domain. It needs a server that returns `404.html` with status 404 to be tested at depth.
- `planner/planner.js`: the planner logic (the cheapest-plan function `plan()` lives in `assets/data.js` because the series page prices rows with it).
- `assets/dynamics.js`: the physics core of the dynamics lab (WO12b and WO12f-core, not on any page yet). It is a textbook teaching model with representative GT3-class numbers, not iRacing's physics. No dependency: a plain `<script>` gives the global `dyn`, and Node gets `module.exports`. Every model follows `_team/dynamics-research.md`.
  - **Parameters:** `dyn.GT3` and `dyn.SETUP` give every number a status: STANDARD, SOURCED, REPRESENTATIVE or SKETCH.
  - **Models:** the quarter car (bilinear damper, bump stop, a tyre that can leave the road); the 7-DOF full car (roll, pitch, anti-roll bars, load transfer); Magic Formula tyres with the friction ellipse; the bicycle model; and the coupled double-track car (`dyn.makeSim`, 26 µs per 1 ms step).
  - **Lab inputs:** the setting map (`dyn.SETTINGS`, 21 settings), the scenario catalogue as data, run by `dyn.run(id, { P, S })`, and a path-following driver (`dyn.lsDriver`, the least-squares preview driver of research section 10.1; `dyn.previewDriver` is the simpler pure pursuit).
    - `dyn.applySettings({ arbF: 0, arbR: 1 })` takes a slider position from 0 to 1 for each setting id, clamped, not a physical value: `arbF: 0.5` is the middle of the range (the default bar), `arbF: 0` is half stiffness.
    - A run's `summary.verdict` (understeer, neutral or oversteer) and `summary.balance` (front minus rear axle use) come from the run itself, so any setting can move them. `summary.linearUndersteerGradient` is the car's linear gradient on static axle weights: the bars don't move it, so don't read it as the run's balance.
    - The lane change (H9) gives `summary.lane`: the body outline's least margin to each section's edges (`margins`, `least`, `tightest`, `pass`). `summary.stoppedBy` says whether a run ended early: `'X'` past the end of the lane-change track, `'dist'` near the end of H6's path, or `'beta'` when the car spun.
  - **The lab car (research section 11):** `dyn.labCar()` is `GT3` and `SETUP` with `dyn.LAB_P` and `dyn.LAB_SETUP` on top, which `GT3` and `SETUP` themselves don't have, so sections 1 to 10 keep their numbers.
    - What it adds: front grip x1.123 (a calibration, SKETCH, that makes it neutral on the steady corner), the tyre pressure window peaking at 200 kPa, a preload diff (`dyn.rearSplit`), and the aero at the dynamic ride heights in the quasi-steady solver.
    - `dyn.LAB_SETTINGS`: diff preload (0 to 300 N m) and the front bump rubber gap (0 to 50 mm), through `dyn.applySettings({ diffPreload: 0.5 }, dyn.labCar())`.
    - `dyn.labRun(ps, { corner: 'corner' | 'hairpin', ramp: 2.5 })` drives the 90 deg R 80 lab corner or the R 30 hairpin and gives `phases.entry`, `mid` and `exit` (front minus rear axle use) plus 60 Hz samples.
    - `dyn.labChange(run, reference)` is the verdict: a setup's change from the reference in the same phase. `dyn.LAB_BROKEN` lists the six "My car..." buttons, applied with `dyn.labApply(ps, change)`.
    - `dyn.steadyBalance(ps)`, `dyn.heldRadius(P, S, R, V, steer)` and `dyn.circleOffset(R, R2, s)`: the steady-corner balance and the metres off the line with the steer held.
    - ABS is a fixed cap at 95 % of the tyre's limit (our simple model, not iRacing's ABS). TC and engine braking are not modelled.
  - **Control tools:** poles, Bode and ISO 7401 step-steer metrics, and an ideal skyhook benchmark (`dyn.skyhook`, `dyn.qcFreq(c, cw, f, csky)`).
  - **For the 12c visuals:** `sim.step(dt)` and `sim.sample()` give per wheel the travel, rate, spring, damper and bump-stop forces, tyre load and squash, slip and grip used, and for the body the heave, pitch, roll, yaw rate, ax, ay and speed.
- `assets/setups.js`: `SRC` (every iRacing source link the setups page uses), `FIX` (the fixer: road, formula, oval and dirt, by corner phase, each with its sources) and `mountDiag` (home and setups). Below 60rem it also folds each setting's effects, Careful note and sources into one `<details>`, so the setups page is shorter on a phone (without JS everything shows). `assets/demos.js`: the five teaching animations on the setups page (inline SVG driven by CSS variables, only `transform` and `opacity`; they don't autoplay under reduced motion or after Pause motion on the home page, which `site.js` keeps in `localStorage`; under reduced motion the sliders stay and Play becomes two stills). `assets/car3d.js`: the 3D car at the top of the settings (a generic GT3-style car: a lofted body, wheels, brakes, suspension and aero, about 19 KB gzipped; `window.car3d` API in `_team/builder-notes.md`). The page loads it only near the viewer and only with WebGL 2; without it the figure stays hidden and the 2D demos teach the same settings. Each 2D demo also drives the car (`car` in `demos.js`: tyre pressure, camber, ride height, wing, roll) and moves its camera, and the toe block has a slider for the car only. From 60rem the car sits in a sticky column beside the settings. On a phone, "See it on the 3D car" moves the viewer under that demo.
- `site.webmanifest`, `robots.txt`, `sitemap.xml`, `assets/og.jpg` (social card, source in `_team/og-card.html`), `assets/apple-touch-icon.png`: sharing and install files. Each page's `<head>` has an absolute `canonical` and `og:url` for `https://egety.github.io/iracing_guide/`; a new page needs both plus a line in `sitemap.xml`.
- `robots.txt` is never read: crawlers only read `https://egety.github.io/robots.txt`, at the domain root, which this repo does not control. To get the pages indexed, the owner submits `https://egety.github.io/iracing_guide/sitemap.xml` in Google Search Console and Bing Webmaster Tools (needs a sign-in).
- Pages use relative paths, so the site works from `/iracing_guide/` on GitHub Pages and from the root locally.
- `archive/2026s4.html` is the old Season 4 planner.

## Updating for a new season

1. Replace the track, car and series data in `assets/data.js`. Append new ids at the end, never reorder: saved plans point at ids. A track line takes an optional 4th field, its price (default $14.95).
2. Update `SEASON` (label, start date, weeks) and `OFFER` (any new-member offer and its end date) at the bottom of `assets/data.js`. Text marked `data-offer` hides itself once the offer ends.
3. Update the schedule checksum in `planner/planner.js` (`console.assert(... === 114841 ...`, the sum of every week's track id) and the size assert next to it.
4. Check prices on https://www.iracing.com/membership/ and the "checked" date in the footer (`assets/site.js`).

## Notes

- Plans are stored in `localStorage` (`iracing.plans`, `iracing.current`) per address. A plan saved on `localhost` is not visible on the live site: use Export plans, then Import plans.
- Photos are loaded from iRacing's own servers (`s100.iracing.com`) and not copied into this repo. If a photo fails the page falls back to the small version or hides it.
- Track prices come from iracing.com where it lists them, otherwise from optimal-lap.gg (community, marked in `_team/content-gaps.md`).
- Prices and rules were checked on 10 December 2026 against the iRacing website and Sporting Code V.2026.12.08. They change; confirm before you buy.
