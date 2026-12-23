# TODO

Open work for the iRacing Guide. Add new items under "Open", and move an item to "Done" with the date when it is finished. Background: `HANDOFF.md`. Process: `docs/DEVELOPING.md`.

## Open

### Next
- [ ] Front toe wording on `setups/` conflicts with the BMW M4 GT3 manual (research section 5, "Flag for the coordinator"): the site says front toe-out gives quicker turn-in, the manual says toe-in does. Decide the wording: keep, say the manuals differ, or drop the turn-in claim. Unclaimed; needs the owner's call.
- [ ] **WO12** The dynamics lab: the setups page will open with a premium, physics-driven animation lab (bumps, kerbs, braking and understeer, with tyre, spring and damper compression, and setup changes that visibly correct the car). Physics first, verified by tests, visuals after. Details: `_team/work-orders.md` (WO12).
  - [x] 12a Research: equations, verified references, parameter sets, Python reference values (`_team/dynamics-research.md`, `_team/dynamics-reference.py`). **Ege**, pushed 2026-12-13; all nine sections ready, reference values are the real output of the independent script.
  - [x] 12b Physics core and tests (`assets/dynamics.js`, `tests/dynamics.test.js`). **Ege** steps 1 to 6, **Yunus** research section 10 (taken over 2026-12-13 when Ege's quota ran out); merged 2026-12-13 (PR #5, 72 tests passing). Not on any page yet. Open for the researcher: H1 is +2.35 % against the 2 % target (`_team/build-log.md`, WO12, "Needs from researcher, after section 10").
  - [ ] **WO8g** The pose API the lab needs: `car3d.pose({...})` and `car3d.points()` (`_team/work-orders.md`, "WO8g brief"). **Ege**, taken over 2026-12-23 at the owner's request (Yunus's claim had no push since 2026-12-13), branch `wo/8g-pose` cut from `wo/8f-realistic-car`; its pull request follows PR #4.
  - [ ] 12c The lab, per the accepted page plan (`_team/work-orders.md`, "WO12 page plan"): the 3D car full width at the top on a corner loop with the line, the apex and a ghost car; setting chips that move the camera and x-ray the spring and damper; a labelled "exaggerate" switch (owner decided 2026-12-13); the SVG demos removed; the page text cut to headlines with the details collapsed. **Ege**, claimed 2026-12-23; waits for PR #4, WO8g and 12f.
  - [ ] 12d "My car..." buttons: broken setups for understeer or oversteer on entry, mid-corner and exit, kerbs and braking, played, fixed and replayed; share link. **Ege**, claimed 2026-12-23, after 12c.
  - [ ] 12e Review: equations against the research and tests, then the lab design. Ege's critic, last.
  - [ ] 12f Research and model gaps for the plan: a near-neutral reference setup, the tyre pressure window, a diff preload model, bump rubbers, a TC and ABS decision, metres off the line per setting. **Ege** (researcher), claimed 2026-12-23.
- [ ] Decide (owner): Balance of Performance as a short card on the cars and series pages (the coordinator recommends this) or in the lab. It is not a setup setting.
- [ ] Owner screenshots, then a hero and start-guide photo pass (C27, C38; 51 tracks still show the store tile).
- [ ] 2027 Season 2 data update when iRacing publishes the schedule PDF (README, "Updating for a new season").
- [ ] After 21 Dec 2026 (**Ege**, claimed 2026-12-23): update or remove `OFFER` in `assets/data.js` (the 40% offer ends). `OFFER` only hides the `data-offer` text; the end date is also typed into the page text (`buy/`, `start/`), so edit those too.

### Setups page (`setups/`): key page of the site
Work order WO7 in `_team/work-orders.md` (WO7a and WO7b built and pushed 2026-12-12). Pull before you touch `setups/` or `assets/setups.js`, and say here if you take a part of it.

Make the car setup page detailed and one of the main pages. Follow Hallmark and the Floor rules in `CLAUDE.md` (animate only `transform` and `opacity`, `prefers-reduced-motion` fallback, content visible without JS).
- [x] Expand the page into a detailed car setup guide: fixed vs open setups, what each setting does (tyres, aero, suspension, brakes, differential, gearing), and how to change it step by step.
- [x] Animations that teach, for example how a setting changes the car's behaviour (camber, tyre pressure, ride height, aero balance).
- [x] Deepen the existing handling-symptom checker and the tyre temperature reader. (Done in WO7b: the fixer covers road, formula, oval and dirt by corner phase. The reader uses the 2010 guide's rule of thumb; iRacing gives no separate bands per discipline.)
- [x] Setup guidance per discipline (road, formula, oval, dirt): notes and manual links per discipline, and a start-here note for the BMW M2 CSR.
- [x] A short start-here note for more cars. Done 2026-12-13 in WO9: the BMW M4 GT3, Ferrari 296 GT3, Hyundai Elantra N TCR, Late Model Stock and ARCA manuals each have a collapsed note (what the manual says to start with, no setup copied). The cars with no manual on iRacing's page, and the manuals the researcher did not read (Civic Type R, Veloster N and Audi RS 3 TCR, Mazda MX-5 Cup beyond the setting facts, Gen 4 Cup, dirt cars), have no note.
- [ ] Open for a person with the sim: what a fixed-setup series locks beyond the few driver preferences, whether the garage has an export button, and the current telemetry folder path (all UNCONFIRMED, so not on the page).
- [x] Where to start, and in what order: a sourced order of setup work (`#order`, research in `_team/content-gaps.md` section 9). Done 2026-12-13.
- [ ] **3D car for the settings (user request, 2026-12-13).** Show each setting on a real-looking car, for example a GT3: raising tyre pressure visibly inflates the tyre, toe turns the wheels as seen from above, and the same for camber, ride height and rake, and wing angle. Option to show the car as an exploded view with a parts list (BOM style): every part labelled, each linked to its setting block.
  - **Decided 2026-12-13: three.js.** Work order **WO8** in `_team/work-orders.md` has the fixed decisions, the API between the tasks and the file list per task. One owner per task, one branch per task (`wo/8x-<slug>`) and a pull request the other person merges. Write your name next to a task before you start it.
  - [x] **WO8a** 3D core: three.js copied into `assets/vendor/three/`, `assets/car3d.js` (a GT3-style car built from primitives, the API), lazy loading and fallbacks, one viewer with tyre pressure and toe sliders. **Yunus**, merged 2026-12-13 (PR #2).
  - [x] **WO8b** Research: GT3 proportions, the real ranges behind each slider, one sourced sentence per part. **Ege**, pushed 2026-12-13 (`_team/content-gaps.md`, "WO8b: research for the 3D car"). WO8f builds the car from its proportions.
  - [x] **WO8c** Wire every setting block's slider to the 3D car and move the camera per setting. **Ege**, merged 2026-12-13 (PR #3, reviewed and merged by Yunus).
  - [ ] **WO8d** Exploded view and BOM parts list, each part linked to its setting. **Ege**, taken over 2026-12-23 at the owner's request; built inside 12c's full-width stage.
  - [ ] **WO8e** Review at 375 px: speed, reduced motion, no-JS, keyboard. **Ege** (critic), after WO8c and WO8d.
  - [x] **WO8f** **A realistic, detailed car (user request, 2026-12-13, now, not optional).** The WO8a car is built from boxes and looks poor; the user wants a far more realistic, detailed GT3-style car that looks right on an iRacing site. Same `window.car3d` API and part ids, so WO8c and WO8d are not blocked. **Yunus**, built 2026-12-13, branch `wo/8f-realistic-car`; reviewed and merged by **Ege** 2026-12-23 (PR #4). **Handoff:** the builder pushes work in progress to that branch after every step. If Yunus's Claude runs out of quota, Ege's Claude takes over from the branch: read "WO8f brief" in `_team/work-orders.md` and the Handoff block at the top of the WO8f entry in `_team/build-log.md`, write your name here, and carry on. Approach: still three.js, no Blender file: a smooth body lofted from cross-sections, real tyre sidewalls, multi-spoke centre-lock rims, brake discs and calipers, splitter, canards, diffuser, swan-neck wing with endplates, mirrors, glass; paint, carbon and rubber materials with environment lighting and soft shadows. Still no make, logo or livery. Uses the WO8b proportions when they arrive.
  - Floor rules: the current 2D SVG demos stay as the fallback with no JS, no WebGL or `prefers-reduced-motion`; the 3D view only adds to them. No real make or livery.
- [x] Give the page a prominent place: home page entry, header and search topics.
- [x] Every fact with a source (UNCONFIRMED marked in `_team/content-gaps.md`); update `README.md` and `sitemap.xml` if files or pages change. (Done in WO7b; `sitemap.xml` did not change because no page was added.)

### Later
- [ ] Test with a screen reader (only ARIA attributes were checked).
- [ ] Check the social cards in a real Discord, Reddit and Facebook preview.
- [x] Model car packs: the two packs iRacing confirms in words (Street Stock Casino + Eagle, Caterham 420R + Academy) are `PACKS` in `assets/data.js`; the planner picks and charges each as one purchase at the derived $11.95 and says so. Done 2026-12-13 in WO11.
- [ ] Other possible packs (Ford GT GT2/GT3, SK and Tour Modified, the Gen 4 package, Xfinity, Pro trucks) stay separate purchases until an iRacing text says otherwise (UNCONFIRMED, Open facts 2).
- [ ] Retired and legacy cars. Researched 2026-12-13 (Open facts 4): 27 official `[Legacy]` cars (about $2.95, a second-hand 2020 statement); only two race in 2027 S1 (`cot`, `tr08`), both already on the site, so nothing to add now. WO11 left `cot` at $11.95: the $2.95 legacy price comes only from a second-hand 2020 quote, not an official page. Change it when an iRacing page or the store shows the price.
- [ ] Self-host the fonts; consider offline support.
- [ ] Steam and Epic prices. Researched 2026-12-13 (Open facts 3): Steam cars and tracks are typically $1 more (official); the holiday offer excludes Steam and Epic accounts (official); Epic car prices, and whether volume discounts and credits apply to Steam and Epic accounts, are UNCONFIRMED. Done in WO11: the offer text follows the official terms and the buy page has the Steam $1 note. Still open: Epic car and track prices, and whether volume discounts and credits apply to Steam and Epic accounts (UNCONFIRMED, not on the site).
- [ ] Setup flag of the three GT3 Regional Tours (`assets/data.js`, RAW): marked open (`O`) without an official source. optimal-lap.gg says fixed; the 2027 S1 PDF does not say. Researched 2026-12-13 (Open facts 1): still UNCONFIRMED. Only a person with the sim can settle it: open each series' details in the iRacing UI, or open the garage in an official session and see what is locked. Then change the flag and remove the `UNCONFIRMED` comment above RAW.

## Done

- [x] 2026-12-13: WO11 (Ege): the two confirmed car packs are charged once in the planner (a real plan with both packs and two tracks: $48.42, was $66.05), the 40% offer text follows iRacing's terms (new accounts only, not Steam or Epic, not renewals), the buy page has the Steam $1 note, legacy prices left as they are (the $2.95 figure has only a second-hand source). Still open: the store price of a pack (login only), the UNCONFIRMED packs, and whether the volume-discount tier counts a pack as one item.
- [x] 2026-12-13: second critic round (C41 to C51, 11 findings) and its fixes, work order WO10: anti-roll bar demo teaches the right way round and cites iRacing, track tiles use the 350 px photos, demo sliders read as meaning, reduced motion keeps the sliders, wrapping contents bar, folded setting blocks on phones, separate price and selected colours.
- [x] 2026-12-13: Yunus's PR #1 (setups: where to start) and PR #2 (WO8a, the 3D core) merged.
- [x] 2026-12-13: planner switch for the 3 unranked series (a sixth category chip and a free-start plan); series rules from the PDF on the series page (minimum entries, split, drops, incident limit, for 128 series checked against the PDF text by script and the rest from the researcher's table); the 404 page works outside the Pages URL (WO9).
- [x] 2026-12-11: first full review cycle, work orders WO1 to WO6 (see `_team/build-log.md`).
