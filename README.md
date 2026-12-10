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
| `/planner/` | Pick cars and tracks, see which series you can race, week by week, with the total price. Plans save in the browser and export or import as JSON |
| `/cars/`, `/tracks/` | Every car and track with photos, prices and the series that use them |
| `/series/` | All series with 4 or more weeks, 12 weeks each, current week highlighted |
| `/setups/` | Fixed vs open setups, a handling-symptom checker, a tyre temperature reader |
| `/gear/` | PC requirements, wheels and pedals, what to upgrade first |

Search anything with `Ctrl+K` (or `/`).

## Run locally

No build step. Any static file server works:

```bash
python -m http.server 8765
```

Open http://localhost:8765/

## How it is built

- Plain HTML, CSS and JavaScript. No framework, no dependencies except Google Fonts (Teko, Archivo).
- `assets/data.js`: all cars, tracks, series and prices, shared by every page.
- `assets/site.js`: header, footer, search palette, scroll progress, photo fallbacks.
- `assets/tokens.css`, `assets/base.css`, `assets/site.css`: the design system (colour tokens follow the iRacing licence colours).
- `planner/planner.js`: the planner logic.
- `assets/setups.js`: the setups symptom data and diagnoser.
- Pages use relative paths, so the site works from `/iracing_guide/` on GitHub Pages and from the root locally.
- `archive/2026s4.html` is the old Season 4 planner.

## Updating for a new season

1. Replace the track, car and series data in `assets/data.js`. Append new ids at the end, never reorder: saved plans point at ids. A track line takes an optional 4th field, its price (default $14.95).
2. Update `SEASON` (label, start date, weeks) and `OFFER` (any new-member offer and its end date) at the bottom of `assets/data.js`. Text marked `data-offer` hides itself once the offer ends.
3. Update the schedule checksum in `planner/planner.js` (`console.assert(... === 31727 ...)`).
4. Check prices on https://www.iracing.com/membership/ and the "checked" date in the footer (`assets/site.js`).

## Notes

- Plans are stored in `localStorage` (`iracing.plans`, `iracing.current`) per address. A plan saved on `localhost` is not visible on the live site: use Export plans, then Import plans.
- Photos are loaded from iRacing's own servers (`s100.iracing.com`) and not copied into this repo. If a photo fails the page falls back to the small version or hides it.
- Track prices added for 2027 Season 1 are assumed $14.95.
- Prices and rules were checked on 10 December 2026 against the iRacing website and Sporting Code V.2026.12.08. They change; confirm before you buy.
