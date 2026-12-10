# Handoff: iRacing Guide (2026-12-10)

Multi-page static site, built locally, **not yet committed or pushed**. Repo: https://github.com/EgeTy/iracing_guide (`main`, GitHub Pages from root).

## What exists

See `README.md` for pages and structure. Shared data in `assets/data.js`, shell in `assets/site.js`, design in `assets/*.css`.

Design direction: iRacing licence stripe (red to blue) as the colour system, Teko + Archivo, slanted buttons, scroll progress bar that goes from red to blue.

## Checked

- Every page loads with no console errors; planner asserts pass.
- No horizontal scroll at 375 px on any page.
- Setups tools (symptom checker, tyre reader), buy calculator and search palette give sensible output.
- 172 photo URLs exist on `s100.iracing.com`.
- Lint: Hallmark `sloplint` 0 FAIL, 0 WARN (its render tier was not run).

## Not checked / open

- Safety rating rule for C to B promotion was not confirmed in the Sporting Code, so the copy does not state it.
- iRating start value not confirmed, so the copy does not state it.
- Track prices for 2027 S1 tracks assumed $14.95.
- 40% new-member holiday offer end date (21 Dec 2026 per search snippet) not verified on iracing.com.
- Hardware advice is general, not benchmarked.
- Photos are hotlinked from iRacing. If they block hotlinks, pages fall back to the thumbnail, then to a plain tile.
- View transitions and scroll-driven animation only run in browsers that support them (Chromium); others get the plain page.
- Google Fonts is loaded from Google. Self-host if that matters.
- 404 page uses `<base href="/iracing_guide/">`, so it only works on the Pages URL.

## Ideas not built

- PWA (manifest, service worker, offline).
- A-class, oval and dirt series (not in the source data).
- Script to turn the season PDF into `data.js`.
- Per-car guide pages with setup notes.
