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
