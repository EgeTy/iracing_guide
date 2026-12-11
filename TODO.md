# TODO

Open work for the iRacing Guide. Add new items under "Open", and move an item to "Done" with the date when it is finished. Background: `HANDOFF.md`. Process: `docs/DEVELOPING.md`.

## Open

### Next
- [ ] Owner screenshots, then a hero and start-guide photo pass (C27, C38; 51 tracks still show the store tile).
- [ ] Second critic round on the finished site.
- [ ] 2027 Season 2 data update when iRacing publishes the schedule PDF (README, "Updating for a new season").
- [ ] After 21 Dec 2026: update or remove `OFFER` in `assets/data.js` (the 40% offer ends). `OFFER` only hides the `data-offer` text; the end date is also typed into the page text (`buy/`, `start/`), so edit those too.

### Setups page (`setups/`): key page of the site
Work order WO7 in `_team/work-orders.md` (WO7a and WO7b built and pushed 2026-12-12). Pull before you touch `setups/` or `assets/setups.js`, and say here if you take a part of it.

Make the car setup page detailed and one of the main pages. Follow Hallmark and the Floor rules in `CLAUDE.md` (animate only `transform` and `opacity`, `prefers-reduced-motion` fallback, content visible without JS).
- [x] Expand the page into a detailed car setup guide: fixed vs open setups, what each setting does (tyres, aero, suspension, brakes, differential, gearing), and how to change it step by step.
- [x] Animations that teach, for example how a setting changes the car's behaviour (camber, tyre pressure, ride height, aero balance).
- [x] Deepen the existing handling-symptom checker and the tyre temperature reader. (Done in WO7b: the fixer covers road, formula, oval and dirt by corner phase. The reader uses the 2010 guide's rule of thumb; iRacing gives no separate bands per discipline.)
- [x] Setup guidance per discipline (road, formula, oval, dirt): notes and manual links per discipline, and a start-here note for the BMW M2 CSR.
- [ ] A short start-here note for more cars. Only the BMW M2 CSR has one; the other cars link to their manuals (`_team/content-gaps.md`, section 6, lists which have an iRacing manual).
- [ ] Open for a person with the sim: what a fixed-setup series locks beyond the few driver preferences, whether the garage has an export button, and the current telemetry folder path (all UNCONFIRMED, so not on the page).
- [x] Give the page a prominent place: home page entry, header and search topics.
- [x] Every fact with a source (UNCONFIRMED marked in `_team/content-gaps.md`); update `README.md` and `sitemap.xml` if files or pages change. (Done in WO7b; `sitemap.xml` did not change because no page was added.)

### Later
- [ ] Test with a screen reader (only ARIA attributes were checked).
- [ ] Check the social cards in a real Discord, Reddit and Facebook preview.
- [ ] Model car packs (for example Caterham 420R and Academy sold together); the source is UNCONFIRMED.
- [ ] Add retired and legacy cars (P3).
- [ ] Planner switch for the 3 unranked series.
- [ ] Show series rules from the PDF (minimum entries, split, incident limit).
- [ ] Self-host the fonts; consider offline support.
- [ ] Make the 404 page work outside the Pages URL (`<base href="/iracing_guide/">`).
- [ ] Steam and Epic prices differ (UNCONFIRMED); verify before showing.
- [ ] Setup flag of the three GT3 Regional Tours (`assets/data.js`, RAW): marked open (`O`) without an official source. optimal-lap.gg says fixed; the 2027 S1 PDF does not say. Confirm on iracing.com or in the sim, then change the flag and remove the `UNCONFIRMED` comment above RAW.

## Done

- [x] 2026-12-11: first full review cycle, work orders WO1 to WO6 (see `_team/build-log.md`).
