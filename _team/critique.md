# iRacing Guide: critique

## Round 2 (13 Dec 2026)

Critic session, 13 December 2026. I audited the live site, https://egety.github.io/iracing_guide/, at 375, 768, 1280 and 1920 px. Live is local `HEAD` 69cd07f. `git pull` was blocked by the coordinator's uncommitted `_team/work-orders.md`, and I did not stash or reset it. `origin/main` (b4f4acf) only changes `AGENTS.md`, `TODO.md` and `_team/work-orders.md`, so the site files I audited match it.

The working tree also holds a builder's uncommitted work order: `404.html`, `series/`, `planner/`, `assets/times.js`, `assets/data.js`, and new car notes in `setups/`. I did not audit those edits.

What I checked:
- Every page's console, horizontal scroll, canonical and OG tags.
- All 59 source links on the setups page.
- The 11 sitemap URLs.
- Image sizes on the cars and tracks grids.
- Sloplint on 13 files: 0 FAIL, the same 2 REFLEX (the hero words) and 1 F3 on `site.css` alone as before.

New screenshots are named `_team/shots/r2-*.jpg`.

**Count of new findings:** 1 blocker, 2 major, 7 minor, 1 polish (11 findings, C41 to C51).

Verdict in one line: round 1 is almost all fixed, and well. The new setups page is the best page on the site. But one of its five animations teaches the opposite of the truth, its sliders don't work well with a screen reader, and the tracks grid got 6 times heavier when the real photos went in.

### Round 1 status

| Id | Status | Evidence |
|---|---|---|
| C1 | fixed | `index.html:81` is a static "$11.95"; the count-up code is gone. |
| C2 | fixed | Bento uses grid areas (build log WO1.2). |
| C3 | fixed | 29 F, 26 O, 6 OF from the PDF; series rows label "Fixed setup" / "Open setup" (`series/index.html:85`). GT3 Regional Tours stays UNCONFIRMED (in TODO). |
| C4 | fixed | Below 76rem there is a "Menu" dialog with the tower rows; 64 px opaque header at 375. Exception: 404 page, see C50. |
| C5 | fixed | "Pause motion" (`aria-pressed`) on the hero; `html.paused` stops the lane; it is hidden under reduced motion. The new setups demos don't honour it (C45). |
| C6 | partly | Cars: 151 of 151 tiles have `srcset` with the 350 file. Tracks: the new real photos are 1024 px files with no `srcset`, about 6 times heavier (C42). |
| C7 | fixed | canonical, og:*, twitter card, theme-color, manifest, touch icon, `sitemap.xml` (11 URLs, all 200) on every page. Small note in C51. |
| C8 | fixed | Combobox ARIA (`site.js:136`), accent folding, 26 topics, Esc. |
| C9 | fixed | "My licence" chips replace the canB box; visible group labels; "how it works" strip; `jump()` scrolls to the schedule (`planner.js:27`); My plans only when saved (`planner.js:93`). |
| C10 | fixed | Week cells are `<button aria-pressed>` with full labels (`planner.js:170`); `thead` is sticky inside the box (`site.css:295`); rows are sorted; the mobile first column is 120 px. |
| C11 | fixed | °C/°F chips, fixed °C bands, worked example by default. |
| C12 | fixed | Ladder rungs state the rule (`index.html:171-175`); "32 free cars" everywhere; "13 of the 32" on buy is computed; "3 budgets" now matches the gear page. |
| C13 | fixed | Gear page has 1,321 words, three budget tiers with makers' links, and photos. |
| C14 | fixed | `cars/#amg3` opens the dialog (checked at 1920); specs and series lists are in the dialogs. |
| C15 | partly | Tile filter and caption gradient are done. The page-head photos are still store art with brand logos at top right: "Motorsport" on setups, "CHEV" on oval, the AMG wordmark on the home hero at 1920. See `shots/r2-oval-375-pagehead-logo.jpg`. The real fix (owner photos) is in TODO. A cheap step now: `object-position: 30% 50%` plus a larger scale on `.pagehead img`, so the logo corner crops out. |
| C16 | fixed | `openHash()` runs once; open rows are kept in a Set. |
| C17 | partly | Tower, steps and facts are neutral now. `--lic-c` (yellow) is still the site's general accent: prices `site.css:99`, nav and contents underline `:31`/`:417`, bullets `:241`, slider `:92`, button hover `:79`. `--lic-b` (green) marks every "selected" state (`:126`, `:131`, `:257`). Fix: add `--color-price` and `--color-selected` tokens with their own hue (or ink), and keep `--lic-*` for licence chips, the ladder and the stripe. |
| C18 | partly | Three openings differ now; the rest of the sections still open with the same heading-plus-stripe-plus-lede block. Fine to leave. |
| C19 | fixed | Rung hover lift removed; buy free-car tiles are links. |
| C20 | fixed | Planner buttons use `.btn`, `.btn--primary` and `.btn--del`. |
| C21 | fixed | Bottom `.pbar` total on phones (seen at 375: "0 items $0.00"). |
| C22 | fixed | `sync()` on keystroke; the table is not rebuilt (`planner.js:254`). |
| C23 | fixed | `OFFER` in `data.js:749`; `[data-offer]` hidden after 22 Dec (7 nodes on buy). The update after 21 Dec is in TODO. |
| C24 | fixed | Mobile hero shows the photo, caption and a 2 by 5 tower. |
| C25 | fixed | Decorative `alt=""` where a caption names the item. |
| C26 | fixed | Dialog title size, 38svh photo cap, 48 px Close button. |
| C27 | open (TODO) | Needs owner screenshots. |
| C28 | fixed | Start page tables split; columns dropped when every row reads n of n. |
| C29 | fixed | Three flat `<link>`s; Teko 500 dropped. Self-hosting is in TODO. |
| C30 | fixed | "Unofficial fan guide" under the wordmark. |
| C31 | fixed | Calculator clamps to each input's `max` (`buy/index.html:115`). |
| C32 | fixed | Empty state offers chips. |
| C33 | fixed | Free-car grid at 200 px. |
| C34 | fixed | Rungs align to the top. |
| C35 | fixed | The tyre reader shows the worked example. |
| C36 | fixed | No double gap before the footer. |
| C37 | partly | Scale 1.04 hides the edge; logos remain (see C15). |
| C38 | open (TODO) | 404 still has no picture; owner photo item. |
| C39 | fixed | The key hint reads "⌘ K" on Mac and iOS (`site.js:11,19`). |
| C40 | fixed | Cells say Race, Need car or the price, and the legend says so. |

Summary: 32 fixed, 6 partly, 2 open (both owner items in TODO).

---

### Blocker

### C41 · blocker · The anti-roll bar animation teaches the opposite, and is drawn mirrored
- **Where:** `assets/demos.js:67-78` (roll `draw`), `setups/index.html:179` (aria-label), `:182-188` (SVG), `:190` (caption). Shot: `shots/r2-setups-1280-roll-softer-mirrored.jpg`.
- **What:** There are two errors.
  1. **The physics is wrong.** `'--lift': Math.max(0, roll - 5) * 0.9` with `roll = (1 - v) * 8 + 1` lifts the inside wheel only when the bar is soft (v = 0 gives roll 9 and lift 3.6; v = 1 gives roll 1 and lift 0). The aria-label says so too: "With a softer anti-roll bar … the inside wheel lifts". In reality a stiffer bar moves more of the load transfer to that end, so that end's inside wheel unloads and lifts. That is why a very stiff rear bar lifts the inside rear wheel. A softer bar lets the body roll more, but it keeps the inside wheel loaded. So the demo shows the body roll right and the wheel lift wrong.
  2. **It is mirrored.** The caption says "Left-hand corner, seen from the front". Seen from the front, the car's left (the inside) is on the viewer's right, and the body should drop to the viewer's left. The SVG rotates positive (clockwise), so the viewer's right side drops and the viewer's left wheel lifts. That is correct only seen from behind.
- **Why:** This is the page's headline feature, and its own brief says the animations must teach. A beginner who watches it learns the wrong link between bar stiffness and wheel lift. The text next to it is right, so the page contradicts itself.
- **Fix:**
  - In `draw`: keep `--roll` as it is, and make the lift grow with stiffness: `'--lift': Math.max(0, v - 0.6) * 9`. This is about 3.6 at fully stiff, and 0 at middle or softer.
  - Add a sentence at the stiff end: "Very stiff: that end's inside wheel can lift."
  - Then either change the caption to "seen from behind", or flip the drawing. To flip it, use `rotate(calc(var(--roll) * -1deg))` and move the `d-m` lift class and its `translateY` from the `x="-40"` tyre to the `x="31"` tyre.
  - Update the aria-label to match: "…the body leans further to the outside; with a stiffer bar, that end's inside wheel can lift…".
  - Source (researcher, 13 Dec, in `content-gaps.md` under "C41 source"): iRacing 2010 Car Setup Guide, "e) Roll Bars", says a stiffer bar at one end puts more load on that end's outside tyre; the Dallara IR18 manual V3, p. 21, describes an inside front tyre lifting when the rear is soft. No iRacing text says one stiff bar alone lifts a wheel: say "goes light, and can lift when that end is much stiffer than the other", not "lifts".

### Major

### C42 · major · The tracks grid downloads 1024 px screenshots for 280 px tiles
- **Where:** `assets/trackphotos.js:1-7` (the first photo is the grid tile, "the 1024x576 copy where iRacing has one"); `photo(t,'',false,true)` in `tracks/index.html`. Shot: `shots/r2-tracks-375-grid.jpg`.
- **What:** At 375 the tiles load files such as `mugello-circuit-1-1024x576.jpg` (89 KB), `06-1-1024x576.jpg` (121 KB) and `auto-club-web-1-1024x576.jpg`. 81 of the 153 track lines use a 1024 file as the tile, and no tile has `srcset` (`srcset: 0` of 155 images). Scrolling the grid pulls about 8 to 9 MB.
- **Why:** WO3 fixed C6 for the cars. WO4's real photos brought the weight back on the page that has the most pictures. On a phone with a data plan this is the heaviest page on the site.
- **Fix:** WordPress made a `-350x197` copy of every upload. I checked 13 of the 81 tiles and all 13 returned 200, at 13 to 20 KB each.
  - In `trackphotos.js`, give each tile a small URL: `p.replace('-1024x576', '-350x197')`.
  - Emit `srcset="small 350w, big 1024w"` with the same `sizes` the cars use. That rule is already in `photo()`, so pass `small` in.
  - Keep the 1024 file for the dialog.
  - The `m<id>/<n>` members-assets files have no small copy. Keep those on the store tile (the `~` rule already does this for large ones).
  - The builder should HEAD-check all 81 small URLs, as was done in WO4.

### C43 · major · The demo sliders say numbers, not meaning, to assistive tech
- **Where:** `assets/demos.js:89` (`aria-live="polite"` on the sentence), `:97` and `:120` (live switched off while playing), `:111-115` (range inputs); `assets/site.css:92`.
- **What:**
  - (a) There is no `aria-valuetext`, so a screen reader announces "0.35" for a slider whose only meaning is Softer to Stiffer.
  - (b) The `<label>` wraps the name and the two end words, so the accessible name is "Anti-roll bar Softer Stiffer".
  - (c) The sentence is `aria-live="polite"` and is rewritten on every `input` event, so dragging queues a stream of announcements. During Play, live is set to `off` and only set back to `polite` in `stop()`, after the last sentence was written. The final state is never announced.
  - (d) At 375 the range input is 16 px tall: the thumb is the only target, under 44 px.
  - The build log's "Not checked" lists the screen-reader test. This finding is about the attributes, which are clearly wrong without one.
- **Why:** The demos are the page's teaching tool. With a keyboard and a screen reader, each one reads as a bare number between 0 and 1.
- **Fix:**
  - Set `inp.setAttribute('aria-valuetext', ['Softest', 'Softer', 'Middle', 'Stiffer', 'Stiffest'][Math.round(v * 4)])`. Use per-control words from `controls`: lo and hi, with "middle".
  - Put the end words in `aria-hidden` spans, outside the label's name, or give the input `aria-label={name}`.
  - Announce only on `change` (pointer up or key), not on `input`: keep live `off` and copy the sentence into a separate `polite` node on `change` and at the end of Play.
  - Give `.demo__row input[type=range]` `min-height: 44px` (the track can stay thin).

### Minor

### C44 · minor · Reduced motion takes the sliders away
- **Where:** `assets/demos.js:100-108`.
- **What:** Under `prefers-reduced-motion` each demo swaps its slider for two still buttons ("Softer" and "Stiffer") and starts on the end state.
- **Why:** A slider the user drags is not motion the user didn't ask for. Reduced motion should stop autoplay, Play and the `.d-m` transitions, which `site.css` already removes. It should not take away the in-between states, which are the lesson ("a middle bar: between the two").
- **Fix:** Keep the sliders under reduced motion. Drop only the Play button and the IntersectionObserver autoplay. The two stills can stay as extra quick buttons.

### C45 · minor · Demos autoplay for 5.1 s and ignore the site's own Pause
- **Where:** `assets/demos.js:121` (`1700 * (keyframes - 1)` = 5.1 s for the 4-keyframe demos), `:134` (autoplay at 60 % visible).
- **What:** Each demo plays once by itself when it scrolls in, and it runs for more than 5 s. Up to five can start as you scroll. Pressing "Pause motion" on the home page sets `html.paused` (`index.html:153`), but the demos never check it. There is no Stop: Play stays "Play" while it runs.
- **Why:** WCAG 2.2.2 covers motion that starts by itself and lasts more than 5 s, and so does Hallmark gate 18. The site has a pause control, so it should mean "pause everything".
- **Fix:**
  - Use `1600 * (n - 1)` (4.8 s), or autoplay only the first keyframe pair.
  - Skip `run()` when `document.documentElement.classList.contains('paused')`.
  - Make the button read "Stop" with `aria-pressed="true"` while playing.
  - Keeping the pause state in `localStorage` would carry it from the home page to the setups page. Optional.

### C46 · minor · Demo labels render at about 10 px
- **Where:** `assets/site.css:450` (`.d-label { font: 500 5px … }` in a 160-wide viewBox). Shot: `shots/r2-setups-375-camber.jpg`.
- **What:** At 375 the SVG is 295 px wide, so 5 viewBox units are about 9 to 10 CSS px, in the muted grey. The labels carry meaning ("Yellow: the bar", "Rear", "Front", "Car").
- **Why:** This is under Hallmark gate 75 (functional text at 11 px or more) and hard to read on a phone.
- **Fix:** Use `font-size: 6.5px` (about 12 px at 375 and 18 px at 1280) and `fill: var(--color-ink-2)`. Or move the key ("Yellow: the gap to the track") out of the SVG into the `figcaption` as HTML text.

### C47 · minor · Ride-height gap markers sit beside the car, not under it
- **Where:** `setups/index.html:209-210` (bars at x = 9 and x = 148). The car body spans x = 24 to 136 (`translate(80 80)`, path −56 to 56). Shot: `shots/r2-setups-1280-ride.jpg`.
- **What:** The yellow "gap to the track" bars stand outside both ends of the car, so they don't read as the floor-to-track gap. When the car pitches, the bars change length, but the car's floor visibly doesn't touch them.
- **Why:** The demo is meant to show rake as two gaps under the floor.
- **Fix:** Move the bars under the floor, between the floor line and the ground, in the overhangs: about x = 30 for the rear and x = 130 for the front (the wheels sit at 44 and 116). Or draw the gap as a bracket from the floor's own y to the ground line. Anchor the scale at the ground: `transform-origin: bottom` (`transform-box: fill-box`).

### C48 · minor · The contents bar hides half its links below 60rem
- **Where:** `assets/site.css:414` (`overflow-x: auto; scrollbar-width: none`) and `:419` (static and label hidden under 60rem). Shot: `shots/r2-setups-768-toc-clipped.jpg`.
- **What:** At 375 the list is 880 px wide in a 343 px box. At 768 it cuts off mid-word ("By discipli"). Nothing shows that it scrolls: no scrollbar, no fade, no arrow. "Read your tyres", "By discipline" and "Sources" are invisible on phones. Below 60rem the bar is also not sticky, so it only helps at the top of a 31,576 px page.
- **Why:** On mobile, the contents bar is the main way to move around the longest page on the site.
- **Fix:** Under 60rem, let `.toc ol` wrap to two rows (`flex-wrap: wrap`, smaller padding). Or keep one row and add `mask-image: linear-gradient(90deg, #000 85%, transparent)` with `scroll-snap-type: x proximity`. Also add a "Contents" link back to the bar at the end of each `.setgroup`.

### C49 · minor · The setups page is 31,576 px tall on a phone
- **Where:** `setups/index.html` (14 `.setting` blocks, each fully open). Sloplint counts 5,565 visible words.
- **What:** At 375 every setting shows its head, demo, Turn up, Turn down, Careful and Sources in full. The fixer and the tyre reader come after about 20 screens.
- **Why:** The two most useful tools for a beginner ("Car fighting you?" and "Read your tyres") sit at the bottom of a very long scroll. C48 makes it worse.
- **Fix:** Pick one:
  - Move `#diagnose` and `#tyres` above `#settings`. They answer "what do I change", and the settings explain why.
  - Or, under 60rem, wrap each setting's "Turn up / Turn down / Careful / Sources" in `<details>` with the demo left open.

### C50 · minor · The 404 page shows the no-JS header
- **Where:** `404.html` `<head>`. Every other page has `<script>document.documentElement.classList.add('js')</script>` (for example `index.html:25`). Shot: `shots/r2-404-375-nojs-header.jpg`.
- **What:** On `/iracing_guide/does-not-exist/` at 375, the header is 112 px with the old scrolling nav, the Menu button is hidden, and the search button shows "Ctrl K". `site.js` runs, but the `.js` rules (`site.css:38-39`) never apply.
- **Why:** This page catches every broken link from outside, so it is many people's first view of the site.
- **Fix:** Add the same one-line script to `404.html`, after the `<base>` script. The builder is editing `404.html` right now (WO: "404 page works everywhere"), so it fits in that change.

### Polish

### C51 · polish · `robots.txt` under `/iracing_guide/` is never read
- **Where:** `robots.txt`.
- **What:** Crawlers only read `https://egety.github.io/robots.txt` (the domain root), which this repo doesn't control. The `Sitemap:` line in the project file is never seen.
- **Fix:** Keep the file, which does no harm. Submit `https://egety.github.io/iracing_guide/sitemap.xml` in Google Search Console and Bing Webmaster Tools (owner task, needs a sign-in). Add one line to `README.md` so nobody relies on `robots.txt`.

---

### Checked and fine

- **Console:** no errors from the site on any of the 12 pages (home, start, buy, planner, setups, cars, tracks, series, oval, dirt, gear, 404). The CORS errors in my log came from my own link checks.
- **Horizontal scroll:** none at 375, 768 or 1920 on every page I opened (`scrollWidth` equals the viewport minus the scrollbar).
- **Sources:** all 59 links on the setups page work. 40 of 59 are iRacing PDFs, articles and support pages, all 200. The 16 YouTube videos all exist (oEmbed titles match their labels). Coach Dave and Driver61 answer 403 to scripts: see "For the researcher".
- **Sitemap:** 11 URLs, all 200. Canonical, OG and twitter tags are on every page; og.jpg is 1200×630.
- **Fixer** (`#diagnose`): 4 discipline chips and 10 symptoms with `aria-pressed`; ordered fixes with a "one at a time" line; the MX-5 caveat; works at 375.
- **Tyre reader:** labelled number inputs; °C/°F toggle; the not-live note is sourced to the black box support article; the unit assumption is stated openly on the page.
- **Demo maths:** camber (rotation direction, hot inside edge), pressure (tall middle, hot centre) and aero balance (arrows and from-above slip) are drawn the right way round.
- **Play and Reset:** real `<button>`s, 48.8 px tall; Reset stops and restores.
- **Contents bar at 1280:** sticky under the header; `aria-current="location"` follows the scroll.
- **Header at 1280:** all 10 links fit. The Menu dialog works at 375 and 768.
- **Cars:** 151 of 151 tiles have `srcset`; `#amg3` deep link opens the dialog at 1920.
- **Planner at 375:** licence chips, the "how it works" strip and the pinned total bar.
- **Buy:** offer nodes are all marked `data-offer`.
- **Sloplint:** 0 FAIL on 13 files.

### For the researcher

1. **Anti-roll bar and wheel lift (C41).** Find one primary source for "a stiffer bar at one end raises that end's share of lateral load transfer, so its inside wheel unloads or lifts; a softer bar rolls more but keeps it loaded". Check the Skip Barber tuning guide 2011 (already linked on the roll block), iRacing's 2010 Car Setup Guide, or a Commodore's Garage article. Quote the page.
2. **Unit of the 2010 guide's camber rule.** The tyre reader reads "about 10 degrees, give or take 5" as °C, and the page says this is a guess. The display unit in iRacing follows each member's setting, so the guide could mean either. If the guide meant °F, the band is about 3 to 8 °C, not 5 to 15 °C, and the reader's verdicts shift. Check whether the PDF shows a unit anywhere near the tyre temperature section, or whether a later iRacing source (a Commodore's Garage tire article or a car manual) gives a °C target spread.
3. **Coach Dave Academy (7 links) and Driver61 (1 link)** return 403 to scripts, so I couldn't verify them. Open them in a browser, check they still say what the setups page cites, and note the access date.
4. **Small track images (C42).** Confirm the `-350x197` copy exists for all 81 tracks whose tile is a 1024 file. I sampled 13 and all were 200.
5. **Pagehead art (C15).** Find out whether iRacing's car pages have gallery screenshots, the way the tracks have (`*-screenshot-*-1024x576.jpg`), so the page heads can use an in-sim shot with no brand logo.

### The 5 changes that would most raise the wow factor now

1. **Make the fixer drive the demos.** In "Car fighting you?", each fix ("Softer front bar") gets a "Show me" link. It scrolls to that setting, sets the slider to that end, and plays the change once. The diagnosis and the animation become one lesson, which no other iRacing guide has. `setups.js` already knows each fix's setting, and `demos.js` already has `v` and `sync()`; it needs one exported `set(demo, value)`.
2. **Show load, not just lean.** Fix C41, then add a small four-tyre load strip (four bars, top view) under the roll, aero and ride demos, so the user sees which tyre is working. It is the most important idea in setup, it is hard to picture, and the planned 3D car (WO8) can reuse the same numbers.
3. **Put the two tools first on mobile.** Lead the setups page with "Car fighting you?" and "Read your tyres" (C49), with the 14 settings as a reference below. A wrapping contents bar (C48) makes the page feel like an app, not an article.
4. **Real photos, fast.** Ship C42 so the tracks grid is light, then reuse the same rule for the page heads (C15). That gives in-sim shots everywhere and no brand logos at the top right of every page.
5. **One motion switch for the whole site.** "Pause motion" pauses the hero, the lane and the demos, and is remembered between pages (C45). It is a small thing that makes the site feel made with care, and it closes the last WCAG 2.2.2 gap.

---

## Round 1 (10 Dec 2026)

Critic session, 10 December 2026. Reviewed the live site (https://egety.github.io/iracing_guide/, identical to local `main` at 81a756c) in a browser at 375, 768, 1280 and 1920 px. Every control was clicked or driven by script. I also read every source file and ran Hallmark `sloplint` (0 FAIL, 0 WARN, 2 dismissed; the render tier could not run because puppeteer-core is not installed) and the Hallmark audit gates, judged from my own screenshots. ui-ux-pro-max guidelines were checked for carousel control, sticky headers, chip semantics and search.

Screenshots are in `_team/shots/` and are named in each finding.

**Count:** 3 blocker, 14 major, 15 minor, 8 polish (40 findings).

Verdict in one line: the system is good (the licence stripe, Teko, slanted buttons, dark asphalt, real photos), but the home page ships two visible bugs, the photos are iRacing's store tiles rather than racing pictures, the planner is hard to learn, and the site cannot be shared well (no social cards). Fix the blockers and C4 to C10 before promoting it anywhere.

---

## Blockers

### C1 · blocker · Home price fact turns "$11.95" into "12"
- **Where:** `index.html:63`, `assets/site.js:53-61`
- **What:** The count-up animates `data-count="11.95"` with `Math.round(end * …)` and writes the bare number. After it runs, the fact reads **12**, without the dollar sign or the cents. Confirmed in the browser: `["12", "$14.95", "15%"]`. Shot: `shots/home-1280-countup-bug.jpg`.
- **Why:** It shows a wrong price on the home page of a buying guide.
- **Fix:** In `site.js`, keep the format. Read `el.dataset.prefix || ''` and the decimals from the data value, then write `el.textContent = prefix + (end * eased).toFixed(decimals)`. In HTML use `<span class="fig price" data-count="11.95" data-prefix="$">$11.95</span>`. Or delete `data-count` from line 63; it is the only user.

### C2 · blocker · Home bento grid has big holes at desktop
- **Where:** `assets/site.css:198-202`, tile order from `index.html:154-161` (a, d, b, c, e)
- **What:** In a 6-column grid, `a` spans 3x2 and `d` spans 1x2. Then `b` (span 3) cannot fit next to them and drops to row 3. The result: columns 5 and 6 are empty on rows 1 and 2, and row 4 holds `e` alone. Shot: `shots/home-1280-bento-holes.jpg`.
- **Why:** It is the last thing on the home page, and it looks broken.
- **Fix:** Use explicit areas.
  ```css
  .bento { grid-template-areas: "a a a b b d" "a a a c e d"; grid-template-rows: repeat(2, clamp(150px, 15vw, 230px)); grid-auto-rows: unset; }
  .bento .a { grid-area: a; } .bento .b { grid-area: b; } .bento .c { grid-area: c; } .bento .d { grid-area: d; } .bento .e { grid-area: e; }
  ```
  Remove the `span` rules at line 201. Keep the 2-column mobile rule at line 202, with `grid-template-areas: none` and `grid-area: auto` inside it.

### C3 · blocker (verify first) · Rookie series are labelled "Open setup"
- **Where:** `assets/data.js:339-399` (last field of each `RAW` line), rendered at `series/index.html` line 38 and in the setups split (`setups/index.html:79-81`)
- **What:** The data marks 49 of 61 series as open and only 6 as fixed. All four rookie series (Global Mazda MX-5 Cup, M2 Cup, Formula 1600 Rookie, Formula Vee) show "Open setup". As far as I know, iRacing's rookie and most D-class series run fixed setups. The `O` / `F` / `OF` column from the source schedule probably means something else, or was transcribed wrong.
- **Why:** The setups page tells newcomers that fixed series are "the best place to learn". The data then says almost nothing is fixed, and the rookie series are open. A beginner reads it and is misled.
- **Fix:** Researcher: confirm the setup type of every series against the 2027 S1 schedule PDF and correct the last field in `RAW`. Builder: until then, hide the "Open setup" / "Fixed setup" label on the series page and the split facts on the setups page.

---

## Major

### C4 · major · Mobile and tablet nav hides half the sections; the header lets content show through
- **Where:** `assets/site.css:23`, `:27`, `:36`
- **What:** At 768 px the nav is clipped after "Tracks". At 375 px it is clipped after "Cars". Series, Setups and Gear sit off-screen in a horizontal scroller with no fade, arrow or scrollbar. On mobile the sticky header is 112 px tall (14% of an 812 px screen). Its background is 92% opaque with no blur, so chips and text show through it while you scroll. Shots: `shots/home-768-nav-cut.jpg`, `shots/home-375-hero.jpg`, `shots/planner-375-header-bleed.jpg`.
- **Why:** Most first visits from Reddit or Discord are on phones. Half the guide cannot be found there.
- **Fix:** Below 60rem, replace the inline nav with a "Menu" button that opens a full-screen `<dialog>`. The dialog lists the 8 sections as the home tower does, with the coloured rows; reuse `.tower` styles. The mobile header then drops to 64 px. Make `.top` opaque: `background: var(--color-paper)`, or keep 92% and add `backdrop-filter: blur(12px)`. If you keep the scroller, add `mask-image: linear-gradient(90deg, #000 85%, transparent)` on `.nav` so it is clear there is more.

### C5 · major · Auto-rotating hero and endless car lane have no pause control (WCAG 2.2.2, Hallmark Floor 18)
- **Where:** `index.html:117-123` (5.2 s rotation), `assets/site.css:173-174` (110 s marquee)
- **What:** The hero photo changes every 5.2 s and pauses only while the pointer or focus is on the tower. On mobile the tower is hidden, so nothing pauses it. The lane pauses on hover only; keyboard users tab through 30 links that keep moving.
- **Fix:** Add one visible toggle in the hero's corner. Reuse the `.hero__cap` box: "Pause" / "Play", a `<button aria-pressed>`, that stops both the timer and the lane (`.lane__track { animation-play-state: paused }` via a class on `<html>`). Also pause the lane on `:focus-within`, and pause the hero while the pointer is over the hero itself, not only the tower.

### C6 · major · Image weight: full-size photos everywhere, and a wasted hero download
- **Where:** `tracks/index.html:49` (`photo(t,'',true)` in the grid), `assets/data.js:283` (car `img` is the 1024x576 file), `index.html:20` + `:105` + `:115`
- **What:**
  - The tracks grid loads the **full-size** file for all 91 tracks (Spa 226 KB, Silverstone 242 KB), shown at 275 px. Scrolling the page pulls about 13 MB.
  - Every car "thumbnail" is the 1024 px file (~75 KB), even at 72 px in the search palette and 112 px in tables. iRacing has a `-350x197` copy (~17 KB) and a `-768x432` copy.
  - The hero HTML preloads the Porsche 963 photo (166 KB). The script then removes it and shows the AMG at index 2 (`go(2)`), so the first paint is a different picture and the first download is thrown away. The HTML caption also says "Porsche 963 GTP" until the script swaps it.
- **Fix:**
  - Tracks grid: `photo(t)`, not `photo(t,'',true)`. Keep `true` only in the dialog.
  - Cars: change `photo()` in `data.js:418` to emit `srcset="${o.small} 350w, ${o.img} 1024w" sizes="(max-width: 40rem) 50vw, 320px"`, with `small: pic(img+'-350x197.jpg')` on each car. The existing `error` fallback in `site.js:44` already covers a missing size.
  - Hero: make the static `<img>` the AMG big photo with `fetchpriority="high"` and caption "Mercedes-AMG GT3 2020", and do not remove it. Have `go()` reuse it as `imgs[2]`.

### C7 · major · Nothing for sharing or search: no social cards, canonical, sitemap or manifest
- **Where:** `<head>` of all 10 pages (for example `index.html:4-12`); site root
- **What:** There are no `og:*` or `twitter:*` tags, no `<link rel="canonical">`, no `robots.txt`, no `sitemap.xml`, no JSON-LD, no web manifest, no `apple-touch-icon` and no `theme-color` (all checked: 404 or absent).
- **Why:** The goal is to pull people in. A link pasted into Discord, Reddit or WhatsApp shows a bare URL with no picture. That is the main way a fan guide spreads.
- **Fix:** On every page add `og:title`, `og:description` (reuse the meta description), `og:url`, `og:type=website` and `og:image`. Use a 1200x630 card committed to the repo (`assets/og.jpg`): dark asphalt, the licence stripe, the page title in Teko. A self-made card is safer than hotlinking iRacing's photo. Also add `twitter:card=summary_large_image`, `<link rel="canonical" href="https://egety.github.io/iracing_guide/<page>/">`, `<meta name="theme-color" content="#10131a">`, a 180 px PNG `apple-touch-icon`, a `site.webmanifest`, and `robots.txt` plus `sitemap.xml` listing the 9 pages. On the home page, add JSON-LD `WebSite` with a `SearchAction` only if search gets a URL form; otherwise `WebSite` alone.

### C8 · major · Search misses common spellings and every guide topic
- **Where:** `assets/site.js:64-97`
- **What:**
  - "nurburgring" finds nothing ("Nürburgring"); there is no accent folding.
  - "mx5" finds nothing; "mx-5" works.
  - "safety rating", "camber", "pedals", "incident", "iRating" and "promotion" all return "Nothing matches", although the placeholder says "guides".
  - Esc first clears the text and needs a second press to close.
  - There is no combobox ARIA (`aria-activedescendant`, `aria-controls`, `role="combobox"`), so screen readers do not announce the arrow-key selection.
- **Fix:**
  - Normalise both sides: `s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,'')`.
  - Add a topic index: about 25 entries `{t, s:'Guide', u, k}` pointing at anchors, for example "Safety Rating" → `start/#ratings`, "Incident points" → `start/#incidents`, "Tyre temperatures" → `setups/#tyres`, "Pedals first" → `gear/#upgrade`, "Membership prices" → `buy/#membership`. Add those `id`s to the sections.
  - `input.addEventListener('keydown', e => { if (e.key === 'Escape') pal.close(); })`.
  - Give each `<a role="option">` an `id`. Set `input.setAttribute('aria-activedescendant', id)` in `move()`, and add `role="combobox" aria-controls="palList" aria-expanded="true"` on the input.

### C9 · major · The planner does not teach itself
- **Where:** `planner/index.html:25-38`, `planner/planner.js:51`, `:64-72`
- **What:**
  - "I can enter B-class series" is **checked by default** (`planner/index.html:32`), but the audience is new members with a Rookie licence. A newcomer sees B-class plans they cannot race.
  - Two chip groups (category and view) look identical and have no visible labels. "All combinations" is jargon.
  - Pressing "Open and show weekly schedule" calls `scrollTo(0,0)`, so the user lands on the same photo header and the schedule is below the fold. It looks as if nothing happened. Shot: `shots/planner-1280-after-open-plan.jpg`.
  - The first tab opens with the empty "My plans" section, above the ready plans.
  - The ten plan buttons share one name ("Open and show weekly schedule"); the screen-reader button list cannot tell them apart.
  - Shot: `shots/planner-1280-first-view.jpg`.
- **Fix:**
  - Default `canB` to unchecked, and relabel it "My licence: Rookie / D / C / B" as a 4-chip group. Filter with `LIC.indexOf(s.lic) <= LIC.indexOf(myLic)`.
  - Add visible labels "Racing" and "View" before the chip groups. Rename "All combinations" to "Every series, priced".
  - Add a 3-step strip above the tabs: "1 Pick a ready plan or your cars · 2 Add tracks · 3 Check the weeks you can race". Use three short lines, not dots.
  - In `load()`, replace `scrollTo(0,0)` with `document.querySelector('.tools').scrollIntoView()`.
  - Render ready plans first; show "My plans" only when `saved.length`.
  - Name the buttons: ``aria-label="Open ${p.name}"``.

### C10 · major · The planner schedule cannot be used by keyboard and loses its headers
- **Where:** `planner/planner.js:141-146`, `assets/site.css:258-264`
- **What:**
  - 408 clickable `<td class="wk">` cells toggle tracks, but they have no `tabindex`, role or key handler. Keyboard and screen-reader users cannot add a track from the schedule.
  - The week header row scrolls away (`position: static`), so further down you cannot tell which column is which week.
  - Rows are sorted B-first, so "Global Endurance Tour, 0 of 6 tracks" sits at the top of a GT3 plan (`shots/planner-1280-schedule.jpg`).
  - On a 375 px phone the sticky first column takes 200 px, leaving room for about 1.5 weeks.
- **Fix:**
  - Put a `<button type="button" data-track="…" aria-pressed="…" aria-label="Week 3, Lime Rock, $14.95, add">` inside each cell instead of making the `<td>` clickable.
  - Wrap the header row in `<thead>` and add `.sched thead th { position: sticky; top: calc(var(--top-h) + <tools height>); }`, or simpler, `max-height: 70svh` on `.scroll` with `top: 0`.
  - Sort by tracks owned, descending: `b.weeks.filter(hasTrack).length - a.weeks.filter(hasTrack).length`, after licence.
  - At 40rem, use `min-width: 120px` for the first column and hide the car `<img>` in it.

### C11 · major · Tyre reader gives the wrong camber verdict and depends on the unit
- **Where:** `setups/index.html:83-95`, copy at `:42`
- **What:** The tolerance is 4% of the middle temperature, so it is not unit-neutral, although the copy says "Any unit works". Inside 92 / middle 88 / outside 84 °C (inside 8 °C hotter, a normal camber spread) returns "too much negative camber". The same tyre in °F (200/194/188) returns "Camber looks fine". The placeholder example (85/80/75) also returns "too much negative camber". Shot: `shots/setups-1280-tyre-reader.jpg`.
- **Why:** It gives wrong advice in a tool aimed at beginners.
- **Fix:** Add a °C / °F toggle (two `.chip`s, °C default) and convert to °C. Use fixed bands: pressure flagged when |middle − mean(edges)| > 3 °C; camber "fine" when inside − outside is between 3 and 10 °C; "too much" above 10; "not enough" below 3, including when the outside is hotter. Researcher to confirm the 3 to 10 °C band; it is the common rule of thumb for GT cars. Change the copy to "Pick °C or °F." Show the placeholder example's result as the default output instead of an empty 280 px box.

### C12 · major · Copy contradicts itself and the data
- **Where and what:**
  - `index.html:141-142`: the ladder says C and B promote with "Same rule". HANDOFF says the C to B rule was **not** confirmed and "the copy does not state it". `start/index.html:33` also states it for "D upward". Researcher: confirm in the Sporting Code. Builder: until then, change the C and B rung copy to "Promotion rules for C and up: check the Sporting Code".
  - `index.html:59`, `buy/index.html:39`: "Membership includes 32 cars and 29 tracks", but the "What you already own" grid right under it shows **13** cars (the 13 free cars in this guide's data). Fix: caption the grid "13 of the 32 free cars race in this season's series" and the track line likewise.
  - `index.html:100`: the tower labels the Setups row "7 fixes" (they are 7 symptoms) and the Gear row "3 budgets". **The gear page has no budgets.** Fix: "7 symptoms" and "PC and wheels", or build the budgets (C13).
  - `assets/data.js:427`: the ready plan "Free start" says "Raise your Safety Rating to 4.0 first." That is the fast track, not a requirement. Fix: "Race the free cars until you reach D."
  - `index.html:143`: "Not covered in the planner yet." Fix: "The planner stops at B."

### C13 · major · Gear page is thin: no photos, no products, no budgets
- **Where:** `gear/index.html` (whole page, 65 lines). Shot: `shots/gear-1280-text-only.jpg`.
- **What:** The user asked for gear with photos. The page has one car photo in the header, a requirements table and two numbered text lists in a row ("What you steer with" 1-4, then "Upgrade in this order" 1-4), which reads as the same list twice. There are no wheel, pedal or rig examples, no price brackets and no starter-kit picks. The home tower promises "3 budgets".
- **Fix:** Researcher: three budget tiers (starter belt or gear wheel, mid direct-drive, high end), each with 2 or 3 named example products, a typical price range and the one reason to pick it. Use photos the site may use: the user's own, or manufacturer press kits with credit. Builder: lay them out as three `.pcard`-style columns reusing `.pricing`, with a 16:9 photo slot, and turn "Upgrade in this order" into a horizontal 4-step strip beside it, not a second list.

### C14 · major · Catalogues stop at a photo and a price
- **Where:** `cars/index.html:42-52` (dialog), `tracks/index.html:57-63`, `series/index.html:38-40`
- **What:**
  - The car dialog has no licence class, no specs (power, weight, drivetrain) and no "who should buy this". Its "Plan a purchase" link opens the planner empty instead of with this car picked.
  - The tracks dialog has no length, corners, type (road, street, oval) or layouts.
  - Series rows have no car photo, no race frequency or length and no "cost to race 8 weeks", although the planner already computes it (`plan(s,8)`).
  - The dialogs are mostly photo; on 1280x800 the series list starts below the fold (`shots/cars-1280-dialog.jpg`).
- **Fix:**
  - Builder: planner deep links `planner/#car=<id>` and `#track=<id>` (parse next to `hashPlan` in `planner.js:238`; add to `state.cars` or `state.tracks` and open the matching tab). Point the dialog buttons at them.
  - Set the dialog photo `max-height: 38svh`.
  - In the series summary, show the price from `plan(s,8).price` ("$64.58 for 8 weeks") and the car thumbnail.
  - Researcher: car specs, track length and type, and series race frequency.

### C15 · major · Photos read as a store catalogue, not racing
- **Where:** all photo use: `.lane` (`index.html:132-135`), `buy/index.html` free cars, tracks grid, bento
- **What:** iRacing's "feature" images are product tiles: cars on **white studio floors** (the lane is a row of bright white boxes in a dark site, `shots/home-1280-lane.jpg`), track images that are **logos over a blurred photo** ("CIRCUIT DE SPA", "Silverstone"), and baked-in green **"INCLUDED" badges** and borders (`shots/buy-1280-free-cars-loading.jpg`). The captions collide with the logos: on Brands Hatch and Cadwell Park the caption overprints the logo text (`shots/tracks-1280-grid-logo-collisions.jpg`), and the bento repeats "Silverstone" under the Silverstone logo.
- **Why:** This is the biggest gap between "a fan made a list" and "premium sim-racing site". There is no motion, no cockpit, no wheel-to-wheel racing.
- **Fix:**
  - Short term: apply `filter: brightness(.78) contrast(1.1)` plus a stronger bottom gradient on `.tile` images. Crop the white floor with `object-position: center 35%` and `aspect-ratio: 16/8` on the lane. Move captions below the photo (as in the lane `figcaption`) in the tracks grid, so they never overprint a logo.
  - Real fix: ask the owner for their own in-sim screenshots (replays, cockpit, starts). Five strong 2560 px shots committed to `assets/photos/` would carry the hero and the bento; keep iRacing tiles for the catalogue only.

### C16 · major · Series page jumps back on every filter click and collapses open rows
- **Where:** `series/index.html:44` (draw calls `openHash()`), `:46`
- **What:** When the URL has `#sN` (every link from cars, tracks and search adds one), each keystroke in the search box and each filter click re-runs `scrollIntoView({block:'center'})` on that series and jumps the page back to it. Every redraw also re-renders `#list`, so any other row the user opened collapses.
- **Fix:** Call `openHash()` once after the first `draw()` and on `hashchange` only. Keep a `Set` of open ids (as `openTracks` does in the planner) and render `open` from it.

### C17 · major · Licence colours used as decoration, which dilutes the system
- **Where:** `assets/site.css:158` (tower), `:225` (steps), `:219`
- **What:** The concept is "colour is spent on meaning" (`tokens.css:16`). But the tower rows cycle R, D, C, B, A, then red, orange, yellow again for rows 6 to 8. Step 6 "Move up" is rookie-red. Gear steps are red to green. On the first step (and the 6th), the slanted tab is yellow (fallback `--lic-c`) while the number is red (fallback `--lic-r`): two different fallbacks.
- **Fix:** Use licence colours only where they mean a licence (ladder, `.lic` badges, series rows, the progress bar). Make tower rows and step numbers neutral (`--color-ink-2` numbers, `--color-rule-2` tabs). Alternatively map the 8 tower rows to a 5-stop progression that ends on blue at Gear (R, R, D, D, C, B, B, A), so the tower itself goes red to blue. Fix the fallback mismatch: `.steps > li { --c: var(--lic-r); }` once.

---

## Minor

### C18 · minor · Every section opens the same way
- **Where:** all pages, `.sechead` (`site.css:60`)
- **What:** Every section is: Teko statement with a full stop, the small stripe, then a lead, then a grid. Bands alternate the same way. The Hallmark stamp itself scores Variety 3 and names this (`site.css:4`).
- **Fix:** Vary three section openings per page. On the home page: put the ladder heading inside the R rung column; open "Pay for what you race" with the $73.70 price set huge at the left and the heading at the right; start the diagnoser with the chips first and the heading as a caption. Use a hairline between some sections instead of a band.

### C19 · minor · Hover on things you cannot click
- **Where:** `site.css:182` (`.rung:hover` lifts 8 px), `site.css:118` with the `buy/index.html` free-car tiles (`<div class="tile">` gets the yellow ring)
- **Fix:** Delete the `.rung:hover` rule, or make each rung a link to `start/#ratings`. Change the free cars to `<a class="tile" href="../cars/#id">`, or scope the ring to `a.tile, button.tile`.

### C20 · minor · Planner buttons ignore the button system
- **Where:** `site.css:288-295` (`.app button:not([class])`, `.filebtn`)
- **What:** Save, Clear, Export, Import, Open and Delete are flat grey rectangles. The rest of the site uses slanted `.btn`, and nothing in the planner reads as the primary action (Hallmark F15).
- **Fix:** Give "Save" `class="btn btn--primary"`, the others `class="btn"`, and plan-card buttons `class="btn"`. Make "Delete" a text button in `--color-error`.

### C21 · minor · Planner total disappears on mobile; the tools bar is 244 px
- **Where:** `site.css:300` (`.tools { position: static }` under 60rem), `planner/index.html:24-28`
- **Fix:** On mobile, pin a one-line bar to the bottom: `position: sticky; bottom: 0` with "6 items · $73.70". Put the two chip groups in one horizontally scrollable row.

### C22 · minor · Planner re-renders everything on each keystroke in "Plan name"
- **Where:** `planner/planner.js:218`
- **What:** Typing a name rebuilds the active tab. On the schedule that is 408 cells with images, per key.
- **Fix:** On input, only update the Save button label and `iracing.current`; do not call `render()`.

### C23 · minor · The holiday offer will go out of date
- **Where:** `start/index.html:29`, `buy/index.html:139-146`, the `best` column
- **What:** "At the time of writing new members get 40%" with no end date. After the offer ends the page states wrong prices.
- **Fix:** Add `OFFER = {pct: 40, ends: Date.UTC(…)}` to `data.js`. Show the column and sentence only while `Date.now() < OFFER.ends`, with the date printed ("until 21 December"). Researcher to confirm the end date.

### C24 · minor · Mobile hero: empty top half, caption chip says nothing useful
- **Where:** `site.css:144`, `:154`; shot `shots/home-375-hero.jpg`
- **What:** At 375 the heading starts at about 55% of the screen; the top is a dark car roof. The "Mercedes-AMG GT3 2020" chip floats alone at the top right. The tower (the signature) is hidden on mobile.
- **Fix:** Under 60rem, show the tower as a 2x4 grid of compact rows under the buttons (number + name), and set `min-height: auto` with `padding-top: 40svh` so the photo shows above the text. Move the caption to the bottom-right, small, over the photo.

### C25 · minor · Duplicate accessible names on photo tiles
- **Where:** `assets/data.js:418` (`alt="${o.name}"`), used inside buttons and links that already caption the name (cars and tracks grids, bento, lane, series weeks)
- **What:** A screen reader hears "Mercedes-AMG GT3 2020 Mercedes-AMG GT3 2020 $11.95 10 series". The alt is also unescaped.
- **Fix:** Add a `decorative` argument to `photo()` that emits `alt=""`, and use it wherever a caption follows. Otherwise use `alt="${esc(o.name)}"`.

### C26 · minor · Car and track dialogs on small screens
- **Where:** `site.css:132-136`
- **What:** The h2 uses `--text-section` (up to 5 rem) inside the dialog. The photo takes the full width, so on a phone the content starts below the fold, and "Close" is a small chip.
- **Fix:** `.dlg__body h2 { font-size: var(--text-title) }`; `dialog .ph { max-height: 38svh }`; make Close a `.btn` with an X and `aria-label="Close"`.

### C27 · minor · Start page is a wall of text with no pictures of the actual steps
- **Where:** `start/index.html:27-34`
- **What:** 906 words. The six steps describe clicks in iRacing's UI ("Go Racing, then Test Drive") with nothing to look at.
- **Fix:** Owner: provide one screenshot per step from their own iRacing install. Builder: put them in a 16:9 slot on the right of each `.steps` item (`grid-template-columns: 4.5rem 1fr minmax(0, 40%)`).

### C28 · minor · Rookie table: the third column says "12 of 12" four times
- **Where:** `start/index.html:63-64`, `:96-100`
- **Fix:** Replace the column with something that differs, such as setup type (once C3 is fixed) or car class, or state it once: "All four run on free tracks every week." Add `<thead>` and `scope="col"`.

### C29 · minor · Fonts and CSS load in a chain
- **Where:** `site.css:6-7` (`@import` tokens and base), the font link on every page (Teko 500 is never used)
- **Fix:** Link `tokens.css`, `base.css` and `site.css` as three `<link>`s, or concatenate them. Drop Teko 500 from the font URL. Add `<link rel="preload" as="style">` for the Google CSS, or self-host the two woff2 files.

### C30 · minor · "iRacing Guide" as the wordmark
- **Where:** `assets/site.js:13`, `:18`, every `<title>`
- **What:** The site name is iRacing's trademark plus "Guide", set as a logo. The footer disclaimer helps, but the wordmark alone can read as official.
- **Fix:** Add "Unofficial" to the wordmark or below it in small type (`<span>iRacing Guide</span><small>unofficial</small>`), or choose an own name ("Red to Blue", which the hero already suggests).

### C31 · minor · Buy calculator accepts nonsense silently
- **Where:** `buy/index.html:161-163`, `:201`
- **What:** "-5" stays in the field and is treated as 0. The clamp is 99 while `max` is 40 and 60.
- **Fix:** On `change`, write the clamped value back into the field; clamp to each input's own `max`.

### C32 · minor · Search covers no guide pages content (empty-state copy)
- **Where:** `assets/site.js:80`
- **What:** "Nothing matches. Try a car, a track or a series name." is a dead end for topic searches.
- **Fix:** After C8's topic index exists, offer two suggestions in the empty state ("Try Safety Rating or GT3").

---

## Polish

- **C33 · polish · Lonely last item.** On the buy page, 13 free cars in 4 columns leave Formula Vee alone (Hallmark F20). The "Free start" plan card shows 3 thumbs and an empty 4th slot. Fix: `grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr))` there, and `repeat(var(--n), minmax(0,1fr))` with `--n` set to the number of thumbs.
- **C34 · polish · Ladder headings sit at different heights** because `align-content: space-between` with text of different lengths (`site.css:181`). Fix: `align-content: start` and `gap: var(--space-xl)`.
- **C35 · polish · Empty output boxes.** The tyre reader and diagnoser boxes are `min-height: 280px` holding one grey line. Fix: render the example result by default (C11).
- **C36 · polish · Extra gap before the footer on mobile.** Section padding plus `.foot { margin-top }` adds about 150 px of nothing (`shots/home-375-bento.jpg`). Fix: `.foot { margin-top: 0 }` when `main > :last-child` is a `.section`.
- **C37 · polish · Pagehead photo edges.** On `/start/` the Mazda photo shows a thin border and green edge strips from the source image (`shots/start-1280-head.jpg`). Fix: `transform: scale(1.04)` on `.pagehead > img`.
- **C38 · polish · 404 has no picture.** "Red flag." could sit over a dark, desaturated crash or red-flag photo of the owner's. The page is otherwise fine and returns status 404.
- **C39 · polish · `kbd` says "Ctrl K" on a Mac.** Fix: `navigator.platform.startsWith('Mac') ? '⌘ K' : 'Ctrl K'`.
- **C40 · polish · Planner legend relies on colour plus a tiny ✓.** Fix: put "Race" / "Need car" / "$14.95" text in each cell (already partly there) and make the ✓ the word "Yours".

---

## Checked and fine

There are no console errors on any page. There is no horizontal scroll at 375. Reduced motion is honoured: the timer stops, the lane becomes scrollable, the reveal is turned off and view transitions are off. Content shows without JS (the reveal is scoped to `.js`). There is a skip link, `lang` is set, and every page has a title and a meta description. Every car and track id links to a series that is listed. Every one of the 172 photos loads. The 404 page works on Pages with status 404. Focus rings are yellow, 2 px, and instant. Plan import and export survive bad files.

## For the researcher (not my job, noted while reviewing)

- C3 (setup type per series), C11 (camber band), C12 (C to B and B to A promotion rule, whether iRating is hidden for rookies), C13 (gear tiers), C14 (car specs, track length and type, race frequency), C23 (offer end date).
- Verify the incident table at `start/index.html:48-53`, in particular "Contact with an object 2x"; some sources give 0x for light contact with an object.
- 7 tracks in the data (Bristol, Dover, Oxford Plains, Rockingham, Texas, Thompson, Willow Springs) and 6 cars (RUF RT 12R, W13, Radical SR8 and others) are in no listed series, because oval and A-class series are excluded. Either add those series or say so on those dialogs: "No series in this guide" reads like an error.

---

## The 5 changes that would most raise the wow

1. **Own photography in the hero and the bento** (C15). Five big, dark, motion-blurred in-sim shots (a start, a cockpit at night, a wet GT3 pack) instead of iRacing's white-floor store tiles. Nothing else moves "premium" as much. Pair it with a slow Ken Burns zoom (transform only, reduced-motion off) and the existing tower swap.
2. **Make the hero teach the idea in three seconds.** Colour the words: "Start on **red**. Finish on **blue**." as two lines, each line underlined by its licence colour, or the stripe animating red to blue under the headline once on load. Add a lede that says who it is for: "New to iRacing? What to buy, what it costs, how to race clean." On mobile, show the tower (C24). Today the line only makes sense if you already know iRacing's licence colours.
3. **Turn the ladder into an interactive promotion simulator.** Move a Safety Rating slider from 2.50 to 4.99 and the rungs light up and tell you what happens ("3.00 at season end: promoted to D"). The data already exists in `RUNGS`. It is the one thing every newcomer is confused about, and nobody else shows it this well.
4. **A one-question planner entry.** Before the 5 tabs, ask: "What do you want to race? GT3 / Formula / Cheapest possible", with three photo cards. It answers with the best ready plan, the price huge, and the 12-week strip filled green. That is the signature moment: a beginner sees "$64.58, a race every week" in two clicks. The existing `PLANS` and `plan()` already compute it (fixes C9 as well).
5. **Social cards and a shareable result** (C7). A designed OG image per page, plus a "Share this plan" button that copies `planner/#plan=…` or encodes picked ids in the hash. A shared planner link that opens straight into a priced 12-week grid is the kind of thing that gets posted in Discord servers.
