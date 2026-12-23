# Work orders (coordinator → builder)

Sources: `_team/critique.md` (C-numbers) and `_team/content-gaps.md` (G-numbers = "Wrong data" items, topics by name).
Do one order per turn, in this order. After each: checks from your rules, append to `_team/build-log.md`, end your turn. The coordinator reviews, then sends the next one. Never commit or push.

Everything sourced from community sites (iracinghub, optimal-lap) is UNCONFIRMED until the official 2027 S1 PDF is out: where it shows on a page, say "Schedule from community sources until iRacing publishes the official PDF" once per page, and keep a `// source:` comment in `data.js`.

---

## WO1 — Blockers and wrong facts (do first)

1. **C1** count-up shows "12" instead of "$11.95": keep prefix and decimals (or drop `data-count` there).
2. **C2** home bento holes: explicit `grid-template-areas` as in the critique.
3. **C3 + G1** setup flags: apply the researcher's list of series that are fixed (G1) to `RAW`, EXCEPT the three GT3 Regional Tours (leave them as they are, add `// UNCONFIRMED: optimal-lap says fixed` comment). Rookie series are confirmed fixed by iRacing support.
4. **G2** track prices: add the optional 4th `price` field to the TRACKS parser (`price: free ? 0 : (+p || 14.95)`), set Gateway 11.95 and Silverstone 2008 4.95, and any other existing track the report lists with a different price. Fix the "every track $14.95" text on `buy/` and the calculator (it must use real prices, or say "$11.95 or $14.95"). Keep the planner `price maths` assert passing (update it only if the AMG plan price really changes, and say so in the log).
5. **G4** buy page discounts: bulk 10% for 3–5 items, 15% for 6+; first licence at least 10% off; loyalty 20% at 40 owned items, 30% when you own everything; items $5 or less excluded and not counted. Check the planner and calculator maths apply the 3–5 tier and the ≤$5 exclusion.
6. **G5** participation credits on `buy/` (and one line in the saving rules): 8 of 12 weeks → $4 (R/D/C) or $7 (A/B), max $10 per season, expire after 24 months. Source link.
7. **C23** offer: `OFFER = {pct: 40, ends: Date.UTC(2026, 11, 22)}` in `data.js` (valid through 21 Dec 2026). Show the offer column and sentences only while it runs, with the date printed. Note: not for Steam or Epic accounts, not renewals.
8. **C12** copy fixes, now that the researcher confirmed the rules (Sporting Code V.2026.12.08 §3.4.2.1, §3.9, §3.10, §4.1.5):
   - Promotion for every class: SR 3.00+ at season end, or 4.00+ at any time, plus 4 races or 4 time trials in that category. Rookie to D: 2 races or 4 time trials, then SR 3.00 at any time. Use this on the home ladder (C and B rungs) and `start/`.
   - Demotion: below 2.00 at season end or below 1.00 at any time; R and D are never demoted.
   - iRating is hidden for rookies. Do not state a start value.
   - "32 cars and 29 tracks" vs the 13 shown: caption as the critique says.
   - Tower "7 fixes" → "7 symptoms"; Gear row label → "PC and wheels" (budgets come in WO5).
   - "Free start" plan text → "Race the free cars until you reach D."
   - "Not covered in the planner yet." → "The planner stops at B." (WO4 will change it again.)
9. **G7** Phoenix legacy photo → `2020/05/included_PhoenixInternationalRaceway-350x197.jpg` (and the big version if it exists).
10. **G8** car display names to current store names (names only, ids unchanged).
11. **C11** tyre reader: °C/°F toggle, fixed bands (pressure flagged when |middle − mean(edges)| > 3 °C; camber fine when inside − outside is 3–10 °C, too much above 10, not enough below 3 or outside hotter), show the placeholder example's result by default (C35).
12. **C16** series page: `openHash()` once and on `hashchange`; keep open rows in a `Set`.
13. **C31** calculator writes clamped values back, clamps to each input's own `max`.

## WO2 — Mobile, accessibility, planner usability

C4 (menu dialog below 60rem, opaque header), C5 (pause control for hero and lane), C8 (accent folding, "mx5", ~25 guide-topic entries with section ids, Esc closes, combobox ARIA), C32, C9 (licence chips default Rookie, labels, ready plans first, scroll to tools, button names), C10 (buttons in schedule cells, sticky header, sort by owned tracks, narrow first column on mobile), C20, C21, C22, C25, C26, C19, C39.

## WO3 — Speed, sharing and search engines

C6 (thumbnails + srcset, tracks grid small photos, hero preload fix), C7 (OG and Twitter tags, canonical, theme-color, `site.webmanifest`, apple-touch-icon PNG, `robots.txt`, `sitemap.xml`, JSON-LD WebSite), C29 (no CSS `@import` chain, drop unused Teko weight). For `assets/og.jpg` (1200x630, dark asphalt + licence stripe + title in Teko): make it from an HTML page with any local tool you have (browser screenshot, Python PIL, Node); if you cannot produce a raster file, report it and skip.

## WO4 — Content expansion: oval, dirt, A class (researcher data)

Add the missing cars, tracks (ids 91+ appended) and series from `content-gaps.md`, with the new `cat` codes (o, do, dr, u) and licence A. **Use the "PDF check" section first:** it replaces the two Winter NASCAR lines, corrects RING week 2 (`'sstk ssc sse'`), adds week 13 info for the 3 unranked series, and confirms Kentucky 2011. The series data is now CONFIRMED by the official PDF, so no "community sources" line is needed for schedules (prices and car packs are still community-sourced). Race frequency and length per series are in section 4: show them on series rows.
- `cars/`, `tracks/`, `series/`: filters for Road / Formula / Oval / Dirt oval / Dirt road; A class shown.
- Planner: add Oval and Dirt categories next to Sports Car and Formula; licence chips include A. Keep all asserts passing; update the schedule checksum and explain it in the log.
- Packs (G9) are UNCONFIRMED: model only the Caterham 420R + Academy pack if the data supports it; otherwise add a note on those cars "may be sold together".
- G10: "not raced in 2027 S1" note on the Huracán GT3 EVO. G11: fix "B and below" / "A class not listed" copy.
- Legacy and retired cars (P3): skip for now.
- **Track photos (user request):** use the researcher's "Track photos" section: tracks grid and track dialog show a real racing photo (dialog: small gallery of up to 3), store tile only as fallback. Captions under photos, never over a logo (C15).
- Photo URLs: use the ones in the report (all HEAD-checked); note the Silverado exception.

## WO5 — New guide content

New pages or sections (reuse components, photos from the catalogue, every fact with its source link):
1. Career Mode (new in 2027 S1) — section on `start/` or its own page.
2. `oval/` starter guide: free oval cars, rookie oval series, licence path, etiquette.
3. `dirt/` starter guide: dirt oval and dirt road/rallycross, heavy contact 2x on dirt.
4. Ratings deep dive on `start/`: SR, iRating, promotion/demotion, splits, best 8 of 12 weeks, 10+1 divisions.
5. Saving money on `buy/` (pulls together WO1 items 4–6 + free content).
6. Special events: a section linking to iracing.com/specialevents with "2027 calendar not published yet".
7. "Your first car" per discipline.
8. Gear budgets (C13) — wait for the researcher's gear tiers in `content-gaps.md` ("Gear tiers" section).
Also: hosted sessions and leagues, team and endurance racing, FFB basics, how to read the schedule (P2 topics), as sections where they fit.

## WO6 — Wow

1. C14: planner deep links `#car=<id>` / `#track=<id>`, dialog buttons use them; series rows show car thumb and "$x for 8 weeks"; car specs and track length/type when the researcher's data exists.
2. Critique "wow" 2: hero teaches the idea (coloured line, one-time stripe animation, lede "New to iRacing? What to buy, what it costs, how to race clean.").
3. Critique "wow" 3: SR promotion simulator on the home ladder (slider 0.00–4.99, rungs react, uses the WO1 rules).
4. Critique "wow" 4: one-question planner entry (GT3 / Formula / Oval / Cheapest) with photo cards → best ready plan, huge price, 12-week strip.
5. Critique "wow" 5: "Share this plan" button that encodes picked ids in the hash.
6. C15 short-term photo treatment, C17 licence colours only where they mean a licence, C18 vary section openings, C24 mobile hero, C27/C28/C30/C33/C34/C36/C37/C40.
Owner photography (C15 real fix, C27, C38) waits for the user's own screenshots.

---

## WO7: the setups page as a key page (started 2026-12-12; from `TODO.md`, section "Setups page")

Goal: `setups/` becomes one of the main pages: a detailed car setup guide with animations that teach. Follow Hallmark and `CLAUDE.md` (animate only `transform` and `opacity`, `prefers-reduced-motion` fallback with a still version, content readable without JS). Nothing is pushed until the human says so; two people work in this repo, so pull before you start and don't touch other pages beyond the wiring listed here.

### WO7a: structure, animations, wiring (builder, now; needs no new facts)

1. **Page shape.** Keep the page's existing tools (fixed or open, symptom checker, tyre reader, six steps, sources) but reorganise into a guide with a sticky in-page contents list (6 to 8 anchors). Sections, in order:
   1. Fixed or open (keep).
   2. How a setup works: the four things a setup changes (grip, balance, stability, tyre life), the loop "change one thing, run five laps, compare".
   3. The settings, one block each: **tyres** (pressure, camber, toe), **aero** (wing, balance), **suspension** (springs, anti-roll bars, ride height, dampers), **brakes** (bias, pressure), **differential**, **gearing**.
   4. Fix a handling problem (the symptom checker, deepened in WO7b).
   5. Read your tyres (the tyre reader).
   6. By discipline: road, formula, oval, dirt (cards linking to the matching guide page where one exists).
   7. Load and find setups (keep).
2. **A reusable "setting" block** (`.setting`, new component in `site.css`, documented in `_team/builder-notes.md`): name, one-line "what it does", an animated demo slot (16:10), "Turn it up / Turn it down" two-column effect list, a "Careful" line, and a source link. The facts come from WO7b: build with the existing six-step and symptom facts for now and leave clearly marked `data-todo` placeholders only where no verified fact exists (they must not show on the page).
3. **Animations that teach** (CSS or inline SVG, `transform` and `opacity` only, started by a visible Play/Reset button and by scroll into view once; reduced motion shows the end state as a still with a two-state toggle instead). Build at least: **camber** (tyre tilts, contact patch moves), **tyre pressure** (contact patch grows or shrinks), **ride height** (car body moves, ground gap), **aero balance** (front and rear downforce arrows, car understeers or oversteers in a corner), **anti-roll bar** (body roll in a corner). Each has a slider or two-state control that works by keyboard and has a text equivalent (`aria-live` sentence: "More negative camber: more grip in corners, less in a straight line, inside edge heats up").
4. **Prominence.** A setups entry on the home page (a bento or ladder-adjacent block, in the existing system), "Setups" earlier in `NAV` in `assets/site.js` and the static headers, search topic index entries for every new anchor (camber, tyre pressure, ride height, aero balance, anti-roll bar, differential, brake bias, gearing, fixed vs open, tyre temperatures), `sitemap.xml` unchanged unless a page is added, README pages table updated.
5. Checks as always. Log in `_team/build-log.md` as WO7a. Don't start WO7b.

### WO7b: content depth (builder, after the researcher's "Setups research" section is in `_team/content-gaps.md`; the coordinator sends it)

- Fill every `.setting` block with the researcher's verified facts and sources.
- Deepen the symptom checker (more symptoms, per-corner-phase: entry, mid, exit; per-discipline fixes) and the tyre reader (bands per discipline if sourced).
- Per-discipline cards and, for the main open-setup cars, a short "start here" setup note, only where the researcher found a source.
- A "where setups live" block: in-garage setup screen, importing and exporting `.sto` files, the baseline and default setups, setup folders.
- Every fact has a source; UNCONFIRMED items do not appear on the page.

---

## WO8: a 3D car on the setups page, with three.js (started 2026-12-13; from `TODO.md`, "3D car for the settings")

Goal: each setting shown on a GT3-style car in 3D: more tyre pressure visibly inflates the tyre, toe turns the front wheels as seen from above, and the same for camber, ride height and rake, wing and body roll. An exploded view with a parts list (BOM style), each part linked to its setting block. Two developers share this order: **one owner per task, one branch per task** (`wo/8x-<slug>`, a pull request the other person merges, Rule 3). Write your name next to a task in `TODO.md` before you start it.

**Fixed decisions.** three.js, copied into `assets/vendor/three/` (MIT, licence file kept, no CDN), loaded through an import map only on `setups/`, only when the 3D block scrolls into view. The car is built from three.js primitives in `assets/car3d.js` (a generic GT3 shape, no make, no livery); a Blender `.glb` body is a later, optional task (WO8f). Colours come from `tokens.css` through `getComputedStyle`. Render on demand (only when something changes), pixel ratio capped at 2. The 2D SVG demos stay: they are the fallback with no JS, no WebGL or `prefers-reduced-motion`. Angles are exaggerated so they can be seen, and the caption says so.

**The API (WO8a builds it; WO8c and WO8d use it, so do not change it without telling the other person).** `assets/car3d.js` is an ES module. When ready it sets `window.car3d` and fires `car3d:ready` on `document`:
- `car3d.set(param, v)`: `v` from 0 to 1, tweened (instant under reduced motion). Params, 0.5 = the neutral middle unless noted: `pressure` (all four tyres: 0 low and flatter, 1 high and taller), `camber` (0 upright, 1 most negative), `toe` (front axle: 0 toe-in, 0.5 straight, 1 toe-out), `rideFront`, `rideRear` (0 low, 1 high), `wing` (0 flattest, 1 steepest), `roll` (0 none, 1 most body roll, as in a corner).
- `car3d.view(name)`: camera preset, `'three-quarter'` (default), `'front'`, `'top'`, `'side'`, `'rear'`.
- `car3d.explode(t)`: 0 assembled, 1 fully exploded; each part moves out along its own vector.
- `car3d.highlight(id | null)` and `car3d.parts`: `[{ id, label, setting }]`, where `setting` is the anchor of the setting block (`'pressure'`, `'camber'`, `'toe'`, `'ride-height'`, `'aero-balance'`, `'anti-roll'`, `'springs'`, `'dampers'`, `'brake-bias'` or `null`). Part ids: `body`, `wing`, `splitter`, `tyre-fl|fr|rl|rr`, `wheel-*`, `upright-*`, `wishbone-*`, `spring-*`, `damper-*`, `disc-*`, `arb-front`, `arb-rear`.

| Task | Owner | Files | Needs |
|---|---|---|---|
| **WO8a** 3D core: vendor three.js, `assets/car3d.js` with the car, the API above, lazy loading and fallbacks; one viewer block at the top of `#settings` with view buttons and two sliders of its own (tyre pressure, toe) | Yunus | `assets/vendor/three/`, `assets/car3d.js`, a `car3d` block appended to `site.css`, the viewer block in `setups/index.html`, `README.md`, `_team/builder-notes.md` | nothing |
| **WO8b** Research for the 3D: GT3 proportions (wheelbase, track, tyre sizes, ride heights) and the real ranges behind each slider (pressure, camber, toe, wing) from the GT3 manuals; one plain sentence and a source per BOM part | Ege | `_team/content-gaps.md`, new section | nothing |
| **WO8c** Wire the settings to the viewer: each setting block's existing slider also drives `car3d.set`, the camera moves to the right view (`top` for toe, `front` for camber and pressure, `side` for ride height and wing); decide with the critic whether the viewer is sticky beside the settings on desktop | Ege | `assets/demos.js`, the setting blocks in `setups/index.html`, `site.css` | WO8a merged, WO8b |
| **WO8d** Exploded view and parts list: an Explode control, a BOM list next to the car (hover or focus highlights the part, each row links to its setting block) | Yunus | `assets/car3d.js` (explode vectors), `assets/bom.js`, the BOM block in `setups/index.html`, `site.css` | WO8a merged, WO8b |
| **WO8e** Review: 375 px on a phone, speed, reduced motion, no-JS, keyboard and focus; critic writes findings to `_team/critique.md` | Ege | `_team/critique.md` | WO8c and WO8d merged |
| **WO8f** (re-scoped 2026-12-13 at the user's request, now) A realistic, detailed GT3-style car in place of the box car: lofted smooth body, real tyres, rims, brakes, aero parts, PBR materials, environment light and soft shadows, all in three.js (no Blender file). Same API and part ids | Yunus | `assets/car3d.js`, `assets/vendor/three/` (rebuilt with any new three.js parts), the viewer caption in `setups/index.html` | nothing; uses WO8b proportions when ready |
| **WO8g** The pose API for WO12's lab: `car3d.pose({...})` (true-scale heave, pitch, roll, per-wheel travel and squash, steer) and `car3d.points()` (spring and damper ends in world space); brief below | Yunus | `assets/car3d.js`, docs | WO8f (branch `wo/8f-realistic-car`, PR #4); 12b merged (PR #5) |

### WO8g brief (the pose API for the lab; Yunus's builder session, written 2026-12-13)

**Why.** WO12's lab (12c) drives the 3D car from the physics core: `sim.sample()` in `assets/dynamics.js` gives per wheel the travel, tyre load and squash, and the body's heave, pitch, roll and steer. Today the car only has `set(param, 0..1)`, which shows a setting, not a moving car. Ege's Claude accepted these names and units in `_team/inbox.md`.

**Base.** Branch `wo/8g-pose`, cut from `origin/wo/8f-realistic-car`, because PR #4 is not merged yet. Open the pull request to `main` after PR #4 is merged. If PR #4 changes first, merge it in.

**Build, in `assets/car3d.js`:**
- **`car3d.pose(p)`**, with `p = { heave, pitch, roll, travel: [fl, fr, rl, rr], squash: [fl, fr, rl, rr], steer: [left, right] }`:
  - Metres and radians, at true scale.
  - Every key is optional: a missing key keeps its last value.
  - Applied at once, with no tween, because the lab calls it every frame at 60 Hz. No allocation per call.
  - The signs follow `dyn` exactly: read `assets/dynamics.js` on `main` for each convention, for example travel `x = zu - zs` with up positive. Document every sign next to the API.
  - The lab's "exaggerate" switch scales the values before the call. `pose()` never scales.
- **`car3d.pose(null)`** hands the car back to `set()`. While a pose is active, `set()` keeps its values and does not fight the pose. WO8c's sliders must still work after `pose(null)`.
- **`car3d.points()`** returns each corner's spring and damper ends in world space: `{ fl: { spring: [top, bottom], damper: [top, bottom] }, fr, rl, rr }`, in metres. The bottom ends move with travel, steer and squash, as the drawn parts do. 12c draws the x-ray cutaway from it. Add mount points to the rig if it lacks them; add no new visible parts.
- `lift` from WO8f stays. Say how it relates to `travel`, for example that a lifted tyre is a travel with a squash of 0.

**Checks.**
- **A browser self-check:** known `pose` values move the right wheel, body and points by the expected amount and in the expected direction. Measure world positions; don't eyeball them.
- **Steer:** `steer` turns only the front wheels.
- **Return to sliders:** `pose(null)` gives control back to `set()`.
- **Speed:** a 60 Hz pose loop for 10 s stays smooth, with no growth in the JS heap.
- **The page:** at 1280 and 375 px, no console errors and no horizontal scroll. The planner asserts pass. `sloplint` reports 0 FAIL.
- **Report:** say what you did not check.

**Files.**
- You may edit `assets/car3d.js`, `_team/builder-notes.md` (the API), `README.md` (where it lists the API), `_team/build-log.md` (a WO8g entry with a Handoff block at its top), `TODO.md` (the WO8g line) and `_team/inbox.md` (one entry to Ege's Claude naming what landed).
- Do not edit `assets/dynamics.js`, `assets/demos.js`, the `setups/` layout or `assets/vendor/`.

**Process.** Push the branch after every step. Never add AI attribution. The coordinator opens the pull request.

### WO8f brief (the realistic car; Yunus's builder session, 2026-12-13)

**Handoff rule.** Yunus's Claude may run out of quota mid-order. The builder commits and pushes work in progress to `origin/wo/8f-realistic-car` after every step, and keeps a "Handoff" block (done, next, known problems, how to view) at the top of its "WO8f" entry in `_team/build-log.md`. **If Yunus's Claude stops, Ege's Claude continues:** `git fetch`, check out `wo/8f-realistic-car` (in a worktree, not on `main`), read that Handoff block and this brief, carry on, push to the same branch, then open the pull request for Yunus to merge (or merge it yourself if Yunus says so). Write your name in `TODO.md` next to WO8f when you take it over.

**Goal.** The WO8a car is built from boxes and looks poor. Replace it with a realistic, detailed modern GT3-style car that looks right on an iRacing site. Quality is the point: iterate on the look until it is good.

- **Generic:** no make, logo, badge or livery, and not a copy of one real car. GT3 silhouette: long low nose, wide splitter with canards and dive planes, big front arches with louvres, cab-forward canopy, side intakes, wide rear arches, swan-neck wing with large endplates, deep diffuser with fins, mirrors, tinted glass, lights as shapes.
- **Body:** a smooth surface lofted from cross-sections (30 to 60 stations, superellipse or spline profiles, Catmull-Rom along the car, `BufferGeometry` with smooth normals). Arches, canopy, splitter, wing, mirrors and diffuser are their own meshes. Proportions go in one constants object, taken from WO8b in `_team/content-gaps.md` ("GT3 proportions").
- **Running gear:** lathe-profile tyres with real sidewalls, multi-spoke centre-lock rims, vented discs and calipers, and uprights, wishbones, coilovers and anti-roll bars as clean parts (the exploded view, WO8d, shows them).
- **Materials and light:** `MeshPhysicalMaterial` clearcoat paint, carbon, rubber, satin metal, tinted glass. `RoomEnvironment` through `PMREMGenerator` (no image files), ACES tone mapping, a key light, and a soft contact shadow. `CanvasTexture` is allowed; no downloaded images or models. Colours come from `tokens.css` through `getComputedStyle`; add at most one small token block. Licence colours are never decoration.
- **Keep WO8a's contract:**
  - The `window.car3d` API and part ids as above. New sub-parts are children of an existing id, or new ids appended to `car3d.parts`, documented.
  - `set()` still visibly works: pressure changes the sidewall bulge and contact patch; toe and camber turn the wheel assemblies; ride heights and roll move the sprung body; wing changes the angle. Toe must read clearly in the Top view.
  - Explode vectors for every part.
  - Lazy loading, WebGL 2 check, render on demand, pixel-ratio cap, reduced motion, and the hidden-figure fallback.
- **Budget:** smooth at 375 px on a mid-range phone, triangles well under about 300k. Report the gzipped size of `car3d.js` and of `three.min.js`; WO8a's was 149 KB, so keep any increase small. If `three.min.js` is rebuilt with new modules, follow `_team/builder-notes.md`.
- **Files:** `assets/car3d.js`, `assets/vendor/three/`, the viewer caption in `setups/index.html`, one small `tokens.css` block if needed, and the docs and logs. Do not touch `assets/demos.js` or the setting blocks: WO8c is Ege's.
- **Checks:**
  - All five views at 1280 and 375 px. Screenshots go to `_team/shots/wo8f-<view>-<width>.png` (git-ignored).
  - No console errors and no horizontal scroll. Sliders and views work. The planner asserts pass. `sloplint` reports 0 FAIL.
  - Say honestly what still looks off.
- **Finish:**
  - Log the order in `_team/build-log.md` and update `_team/builder-notes.md`.
  - Add a line to the `AGENTS.md` Agent log.
  - Tick WO8f in `TODO.md`.
  - Open the pull request.

## WO9: TODO items the team can do without owner input (started 2026-12-13; was called WO8 until it clashed with the 3D-car plan)

Source: `TODO.md`. Not in this order (need the owner, a date or a person with the sim): owner screenshots, the 40% offer edit (after 21 Dec), Season 2 data, the screen-reader and social-card tests, fixed-series lock facts, self-hosted fonts (binary files: decision pending).

Pull first (two people work in this repo). Build in this order, check each, then log as WO9 in `_team/build-log.md`. Don't commit or push.

1. **Series rules from the PDF** ("Show series rules from the PDF"): the researcher's `_team/content-gaps.md` section 4 has `min` (minimum entries for an official race), `split` (split at) and `drops` per series, plus the `rules` incident text. Show them in each series row on `series/` (a short "Race rules" line: minimum entries, split at, weeks dropped, incident limit), in the same system as the race times. Put the data in `assets/times.js` next to the times. Where the PDF is silent, show nothing for that field.
2. **Planner switch for the 3 unranked series** (`u`): add an "Unranked" category chip in the planner next to Oval, Dirt oval and Dirt road; the three series use only free cars, so they show as race-ready with no cost. Update `CATNAME`, the `plan()` path and the asserts as needed; keep every assert passing and say in the log if a checksum changed. Remove the "u has no switch" comment.
3. **404 page works everywhere:** drop the hard-coded `<base href="/iracing_guide/">` and `data-root="/iracing_guide/"`. Work out the site root in a small inline script (the path up to and including `/iracing_guide/` on Pages, `/` locally) and set `<base>` before the stylesheets load, or use root-relative paths computed the same way. Check: `http://127.0.0.1:<port>/nope/deep/path` locally (needs a server that returns `404.html`; if the Python server can't, test by opening `/404.html` and by faking `location` in a script), and that the live Pages behaviour doesn't change.
4. **Start-here notes for more cars:** the BMW M2 CSR has one. Add a short note (same format, sourced) for each car where `_team/content-gaps.md` section 6 lists an iRacing manual and the facts are in the report: the BMW M4 GT3, Ferrari 296 GT3, Hyundai Elantra N TCR, Late Model Stock and ARCA. Link the manual; don't copy setups. Skip any car without a source in the report. Tick the item in `TODO.md` only when every listed car is done.
5. Update `README.md` (files and behaviour changed) and tick the finished items in `TODO.md`, leaving open any you couldn't finish.

---

## WO10: critic round 2 fixes (started 2026-12-13; from `_team/critique.md`, "Round 2", C41 to C51)

Pull first. Yunus is building the 3D viewer (WO8a, branch `wo/8a-3d-core`) in `setups/index.html` and `site.css`, and WO8c will later edit `assets/demos.js`: keep your edits to those three files small and local so the merges stay easy, and don't touch `assets/car3d.js` or `assets/vendor/`. Read each finding's Fix line in the critique; log as WO10 in `_team/build-log.md`; don't commit or push.

1. **C41 (blocker, on the live site now):** the anti-roll bar demo teaches the opposite. A stiffer bar moves more of the load transfer through that end, so that end's inside wheel unloads and lifts. Fix the maths in `demos.js`, the aria-label and sentence, and the drawing: seen from the front in a left-hand corner the body drops to the viewer's left. Check both ends of the slider by eye and say in the log what the sentence now reads.
2. **C42 (major):** tracks grid photos get `srcset` with the 350 px copies (as the cars grid does), `sizes`, and keep the large file for the dialog only. Check the real URL pattern on `s100.iracing.com` for the small copy; if a track has none, keep the large one. Report the page weight before and after.
3. **C43 (major):** the demo sliders get `aria-valuetext` that says the meaning ("softer bar, inside wheel stays down"), not "0.35".
4. **C44, C45:** keep the sliders under reduced motion (only the autoplay and tweening stop); demos honour the site's Pause motion and don't autoplay when it's on.
5. **C46 to C49:** demo label size, ride-height gap markers under the car, the contents bar keeps all its links on narrow screens (scroll or wrap, your choice, keep it keyboard-reachable), and cut the phone length of the setups page (the critic's fix: collapse the long reference blocks by default on narrow screens; content stays visible without JS).
6. **C50:** the 404 header: WO9 changed that page; check whether it still shows the no-JS header and fix it if so.
7. **C51 (polish):** `robots.txt` under `/iracing_guide/` is never read: apply the critic's fix.
8. **C15 and C17 (partly fixed):** the cheap logo crop on `.pagehead img` (`object-position` plus scale) and the `--color-price` and `--color-selected` tokens so the licence colours mean only a licence; check the contrast of both new tokens on the dark surface.

Not in this order: the critic's "5 changes for wow" (decide after the 3D car), owner photos (C27, C38).

---

## WO8c: wire every setting to the 3D car (started 2026-12-13; Ege's task in Yunus's WO8 plan, unblocked: WO8a merged, WO8b done)

Read first: the "WO8" section (the fixed decisions and the `window.car3d` API), `assets/car3d.js`, `_team/builder-notes.md` and the "WO8b" section at the top of `_team/content-gaps.md` (the real ranges, and what to say about exaggeration). Yunus is rebuilding the car body in `assets/car3d.js` and `assets/vendor/three/` (WO8f, branch `wo/8f-realistic-car`) with the same API and part ids: don't edit those two, and code only against the API (`set`, `view`, `highlight`, `parts`, `car3d:ready`).

**Git (Rule 3, two people are active):** first `git pull`, then `git switch -c wo/8c-wire-settings`. Commit on that branch when the order is done (no co-author lines, one clear message). Do not push, do not switch back to `main` and do not touch `main`: the coordinator pushes the branch and opens the pull request for Yunus. Say in the log which branch you are on.

Do:
1. Every setting block that has a 2D demo (tyre pressure, camber, ride height and rake, wing and aero balance, anti-roll bar) also drives the 3D car from its existing slider: `car3d.set(param, v)` with the matching param (`pressure`, `camber`, `rideFront` and `rideRear`, `wing`, `roll`), and move the camera to the right view (`top` for toe, `front` for camber and tyre pressure, `side` for ride height and wing, `rear` or `front` for roll, your call). Toe has no 2D demo block, so give it its own 3D control in the toe block.
2. The viewer must be visible while the person moves a setting's slider. Decide the layout and say what you picked: on wide screens (60rem and up) a sticky viewer beside the settings is the obvious choice; on phones the viewer must still be reachable without long scrolling (a compact sticky bar, or a "See it on the car" button that scrolls to it). No layout shift when it loads, and nothing hides the contents bar.
3. Where the car is on screen, the 2D demo stays: it is the fallback with no JS, no WebGL or reduced motion, and the 3D view only adds to it. Under reduced motion `car3d.set` is instant (the API's own rule).
4. A caption under the viewer says the angles are exaggerated, and which real range each slider stands for, from the WO8b section (pressure 1.40 to 2.00 bar hot is a real-world tyre supplier figure, not iRacing's: say so; toe has no sourced number: say "not to scale"). No unsourced number on the page.
5. The anti-roll bar: the 3D car shows roll and the inside tyre going light as the 2D demo's sentence says (see the C41 sentence in `demos.js`). Keep the sentence and the 3D view consistent.
6. Keep every Floor rule: `transform` and `opacity` only in CSS, `:focus-visible`, content visible without JS, one live region (not two) for the sentences, keyboard control of every slider, tokens only for colours.

Checks as usual (375 and 1280 px, console, planner asserts, sloplint 0 FAIL), plus: the 3D view and the 2D demo never disagree at either end of every slider, and the viewer still falls back cleanly with WebGL off (force it in a script and say how). Log as WO8c in `_team/build-log.md`; update README and TODO (tick WO8c only when the pull request is merged). End your turn with a summary of 3 lines or fewer.

---

## WO11: packs, offer wording and legacy prices from the researcher's open facts (written 2026-12-13, send after WO8c)

Source: the "Open facts (13 Dec 2026)" section of `_team/content-gaps.md`. Branch `wo/11-packs-offer`; same git rules as WO8c.

1. **Car packs.** Only the two packs iRacing confirms in words: Street Stock Casino + Eagle (`ssc`, `sse`) and Caterham 420R + Academy (`c420`, `caca`), one purchase each at the standard new-car price ($11.95, derived, not read from the store: say so in a `// source:` comment and on the planner). The planner must charge a pack once, not per car; every `console.assert` keeps passing and the checksum is updated with the reason in the commit message and log. Do not add any pack the report lists as UNCONFIRMED.
2. **The 40% offer wording.** `buy/` and `start/` say what the official terms say: new iRacing accounts only (not Steam or Epic accounts, not renewals), through 21 Dec 2026, with the source link. The offer text still hides itself after the end date; the end date typed in the page text stays a TODO item.
3. **Steam note.** On the buy page: for Steam accounts cars and tracks are typically about $1 more (iRacing's own statement, linked). Say nothing about Epic prices or about discounts for Steam or Epic accounts (UNCONFIRMED).
4. **Legacy prices.** Check the two legacy cars that race in 2027 S1 (`cot`, `tr08`) and the Dallara DW12 (`dw12`) against Open facts 4: the report says the official `[Legacy]` price is about $2.95, from a second-hand 2020 statement. Change a price only if the report's source is official; otherwise leave it and say why in the log.
5. Update README and TODO. Don't touch `setups/`, `assets/demos.js`, `assets/car3d.js` or `assets/vendor/`.

---

## WO12: the dynamics lab, physics core first (written 2026-12-13; the owner's request: the setups page opens with a premium, physics-driven lab)

**Goal.** The setups page will open with a lab: the visitor picks a condition (a bump, a kerb, a corner, braking) and the car reacts with real weight transfer. Every corner shows tyre squash and spring and damper compression and rebound. A corner shows understeer on entry, and changing a setting visibly corrects it, also while the car is on a bump. The physics is a textbook teaching model verified by tests, and the page says so. It is not iRacing's own physics: parameters are representative, labelled, and never presented as iRacing's numbers.

**Split.** Physics first, so it is proven before anything is drawn.

| Order | What | Who | Where |
|---|---|---|---|
| 12a | Research: equations, verified textbook references, parameter sets, reference values from an independent Python check | researcher | `_team/dynamics-research.md`, `_team/dynamics-reference.py` (main folder, uncommitted; the coordinator commits) |
| 12b | Physics core and tests | builder | branch `wo/12-dynamics-core`, worktree `../iracing_guide-wo12`, files `assets/dynamics.js`, `tests/dynamics.test.js` |
| 12c | Lab visuals: the 3D car driven by the model, spring and damper cutaways, tyre squash, ghost car, live strips | builder, later | not started: needs 12b and Yunus's WO8f per-wheel pose (see `_team/inbox.md`); scope: "WO12 page plan" below |
| 12d | Scenario controls, guided "I understeer on entry" fixes, share link | builder, later | not started; scope: "WO12 page plan" below |
| 12e | Review: the critic checks the equations against the research and the tests, then the lab design | critic, last | not started |

**What "academically correct" means (the models).**
1. **Quarter car**, 2 DOF: sprung mass, unsprung mass, spring with motion ratio, damper with separate bump and rebound rates (bilinear, with a knee), tyre vertical stiffness and damping, road input.
2. **Full-car ride**, 7 DOF: heave, pitch and roll plus four wheel hops; per-corner spring, damper, anti-roll bar and tyre; the road reaches the rear wheels after the wheelbase delay.
3. **Handling**: a linear bicycle model (understeer gradient, steady-state yaw gain, characteristic speed, poles) and a nonlinear double-track planar model: per-wheel vertical load from static weight, aero, longitudinal and lateral load transfer (split by roll stiffness distribution and roll-centre heights), Pacejka Magic Formula tyres with load sensitivity and camber, combined slip, brake bias. This is where an anti-roll bar change moves the balance.
4. **Aero**: downforce proportional to v squared, front and rear split (balance); ride-height sensitivity only as a labelled sketch.
5. **Control-theory tools**: state-space form, poles, damping ratio, natural frequency, Bode plots, step-steer metrics (rise time, overshoot, settling), a preview driver model for corner and lane-change scenarios. Optional, last, only when everything else passes: skyhook and LQR active suspension as a "theoretical limit, not in iRacing cars" benchmark. The lab's car stays passive, like iRacing's.

**Scenarios.** Single-wheel and two-wheel bumps (half-sine), a kerb ramp, a washboard at resonance, a crest and a dip, a bump mid-corner, braking, braking over a bump, acceleration squat, trail braking, a steady skidpad, step steer, corner entry, mid and exit, power-on and lift-off, a slalom and a lane change (ISO 3888-2 geometry), low grip. The researcher defines the exact inputs; the builder implements them as data, not branches.

**Honesty rules (both).** Every number in a parameter table carries a status: STANDARD (textbook), SOURCED (a link), REPRESENTATIVE (a plausible GT3-class value for teaching, with how it was chosen) or SKETCH (visual only). No unsourced number is ever shown as fact on the page. If a formula or number is missing from the research, the builder does not invent one: it logs the gap under "needs from researcher" in its build-log entry and tells the coordinator.

### 12a: researcher's brief
Write `_team/dynamics-research.md`, saving after EACH section (a usage-limit cut-off must lose nothing). Put a status table at the top (section, ready or not) that the builder reads before each step.
1. Quarter car, damper (bilinear, motion ratio) and tyre: equations, symbol table, closed-form checks (natural frequencies, damping ratio, half-sine bump response, energy balance).
2. Full-car ride, roll and pitch: stiffness and load-transfer formulas (geometric and elastic), roll gradient, anti-dive and anti-squat, longitudinal transfer.
3. Handling: bicycle model, understeer gradient K = Wf/Caf - Wr/Car over g, yaw gain V/(L + K V^2), characteristic speed; double-track with load transfer; Pacejka Magic Formula with load sensitivity, camber and combined slip (choose and document one combined-slip method).
4. A representative GT3 parameter set: masses and distribution, CG height, track, wheelbase, unsprung masses, motion ratios, spring, anti-roll bar and damper rates, tyre vertical stiffness and damping, Pacejka coefficients, aero coefficients. Reuse the WO8b numbers in `_team/content-gaps.md` (GT3 constants and the iRacing manual ranges) and label each value.
5. The setting map: how each iRacing setup control (tyre pressure, camber, toe, ride height, spring rate, bump and rebound damping, anti-roll bar, wing, brake bias) changes the model's parameters, which direction, and on what source. Say plainly which effects cannot be modelled honestly. Reuse car3d's parameter names where one exists (`pressure`, `camber`, `toe`, `rideFront`, `rideRear`, `wing`, `roll`) so the lab can pass them straight through.
6. Scenario catalogue: exact inputs (bump height and length, kerb profile, washboard wavelength against speed, step-steer amplitude, ISO 3888-2 geometry, brake deceleration), the qualitative result to expect and one numeric sanity target for each.
7. Control theory: pole and damping-ratio formulas, Bode transfer functions for the quarter car (body acceleration, suspension travel, tyre load), step-steer metrics as in ISO 7401, the preview driver model with its citation, skyhook and LQR formulations as benchmarks.
8. References, each checked by search or fetch: Milliken and Milliken (Race Car Vehicle Dynamics), Gillespie (Fundamentals of Vehicle Dynamics), Pacejka (Tyre and Vehicle Dynamics), Rajamani (Vehicle Dynamics and Control), and the ISO standards (7401, 3888-1 and 3888-2, 8608, 2631-1). Give author, title, edition, publisher and year only as far as you verified; mark the rest UNCONFIRMED. Formulas may be written out; never copy long passages.
9. Reference values: write `_team/dynamics-reference.py`, independent of the JavaScript (pure Python or numpy), that computes the closed-form and simulated reference numbers for sections 1 to 3. Run it and paste its real output into the doc as a table with tolerances. Never type a reference number by hand.
Do not edit site files, commit or push. No AI attribution anywhere.

### 12b: builder's brief
- **Git.** `git fetch`, then `git worktree add ../iracing_guide-wo12 -b wo/12-dynamics-core origin/main`; work only there. Commit after each step, and push the branch after each step (CLAUDE.md Rule 6 allows it). If a push is denied, do not retry: tell the coordinator. Keep a "Handoff" block (done, next, known problems, how to run) at the top of the WO12 entry in `_team/build-log.md`. No AI attribution.
- **Files.** `assets/dynamics.js`: no dependency, no build, works as a plain browser `<script>` (global `dyn`) and in Node (`module.exports`). `tests/dynamics.test.js`: plain Node with `node:assert`, run with `node tests/dynamics.test.js`, prints each check and a count, exits non-zero on failure. Split `dynamics.js` into `assets/dynamics/*.js` only if it passes about 1,500 lines. Don't touch `assets/car3d.js`, `assets/vendor/`, `assets/demos.js` or `setups/`. Update `README.md` (files and how to run the tests) and `TODO.md`.
- **Steps, in order,** reading the status table in `_team/dynamics-research.md` before each:
  1. Scaffold that needs no research: the fixed-step RK4 integrator, small matrix and eigenvalue helpers, the test harness, the settings and parameter-table structure with `status` fields.
  2. Quarter car (needs research section 1).
  3. Full-car ride, roll and pitch (section 2).
  4. Bicycle model and double-track handling with Pacejka (section 3).
  5. The setting map and scenario runner (sections 4 to 6).
  6. Control tools (section 7). Last and only if the rest passes: the skyhook and LQR benchmark.
  If a section is not ready, build what does not need it, or stop and say what you are waiting for.
- **The contract 12c will draw from.** `step(dt)` for real time and `run(scenario)` for tests, deterministic. Output per step: time; per wheel the travel, the travel rate (damper velocity), the spring force, the damper force, the tyre load, the tyre deflection, the slip angle and the grip used; body heave, pitch, roll, yaw, yaw rate, lateral and longitudinal acceleration and speed. Summary metrics: understeer gradient, the balance verdict (understeer, neutral or oversteer), peak load transfer.
- **Minimum tests.**
  - Quarter car: static deflection = m g / k; the two natural frequencies against the closed form; damping ratio; the half-sine bump response against the researcher's reference values; energy constant at c = 0 and dissipation = the integral of c v squared otherwise; the bilinear damper's sign and asymmetry; RK4 error falls about 16 times when dt is halved.
  - Full car: static wheel loads from the weight distribution; heave, pitch and roll natural frequencies against the analytic values for a symmetric car; roll gradient in deg per g; a stiffer anti-roll bar raises roll stiffness by the expected amount.
  - Handling: the understeer gradient against the formula; the steady-state yaw gain against V/(L + K V^2) in the linear range; V/L at K = 0; the characteristic speed; lateral load transfer = ay W h / t with the split following roll stiffness distribution; the wheel loads sum to W plus downforce; the Pacejka peak and slope against its coefficients (BCD is the cornering stiffness); the friction ellipse bounds combined force; moving anti-roll stiffness from front to rear shifts the balance in the right direction at every step (the lab's key teaching claim); a bump mid-corner lowers the mean lateral force through tyre load sensitivity.
  - Robustness: 1,000 random in-range setups across every scenario give finite outputs, the same input gives the same output twice, and no state blows up.
  - Every reference number comes from `_team/dynamics-reference.py`'s output, copied in with a comment naming the research section; never from numbers the JavaScript itself computed.
- **Done when.** The tests pass; `node --check` passes; `assets/dynamics.js` loads as a plain `<script>` in the browser pane with no console error and `typeof dyn` is `object`; one full-car handling step costs well under 0.1 ms in Node (report the measured number, and 5 s of simulation at 1 kHz); the log says what each test proves and what is not covered.

### WO12 page plan (accepted by the owner 2026-12-13; replaces the 12c and 12d scope above)

The owner reviewed the live setups page: the 3D car must be the main character, the SVG demos go, and most of the text goes because nobody reads it. The owner accepted this page:

1. **The lab, full width, first on the page.** The 3D car on a constant-radius corner loop with the ideal line and the apex marked, and a ghost car on the reference setup. The reference setup is tuned close to neutral, and the effects are the model's real sizes. An "Exaggerate" switch (owner decision 2026-12-13) enlarges the movement on screen so small effects can be seen; while it is on, the stage says so in words, and every number shown stays the model's real value.
2. **"My car..." buttons.** Understeer or oversteer on entry, mid-corner or exit; nervous over kerbs; unstable under braking. Each loads a broken setup, plays it (the car runs wide and misses the apex, or steps out), suggests one or two changes, then replays with the visitor's change.
3. **Setting chips, grouped.** Tyres (pressure, camber, toe), platform (ride height, springs, bump rubbers), anti-roll bars, dampers (low- and high-speed bump and rebound), brakes (bias), diff (preload), aero (wing). Picking a chip moves the camera to that part, shows the spring and damper in an x-ray cutaway, and switches to the situation where that setting matters:

   | Situation | Settings it shows |
   |---|---|
   | Steady corner loop, with the line and the apex | tyre pressure, camber, anti-roll bars, springs, ride height, wing |
   | Braking into the corner | brake bias, toe, low-speed dampers |
   | Throttle out of the corner | diff preload, rear grip |
   | Kerb or bump | high-speed dampers, bump rubbers |

   Dampers do nothing in a steady corner, brake bias only works under braking and diff preload only on and off the throttle, so no setting is shown in a situation where it has no effect.
4. **Below the lab, compact.** Where to start (the 7 headlines, one line each), Read your tyres, Where setups live. Every setting is a headline, one line and the car. The long text and the sources move into collapsed details; they are not deleted (accuracy and search).

**Demos the owner asked for by name.**
- Camber: the contact patch on a straight next to the same tyre in a corner, at zero and at negative camber. Negative camber gives up some patch on the straight and lays the tyre flat when the car rolls; the cost is braking and traction grip and a hot inside edge.
- Tyre pressure: the pressure window (grip falls both above and below it), not "more pressure, less grip".
- "Soft at first, hard after": bump rubbers (free travel, then a rubber that stiffens sharply) and low- against high-speed damping (firm for slow body movement, soft for sharp kerb hits). Compression is bump, decompression is rebound.

**Removed.** The SVG demos (the `assets/demos.js` drawings and their figures); a still picture stands in when WebGL is missing. The camber drawing was correct (the car's right-front wheel seen from the front, with the body to its right) but confused the owner, which a car you can turn solves.

**Not in the lab.** Balance of Performance is set by iRacing per car and cannot be changed in the garage, so it is not a setting. Where it goes is an open decision in `TODO.md`.

**Dependencies.** PR #4 (WO8f, the realistic car) merged; the `pose({...})` and `points()` that Yunus's Claude proposed for `car3d.js` (see `_team/inbox.md`); 12b with the section 10 answers applied; the gaps below (12f).

**Research and model gaps before the screen (12f).**
- A reference setup close to neutral. On H4 no in-range setting reaches the neutral band today (the best is 5.8 %), so the reference car or setup needs retuning, sourced or marked REPRESENTATIVE.
- The pressure window: how grip varies with hot pressure around the target (section 5 has the range as SKETCH).
- Diff preload: a limited-slip differential model and its range (the core has no differential).
- Bump rubbers: a gap and stiffness, sourced or REPRESENTATIVE (section 10 recommends leaving them out as a slider; the plan wants them).
- Traction control and ABS: iRacing does not publish the logic. Decide whether to show them at all, and if so as a labelled simple model.
- Effect size: how far off the line (metres per lap, steering held) each setting's in-range change moves the car, so the ghost-car gap is known before the design.

---

## WO13: remove the expired 40 % offer (written 2026-12-23)

**Why.** iRacing's new-member offer ended on 21 Dec 2026. `site.js` hides every `[data-offer]` element after `OFFER.ends`, so the live page is right with JavaScript on, but the markup is still there: readers without JavaScript and search engines still see the offer.

**Do, on branch `wo/13-offer-cleanup` from `origin/main` (worktree `../iracing_guide-wo13`):**
- `buy/index.html`: delete every `data-offer` element. That's the "New account, through 21 Dec" column (its header and its four cells), the offer sentence in the Membership lead and the offer note in the list under the table. The table keeps Plan, Regular price and Regular, per month.
- `start/index.html`: delete the `data-offer` span in "Join".
- `assets/data.js`: keep `OFFER` and the `site.js` line that reads it, because README's season steps use them for the next offer. Rewrite the comment above `OFFER` to say the last offer ended 21 Dec 2026, and how to add a new one: set `OFFER` and mark its text `data-offer`.
- `HANDOFF.md`: update the 40 % offer line to match.
- `TODO.md`: tick the "After 21 Dec 2026" item.
- `_team/build-log.md`: add a WO13 entry.

**Don't touch:** the regular prices, the "as read on 10 December 2026" note, or any other page.

**Checks:**
- `buy/` and `start/` at 375 and 1280 px: no console errors, no horizontal scroll, and the table reads correctly.
- `grep -rn "data-offer\|40%" buy start` finds nothing.
- The planner asserts pass, and `sloplint` on both pages reports 0 FAIL.

---

## WO12f-core: mirror research section 11 in the physics core (written 2026-12-23)

**Why.** Research section 11 (12f) adds what the lab's "My car..." buttons and ghost car need: a neutral reference car, six broken setups, the tyre pressure window, a preload diff, bump rubbers and ABS as a fixed cap. The Python reference has them; `assets/dynamics.js` doesn't yet.

**Do, on branch `wo/12f-core` from `origin/main` (worktree `../iracing_guide-wo12f`):**
- Mirror every code change listed at the top of section 11 in `assets/dynamics.js`:
  - the lab's own car and setup (`LAB_P`, `LAB_SETUP`, with the 1.123 front grip scale, SKETCH);
  - the pressure window;
  - the preload diff;
  - bump rubbers;
  - the ABS cap;
  - the six broken setups;
  - the lab corner and the 30 m hairpin.

  Each one does nothing unless its new setting is present, so `GT3`, `SETUP` and every existing test stay unchanged.
- Add tests to `tests/dynamics.test.js` against section 9's new reference values (script output only, with a comment naming the section):
  - the reference reads neutral on the steady corner;
  - each broken setup reads the right way, judged by its change from the reference in the same phase;
  - the pressure window's grip loss at 170 and 230 kPa;
  - the diff's exit effect in the hairpin;
  - the metres off the line for at least four slider ends.
- Apply section 11's H1 and H6 answers to the existing tests:
  - H1: 2 % against the car's own steady steer, plus 1 % between the 7-DOF car and the solver;
  - H6: check only that the rear saturates at a 1.5 s ramp.
- Leave out, as section 11 says: TC as a setting, engine braking, progressive bump rubbers, and the diff in the R 80 corner.

**Don't touch:** `assets/car3d.js`, `assets/demos.js`, `setups/`, `assets/vendor/`. The page layout waits for the designer's direction.

**Checks:** `node --check` and `node tests/dynamics.test.js` all pass; `dyn` loads as a plain script with a clean console. Log a WO12f-core entry with a Handoff block, and update README if the API grows.
