# Handoff: iRacing Guide (2026-12-10)

Copy this to your computer and continue there. Cloud session could not reach your local skills (matt, ponytail, ui, etc.) or your `2in1` folder. Use them locally.

## State

- Repo: https://github.com/EgeTy/iracing_guide (public, `main`).
- Live site: **not confirmed**. Turn on once: repo → Settings → Pages → Deploy from a branch → `main` / `(root)`. URL then: `https://egety.github.io/iracing_guide/`
- Cost: $0 (GitHub Pages, public repo, static files).

| File | What |
|---|---|
| `index.html` | Planner, 2027 Season 1 (15 Dec 2026 to 8 Mar 2027). 41 KB. Photos stripped. |
| `archive/2026s4.html` | Old Season 4 planner, photos stripped. |
| `README.md`, `.nojekyll` | Readme, Pages setting. |

Changes vs your original file:
- Embedded base64 photos removed (was 1.9 MB). Page loads photos from `https://s100.iracing.com/wp-content/uploads/` (the `IMG` const). Not rehosted: iRacing images.
- Removed the self-check assert `...img.startsWith('data:')` (would now log an error).
- Not tested in a real browser with images: the cloud sandbox blocks `s100.iracing.com`. Open the live page and check photos show. If iRacing blocks hotlinks, options: drop photos, or text placeholders.
- Logic unchanged. Headless load: no JS errors; only blocked image requests.

## Your goals (said in chat)

- Free, online, improve it, "cover everything on iRacing".
- App first, UI important.
- First sections chosen: **Start guide**, **Cars + tracks catalog**, **Series + schedule**. Hardware/setup later.

## Planned design (not built, nothing half-pushed)

Multi-page static app, shared shell:

```
index.html      home: season status, stat tiles, cards to sections
start.html      start guide
planner.html    current planner (move index.html here)
catalog.html    cars + tracks, search, free/paid filter, dialog with series per item
series.html     all series, filter, expandable 12-week track list
assets/site.css design system, light + dark tokens
assets/data.js  TRACKS, CARS, SETS, RAW, RING, SERIES, LIC  (from `const IMG=` to `const LIC=`)
assets/common.js $, money, tag, photo, esc, carParts, needs, weekDate
assets/shell.js top bar, bottom tab bar, theme toggle, service worker register
manifest.webmanifest, sw.js, icons   installable, offline
```

How to split `index.html` (done once, then reverted): lines from `const IMG=` to `const LIC='RDCB';` go to `data.js`. Helpers listed above go to `common.js`; delete them from the planner script (duplicate `const` throws). Keep `pic = path => IMG + path`.

UI direction: race-control timing screen. Condensed caps headings (Barlow Condensed), Barlow body, tabular numbers. Top bar on desktop, bottom tab bar on phones. Light + dark via tokens (`:root`, `prefers-color-scheme`, `[data-theme]`). Licence colours: R `#e5484d`, D `#f08a35`, C `#e8b620`, B `#3fae5f`, A `#3b82f6`. Price amber, free green. Photo `onerror` fallback + `referrerpolicy="no-referrer"`. On phones, show the cart total as a fixed pill above the tab bar. Footer on every page: "Unofficial fan tool, not affiliated with iRacing."

Planner traps (from earlier handoff, still true):
- Saved plans point at car and track ids. Append new ones at the end, never reorder.
- Plans live in `localStorage` (`iracing.plans`, `iracing.current`) per address. The Pages URL does not see plans saved on `localhost`. **Add export/import** before telling people to move.
- Update the schedule checksum assert (`31727`) when data changes.
- Prices of tracks added for 2027 assumed $14.95. "Circuit Park Zandvoort 2009" counted as Zandvoort. PDF read by script, spot-checked.

## Facts found for the Start guide (web search snippets, 2026-12-10)

Snippets only, full pages not read. Re-check before publishing.

- Licence classes R, D, C, B, A. Safety Rating (SR) scale 0.00 to 4.99, each class has its own SR. Start: Rookie, SR 2.50, every category. [Sporting Code](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Sporting_Code.pdf) (V.2026.09.09), [Licence classes](https://www.iracing.com/getting-started/getting-started-license-classes/)
- Rookie to D: 4 ranked time trials or 2 ranked races, plus minimum SR. Rookie fast track at SR 3.0. D up to A: fast track at SR 4.0. Season end: SR 3.0 and participation met = promotion. Source: [Graduating from Rookie](https://support.iracing.com/support/solutions/articles/31000173706-graduating-from-rookie-class), Sporting Code.
- Demotion below 2.00 SR: **2021 rule only**, check current code.
- Incidents: 0x light contact, 1x wheels off, 2x loss of control, 2x contact with object. A 4x tier not confirmed. [SR how-to](https://support.iracing.com/support/solutions/articles/31000156960-iracing-how-to-safety-rating)
- iRating: per category, zero-sum, changes after each ranked race from the iRatings in your split, sets Strength of Field. Start value **not confirmed** (2010 guide said 1600). [Licence progression](https://www.iracing.com/license-progression/)
- Membership since 18 Aug 2026: $14.75 / month, $37.50 / 3 months, $124.50 / year, $222.50 / 2 years. 40% off for new members until 21 Dec 2026. Includes 32 cars and 29 tracks. Rookie cars and tracks free. [Membership](https://www.iracing.com/membership/), [Pricing update](https://www.iracing.com/iracing-subscription-pricing-update-july-2026/)
- Store (from planner footer): car $11.95, track $14.95, legacy $2.95. 10% off 3+ items, 15% off 6+ (items under $5 excluded).

## Cloud session limits (why this moves local)

- No access to `iracing.com` hosts (network allowlist). You declined adding hosts. Locally you can fetch the full cars/tracks/series pages and the Sporting Code PDF directly.
- GitHub repo creation and Pages enable API were blocked. You did them by hand.
- `WebSearch` worked but returns summaries, not full tables.

## Next steps

1. Enable Pages, open the live URL, check photos load.
2. Build the shell + design system + split files above. Keep planner behaviour identical, test with the assert line.
3. Add plan export/import (JSON file), then PWA.
4. Fill Start guide from the facts above after checking full pages locally.
5. Catalog and Series pages from `data.js` (no new data needed).
6. Later: A-class and oval/dirt series (not in the PDF data), hardware guide, per-season data update script (PDF to `data.js`).
