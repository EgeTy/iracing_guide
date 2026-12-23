# Builder notes

Read on 2026-12-10, before any work order. Repo root: `iracing_guide/` (git, `main`). `_team/` is git-ignored through `.git/info/exclude`.
Baseline: `sloplint index.html assets/site.css --genre atmospheric` is clean (0 FAIL, 0 REFLEX, 0 WARN).

## Files

| File | Role |
|---|---|
| `assets/tokens.css` | every token (see below). Imported by `site.css` |
| `assets/base.css` | reset and Floor: `overflow-x: clip`, `:focus-visible`, `.container`, `.visually-hidden`, `[data-slot]`, breakpoints that shrink `--gutter`/section gaps at 60rem and 40rem, global reduced-motion kill |
| `assets/site.css` | the component library. Lines 1-5: Hallmark stamp, critique line, `dismissed 58` waiver. Keep them first |
| `assets/site.js` | shell: header, footer, progress stripe, reveal, photo fallback, count-up, search palette, `data-photo`, `window.GUIDE` |
| `assets/data.js` | tracks, cars, car sets, series, plans, season, shared helpers |
| `assets/setups.js` | `SRC` (id → label and URL of every source the setups page links), `FIX` (fixer data per kind of car: items with `tries` and `src` ids), `srcLinks(ids)`, `mountDiag(chipsEl, outEl)` (home + setups; `chipsEl` is a plain container, it draws two chip groups into it). The setups page HTML repeats the `SRC` labels and URLs by hand: keep them identical when you add a source |
| `assets/car3d.js` | setups page only: the 3D car (ES module, `mount(figure)`). Imports `./vendor/three/three.min.js`, a cut-down three.js 0.187.0 bundle (the npm package has no minified build). A new three.js name in `car3d.js` means rebuilding it, outside the repo: `npm pack three@0.187.0` and untar it; write `entry.js` with `export { <every name car3d.js imports> } from 'three'; export { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'; export { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';`; run `npx esbuild@0.25 entry.js --bundle --format=esm --minify --legal-comments=none --target=es2020 --alias:three=<untarred package> --outfile=three.min.js` with a `/*! three.js 0.187.0 (MIT licence, see LICENSE in this folder) ... */` banner; copy it over and update `VERSION`. API below, under Components |
| `assets/demos.js` | setups page only: mounts every `[data-demo]` figure (camber, pressure, ride, aero, roll). One registry entry per demo: controls, start values, play keyframes, two reduced-motion states and `draw(values, mode)` returning CSS variables and the sentence |
| `planner/planner.js` | planner logic and the `console.assert` self-checks |
| `archive/2026s4.html` | old single-file planner; leave alone |
| `404.html` | uses `<base href="/iracing_guide/">` and `data-root="/iracing_guide/"`, so it only works on Pages |

Local preview for me: `python -m http.server 8767 --bind 127.0.0.1` from `iracing_guide/` (8765 is the `guide` launch config, 8766 taken).

## Page template

```html
<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>… | iRacing Guide</title><meta name="description" content="…">
<link rel="icon" href="../assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" …fonts…><link href="…Archivo:wght@400;500;600;700&family=Teko:wght@500;600;700&display=swap" rel="stylesheet">
<script>document.documentElement.classList.add('js')</script>   <!-- hidden reveal state needs html.js -->
<link rel="stylesheet" href="../assets/site.css"></head>
<body data-root="../" data-page="<slug>">
<a class="skip" href="#main">Skip to content</a>
<header class="top" id="top"> static no-JS copy of the nav </header>   <!-- site.js replaces innerHTML -->
<main id="main">
  <section class="pagehead" data-photo="car:<id>|track:<exact name>"><div class="container pagehead__in">
    <h1>…</h1><p class="lead">…</p><i class="stripe stripe--s" aria-hidden="true"></i></div></section>
  <section class="section"> / <section class="section band"> alternating, each <div class="container">
    <div class="sechead" data-reveal><h2>Sentence.</h2><i class="stripe stripe--s" aria-hidden="true"></i><p class="lead">…</p></div> …
</main>
<footer class="foot" id="foot"></footer>
<script src="../assets/data.js"></script><script src="../assets/site.js"></script>[page scripts]
```

- `data-page` must equal the NAV key so `aria-current="page"` lands.
- **Adding a page touches:** `NAV` in `site.js:6`; the static `<header>` nav copy in **every** page (index, start, buy, planner, cars, tracks, series, setups, gear); the footer lists in `site.js:20-21`; README pages table. Home `#tower` items are paired 1:1 with the `ROWS` array in `index.html` (photo + small label): add both or neither.
- `data-photo` needs `data.js` loaded before `site.js`; `track:` matches `TRACKS[].name` exactly.
- `[data-reveal]` is hidden only under `.js`, forced in by IntersectionObserver or a 2.5 s timeout; reduced motion shows it at once. One reveal per block, no staggering.
- Inline `style="margin-top:var(--space-…)"` spacing is the house habit; tokens only.
- Copy voice: sentence-case headings ending with a full stop in `sechead h2` ("Pay for what you race."), plain British English, sources and "checked on" dates in a `.small.muted` note at section end.

## Tokens (`tokens.css`)

- Space: `--space-3xs 2` `2xs 4` `xs 8` `sm 12` `md 16` `lg 24` `xl 40` `2xl 64` `3xl 96` `4xl 144`.
- Text: `--text-xs/sm/md/lg/xl/2xl/3xl`, `--text-display-s` (h1), `--text-display` (home h1, 404), `--text-section` (h2), `--text-title` (h3), `--text-lead`.
- Motion: `--ease-out/in/in-out`, `--dur-micro 120ms`, `--dur-short 220ms`, `--dur-long 420ms`.
- Layout: `--container 1440px`, `--gutter` (64/24/16), `--gap-columns`, `--section-gap-s/-/-l`, `--top-h` (64, 112 under 40rem), `--z-*` (base, raised, dropdown, sticky, sticky-nav, modal, toast, tooltip).
- Ground: `--color-paper` / `-2` / `-3` (asphalt steps), `--color-ink` / `-2`, `--color-muted`, `--color-rule` / `-2`.
- Action: `--color-accent` (white) on `--color-accent-ink`; `--color-focus` (yellow outline).
- Licence: `--lic-r` `--lic-d` `--lic-c` `--lic-b` `--lic-a`, text on them `--color-on-lic`.
- Meaning: `--color-best` (purple, best pick), `--color-free` (= lic-b green), `--color-error`, `--color-success`.
- Fonts: `--font-display` Teko (h1-h3, `.fig`, `.brand`), `--font-body` Archivo, `--font-outlier` (= display, wordmark).
- Shape: `--radius-card: 0`, `--radius-pill: 0`, `--rule-hair 1px`, `--shadow-card`, `--skew: -10deg` (every slant).
- Per-element accent: components read `--c` (set `style="--c:var(--lic-b)"`).

## Components (`site.css`)

Shell
- `.skip` skip link. `.top` / `.top__in` sticky header; `.brand` wordmark (stripe + text); `.nav` (scrolls on mobile, current = yellow underline); `.find` search button + `kbd`.
- `.foot`, `.foot__in` (4 cols → 2), `.foot__legal`.
- `.stripe` 5-colour licence bar; `.stripe--s` 120px slanted section mark under headings; `.progress` fixed scroll bar (built by JS).

Type and layout
- `h1/h2/h3`, `.fig` (Teko, uppercase, tabular). `.lead`, `.muted`, `.small`, `.dim`.
- `.section` (vertical rhythm), `.band` (paper-2 background with rules; alternate with plain sections).
- `.sechead` (h2 + stripe + lead), `.cols` (2 → 1), `.stack` (grid gap md), `.row` (flex wrap), `.grid` (auto-fill 240px tiles), `.grid--l` (320px).

Controls
- `.btn` slanted outline button (skew on `::before`), `.btn--primary` white → yellow on hover. One primary per group.
- `.chip` toggle with `aria-pressed`, `.chips` wrapper; `.tabs`.
- Native inputs/selects/range/checkbox styled globally. `.filebtn` file input as a button. `.app button:not([class])` plain buttons inside `.app` pages.
- `details`/`summary` accordion with +/− marker.
- `dialog` with `.dlg__x` close and `.dlg__body`; `#pal` search palette.

Meaning marks
- `.lic.R/.D/.C/.B/.A` slanted licence badge. `.price` (yellow), `.free` (green), `.best` (purple), `.warn` (orange).

Photos and cards
- `.ph` 16:9 photo (`.broken` hides it). `.mini` 112px thumb in tables.
- `.tile` photo button/link with `.tile__cap` gradient caption; yellow inset on hover/focus, green when `aria-pressed`.
- `.card` (planner picker), `.thumbs` (photo strip), `.pcard` / `.pcard--best` (priced plan card, built by `GUIDE.pcard`), `.pricing` (3 cols).
- `.bento` (.a-.e spans), `.lane` / `.lane__track` (marquee of cars, pauses on hover, stops on reduced motion).
- `[data-slot]` (base.css) placeholder slot for a future image.

Content blocks
- `.pagehead` / `.pagehead__in` inner page hero with photo from `data-photo`.
- `.hero`, `.hero__stack`, `.hero__copy`, `.hero__cap`, `.tower` (home only: timing tower swaps the photo).
- `.season` + `.weeks` (12 slanted week bars: `.past`, `.now`).
- `.ladder` + `.rung.R…A` licence ladder.
- `.steps` numbered big-digit list (colour cycles R→A), `.facts` + `.fact` (big figure + caption, `--c` top border), `.callout` (slanted tab; `.warn-box` orange), `.notes` (slanted-dash bullet list), `.kv` (dl), `.check` (checkbox row, strikes when ticked).
- `.diag` / `.diag__out` / `.fixes` (two-pane tool + result), `.temps` (3 inputs).
- `.toc` sticky in-page contents bar (`nav aria-label="On this page"`, `.toc__label` + `ol`; sticky at 60rem and up, static below; mark the current link with `aria-current="location"` from an IntersectionObserver, see `setups/index.html`). `body[data-page="setups"] [id]` gets a bigger `scroll-margin-top` so anchors clear header and bar.
- `.setting` (setups guide, one setting of the car): `article.setting#id` > `.setting__head` (`h4.setting__name` + `p.setting__what`), `figure.setting__demo.demo[data-demo]` (16:10 SVG; optional), `.setting__fx` (two `div`s, each `h5` "Turn it up" / "Turn it down" + `ul.notes`), `p.setting__care` (`<b>Careful.</b>` + one line), `p.setting__src` (source). `.setting--plain` = no demo, one column. Group blocks in `.setgroup` (an `h3` per group). Anything without a verified fact is left out, or marked `data-todo` (CSS hides it, also use `hidden`): a whole block, one effect column or one `li`. Never show a TODO. The source line says `Sources:` and links only iRacing documents the researcher read (`_team/content-gaps.md`, "Setups research"); coach sites and videos go in the collapsed "not checked by us" list, never as a source.
- `.demo`: SVG classes `d-ground d-body d-tyre d-hot d-hi d-arrow d-line d-label`; moving parts get `.d-m` (transition on `transform` and `opacity` only, off while `.playing` and under reduced motion) and read CSS variables from the figure (`transform: rotate(calc(var(--rot, 0) * 1deg))`). `.d-c`/`.d-b`/`.d-t` set the transform origin to centre/bottom/top of the shape. `assets/demos.js` appends `p.demo__text[aria-live]` (the text equivalent) and `.demo__ctl` (range sliders `.demo__row`, Play/Reset `.demo__btns`, optional `.chips` mode toggle). To add a demo: draw the SVG with variables, add a registry entry in `demos.js`, write the Turn up/down lists next to it.
- `.car3d` (setups guide, the 3D car; `figure#car3d-viewer.car3d[hidden]` at the top of `#settings`). `.car3d__stage` (16:10, holds the canvas and `.car3d__wait`), `.car3d__ctl` (camera `.chips` with `button[data-view]`, `.demo__row` sliders with `data-param` and an optional `data-view` to switch to when moved, `p.demo__text[aria-live]`), `figcaption`. Two columns from 60rem, one below. A module script at the end of `setups/index.html` unhides it only with WebGL 2 and IntersectionObserver, imports `assets/car3d.js` within 400px of the viewport and hides it again if the import fails. Don't give anything the id `car3d`: an element id also shows up as `window.car3d`.
  - `window.car3d` (set when ready; `car3d:ready` fires on `document` with the API as `detail`): `set(param, v)` with `v` 0 to 1, tweened about 320 ms, instant under reduced motion. Params: `pressure` (0 low: flatter, bulging sidewalls, bigger contact patch), `camber` (0 upright, 1 about 8° negative), `toe` (front; 0 toe-in, 0.5 straight, 1 toe-out, about 10°), `rideFront`, `rideRear` (0 low, 1 high; the body pitches), `wing` (0 flattest, 1 steepest), `roll` (0 none, 1 most, as in a left-hand corner), `lift` (WO8f; 0 on the road, 1 the inside front tyre, `fl`, is 5 cm up, round again and without its contact patch: the anti-roll bar demo can show it going light). `view(name)`: `three-quarter`, `front`, `top`, `side`, `rear` (front, top and rear turn the body see-through). Each view keeps its direction and backs off until a rough hull of the car (`HULL`) fits the stage's aspect (`fitPos()`, on every view change and resize), so the whole car shows in the 26rem column too. The exploded car is not in `HULL`: framing it is WO8d's. `explode(t)`: 0 assembled, 1 exploded, each part along its own vector. `highlight(id | null)`: tints the part. `pose(p | null)` (WO8g, for the dynamics lab): the car as `dyn` (`assets/dynamics.js`) has it, at true scale and in dyn's signs, every key optional, no tween, no allocation, for a call every frame; it never scales (the lab's "exaggerate" switch scales the values first). `heave` m up; `pitch` rad, nose down positive; `roll` rad, left side up positive (the body turns about dyn's CG, 1.485 m behind the front axle and 0.419 m up, so above a wheel it moves `zb = heave - xs pitch + ys roll`); `travel: [fl, fr, rl, rr]` m, `x = zu - zs`, positive in bump (the wheel centre is at its rest height plus `zb + travel`); `squash: [fl, fr, rl, rr]` m, the tyre's whole deflection as in `sample().wheels[i].deflection` (static 9.9 mm front, 11.4 mm rear), which flattens the tyre below the wheel centre without moving it (0: off the road, round, no contact patch; that is a pose's lift, `set('lift')` is set()'s own picture of it); `steer: [left, right]` rad, front road-wheel angles, positive to the left (rear wheels never steer). During a pose, `set()` keeps taking values: camber, toe, wing, pressure (sidewall bulge, patch width) and the static ride heights still show; `roll` and `lift` wait. `pose(null)` hands the car back to `set()` and resets the pose to rest. `points()` (WO8g): `{ fl: { spring: [top, bottom], damper: [top, bottom] }, fr, rl, rr }`, each a three.js `Vector3` in world metres (three.js axes: x to the car's left, y up, z forward, origin on the ground under the middle of the wheelbase); tops on the body, bottoms on the lower wishbone 72 % of the way out, so they move with body, travel and steer as drawn, and with `explode()`. The same object every call, current after the last `pose()` or `set()`: copy what you keep. `parts`: `[{ id, label, setting }]`, 33 parts, ids `body wing splitter tyre-* wheel-* disc-* upright-* wishbone-* spring-* damper-* arb-front arb-rear` (`*` = `fl fr rl rr`), `setting` = the anchor of its block or `null`.
  - WO8c: `assets/demos.js` drives the car from the 2D demos. Each `DEMOS` entry has `car(values)` returning `{ set: [[param, v]], view, hi }`, and `own` names the viewer slider it stays in step with (`pressure`, `toe`). A demo moves the camera only while it is used, never on load. `toe` is a demo with no drawing (`figure.demo--3d[hidden]` in the toe block, shown on `car3d:ready`). Layout: `.setwrap` > `.setwrap__car` (figure, `.car3d__ranges`, an inline script that unhides the figure during parse so nothing jumps) + `.setwrap__list` (chips and set groups). From 60rem `.setwrap` is two columns only while the car shows (`:has`); the list is a size container, and `.setting` goes one column below 46rem of it. Phones: `.demo__to3d` moves `.setwrap__car` into that demo's figure; it goes back on resize to 60rem.
  - WO8f, the realistic car: proportions in `GT3` at the top of `car3d.js`, from WO8b ("design" marks shapes with no official number); `RANGE` holds the exaggerated angles.
    - **Body:** one lofted shell (`bodyGeometry()` > `loft()`). `section(z)` gives a half profile of 11 control points with fillets, from the floor centre round to the roof centre; `K` holds the lines along the car as monotone curves (`curve()`); `rounded()` closes the nose and tail onto a line; `sample()` tags every profile sample (stretch i is i, the fillet at point i is 10 + i, plus how far along it is). `pick(z, tag)` names each strip's material: paint, glass, trim, carbon, dark intakes, underbody. Stations are doubled at the arch edges (creases). `warp()` slides the side glass's points along z so the window edges lean like pillars without stair steps.
    - **Patches on the shell:** `bodyPatch()` (between two profile tags, from z0 to z1: the headlights and their lit line) and `facePatch()` (on the nose's lower face: the slatted grille and the brake ducts). Their materials use `polygonOffset`, so they never sink into the paint.
    - **Parts:** splitter (outline follows the nose's plan), canards, louvres, mirrors (lathe housing on a blade), carbon skirts, diffuser fins, tail light bar, swan-neck wing (`strip()` necks, aerofoil, gurney, endplates); lathe tyres reshaped by `shapeTyre()`, ten-spoke centre-lock rims, vented discs, calipers, uprights, wishbones, coilovers and anti-roll bars.
    - **Light:** `RoomEnvironment` through `PMREMGenerator`, ACES, a key and a rim light, and a computed soft shadow and floor fade (`alphaTexture()`, no colour literals).
    - **Budget:** about 137k triangles and 113 draw calls a frame. `car3d.js` is 19 KB gzip and `three.min.js` 152 KB gzip. Colours come from tokens through `getComputedStyle` (the tokens are oklch, so a 1x1 canvas turns them into RGB). It renders only while a change tweens or the car is dragged; DPR is capped at 2.
- `.setlinks` / `a.setlink` home grid of cards into the setups guide; `a.chip` an anchor styled as a chip; `.fact--word` a `.fact` whose figure is a word.
- `.tools` sticky filter bar (`.grow`, `.count`), `.scroll` table wrapper, `table` / `th` / `td.num`.
- Planner: `.pbar` / `.sum`, `.plan`, `.sched` (`td.wk`, `.yes`, `.need`, `.no`), `.list`.
- Series: `.week-row` (12 → 6 → 3 cols, `figure.now` outlined).

## Data shapes (`data.js`)

- `TRACKS[id] = {id, name, price (0 or 14.95), img, big, region, country}`. Built from a template string: **line number = id**. Append new tracks at the end of the string; region/country come from `WHERE` (keyed by name; add a line there too). `NCOMBINED=48, NGP=49, NORD=50` (Combined free once both owned).
- `CARS[id] = {id, name, price, group, img, big}` from `#Group` + `id|name|price|photo-stem` lines (`-1024x576.jpg` / `.jpg` appended). Append new cars at the end of a group or a new `#Group`; never rename ids.
- `G3`, `G4`, `TCR`, `GTP`: space-separated id lists of whole classes (used by `carParts` to say "any GT3").
- `SETS[i]` = array of car ids; `RAW` lines refer to the set by index. Append new sets at the end.
- `RAW[i] = {cat 's'|'f', lic 'R'|'D'|'C'|'B', name, cars, weeks: 12 × (track id | null), setup 'F'|'O'|'OF', byWeek?}`. Links use `#s<RAW index>`: append, never reorder. Ring Meister gets `byWeek = RING`.
- `SERIES` = RAW with ≥ 4 race weeks. `LIC = 'RDCB'`.
- `SEASON = {label, start (UTC ms), weeks: 12, end}`.
- `PLANS[i] = {name, why, cars, tracks, cat}`; linked as `planner/#plan=<i>`; append only.
- Helpers: `money(n)`, `tag(price)` (price or green Free), `photo(o, cls, big)` (hotlinked `<img class="ph">` with fallback), `cost(carIds, trackIds)` → `{items, full, rate, total}` (10% at 3+, 15% at 6+ items over $5), `esc(s)`, `carParts(s)`, `needs(s)`, `weekDate(w)`.
- `window.GUIDE`: `root`, `h` (escape), `season()` → `{before}` or `{week}`, `pcard(i, best)`, `hash()`.
- `pic(path)` = `https://s100.iracing.com/wp-content/uploads/` + path. Photos are hotlinked only, never downloaded.

## Planner self-checks (`planner/planner.js:222-229`)

Schedule checksum `=== 31727` (sum of every track id in RAW weeks: recompute and update if RAW changes), every SETS car exists, every RAW track exists, `cost(['amg3'],[61,66,30,73,17])` = `$73.70`, `clean()` drops unknown/free items, `esc`, `weekDate(0)='15 Dec'`, `weekDate(11)='2 Mar'`, RING and PLANS ids valid. Check the console on `/planner/` after any data change.

## Rules for every work order

1. Every colour and font via tokens; reuse a component above before writing a new one; new CSS goes in the matching `site.css` section, stamp + critique lines stay at the top.
2. Hallmark Floor: no `transition: all`; animate transform/opacity only; `:focus-visible` on every control (base.css gives it, don't remove outlines); `prefers-reduced-motion` fallback for every animation; content visible with JS off; no eyebrows, no tracked-caps labels, no middle-dot meta strings, no arrows glued to links, no status dots; no invented metrics, quotes or counts (numbers come from `data.js` or a cited source); `overflow-x: clip`; `minmax(0,1fr)` in image grids; heads keep `overflow-wrap: break-word; min-width: 0`; about 80 words per screen.
3. Data: append ids only; update checksum when RAW changes; keep every assert passing.
4. Photos: `photo()` / `pic()` hotlinks from `s100.iracing.com`.
5. Paths relative; new page = `<slug>/index.html`, `data-root="../"`, NAV + every static header + footer + README.
6. Smallest complete change. After each order: serve on 8767, check changed pages at 375 and 1280 with no console errors (no horizontal scroll), run `node C:\Users\Vecip\.claude\skills\hallmark\scripts\sloplint.mjs <changed files> --genre atmospheric`, fix FAILs.
7. Never commit or push; no Co-Authored-By anywhere.
8. End of order: append to `_team/build-log.md` (files changed, checked, skipped); reply in 3 lines or fewer.
