# Handoff: iRacing Guide (2026-12-11)

Where the project stands, for whoever picks it up next. How to work on it: `docs/DEVELOPING.md`. Rules: `CLAUDE.md`. Agents: `AGENTS.md`.

## State

- Live at https://egety.github.io/iracing_guide/ (GitHub Pages from `main`, root).
- 12 pages: home, start, buy, planner, cars, tracks, series, oval, dirt, setups, gear, plus a 404 page.
- Data for 2027 Season 1 (15 Dec 2026 to 8 Mar 2027): 151 cars, 154 tracks, 133 series, checked against the official schedule PDF.
- First full review cycle done: critique (40 findings), content gaps, work orders WO1 to WO6, all built. See `_team/build-log.md`.

## Open items

From the "Skipped / not checked" lines in `_team/build-log.md`:

- **Owner photography:** the hero, the start-guide steps (C27) and the 404 page (C38) need real in-sim screenshots. 51 tracks still show the store tile, because no racing screenshot was found.
- **Not tested with a screen reader.** Only the ARIA attributes were checked.
- **Social cards:** the tags are live, but no one has seen a card in a real Discord, Reddit or Facebook preview.
- **Car packs** (for example the Caterham 420R and the Academy sold together) are not modelled, so the planner may double-count them. The community source is UNCONFIRMED.
- **Retired and legacy cars** are not added (P3).
- **Fonts** load from Google, not self-hosted. There is no service worker or offline support.
- **Steam and Epic prices** differ, which is UNCONFIRMED and not shown.
- **The 40% offer** ended 21 Dec 2026 and its text is removed from `buy/` and `start/` (WO13). For a new offer, set `OFFER` in `assets/data.js` and mark its text `data-offer`.

## Next

1. Owner screenshots, then a hero and start-guide photo pass.
2. A second critic round on the finished site.
3. The 2027 Season 2 data update when iRacing publishes the schedule PDF (see the README season steps).
