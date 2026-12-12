# Content gaps — iRacing Guide (researcher report, 10 Dec 2026; PDF check, track photos and discount wording added 11 Dec 2026; setups research added 12 Dec 2026; open facts added 13 Dec 2026; WO8b research added 13 Dec 2026)

Scope: the season is 2027 Season 1 (15 Dec 2026 to 8 Mar 2027). Compared against the site's `assets/data.js` and the pages start, buy, gear, setups, series, cars and tracks.
**Totals:** 105 missing cars, 62 missing tracks (+1 legacy = 63 entries), 72 missing series, 12 wrong-data items (one of them covers 26 series' setup flags), plus the 9 differences found by the PDF (PDF check) and items 13–16 from the second round.
Priority: **P1** = fix or add first, **P2** = next, **P3** = nice to have. **UNCONFIRMED** = I could not verify it from an official source.

## WO8b: research for the 3D car (13 Dec 2026)
Research for WO8 (a 3D car on the setups page). Plan read from `origin/main` (commit `b3d5332`: `git show origin/main:_team/work-orders.md`, section "WO8"). Every row has its source; UNCONFIRMED means I could not read the number in an official text. I downloaded the iRacing GT3 manuals on 13 Dec 2026 and read their text myself. I edited no site file. Order: the C41 note, 1 proportions, 2 slider ranges, 3 one sentence per BOM part, 4 how generic a GT3 shape is, 5 what is not done. The iRacing manuals give no numeric range for tyre pressure, camber or toe, so those ranges come from real-world GT3 documents and are marked as such.

### C41 source: can a very stiff bar lift the inside wheel?
**Yes, in iRacing's own words, for the end that is stiffer than the other end. Two official sources, plus one that says the opposite half.**
- **iRacing manual, Dallara IR18** (page 21, "Rear ARB"): "Removing the ARB will dramatically reduce roll stiffness but can provide a large increase in rear end mechanical grip and increase understeer. If the rear ARB is removed and the rear springs are too soft there is a chance of lifting the inside front tire on turn-in, which can result in a wheel lockup under braking." That is the stiffer end (the front, once the rear has no bar) lifting its inside wheel. ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf))
- **iRacing 2010 Car Setup Guide**, "e) Roll Bars" (page 6): "A stiffer anti-roll bar at one end of the car will increase the load on the outside tire at that end. If both bars are made stiffer, the load transferred will remain the same, but overall chassis roll will be reduced". That is the bigger share of the load transfer. ([iRacing Car Setup Guide, 10 Sep 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf))
- **Commodore's Garage #12 and #5** (iRacing.com): a rear that is "too soft (in roll stiffness) when compared to the front" means "rolling over and unloading the left-front tire" (the inside tyre at the stiffer end); "a very soft rear suspension in roll but a very stiff suspension in the front, the right-front tire can become overloaded while the left-front can become under-loaded". ([#12](https://www.iracing.com/commodores-garage-12-tire-data/), [#5](https://www.iracing.com/commodores-garage-5-roll-stiffness/)). The same #5 has the extreme: dirt late models "used to run on three tires everywhere".
- **Careful:** none of these says "one stiff bar alone lifts a wheel on a GT or road car". They say it is relative roll stiffness between front and rear (and the springs) that decides, and the Dallara text adds "the rear springs are too soft". The Skip Barber tuning guide 2011 (page 9) says nothing about wheel lift: only that a stiffer rear bar "adds oversteer tendency" and a softer one "can be more forgiving" ([Skip Barber tuning guide 2011](https://ir-core-sites.iracing.com/members/pdfs/Skippy_Tuning_Guide_2011_S3_080311.pdf)). The BMW M4 GT3 manual's "unloading and potentially lifting of the inside rear wheel" is about caster jacking, not the bar ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).
- **Safe wording for the page:** "A stiffer bar takes a bigger share of the load that moves to the outside tyres in a corner. If one end is much stiffer than the other, that end's inside tyre can unload, even lift (iRacing's Dallara IR18 manual warns of it). The softer end rolls more but keeps more of its grip." Cite the Dallara IR18 manual and the 2010 Car Setup Guide instead of Wikipedia.

### 1. GT3 proportions (nine iRacing GT3 cars, plus real-world documents)
| Item | Value | Source | Status |
|---|---|---|---|
| **Length** | 4565 to 5014 mm; mean 4729, median 4664 (my arithmetic). Per car: BMW M4 5014, Ferrari 296 4565, Mercedes-AMG 4710, Corvette Z06 GT3.R 4625, Mustang 4968, Audi R8 EVO II 4599, McLaren 720S 4664, Porsche 992 GT3 R 4619, Acura NSX 4800 | "Tech specs" page of each iRacing manual: [BMW M4 GT3](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf), [Mercedes-AMG GT3 2020](https://s100.iracing.com/wp-content/uploads/2026/09/Mercedes-AMG-GT3-2020-Manual_V10.pdf), [Corvette Z06 GT3.R](https://s100.iracing.com/wp-content/uploads/2024/06/Chevrolet-Corvette-Z06-GT3_manual_V2.pdf), [Mustang GT3](https://s100.iracing.com/wp-content/uploads/2024/06/Mustang-GT3_Manual_V2.pdf), [Audi R8 LMS EVO II](https://s100.iracing.com/wp-content/uploads/2024/07/Audi-R8-LMS-EVO-II-GT3_Manual.pdf), [McLaren 720S GT3](https://s100.iracing.com/wp-content/uploads/2024/09/Mclaren-720S-GT3_V2.pdf), [Porsche 911 GT3 R](https://s100.iracing.com/wp-content/uploads/2024/09/Porsche-911-GT3-R-992_V2.pdf), [Acura NSX GT3 EVO](https://s100.iracing.com/wp-content/uploads/2024/12/Acura-GT3_Manual_V2.pdf) | OFFICIAL |
| **Width** | 1997 to 2050 mm; median 2043. Per car: BMW 2022, Ferrari 2050, Mercedes 2040, Corvette 2050, Mustang 2043, Audi 1997, McLaren 2040, Porsche 2050, Acura 2045. Porsche's own sheet: 2039 mm at the front axle, 2050 mm at the rear axle | same manuals; [Porsche newsroom data sheet](https://newsroom.porsche.com/pdf/e6394154-30be-470f-819a-d4f6e94791ef) | OFFICIAL |
| **Height** | No height in any iRacing manual. Audi's technical data page lists 4,599 / 1,997 / 1,171 mm (length / width / height) for the R8 LMS GT3 evo II: seen only as search-result text, the page itself did not load text for me | [Audi technical data](https://www.audi.com/en/audi-r8-lms-gt3-2021-14104/technical-data-audi-r8-lms-14108) | UNCONFIRMED (one car, second-hand) |
| **Wheelbase** | 2507 to 2916 mm; mean 2694, median 2696. Per car: BMW 2916, Ferrari 2660, Mercedes 2630, Corvette 2718, Mustang 2777, Audi 2700, McLaren 2696, Porsche 2507, Acura 2642. Porsche says its rear wheels "moved a little further back, which extends the wheelbase from 2,459 to 2,507 millimetres" | same manuals; [Porsche newsroom](https://newsroom.porsche.com/pdf/e6394154-30be-470f-819a-d4f6e94791ef) | OFFICIAL |
| **Front track** | Not printed in any iRacing manual, any FIA text or any manufacturer page I could read | (searched: Audi, Mercedes-AMG, Porsche, FIA 257A) | UNCONFIRMED |
| **Rear track** | same | same | UNCONFIRMED |
| **Front tyre** | iRacing prints no size and names no brand. Real GT3 slick, Michelin Pilot Sport GT: **30/68-18**, rim 12 in, tread width 306 mm, inflated diameter 678 mm | [Michelin circuit guide](https://cdn.shopify.com/s/files/1/0263/5212/3958/files/michelin-guidepro-motorsport-circuit-en.pdf) (Michelin's file on a reseller's server) | real-world OFFICIAL; what the sim models UNCONFIRMED |
| **Rear tyre** | Michelin **31/71-18**, rim 13 in, tread 310 mm, inflated diameter 712 mm. iRacing text: "the rear tires are 25 mm (~1") wider compared to the fronts" (BMW M4 GT3, Audi R8 EVO II, Mercedes-AMG 2020 manuals); "wider" without a number in the Acura, Corvette, McLaren and Mustang manuals | Michelin guide as above; the manuals' rear camber paragraph | partly OFFICIAL |
| **Wheel and rim** | 18-inch rims (every GT3 size in the Michelin list is "-18"). FIA limit for the complete wheel (rim, flange and tyre): at most 14 in wide and 28 in diameter | [FIA Appendix J Art. 257A, 2024, art. 904](https://www.fia.com/sites/default/files/257a_2024.pdf) | OFFICIAL |
| **Ride height, static, rear** | "Minimum legal rear ride height is 50.0 mm while maximum legal rear ride height is 95.0 mm" (BMW M4 GT3); 50.0 to 92.5 mm (Ferrari 296). Front static range not printed | BMW and Ferrari manuals above | OFFICIAL (rear), UNCONFIRMED (front) |
| **Ride height, dynamic (telemetry)** | Most downforce: front 35.0 to 40.0 mm, rear 55.0 to 80.0 mm (each +/-2.5 mm). Least drag: 17.5 mm front and rear on every car that prints it. Nordschleife setups use 70 mm minimum | "Aerodynamic targets" in the eight manuals that print them (BMW 35.0/80.0, Ferrari 37.5/58.5, Acura 40.0/55.0, Audi 40.0/62.0, Mercedes 40.0/67.5, Corvette 37.5/57.5, McLaren 35.0/70.0, Mustang 37.5/57.5; the Porsche manual prints none) | OFFICIAL |
| **Minimum ground clearance** | 50 mm, measured with the tyres at 1.5 bar or more | FIA 257A, art. 1200.1 (link above) | OFFICIAL |
| **Splitter** | A rule only: side deflectors "must not protrude beyond the perimeter of the splitter seen from above". No size | FIA 257A, art. 1200 (link above) | size UNCONFIRMED |
| **Wing size** | No manual and no FIA text gives span, chord or height | (searched all nine manuals and 257A) | UNCONFIRMED |
| **Wing position** | Only "rear wing" and its angle of attack are described; no mounting (stands, swan neck), height or distance behind the axle | iRacing manuals, "Wing angle" paragraph | UNCONFIRMED |

### Use these numbers for the generic GT3 shape
Metres, for `assets/car3d.js`. "sourced" = rounded from the rows above; "design" = my choice where nothing official exists (do not present design numbers as facts).
```js
// Generic GT3 proportions (WO8b, 13 Dec 2026). Sources: _team/content-gaps.md, section "WO8b".
const GT3 = {
  length: 4.70,          // sourced: nine cars 4.565 to 5.014 (mean 4.729, median 4.664)
  width: 2.04,           // sourced: 1.997 to 2.050 (median 2.043)
  height: 1.16,          // design: Audi R8 LMS evo II 1.171 (one car, second-hand), GT3 cars are low
  wheelbase: 2.70,       // sourced: 2.507 to 2.916 (mean 2.694, median 2.696)
  overhangFront: 0.95,   // design: (length - wheelbase) = 2.00 split about 47 / 53
  overhangRear: 1.05,    // design
  trackFront: 1.72,      // design, UNCONFIRMED: overall width minus about 0.32 m of tyre and arch
  trackRear: 1.74,       // design, UNCONFIRMED
  rim: 0.457,            // sourced: 18 in (Michelin GT sizes all -18)
  tyreFront: { width: 0.300, diameter: 0.680 },  // Michelin 30/68-18 (real GT3 slick); sim size UNCONFIRMED
  tyreRear:  { width: 0.310, diameter: 0.710 },  // Michelin 31/71-18; iRacing text says rear is 25 mm wider: 0.325 is also fair
  rideRearStaticMin: 0.050, rideRearStaticMax: 0.095,  // sourced: BMW M4 GT3 manual (Ferrari max 0.0925)
  rideFrontDyn: 0.035, rideRearDyn: 0.070,             // sourced: most-downforce targets (front 35 to 40, rear 55 to 80 mm)
  groundClearanceMin: 0.050,                           // sourced: FIA 257A art. 1200.1
  wing: { span: 1.90, chord: 0.30, height: 1.20, behindRearAxle: 0.50 } // design, UNCONFIRMED: no source for any of these
};
```
**What to tell the page:** "Proportions are the middle of nine iRacing GT3 cars (length 4.57 to 5.01 m, width 2.00 to 2.05 m, wheelbase 2.51 to 2.92 m); track width, height and the wing are drawn from typical GT3 shapes, not from a manual."

### 2. The real ranges behind each slider
The iRacing manuals give **no numeric range for tyre pressure, camber or toe** (the controls are described in words), so those rows use real-world GT3 documents and say so. iRacing's garage ranges are visible only in the sim. "Exaggerated" is right for all of them: real angles are small (one degree of toe is about 5 mm across a 300 mm tyre).

| Slider (`car3d` param) | Min | Typical | Max | Source and notes |
|---|---|---|---|---|
| **Tyre pressure** (`pressure`) | 140 kPa cold, the minimum before running (1.40 bar, 20.3 psi) | hot target 200 kPa (2.00 bar, 29 psi) | UNCONFIRMED | Pirelli's technical prescriptions for GT3 at the 2023 GT World Challenge Asia round at Buriram: "Minimum Inflation Pressure (Before Running): Class GT3: 1.40 bar", "Target pressure (hot tyre): Class GT3: 2.00 bar" ([Pirelli event bulletin GTWCAsia23_01](https://www.gt-world-challenge-asia.com/documents/notice/133/GTWCAsia23_01+TechBulletin.pdf)). The FIA ground-clearance check uses "a tyre pressure equal to or greater than 1.5 bar" ([FIA 257A](https://www.fia.com/sites/default/files/257a_2024.pdf)). The iRacing manuals print no kPa range; the dash shows kPa or psi ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). The in-sim range is UNCONFIRMED. Direction (official): higher pressure "will reduce rolling drag and heat buildup, but will decrease grip" (same manual, "Cold air pressure"). |
| **Camber** (`camber`) | 0 (upright) | UNCONFIRMED in the sim: "significant amounts of negative camber", the rear "slightly reduced" against the front | front -4.0 degrees, rear -3.5 degrees (real GT3 maximum) | Same Pirelli bulletin: "Max front camber: Class GT3 -4.0, ... Max rear camber: Class GT3 -3.5". iRacing: "negative camber is desired on all four wheels"; rear camber "slightly reduced ... relative to the front" ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). Another car for scale: BMW M2 CSR rear "approximately -2.0 degrees" ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)). The Pirelli figure is a real-race limit from the tyre maker, not the sim's garage range. |
| **Toe** (`toe`) | UNCONFIRMED | UNCONFIRMED | UNCONFIRMED | No number anywhere (manuals, support articles, FIA, Pirelli). Words only: front toe-out (a negative garage value) gives sharper turn-in and less straight-line stability; "at the rear of the car it is typical to run toe-in" ([Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). The BMW's front-toe paragraph contradicts itself (round 4); use the Ferrari wording. |
| **Ride height, front** (`rideFront`) | 17.5 mm dynamic (least-drag target) | 35.0 to 40.0 mm dynamic (most-downforce target) | static range UNCONFIRMED | Dynamic targets in the eight manuals' "Aerodynamic targets" (table below). |
| **Ride height, rear** (`rideRear`) | 50.0 mm static legal minimum (BMW, Ferrari) | 55.0 to 80.0 mm dynamic (most-downforce target) | 95.0 mm static legal maximum (BMW), 92.5 mm (Ferrari) | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf) and [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf), rear ride height paragraph. Dynamic least-drag target: 17.5 mm on every manual that prints it. |
| **Rear wing angle** (`wing`) | -2 (BMW, Ferrari) to +2 (Audi) at the least-drag target | +6 to +11 at the most-downforce target | the sim's full range is UNCONFIRMED (only the two targets are printed) | Table below. Direction (official): "Higher Rear Wing Angle = More understeer, more downforce, more drag, higher cornering speed, lower straight line speed" ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). |
| **Anti-roll bar** (the parts `arb-front`, `arb-rear`) | softest step | | stiffest step | Table below. The steps are blade or arm positions, not a stiffness in N/mm: no official stiffness number found, UNCONFIRMED. |
| **Body roll** (`roll`) | 0 | UNCONFIRMED | UNCONFIRMED | No manual prints a roll angle. The only official unit: roll stiffness in "pounds per degree", example "250lb/" for a whole car ([Commodore's Garage #5](https://www.iracing.com/commodores-garage-5-roll-stiffness/)). Draw it exaggerated and say so. |

**Wing and ride-height targets, per car** (iRacing manuals, "Setup tips, Aerodynamic targets and adjustments"; dynamic ride heights are read in telemetry, +/-2.5 mm; the last column keeps the aero balance when the wing moves one step):

| Car | Most downforce: wing, front mm, rear mm | Least drag: wing, front mm, rear mm | Each +1 wing needs |
|---|---|---|---|
| [BMW M4 GT3](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf) | +6, 35.0, 80.0 | -2, 17.5, 17.5 | front -1.5 mm or rear +4.5 mm |
| [Ferrari 296 GT3](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf) | +10, 37.5, 58.5 | -2, 17.5, 17.5 | front -1.0 or rear +3.0 |
| [Acura NSX GT3 EVO](https://s100.iracing.com/wp-content/uploads/2024/12/Acura-GT3_Manual_V2.pdf) | +11, 40.0, 55.0 | +1, 17.5, 17.5 | front -1 or rear +2 |
| [Audi R8 LMS EVO II](https://s100.iracing.com/wp-content/uploads/2024/07/Audi-R8-LMS-EVO-II-GT3_Manual.pdf) | 7, 40.0, 62.0 | 2, 17.5, 17.5 | front -2.4 or rear +7.2 |
| [Mercedes-AMG GT3 2020](https://s100.iracing.com/wp-content/uploads/2026/09/Mercedes-AMG-GT3-2020-Manual_V10.pdf) | +9, 40.0, 67.5 | -1, 17.5, 17.5 | front -1.2 or rear +3.6 |
| [Corvette Z06 GT3.R](https://s100.iracing.com/wp-content/uploads/2024/06/Chevrolet-Corvette-Z06-GT3_manual_V2.pdf) | +9.5, 37.5, 57.5 | +0.5, 17.5, 17.5 | front -1.5 or rear +4.0 |
| [McLaren 720S GT3](https://s100.iracing.com/wp-content/uploads/2024/09/Mclaren-720S-GT3_V2.pdf) | +10.5, 35.0, 70.0 | +0.5, 17.5, 17.5 | front -1.5 or rear +4.5 |
| [Ford Mustang GT3](https://s100.iracing.com/wp-content/uploads/2024/06/Mustang-GT3_Manual_V2.pdf) | +9, 37.5, 57.5 | +0.5, 17.5, 17.5 | front -1.5 or rear +4.0 |
| [Porsche 911 GT3 R (992)](https://s100.iracing.com/wp-content/uploads/2024/09/Porsche-911-GT3-R-992_V2.pdf) | none printed: UNCONFIRMED | none printed | none printed |

The wing numbers are not on one scale across cars (BMW -2 to +6, Acura +1 to +11), so the page must not compare "wing +6" between cars. It can say "about 5 to 12 steps between least drag and most downforce" (my arithmetic from the table: 8, 12, 10, 5, 10, 9, 10, 8.5).

**Anti-roll bar steps** (iRacing manuals, front and rear corner sections; same links as above):

| Car | Front | Rear |
|---|---|---|
| BMW M4 GT3 | 11 configurations, D1-D1 (softest) to D6-D6 (stiffest) | 7 configurations, D1-D1 to D4-D4 |
| Mercedes-AMG GT3 2020 | six positions, D1 (softest) to D6 (stiffest) | 7 configurations, D1 to D7 |
| Acura NSX GT3 EVO | 1 (softest) to 8 | 1 to 5 |
| Ford Mustang GT3 | 1 (softest) to 5 | 1 to 5 |
| Corvette Z06 GT3.R | 6 (softest) down to 0 (stiffest) | 6 down to 0 |
| McLaren 720S GT3 | #1 (softest) to #8; the text says "decreased to the minimum setting of #8" (self-contradicting wording) | #1 to #7 |
| Audi R8 LMS EVO II | not read | 6 options, 1-1 (softest) to 3-3 (stiffest) |
| Ferrari 296 GT3, Porsche 911 GT3 R | "higher values" are stiffer, no range printed | same |

Direction on every car: stiffer front bar = more understeer, stiffer rear bar = more oversteer ("Stiffer front ARB -> More Understeer ... Stiffer rear ARB -> More Oversteer", [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), Setup tips). The Corvette runs 6 to 0 and the Mercedes D1 to D7, so the page must not print step numbers as if they were universal.

### 3. One plain sentence and a source per BOM part
Part ids are the plan's. "Setting block" is the anchor the part belongs to; where I chose between two blocks it says "proposal". Left, right, front and rear variants (`tyre-fl|fr|rl|rr`, `wheel-*`, `upright-*`, `wishbone-*`, `spring-*`, `damper-*`, `disc-*`) share the sentence of their base part. Each sentence can be used as it stands.

| Part id | One plain sentence | Setting block | Source |
|---|---|---|---|
| `body` | The body is the shell and floor of the car; how high it sits above the track and how much its nose is lower than its tail decide how much downforce it makes. | `ride-height` (proposal; `aero-balance` is the other fair choice) | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), front ride height ("Increasing front ride height will decrease front downforce as well as decrease overall downforce") and "rake" in the wing paragraph |
| `wing` | The rear wing pushes the rear of the car down; more angle gives more grip in medium and fast corners but costs top speed. | `aero-balance` | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), "Wing angle": "Increasing the rear wing angle results in more total cornering grip capability in medium to high speed corners but will also result in a reduction of straight line speed" |
| `splitter` | The splitter is the flat blade under the nose; it pushes the front down and needs clean air passing under it. | `aero-balance` | [Commodore's Garage #4](https://www.iracing.com/commodores-garage-4-aerodynamics-101/): "it is necessary to have air passing underneath it ... the lower the splitter, the more downforce it will produce"; BMW M4 GT3 manual: lower front rebound "will allow more splitter lift" |
| `tyre` | The tyre is the only part that touches the road; its air pressure changes how stiff it is, how hot it runs and how much grip it gives. | `pressure` | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), "Cold air pressure": "Higher pressures will reduce rolling drag and heat buildup, but will decrease grip" |
| `wheel` | The wheel is the metal rim that carries the tyre; camber and toe are the angles at which the car holds it. | `camber` (proposal; `toe` also fair) | [FIA 257A definitions](https://www.fia.com/sites/default/files/257a_2024.pdf) ("Wheel: Flange and rim"); BMW M4 GT3 manual: "Camber is the vertical angle of the wheel relative to the center of the chassis" |
| `upright` | The upright is the block that holds the wheel bearing; the wishbones and the steering link bolt to it, so it is what the suspension moves and turns. | `toe` (proposal: the steering link that sets toe attaches here) | No iRacing text defines "upright": UNCONFIRMED as an official sentence. Closest: [Commodore's Garage #23](https://www.iracing.com/commodores-garage-23-camber/): the arms "pull the ball joints on the wheel spindle assembly inward at the top of the tire" |
| `wishbone` | The two wishbones at each corner are arms that hold the wheel in place and let it move up and down; their geometry sets how the wheel tilts as the car rolls and rides over bumps. | `camber` | BMW M4 GT3 manual, tech specs ("independent double wishbone suspension front and rear"); [Commodore's Garage #23](https://www.iracing.com/commodores-garage-23-camber/) (camber gain through suspension travel) |
| `spring` | The spring holds the car up and sets how far a corner moves under load; a stiffer spring keeps the car steadier for the aero but gives less mechanical grip on bumps. | `springs` | BMW M4 GT3 manual, "Spring rate": "Stiffer springs will result in a smaller variance in ride height between high and low load cases ... however, they will also result in increased tire load variation" |
| `damper` | The damper (shock absorber) slows how fast the spring moves, so the tyre stays in contact and the body does not bounce or pitch. | `dampers` | [iRacing Shock Tuning guide](https://s100.iracing.com/wp-content/uploads/2021/08/Shock-Tuning-User-Guide.pdf), "Shock basics": shocks "control changing wheel loads and body pitch/roll" and "absorb bumps and dips in the track surface" |
| `disc` | The brake disc is what the pads clamp to slow the wheel; brake bias sets how much of the braking force goes to the front discs. | `brake-bias` | BMW M4 GT3 manual, "Brake pressure bias": "Brake Bias is the percentage of braking force that is being sent to the front brakes" |
| `arb-front` | The front anti-roll bar links the two front wheels so the car leans less in a corner; stiffer means less lean and more understeer. | `anti-roll` | BMW M4 GT3 manual, front "ARB blades": "Increasing the number of ARB arms will increase the roll stiffness of the front suspension, resulting in less body roll but increasing mechanical understeer" |
| `arb-rear` | The rear anti-roll bar does the same for the back; stiffer means less lean and more oversteer. | `anti-roll` | BMW M4 GT3 manual, rear "ARB blades": "Increasing the ARB assembly stiffness will increase the roll stiffness of the rear suspension, resulting in less body roll but increasing mechanical oversteer" |

### 4. Is a generic GT3 shape fair?
**Yes for what all nine share; no for the points below, so the caption must say "generic GT3-style car, not any one make".** Common in iRacing's own tech specs: double-wishbone suspension (the Porsche's rear is multilink), 18-inch wheels, a rear wing with a settable angle, wing and splitter tuned together with ride height ("rake"), rear tyres wider than the front, length 4.6 to 5.0 m and width about 2.0 m. Where the real cars differ most:

| Difference | What the sources show |
|---|---|
| **Engine position and type** | iRacing's tech specs list five engine families: inline 6 (BMW), V6 (Ferrari, Acura), V8 (Mercedes, Corvette, Mustang, McLaren), V10 (Audi), flat 6 (Porsche). Position is stated in no iRacing manual. Official: the Porsche 911 GT3 R has a "water-cooled six-cylinder boxer, rear-mounted" ([Porsche newsroom](https://newsroom.porsche.com/pdf/e6394154-30be-470f-819a-d4f6e94791ef)); Multimatic lists the Mustang GT3's "rear-mounted six-speed transaxle gearbox" ([Multimatic](https://multimaticmotorsports.com/cars/mustang-gt3/)), which puts the engine ahead of the rear axle. Corvette Z06 GT3.R mid-engine is in a secondary source only (Wikipedia's spec box): UNCONFIRMED officially. BMW M4 and Mercedes-AMG front-engined, Audi, McLaren, Ferrari and Acura mid-engined: UNCONFIRMED here (no source I could read states it). The 3D car draws no engine and must not imply a layout. |
| **Wheelbase and overhangs** | 2,507 mm (Porsche) to 2,916 mm (BMW), a spread of 409 mm, with lengths from 4,565 to 5,014 mm (part 1). Wheelbase divided by length runs from 0.54 (Porsche) to 0.59 (Audi, Corvette) (my arithmetic). The generic car sits in the middle (0.57). |
| **Width** | 1,997 mm (Audi) to 2,050 mm (Ferrari, Corvette, Porsche): a spread of 2.6%. Small. |
| **Rear wing mounting and size** | Described in no iRacing manual and no FIA text: UNCONFIRMED. Only the angle control is documented, and the useful angle range differs per car (part 2). Stands (swan-neck or under-wing), span and height can only be checked in iRacing's car photos. The generic car draws one wing on two simple stands, and the caption says it is not a model of any car. |
| **Suspension layout** | Most list a double wishbone at both ends; the Porsche has a "multilink rear" ([Porsche 911 GT3 R manual](https://s100.iracing.com/wp-content/uploads/2024/09/Porsche-911-GT3-R-992_V2.pdf)), as does the Acura ([Acura NSX GT3 EVO manual](https://s100.iracing.com/wp-content/uploads/2024/12/Acura-GT3_Manual_V2.pdf)); the Ferrari has "outboard springs and dampers" ([Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf)). One wishbone pair, one spring and one damper per corner is a fair simplification, labelled as one. |
| **Weight** | Dry 1,250 kg (Porsche) to 1,350 kg (Ferrari) in the tech specs. It does not change the drawing. |
| **Anti-roll bar hardware** | Blade-based on the manuals read, but the number of steps and the direction differ (the Corvette runs 6 to 0, the Mercedes D1 to D7). Do not print step numbers as universal. |

**Suggested caption:** "A generic GT3-style car, not a model of any make. Proportions are the middle of nine iRacing GT3 cars; the real cars differ in engine position, wheelbase and wing mounting. Angles and movements are drawn larger than real so you can see them."

### 5. Not done or UNCONFIRMED
- In-sim ranges for pressure, camber, toe and front static ride height: need the garage open in the sim with a GT3 car.
- Front and rear track width, car height (only the Audi, second-hand), wing size and mounting, engine position for six of the nine cars, the tyre brand and sizes the sim models, and the Lamborghini Temerario GT3 (no manual found).
- The Porsche manual prints no aero targets; I did not read the Audi manual's front ARB range.
- The Michelin file is on a reseller's file server and the Pirelli bulletin covers one round of one series in 2023: both are real-world references, not iRacing data.

## Open facts (13 Dec 2026)
Six questions from `TODO.md`. Every claim has its source next to it. Anything I could not confirm is marked UNCONFIRMED and should not go on the site. Official = iracing.com, support.iracing.com, the Steam store page iRacing runs, the Sporting Code and the 2027 S1 schedule PDF. I fetched every page below myself on 13 Dec 2026 unless it says "search result only". I edited no site file. `git pull` could not run: it aborts with "Please commit your changes or stash them before you merge" because the working tree has other sessions' uncommitted edits (`_team/work-orders.md` and others); I did not stash anything, I read the newest TODO from `origin/main` instead (HEAD `b4f4acf`, the TODO text is the same).

**Short answers.** (1) GT3 Regional Tours: UNCONFIRMED for all three; iRacing's own pages do not say. (2) Three car packs are confirmed by iRacing's own text (Street Stock Casino + Eagle, Caterham 420R + Academy, the ARCA Impala / Gen 4 Grand National / Gen 4 Cup package); the rest are UNCONFIRMED. Prices are not published outside the login-only store. (3) Steam: cars and tracks are "typically" $1 more (official); the Holiday sale excludes Steam and Epic accounts (official); Epic car prices are not stated anywhere I could read. (4) iRacing publishes a list of 27 `[Legacy]` cars; the official $2.95 legacy price comes from a 2020 statement that I only have second-hand; only two legacy cars race in 2027 S1. (5) Nothing beyond "a few driver preference adjustments": UNCONFIRMED. (6) No export button is documented; the telemetry folder is documented only in a 2011 tool guide.

### 1. GT3 Regional Tours: fixed or open?
**Answer: UNCONFIRMED for GT3 Regional Tour by SensitHaptics (Americas), (Europe) and (Asia Pacific).** Nothing official says either. What each source says:

| Source | What it says about setup type |
|---|---|
| iracing.com series pages: [Americas](https://www.iracing.com/series/gt3-regional-tour-americas/), [Europe](https://www.iracing.com/series/gt3-regional-tour-europe/), [Asia Pacific](https://www.iracing.com/series/gt3-regional-tour-asia-pacific/) | The only text is "iRacing's regional series options ... continue to expand with the creation of the iRacing GT3 Regional Tour. Each region features a diverse selection of tracks that are local ..." Nothing about setups. |
| iracing.com for a series that IS fixed: [GT3 Challenge](https://www.iracing.com/series/iracing-gt3-challenge/) | The page says so in words: "iRacing's fixed setup GT3 Challenge". The Regional Tour pages do not. (This is absence of evidence, not proof of open.) |
| iracing.com "This Week in iRacing", e.g. [16-22 Dec 2025](https://www.iracing.com/this-week-in-iracing-december-16-to-december-22-2025/) (the same sentence is in the weekly posts from the 2025 S4 launch on) | "The Regional racing format debuted in GT3 racing in 2025 Season 4! ... Nothing changes with the core GT3 fixed and open schedules. Each region will run hourly on the :45." This says the tours are added next to the GT3 fixed and open schedules; it does not say which one the tours are. |
| Release notes [2025 S4](https://support.iracing.com/support/solutions/articles/31000177148-2025-season-4-release-notes-2025-09-08-02-), [2026 S4](https://support.iracing.com/support/solutions/articles/31000179517-2026-season-4-initial-release-notes-2026-09-09-01-), [2027 S1](https://support.iracing.com/support/solutions/articles/31000180089-2027-season-1-initial-release-notes-2026-12-08-01-) | The words "Regional Tour" do not appear in the 2025 S4 and 2026 S4 notes; in the 2027 S1 notes "regional" appears once, for Career Mode paths. Nothing about the tours' setup. |
| 2027 S1 schedule PDF (`2027S1.pdf`, local) | Titles: "GT3 Regional Tour by SensitHaptics - Americas / - Europe / -Asia Pacific - 2027 Season 1", no "Fixed" and no setup field. The GT3 Challenge title reads "GT3 Challenge Fixed by Fanatec". The PDF puts "Fixed" in a title only when a series exists in both versions (round 3), so an untitled single-version series can still be fixed: the PDF cannot settle it. |
| [optimal-lap.gg](https://optimal-lap.gg/) (the "says fixed" source) | I could not find the page that says it. The site's home page is a setup and coaching marketplace in waitlist stage whose catalogue is labelled "Sample data". Treat it as UNCONFIRMED, as the TODO already does. |
| Support articles | [Graduating from Rookie Class](https://support.iracing.com/support/solutions/articles/31000173706-graduating-from-rookie-class) says the rookie series "feature Fixed setups"; no article lists the Regional Tours. |

**What to do:** keep `O` with the UNCONFIRMED comment, or show "setup type not confirmed" for these three on the page. Only a person with the sim can settle it: open the series in the iRacing UI and read its details, or open the garage in a session. Check the series details in the UI first; the garage of an official session shows what is locked.

### 2. Car packs: which cars are sold in one purchase
The store itself (members site) is behind a login, and iracing.com's car pages show no prices or packs, so the **price of a pack is UNCONFIRMED in the store**. What iRacing states in words:

| Pack | Cars unlocked | Price | Source |
|---|---|---|---|
| **Street Stock Casino M2 + Eagle T3** | `ssc` + `sse` (the Panther C1, `sstk`, is free) | "we have packaged the two cars together into one single package at our standard new car price"; the standard price of an extra car is $11.95 ([support: how much does it cost](https://support.iracing.com/support/solutions/articles/31000140123-how-much-does-it-cost-to-use-iracing)), so **$11.95 for both** (derived, UNCONFIRMED in the store) | [iRacing development update, May 2024](https://www.iracing.com/?p=274568); [iRacing 101: New Street Stocks](https://www.iracing.com/iracing-101-new-street-stocks/): "iRacers who choose to buy the new Street Stocks receive both cars in the purchase as a 2-for-1 deal" |
| **Caterham 420R + Academy** | `c420` + `caca` | "BOTH cars ship in the same package - so paying the price of one car gets you two!" so **$11.95 for both** (derived, UNCONFIRMED in the store) | [2026 S4 release notes](https://support.iracing.com/support/solutions/articles/31000179517-2026-season-4-initial-release-notes-2026-09-09-01-) (section "Caterham - Academy and 420R") |
| **ARCA Menards Chevrolet Impala / Gen 4 Grand National / [Legacy] Gen 4 Cup** | Release notes: "The [Legacy] status has been removed from this car package, and its contents have been reorganized. It now includes: ARCA Menards Chevrolet Impala, Gen 4 Grand National, [Legacy] Gen 4 Cup. All iRacing Members who had access to this package of vehicles will retain that access, and also be granted the new Gen 4 Grand National." Mapping to site ids: `g4cup` = Gen 4 Cup and `g4gn` = Gen 4 Grand National are likely, UNCONFIRMED; the "ARCA Menards Chevrolet Impala" (folder `stockcars2\chevy`) is **not on the site** and is not the 2025 ARCA Chevrolet SS (`arc`) | not stated; UNCONFIRMED | [2026 S4 release notes](https://support.iracing.com/support/solutions/articles/31000179517-2026-season-4-initial-release-notes-2026-09-09-01-) (section "ARCA Menards / Gen 4 Grand National / Gen 4 Cup") and the [support list of car folders](https://support.iracing.com/support/solutions/articles/31000172625-filepath-for-active-iracing-cars) |
| Dirt Micro Sprint winged + non-winged | `mic` + `micn`, both free | "Dirt Micro Sprint (Winged & Non-Winged) [FREE!]" | [2024 S2 release notes](https://support.iracing.com/support/solutions/articles/31000172630-2024-season-2-release-notes-2024-03-05-01-) |

**Hints only, UNCONFIRMED (no official sentence says "one purchase"):**
- **Ford GT GT2 + GT3** (`fgt2`): the release notes use one heading, "Ford GT GT2 / GT3" ([2024 S1](https://support.iracing.com/support/solutions/articles/31000172086-2024-season-1-release-notes-2023-12-05-04-)), and the support folder list nests `\fordgt` and `\fordgt\gt3`. Probably one car with two models. The site has only `fgt2` ("Ford GT-R") and no GT3 entry: the iracing.com car list shows "Ford GT GTE" and "Ford GT-R" only, so whether the GT3 exists as a separate item is UNCONFIRMED (the support list and the PDF call the GT2 "Ford GT GT2"; the cars page calls it "Ford GT-R"; the PDF has no GT3 entry).
- **SK Modified + NASCAR Whelen Tour Modified** (`skm`, `wmod`): the notes call them "Modified - SK / NASCAR Whelen Tour Modified (both models)" ([2023 S4](https://support.iracing.com/support/solutions/articles/31000170655-2023-season-4-release-notes-2023-09-05-03-)), folders `\skmodified` and `\skmodified\tour`.
- **NASCAR Xfinity (2018-style) "all 3 models"**: same 2023 S4 note; one purchase or three is unknown.
- **Pro 2 / Pro 4 / Pro 2 Lite trucks**: the notes say "Lucas Oil Off Road Pro Trucks (Pro 2 and Pro 4)" ([2024 S1](https://support.iracing.com/support/solutions/articles/31000172086-2024-season-1-release-notes-2023-12-05-04-)); folder `\protrucks\pro2lite|pro2truck|pro4truck`. The Pro 2 Lite is free on the site (`p2l` 0).
- **Dirt late models** (`\dirtlatemodel\350|358|438` = Limited, Pro, Super) and **dirt sprint cars** (`\dirtsprint\winged\305|360|410`, `\nonwinged\360|410`): the shared folders show the same physics family; nothing says they are sold together. The site prices them separately at $11.95; keep that until a source says otherwise.
- **Formula Vee body styles**: the iracing.com car list shows "Formula Vee - Classic / Sabre / Conqueror" ([cars page](https://www.iracing.com/cars/)); the 2026 S3 notes say "two new body types for the Formula Vee; Cutlass and Conqueror" ([2026 S3](https://support.iracing.com/support/solutions/articles/31000179016-2026-season-3-initial-release-notes-2026-06-09-01-)). "Sabre" vs "Cutlass" is a naming mismatch inside iRacing's own pages; the site uses "Sabre + Conqueror". I cannot tell which is current: UNCONFIRMED.
- **BMW M2 Racing (G87)** is in the free base content since 2026 S3 ([notes](https://support.iracing.com/support/solutions/articles/31000179016-2026-season-3-initial-release-notes-2026-06-09-01-): "added to the iRacing base content package, meaning ALL iRacing Members receive access ... for FREE!"). The site has it free (`m2cs` 0): consistent.

**Why it matters for the site:** the planner prices `ssc`+`sse` and `c420`+`caca` as two $11.95 purchases; per iRacing it is one purchase each. Paste-ready (confirmed packs only; `ids` are existing ids in `data.js`, new ids none):

```js
// one purchase unlocks every car in `ids`; `price` is paid once. The pack price is iRacing's standard new-car price ($11.95), derived, not read from the store (login only): UNCONFIRMED.
// sources: https://www.iracing.com/iracing-101-new-street-stocks/ and https://support.iracing.com/support/solutions/articles/31000179517-2026-season-4-initial-release-notes-2026-09-09-01-
const PACKS=[
  {ids:['ssc','sse'],price:11.95,name:'Street Stock Casino + Eagle'},
  {ids:['c420','caca'],price:11.95,name:'Caterham 420R + Academy'},
];
// UNCONFIRMED, do not add: ['fgt2' + Ford GT GT3], ['skm','wmod'], ['g4cup','g4gn' + ARCA Menards Chevrolet Impala], Xfinity x3, Pro trucks
```

### 3. Steam and Epic accounts: prices and excluded offers
**Official statements:**
- **Cars and tracks (Steam):** "Note that for Steam customers, cars and tracks are typically ($1) US dollar more than iRacing direct customers. This is to account for end-user taxes (VAT or Sales Tax), which are built into the Steam pricing, but added on checkout to iRacing Direct customers." ([What comes with membership](https://www.iracing.com/what-comes-with-membership/)). Direct prices on the same page: extra car $11.95, track $11.95 or $14.95, "discounted" $2.95 and $4.95. So a Steam customer typically pays about $12.95 / $12.95 / $15.95 (my arithmetic, "typically" is iRacing's word; the exact Steam in-sim price is not published: UNCONFIRMED). **Epic:** no statement about car or track prices anywhere I could read: UNCONFIRMED.
- **Membership (Steam):** the Steam store page (US dollars as served to me on 13 Dec 2026) shows 1 month $8.57 (intro offer $6.37, "-25%"), 6 months $36.99 (intro $27.31, "-26%"), 12 months $61.59 (intro $42.89, "-30%"); "Special introductory pricing on Steam only available for new accounts. Pricing subject to change." ([Steam store page](https://store.steampowered.com/app/266410/iRacing/), [Steam 6-month bundle page](https://store.steampowered.com/sub/41750)). Direct prices: 1 month $14.75, 3 months $37.50, 12 months $124.50, 24 months $222.50, and the holiday sale takes 40% off for new members: $8.85 / $22.50 / $74.70 / $133.50 ([membership page](https://www.iracing.com/membership/), [Holiday sale](https://www.iracing.com/holiday-sale/)). The Steam subscription prices are well below the direct ones; I could not reconcile this (region of my connection? an old Steam price list?). **Do not show Steam subscription prices on the site until someone loads the Steam page from the target region.** iRacing says Steam subscription prices "will also increase at a similar rate" as the August 2026 direct rise, and that "Pricing for cars and tracks will not change" ([pricing update, 9 Jul 2026](https://www.iracing.com/iracing-subscription-pricing-update-july-2026/)).
- **Epic Games Store (search-result text of the store page; the page itself returns HTTP 403 to scripts, so I could not read it):** "Only new iRacing accounts can be purchased through EGS", renewals are done on the iRacing site "at regular iRacing prices", and the introductory discount applies only to new accounts ([store.epicgames.com/p/iracing](https://store.epicgames.com/p/iracing)): UNCONFIRMED by my own fetch.
- **Renewals and merging (Steam):** a direct account cannot be renewed through Steam and a Steam account cannot be combined with a direct one ([Steam store page](https://store.steampowered.com/app/266410/iRacing/); [support: can I renew my direct account through Steam](https://support.iracing.com/support/solutions/articles/31000167303-can-i-renew-my-direct-iracing-account-through-steam-): "YOU CANNOT RENEW AN EXISTING (ACTIVE OR INACTIVE) DIRECT IRACING ACCOUNT THROUGH STEAM"; [how to generate a Steam key](https://support.iracing.com/support/solutions/articles/31000165400-how-to-generate-a-steam-key): "if you initially purchased iRacing directly through iRacing, all purchases must also be made through iRacing and not through Steam").

**Offers they are excluded from (official terms):**
| Offer | Excluded accounts | Source |
|---|---|---|
| Holiday sale: 40% off new memberships, through 21 Dec 2026 | "Offer not valid on Steam or Epic accounts or for renewing existing accounts." "Each code can be used once per new iRacing account." | [iracing.com/holiday-sale](https://www.iracing.com/holiday-sale/) |
| Black Friday 2025: 25% off renewals, through 2 Dec 2025 (past) | "Only valid on existing iRacing accounts. Offer not valid on Steam accounts." | [iracing.com/black-friday-sale](https://www.iracing.com/black-friday-sale/) (this page still shows the 2025 text) |
| Volume discounts, race participation credits, referral credits | **No page says Steam or Epic accounts are excluded or included**: UNCONFIRMED either way. The volume-discount page excludes content priced $5 or less ("Tech Tracks, Legacy Cars and Tracks"). | [volume discounts](https://www.iracing.com/volume-discounts/) |

For the site's `OFFER` banner: say "new iRacing direct accounts only (not Steam or Epic accounts, not renewals), through 21 Dec 2026".

### 4. Retired and legacy cars
**Official list.** iRacing's support article "Filepath for active iRacing cars" (modified 1 May 2026) is the only official car list that carries the `[Legacy]` tag: [support.iracing.com/.../31000172625](https://support.iracing.com/support/solutions/articles/31000172625-filepath-for-active-iracing-cars). It lists **27 `[Legacy]` cars** (below). The iracing.com [cars page](https://www.iracing.com/cars/) does not use the tag. iRacing's definition (2020 S3 statement, second-hand): "Legacy and Other Free Content: These are cars and tracks that are not typically used in an official series and typically were replaced by a more current version of the content ... Under the new model, these Cars will be $2.95 and Tracks will be $4.95. Legacy content that is used in our Rookie series will remain free. Legacy content is not eligible for our standard volume discounts." I only have this quoted by [Race Sim Central](https://racesimcentral.net/?p=8426), which adds that the discount is for new members only; the iRacing original is not on iracing.com that I could find: **UNCONFIRMED as to the current price of each car**. Official, current: [what comes with membership](https://www.iracing.com/what-comes-with-membership/) ("several discounted cars and tracks priced at $2.95 and $4.95") and [volume discounts](https://www.iracing.com/volume-discounts/) ("anything selling for $5 or less is excluded from any volume discount program ... Legacy Cars and Tracks"). Also [iRacing 2020 S4 free-content post](https://www.iracing.com/multiple-cars-and-tracks-move-to-free-content-for-2020-season-4/): Corvette C7 DP and HPD ARX 01-C "at the discounted price of $2.95 apiece".
**Round 1 correction:** my "Legacy and retired" group priced all 40 cars at the $11.95 placeholder. For the 27 official `[Legacy]` cars the right price is **$2.95** (free where a rookie series uses them); the other older cars in that group (Huracán GT3 EVO, RS 3 LMS first gen, 488 GT3 Evo 2020, Porsche 919, Audi R18, Corvette C7 DP, W12, MP4-30, FW31, Formula Renault 2.0/3.5, Supercars Mustang GT and ZB Commodore, M4 F82 GT4, Cup Gen 6 2018 to 2019) are **not** tagged `[Legacy]` in iRacing's list and keep $11.95 or their own price, UNCONFIRMED.
**Still sold?** Legacy cars are sold to new members (2020 statement above); whether each individual car is on sale today is only visible in the logged-in store: UNCONFIRMED per car. **Retired cars are not sold:** the only official retired car I found is "[Retired] Legends Ford '34 Coupe - Rookie", retired in the 2025 S2 release: "will no longer be usable or selectable for any activity within iRacing" ([2025 S2 notes](https://support.iracing.com/support/solutions/articles/31000175822-2025-season-2-release-notes-2024-03-10-03-)). The support folder list above still shows that car without a tag, so it is not a clean "active only" list. Owners keep what they bought: [Will I ever lose use of the content I have licensed?](https://support.iracing.com/support/solutions/articles/31000133504-will-i-ever-lose-use-of-the-content-property-i-have-licensed-).

**Which `[Legacy]` cars race in 2027 S1** (searched the car lists of every series in the 2027 S1 PDF): only **two**, both already on the site: `cot` "[Legacy] NASCAR Cup Chevrolet Impala COT" and `tr08` "[Legacy] NASCAR Truck Chevrolet Silverado - 2008". The Dallara DW12 (`dw12`, `[Legacy]`) races in the "Dallara DW12 Dash" series. None of the others appears in any series car list of the PDF, except that `g4cup` cannot be matched (see its row). `m10c`/`m10r` (MX-5 2010) are `[Legacy]`, free, and race nowhere, as already reported.

| Official `[Legacy]` car (support list) | Folder | Site id | Races 2027 S1 | Price |
|---|---|---|---|---|
| ARCA Menards Chevrolet Impala | `stockcars2\chevy` | not on site (new id `armi`, no photo found) | no | UNCONFIRMED (in the ARCA/Gen 4 package) |
| Gen 4 Cup | `stockcars2\chevy\gen4cup` | `g4cup` (mapping UNCONFIRMED) | UNCONFIRMED: the PDF's "NASCAR Gen 4 Cup Series" lists "Gen 4 Chevrolet Monte Carlo - 2003" and "Gen 4 Ford Taurus - 2003" (`g4c`, `g4f`), which the support list does not tag `[Legacy]` | package |
| Audi R8 LMS GT3 | `audir8gt3` | `r8v1` (new) | no | $2.95 |
| BMW Z4 GT3 | `bmwz4gt3` | `z4` (new) | no | $2.95 |
| Dallara DW12 | `dallaradw12` | `dw12` | yes (DW12 Dash) | free (as on site) |
| Dallara IR-05 | `dallara` | `ir05` (new) | no | $2.95 |
| Ferrari 488 GT3 | `ferrari488gt3` | `f4883` (new) | no | $2.95 |
| Mazda MX-5 Cup 2010 / Roadster 2010 | `mx5\cup`, `mx5\roadster` | `m10c`, `m10r` | no | free (as on site) |
| Mercedes-AMG GT3 | `mercedesamggt3` | `amgv1` (new) | no | $2.95 |
| McLaren MP4-12C GT3 | `mclarenmp4` | `mp12c` (new) | no | $2.95 |
| NASCAR Cup Chevrolet Impala COT 2009 | `stockcars\impala` | `cot` | yes | $2.95 (site has 11.95) |
| NASCAR Cup Chevrolet SS 2013 / Ford Fusion 2016 | `stockcars\chevyss`, `stockcars\fordfusion` | `g6ss`, `g6fus` (new) | no | $2.95 |
| NASCAR Nationwide Chevrolet Impala 2012 | `stockcars2\chevy\cot` | `ximp` (new) | no | $2.95 |
| NASCAR Truck Chevrolet Silverado 2008 | `trucks\silverado` | `tr08` | yes | free (as on site) |
| NASCAR Xfinity Camaro 2014 / Mustang 2016 / Camry 2015 | `stockcars2\nwcamaro2014`, `nwford2013`, `camry2015` | `xcam`, `xmus`, `xcmy` (new) | no | $2.95 |
| Porsche 911 GT3 Cup (991) | `porsche911cup` | `cup991` (new) | no | $2.95 |
| Porsche 911 GT3 Cup (992.1) | `porsche992cup` | `old1` | no | $2.95 (as on site) |
| Porsche 911 GT3 R | `porsche911rgt3` | `p991r` (new) | no | $2.95 |
| Pro Mazda | `formulamazda` | `pm` (new) | no | $2.95 |
| Riley MkXX Daytona Prototype 2008 | `rileydp` | `rdp` (new) | no | $2.95 |
| V8 Supercar Ford Falcon 2009 / FG Falcon 2014 / Holden VF Commodore 2014 | `fordv8sc`, `v8supercars\ford2014`, `v8supercars\holden2014` | `v8f09`, `v8fg`, `v8vf` (new) | no | $2.95 |

**Paste-ready** (appended under a new `#Legacy` group at the end of the `CARS` block; ids are new, no existing id changes; the $2.95 price follows iRacing's 2020 legacy statement, so it is UNCONFIRMED per car; photos HEAD-checked 200 at `-350x197`, `-1024x576` and the plain `.jpg`). The 19 cars also carry the `[Legacy]` tag in the support list. Not in this list because no photo was found: `armi`.
```
#Legacy
r8v1|Audi R8 LMS GT3|2.95|2016/02/Audi-R8-LMS-GT3
z4|BMW Z4 GT3|2.95|2013/12/BMW-Z4-GT3-1
ir05|Dallara IR05 (2009)|2.95|2020/05/legacy_DallaraIndycar_2009
f4883|Ferrari 488 GT3|2.95|2017/09/Ferrari-488-GT3-2
amgv1|Mercedes-AMG GT3 (2016)|2.95|2016/02/Mercedes-AMG-GT3-Legacy
mp12c|McLaren MP4-12C GT3|2.95|2026/09/mclaren-mp4-12c-gt3-feature
g6ss|NASCAR Chevrolet SS Cup|2.95|2020/05/legacy_NASCARCupChevroletSS_2013
g6fus|NASCAR Cup Ford Fusion|2.95|2013/01/NASCAR-Cup-Ford-Fusion-Legacy
ximp|NASCAR Xfinity Chevrolet Impala SS (2011)|2.95|2020/05/legacy_NASCARNationwideChevroletImpala_2012
xcam|NASCAR Xfinity Chevrolet Camaro (2018)|2.95|2020/05/legacy_NASCARXfinityChevroletCamaro_2014
xmus|NASCAR Xfinity Ford Mustang (2018)|2.95|2020/05/legacy_NASCARXfinityFordMustang_2016
xcmy|NASCAR Xfinity Toyota Camry (2018)|2.95|2020/05/legacy_NASCARXfinityToyotaCamry_2015
cup991|Porsche 911 GT3 Cup (991)|2.95|2017/01/Porsche-911-Cup-991
p991r|Porsche 911 GT3 R (991)|2.95|2021/06/Porsche-911-GT3-R-1
pm|Pro Mazda|2.95|2012/11/Pro-Mazda-Tile
rdp|Riley MkXX Daytona Prototype|2.95|2020/05/legacy_RileyMkXXDaytonaProto_2008
v8f09|V8 Supercar Ford Falcon (2009)|2.95|2020/05/legacy_V8SupercarFordFalcon_2009
v8fg|V8 Supercar Ford FG Falcon (2014)|2.95|2015/05/V8-Supercar-Ford-FG-Falcon-2014-feature-1
v8vf|V8 Supercar Holden VF Commodore (2014)|2.95|2013/12/Legacy-V8-Supercar-Holden-VF-Commodore-2014-feature-1
```
And one change to an existing id: `cot|NASCAR Chevrolet Impala SS COT (legacy)|11.95|...` should read `2.95` (same source, UNCONFIRMED).

### 5. What does a fixed-setup series lock beyond the driver adjustments?
**UNCONFIRMED: no official text lists it.** The most that iRacing says:
- "Fixed setup races ... No changes are possible, save for a few driver preference adjustments" ([setup beginner's guide](https://support.iracing.com/support/solutions/articles/31000168572-iracing-setup-a-beginner-s-guide-on-how-to-get-started)).
- Rookie series "feature Fixed setups, meaning your car will be identical to everyone else's" ([Graduating from Rookie Class](https://support.iracing.com/support/solutions/articles/31000173706-graduating-from-rookie-class)).
- Fixed eNASCAR races: "All 40 drivers are on the same base setup, with only minor changes available, such as wheel pinion or brake cylinders. These adjustments are mostly options meant for setup comfort" ([iracing.com, May 2024](https://www.iracing.com/the-fixed-setup-is-in-enascar-goes-fixed-setup-racing-again-at-talladega/)).
- ARCA manual: "Steering Ratio can be altered" in the fixed series ([ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf)).
- Sporting Code glossary: "Fixed Setup - An event classification where participants are required to utilize an identical pre-built package of the customizable settings for a vehicle" ([Sporting Code](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Sporting_Code.pdf)); the code has no rule listing locked or free items.
So tyre pressure, brake bias and wing in fixed series stay UNCONFIRMED (no official list). A person with the sim can read it in a fixed series' garage: free items are the ones with an enabled control. Safe copy for the page: "no setup changes apart from a few driver-preference items that vary by car".

### 6. Garage export button and telemetry folder path
- **Export button: not documented.** iRacing's support text names Save As, Share and Shared Setups only: [Load custom setups](https://support.iracing.com/support/solutions/articles/31000133513-load-custom-setups-onto-your-racecar-) ("select Share on the Garage screen"; shared setups appear under Shared Setups) and [Where does the Simulator place my Chassis Setup files](https://support.iracing.com/support/solutions/articles/31000133493-where-does-the-simulator-place-my-chassis-setup-files-when-i-save-them-) (modified 9 Sep 2025): "a folder named iRacing is created in your Documents folder ... a subfolder is created (called setups) and then in that folder other folders with the names of each of the car's ... Any chassis setup changes you make and subsequently save will be saved to the corresponding folder"; the folder of a car "can be found at the top of the Load Car Setup Screen by clicking Garage, then My Setups". So the way to "export" is to copy the `.sto` file from that folder; whether the current garage has a button of that name can only be seen in the sim: UNCONFIRMED. A search-result summary of the 2026 S2 changelog (traxion.gg, third party, not read by me) says "the Shared Setups button is now only available at valid times": UNCONFIRMED.
- **Telemetry folder:** no iRacing support article or manual gives it. The only iRacing document is the 2011 ATLAS quick-start: Alt-L arms logging and a new file is saved in `[My Documents]\iRacing\telemetry\` on each time in the car ([ATLAS quick-start](https://ir-core-sites.iracing.com/members/atlas/atlas_quickstart.pdf)). The support hot-key page lists Alt+L as the telemetry toggle ([hot keys](https://support.iracing.com/support/solutions/articles/31000133517)). Whether the current path still is `Documents\iRacing\telemetry` (flat or per-car sub-folder) is UNCONFIRMED; a person with the sim can check by pressing Alt+L, driving a lap and looking in the folder.

## Setups research (12 Dec 2026)

Round 4 for WO7 (the setups page). Everything below was read directly from the sources linked next to it, unless marked UNCONFIRMED. Nothing here is copied from a paid setup or a setup file. **Source tiers:** **[OFFICIAL]** = iRacing's own support pages, car user manuals (s100.iracing.com), Sporting Code, iracing.com articles; **[OFFICIAL-DATED]** = iRacing documents that pre-date the 2011 tyre model or are years old (2010 guide, 2011 Skippy guide, 2011 to 2017 iracing.com articles); **[COMMUNITY]** = coaches, sites, videos (named and marked as such). Where two sources disagree it is written down in the warnings below. "Raise" or "lower" always means the number in the garage goes up or down.

### 0. Warnings for the builder (read before copying anything)

1. **The tyre-temperature band "3 to 10 °C" on the site has no source.** The only official numbers are in the 2010 guide: "about 10 degrees (+/- 5) from the outer to inner edge of the tire, with the inner edge being the hottest", written once in the road section and once in the oval section, **units not stated**. The iracing.com "Commodore's Garage #12" gives "a good starting point is around 10-15° difference between the inside and outside edge temperatures" for ovals (its example temperatures are about 207 to 262, so probably °F, units again not stated). **No current car manual gives any number.** Suggested wording: "about 5 to 15 degrees, inside edge hotter (iRacing's 2010 setup guide; a starting point, not a rule)". Details in item 3. Sources: [iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf), [Commodore's Garage tire data](https://www.iracing.com/commodores-garage-12-tire-data/).
2. **Two official documents disagree about high-speed compression and track roughness.** The Shock Tuning guide says bumpy tracks "usually favor a higher high-speed compression setting" and smooth tracks lower ([Shock Tuning guide](https://s100.iracing.com/wp-content/uploads/2021/08/Shock-Tuning-User-Guide.pdf)). The BMW M4 GT3 manual says "at smoother tracks more high speed compression damping will typically increase performance while at rougher tracks ... less ... can result in an increase in mechanical grip" ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). **Do not print a direction for HS compression by track roughness**: UNCONFIRMED which is right.
3. **Differential power ramp: two official manuals word it differently.** Dallara IR18: "on the 'power' side, more locking force will add oversteer on throttle and less locking force will increase understeer" ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)). Dallara iR-01: "Drive Ramp ... Higher locking force will generate more understeer but will help with traction out of a corner" ([Dallara iR-01 manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Dallara-iR01-Manual.pdf)). The GT3 manuals (friction faces and preload) are clear and agree with the IR18 wording ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf)). Print the GT3 and IR18 direction, mark the power ramp UNCONFIRMED for the iR-01.
4. **The BMW M4 GT3 manual's front-toe paragraph contradicts itself** ("Toe-in will decrease straight-line stability but will increase turn-in responsiveness. Toe-in at the front will reduce turn-in responsiveness ...") ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). Use the MX-5, M2 CSR and Late Model Stock wording instead (toe-out = sharper turn-in, less stability, more tyre heat).
5. **A popular community article gets the spring perch direction wrong.** Sim Racing Cockpit's "improving your car setup in iRacing" says increasing Spring Perch Offset "raises the car". Every iRacing manual says the opposite (increase offset = lower that corner and less corner weight: [MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf), [ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf)) and the 2011 Skippy guide agrees (negative offset = higher ride height: [Skip Barber tuning guide 2011](https://ir-core-sites.iracing.com/members/pdfs/Skippy_Tuning_Guide_2011_S3_080311.pdf)). Do not copy its "What do all the iRacing garage settings do?" list. (The separate Sim Racing Cockpit write-up that iRacing reposted on its support site, [support: setup beginner's guide](https://support.iracing.com/support/solutions/articles/31000168572-iracing-setup-a-beginner-s-guide-on-how-to-get-started), is fine for basics and has no such list.)
6. **No official source publishes a "typical step size".** Everything official says only "adjust in an incremental fashion and only singular variables" ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf)). The few numbers that exist are listed per setting. In the "Typical step" lines below, UNCONFIRMED means exactly that.
7. **Not every car has every setting.** Examples read in the manuals: the Mazda MX-5 Cup manual lists no differential, no gearing, no brake bias, no ABS and no traction control ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)); on the Toyota GR86 the brake bias is "non-adjustable and is locked at 50%" ([GR86 manual](https://s100.iracing.com/wp-content/uploads/2024/09/Toyota_GR86_Manual_V2.pdf)); the BMW M2 CSR has "relatively few setup adjustments" ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)); the Skip Barber F2000 had only six in 2011 ([Skip Barber tuning guide 2011](https://ir-core-sites.iracing.com/members/pdfs/Skippy_Tuning_Guide_2011_S3_080311.pdf)); FIA F4 lists no differential ([FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf)) and the Formula Vee has an open (unadjustable) differential ([Formula Vee manual](https://s100.iracing.com/wp-content/uploads/2023/10/Formula-Vee-Manual.pdf)); the NASCAR Next Gen has no track bar ([NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf)). A per-car list of settings must come from the car's manual, not from the generic blocks below.
8. **Dated sources.** 2010 setup guide (pre-2011 tyre model), 2011 Skippy guide, "Got Setup?" (Oct 2011), "The Kitchen Sink" and "Open Garage" (2014), Commodore's Garage (Nov 2016 to May 2017). Their directions still match the 2024 to 2026 manuals where checked, but numbers in them should not be printed.
9. **Coach sites block automated access.** driver61.com and coachdaveacademy.com return HTTP 403 to scripts (driver61.com also showed a Cloudflare block page in the built-in browser); I could not open them. Their pages exist per search results only, so their contents are UNCONFIRMED. Videos below were checked with YouTube's oEmbed service (title and channel exist) but not watched.
10. **Pull note:** `git pull --rebase` in the repo failed with "Cannot rebase onto multiple branches"; plain `git pull` said already up to date and the tree was clean on `main` (7762add). I changed nothing in git.

**Where the garage groups settings (from the manuals' section headings).** The manuals do not show screenshots of tabs, so the exact on-screen tab names are UNCONFIRMED; the headings are: *Tires & Aero* (tyre data: cold pressure, last hot pressure, last temps inside/middle/outside, tread remaining; wing and the aero calculator), *Chassis* (front: ARB, toe, brake master cylinders, pads, cross weight; front corners and rear corners: corner weight, ride height, spring perch offset, spring rate, dampers, camber, caster), *In-car dials* (brake bias, ABS, traction control), and on some cars *Vehicle systems / In-car systems* (gearbox, differential, fuel, brakes). Sources: [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [Dallara iR-01 manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Dallara-iR01-Manual.pdf), [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf).

### 1. Each setting in plain words

Format per setting: **Plain** (one sentence for the page) / **Raise** / **Lower** / **Typical step** / **Careful** / **Where** / **Sources**. All "Raise/Lower" effects are what iRacing's own text says, car manuals first. "Road" means the tyre and chassis behaviour of road cars; oval notes are marked.

#### 1.1 Tyres: cold pressure
- **Plain:** the air pressure in each tyre when you leave the pits, set at outside temperature.
- **Raise:** less rolling drag and less heat build-up, but less grip; stiffer sidewall with a sharper response at turn-in but a less compliant tyre. **Lower:** more grip, more rolling drag, faster heat build-up. Higher speeds and loads need higher pressures, lower speeds and loads do better with lower. A hot or worn centre of the tyre means the pressure is too high, a cool or unworn centre means too low. [OFFICIAL] [MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf) (Front Corners, Cold Air Pressure), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf) (Tire data), [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf), [iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf) (Tires), [Commodore's Garage tire pressures](https://www.iracing.com/commodores-garage-13-tire-pressures/).
- **Typical step:** UNCONFIRMED. No official number. Manuals say "start at lower pressures and work your way upwards as required" ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).
- **Careful:** each car has a minimum; the BMW M2 CSR manual says the minimums give most performance and set the hot pressures to a typical real-world target, and only tracks with very long straights (Le Mans) justify slightly more ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)); on ovals the right-side minimum is typically higher than the left ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)). Too low at high-speed tracks means a lack of traction and excess heat ([Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf)).
- **Where:** garage tyre data (Tires); between stops the black box **F5 Tires** sets the cold pressure for the next set ([support: black box](https://support.iracing.com/support/solutions/articles/31000167257-black-box-screen-information-and-controls)).

#### 1.2 Tyres: hot pressure (read-only) and temperatures
- **Plain:** the pressure and inside/middle/outside temperatures of each tyre when you came back to the pits. They tell you how hard each tyre worked.
- **How to use:** recorded when you return to the pits (2010 guide: when you exit the car or pull into the pit stall); read them after the tyres have stabilised, about 50% of a full-fuel run as a starting point ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf)). Tyres that do similar work should build pressure at the same rate; change cold pressures to equalise them ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)). Centre temperatures compare the work done by each tyre; inner and outer temperatures show alignment, mainly camber ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). Left-turn ovals: the right-front should show the highest build-up and the left sides about the same; the hot difference across one side should be about equal to the cold difference after a longer run ([NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf), [ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf)).
- **Typical step:** not a setting. **Careful:** in-sim tyre info is not live: the garage and black box **F6 Tire Info** show inside/middle/outside temperature and wear % of the last set taken off, updated each pit stop ([support: black box](https://support.iracing.com/support/solutions/articles/31000167257-black-box-screen-information-and-controls)); some cars also show tyre pressures on the dash ([Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf), [BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)).
- **Where:** garage tyre page (Last Hot Pressure, Last Temps O/M/I, Tread Remaining); black box F6.

#### 1.3 Tyres: camber
- **Plain:** how much the tops of the wheels lean in. More lean grips better in corners and worse in a straight line.
- **Raise (more negative):** more cornering force, less longitudinal grip (braking and traction), much more tyre wear if excessive ("significantly reduce tire life"); more negative front camber gives more front grip in medium and high-speed corners but costs braking and needs the brake bias moved rearward ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). **Lower (less negative):** the reverse, longer tyre life.
- **Rule of thumb:** negative on all four wheels on road; the rear usually slightly less negative than the front, because the rear also drives the car ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)). BMW M2 CSR: run as much front camber as you can, and a lower rear camber "such as approximately -2.0 degrees" can help exit traction ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)). **Ovals:** left side positive, right side negative ([Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf)). Camber also moves with ride height and roll (camber gain) ([Commodore's Garage camber](https://www.iracing.com/commodores-garage-23-camber/)).
- **Typical step:** UNCONFIRMED. **Careful:** confirm with the tyre temperatures (item 3); excess camber "will significantly reduce tire life" ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)).
- **Where:** each corner's section (Front corners / Rear corners).

#### 1.4 Tyres/alignment: toe
- **Plain:** whether the front of the wheels points in or out. Toe-out helps the car turn in; toe-in steadies it.
- **Front, toe-out (more negative):** quicker turn-in, less stability in a straight line, more tyre heat and wear. **Front toe-in:** more stability, less heat, sluggish response ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf), [iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf)). BMW M2 CSR: more front toe-in can improve mid-corner performance at the cost of entry stability and straight-line braking, more toe-out improves initial turn-in but can overslip the inside tyre mid-corner ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)).
- **Rear:** toe-in adds stability under braking and on power but can cause mid-corner understeer and slower response ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf), [iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf)); in the front-wheel-drive Hyundai Elantra N TCR rear toe-out gives more rotation on entry and mid-corner ([Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf)).
- **Typical step:** UNCONFIRMED. **Careful:** the M4 GT3 manual's front-toe paragraph contradicts itself (warning 4).
- **Where:** Chassis (front) and Rear sections; cars show toe per wheel or net toe ([Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf), [Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf)).

#### 1.5 Aero: wing angle
- **Plain:** the angle of the wing. More angle = more grip in fast corners, more drag, lower top speed.
- **Raise rear wing:** more total cornering grip in medium and high-speed corners, more drag, lower straight-line speed, aero balance moves rearward (more understeer) ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf), [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf)). **Lower:** more oversteer, less drag, higher top speed. Official GT3 trim: "Rear Wing Angle: +6" gives the most downforce, "-2" the least drag ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). Higher altitude and hotter air favour more downforce ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).
- **Open-wheel (FIA F4):** raising the front mainplane "results in more total cornering capability in medium to high speed corners, a significant shift forwards in handling balance (more oversteer) and a slight reduction in straight line speed"; the rear wing is weaker for balance but more important for drag ([FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf)). 2010 guide: more angle = more downforce and drag until the wing stalls; stall is the worst case ([iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf)).
- **Typical step:** UNCONFIRMED in general. Official numbers that exist: BMW M4 GT3, each +1 of rear wing needs front ride height -1.5 mm or rear ride height +4.5 mm to keep the aero balance (and the reverse for -1) ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)); BMW M2 CSR has only two wing positions, -4 (long straights) and -1.5 (many fast corners or hot weather) ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)).
- **Careful:** wing, ride heights and rake work together; a rear wing change without a rake change shifts the balance ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf), [Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf)).
- **Where:** Tires & Aero (wing setting); GT3 and F4 also have a read-only **aero calculator** that shows the front downforce share (higher front share = more oversteer in medium and high-speed corners) ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf)).

#### 1.6 Aero: front/rear balance and rake
- **Plain:** which axle gets the downforce. More rake (rear higher than front) moves the aero balance forward = more rotation; less rake moves it back = more understeer.
- **Source wording:** Hyundai Elantra N TCR: "More rake ... will move aero balance forward (more rotation) and less rake ... more aero balance rearward"; keep the front (splitter) height low and move the rear ([Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf)). FIA F4: reducing rake shifts balance rearward, increasing it shifts balance forward ([FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf)). BMW M4 GT3: lower front ride height raises front and total downforce, higher rear ride height lowers the rear share ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).
- **Typical step:** UNCONFIRMED (GT3 pairing numbers in 1.5). **Careful:** GT3 cars "are very sensitive to small variations in ride heights"; the M4 GT3 optimum targets are dynamic front ride height 35.0 mm (±2.5) and rear 80.0 mm (±2.5), measured in telemetry, not the garage values ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).

#### 1.7 Suspension: springs
- **Plain:** how stiff each corner's spring is. Stiffer holds the car up and keeps the aero steady; softer grips better over bumps.
- **Raise:** smaller ride-height change under load and better aero platform, but more tyre load variation = less mechanical grip, worse on rough tracks ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). Direction: stiffer front spring = more understeer; stiffer rear spring = more oversteer ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf), [iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf)). **Lower:** the reverse.
- **Typical step:** UNCONFIRMED. Worked example from the BMW M2 CSR manual (not a recommended step): front spring 180 → 200 N/mm is balanced by front ARB 2 → 1; one rear ARB change equals about two rear spring positions ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)).
- **Careful:** after any spring change, reset the spring perch offsets to the old ride heights, and soften/stiffen the ARB to keep the roll stiffness ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). Rear springs that are too stiff react badly when exiting slow corners with aggressive throttle ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).
- **Where:** Front corners / Rear corners (spring rate). Not available on every car (MX-5: perch offset only, [MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)).

#### 1.8 Suspension: anti-roll bars (ARB)
- **Plain:** the bar that links left and right wheels. A stiffer bar at one end gives that end less grip.
- **Raise:** stiffer front ARB = more understeer; stiffer rear ARB = more oversteer. Softer front and rear together = more mechanical grip (good for rough surfaces), slower response, worse aero control; stiffer both = better aero control, less mechanical grip, sharper response ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). Mazda MX-5 Cup: front bar has three positions (softer = less understeer, firmer = more understeer and sharper steering), rear bar is "OEM" (oversteer) or "Unhooked" (understeer) ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)). **Lower:** the reverse.
- **Typical step:** one position/blade. GT3: 11 combinations from D1-D1 (softest) to D6-D6 (stiffest) ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)); FIA F4: 5 blade configurations ([FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf)); BMW M2 CSR: two positions per end ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)).
- **Careful:** on ovals a bar can be preloaded; keep preload at zero while changing cross weight ([ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf), [SRX manual](https://s100.iracing.com/wp-content/uploads/2024/03/SRX_Manual_V3.pdf)). Generally on ovals "the smallest ARB diameter that still keeps the front of the car flat to the race track will yield the best results" ([Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf)).
- **Where:** Chassis (front ARB), Rear (rear ARB).

#### 1.9 Suspension: ride height and spring perch offset
- **Plain:** how high the car sits. Perch offset is the garage control that sets it.
- **Raise the car:** more weight transfer across that axle in corners. MX-5: front higher = usually less understeer but less responsive; rear higher = typically more oversteer; lower = the reverse ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)). GT3: front higher = less front and total downforce; rear higher = less rear share, more total downforce, more weight transfer ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). 2010 guide: front lower = more front grip; rear lower = toward understeer ([iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf)).
- **Perch direction:** increasing the spring perch offset lowers that corner and lowers its corner weight; decreasing raises it ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). Move perches symmetrically left-to-right on road cars; diagonal pairs change cross weight ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).
- **Typical step:** UNCONFIRMED. Numbers in manuals are car limits: BMW M2 CSR best performance at the lowest height that passes tech, 125 mm front and rear ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)); GT3 minimum legal rear 50.0 mm, maximum 95.0 mm ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).
- **Careful:** too low can "bottom out" (static on the headset) ([Skip Barber tuning guide 2011](https://ir-core-sites.iracing.com/members/pdfs/Skippy_Tuning_Guide_2011_S3_080311.pdf)); a failed tech inspection is usually ride heights ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)).
- **Where:** Front corners / Rear corners (ride height, spring perch offset).

#### 1.10 Suspension: dampers (bump = compression, rebound)
- **Plain:** bump slows the suspension squashing, rebound slows it springing back. They change how fast weight moves, not how much.
- **Raise compression (bump):** faster weight transfer to that corner during braking and direction change, usually sharper turn-in but less grip (front); too much on a rear axle causes loss of traction on rough tracks ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). **Raise rebound:** slows extension, better platform control and aero, but too high = the wheel cannot follow the road and oscillates ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf)). "Low speed" = driver inputs (steering, brake, throttle, usually under about 1.5 in/s); "high speed" = bumps and kerbs ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Shock Tuning guide](https://s100.iracing.com/wp-content/uploads/2021/08/Shock-Tuning-User-Guide.pdf)).
- **Scales:** MX-5 paired comp/rebound 0 to 11 ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)); GT3 LS/HS comp and rebound each 0 to 11 ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)); FIA F4 paired 1 to 10 ([FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf)); ovals use "clicks" ([Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf)).
- **Typical step:** the smallest step the garage offers is one click/number (inferred from the scales); no official recommended step. **Careful:** warning 2 (HS compression vs track roughness). iRacing's shock guide: shocks "can be set too stiff or too soft, resulting in a loss of potential grip at either extreme"; the main target is low tyre load variation ([Shock Tuning guide](https://s100.iracing.com/wp-content/uploads/2021/08/Shock-Tuning-User-Guide.pdf)). Dampers change the car much less than a spring change of 50 or 100 lb/in (2010 oval section, [iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf)).
- **Where:** each corner's section (Front corners / Rear corners).

#### 1.11 Brakes: bias
- **Plain:** how much of the braking goes to the front.
- **Raise (more front %):** more stability and more tendency to lock the front tyres, more understeer under braking; **lower:** more rear, less front lock, and more oversteer under braking, until the rear locks ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf), [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf), [iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf)). More negative front camber needs bias moved rearward ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)).
- **Typical step:** UNCONFIRMED. The only number that exists: on the Hyundai Elantra N TCR each rear proportioning-valve step down from the maximum raises the effective front share by about 1% ([Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf)).
- **Careful:** the effective bias depends on the master-cylinder sizes (GT3) ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). Leave bias near the baseline until handling problems are fixed so it does not mask entry problems ([Open Garage Indianapolis 2014](https://www.iracing.com/nascar-iracing-series-open-garage-indianapolis-motor-speedway/), 2014).
- **Where:** an in-car dial: black box **F8 In-car Adjustments** (the adjustments allowed vary by car) and hot-key combinations ([support: black box](https://support.iracing.com/support/solutions/articles/31000167257-black-box-screen-information-and-controls)); the GT3 manuals also list it under "In-car dials" in the garage ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). **Not adjustable on every car:** the Toyota GR86 bias is locked at 50% ([GR86 manual](https://s100.iracing.com/wp-content/uploads/2024/09/Toyota_GR86_Manual_V2.pdf)).

#### 1.12 Brakes: pressure, master cylinders, pads, ABS, traction control
- **Plain:** how hard the brake bites and how the driver aids behave. Not every car has these.
- **GT3 (BMW M4 GT3):** front/rear master cylinder size, from 15.9 mm (highest line pressure) to 23.8 mm (lowest); a larger front cylinder shifts bias rearward and needs more pedal effort. Pads Low/Medium/High: more friction means more braking and more lock-up risk. ABS 12 positions (1 to 6 dry, 7 to 11 wet, 12 off). Traction control 10 positions (1 least, 9 most, 10 off; 6 is the recommended baseline); more intervention = less wheelspin and rear tyre wear but can stunt exit ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).
- **Open-wheel:** IR18 "brake pressure": more downforce can take more pressure without locking ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)).
- **Typical step:** one position. **Careful:** in a front-wheel-drive TCR car the rear brake proportioning valve limits rear pressure; set the bias first, then the valve ([Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf)).
- **Where:** Chassis (front) and In-car dials; ABS and TC are also black box **F8** items.

#### 1.13 Differential
- **Plain:** how much the two driven wheels are tied together. Locked = more stable, more push (understeer) off throttle, more tendency to oversteer on power.
- **Friction faces / clutch plates (GT3 manuals):** more = "more off throttle understeer, more on throttle oversteer, less inside wheelspin-up"; fewer = the opposite and better on smooth tracks ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf)). IR18: each plate multiplies the locking force (4 plates = 4× one plate); more plates = more understeer off throttle on entry but more oversteer on exit ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)).
- **Preload:** a constant locking torque, strongest at throttle lift and initial trail braking. **More preload:** less lift-off oversteer, more corner-entry stability, more off-throttle understeer, more on-throttle oversteer; **less preload:** the opposite ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf)); IR18 words it as "more understeer under braking but oversteer on throttle application" ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)). Oval Next Gen: more preload = more locking in all conditions, more understeer under acceleration and deceleration and more mid-corner understeer ([NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf)).
- **Power/coast ramps (open-wheel):** coast angle controls locking on deceleration, drive/power angle on acceleration; **lower angle = more locking**. Coast: more locking = more understeer on entry ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf), [Dallara iR-01 manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Dallara-iR01-Manual.pdf)). Power: see warning 3.
- **Typical step:** UNCONFIRMED. Plates are counted, ramp angles have fixed values. **Careful:** the IR18's differential is adjustable only on road and street courses; at ovals it runs a non-adjustable spool ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)). No differential setting appears in the MX-5, GR86, FIA F4 or Elantra N TCR manuals; the Formula Vee has an open differential ([Formula Vee manual](https://s100.iracing.com/wp-content/uploads/2023/10/Formula-Vee-Manual.pdf)).
- **Where:** Vehicle systems (differential) on the iR-01 and IR18 ([Dallara iR-01 manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Dallara-iR01-Manual.pdf), [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)); GT3 manuals list it under the setup tips ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).

#### 1.14 Gearing
- **Plain:** short gears accelerate harder, tall gears give more top speed.
- **Source wording:** "lower ratios reducing acceleration but increasing top speed and higher ratios increasing acceleration but reducing top speed" ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)); final drive changes the whole speed profile without touching the individual gears ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf), [Dallara iR-01 manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Dallara-iR01-Manual.pdf)); Dirt Micro Sprint: rear-end ratio balances acceleration and top-end RPM, too low a numerical gear leads to wheelspin and over-revving, too high bogs the throttle ([Dirt Micro Sprint manual](https://s100.iracing.com/wp-content/uploads/2024/03/Dirt_Micro-Sprint_Manual.pdf)); Late Model Stock: gear so the engine briefly hits the limiter before the braking zone ([Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf)). IR18 tip: be close to the limiter at the end of the longest straight and allow for the extra RPM in a draft or with push-to-pass ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)). Gearing is fixed in many spec cars ([iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf)).
- **Typical step:** one gear ratio or tooth count; UNCONFIRMED numerically. **Careful:** the garage updates the expected top speed after Apply ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)).
- **Where:** Vehicle systems / In-car systems (gearbox; final drive); not present on the MX-5 or GR86 setup lists ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [GR86 manual](https://s100.iracing.com/wp-content/uploads/2024/09/Toyota_GR86_Manual_V2.pdf)).

#### 1.15 Cross weight (the road and oval version)
- **Plain:** the share of the car's weight on the right-front and left-rear tyres. 50% is symmetric for road cars.
- **Road:** 50.0% is generally optimal; above 50% = more understeer in left-hand corners and more oversteer in right-hand corners; adjust it with the perches in diagonal pairs ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)). **Oval:** higher cross weight stabilises entry and helps drive-off, lower helps rotation, too low makes entry and exit unstable ([NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf), [Street Stock manual](https://s100.iracing.com/wp-content/uploads/2024/05/StreetStocks_Manual_V2.pdf)); "more crossweight = tighter" is a guideline, not a law ([Commodore's Garage crossweight](https://www.iracing.com/commodores-garage-19-crossweight/)). SRX: 1 to 2% can change how the car drives completely ([SRX manual](https://s100.iracing.com/wp-content/uploads/2024/03/SRX_Manual_V3.pdf)).
- **Typical step:** the ARCA manual says "keep these adjustments to one or two clicks at a time" if you are new, and **Shift-click = 5 clicks** in the garage ([ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf)). **Careful:** keep ride heights constant and the ARB preload at zero while you do it ([ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf), [SRX manual](https://s100.iracing.com/wp-content/uploads/2024/03/SRX_Manual_V3.pdf)).
- **Where:** Chassis (front) cross weight readout; changed with the four spring perch offsets.

### 2. Symptom fixes by corner phase (road, formula, oval, dirt)

**How this was built and how to read it.** Every arrow below is a direction that an iRacing document states for that setting; I did not infer a direction. There is **no official ranking of which setting to try first**, so the order in each cell is a compiled order: cheapest and least side-effects first, because (a) iRacing says to establish a repeatable baseline lap and change one thing at a time ([iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf), [MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)), (b) the GT3 manual calls the ARBs and differential the way to adjust the balance "without impacting the aero platform significantly" ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)), (c) the Elantra TCR manual says to set the brake bias first and then the proportioning valve ([Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf)), and (d) the ARCA manual says to work progressively through the corner starting with entry, because chasing an exit problem with the wrong setting can hide a mid-corner understeer ([ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf)). Community sources (Learn Car Setup for iRacing, [Learn Car Setup for iRacing](https://learnsetup.gitbook.io/learn-car-setup-for-iracing/cheat-sheet-setup-changes-for-oversteer-and-understeer)) say the same split: entry problems first look at the front, exit problems at the rear; that is [COMMUNITY] and not an iRacing rule. Check the tyre pressures and temperatures (item 3) before touching the chassis ([Commodore's Garage tire data](https://www.iracing.com/commodores-garage-12-tire-data/), [Commodore's Garage tire pressures](https://www.iracing.com/commodores-garage-13-tire-pressures/), [support: setup beginner's guide](https://support.iracing.com/support/solutions/articles/31000168572-iracing-setup-a-beginner-s-guide-on-how-to-get-started)).

"US" = understeer (the front pushes wide), "OS" = oversteer (the rear steps out). "Entry" = braking and turn-in (off throttle), "Mid" = apex, "Exit" = on throttle.

#### 2.1 Road (GT3, touring, sports; most manuals use the same wording)
| Phase | Symptom | Try in this order (direction) | Sources |
|---|---|---|---|
| Entry | US | 1. brake bias rearward (lower front %); 2. less diff preload or fewer friction faces; 3. softer front ARB (fewer blades) or softer front spring; 4. a little more front toe-out; 5. more negative front camber (more front grip but less braking, so also move the bias rearward) | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf), [BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf), [MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf) |
| Entry | OS | 1. brake bias forward; 2. more diff preload (less lift-off oversteer, more entry stability); 3. softer rear ARB or stiffer front ARB; 4. more rear toe-in (stability under braking); 5. rear wing up on cars that have one | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf), [BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf), [Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf) |
| Mid | US | 1. stiffer rear ARB or softer front ARB; 2. raise the rear ride height (MX-5: lower rear height = understeer); 3. on aero cars lower the rear wing or add rake (rear higher): the balance moves forward = more rotation; 4. cross weight back to 50% if it is above 50% (above 50% = more understeer in left-hand corners); 5. softer front spring or stiffer rear spring | [MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf), [BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf) |
| Mid | OS | 1. stiffer front ARB or softer rear ARB; 2. lower the rear ride height; 3. rear wing up or less rake; 4. cross weight back to 50% (above 50% = more oversteer in right-hand corners); 5. stiffer front spring or softer rear spring | [MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf), [BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf) |
| Exit (on throttle) | US | 1. more diff preload or more friction faces (more on-throttle oversteer); 2. lower the rear LS compression damping (rear LS compression up = more on-throttle understeer); 3. lower the front LS rebound (front LS rebound up = more on-throttle understeer) | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf) |
| Exit (on throttle) | OS | 1. less diff preload or fewer friction faces; 2. more traction-control intervention (cars that have it; too much stunts the exit); 3. raise rear LS compression; 4. softer rear spring/ARB (very stiff rear springs "react poorly" exiting slow corners on aggressive throttle); 5. more rear toe-in | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf) |
| Braking | front locks | bias rearward; fewer pad friction or more ABS | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [GR86 manual](https://s100.iracing.com/wp-content/uploads/2024/09/Toyota_GR86_Manual_V2.pdf) |
| Braking | rear locks | bias forward; on the TCR car raise the bias adjuster first, then fine-tune the rear proportioning valve | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf) |

Notes. (1) Damper directions above come only from the GT3 manual's per-axle sentences; other manuals give less. (2) FWD TCR cars: rear toe-out and rake give rotation ([Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf)). (3) The Skip Barber F2000 (2011 guide, dated) only exposes the rear ARB, front perch offset (ride height, rake and camber at once), tyre pressures and brake bias: "a stiffer rear ARB will add oversteer tendency to the back end of the car or remove understeer tendency from the front end" ([Skip Barber tuning guide 2011](https://ir-core-sites.iracing.com/members/pdfs/Skippy_Tuning_Guide_2011_S3_080311.pdf)). (4) On the MX-5 only the items present in its list exist: pressures, toe, ARBs (front 3 positions, rear OEM/unhooked), cross weight/perches, dampers, camber ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)).

#### 2.2 Formula (FIA F4, Dallara iR-01, Dallara IR18 on road, Formula Vee)
| Phase | Symptom | Try in this order (direction) | Sources |
|---|---|---|---|
| Entry | US | 1. brake bias rearward (higher % = understeer under braking); 2. less coast locking (higher coast ramp angle, or fewer clutch plates) on iR-01/IR18; 3. softer front ARB; 4. more front wing (only matters at speed) | [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf), [Dallara iR-01 manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Dallara-iR01-Manual.pdf), [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf) |
| Entry | OS | 1. brake bias forward; 2. more coast locking (lower coast ramp angle) or more plates; 3. rear wing up; 4. less front wing | [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf), [Dallara iR-01 manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Dallara-iR01-Manual.pdf), [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf) |
| Mid | US | 1. more front mainplane or less rear wing (front wing up = a "significant shift forwards in handling balance (more oversteer)"); 2. more rake (balance forward); 3. softer front ARB | [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf), [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf) |
| Mid | OS | 1. less front mainplane or more rear wing (rear wing up = more understeer); 2. less rake; 3. stiffer front ARB or softer rear ARB | [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf), [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf) |
| Exit | US | 1. more clutch plates / more preload (more oversteer on throttle); 2. power ramp: IR18 says more locking adds on-throttle oversteer (the iR-01 text differs, warning 3) | [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf), [Dallara iR-01 manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Dallara-iR01-Manual.pdf) |
| Exit | OS | 1. fewer clutch plates / less preload; 2. power ramp: less locking (IR18 wording) | [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf) |

Notes. The IR18 differential works only on road and street courses (a spool at ovals); on ovals it has in-car F8 adjustments (ARB front/rear, "weight jacker") ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)). FIA F4 and Formula Vee have no adjustable differential ([FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf), [Formula Vee manual](https://s100.iracing.com/wp-content/uploads/2023/10/Formula-Vee-Manual.pdf)); Formula Vee symptoms are therefore ARB, pressure, spring perch and brake only (UNCONFIRMED beyond the manual's setting descriptions).

#### 2.3 Oval (stock cars; "tight" = US, "loose" = OS)
iRacing's own definitions: tight = the front pushes toward the outside wall, loose = the rear steps out; a neutral car is neither ([Got Setup? 2011](https://www.iracing.com/got-setup/), 2011). All rows are cars that expose that setting; the Late Model Stock (LMS) has a track bar, the NASCAR Next Gen does not, the Mini Stock/Street Stock have stagger.
| Phase | Symptom | Try (direction) | Sources |
|---|---|---|---|
| Entry | tight | lower front stagger (front stagger up = understeer on deceleration and turn-in); soften the front bump damper (front bump up "will tighten the car under braking and on corner entry"); bias rearward (more front bias = understeer while braking); lower cross weight (helps rotation, but too low = unstable entry) | [Mini Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Mini_Stock_Manual-V1.pdf), [Street Stock manual](https://s100.iracing.com/wp-content/uploads/2024/05/StreetStocks_Manual_V2.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf), [NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf) |
| Entry | loose | raise cross weight (stabilises entry); add right-front packers (weight reaches the RF sooner and "stabilize[s] the car"); bias forward; stiffer front bump | [NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf), [Open Garage Indianapolis 2014](https://www.iracing.com/nascar-iracing-series-open-garage-indianapolis-motor-speedway/) |
| Mid | tight | lower cross weight (ARCA: "if the car understeers through the center ... decrease the crossweight"); raise the left track-bar mount (helps the car rotate into the centre) or raise both mounts (frees all phases); soften the left-rear spring (rolls the chassis left and frees it); rear stagger up (oversteer through the centre and on throttle) | [ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf), [Mini Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Mini_Stock_Manual-V1.pdf), [Street Stock manual](https://s100.iracing.com/wp-content/uploads/2024/05/StreetStocks_Manual_V2.pdf) |
| Mid | loose | raise cross weight; lower the track bar at both ends (reduces rear roll stiffness, tightens); stiffer left-rear spring (tightens); rear stagger down | [ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf), [Mini Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Mini_Stock_Manual-V1.pdf) |
| Exit | tight | lower cross weight (too much rear traction on throttle shows up as understeer on exit); soften the rear bump damper (rear bump up tightens on acceleration and exit); raise the right front rebound or lower the left front rebound (LF rebound up = traction and understeer, RF rebound up frees the exit) | [ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf) |
| Exit | loose | raise cross weight (ARCA: "rear tires spin too easily on initial throttle ... increase the crossweight"); stiffer rear bump; lower the right track-bar mount (more RR grip); stiffer left front rebound | [ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf) |
| Weather | track hotter / cooler | hotter track = less grip and often oversteer on throttle, so increase cross weight; cooler = decrease ("the only adjustment needed is crossweight") | [ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf), [SRX manual](https://s100.iracing.com/wp-content/uploads/2024/03/SRX_Manual_V3.pdf) |

Notes. (1) **Push-loose trap:** a car that pushes in the centre and then snaps loose on exit is understeering first. Signs: hotter RF than RR after a steady run ([ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf)); tyres that are hot but not worn on the loaded side with cooler tyres worn more ([Commodore's Garage push-loose](https://www.iracing.com/commodores-garage-24-the-dreaded-push-loose/)); the fix usually starts mid-corner, not at the exit ([ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf)). (2) The Late Model Stock manual says raising the right track-bar mount "is a good adjustment for a 'tight-center, loose-off' condition" ([Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf)). (3) Older community wording of "wedge" means the same track-bar adjustment ("up on the right side trackbar ... loosen up in the rear", 2011 article, [Got Setup? 2011](https://www.iracing.com/got-setup/)); that article says up on the left side tightens, whereas the 2024 LMS manual says raising the left mount helps the car rotate in the centre: the left-side direction is therefore UNCONFIRMED and should follow the LMS manual. (4) Shock pairs matter: a stiffer RF or LR shock raises the dynamic wedge (more stable, less rotation); a stiffer RR or LF shock lowers it (more rotation) ([iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf), oval section, 2010). (5) The Shock Tuning guide's per-corner examples: more left-rear LS compression adds understeer on throttle in a right-hand corner; more right-rear LS rebound adds understeer at turn-in for the same corner ([Shock Tuning guide](https://s100.iracing.com/wp-content/uploads/2021/08/Shock-Tuning-User-Guide.pdf)).

#### 2.4 Dirt
Only three dirt car manuals are on iRacing's official manuals page: Dirt Micro Sprint, Big Block Modified (Northeast Dirt Modifieds) and Dirt Mini Stock ([iRacing user manuals page](https://www.iracing.com/resources/user-manuals/)). Sprint car, Late Model, Midget, UMP Modified, Silver Crown and Rallycross symptom tables are UNCONFIRMED: no official guide found.
| Symptom | Official direction | Sources |
|---|---|---|
| Tight (any phase) | raise cross weight ("generally tightens the car"); move the left-rear wheel more outboard (tightens; the right rear is the opposite); stiffer springs give "bite in loose dirt and moisture"; more RF bump damping (understeer); more front rebound (on-throttle understeer) | [Dirt Micro Sprint manual](https://s100.iracing.com/wp-content/uploads/2024/03/Dirt_Micro-Sprint_Manual.pdf), [Big Block Modified manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Big-Block-Modified-V2.pdf) |
| Loose (any phase) | lower cross weight; left-rear wheel more inboard (frees the car); softer springs (more roll, slower load transfer, better on rougher or slicker tracks) | [Dirt Micro Sprint manual](https://s100.iracing.com/wp-content/uploads/2024/03/Dirt_Micro-Sprint_Manual.pdf), [Big Block Modified manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Big-Block-Modified-V2.pdf) |
| Stagger (Dirt Mini Stock) | front stagger up = understeer on deceleration and turn-in; rear stagger up = oversteer through the centre and on throttle | [Dirt Mini Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Dirt_Mini_Stock_Manual.pdf) |
| "Bite" | dirt cars often express cross weight as bite = how much more weight is on the left-rear than the right-rear; more load on the left-rear gives more traction on throttle | [Commodore's Garage crossweight](https://www.iracing.com/commodores-garage-19-crossweight/) |

### 3. Tyre-temperature reading: where the bands come from

| Source | What it says | Covers |
|---|---|---|
| [iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf) (10 Sep 2010, pre-2011 tyre model) | "the temperature differential should be about 10 degrees (+/- 5) from the outer to inner edge of the tire, with the inner edge being the hottest"; readings are taken when you exit the car or pull into the stall; written identically in the road and oval sections; units not stated | road and oval, no separate bands |
| [Commodore's Garage tire data](https://www.iracing.com/commodores-garage-12-tire-data/) (4 Nov 2016, Matt Holden) | "A good starting point for camber values is around 10-15° difference between the inside and outside edge temperatures with the wear numbers showing close to the same for all three zones (a few percent is okay)"; bigger split at big tracks with long straights (Michigan, Indianapolis, Pocono), smaller at short tracks (Bristol, South Boston) because the outer edges do not cool between turns; ovals want the left side hotter and slightly more worn (negative camber on the right, positive on the left); road courses want negative camber at all four; place the centre temperature near the inside-edge temperature, then reduce pressure if the centre wears too much and raise it if the centre does not wear | oval (road in one sentence), units not stated, example temperatures suggest °F |
| Car manuals 2023 to 2026 ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf), [SRX manual](https://s100.iracing.com/wp-content/uploads/2024/03/SRX_Manual_V3.pdf), [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf), [BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)) | **no number.** Centre temperatures compare the work of each tyre; inner and outer temperatures "are useful for analyzing the wheel alignment (predominantly camber)"; IR18 adds "and tire air pressure"; M2 CSR: compare centre with outer to tune pressure. Ovals (LMS, SRX): the spread "should never read even across the tire tread", the left side reads hotter, tracks with longer straights read hotter on the left edges and tracks with shorter straights more even | all disciplines, qualitative |
| [support: black box](https://support.iracing.com/support/solutions/articles/31000167257-black-box-screen-information-and-controls) | the tyre temperatures in the garage and black box F6 are those of the last set taken off, updated at pit stops only | all |

**Answers to the three questions.** (a) *Source for the site's 3 to 10 °C:* none found; the nearest official numbers are 10 ± 5 (road and oval, 2010) and 10 to 15 (oval, 2016). (b) *Do the bands differ for slicks, formula cars and ovals?* No separate band is published for slicks vs wets, formula cars or any car. The only discipline difference in iRacing text is qualitative: ovals want the left side hotter and the spread depends on track length ([Commodore's Garage tire data](https://www.iracing.com/commodores-garage-12-tire-data/), [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf)). Whether a different band is right for slicks or formula cars is UNCONFIRMED. (c) *Units:* the garage shows °F or °C depending on the user's unit setting (the Next Gen manual says dash units follow the garage's imperial/metric setting, [NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf)); the 2010 and 2016 numbers are written as "degrees" with no unit, so converting "10 ± 5" to a Celsius range is UNCONFIRMED (10 °F is about 5.6 °C).
**Reading rule the manuals support:** inner/outer difference = alignment (camber), centre vs the edges = pressure (centre hotter/more worn = too much pressure, cooler/less worn centre = too little), tyre to tyre = the work each corner is doing ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [Commodore's Garage tire pressures](https://www.iracing.com/commodores-garage-13-tire-pressures/), [Commodore's Garage tire data](https://www.iracing.com/commodores-garage-12-tire-data/)). The direction "spread too big = too much negative camber" is the standard inference but is not written in those words in the iRacing text I read: UNCONFIRMED as a quote.
A community article (Sim Racing Cockpit, "improving your car setup in iRacing", [Sim Racing Cockpit: improving your setup](https://simracingcockpit.gg/improving-your-car-setup-in-iracing/); not the article iRacing reposted) says to aim for nearly equal inside, middle and outside temperatures after 5 to 10 laps. That contradicts the iRacing guide (inner hottest, about 10 ± 5) and the Late Model Stock/SRX manuals (never even). Do not use it.

### 4. Oval and dirt specifics: what iRacing's own material says

**Official oval and dirt material that exists:** the car manuals (per car, current), the Commodore's Garage series on iracing.com (about 37 articles listed on the tag pages, 2016 to 2017, mostly NASCAR-class cars; the index is [Commodore's Garage index](https://www.iracing.com/tag/commodores-garage/)), "Got Setup?" (2011, [Got Setup? 2011](https://www.iracing.com/got-setup/)), "NASCAR iRacing Series Open Garage: Indianapolis" (2014, [Open Garage Indianapolis 2014](https://www.iracing.com/nascar-iracing-series-open-garage-indianapolis-motor-speedway/)), "The Kitchen Sink: IndyCar Setup Introduction" (2014, [Kitchen Sink IndyCar 2014](https://www.iracing.com/the-kitchen-sink-indycar-setup-introduction/)), and the Shock Tuning guide (2021, [Shock Tuning guide](https://s100.iracing.com/wp-content/uploads/2021/08/Shock-Tuning-User-Guide.pdf)). **There is no single official oval or dirt setup guide;** the manuals are per car. Commodore's Garage articles I read in full: #12 Tire Data ([Commodore's Garage tire data](https://www.iracing.com/commodores-garage-12-tire-data/)), #13 Tire Pressures ([Commodore's Garage tire pressures](https://www.iracing.com/commodores-garage-13-tire-pressures/)), #19 Crossweight ([Commodore's Garage crossweight](https://www.iracing.com/commodores-garage-19-crossweight/)), the article headed "Commodore's Garage #24 - Camber" (URL slug ...-23-camber, [Commodore's Garage camber](https://www.iracing.com/commodores-garage-23-camber/)) and "The Dreaded Push-Loose" ([Commodore's Garage push-loose](https://www.iracing.com/commodores-garage-24-the-dreaded-push-loose/); the series' numbering repeats #24). Others (#10 Track Bar [Commodore's Garage track bar](https://www.iracing.com/commodores-garage-10-track-bar/), #11 Sway/Anti-Roll Bars [Commodore's Garage sway bars](https://www.iracing.com/commodores-garage-11-swayanti-roll-bars/), #22 Shocks [Commodore's Garage shocks](https://www.iracing.com/commodores-garage-22-shocks/), #14 Ride Heights, Perches and Deflections [Commodore's Garage ride heights](https://www.iracing.com/commodores-garage-14-ride-heights-perches-and-deflections/)) exist (HTTP 200) but I did not read them: contents UNCONFIRMED.

- **Stagger** (difference in tyre circumference left to right; Mini Stock, Street Stock, Dirt Mini Stock): front stagger up = the right-front is bigger = "understeer on deceleration and turn-in"; rear stagger up = the right-rear is bigger = "oversteer through the center and on throttle out of the corner"; front and rear are set independently; locked to zero on road courses ([Mini Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Mini_Stock_Manual-V1.pdf), [Street Stock manual](https://s100.iracing.com/wp-content/uploads/2024/05/StreetStocks_Manual_V2.pdf), [Dirt Mini Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Dirt_Mini_Stock_Manual.pdf)). Legends Ford Coupe: "For oval tracks, Stagger is necessary due to the differences in turning radii ... and should always be greater than zero. Tracks with flatter turns or a tighter turn radius will need more stagger, while tracks with more banking and/or longer, wider turns will need less stagger" ([Legends Ford Coupe manual](https://s100.iracing.com/wp-content/uploads/2025/03/Legends-Ford-Coupe_Manual_V1.pdf)). The Late Model Stock, ARCA, SRX and Next Gen manuals show no stagger setting. Typical stagger value: UNCONFIRMED.
- **Cross weight** (percentage on the right-front and left-rear): the manuals' wording is in 1.15 and 2.3. On the Mini Stock/Next Gen "excessively high crossweight can also lead to left-front tire lockups under braking" ([NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf), [Mini Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Mini_Stock_Manual-V1.pdf)). Commodore #19: it is "commonly kept at or around 50% for road racing cars, oval racing cars can vary wildly"; "more crossweight = tighter" is a guideline; higher at bumpy, low-grip or flat tracks (Five Flags, Atlanta, Langley), lower at smooth, grippy or high-banked tracks (Kansas, Southern National); higher nose weight needs lower cross weight; with sway bars there are two readings, bar attached and detached ([Commodore's Garage crossweight](https://www.iracing.com/commodores-garage-19-crossweight/)). The IR18 shows it as "xx lbs to the left front" and dirt cars often as "bite" ([Commodore's Garage crossweight](https://www.iracing.com/commodores-garage-19-crossweight/), [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)). Changed with the four spring perches in pairs; the SRX/ARCA manuals have a step-by-step with the ARB disconnected and preload kept at zero ([ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf), [SRX manual](https://s100.iracing.com/wp-content/uploads/2024/03/SRX_Manual_V3.pdf)). Typical value: UNCONFIRMED (varies per car; 50% is only the road reference).
- **Track bar / wedge:** the Late Model Stock is "the first oval car to feature a 'live' track bar mount in the garage"; raise both ends = rear roll stiffness up, frees the car; lower both = tightens; raise the right mount = less RR grip; raise the left mount = rotates into the centre ([Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf)). The Next Gen has no track bar in its manual ([NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf)). "Wedge" in 2011 and community wording is this track-bar adjustment ([Got Setup? 2011](https://www.iracing.com/got-setup/)). UNCONFIRMED whether any other current oval or dirt car has a J-bar, wedge bolt or panhard control: Commodore #35 mentions "wedge bolt" adjustments on the truck (search listing only, not read).
- **Left/right tyre pressure:** on left-turn ovals the right-front builds the most pressure and the left sides about the same; the hot difference on one side should roughly equal the cold difference after a longer run ([NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf), [ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf)); ovals have a higher right-side minimum pressure ([Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf)). Commodore #13: for a left-turn oval the left-side tyres typically have the lower tyre spring rate; short tracks with little vertical load allow "extremely low" pressures (left-side below 10 psi at Martinsville in Cup), big tracks need more; examples of left-to-right splits of 7 to 25 psi in a NASCAR Class B series; a narrow split suits short, speed-critical races, a wider split longer runs; an RF that builds 5 psi more than the others forces understeer that the chassis cannot fix ([Commodore's Garage tire pressures](https://www.iracing.com/commodores-garage-13-tire-pressures/)). Do not print those psi values as rules: they are one author's examples.
- **Springs by corner (oval):** Late Model Stock: front springs fairly soft, tracks with high vertical loads can use stiffer fronts, especially on the right front; the right-rear spring is generally stiffer than the left-rear because there is no rear ARB ([Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf)). ARCA: the right-rear spring "generally ... a few times stiffer" than the left-rear; softening the left-rear frees the car, stiffening it tightens ([ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf)). SRX: set the springs for ride height, then "as soft as possible" and tune with corner weight ([SRX manual](https://s100.iracing.com/wp-content/uploads/2024/03/SRX_Manual_V3.pdf)). Numeric spring rates: UNCONFIRMED.
- **Dirt:** official dirt text is limited to the three manuals (item 2.4). Dirt Micro Sprint: cross weight is changed with the front coil-spring or rear torsion-bar preload, adjusting opposite corners together; wheel spacing and rear-end ratio as above ([Dirt Micro Sprint manual](https://s100.iracing.com/wp-content/uploads/2024/03/Dirt_Micro-Sprint_Manual.pdf)). Big Block Modified: see 2.4 ([Big Block Modified manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Big-Block-Modified-V2.pdf)).
- **Toe on ovals:** the 2010 guide's oval section says "Toe-in will help your car turn, particularly at exit of the corner. Reducing toe-in (or going to toe-out) will make the car tighter and noticeably more stable on exit" ([iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf)); the 2024 Late Model Stock manual says toe-out gives more aggressive turn-in and more front heat ([Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf)). Both are printed; the oval toe direction at exit is UNCONFIRMED for current cars.

### 5. Garage basics: save, load, import, export, baseline, black box, telemetry

- **Load a setup:** leave the car, open the Garage, click **My Setups** under File Actions on the right, pick the setup, click **Open** ([support: load custom setups](https://support.iracing.com/support/solutions/articles/31000133513-load-custom-setups-onto-your-racecar-), [2009 Beginner's Guide](https://ir-core-sites.iracing.com/members/pdfs/Beginners_Guide_100909.pdf)). iRacing's own setups: Garage > **iRacing Setups** ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf)). Setups other drivers share with you: **Shared Setups** ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [2009 Beginner's Guide](https://ir-core-sites.iracing.com/members/pdfs/Beginners_Guide_100909.pdf)).
- **Save:** change the values, press **Apply**, then **Save As** in the garage to name it ([support: load custom setups](https://support.iracing.com/support/solutions/articles/31000133513-load-custom-setups-onto-your-racecar-), [MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)).
- **Share:** the **Share** button sends it to everyone connected to the session by default, or you can choose your Team or Club; only drivers currently connected receive it ([support: load custom setups](https://support.iracing.com/support/solutions/articles/31000133513-load-custom-setups-onto-your-racecar-); the 2009 guide also says "a specific member").
- **Import (`.sto`):** a setup is a file called `<name>.sto` ([2009 Beginner's Guide](https://ir-core-sites.iracing.com/members/pdfs/Beginners_Guide_100909.pdf)). Put a downloaded file in `Documents\iRacing\setups\<car folder>` (the folder is created at install, one sub-folder per car; the folder name is not identical to the display name and is shown at the top of the load box); no restart needed; if it does not show, close and reopen the Garage screen ([support: load custom setups](https://support.iracing.com/support/solutions/articles/31000133513-load-custom-setups-onto-your-racecar-), [2009 Beginner's Guide](https://ir-core-sites.iracing.com/members/pdfs/Beginners_Guide_100909.pdf)).
- **Export:** the sources document no export button; to export, copy the `.sto` file from the car's folder (the same folder). UNCONFIRMED whether a button exists in the current garage.
- **iRacing Baseline:** on entering a session the car "will automatically load the iRacing Baseline setup 'baseline.sto'" ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf)); "Baseline setup will be automatically loaded" ([NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf)). GT3 manuals: Baseline is a 100% fuel-load setup "intended solely for loading the car", should pass tech at every fuel load and track, "will not provide ultimate performance" ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf)); BMW M2 CSR baseline is 50% fuel ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)). The 2010 guide says "The baseline setups supplied with each car are pretty good" ([iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf)).
- **Other provided setups (GT3 manuals):** `_sprint` (50% fuel, more aggressive, for roughly 25 to 30 minute races), `_endurance` (100% fuel, 1 hour or more), `_wet` (wet tyres), `fixed` (the setup of the fixed series; BMW M4 GT3 says it is similar to high_downforce_sprint), `nurburgring_` (70 mm minimum ride heights, only for the Nordschleife); the Ferrari 296 GT3 has `challenge` for the Ferrari Challenge fixed series ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf), [BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)).
- **"Default" setup:** only the 2011 Skippy guide uses "default iRacing setup (may be found in 'iRacing Setups')" ([Skip Barber tuning guide 2011](https://ir-core-sites.iracing.com/members/pdfs/Skippy_Tuning_Guide_2011_S3_080311.pdf)); current manuals say Baseline. UNCONFIRMED that a separate "Default" setup exists today: use "iRacing Baseline".
- **Track coverage:** most Oval, Dirt Oval, Prototype and Open Wheel cars have track-specific setups; most Sports Cars have fewer, not track-specific ones; the garage **Notes** tab often has helpful information ([support: load custom setups](https://support.iracing.com/support/solutions/articles/31000133513-load-custom-setups-onto-your-racecar-)). If a track has no dedicated baseline, "select a setup for a similar track" ([MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf), [NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf)). **Tech inspection:** the Next Gen needs a setup from the same track type to pass (a Talladega setup passes at Daytona, probably not at Bristol) ([NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf)); a setup that fails tech usually needs ride heights set with the perches ([BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)).
- **Black box (F-keys while driving):** F5 Tires (which tyres to change and the cold pressures for the next stop), F6 Tire Info (inside, middle, outside temperatures and wear % of the last set taken off, updated each pit stop), F7 Pit Stop Adjustments (chassis changes made at the next stop), F8 In-car Adjustments (chassis changes that take effect immediately; which ones depends on the car; many have hot-key combinations) ([support: black box](https://support.iracing.com/support/solutions/articles/31000167257-black-box-screen-information-and-controls)). Cars with a digital dash show live tyre pressures; the Ferrari 296 GT3 dash boxes are blue (too low), black (optimum), red (too high) ([Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf)).
- **Telemetry:** **Alt+L** toggles telemetry logging and **M** marks an event ([support: hot-keys](https://support.iracing.com/support/solutions/articles/31000133517)); a new `.ibt` file is saved in `Documents\iRacing\telemetry` each time you enter the car, and the folder may not exist until the first file ([ATLAS quick-start](https://ir-core-sites.iracing.com/members/atlas/atlas_quickstart.pdf), 2011 quick-start, so the exact path today is UNCONFIRMED). The aero calculator needs the ride heights measured in telemetry ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)).

### 6. Which cars the rookie and D-class open series use, and what start-here material exists
Open-setup (O or OF) series at the site's R and D licence letters in the current `assets/data.js`: BMW M Power Challenge (BMW M2 Racing G87); Production Car Challenge by Sim-Lab and Production Endurance Challenge (Toyota GR86, Global Mazda MX-5 Cup, BMW M2 Racing G87, Renault Clio R.S. V); Spec Racer Ford Challenge (SCCA Spec Racer Ford); TCR Virtual Challenge, OF (Hyundai Elantra N TCR, Honda Civic Type R TCR, Hyundai Veloster N TCR, Audi RS 3 LMS TCR Gen2); Track Day (13 cars: GR86, Caterham 420R, Clio, the four TCR cars, Formula Vee Classic and Sabre + Conqueror, Skip Barber F2000, MX-5, M2, Ford Mustang FR500S); Motorsport UK FF 1600 Trophy (Ray FF1600); Skip Barber Race Series (Skip Barber F2000); SK Modified Weekly Series (SK Modified, the only open oval at D); Dirt Legends Cup (Dirt Legends '34 Coupe); iRX Volkswagen Beetle Lite Series (VW Beetle Lite). Popular open series just above (class C) use the GT3 and GT4 cars, Advanced Mazda MX-5 Cup, Formula C Dallara F3 (OF), CARS Tour Late Model Stocks, Legends Cup, dirt Big Block Modifieds and Micro Sprints.

| Car | Start-here material | Type | Link |
|---|---|---|---|
| BMW M2 Racing (G87), the manual calls it "BMW M2 CSR" (same car by name; UNCONFIRMED against iRacing's car page) | **Best rookie-open guide:** manual with *Setup tips* and *Setup notes*: provided setups, tyre pressures (use the minimums), wing positions (-4 / -1.5), springs, camber (front as much as possible; rear about -2.0°), ARBs, ride height (lowest that passes tech, 125 mm), toe | OFFICIAL | [BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf) |
| Global Mazda MX-5 Cup | Manual with *Advanced setup options* (no tips section): tyre, toe, ARBs, cross weight, dampers 0 to 11, camber. Coach Dave Academy has an MX-5 career guide and an Advanced Mazda Series guide (pages exist per search; not opened) | OFFICIAL; COMMUNITY (commercial) | [MX-5 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf); [Coach Dave: MX-5 career guide](https://coachdaveacademy.com/tutorials/iracing-career-guides-global-mazda-mx-5-cup-car/), [Coach Dave: Advanced Mazda series](https://coachdaveacademy.com/tutorials/iracing-guide-the-advanced-mazda-series/) |
| Toyota GR86 | Manual with setup options (brake bias locked at 50%, bump rubber length, nose weight, ARB size/setting, ABS, TC) | OFFICIAL | [GR86 manual](https://s100.iracing.com/wp-content/uploads/2024/09/Toyota_GR86_Manual_V2.pdf) |
| TCR cars | Elantra N TCR manual has *Setup tips* (brake system, aero, chassis, rear alignment); Civic Type R TCR, Veloster N TC and Audi RS 3 LMS TCR manuals exist (not read) | OFFICIAL | [Elantra N TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf); [Civic Type R TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Honda-Civic-Type-R_TCR.pdf); [Veloster N TC manual](https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Veloster-N-TC-Manual-V4.pdf); [Audi RS 3 LMS TCR manual](https://s100.iracing.com/wp-content/uploads/2025/03/Audi_RS3_LMS_TCR_V2.pdf) |
| GT3 (BMW M4 GT3 EVO, Ferrari 296 GT3, others) | Manuals with *Setup tips*: provided setup names, aero targets, ARB and differential tables; (class C GT Endurance Series is open, the Ferrari Challenge is fixed) | OFFICIAL | [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf); [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf). Coach Dave: Ferrari GT3 Challenge guide ([Coach Dave: Ferrari GT3 Challenge](https://coachdaveacademy.com/tutorials/iracing-guide-the-ferrari-gt3-challenge-series-car/)) and Corvette Z06 GT3.R guide ([Coach Dave: Corvette Z06 GT3.R](https://coachdaveacademy.com/tutorials/iracing-guide-chevrolet-corvette-z06-gt3-r/)) pages exist (not opened; setups are sold) |
| Dallara F3 (Formula C) | No iRacing manual on the official page. Coach Dave Academy "iRacing Dallara F3 guide" (page exists per search, not opened) | COMMUNITY (commercial) | [Coach Dave: Dallara F3](https://coachdaveacademy.com/tutorials/iracing-dallara-f3-guide/) |
| Dallara iR-01, IR18, FIA F4, Formula Vee | Manuals (read: F4, iR-01 and IR18 sections used above) | OFFICIAL | [Dallara iR-01 manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Dallara-iR01-Manual.pdf); [Dallara IR18 manual](https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf); [FIA F4 manual](https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf); [Formula Vee manual](https://s100.iracing.com/wp-content/uploads/2023/10/Formula-Vee-Manual.pdf) |
| Skip Barber F2000 | The official 2011 Season 3 tuning guide (dated, old tyre model): 6 garage items, 11-step process, ARB and perch explanations | OFFICIAL-DATED | [Skip Barber tuning guide 2011](https://ir-core-sites.iracing.com/members/pdfs/Skippy_Tuning_Guide_2011_S3_080311.pdf) |
| Late Model Stock (class C open) | Full manual with track bar, packers, ARB arm end, dampers, camber/caster text | OFFICIAL | [Late Model Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf) |
| NASCAR Next Gen (class A open), Gen 4 Cup, ARCA, SRX | Manuals; ARCA has an "open-setup race" tips section (springs, crossweight steps, weather) | OFFICIAL | [NASCAR Next Gen manual](https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf); [NASCAR Gen 4 Cup manual](https://s100.iracing.com/wp-content/uploads/2025/06/NASCAR-Gen4-Cup-Cars.pdf); [ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf); [SRX manual](https://s100.iracing.com/wp-content/uploads/2024/03/SRX_Manual_V3.pdf) |
| Legends Ford Coupe, Street Stock, Mini Stock | Manuals (stagger, cross weight) | OFFICIAL | [Legends Ford Coupe manual](https://s100.iracing.com/wp-content/uploads/2025/03/Legends-Ford-Coupe_Manual_V1.pdf); [Street Stock manual](https://s100.iracing.com/wp-content/uploads/2024/05/StreetStocks_Manual_V2.pdf); [Mini Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Mini_Stock_Manual-V1.pdf) |
| Dirt Micro Sprint, Big Block Modified, Dirt Mini Stock | Manuals | OFFICIAL | [Dirt Micro Sprint manual](https://s100.iracing.com/wp-content/uploads/2024/03/Dirt_Micro-Sprint_Manual.pdf); [Big Block Modified manual](https://s100.iracing.com/wp-content/uploads/2023/10/UM-Big-Block-Modified-V2.pdf); [Dirt Mini Stock manual](https://s100.iracing.com/wp-content/uploads/2024/09/Dirt_Mini_Stock_Manual.pdf) |
| Spec Racer Ford, Ray FF1600, Caterham 420R, Renault Clio, Ford Mustang FR500S, VW Beetle Lite, SK Modified, Dirt Legends '34 Coupe | No manual on iRacing's official manuals page ([iRacing user manuals page](https://www.iracing.com/resources/user-manuals/)); no start-here guide found: UNCONFIRMED. (The Legends Ford Coupe manual may or may not cover the dirt Legends car: UNCONFIRMED) | none | n/a |

**Rule for the builder:** add a "start here" note only for the rows with an OFFICIAL link; community rows are optional "also see" links. Do not copy setups. The Sim Racing Setup, Coach Dave Academy and similar sites sell setup packs: links to guides only.

### 7. Setup-learning articles and videos worth linking (links only)
**Articles and sites (marked by type):**
- [OFFICIAL] iRacing support, "iRacing Setup: A Beginner's Guide on How to Get Started" (reposted with consent from Sim Racing Cockpit; it links to the setup guides listed below): [support: setup beginner's guide](https://support.iracing.com/support/solutions/articles/31000168572-iracing-setup-a-beginner-s-guide-on-how-to-get-started)
- [OFFICIAL] iRacing user manuals page (66 PDFs): [iRacing user manuals page](https://www.iracing.com/resources/user-manuals/); Shock Tuning User Guide: [Shock Tuning guide](https://s100.iracing.com/wp-content/uploads/2021/08/Shock-Tuning-User-Guide.pdf)
- [OFFICIAL-DATED] iRacing Car Setup Guide (2010, with Dale Earnhardt Jr. and Barry Waddell): [iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf); Skip Barber F2000 tuning guide (2011): [Skip Barber tuning guide 2011](https://ir-core-sites.iracing.com/members/pdfs/Skippy_Tuning_Guide_2011_S3_080311.pdf)
- [OFFICIAL] Commodore's Garage series on iracing.com (about 37 articles): [Commodore's Garage index](https://www.iracing.com/tag/commodores-garage/); articles read: [Commodore's Garage tire data](https://www.iracing.com/commodores-garage-12-tire-data/), [Commodore's Garage tire pressures](https://www.iracing.com/commodores-garage-13-tire-pressures/), [Commodore's Garage crossweight](https://www.iracing.com/commodores-garage-19-crossweight/), [Commodore's Garage camber](https://www.iracing.com/commodores-garage-23-camber/), [Commodore's Garage push-loose](https://www.iracing.com/commodores-garage-24-the-dreaded-push-loose/)
- [COMMUNITY] Driver61, "iRacing Setup: Find Seconds with this Sim Setup Guide" (Scott Mansell's coaching site; the page returned HTTP 403 to me, contents UNCONFIRMED beyond the search listing): [Driver61 iRacing setup guide](https://driver61.com/sim-racing/iracing-setup-guide/)
- [COMMUNITY] Learn Car Setup for iRacing (GitBook; author not named on the page; includes a cheat sheet of setup changes for oversteer and understeer; HTTP 200): [Learn Car Setup for iRacing](https://learnsetup.gitbook.io/learn-car-setup-for-iracing/cheat-sheet-setup-changes-for-oversteer-and-understeer)
- [COMMUNITY] Sim Racing Cockpit: [Sim Racing Cockpit: improving your setup](https://simracingcockpit.gg/improving-your-car-setup-in-iracing/) (contains the perch-offset error, warning 5), [Sim Racing Cockpit: iRacing setup](https://simracingcockpit.gg/iracing-setup/) (iRacing setup basics), [Sim Racing Cockpit: understeer vs oversteer](https://simracingcockpit.gg/understeer-vs-oversteer/) (understeer vs oversteer)
- [COMMUNITY, commercial] Coach Dave Academy tutorials hub for iRacing setups (setup subscription; HTTP 403 to scripts, contents UNCONFIRMED): [Coach Dave Academy: iRacing setups](https://coachdaveacademy.com/tutorials/iracing-setups/)
- [ENGINEERING REFERENCE, books, not fetched this session, from general knowledge] Carroll Smith, "Tune to Win"; Milliken & Milliken, "Race Car Vehicle Dynamics". Chris Haye's setup material is named by the Driver61 and Sim Racing Cockpit pages; no link verified.

**Videos (title and channel confirmed with YouTube's oEmbed service; I did not watch them and I do not know upload dates; several are years old, so check that the garage shown still matches):**
| Topic | Channel | Title | Link |
|---|---|---|---|
| Garage basics, beginner | Anthony Alfredo | iRacing for Beginners 5 \| Navigating iRacing Garage Box Options and Race Car Setup Adjustments | [YouTube](https://www.youtube.com/watch?v=XmvWA9FrE6w) |
| Garage basics, beginner | Fahad Sayyed | How to set up a car in iRacing (beginner's guide) | [YouTube](https://www.youtube.com/watch?v=bAy9H8xOuIQ) |
| Setup theory | @Crispy.iRacing | iRacing - Learn about Car setup Theory | [YouTube](https://www.youtube.com/watch?v=iiYTzCxneew) |
| All-round | Yuri Kasdorp | The only iRacing setup guide you will need [beginner to advanced] | [YouTube](https://www.youtube.com/watch?v=z7vWsRou5cU) |
| Using/installing setups | Sampsoid | How to use iRacing Car Setups | [YouTube](https://www.youtube.com/watch?v=CWRK90sOeHY) |
| Stock car (Next Gen) garage | Chad Robert | iRacing NextGen Garage Tutorial - Intro | [YouTube](https://www.youtube.com/watch?v=-TivCb6rors) |
| Oval basics | Justin Krizenesky | iRacing Oval Setup Basic Guide | [YouTube](https://www.youtube.com/watch?v=Jqk9MkeqlmA) |
| Oval, balance | Inside Sim Racing | iRacing - Building A Balanced Oval Setup Part 1 | [YouTube](https://www.youtube.com/watch?v=7hWZeANRyKA) |
| Oval, cross weight | VRS Sim Racing | Garage Talk - Adjusting cross weight in-pits (iRacing) | [YouTube](https://www.youtube.com/watch?v=sn978Yllr2A) |
| Oval, wedge/track bar | Latkaracing | iRacing Setup guide, how to adjust your wedge | [YouTube](https://www.youtube.com/watch?v=H6vQjzaSES0) |
| IndyCar oval | Adam Blocker | iRacing Dallara IR18 Oval Setup Basics | [YouTube](https://www.youtube.com/watch?v=w1W4HJWeCls) |
| Late Model (pavement) | Joe Lusk Racing | Late Model Setup Basics \| IRACING TIPS AND TRICKS | [YouTube](https://www.youtube.com/watch?v=FtAubAB5hHw) |
| Legends | Johnson iRacing Team | iRacing Garage: How to Build a Legends Car Setup (at Thompson Motorsports Park) | [YouTube](https://www.youtube.com/watch?v=x3FeRrOjsZM) |
| Dirt Late Model | The Brandons Gaming | Dirt Late Model Setup Masterclass! | [YouTube](https://www.youtube.com/watch?v=QRFMwF3Er3g) |
| Dirt, general | The Brandons Gaming | School of Sim Racing Dirt Track Setup Workshop | [YouTube](https://www.youtube.com/watch?v=64N0az2vLvc) |
| Dirt sprint car | BJ Antonio #46 | How to set up a 410 & 360 Sprint Car on iRacing Dirt at Volusia Speedway - By BJ Antonio | [YouTube](https://www.youtube.com/watch?v=wDGyVITNMKM) |

### 8. Fixed or open: what iRacing says
- **Definitions (Sporting Code V.2026.12.08, Glossary):** "Fixed Setup - An event classification where participants are required to utilize an identical pre-built package of the customizable settings for a vehicle. Some events require Fixed Setups, meaning all vehicles are using identical setups and vehicle parameters." "Open Setup - An event classification where participants are allowed to freely adjust any of the customizable settings for a vehicle. Some events allow Open Setups, meaning all vehicles may use whatever setups and vehicle parameters they wish." ([Sporting Code](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Sporting_Code.pdf))
- **What a fixed race allows (official statements found):** iRacing's beginner article: "Fixed setup races ... No changes are possible, save for a few driver preference adjustments" ([support: setup beginner's guide](https://support.iracing.com/support/solutions/articles/31000168572-iracing-setup-a-beginner-s-guide-on-how-to-get-started)). ARCA manual: "The ARCA Series official races will be a fixed-setup affair, so very little is available to tune the car to individual preferences. Steering Ratio can be altered"; it does not change handling ([ARCA manual](https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf)). iracing.com on fixed eNASCAR races: "All 40 drivers are on the same base setup, with only minor changes available, such as wheel pinion or brake cylinders. These adjustments are mostly options meant for setup comfort" ([iracing.com fixed eNASCAR 2024](https://www.iracing.com/the-fixed-setup-is-in-enascar-goes-fixed-setup-racing-again-at-talladega/), 2024). SRX: "meant to be run as a fixed-setup car" ([SRX manual](https://s100.iracing.com/wp-content/uploads/2024/03/SRX_Manual_V3.pdf)). GT3 and M2 manuals each ship a setup named `fixed` that the fixed series use ([BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf), [BMW M2 CSR manual](https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf)). The black box says which in-car adjustments exist varies by car ([support: black box](https://support.iracing.com/support/solutions/articles/31000167257-black-box-screen-information-and-controls)).
- **Tyre pressure, brake bias, wing in fixed series:** UNCONFIRMED. No iRacing document I found lists them as allowed or locked. A coach's page says compound and pressure are "typically" the two adjustments depending on the series rules (search listing of coachdaveacademy.com, not opened): UNCONFIRMED. Safe page wording: "Fixed-setup series use one identical setup for everyone; apart from a few driver-preference items (for example steering ratio) nothing is changed. Which items are free depends on the car and series, so check the car's garage." Verifying in the sim (a fixed-series car's garage shows what is locked) needs a person with the content.
- **How the site's series data lines up:** the official 2027 S1 PDF titles say "Fixed" only for series that also have an open version (42 titles); the site flags F, O, or OF accordingly. Of the single-version series the PDF is silent, so 43 flags stay UNCONFIRMED (round 3, PDF check above).

### 9. Where to start a setup, and in what order (13 Dec 2026)

Asked by the user: "where do you start a setup, and in what order". PDFs read as text with PyMuPDF (page numbers are the PDF's). **Result:** iRacing publishes a step order in one document only, the 2011 Skip Barber guide (tyres, then front ride height and camber, then rear ARB, then fine-tuning, with brake bias at the end). The current manuals give the "before you tune" steps and, for GT3, how to pick the starting setup and keep the aero balance; they give no order for the chassis settings. So the page's order is: the official "before" steps, then the Skippy order, and for springs, dampers, differential and gearing it says no iRacing document places them.

- **Before the garage** [OFFICIAL]: map controls for brake bias, traction control and ABS before starting the car (BMW M4 GT3 manual p5, Ferrari 296 GT3 manual p5). [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf), [Ferrari 296 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf)
- **Pick the starting setup** [OFFICIAL]: the iRacing Baseline loads on its own; pick the track's setup in Garage, iRacing Setups, or one for a similar track (GT3, Ferrari GT3, MX-5 manuals p5). GT3: Baseline is a 100% fuel setup "intended solely for loading the car"; `_sprint` (50% fuel, about 25 to 30 min races) and `_endurance` (100% fuel, about 1 h or more) are the race setups; at an unlisted track start with the High Downforce setup; downforce by top speed: under 250 km/h high, 250 to 270 medium, over 270 low to minimum (BMW M4 GT3 manual p20). [BMW M4 GT3 manual](https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf)
- **Drive it before you change it** [OFFICIAL]: "focus on making smooth and consistent laps", find the line, watch tyre wear and handling trends; tune once you are near your driving potential (GT3 manual p5; same text in the Ferrari and MX-5 manuals). Establish a repeatable lap time first; Time Trial sessions help; begin to adjust when you "clearly can't decrease your lap time" ([iRacing Car Setup Guide 2010](https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf) p2, OFFICIAL-DATED). Write down where the car limits you, by corner phase, and watch the replays ([support: setup beginner's guide](https://support.iracing.com/support/solutions/articles/31000168572-iracing-setup-a-beginner-s-guide-on-how-to-get-started), third-party article reposted by iRacing).
- **The order of work** [OFFICIAL-DATED, Skippy only]: [Skip Barber tuning guide 2011](https://ir-core-sites.iracing.com/members/pdfs/Skippy_Tuning_Guide_2011_S3_080311.pdf): Step 3, a first run "for tire shape", 2 to 4 laps, not for a fast lap, then a gradual stop so the temperatures read right (p13); Step 4, tyre pressures from the temperature spread (p14); Steps 5 and 6, front ride height and camber (SPO on that car) (p14 to 15); Steps 7 and 8, the rear anti-roll bar (p15 to 16); Steps 9 and 10, fine-tuning, including front and rear pressure balance (p16 to 18); brake bias last, "as you gain more experience" (p19). Each step: 4 or more laps, then back to the garage; change 2 clicks or more so you can feel it, back off one if too far (p15 to 18). The Skippy has six settings, so this is an order for a simple car, not a rule for every car.
- **Supports "tyres first"**: "Eliminating unnecessary problems with the tire pressures can help you focus more on the chassis itself" ([Commodore's Garage tire pressures](https://www.iracing.com/commodores-garage-13-tire-pressures/), 2016, OFFICIAL-DATED). Already in section 2: check pressures and temperatures before touching the chassis.
- **GT3 aero platform** [OFFICIAL]: GT3 cars are very sensitive to ride height; when you change the rear wing, change the ride height too to keep the aero balance (+1 wing: front −1.5 mm or rear +4.5 mm); "overall car balance should remain the priority"; the anti-roll bars change balance "without impacting the aero platform significantly" (BMW M4 GT3 manual p21). So on a GT3: set wing and ride heights (the platform) before using the bars for balance. That ordering is our reading of p21, not a sentence in the manual: mark it as ours.
- **Within a setting, from section 2**: brake bias before the proportioning valve (Elantra N TCR manual); fix entry problems first, then mid, then exit (ARCA manual); dampers: set the slope first, then high-speed compression and rebound ([Shock Tuning guide](https://s100.iracing.com/wp-content/uploads/2021/08/Shock-Tuning-User-Guide.pdf) p11).
- **Not placed by any document read:** springs, dampers (as a group), differential, gearing. Community: [Sim Racing Setup guide](https://www.simracingsetup.com/iracing/iracing-setup-guide/) says sweep the pressures first and fine-tune them last [COMMUNITY]; Learn Car Setup for iRacing gives no order. Not read: the 2010 guide past page 2 gives no order in its keyword hits; VRS, Coach Dave and driver61 not opened.

## PDF check — official 2027 S1 schedule PDF (checked 11 Dec 2026)
File: `C:\Users\Vecip\Desktop\Personal\Vecip\iracing\2027S1.pdf` (177 pages). I read its text layer and compared every series with this report and with the current `assets/data.js`. Nothing was guessed: where the PDF is silent I say so.

**CONFIRMED (PDF):**
- **139 series**, the same count as the community mirror: SPORTS CAR 48, FORMULA CAR 23, OVAL 30, DIRT OVAL 26, DIRT ROAD 9, UNRANKED 3. The site has 61 RAW lines (= 67 series, because 6 `OF` lines cover an open and a fixed series) and this report adds 72 lines: 61 + 72 = 133 lines = 139 series. No PDF series is missing from the two lists, and no line in them is missing from the PDF.
- **Licence class: 0 differences** over all 133 lines (including the three GT3 Regional Tours, which the PDF lists as "Class C (4.0)" = `B`, and the A-class series as "Class B (4.0)" = `A`).
- **Car lists: 0 differences** over all lines with a fixed car list. The three series that change car every week (Ring Meister, Draft Master, Outlaw Micro Showdown) are checked week by week: one difference, below.
- **Week-by-week tracks: 0 differences** for 131 of the 133 lines, including the odd ones: ARCA Menards visits Mount Panorama (week 10) and Bristol dirt (week 3); the four alternating-week series (IMSA Michelin Pilot Challenge, IMSA Sportscar Endurance Challenge, Global Endurance Tour, IMSA Endurance Series) have 6 races on the weeks in RAW. Every track name in the PDF maps to one of the 154 tracks (91 on the site + 63 new), and every car name to a car id (81 on the site + 105 new). Mexico City, Le Mans and others appear under their full PDF configuration names.
- **Kentucky 2011 (legacy)** is real: the PDF lists "[Legacy] Kentucky Speedway - 2011 - Legends" in week 7 of "NASCAR O'Reilly Auto Parts Series - Fixed". (The PDF config name ends in "Legends"; I assume it is the same legacy product, UNCONFIRMED.)
- **Fixed flag: all 42 series whose PDF title says "Fixed" are `F` or `OF` in data.js and in my lines** (0 mismatches). That is the only way the PDF marks a fixed setup.
- **Race frequency and race length are in the PDF** (see section 4, now rebuilt from the PDF): "Races every ..." for every series, a length per week in laps or minutes, plus "Min entries for official / Split at / Drops" and the incident rule. The community frequency strings I gave on 10 Dec were identical to the PDF for all 139 series; what changes is the length (below).

**Wrong data found by the PDF** (series | field | old value | new value):
| Series | Field | Old | New (PDF) |
|---|---|---|---|
| Winter iRacing NASCAR 87 Series | weeks | `151.136.124.134.28.150.62.12.138.29.9.32` (the PDF's weeks 1–12, 12 Nov–28 Jan; 5 of them before the season starts) | `150.62.12.138.29.9.32.111` then 4 blanks = PDF weeks 6–13 (17 Dec–4 Feb) on site weeks 1–8. The PDF's week 14 (Mon 8 Feb, Daytona 2008, id 25) falls in the same site week as week 13 and has no slot. |
| Winter iRacing NASCAR Gen 4 Cup Series | weeks | `151.37.124.134.137.140.112.12.138.29.9.32` (PDF weeks 1–12, 11 Nov–27 Jan) | `140.112.12.138.29.9.32.84.25` then 3 blanks = PDF weeks 6–14 (16 Dec–10 Feb) on site weeks 1–9 |
| Both Winter series | name / dates | listed as part of 2027 S1 | PDF titles say "2026 Season" and the series have **14 weeks**, 12 Nov to 8 Feb (87) and 11 Nov to 10 Feb (Gen 4). Only 8 or 9 weeks fall inside 15 Dec–8 Mar. Their weeks start on a Wed/Thu, not on Tuesday. Full 14-week lists are in the block below. Schedule text: "Thursday 2 and 19 GMT, Sat 2 GMT, and Sun 15 GMT" (87); "21 GMT Wed, 2 GMT Fri, 10 and 17 GMT Sat, 2 GMT Mon" (Gen 4). |
| Dallara DW12 Dash | weeks | 12 weeks | **13 weeks**: week 13 (9 Mar) is Homestead (id 32) |
| NASCAR Carburetor Cup | weeks | 12 weeks | **13 weeks**: week 13 (9 Mar) is Monza oval, left turning (id 6) |
| NASCAR Pickup Cup | weeks | 12 weeks | **13 weeks**: week 13 (9 Mar) is Daytona 2008 (id 25) |
| Ring Meister by LVRY | `RING` week 2 (in data.js) | `'sstk'` | `'sstk ssc sse'` (Street Stock Panther C1, Casino M2 and Eagle T3 all race that week). `ssc` and `sse` are new car ids in this report. |
| (text in this report) | "a Truck series visits Bristol dirt" | wrong | Bristol dirt is in ARCA Menards Series - Fixed (week 3), World of Outlaws Late Model Series (open and fixed, week 12) and DIRTcar Class C Dirt Street Stock Series - Fixed (week 12). No Truck series has it. |
| (text in this report) | "Winter NASCAR series (Cup, Xfinity-class, Truck, ARCA)" | wrong | Only two Winter series exist: Winter iRacing NASCAR 87 Series and Winter iRacing NASCAR Gen 4 Cup Series. |

```js
// Replace these two lines in the NEW RAW block (site weeks aligned by date; blanks are allowed)
o|C|Winter iRacing NASCAR 87 Series|63|150.62.12.138.29.9.32.111....|F
o|C|Winter iRacing NASCAR Gen 4 Cup Series|59|140.112.12.138.29.9.32.84.25...|F
// Full lists as printed in the PDF (14 weeks each, week 1 = 12 Nov / 11 Nov 2026); ids as in data.js + this report
const WINTER={
  "Winter iRacing NASCAR 87 Series":[151,136,124,134,28,150,62,12,138,29,9,32,111,25],
  "Winter iRacing NASCAR Gen 4 Cup Series":[151,37,124,134,137,140,112,12,138,29,9,32,84,25],
};
// Week 13 of the three unranked series (RAW holds 12 slots; 9 Mar is after the 8 Mar end date on the site)
const WEEK13={"Dallara DW12 Dash":32,"NASCAR Carburetor Cup":6,"NASCAR Pickup Cup":25};
// RING in data.js, week 2 corrected
const RING=['sr10','sstk ssc sse','bmw3 amg3 por3 fer3 aud3 cor3 mus3 mcl3 acu3 ast3 lam3','elan civt velo audt','a90','caca','f3','mx5','ff16','cts','por4 mcl4 ast4 amg4 bmw4 mus4','lmp3'].map(s=>s.split(' '));
```
Winter week names (87): Michigan [Legacy] 2009, Richmond, Talladega, Darlington, Dover, Pocono [Legacy] 2009, Rockingham 2012 oval, Charlotte, Martinsville, EchoPark (Atlanta) 2008, Bristol dual pit roads, Homestead, North Wilkesboro 1987, Daytona 2008. (Gen 4): Michigan [Legacy] 2009, Phoenix [Legacy] 2008, Talladega, Darlington, Las Vegas, Chicagoland, Texas [Legacy] 2009, Charlotte, Martinsville, EchoPark 2008, Bristol single pit roads, Homestead, Auto Club, Daytona 2008.

**Setup flags the PDF cannot confirm.** The PDF writes "Fixed" only in the title of a series that also has an open version (42 titles). A single-version series is never labelled either way, so the PDF is silent about it. These **43 lines are `F` from optimal-lap.gg (community), UNCONFIRMED by the PDF**; keep them `F` (the support article "Graduating from Rookie Class" backs the rookie ones):
- Site lines (23): BMW M2 Cup by Vero Motion; Global Mazda MX-5 Cup by Fanatec; Caterham Academy Challenge; Clio Cup; Ford Mustang Challenge by Skip Barber; Global Sports Car Challenge by Fanatec; Legends Road Cup; Mission R Challenge; NASCAR Euro Series; Rain Master Challenge by Podium 1 (rain very likely); Toyota GR86 Cup by SIMAGIC; Ferrari 296 Challenge; GT4 Falken Tyre Challenge; LMP3 Trophy; Radical Esports Cup; Ring Meister by LVRY; Stock Car Brasil; Formula 1600 Rookie Series by Asetek Racing; Formula Vee Series; FIA F4 Esports Regional Tour - America; FIA F4 Esports Regional Tour - Asia Pacific; FIA F4 Esports Regional Tour - Europe; Dallara Formula iR.
- New lines (20): Mini Stock Rookie Series; Rookie Legends Cup by Simshop; Draft Master Challenge by Simagic; Jr Open Wheel Oval Challenge; Street Stock Series by Next Level Racing; Winter iRacing NASCAR 87 Series; Winter iRacing NASCAR Gen 4 Cup Series; Dirt Mini Stock Rookie Series; DIRTcar Street Stock Rookie by IMB Racewear; Micro Non Wing Sprint Car Rookie Series; Micro Winged Sprint Car Rookie; DIRTcar 358 Modified Series; AMSOIL USAC Sprint Car; FIA Cross Car Championship; Pro 2 Lite Off-Road Rookie Series; VW Lite iRX Rookie Series; Advanced Pro2 Lite Off Road Series; Dallara DW12 Dash; NASCAR Carburetor Cup; NASCAR Pickup Cup.
- The three GT3 Regional Tours stay `O` (UNCONFIRMED: their titles carry no "Fixed", and the PDF gives no other flag).

**Not raced in 2027 S1 (from the PDF car lists).** Of the 81 cars already on the site, 5 appear in no series: Mazda MX-5 Cup 2010 (`m10c`), Mazda MX-5 Roadster 2010 (`m10r`), Radical SR8 (`sr8`), RUF RT 12R (`ruf`), Porsche 911 Cup 992.1 legacy (`old1`). Of the 105 new cars, 44 appear in no series; they are the legacy and retired cars (Gen 6 and Xfinity NASCARs, older GT3s, LMP1s and Daytona Prototypes, old F1 and Formula Renault cars, the dirt NASCAR trucks, the Ferrari 488 GT3 and 488 GT3 Evo, Huracán GT3 EVO and others). A "not raced in 2027 S1" badge is useful for them. Unused tracks: Willow Springs (existing) and LA Coliseum, Mount Washington Auto Road, Centripetal Circuit and New Jersey Motorsports Park (new). They can still be sold; no 2027 S1 series uses them.

**Heat-race series.** 12 dirt and rallycross series show race length as "H:8L C:10L F:30L" (laps of heat, consolation, feature) or "H:6L F:30L". Format as "Heat 8 laps, consolation 10, feature 30".

**Still from community sources (not in the PDF):** prices (optimal-lap.gg and the wiki), setup flags of single-version series (above), car specs, track facts, gear prices, photos. Still verified from iRacing pages: membership prices, the 40% offer, discounts, participation credits, the Sporting Code rules.

---

## Source caveat (read first)
- **Updated 11 Dec 2026:** the official 2027 S1 schedule PDF is now in hand (file path in the PDF check above). The public link `members-assets.iracing.com/public/schedulepdf/SeasonSchedule.pdf` still served 2026 S4 on 10 Dec. The PDF now confirms the series list, licence classes, car lists, 12-week track lists, race frequency, race length, min entries/split/drops and the "Fixed" marking. Those items that still say "iracinghub" below were written before the PDF and are marked CONFIRMED (PDF) in the PDF check, except where it lists a difference.
- Still from community sources, UNCONFIRMED: prices and the `F` flag of 43 single-version series (optimal-lap.gg), specs and track facts (wiki), gear prices (manufacturer shops). Re-check before going live.
- Car and track lists and photos: https://www.iracing.com/cars/ (188 cars) and https://www.iracing.com/tracks/ (152 tracks). Every photo URL below returned HTTP 200 from s100.iracing.com (HEAD check only, nothing downloaded), at both sizes.
- New-season content: https://www.iracing.com/seasons/2027-s1/ and release notes https://support.iracing.com/support/solutions/articles/31000180089

## Builder notes for the data below
1. **Ids are appended, never renumbered.** New tracks are ids 91..153 (lines appended after the current last line, id 90). New SETS are indexes 48..96. Car ids are new strings; I checked that none of the 105 clash with existing ids (the existing `f488` is the 488 GTE, so the 488 GT3 is `f4883`).
2. **Track price field (P1).** Not every track is $14.95 (see Wrong data #2). The new TRACKS lines have a 4th field `price`. Suggested parser change: `price: free==='1' ? 0 : (+p || 14.95)`. Existing lines without a 4th field keep $14.95, so nothing else breaks. Also add the 4th field to the existing tracks listed in Wrong data #2.
3. **New `cat` codes in RAW:** `o` = oval, `do` = dirt oval, `dr` = dirt road, `u` = unranked. A-class road and formula series use the existing `s` and `f` with lic `A`. The series page filters and `LIC='RDCB'` need `A` and the new cats.
4. **Dirt Silverado photo is non-standard.** Car `dtrc` uses stem `2017/03/chevroletsilverado-feature-1024x576-1`. The usual rule (stem + `-1024x576.jpg`, big = stem + `.jpg`) gives wrong URLs. The working URL is `https://s100.iracing.com/wp-content/uploads/2017/03/chevroletsilverado-feature-1024x576-1.jpg`; use it for both img and big.
5. **BY-WEEK lists** for Draft Master and Outlaw Micro Showdown work like `RING` (one car list per week).
6. **Packs (UNCONFIRMED).** Some cars are sold as one purchase that unlocks several cars (see Wrong data #9). The prices below are per listed car, so the plan total may double-count until packs are modelled.

---

## Missing cars — 105 (P1 for oval and dirt, P3 for legacy)
Source: https://www.iracing.com/cars/ (names, photos). Prices: $11.95 standard (https://www.iracing.com/?p=19029 pricing summary). Free cars at $0 per the cars page "Included" tag. The "Legacy and retired" group (40 cars) is priced 11.95 as a placeholder: **UNCONFIRMED**. Legacy content is often $4.95; check in the store.
- `cot` (Impala COT, used by Draft Master): the price, and whether "2009" and "circa 2013" are the same car, are UNCONFIRMED.
- Additions to existing groups: Formula (`ip2k` Indy Pro 2000 at $11.95, `dw12` Dallara DW12, free legacy), and Free road cars (`m2cs`, `jetta`, `sol`, `solr`).

```js
// NEW CARS (append to the CARS template string; ids are strings, existing ids unchanged)
#NASCAR and oval
ngc|NASCAR Next Gen Cup Chevrolet Camaro ZL1|11.95|2026/09/nascar-nextgen-camaro2026-feature
ngf|NASCAR Next Gen Cup Ford Mustang|11.95|2026/09/nascar-nextgen-fordmustangdarkhorse-feature
ngt|NASCAR Next Gen Cup Toyota Camry|11.95|2026/09/nascar-nextgen-toyotacamry-feature
orc|NASCAR O'Reilly Chevrolet Camaro|11.95|2026/09/nascar-oreilly-chevroletcamaro-feature
orf|NASCAR O'Reilly Ford Mustang|11.95|2026/09/nascar-oreilly-fordmustang-feature
ors|NASCAR O'Reilly Toyota Supra|11.95|2026/09/nascar-oreilly-toyotasupra-feature
trr|NASCAR Truck RAM|11.95|2026/09/nascar-truck-ram-feature
trc|NASCAR Truck Chevrolet Silverado|11.95|2026/09/nascar-truck-silverado-feature
trf|NASCAR Truck Ford F-150|11.95|2026/09/nascar-truck-f150-feature
trt|NASCAR Truck Toyota Tundra TRD Pro|11.95|2026/09/nascar-truck-toyotatundratrd-feature
arc|ARCA Chevrolet SS|11.95|2026/03/arca-chevy-ss-feature
arf|ARCA Ford Mustang|11.95|2026/03/arca-ford-mustang-feature
art|ARCA Toyota Camry|11.95|2025/03/arca-toyota-camry-feature
wmod|NASCAR Whelen Tour Modified|11.95|2019/05/Whelen-Mod-tile
skm|SK Modified|11.95|2012/11/SK-Mod-tile
g4c|Gen 4 Chevrolet Monte Carlo (2003)|11.95|2026/03/nascargen4chevy-feature
g4f|Gen 4 Ford Taurus (2003)|11.95|2026/03/nascargen4ford-feature
g4gn|NASCAR Gen 4 Grand National|11.95|2026/09/nascar-gen-4-grand-national-feature
g4cup|NASCAR Gen 4 Cup|11.95|2026/09/nascar-gen-4-cup-feature
n87b|NASCAR Legends Buick LeSabre (1987)|11.95|2022/03/NASCAR_Buick_LeSabre_1987
n87f|NASCAR Legends Ford Thunderbird (1987)|11.95|2020/06/Ford_Thunderbird_1987
n87p|NASCAR Legends Pontiac Grand Prix (1987)|11.95|2023/09/87PontiacGrandPrix-feature
n87c|NASCAR Legends Chevrolet Monte Carlo (1987)|11.95|2020/06/Chevrolet_MonteCarlo_1987
lms|Late Model Stock|11.95|2023/03/latemodelstock-feature
slm|Super Late Model|11.95|2013/08/Super-Late-Model-3
srx|SRX|11.95|2024/03/SRX_feature
sse|Street Stock Eagle|11.95|2024/05/street-stock-eagle-feature
ssc|Street Stock Casino|11.95|2024/05/street-stock-casino-feature
mini|Mini Stock|0|2024/09/mini-stock-asphalt-feature
slvc|Silver Crown|11.95|2012/11/Silver-Crown
spc|Sprint Car|11.95|2026/09/sprint-car-feature
tr08|NASCAR Truck Silverado 2008 (legacy)|0|2020/05/included_ChevroletSilverado2008_legacy
cot|NASCAR Chevrolet Impala SS COT (legacy)|11.95|2012/11/NASCAR-Chevrolet-Impala-SS-COT_Feature-
#Dirt oval
dmini|Dirt Mini Stock|0|2024/09/mini-stock-dirt-feature
d358|DIRTcar 358 Modified|11.95|2020/12/358-modified-1
dbbm|Super DIRTcar Big Block Modified|11.95|2020/12/big-block-modified-1
s410|World of Outlaws 410 Sprint Car|11.95|2017/03/Dirt-Sprint-410-Winged
s360|DIRTcar 360 Sprint Car|11.95|2017/03/Dirt-Sprint-360-Winged
s305|DIRTcar 305 Sprint Car|11.95|2017/03/Dirt-Sprint-305-Winged
mic|Dirt Micro Sprint (winged)|0|2025/07/micro-sprint-feature
omic|Dirt Outlaw Micro Sprint (winged)|0|2025/07/dirt-outlaw-micro-sprint-feature
micn|Dirt Micro Sprint (non-winged)|0|2025/07/micro-sprint-non-winged-feature
omicn|Dirt Outlaw Micro Sprint (non-winged)|0|2025/07/dirt-outlaw-micro-sprint-non-winged-feature
dmid|Dirt Midget|11.95|2017/11/Dirt-Midget
dslm|World of Outlaws Super Late Model|11.95|2017/03/Dirt-SLM
dplm|DIRTcar Pro Late Model|11.95|2017/03/D%E2%80%8Firt-Pro-Late-Model
dllm|DIRTcar Limited Late Model|11.95|2017/03/D%E2%80%8Firt-Late-Model-Limited
u410|USAC 410 Sprint Car (non-winged)|11.95|2017/04/USAC-410-SC
u360|USAC 360 Sprint Car (non-winged)|11.95|2017/04/USAC-360-SC
ump|DIRTcar UMP Modified|0|2017/08/included_UMPModified
dtrc|NASCAR Truck Dirt Chevrolet Silverado|11.95|2017/03/chevroletsilverado-feature-1024x576-1
dtrt|NASCAR Truck Dirt Toyota Tundra TRD|11.95|2017/03/NASCARToyotaTundraTRD
dtrf|NASCAR Truck Dirt Ford F-150|11.95|2020/06/NASCAR-Craftsman-Ford-F150-2022-1
dlgd|Dirt Legends '34 Coupe|0|2012/10/legends-dirt-feature
dss|Dirt Street Stock|0|2020/05/included_DirtStreetStock
#Rallycross and off-road
xcar|FIA Cross Car|0|2025/12/fia-cross-car-feature
wrx|Subaru WRX STI|11.95|2018/06/Subaru-WRX
fies|Ford Fiesta RS WRC|11.95|2016/04/Ford-Fiesta
beet|VW Beetle|0|2025/07/vwbeetle-feature
beel|VW Beetle Lite|0|2025/07/vwbeetlelite-feature
pro2|Lucas Oil Pro 2 Truck|11.95|2025/07/pro2-feature
pro4|Lucas Oil Pro 4 Truck|11.95|2019/05/Pro-4-Truck-Tile-1
p2l|Lucas Oil Pro 2 Lite Truck|0|2025/07/pro2lite-feature
#Formula (additions)
ip2k|Indy Pro 2000|11.95|2020/06/Indy_Pro_PM_18
dw12|Dallara DW12 (legacy)|0|2020/05/included_DallaraDW12
#Free road cars (additions)
m2cs|BMW M2 CS Racing|0|2024/12/bmw-m2-csr-feature
jetta|Volkswagen Jetta TDI|0|2012/11/included_VWJettaTDI
sol|Pontiac Solstice Club Sport|0|2012/10/PontiacSolstice-feature
solr|Pontiac Solstice Club Sport Rookie|0|2012/10/PontiacSolstice_Rookie-feature
#Legacy and retired (P3; prices UNCONFIRMED, store shows them only when logged in)
hur3|Lamborghini Huracán GT3 EVO (not in the 2027 S1 GT3 class)|11.95|2026/12/lamborghini-huracan-gt3-evo-feature
rs3v1|Audi RS 3 LMS TCR (first generation)|11.95|2019/09/Audi-RS3-LMS-GT4
f4883|Ferrari 488 GT3|11.95|2017/09/Ferrari-488-GT3-2
f488e|Ferrari 488 GT3 Evo 2020|11.95|2021/09/Ferrari-488-GT3-EVO
mp12c|McLaren MP4-12C GT3|11.95|2026/09/mclaren-mp4-12c-gt3-feature
z4|BMW Z4 GT3|11.95|2013/12/BMW-Z4-GT3-1
r8v1|Audi R8 LMS GT3|11.95|2016/02/Audi-R8-LMS-GT3
amgv1|Mercedes-AMG GT3 (2016)|11.95|2016/02/Mercedes-AMG-GT3-Legacy
p991r|Porsche 911 GT3 R (991)|11.95|2021/06/Porsche-911-GT3-R-1
cup991|Porsche 911 GT3 Cup (991)|11.95|2017/01/Porsche-911-Cup-991
m4f82|BMW M4 F82 GT4 (2018)|11.95|2020/06/BMW-M4-GT4
scmgt|Supercars Ford Mustang GT|11.95|2019/12/New-Ford-Tile
sczb|Supercars Holden ZB Commodore|11.95|2019/12/New-Holden-Tile
v8vf|V8 Supercar Holden VF Commodore (2014)|11.95|2013/12/Legacy-V8-Supercar-Holden-VF-Commodore-2014-feature-1
v8fg|V8 Supercar Ford FG Falcon (2014)|11.95|2015/05/V8-Supercar-Ford-FG-Falcon-2014-feature-1
v8f09|V8 Supercar Ford Falcon (2009)|11.95|2020/05/legacy_V8SupercarFordFalcon_2009
p919|Porsche 919 LMP1|11.95|2018/02/Porsche-919-feature
r18|Audi R18 LMP1|11.95|2018/02/Audi-R18-1
c7dp|Corvette C7 Daytona Prototype|11.95|2015/09/C7-Corvette-DP
rdp|Riley MkXX Daytona Prototype|11.95|2020/05/legacy_RileyMkXXDaytonaProto_2008
w12|Mercedes-AMG F1 W12 E Performance|11.95|2021/11/Mercedes-AMG-Petronas-F1-W12-E-Performance
mp430|McLaren Honda MP4-30|11.95|2026/09/mclaren-honda-mp4-30-feature
fw31|Williams-Toyota FW31|11.95|2012/11/Williams-FW31
fr35|Formula Renault 3.5|11.95|2018/11/FR3.5
fr20|Formula Renault 2.0|11.95|2015/07/FR20
pm|Pro Mazda|11.95|2012/11/Pro-Mazda-Tile
ir05|Dallara IR05 (2009)|11.95|2020/05/legacy_DallaraIndycar_2009
g6cam|NASCAR Cup Chevrolet Camaro ZL1 (Gen 6)|11.95|2018/08/NASCAR-Cup-Chevrolet-Camaro-ZL1
g6mus|NASCAR Cup Ford Mustang (Gen 6)|11.95|2019/05/NASCAR-Cup-Ford-Mustang
g6fus|NASCAR Cup Ford Fusion|11.95|2013/01/NASCAR-Cup-Ford-Fusion-Legacy
g6cmy|NASCAR Cup Toyota Camry (Gen 6)|11.95|2014/04/NASCAR-Cup-Toyota-Camry-1
g6ss|NASCAR Chevrolet SS Cup|11.95|2020/05/legacy_NASCARCupChevroletSS_2013
xcmy|NASCAR Xfinity Toyota Camry (2018)|11.95|2020/05/legacy_NASCARXfinityToyotaCamry_2015
xcam|NASCAR Xfinity Chevrolet Camaro (2018)|11.95|2020/05/legacy_NASCARXfinityChevroletCamaro_2014
xmus|NASCAR Xfinity Ford Mustang (2018)|11.95|2020/05/legacy_NASCARXfinityFordMustang_2016
ximp|NASCAR Xfinity Chevrolet Impala SS (2011)|11.95|2020/05/legacy_NASCARNationwideChevroletImpala_2012
```

## Missing tracks — 62 (+1 legacy entry), ids 91..153 (P1 for the ones used by new series)
Source: https://www.iracing.com/tracks/ (152 tracks; names, photos, "Included" tag). Prices from optimal-lap.gg (community): 12 free, 29 at $11.95, 18 at $14.95, 4 legacy at $4.95.
- **UNCONFIRMED prices:** LA Coliseum, Mount Washington and NJMP are set to 14.95.
- **CONFIRMED (PDF) entry:** Kentucky 2011 (legacy) is not on iracing.com/tracks, but the 2027 S1 PDF lists "[Legacy] Kentucky Speedway - 2011 - Legends" in week 7 of "NASCAR O'Reilly Auto Parts Series - Fixed". It reuses the Kentucky photo, so keep it. Whether the "Legends" config is the same legacy product is UNCONFIRMED.
- 2027 S1 new tracks: Winchester ($11.95, id 91) is missing. Paul Ricard is already on the site. Le Mans Bugatti is a layout of Le Mans, not a separate track (see Wrong data #3). Source: https://www.iracing.com/seasons/2027-s1/

```js
// NEW TRACKS (append to TRACKS; line number = id, so these are ids 91..153)
// format extended with a 4th field: price (needs parser change, see report)
Winchester|0|2026/12/winchester-feature-350x197.jpg|11.95
Huset's|0|2024/12/husets-feature-350x197.jpg|11.95
Oswego|0|2024/05/oswego-feature-350x197.jpg|11.95
Millbridge|0|2024/03/millbridgespeedway-feature-350x197.jpg|11.95
Slinger|0|2023/11/SlingerSpeedway-feature-350x197.jpg|11.95
Kern|0|2024/07/Kern-feature-350x197.jpg|11.95
Lincoln Speedway|0|2022/12/lincolnspeedway-feature-350x197.jpg|11.95
Lucas Oil Speedway|0|2022/08/lucasoilspeedway-feature-350x197.jpg|11.95
Port Royal|0|2022/05/Port-Royal-Speedway-350x197.jpg|11.95
I-55|0|2022/03/federated-auto-parts-raceway-at-i-55-feature-350x197.jpg|11.95
LA Coliseum|0|2022/01/LA-Coliseum-350x197.jpg|14.95
Bark River|0|2021/03/Bark-River-328x197.jpg|14.95
Cedar Lake|0|2020/12/CedarLakeSpeedway-350x197.jpg|11.95
Crandon|0|2020/09/CrandonInternationalRaceway-feature-350x197.jpg|14.95
Fairbury|0|2020/08/update_FairburySpeedway-350x197.jpg|11.95
Hickory|0|2021/09/Hickory-Motor-Speedwa-350x197.jpg|14.95
Lånkebanen (Hell RX)|0|2020/08/update_HellRXLaankebanen-350x197.jpg|11.95
Mount Washington|0|2021/08/Mount-Washington-Auto-Road-1-350x197.png|14.95
Nashville Fairgrounds|0|2020/08/NashvilleFairgroundsSpeedway-350x197.jpg|14.95
Nashville Superspeedway|0|2025/06/nashvilless-feature-350x197.jpg|14.95
North Wilkesboro|0|2025/09/northwilkesborospeedway-feature-350x197.jpg|14.95
Texas 2009 (legacy)|0|2020/08/legacy_TexasMotorSpeedway-350x197.jpg|4.95
Weedsport|0|2020/08/Weedsport_speedway-350x197.jpg|11.95
Lernerville|0|2019/12/Lerner-main-1-350x197.png|11.95
Firebird|0|2024/04/firebird-motorsports-park-feature-350x197.jpg|11.95
Wild West|1|2019/06/wild-west-motorsports-park-featured-350x197.jpg|0
Chili Bowl|0|2024/04/chilibowl-feature-350x197.jpg|14.95
Kokomo|0|2018/08/Kokomo-Tile.jpg|11.95
Eldora|0|2016/04/Eldora-Tile1-350x197.jpg|11.95
Knoxville|0|2017/04/Knoxville-tile.jpg|11.95
Myrtle Beach|0|2017/05/Mrytle-beach-tile.jpg|11.95
Southern National|1|2015/12/included_SouthernNationalMotorsportsPark-350x197.jpg|0
Williams Grove|0|2016/04/Williams-Grove-Tile6.jpg|11.95
Talladega|0|2025/09/talladega-feature-350x197.jpg|14.95
The Bullring|0|2017/03/Bullring-tile-350x197.jpg|11.95
Volusia|0|2017/03/Volusia-tile-350x197.jpg|11.95
Limaland|1|2018/03/included_LimalandMotorsportsPark-350x197.jpg|0
Michigan|0|2025/06/michigan-feature-350x197.jpg|14.95
Lanier (dirt)|1|2020/05/included_LanierNationalSpeedway_dirtconfig-350x197.jpg|0
South Boston|1|2012/10/southbostonspeedway-included-feature-350x197.jpg|0
Charlotte Dirt Track|0|2018/03/update_theDirtTrackatCharlotte-350x197.jpg|11.95
Kansas|0|2024/03/kansasspeedway-feature-1-350x197.jpg|14.95
Indianapolis Raceway Park|0|2025/06/irp-feature-350x197.jpg|11.95
Darlington|0|2012/10/update_DarlingtonRaceway-350x197.jpg|14.95
New Smyrna|0|2012/10/newsmyrnaspeedway-sm-350x197.jpg|11.95
Richmond|0|2025/09/richmond-feature-350x197.jpg|14.95
Las Vegas|0|2012/10/lasvegasmotorspeedway-sm-350x197.jpg|14.95
Martinsville|0|2025/06/martinsville-feature-350x197.jpg|14.95
Concord|1|2020/05/included_concordSpeedway-350x197.jpg|0
Chicagoland|0|2012/10/update_ChicagolandSpeedway-350x197.jpg|14.95
Stafford|0|2012/10/staffordmotorspeedway-sm-350x197.jpg|11.95
Lanier|1|2020/05/included_LanierNationalSpeedway-350x197.jpg|0
USA International|1|2017/03/included_USAinternationalSpeedway_dirtconfig-350x197.jpg|0
Irwindale|0|2012/10/irwindalespeedway-sm-350x197.jpg|11.95
Langley|1|2012/10/included_LangleySpeedway-350x197.jpg|0
Five Flags|0|2015/03/Five-Flags.jpg|11.95
USA International (dirt)|1|2012/10/included_USAinternationalSpeedway-350x197.jpg|0
Daytona Rallycross|1|2015/11/DaytonaInternationalSpeedway-RX-350x197.jpg|0
Centripetal Circuit|1|2020/05/included_CentripetalCircuit-350x197.jpg|0
Pocono 2009 (legacy)|0|2020/05/legacy_PoconoRaceway_2009-350x197.jpg|4.95
Michigan 2009 (legacy)|0|2020/05/legacy_MichiganInternationalSpeedway_2009-350x197.jpg|4.95
New Jersey Motorsports Park|0|2013/10/newjerseymotorsportspark-sm-350x197.jpg|14.95
Kentucky 2011 (legacy)|0|2012/10/kentuckyspeedway-sm-350x197.jpg|4.95

// NEW WHERE lines
Winchester|North America|United States
Huset's|North America|United States
Oswego|North America|United States
Millbridge|North America|United States
Slinger|North America|United States
Kern|North America|United States
Lincoln Speedway|North America|United States
Lucas Oil Speedway|North America|United States
Port Royal|North America|United States
I-55|North America|United States
LA Coliseum|North America|United States
Bark River|North America|United States
Cedar Lake|North America|United States
Crandon|North America|United States
Fairbury|North America|United States
Hickory|North America|United States
Lånkebanen (Hell RX)|Europe|Norway
Mount Washington|North America|United States
Nashville Fairgrounds|North America|United States
Nashville Superspeedway|North America|United States
North Wilkesboro|North America|United States
Texas 2009 (legacy)|North America|United States
Weedsport|North America|United States
Lernerville|North America|United States
Firebird|North America|United States
Wild West|North America|United States
Chili Bowl|North America|United States
Kokomo|North America|United States
Eldora|North America|United States
Knoxville|North America|United States
Myrtle Beach|North America|United States
Southern National|North America|United States
Williams Grove|North America|United States
Talladega|North America|United States
The Bullring|North America|United States
Volusia|North America|United States
Limaland|North America|United States
Michigan|North America|United States
Lanier (dirt)|North America|United States
South Boston|North America|United States
Charlotte Dirt Track|North America|United States
Kansas|North America|United States
Indianapolis Raceway Park|North America|United States
Darlington|North America|United States
New Smyrna|North America|United States
Richmond|North America|United States
Las Vegas|North America|United States
Martinsville|North America|United States
Concord|North America|United States
Chicagoland|North America|United States
Stafford|North America|United States
Lanier|North America|United States
USA International|North America|United States
Irwindale|North America|United States
Langley|North America|United States
Five Flags|North America|United States
USA International (dirt)|North America|United States
Daytona Rallycross|North America|United States
Centripetal Circuit|North America|United States
Pocono 2009 (legacy)|North America|United States
Michigan 2009 (legacy)|North America|United States
New Jersey Motorsports Park|North America|United States
Kentucky 2011 (legacy)|North America|United States
```

## Missing series — 72 (P1 oval and dirt, P2 A class and unranked)
Source: the official 2027 S1 PDF. CONFIRMED (PDF): all 72 series, their licence class, cars and weeks, except the Winter and 13-week series corrected in the PDF check (the lines below already contain the corrected Winter weeks). Setup flags: `F` where the PDF title says "Fixed" is CONFIRMED (PDF); the 20 other `F` lines are single-version series flagged from optimal-lap.gg (community, UNCONFIRMED: the PDF is silent). The licence strings were mapped like the existing data: "Rookie (1.0)"=R, "Rookie (4.0)"=D, "Class D (4.0)"=C, "Class C (4.0)"=B, "Class B (4.0)"=A.
- 30 oval: 3 R, 7 D, 13 C, 5 B, 2 A.
- 26 dirt oval: 4 R, 4 D, 12 C, 6 B.
- 9 dirt road and rallycross: 3 R, 3 D, 2 C, 1 B.
- 4 A-class road and formula: IMSA iRacing Series by GO Fast (open and fixed), and Formula A – Cosworth Cup Grand Prix (open and fixed, Mercedes W13).
- 3 unranked: DW12 Dash, NASCAR Carburetor Cup, NASCAR Pickup Cup.
- Week numbers in RAW point at track ids, including the new ids 91..153.
- **Winter NASCAR series** are two series with 14 weeks each (12 Nov to 8 Feb), titled "2026 Season": CONFIRMED (PDF). Only 8 or 9 weeks fall inside 15 Dec–8 Mar. See the PDF check for the 14-week lists.
- CONFIRMED (PDF): ARCA Menards visits Mount Panorama (week 10) and Bristol dirt (week 3). Bristol dirt is also in the World of Outlaws Late Model Series and DIRTcar Class C Dirt Street Stock - Fixed (week 12). No Truck series has it.
- The three unranked series (DW12 Dash, Carburetor Cup, Pickup Cup) have 13 weeks in the PDF; RAW holds 12 (see the PDF check).
- **Special event in S1:** "THE Production Car Challenge @VIR". Date UNCONFIRMED. The 2027 special events calendar is not published (https://www.iracing.com/specialevents/). For reference, the 2026 Daytona 24 ran 16–18 Jan and the Bathurst 12h 20–22 Feb.
- **Career Mode** (new in 2027 S1) is not a series; see Missing topics.

```js
// NEW RAW lines (cat: o=oval, do=dirt oval, dr=dirt road, u=unranked, s/f=A class)
o|R|Mini Stock Rookie Series|48|12.145.143.122.130.139.54.142.75.12.145.143|F
o|R|Rookie Legends Cup by Simshop|49|12.143.54.139.130.142.12.75.145.142.54.143|F
o|R|Rookie Street Stock Series by Fanatec - Fixed|50|12.145.143.122.130.139.54.142.75.12.145.143|F
o|D|ARCA Menards Series - Fixed|51|28.128.9.61.134.95.62.135.25.46.93.47|F
o|D|CARS Tour Late Model Stocks - Fixed|52|109.143.125.111.144.106.146.130.121.138.122.142|F
o|D|Draft Master Challenge by Simagic|53|124.124.124.124.124.124.25.25.25.25.25.25|F
o|D|Jr Open Wheel Oval Challenge|54|12.47.91.134.54.136.37.87.139.130.143.12|F
o|D|SK Modified Series - Fixed|55|142.91.54.144.75.141.130.106.122.135.12.121|F
o|D|SK Modified Weekly Series|55|142.91.54.144.75.141.130.106.122.135.12.121|O
o|D|SRX Series - Fixed|56|143.147.106.45.138.37.119.111.86.86.121.139|F
o|C|CARS Tour Late Model Stocks|52|109.143.125.111.144.106.146.130.121.138.122.142|O
o|C|Indy NXT Oval Series - Fixed|57|43.133.86.121.111.37.35.2.87.145.136.138|F
o|C|Legends Cup|49|54.53.142.35.130.9.145.6.93.12.122.133|O
o|C|NASCAR Class C Series - Fixed|58|110.124.62.11.128.140.146.85.29.25.29.71|F
o|C|NASCAR Gen 4 Cup Series - Fixed|59|74.128.87.140.60.35.32.25.62.137.29.134|F
o|C|NASCAR Gen 4 Grand National Series - Fixed|60|74.128.87.140.60.35.32.25.62.137.29.134|F
o|C|NASCAR Tour Modified Series|61|145.91.95.130.125.138.109.146.135.2.141.75|O
o|C|NASCAR Tour Modified Series - Fixed|61|145.91.95.130.125.138.109.146.135.2.141.75|F
o|C|Street Stock Series by Next Level Racing|50|91.142.96.12.93.130.12.86.95.133.139.111|F
o|C|Super Late Model Series|62|130.135.88.133.109.145.54.91.125.122.86.106|O
o|C|Super Late Model Series - Fixed|62|130.135.88.133.109.145.54.91.125.122.86.106|F
o|C|Winter iRacing NASCAR 87 Series|63|150.62.12.138.29.9.32.111....|F
o|C|Winter iRacing NASCAR Gen 4 Cup Series|59|140.112.12.138.29.9.32.84.25...|F
o|B|INDYCAR Series - Oval - Fixed|64|112.150.132.143.32.136.85.34.87.110.84.88|F
o|B|NASCAR 1987 Legends Cup - Fixed|63|151.9.140.28.25.137.25.132.138.62.124.12|F
o|B|NASCAR O'Reilly Auto Parts Series - Fixed|65|112.60.86.37.121.84.153.150.62.25.29.20|F
o|B|Silver Crown Cup|66|43.128.145.91.56.34.143.86.74.87.121.133|O
o|B|Sprint Car Cup|67|35.130.144.91.145.86.95.146.135.93.139.133|O
o|A|NASCAR Class A Series|68|35.112.62.13.86.128.43.84.29.25.29.20|O
o|A|NASCAR Class A Series - Fixed|68|35.112.62.13.86.128.43.84.29.25.29.20|F
s|A|IMSA iRacing Series - Fixed by GO Fast|69|79.83.43.11.44.25.31.4.3.5.60.17|F
s|A|IMSA iRacing Series by GO Fast|69|79.83.43.11.44.25.31.4.3.5.60.17|O
f|A|Formula A - Cosworth Cup Grand Prix|70|14.6.83.68.73.4.19.5.59.21.20.17|O
f|A|Formula A - Cosworth Cup Grand Prix - Fixed|70|14.6.83.68.73.4.19.5.59.21.20.17|F
do|R|Dirt Mini Stock Rookie Series|71|147.129.127.147.129.127.147.129.127.147.129.127|F
do|R|DIRTcar Street Stock Rookie by IMB Racewear|72|147.129.127.147.129.127.147.129.127.147.129.127|F
do|R|Micro Non Wing Sprint Car Rookie Series|73|127.129.127.129.127.129.127.129.127.129.127.129|F
do|R|Micro Winged Sprint Car Rookie|74|127.129.127.129.127.129.127.129.127.129.127.129|F
do|D|Dirt Legends Cup|75|119.127.117.147.103.129.131.127.100.147.114.129|O
do|D|DIRTcar 305 Sprint Car Series by Fanatec - Fixed|76|120.100.119.113.131.147.126.98.129.105.114.127|F
do|D|DIRTcar 358 Modified Series|77|114.147.123.103.129.131.99.127.126.113.119.98|F
do|D|DIRTcar Limited Late Model Series - Fixed|78|129.118.131.127.123.114.119.126.103.147.92.120|F
do|C|Big Block Modified Series|79|126.131.129.127.119.120.114.103.93.98.100.147|O
do|C|Big Block Modified Series - Fixed|79|126.131.129.127.119.120.114.103.93.98.100.147|F
do|C|Dirt Midget Cup|80|105.129.119.103.117.127.98.113.92.118.100.114|O
do|C|Dirt Midget Cup - Fixed|80|105.129.119.103.117.127.98.113.92.118.100.114|F
do|C|DIRTcar 360 Sprint Car Series|81|127.147.96.119.120.113.103.126.98.97.131.129|O
do|C|DIRTcar 360 Sprint Car Series - Fixed|81|127.147.96.119.120.113.103.126.98.97.131.129|F
do|C|DIRTcar Class C Dirt Street Stock Series - Fixed|72|98.123.100.103.119.105.131.126.114.120.129.9|F
do|C|DIRTcar Pro Late Model Series|82|119.129.99.127.147.126.120.114.92.131.118.98|O
do|C|DIRTcar Pro Late Model Series - Fixed|82|119.129.99.127.147.126.120.114.92.131.118.98|F
do|C|DIRTcar UMP Modified Series - Fixed|83|147.119.100.127.103.120.98.93.114.126.131.129|F
do|C|Outlaw Micro Showdown|84|94.94.117.117.127.127.96.96.117.117.129.129|O
do|C|USAC 360 Sprint Car Series|85|127.114.123.98.105.100.96.119.131.126.118.129|O
do|B|AMSOIL USAC Sprint Car|86|127.114.123.98.105.100.96.119.131.126.118.129|F
do|B|DIRTcar UMP Modified Series|83|147.119.100.127.103.120.98.93.114.126.131.129|O
do|B|World of Outlaws Late Model Series|87|98.123.100.103.119.105.131.126.114.120.129.9|O
do|B|World of Outlaws Late Model Series - Fixed|87|98.123.100.103.119.105.131.126.114.120.129.9|F
do|B|World of Outlaws Sprint Car Series|88|120.129.99.131.127.123.114.100.126.147.93.119|O
do|B|World of Outlaws Sprint Car Series - Fixed|88|120.129.99.131.127.123.114.100.126.147.93.119|F
dr|R|FIA Cross Car Championship|89|148.12.82.148.37.82.148.12.37.82.148.37|F
dr|R|Pro 2 Lite Off-Road Rookie Series|90|116.147.148.116.12.116.37.116.129.116.148.116|F
dr|R|VW Lite iRX Rookie Series|91|148.12.82.148.37.82.148.12.37.82.148.37|F
dr|D|Advanced Pro2 Lite Off Road Series|90|104.116.98.102.115.104.116.102.98.115.116.104|F
dr|D|iRX Volkswagen Beetle Lite Series|91|29.148.133.82.8.37.35.107.12.70.36.148|O
dr|D|Pro 4 Off-Road Series - Fixed|92|98.104.116.115.147.102.104.115.116.104.98.102|F
dr|C|Pro 2 Off-Road Series - Fixed|93|98.104.116.115.147.102.104.115.116.104.98.102|F
dr|C|Rallycross Series - Fixed|94|14.35.12.70.148.29.8.148.36.37.82.133|F
dr|B|Rallycross Series|94|133.14.35.12.70.148.29.8.148.107.37.82|O
u|R|Dallara DW12 Dash|95|12.74.25.56.128.47.88.124.84.85.87.89|F
u|R|NASCAR Carburetor Cup|68|124.12.29.128.25.84.124.12.29.128.89.25|F
u|R|NASCAR Pickup Cup|96|25.12.37.25.150.37.25.12.37.150.12.37|F

// NEW SETS (append to SETS; indexes 48..96)
'mini',
'lgd',
'sstk ssc sse',
'arc arf art',
'lms',
'ngc ngf ngt cot sstk ssc sse trc trf trt trr g4c g4f n87c n87f n87b n87p',
'ip2k',
'skm',
'srx',
'nxt',
'trc trf trt trr',
'g4c g4f',
'g4gn',
'wmod',
'slm',
'n87c n87f n87b n87p',
'ir18',
'orc orf ors',
'slvc',
'spc',
'ngc ngf ngt',
'bmwh cadg acug p963 f499 valk lmp2 bmw3 amg3 por3 fer3 cor3 mus3 mcl3 acu3 ast3 lam3',
'w13',
'dmini',
'dss',
'micn',
'mic',
'dlgd',
's305',
'd358',
'dllm',
'dbbm',
'dmid',
's360',
'dplm',
'ump',
'omic omicn',
'u360',
'u410',
'dslm',
's410',
'xcar',
'p2l',
'beel',
'pro4',
'pro2',
'fies beet wrx',
'dw12',
'tr08'

// BY-WEEK car lists (like RING), for series that change car each week
Draft Master Challenge by Simagic: ["ngc ngf ngt", "cot", "sstk ssc sse", "trc trf trt trr", "g4c g4f", "n87c n87f n87b n87p", "ngc ngf ngt", "cot", "sstk ssc sse", "trc trf trt trr", "g4c g4f", "n87c n87f n87b n87p"]
Outlaw Micro Showdown: ["omic", "omicn", "omic", "omicn", "omic", "omicn", "omic", "omicn", "omic", "omicn", "omic", "omicn"]
```

---

## Wrong data — 12 items

### Confirmed correct (no change needed)
- **Membership prices** $14.75 (1 month) / $37.50 (3 months) / $124.50 (1 year) / $222.50 (2 years). New-member prices with the offer: $8.85 / $22.50 / $74.70 / $133.50. Source: https://www.iracing.com/membership/
- **40% new-member offer** is valid through **21 Dec 2026**. It does not apply to Steam or Epic accounts, nor to renewals; one code per new account. Source: https://www.iracing.com/holiday-sale/
- **C-to-B promotion** follows the same rule as every class: SR 3.00 or more at season end, or SR 4.00 or more at any time (fast track), plus the minimum participation of 4 races or 4 time trials in that category. Sporting Code V.2026.12.08 §3.4.2.1 and §3.9. Source: https://ir-core-sites.iracing.com/members/pdfs/iRacing_Sporting_Code.pdf
- **Rookie to D:** 2 races or 4 time trials, then SR 3.00 promotes at any time (§3.9.2.1). Everyone starts at SR 2.50 (§3.8.2).
- **Demotion:** below SR 2.00 at season end, or below 1.00 at any time; R and D are never demoted (§3.10).
- **System requirements** on the start and gear pages match https://www.iracing.com/system-requirements/
- Also usable from the Sporting Code: on dirt, heavy contact counts 2x (§3.5.1); iRating is hidden for rookies (§4.1.5); the best 8 of 12 weeks count (§5.6.1.3); 10 divisions plus an 11th for rookies (§5.4); protests within 7 days, with evidence, via the File Protest button (§9.2.3); hosted sessions are unofficial (§11.1.1).

### Wrong or unconfirmed (fix these)
1. **P1 — Setup flags: 26 series are marked O (open) but are fixed.** Source: optimal-lap.gg (community); the PDF cannot confirm them (it only writes "Fixed" in titles that also have an open twin; see the PDF check). The builder has applied them, except the three GT3 Regional Tours (kept `O`, UNCONFIRMED). The support article "Graduating from Rookie Class" confirms the rookie series are fixed.
   - Road R: BMW M2 Cup, Global MX-5 Cup.
   - Road D: Caterham Academy, Clio Cup, Mustang Challenge, Global Sports Car Challenge, Legends Road Cup, Mission R, NASCAR Euro, Rain Master, GR86 Cup.
   - Road C: Ferrari 296 Challenge, GT4 Falken Tyre, LMP3 Trophy, Radical Esports Cup, Ring Meister, Stock Car Brasil.
   - Road B: the three GT3 Regional Tours. This one is surprising: verify before changing.
   - Formula R: F1600 Rookie, Formula Vee. Formula D: the three F4 Regional Tours. Formula C: Dallara Formula iR.
2. **P1 — Track prices: not every track is $14.95.** iRacing sells tracks at $11.95 or $14.95, and legacy tracks at $4.95 (https://www.iracing.com/?p=19029 pricing summary; per-track prices on optimal-lap.gg).
   - Gateway is $11.95, not $14.95.
   - Silverstone 2008 (legacy) is $4.95, not $14.95.
   - Check the other existing tracks too: many short and US tracks are $11.95.
   - The "every track $14.95" text on the buy page and the buy calculator are wrong.
3. **P2 — 2027 S1 new content.** Paul Ricard is $14.95 (confirmed via optimal-lap). Winchester is $11.95. "Le Mans Bugatti" is a layout of the Le Mans product ($14.95). Whether existing Le Mans owners get the Bugatti layout for free is UNCONFIRMED. Source: https://www.iracing.com/seasons/2027-s1/
4. **P1 — Discounts missing on the buy page.** Source: https://www.iracing.com/volume-discounts/
   - Bulk: 10% for 3–5 items, 15% for 6 or more.
   - Your **first purchase** of a car or track is always at least 10% off. CONFIRMED on the page (11 Dec 2026): the headline is "10% Off Your First License" and the text says "Your first license of cars or tracks always get you at least 10% off". Here "license" is the iRacing word for buying content, not the driver licence class, so write "first purchase" on the site. If a bigger bulk discount applies you get that one instead (they do not stack).
   - Loyalty: 20% once you own 40 items, 30% once you own everything.
   - Items costing $5 or less are excluded and do not count toward the 40 (the page lists Tech Tracks and legacy cars and tracks). Discounts cannot be combined with any other offer or promotion.
   - The 20% tier applies "from that point forward" after the 40th item. The 30% tier needs every available full-priced car and track; it is recalculated at the time of sale, so new content must be bought to get it back.
5. **P1 — Participation credits not explained.** Run 8 of 12 weeks in a series and get $4 credit (R/D/C series) or $7 (A/B series), at most $10 per season. Credits expire after 24 months. Source: https://www.iracing.com/race-participation-credit-program/
6. **P2 — Steam and Epic accounts.** The 40% offer excludes them (holiday-sale page). Steam prices are about $1 higher per item (UNCONFIRMED exact amount; compare the Steam store page).
7. **P2 — Phoenix (legacy) photo is the new Phoenix photo.** It should be `2020/05/included_PhoenixInternationalRaceway-350x197.jpg` (returns HTTP 200). Source: https://www.iracing.com/tracks/
8. **P3 — Car names changed in the store.** Source: https://www.iracing.com/cars/
   - Aston Martin Vantage GT3 → Vantage GT3 EVO.
   - Porsche 718 Cayman GT4 → 718 Cayman GT4 Clubsport.
   - Audi RS3 LMS TCR → RS 3 LMS TCR Gen2.
   - Renault Clio → Clio R.S. V.
   - BMW M Hybrid V8 → M Hybrid V8 Evo.
   - Acura ARX-06 → ARX-06 GTP.
   - Ford GT GT2 is sold as "Ford GT-R".
9. **P2 — Packs (UNCONFIRMED).** optimal-lap shows the Caterham 420R and the Caterham Academy as one $11.95 purchase, so the planner double-counts them. Other likely packs:
   - Ford GT GT2 and GT3.
   - Street Stock Casino and Eagle.
   - Whelen Modified and SK Modified.
   - Dirt late models, sprint cars.
   - Pro 2 and Pro 4 Lite trucks.
   - ARCA and Gen 4 cars.
10. **P3 — Huracán GT3 EVO** is still sold but is not in the 2027 S1 GT3 class (the new Temerario GT3 is in the class; whether it formally replaces the Huracán is UNCONFIRMED). Add a "not raced in 2027 S1" note before people buy it. Sources: https://www.iracing.com/seasons/2027-s1/, iracinghub schedule.
11. **P2 — Copy that becomes outdated.** The cars page says "B and below" and the series page says "A class not listed". Both will be wrong once the A-class series above are added.
12. **iRating start value: UNCONFIRMED.** Nothing official states it. Community sources disagree (simracingsetup.com says 1250; 1350 is often quoted). Recommendation: don't state a number, or say "about 1,350 (unofficial)".

---

## Missing topics — ranked by expected visitors
P1 (high traffic: new players search for these):
1. **Career Mode** — new in 2027 S1. It is free, and it unlocks the cars and tracks of your chosen path. This is likely the biggest search term this season. https://www.iracing.com/career-mode/
2. **Oval / NASCAR starter guide** — the site covers no ovals, but they are about half of iRacing's series. Cover the free oval cars, the rookie oval series and the license path.
3. **Dirt oval and dirt road / rallycross guide** — 35 series. Mention that heavy contact counts 2x on dirt (Sporting Code §3.5.1).
4. **iRating and SR explained** — the start SR is 2.50, iRating is hidden for rookies, the promotion and demotion thresholds above, and how splits work.
5. **Saving money** — participation credits, bulk and loyalty discounts, $11.95 tracks, and the free content. Sources: the volume-discounts and race-participation-credit pages above.
6. **2027 special events calendar** — not published yet as of 10 Dec. Add a placeholder that links to https://www.iracing.com/specialevents/
7. **"Your first car" per discipline** — the free car and the rookie series for each licence category.

P2:
8. **Team and endurance racing** — team setup, driver swaps, the fair-share rule. Source: the iRacing support article "Team Driving".
9. **Hosted sessions and leagues** — $0.50 per hour, paid by the host only; results are unofficial (§11.1.1).
10. **AI racing and Adaptive AI V2** (new in 2027 S1). Source: support article 31000153530.
11. **Force-feedback settings** — the most common question from new wheel owners.
12. **VR and triple screens** — VR needs the Recommended spec.
13. **How to read the schedule** — minimum entries for an official race, "split at", drops (the best 8 of 12 weeks count), incident DQ.

P3:
14. **Protests** — within 7 days, with evidence, File Protest button (§9.2.3).
15. **Common rookie mistakes.**
16. **Creators and coaching** — links to popular channels and coaching services.
17. **Steam vs direct account** — prices, offers, linking.

---

## Useful URLs
- Public schedule PDF (still 2026 S4 on 10 Dec): https://members-assets.iracing.com/public/schedulepdf/SeasonSchedule.pdf
- Sporting Code PDF: https://ir-core-sites.iracing.com/members/pdfs/iRacing_Sporting_Code.pdf
- 2027 S1 release notes: https://support.iracing.com/support/solutions/articles/31000180089
- Season page: https://www.iracing.com/seasons/2027-s1/ (new: Temerario GT3, Paul Ricard with 10 layouts, Winchester, Le Mans Bugatti layout, Career Mode, Adaptive AI V2)


---
---

# Follow-up research (10 Dec 2026, second request)

## New wrong-data findings from this round
13. **P1 — Rockingham is in the wrong country.** `WHERE` says `Rockingham|Europe|United Kingdom`. iRacing's Rockingham is Rockingham Speedway in North Carolina, USA ("The Rock", a 1-mile oval with 5 layouts). It should be `Rockingham|North America|United States`, and the track type is oval. Source: https://www.iracing.com/tracks/rockingham-speedway/
14. **P2 — More existing tracks are probably $11.95, not $14.95:** Bristol, Dover, Homestead, Iowa, New Hampshire. Source: the community wiki price fields (https://iracing.fandom.com/wiki/Tracks, one page per track). This is UNCONFIRMED until checked in the iRacing store, but it matches iRacing's own statement that tracks are "$11.95 or $14.95 depending on the track" (https://www.iracing.com/what-comes-with-membership/).
15. **P2 — My new-track prices conflict with the wiki.** For the new track lines in the first report, optimal-lap.gg and the fandom wiki disagree on these tracks (optimal-lap price first, then wiki):
    - Kern: 11.95 vs 14.95.
    - Lucas Oil Speedway: 11.95 vs 14.95.
    - Nashville Fairgrounds: 14.95 vs 11.95.
    - Darlington: 14.95 vs 11.95.
    - Richmond: 14.95 vs 11.95.
    - Martinsville: 14.95 vs 11.95.
    - Chicagoland: 14.95 vs 11.95.
    - Daytona Rallycross: free vs 14.95.
    - NJMP: 14.95 (already UNCONFIRMED) vs 4.95.

    All of these are UNCONFIRMED: check them in the store before publishing. My guess: the short ovals (Martinsville, Richmond, Nashville Fairgrounds) are $11.95.
16. **P3 — Nürburgring Combined** is listed as "free" on the wiki, meaning it comes free once you own both the GP and the Nordschleife. The site charges $14.95 for it. Check whether the planner should treat Combined as $0 when both parts are owned (UNCONFIRMED).

---

## 1. Gear tiers
Prices are from the official US stores as of 10 Dec 2026, unless marked otherwise. Some were on holiday sale, so the list price is shown when the page showed one. Image URLs are the brand's own product images, hotlinked and not downloaded. Fanatec image URLs contain a `w_96` (96 px wide) transform; change it to `w_800` for a usable size. That size is UNCONFIRMED; it is Cloudinary's standard resize parameter.

### Starter: belt or gear wheel, $200–$350 with pedals
Pick this tier if you are not sure sim racing will stick: you get a wheel and pedals in one box, and it works on a desk.
| Product | Type | Price (official) | Product page | Official image |
|---|---|---|---|---|
| Logitech G923 Trueforce (wheel + 3 pedals) | gear | $209.99 sale, $299.99 list | https://www.logitechg.com/en-us/shop/p/g923-trueforce-sim-racing-wheel | https://resource.logitechg.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_2.0/d_transparent.gif/content/dam/gaming/en/products/g923-and-trueforce/g923-gallery/pc/g923-trueforce-sim-racing-wheel-pc-front-angle-gallery-1.png |
| Logitech G29 / G920 Driving Force | gear | $189.99 sale, $299.99 list | https://www.logitechg.com/en-us/shop/p/driving-force-racing-wheel | https://resource.logitechg.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_2.0/d_transparent.gif/content/dam/gaming/en/products/drivingforce/2025/gallery/g29-playstation-3qtr-angle-gallery-1.png |
| Thrustmaster T248 (wheel + 3 pedals) | hybrid gear/belt | $329.99 | https://www.thrustmaster.com/en-us/products/t248/ | https://www.thrustmaster.com/wp-content/uploads/2023/03/T248-800x800-1-768x768-1.webp |

Supporting reviews (affiliate sites, used only for the ranking): https://www.techradar.com/news/best-racing-wheel-logitech-vs-thrustmaster-vs-fanatec-vs-hori and https://simracingsetup.com/product-guides/best-budget-racing-wheel/

### Mid: entry direct drive, about $270–$700 (base alone, or base + wheel + pedals)
Pick this tier if you race every week: direct drive gives more detailed and faster feedback, and it will not fade the way belts and gears do.
| Product | Torque | Price (official) | Product page | Official image |
|---|---|---|---|---|
| Moza R5 Pro bundle (base + wheel + pedals) | 5.5 Nm | $369.00 | https://mozaracing.com/products/r5-pro-bundle | https://cdn.shopify.com/s/files/1/0937/0802/6176/files/moza_r5_pro_bundle_1.png?v=1785492988 |
| Moza R9 V3 (base only) | 9 Nm | $269.00 | https://mozaracing.com/products/r9-wheelbase | https://cdn.shopify.com/s/files/1/0937/0802/6176/files/R9_V3-1.webp?v=1754983260 |
| Fanatec CSL DD Ready2Race GT3 bundle (PC) | 5 Nm (8 Nm version also sold) | $694.99 (page also showed $839.96, likely the item-by-item total) | https://www.fanatec.com/us/en/p/sim-racing-bundles/r2r_csl_dd_qr2_gt3_5nm_us/csl-dd-qr2-ready2race-gt3-bundle-for-pc-5-nm-us | https://assets.fanatec.com/image/upload/v1790873747/products/Bundles/ready2race/R2R_CSL_DD_QR2_GT3_5NM/R2R_CSL_DD_QR2_GT3_5NM-01C.png |
| Logitech G RS50 System (base + wheel) | 8 Nm | $449.99 (page also showed $539.99 / $599.99) | https://www.logitechg.com/en-us/shop/p/rs50-system | https://resource.logitechg.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_2.0/d_transparent.gif/content/dam/gaming/en/products/rs50-system-pdp/2026-update/pc/rs50-system-top-front-angle-pc-gallery-1.png |

Pedals for this tier (load cell brake):
| Product | Price (official) | Product page | Official image |
|---|---|---|---|
| Fanatec CSL Pedals LC | $239.98 | https://www.fanatec.com/us/en/p/pedals/csl_p_lc/csl_pedals_lc | https://res.cloudinary.com/fanatec-pwa/image/upload/c_fill%2Cg_auto%2Cq_auto%2Cw_96/products/Pedals/CSL_P_LC/CSL_P_LC-01.png |
| Moza CRP2 load cell (throttle + brake) | $339.00 | https://mozaracing.com/products/crp2-pedals | https://cdn.shopify.com/s/files/1/0937/0802/6176/files/MOZA_CRP2_Load_Cell_Pedals.webp?v=1783650770 |
| Moza SRP2 (budget, cheaper option) | $149.00 | https://mozaracing.com/products/srp2-pedals | https://cdn.shopify.com/s/files/1/0937/0802/6176/files/moza_srp2_01.png?v=1788317092 |

Comparison source (affiliate): https://simracingsetup.com/product-guides/best-direct-drive-racing-wheel/

### High end: $640–$1,500+ for the base alone
Pick this tier only for a solid cockpit and serious practice time: strong, very detailed feedback that real-car drivers use.
| Product | Torque | Price | Product page | Official image |
|---|---|---|---|---|
| Moza R21 Ultra (base) | 21 Nm | $639.00 | https://mozaracing.com/products/r21-ultra | https://cdn.shopify.com/s/files/1/0937/0802/6176/files/R21U-Z.png?v=1755745888 |
| Fanatec ClubSport DD+ (base) | 18 Nm (title says 18; some reviews say 15) | $899.99 | https://www.fanatec.com/us/en/p/wheel-bases/cs_dd+_us/clubsport-dd-plus-us | https://res.cloudinary.com/fanatec-pwa/image/upload/c_fill%2Cg_auto%2Cq_auto%2Cw_96/products/Wheel-Bases/CS_DD-P/CS_DD-P-01.png |
| Simucube 2 Pro / Simucube 3 Pro (base) | 25 Nm (UNCONFIRMED) | store showed 901.32 / 1,486.80 — currency UNCONFIRMED (may be local currency, not USD) | https://simucube.com/products/simucube-2-pro, https://simucube.com/products/simucube-3-pro | https://cdn.shopify.com/s/files/1/1040/7208/5838/files/simucube-2-pro-01.webp?v=1793600427 , https://cdn.shopify.com/s/files/1/1040/7208/5838/files/SC3PRO-1_16159c0c-7318-4a1a-bb7d-efdade4b031f.webp?v=1780555958 |

High-end pedals:
- Heusinkveld Sprint: about $550–700 per reviews (https://simracingsetup.com/product-guides/best-high-end-sim-racing-pedals/). heusinkveld.com did not respond, so the official page and image are UNCONFIRMED.
- Simucube ActivePedal Pro: the store showed 1,682.40, currency UNCONFIRMED. https://simucube.com/products/simucube-activepedal-pro ; image https://cdn.shopify.com/s/files/1/1040/7208/5838/files/APP-1_d06222a5-b832-47d3-a0f0-772a69f5a938.webp?v=1780556005

Platform notes (for a short "works on" line): Moza R21 and Simucube are PC-only; Fanatec has Xbox and PS5-licensed models; iRacing itself is PC-only, so this matters only to readers who also race on console. Source: https://tech-insider.org/logitech-g-pro-vs-fanatec-gt-dd-pro-vs-moza-r9-v3-2026/

### What to upgrade first, in order
1. **A rigid mount** (wheel stand, desk clamp that doesn't flex, or a cockpit). If the wheel or pedals move, nothing else you buy works properly, and flex gets worse as torque goes up. Source: Fanatec, "In what order should you upgrade your sim racing equipment?" https://www.fanatec.com/us/en/explorer/products/cockpit/in-what-order-should-you-upgrade-your-sim-racing-equipment/
2. **Load cell brake pedal.** It is the biggest gain in lap-to-lap consistency, because you brake by pressure (muscle memory) instead of pedal travel. Sources: the same Fanatec article; Moza https://mozaracing.com/blogs/blog/sim-racing-hardware-for-the-long-run-what-to-look-for-beyond-entry-level-wheels-1
3. **Direct drive wheel base.** It gives clearer grip feedback and quicker catches, but only pays off once the mount and pedals are solid. Same sources.
4. **Display: field of view first, then screen size or VR.** Correct FOV (or triples/VR) improves judging corners and gaps. This one is my ordering; the sources above stop at the base, so it is UNCONFIRMED as a "4th". iRacing says VR needs the Recommended spec (https://www.iracing.com/system-requirements/).

---

## 2. Car specs for the 81 cars in data.js
Keyed by car id. Fields:
- `hp`: peak power in hp. Hybrids are shown at their combined race-trim figure. Many figures change with Balance of Performance (BoP).
- `kg`: minimum or race weight.
- `drive`: drivetrain.
- `cls`: class.
- `src`: where each value comes from:
  - `iRacing` = the car's page on iracing.com/cars/<slug>/. These pages are prose only and have no spec table, so I pulled the figure from the text.
  - `wiki` = the community iRacing fandom wiki car infobox, e.g. https://iracing.fandom.com/wiki/Porsche_911_GT3_R_(992).
  - `UNCONFIRMED` = no source found; general knowledge, so verify before use.

Caveat: the wiki has some inconsistent values. Wherever iRacing's own page gave a figure, I used it instead of the wiki's.

```js
const SPECS={
  amg3:{hp:550,kg:1285,drive:'RWD front-engine',cls:'GT3',src:'hp:iRacing kg:wiki'},
  bmw3:{hp:590,kg:null,drive:'RWD front-engine',cls:'GT3',src:'hp:iRacing kg:UNCONFIRMED (wiki gives 1430 kg and 2833 lb, which disagree)'},
  mus3:{hp:500,kg:1300,drive:'RWD front-engine',cls:'GT3',src:'hp:UNCONFIRMED kg:UNCONFIRMED'},
  fer3:{hp:600,kg:1350,drive:'RWD mid-engine',cls:'GT3',src:'hp:iRacing kg:wiki'},
  por3:{hp:565,kg:1250,drive:'RWD rear-engine',cls:'GT3',src:'hp:wiki kg:wiki'},
  mcl3:{hp:710,kg:1283,drive:'RWD mid-engine',cls:'GT3',src:'hp:wiki kg:wiki'},
  cor3:{hp:500,kg:1300,drive:'RWD mid-engine',cls:'GT3',src:'hp:UNCONFIRMED kg:UNCONFIRMED'},
  ast3:{hp:600,kg:1330,drive:'RWD front-engine',cls:'GT3',src:'hp:iRacing kg:wiki'},
  aud3:{hp:585,kg:1235,drive:'RWD mid-engine',cls:'GT3',src:'hp:wiki kg:wiki'},
  acu3:{hp:520,kg:1320,drive:'RWD mid-engine',cls:'GT3',src:'hp:iRacing kg:wiki'},
  lam3:{hp:525,kg:1300,drive:'RWD mid-engine',cls:'GT3',src:'hp:iRacing kg:UNCONFIRMED'},
  mus4:{hp:500,kg:1470,drive:'RWD front-engine',cls:'GT4',src:'hp:wiki kg:wiki'},
  amg4:{hp:544,kg:1390,drive:'RWD front-engine',cls:'GT4',src:'hp:iRacing kg:wiki'},
  bmw4:{hp:530,kg:1532,drive:'RWD front-engine',cls:'GT4',src:'hp:iRacing kg:wiki'},
  ast4:{hp:470,kg:1450,drive:'RWD front-engine',cls:'GT4',src:'hp:UNCONFIRMED kg:UNCONFIRMED'},
  por4:{hp:425,kg:1320,drive:'RWD mid-engine',cls:'GT4',src:'hp:iRacing kg:wiki'},
  mcl4:{hp:450,kg:1300,drive:'RWD mid-engine',cls:'GT4',src:'hp:UNCONFIRMED kg:UNCONFIRMED'},
  p963:{hp:670,kg:1030,drive:'RWD hybrid',cls:'GTP (LMDh)',src:'hp:iRacing kg:iRacing'},
  bmwh:{hp:640,kg:1030,drive:'RWD hybrid',cls:'GTP (LMDh)',src:'hp:iRacing kg:wiki'},
  f499:{hp:671,kg:1120,drive:'RWD + front-axle hybrid (AWD above 190 km/h)',cls:'GTP (LMH)',src:'hp:iRacing kg:iRacing'},
  valk:{hp:670,kg:1016,drive:'RWD',cls:'GTP (LMH)',src:'hp:iRacing kg:wiki'},
  cadg:{hp:670,kg:1030,drive:'RWD hybrid',cls:'GTP (LMDh)',src:'hp:wiki kg:wiki'},
  acug:{hp:670,kg:1030,drive:'RWD hybrid',cls:'GTP (LMDh)',src:'hp:iRacing kg:iRacing'},
  lmp2:{hp:600,kg:930,drive:'RWD mid-engine',cls:'LMP2',src:'hp:UNCONFIRMED kg:UNCONFIRMED'},
  lmp3:{hp:460,kg:950,drive:'RWD mid-engine',cls:'LMP3',src:'hp:wiki kg:wiki'},
  sr10:{hp:431,kg:725,drive:'RWD mid-engine',cls:'Prototype (Radical)',src:'hp:wiki kg:iRacing'},
  hpd:{hp:480,kg:825,drive:'RWD rear-engine',cls:'LMP2 (legacy)',src:'hp:iRacing kg:wiki'},
  pcup:{hp:512,kg:1300,drive:'RWD rear-engine',cls:'Cup (one-make)',src:'hp:iRacing kg:wiki'},
  fchl:{hp:700,kg:1330,drive:'RWD mid-engine',cls:'Cup (one-make)',src:'hp:wiki kg:wiki'},
  misr:{hp:1088,kg:1500,drive:'AWD',cls:'Electric GT',src:'hp:wiki kg:wiki'},
  elan:{hp:350,kg:1265,drive:'FWD front-engine',cls:'TCR',src:'hp:iRacing kg:UNCONFIRMED'},
  velo:{hp:350,kg:1265,drive:'FWD front-engine',cls:'TCR',src:'hp:UNCONFIRMED kg:UNCONFIRMED'},
  audt:{hp:340,kg:1300,drive:'FWD front-engine',cls:'TCR',src:'hp:wiki kg:wiki'},
  civt:{hp:340,kg:1265,drive:'FWD front-engine',cls:'TCR',src:'hp:iRacing kg:UNCONFIRMED'},
  clio:{hp:200,kg:1030,drive:'FWD front-engine',cls:'Cup (one-make)',src:'hp:wiki kg:iRacing'},
  c420:{hp:210,kg:635,drive:'RWD front-engine',cls:'Club sports car',src:'hp:iRacing kg:iRacing'},
  caca:{hp:130,kg:635,drive:'RWD front-engine',cls:'Club sports car',src:'hp:iRacing kg:wiki'},
  scam:{hp:600,kg:1340,drive:'RWD front-engine',cls:'Supercars Gen3',src:'hp:wiki kg:wiki'},
  smus:{hp:600,kg:1340,drive:'RWD front-engine',cls:'Supercars Gen3',src:'hp:wiki kg:wiki'},
  sccr:{hp:550,kg:1300,drive:'RWD front-engine',cls:'Stock Car Pro',src:'hp:iRacing kg:UNCONFIRMED'},
  scco:{hp:550,kg:1300,drive:'RWD front-engine',cls:'Stock Car Pro',src:'hp:iRacing kg:UNCONFIRMED'},
  euro:{hp:400,kg:1330,drive:'RWD front-engine',cls:'Euro NASCAR',src:'hp:iRacing kg:wiki'},
  old1:{hp:510,kg:1260,drive:'RWD rear-engine',cls:'Cup (one-make)',src:'hp:wiki kg:wiki'},
  fgte:{hp:530,kg:1245,drive:'RWD mid-engine',cls:'GTE',src:'hp:iRacing kg:wiki'},
  f488:{hp:490,kg:1260,drive:'RWD mid-engine',cls:'GTE',src:'hp:iRacing kg:wiki'},
  m8:{hp:500,kg:1197,drive:'RWD front-engine',cls:'GTE',src:'hp:iRacing kg:wiki'},
  c8r:{hp:500,kg:1245,drive:'RWD mid-engine',cls:'GTE',src:'hp:iRacing kg:UNCONFIRMED'},
  rsr:{hp:510,kg:1235,drive:'RWD mid-engine',cls:'GTE',src:'hp:iRacing kg:wiki'},
  dbr9:{hp:608,kg:1170,drive:'RWD front-engine',cls:'GT1',src:'hp:wiki kg:wiki'},
  c6r:{hp:590,kg:1100,drive:'RWD front-engine',cls:'GT1',src:'hp:iRacing kg:wiki'},
  fgt2:{hp:null,kg:1237,drive:'RWD mid-engine',cls:'GT2/GT3 (classic)',src:'kg:wiki'},
  nzxt:{hp:806,kg:953,drive:'RWD mid-engine',cls:'IMSA GTP (1980s)',src:'hp:wiki kg:wiki'},
  a90:{hp:710,kg:1206,drive:'AWD front-engine',cls:'IMSA GTO (1980s)',src:'hp:wiki kg:wiki'},
  fr5:{hp:325,kg:1633,drive:'RWD front-engine',cls:'Club sports car',src:'hp:iRacing kg:wiki'},
  ruf:{hp:500,kg:1202,drive:'RWD rear-engine',cls:'Club sports car',src:'hp:wiki kg:wiki (Track variant; RWD/AWD variants 685 hp wiki, 730 hp on iRacing page)'},
  m2:{hp:313,kg:1575,drive:'RWD front-engine',cls:'Cup (one-make)',src:'hp:iRacing kg:wiki'},
  mx5:{hp:155,kg:892,drive:'RWD front-engine',cls:'Cup (one-make)',src:'hp:wiki kg:wiki'},
  gr86:{hp:228,kg:1270,drive:'RWD front-engine',cls:'Cup (one-make)',src:'hp:UNCONFIRMED kg:UNCONFIRMED'},
  srf:{hp:105,kg:758,drive:'RWD mid-engine',cls:'Spec racer',src:'hp:iRacing kg:wiki'},
  sr8:{hp:380,kg:650,drive:'RWD mid-engine',cls:'Prototype (Radical)',src:'hp:iRacing kg:wiki'},
  cts:{hp:460,kg:1452,drive:'RWD front-engine',cls:'Club sports car',src:'hp:iRacing kg:wiki'},
  kia:{hp:380,kg:1361,drive:'FWD front-engine',cls:'Touring car',src:'hp:wiki kg:wiki'},
  lgd:{hp:122,kg:500,drive:'RWD front-engine',cls:'Legends',src:'hp:iRacing kg:wiki'},
  m10c:{hp:172,kg:1179,drive:'RWD front-engine',cls:'Cup (one-make)',src:'hp:wiki kg:wiki'},
  m10r:{hp:172,kg:1179,drive:'RWD front-engine',cls:'Cup (one-make)',src:'hp:wiki kg:wiki'},
  sstk:{hp:375,kg:1542,drive:'RWD front-engine',cls:'Street stock',src:'hp:wiki kg:wiki'},
  sf23:{hp:550,kg:670,drive:'RWD mid-engine',cls:'Super Formula',src:'hp:iRacing kg:wiki'},
  sfl:{hp:275,kg:584,drive:'RWD mid-engine',cls:'Super Formula Lights',src:'hp:iRacing kg:wiki'},
  f3:{hp:240,kg:565,drive:'RWD mid-engine',cls:'F3',src:'hp:UNCONFIRMED kg:UNCONFIRMED'},
  nxt:{hp:450,kg:644,drive:'RWD mid-engine',cls:'Indy NXT',src:'hp:wiki kg:wiki'},
  ir18:{hp:700,kg:735,drive:'RWD mid-engine',cls:'IndyCar',src:'hp:iRacing kg:wiki'},
  ir01:{hp:900,kg:600,drive:'RWD mid-engine',cls:'F1-style (fictional)',src:'hp:iRacing kg:iRacing'},
  w13:{hp:1070,kg:795,drive:'RWD mid-engine',cls:'F1',src:'hp:wiki kg:wiki'},
  f4:{hp:160,kg:570,drive:'RWD mid-engine',cls:'F4',src:'hp:UNCONFIRMED kg:UNCONFIRMED'},
  usf:{hp:175,kg:520,drive:'RWD mid-engine',cls:'USF 2000',src:'hp:iRacing kg:UNCONFIRMED'},
  skip:{hp:150,kg:567,drive:'RWD mid-engine',cls:'Formula 2000',src:'hp:iRacing kg:wiki'},
  l49:{hp:406,kg:530,drive:'RWD mid-engine',cls:'Classic F1',src:'hp:wiki kg:wiki'},
  l79:{hp:475,kg:575,drive:'RWD mid-engine',cls:'Classic F1',src:'hp:wiki kg:wiki'},
  veex:{hp:85,kg:374,drive:'RWD rear-engine',cls:'Formula Vee',src:'hp:wiki kg:wiki'},
  ff16:{hp:116,kg:504,drive:'RWD mid-engine',cls:'Formula Ford',src:'hp:wiki kg:wiki'},
  vee:{hp:null,kg:null,drive:'RWD rear-engine',cls:'Formula Vee',src:'UNCONFIRMED'},
};
```

## 3. Track facts for all 154 tracks (91 on the site plus 63 new)
Keyed by the name used in TRACKS. Fields:
- `km`: length of the **longest** layout, converted from the wiki's miles.
- `corners`: the range across layouts.
- `type`: road, street, oval, short oval, superspeedway, dirt oval, dirt road, rallycross or hillclimb. For mixed venues it is the main layout.
- `layouts`: number of layouts.

Source: the community fandom wiki track infoboxes (https://iracing.fandom.com/wiki/Tracks). It agrees with iRacing's published layout counts where I checked (Paul Ricard has 10 layouts, matching the 2027 S1 page). Values marked UNCONFIRMED have no source.

```js
const TRACK_FACTS={
  "Adelaide":{km:3.24,corners:"14",type:'street',layouts:1,src:'wiki'},
  "Algarve":{km:4.68,corners:"15-16",type:'road',layouts:4,src:'wiki'},
  "Mexico City":{km:4.3,corners:"4-19",type:'road',layouts:7,src:'wiki'},
  "Mugello":{km:5.25,corners:"7-15",type:'road',layouts:2,src:'wiki'},
  "Imola":{km:4.94,corners:"17-22",type:'road',layouts:2,src:'wiki'},
  "Interlagos":{km:4.31,corners:"15-16",type:'road',layouts:2,src:'wiki'},
  "Monza":{km:10.0,corners:"4-15",type:'road',layouts:9,src:'wiki'},
  "Barber":{km:3.83,corners:"16",type:'road',layouts:1,src:'wiki'},
  "Brands Hatch":{km:3.91,corners:"6-9",type:'road',layouts:2,src:'wiki'},
  "Bristol":{km:0.86,corners:"4",type:'short oval',layouts:2,src:'wiki'},
  "Cadwell Park":{km:3.51,corners:"8-18",type:'road',layouts:4,src:'wiki'},
  "CTMP (Mosport)":{km:3.96,corners:"10",type:'road',layouts:1,src:'wiki'},
  "Charlotte":{km:3.89,corners:"4-17",type:'oval',layouts:8,src:'wiki'},
  "Chicago Street":{km:3.44,corners:"12",type:'street',layouts:2,src:'wiki'},
  "Barcelona":{km:4.73,corners:"7-16",type:'road',layouts:5,src:'wiki'},
  "Lédenon":{km:3.15,corners:"15",type:'road',layouts:1,src:'wiki'},
  "Magny-Cours":{km:4.41,corners:"17",type:'road',layouts:1,src:'wiki'},
  "Spa":{km:7.0,corners:"19-21",type:'road',layouts:7,src:'wiki'},
  "Le Mans":{km:13.63,corners:"14-33",type:'road',layouts:3,src:'wiki'},
  "Montréal":{km:4.36,corners:"14",type:'road',layouts:1,src:'wiki'},
  "COTA":{km:5.51,corners:"6-20",type:'road',layouts:4,src:'wiki'},
  "Zandvoort":{km:4.32,corners:"6-14",type:'road',layouts:9,src:'wiki'},
  "Zolder":{km:4.01,corners:"10",type:'road',layouts:2,src:'wiki'},
  "Jerez":{km:4.43,corners:"13-15",type:'road',layouts:2,src:'wiki'},
  "Navarra":{km:3.93,corners:"5-15",type:'road',layouts:3,src:'wiki'},
  "Daytona":{km:5.74,corners:"4-14",type:'superspeedway',layouts:9,src:'wiki'},
  "Belle Isle":{km:3.8,corners:"14",type:'street',layouts:1,src:'wiki'},
  "Donington":{km:4.02,corners:"10-12",type:'road',layouts:2,src:'wiki'},
  "Dover":{km:1.61,corners:"4",type:'oval',layouts:1,src:'wiki'},
  "Atlanta (EchoPark)":{km:4.1,corners:"4-12",type:'superspeedway',layouts:4,src:'wiki'},
  "Fuji":{km:4.55,corners:"14-16",type:'road',layouts:2,src:'wiki'},
  "Hockenheim":{km:4.57,corners:"7-21",type:'road',layouts:10,src:'wiki'},
  "Homestead":{km:3.7,corners:"4-14",type:'oval',layouts:4,src:'wiki'},
  "Hungaroring":{km:4.38,corners:"14",type:'road',layouts:1,src:'wiki'},
  "Indianapolis":{km:4.22,corners:"4-16",type:'superspeedway',layouts:7,src:'wiki'},
  "Iowa":{km:2.09,corners:"4-8",type:'short oval',layouts:5,src:'wiki'},
  "Knockhill":{km:2.09,corners:"3-10",type:'road',layouts:5,src:'wiki'},
  "Phoenix (legacy)":{km:2.43,corners:"4-13",type:'oval',layouts:2,src:'wiki'},
  "Lime Rock":{km:2.48,corners:"7-11",type:'road',layouts:5,src:'wiki'},
  "Long Beach":{km:3.17,corners:"11",type:'street',layouts:1,src:'wiki'},
  "Miami":{km:5.41,corners:"13-19",type:'street',layouts:5,src:'wiki'},
  "Mid-Ohio":{km:3.86,corners:"2-15",type:'road',layouts:5,src:'wiki'},
  "Misano":{km:4.2,corners:"16",type:'road',layouts:5,src:'wiki'},
  "Motegi":{km:4.8,corners:"4-14",type:'road',layouts:4,src:'wiki'},
  "Aragón":{km:5.34,corners:"12-18",type:'road',layouts:7,src:'wiki'},
  "Oschersleben":{km:3.7,corners:"8-14",type:'road',layouts:4,src:'wiki'},
  "Bathurst":{km:6.21,corners:"23",type:'street',layouts:1,src:'wiki'},
  "New Hampshire":{km:2.56,corners:"4-14",type:'oval',layouts:5,src:'wiki'},
  "Nürburgring Combined":{km:25.94,corners:"164-170",type:'road',layouts:4,src:'wiki'},
  "Nürburgring GP":{km:5.15,corners:"7-16",type:'road',layouts:6,src:'wiki'},
  "Nordschleife":{km:20.82,corners:"154",type:'road',layouts:2,src:'wiki'},
  "Okayama":{km:3.72,corners:"7-11",type:'road',layouts:2,src:'wiki'},
  "Oran Park":{km:2.61,corners:"6-12",type:'road',layouts:6,src:'wiki'},
  "Oulton Park":{km:4.33,corners:"10-17",type:'road',layouts:8,src:'wiki'},
  "Oxford Plains":{km:0.6,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Phillip Island":{km:4.44,corners:"12",type:'road',layouts:1,src:'wiki'},
  "Pocono":{km:4.02,corners:"3",type:'superspeedway',layouts:1,src:'wiki'},
  "Portland":{km:3.16,corners:"9-12",type:'road',layouts:2,src:'wiki'},
  "Coronado":{km:5.47,corners:"16",type:'street',layouts:1,src:'wiki'},
  "Red Bull Ring":{km:4.32,corners:"5-10",type:'road',layouts:3,src:'wiki'},
  "Road America":{km:6.51,corners:"6-14",type:'road',layouts:4,src:'wiki'},
  "Road Atlanta":{km:4.09,corners:"10-14",type:'road',layouts:3,src:'wiki'},
  "Rockingham":{km:2.57,corners:"4-10",type:'oval',layouts:5,src:'wiki'},
  "Rudskogen":{km:3.25,corners:"14",type:'road',layouts:1,src:'wiki'},
  "Sachsenring":{km:3.67,corners:"13",type:'road',layouts:1,src:'wiki'},
  "Sandown":{km:3.11,corners:"13",type:'road',layouts:1,src:'wiki'},
  "Sebring":{km:5.95,corners:"9-17",type:'road',layouts:3,src:'wiki'},
  "The Bend":{km:7.77,corners:"7-35",type:'road',layouts:7,src:'wiki'},
  "Silverstone":{km:5.89,corners:"6-19",type:'road',layouts:3,src:'wiki; km UNCONFIRMED (wiki length cut off; 5.89 = GP layout)'},
  "Snetterton":{km:4.78,corners:"6-13",type:'road',layouts:3,src:'wiki'},
  "Sonoma":{km:4.07,corners:"12",type:'road',layouts:9,src:'wiki'},
  "St. Petersburg":{km:2.9,corners:"14",type:'street',layouts:1,src:'wiki'},
  "Summit Point":{km:3.19,corners:"7-10",type:'road',layouts:6,src:'wiki'},
  "Suzuka":{km:5.82,corners:"9-17",type:'road',layouts:5,src:'wiki'},
  "Texas":{km:2.41,corners:"4",type:'oval',layouts:2,src:'wiki'},
  "Thompson":{km:1.01,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Thruxton":{km:3.79,corners:"13",type:'road',layouts:1,src:'wiki'},
  "Tsukuba":{km:2.05,corners:"4-11",type:'road',layouts:7,src:'wiki; km UNCONFIRMED (wiki length cut off; 2.05 = 2000 Full)'},
  "VIR":{km:6.55,corners:"10-23",type:'road',layouts:5,src:'wiki'},
  "Watkins Glen":{km:5.55,corners:"7-11",type:'road',layouts:4,src:'wiki'},
  "Laguna Seca":{km:3.6,corners:"11",type:'road',layouts:1,src:'wiki'},
  "Willow Springs":{km:4.02,corners:"9",type:'road',layouts:1,src:'wiki'},
  "Winton":{km:3.0,corners:"10-12",type:'road',layouts:2,src:'wiki'},
  "Paul Ricard":{km:5.84,corners:"7-15",type:'road',layouts:10,src:'wiki'},
  "Auto Club":{km:4.51,corners:"4-21",type:'oval',layouts:4,src:'wiki'},
  "Kentucky":{km:2.41,corners:"4",type:'oval',layouts:1,src:'wiki'},
  "Milwaukee Mile":{km:1.63,corners:"4-10",type:'oval',layouts:2,src:'wiki'},
  "Gateway":{km:2.57,corners:"4-10",type:'oval',layouts:2,src:'wiki'},
  "Phoenix":{km:1.64,corners:"4",type:'oval',layouts:2,src:'wiki'},
  "iRacing Superspeedway":{km:4.83,corners:"4",type:'superspeedway',layouts:1,src:'wiki'},
  "Silverstone 2008 (legacy)":{km:5.14,corners:"6-17",type:'road',layouts:5,src:'wiki'},
  "Winchester":{km:0.8,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Huset's":{km:0.61,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Oswego":{km:1.01,corners:"4",type:'short oval',layouts:2,src:'wiki'},
  "Millbridge":{km:0.27,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Slinger":{km:0.45,corners:"4",type:'short oval',layouts:2,src:'wiki'},
  "Kern":{km:0.8,corners:"4",type:'short oval',layouts:2,src:'wiki'},
  "Lincoln Speedway":{km:0.6,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Lucas Oil Speedway":{km:1.83,corners:"4-10",type:'dirt oval',layouts:2,src:'wiki'},
  "Port Royal":{km:0.87,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "I-55":{km:0.54,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "LA Coliseum":{km:0.4,corners:"4",type:'short oval',layouts:1,src:'UNCONFIRMED'},
  "Bark River":{km:2.41,corners:"12",type:'dirt road',layouts:1,src:'wiki'},
  "Cedar Lake":{km:0.6,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Crandon":{km:2.49,corners:"4-8",type:'dirt road',layouts:2,src:'wiki'},
  "Fairbury":{km:0.45,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Hickory":{km:0.58,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Lånkebanen (Hell RX)":{km:1.08,corners:"7-8",type:'rallycross',layouts:5,src:'wiki'},
  "Mount Washington":{km:12.23,corners:"138",type:'hillclimb',layouts:2,src:'wiki'},
  "Nashville Fairgrounds":{km:0.96,corners:"4",type:'short oval',layouts:2,src:'wiki'},
  "Nashville Superspeedway":{km:2.14,corners:"4",type:'oval',layouts:1,src:'wiki'},
  "North Wilkesboro":{km:1.01,corners:"4",type:'short oval',layouts:2,src:'wiki'},
  "Texas 2009 (legacy)":{km:5.51,corners:"4-10",type:'oval',layouts:6,src:'wiki'},
  "Weedsport":{km:0.6,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Lernerville":{km:0.64,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Firebird":{km:1.13,corners:"5",type:'dirt road',layouts:1,src:'wiki'},
  "Wild West":{km:1.45,corners:"4",type:'dirt road',layouts:1,src:'wiki'},
  "Chili Bowl":{km:0.64,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Kokomo":{km:0.47,corners:"4",type:'dirt oval',layouts:2,src:'wiki'},
  "Eldora":{km:0.8,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Knoxville":{km:0.9,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Myrtle Beach":{km:0.9,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Southern National":{km:0.64,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Williams Grove":{km:0.8,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Talladega":{km:4.28,corners:"4",type:'superspeedway',layouts:1,src:'wiki'},
  "The Bullring":{km:0.61,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Volusia":{km:0.8,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Limaland":{km:0.48,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Michigan":{km:3.22,corners:"4",type:'superspeedway',layouts:1,src:'wiki'},
  "Lanier (dirt)":{km:0.6,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "South Boston":{km:0.64,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Charlotte Dirt Track":{km:0.71,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Kansas":{km:3.81,corners:"4-6",type:'oval',layouts:3,src:'wiki'},
  "Indianapolis Raceway Park":{km:1.1,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Darlington":{km:2.2,corners:"4",type:'oval',layouts:1,src:'wiki'},
  "New Smyrna":{km:0.77,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Richmond":{km:1.21,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Las Vegas":{km:3.54,corners:"4-12",type:'oval',layouts:6,src:'wiki'},
  "Martinsville":{km:0.85,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Concord":{km:0.72,corners:"3",type:'short oval',layouts:1,src:'wiki'},
  "Chicagoland":{km:2.45,corners:"4",type:'oval',layouts:1,src:'wiki'},
  "Stafford":{km:0.8,corners:"4",type:'short oval',layouts:2,src:'wiki'},
  "Lanier":{km:0.6,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "USA International":{km:1.21,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Irwindale":{km:0.8,corners:"4",type:'short oval',layouts:5,src:'wiki'},
  "Langley":{km:0.64,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "Five Flags":{km:0.8,corners:"4",type:'short oval',layouts:1,src:'wiki'},
  "USA International (dirt)":{km:1.21,corners:"4",type:'dirt oval',layouts:1,src:'wiki'},
  "Daytona Rallycross":{km:1.38,corners:"8-9",type:'rallycross',layouts:4,src:'wiki'},
  "Centripetal Circuit":{km:0.2,corners:"1",type:'short oval',layouts:1,src:'wiki'},
  "Pocono 2009 (legacy)":{km:4.02,corners:"3-13",type:'superspeedway',layouts:5,src:'wiki'},
  "Michigan 2009 (legacy)":{km:3.22,corners:"4",type:'superspeedway',layouts:1,src:'wiki'},
  "New Jersey Motorsports Park":{km:3.62,corners:"14-18",type:'road',layouts:4,src:'wiki'},
  "Kentucky 2011 (legacy)":{km:2.41,corners:"4",type:'oval',layouts:2,src:'wiki'},
};
```

## 4. Series race frequency and race length (2027 S1)
Rebuilt from the official PDF on 11 Dec 2026: CONFIRMED (PDF), all 139 series. Keyed by RAW series name; the Fixed twin of an `OF` line is "<RAW name> - Fixed" (two keys differ from my 10 Dec block: "iRacing Porsche Cup by CONSPIT - Fixed" and "Formula C - Dallara F3 Series - by Thrustmaster - Fixed").
- `every`: the PDF's frequency text. `length`: the most common race length. `perWeek`: only when the length varies by week; index 0 = RAW week 1 (blank = no race that week). For the two Winter series it is the PDF's own 14 weeks; the three 13-week series have 13 entries.
- `min`, `split`, `drops`: "Min entries for official", "Split at", "Drops". `rules`: the incident rule text.
- Lengths are as printed: "35 laps", "120 mins". Heat-race series print "H:8L C:10L F:30L" (laps of heat, consolation, feature); show them as "Heat 8, consolation 10, feature 30 laps".
- Against my 10 Dec block (from iracinghub): all 139 `every` strings and all most-common lengths were identical. New: the 12 heat-race series (length was empty), per-week lengths, min/split/drops and incident rules.

```js
const RACE_TIMES={
  "Mini Stock Rookie Series":{every:"Races every 30 minutes at :15 and :45",length:"35 laps",perWeek:["15 laps", "35 laps", "35 laps", "35 laps", "35 laps", "35 laps", "35 laps", "35 laps", "35 laps", "15 laps", "35 laps", "35 laps"],min:6,split:14,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Rookie Legends Cup by Simshop":{every:"Races every 30 minutes",length:"40 laps",perWeek:["40 laps", "30 laps", "40 laps", "30 laps", "30 laps", "40 laps", "40 laps", "30 laps", "40 laps", "40 laps", "40 laps", "30 laps"],min:6,split:14,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Rookie Street Stock Series by Fanatec - Fixed":{every:"Races every 30 minutes",length:"40 laps",perWeek:["20 laps", "40 laps", "40 laps", "40 laps", "40 laps", "40 laps", "40 laps", "40 laps", "40 laps", "20 laps", "40 laps", "40 laps"],min:6,split:14,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "ARCA Menards Series - Fixed":{every:"Races hourly at :45 past",length:"40 laps",perWeek:["40 laps", "25 laps", "50 laps", "15 laps", "35 laps", "55 laps", "40 laps", "40 laps", "20 laps", "10 laps", "40 laps", "35 laps"],min:8,split:24,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "CARS Tour Late Model Stocks - Fixed":{every:"Races at 15 past every 2 hours",length:"60 laps",perWeek:["60 laps", "55 laps", "65 laps", "60 laps", "60 laps", "65 laps", "60 laps", "65 laps", "55 laps", "60 laps", "65 laps", "65 laps"],min:6,split:16,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Draft Master Challenge by Simagic":{every:"Races every hour on the hour",length:"16 laps",perWeek:["16 laps", "16 laps", "16 laps", "16 laps", "16 laps", "16 laps", "18 laps", "18 laps", "18 laps", "18 laps", "18 laps", "18 laps"],min:6,split:26,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Jr Open Wheel Oval Challenge":{every:"Races every hour at :45",length:"65 laps",perWeek:["60 laps", "30 laps", "65 laps", "25 laps", "65 laps", "40 laps", "30 laps", "25 laps", "65 laps", "65 laps", "40 laps", "30 laps"],min:6,split:16,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "SK Modified Series - Fixed":{every:"Races every 2 hours on the hour",length:"40 laps",min:6,split:16,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "SK Modified Weekly Series":{every:"Races every 2 hours on the hour",length:"40 laps",min:6,split:16,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "SRX Series - Fixed":{every:"Every hour on the :30",length:"30 laps",perWeek:["45 laps", "30 laps", "60 laps", "10 laps", "50 laps", "30 laps", "40 laps", "50 laps", "12 laps", "30 laps", "50 laps", "55 laps"],min:6,split:16,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "CARS Tour Late Model Stocks":{every:"Races at 15 past every 2 hours",length:"95 laps",perWeek:["95 laps", "90 laps", "100 laps", "95 laps", "95 laps", "100 laps", "95 laps", "100 laps", "95 laps", "95 laps", "105 laps", "100 laps"],min:6,split:18,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Indy NXT Oval Series - Fixed":{every:"Races every hour at :30",length:"55 laps",perWeek:["40 laps", "75 laps", "55 laps", "100 laps", "80 laps", "55 laps", "65 laps", "55 laps", "45 laps", "100 laps", "70 laps", "100 laps"],min:6,split:24,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Legends Cup":{every:"Races hourly at the top of the hour",length:"40 laps",perWeek:["25 laps", "10 laps", "40 laps", "40 laps", "40 laps", "30 laps", "35 laps", "15 laps", "35 laps", "40 laps", "40 laps", "30 laps"],min:6,split:18,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "NASCAR Class C Series - Fixed":{every:"Races every hour at :15 past",length:"40 laps",perWeek:["42 laps", "25 laps", "50 laps", "15 laps", "30 laps", "40 laps", "55 laps", "40 laps", "40 laps", "25 laps", "40 laps", "17 laps"],min:8,split:24,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "NASCAR Gen 4 Cup Series - Fixed":{every:"Races every 2 hours at :30",length:"80 laps",perWeek:["80 laps", "60 laps", "75 laps", "80 laps", "22 laps", "100 laps", "80 laps", "50 laps", "100 laps", "80 laps", "80 laps", "85 laps"],min:6,split:30,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "NASCAR Gen 4 Grand National Series - Fixed":{every:"Races every 2 hours at :30",length:"50 laps",perWeek:["50 laps", "35 laps", "45 laps", "50 laps", "13 laps", "75 laps", "50 laps", "35 laps", "60 laps", "50 laps", "50 laps", "55 laps"],min:6,split:24,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "NASCAR Tour Modified Series":{every:"Races every 2 hours on the hour",length:"80 laps",perWeek:["85 laps", "70 laps", "100 laps", "80 laps", "85 laps", "80 laps", "75 laps", "75 laps", "80 laps", "50 laps", "80 laps", "75 laps"],min:6,split:20,drops:4,rules:"Penalty at 20 incidents, and every 10 after. No incident DQ."},
  "NASCAR Tour Modified Series - Fixed":{every:"Races every 2 hours on the hour",length:"80 laps",perWeek:["85 laps", "70 laps", "100 laps", "80 laps", "85 laps", "80 laps", "75 laps", "75 laps", "80 laps", "50 laps", "80 laps", "75 laps"],min:6,split:20,drops:4,rules:"Penalty at 20 incidents, and every 10 after. No incident DQ."},
  "Street Stock Series by Next Level Racing":{every:"Races on the hour every hour",length:"50 laps",perWeek:["50 laps", "50 laps", "50 laps", "25 laps", "50 laps", "50 laps", "15 laps", "30 laps", "50 laps", "50 laps", "50 laps", "50 laps"],min:6,split:22,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Super Late Model Series":{every:"Races every 2 hours at :15 past",length:"85 laps",perWeek:["85 laps", "85 laps", "65 laps", "85 laps", "85 laps", "85 laps", "85 laps", "85 laps", "85 laps", "85 laps", "65 laps", "85 laps"],min:6,split:20,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Super Late Model Series - Fixed":{every:"Races every 2 hours at :15 past",length:"65 laps",perWeek:["65 laps", "65 laps", "45 laps", "65 laps", "65 laps", "65 laps", "65 laps", "65 laps", "65 laps", "65 laps", "45 laps", "65 laps"],min:6,split:20,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Winter iRacing NASCAR 87 Series":{every:"Thursday 2 and 19 GMT, Sat 2 GMT, and Sun 15 GMT",length:"200 laps",perWeek:["100 laps", "200 laps", "94 laps", "183 laps", "250 laps", "100 laps", "246 laps", "200 laps", "250 laps", "167 laps", "250 laps", "134 laps", "200 laps", "200 laps"],min:8,split:40,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Winter iRacing NASCAR Gen 4 Cup Series":{every:"21 GMT Wed, 2 GMT Fri, 10 and 17 GMT Sat, 2 GMT Mon",length:"134 laps",perWeek:["100 laps", "156 laps", "94 laps", "183 laps", "134 laps", "134 laps", "167 laps", "200 laps", "250 laps", "167 laps", "250 laps", "134 laps", "125 laps", "200 laps"],min:8,split:40,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "INDYCAR Series - Oval - Fixed":{every:"Races every hour at :15 past",length:"75 laps",perWeek:["75 laps", "45 laps", "75 laps", "130 laps", "75 laps", "115 laps", "75 laps", "50 laps", "80 laps", "85 laps", "60 laps", "100 laps"],min:8,split:26,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "NASCAR 1987 Legends Cup - Fixed":{every:"Races every 2 hours at the :30",length:"90 laps",perWeek:["90 laps", "125 laps", "90 laps", "90 laps", "50 laps", "90 laps", "20 laps", "90 laps", "100 laps", "50 laps", "90 laps", "90 laps"],min:6,split:26,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "NASCAR O'Reilly Auto Parts Series - Fixed":{every:"Races every odd 2 hours on the hour",length:"90 laps",perWeek:["90 laps", "25 laps", "80 laps", "100 laps", "150 laps", "65 laps", "90 laps", "55 laps", "100 laps", "60 laps", "90 laps", "29 laps"],min:8,split:26,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Silver Crown Cup":{every:"Races every 2 hours at :45",length:"80 laps",perWeek:["67 laps", "40 laps", "90 laps", "90 laps", "40 laps", "40 laps", "80 laps", "80 laps", "67 laps", "70 laps", "80 laps", "80 laps"],min:6,split:24,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Sprint Car Cup":{every:"Races every 2 hours on the hour",length:"40 laps",perWeek:["40 laps", "60 laps", "50 laps", "40 laps", "65 laps", "30 laps", "55 laps", "40 laps", "40 laps", "50 laps", "40 laps", "50 laps"],min:6,split:28,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "NASCAR Class A Series":{every:"Races every even 2 hours at :30 past",length:"100 laps",perWeek:["120 laps", "100 laps", "120 laps", "28 laps", "100 laps", "70 laps", "100 laps", "70 laps", "100 laps", "70 laps", "100 laps", "34 laps"],min:6,split:30,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "NASCAR Class A Series - Fixed":{every:"Races every even 2 hours on the hour",length:"50 laps",perWeek:["60 laps", "50 laps", "60 laps", "14 laps", "50 laps", "35 laps", "50 laps", "35 laps", "50 laps", "35 laps", "50 laps", "17 laps"],min:8,split:30,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "BMW M2 Cup by Vero Motion":{every:"Races every 30 minutes at :15 & :45",length:"12 mins",min:6,split:12,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Global Mazda MX-5 Cup by Fanatec":{every:"Races every 30 minutes at :00 & :30",length:"12 mins",min:6,split:12,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "BMW M Power Challenge":{every:"Races every hour at :15 past",length:"15 mins",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Caterham Academy Challenge":{every:"Races every hour at :00",length:"15 mins",min:6,split:24,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Clio Cup":{every:"Races every hour at :00",length:"15 mins",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Ford Mustang Challenge by Skip Barber":{every:"Races every hour at :45 past",length:"15 mins",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Global Sports Car Challenge by Fanatec":{every:"Races every hour at :30 past",length:"25 mins",perWeek:["25 mins", "25 mins", "25 mins", "4 laps", "25 mins", "25 mins", "35 mins", "25 mins", "25 mins", "25 mins", "25 mins", "25 mins"],min:6,split:25,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Legends Road Cup":{every:"Races every hour at :30 past",length:"15 mins",min:6,split:16,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Mission R Challenge":{every:"Races every 2 hours on the hour",length:"20 mins",min:6,split:25,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "NASCAR Euro Series":{every:"Races every hour at :15 after",length:"20 mins",perWeek:["20 mins", "20 mins", "20 mins", "20 mins", "20 mins", "20 mins", "20 mins", "3 laps", "20 mins", "20 mins", "20 mins", "20 mins"],min:6,split:30,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Production Car Challenge by Sim-Lab":{every:"Races every hour at :30 past",length:"25 mins",min:6,split:44,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Production Endurance Challenge":{every:"Races Friday at 19 GMT, Saturday at 7 GMT, Sunday at 18 GMT",length:"120 mins",min:6,split:60,drops:4,rules:"Penalty at 25 incidents, and every 10 after. No incident DQ."},
  "Rain Master Challenge by Podium 1 (rain very likely)":{every:"Races every hour at :15",length:"15 mins",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Spec Racer Ford Challenge":{every:"Races every hour at :45 past",length:"13 laps",perWeek:["13 laps", "12 laps", "13 laps", "10 laps", "20 laps", "13 laps", "19 laps", "29 laps", "19 laps", "10 laps", "22 laps", "12 laps"],min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "TCR Virtual Challenge":{every:"Races every 2 hours at :45",length:"20 mins",min:6,split:20,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "TCR Virtual Challenge - Fixed":{every:"Races every 2 hours at :45",length:"20 mins",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Toyota GR86 Cup by SIMAGIC":{every:"Races every 30 minutes at :15 and :45 past",length:"15 mins",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Track Day":{every:"Open Qualifier every hour at :15 after - Race every hour at :45 after",length:"25 mins",min:6,split:60,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Advanced Mazda MX-5 Cup by Heusinkveld":{every:"Races every hour at :15 past",length:"30 mins",min:6,split:26,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Caterham 420R Cup":{every:"Races every hour at :30",length:"20 mins",min:6,split:32,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Ferrari 296 Challenge":{every:"Races every hour at :15 after",length:"20 mins",min:6,split:30,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "GT Endurance Series by Simucube":{every:"Races Saturdays 9 and 19 GMT and Sundays 17 GMT",length:"180 mins",min:6,split:60,drops:4,rules:"Penalty every 25 incidents. DQ at 32 incidents."},
  "GT4 Falken Tyre Challenge":{every:"Races every 2 hours at :30 past",length:"20 mins",min:6,split:30,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "IMSA Michelin Pilot Challenge":{every:"Races every other Saturday at 4 & 15 GMT and Sunday at 0 GMT, 20 GMT",length:"120 mins",min:6,split:40,drops:2,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "IMSA Sportscar Endurance Challenge":{every:"Races every other Saturday at 4 & 15 GMT and Sunday at 0 GMT, 20 GMT",length:"120 mins",min:6,split:40,drops:2,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "IMSA Vintage Series":{every:"Races every 2 hours on the hour",length:"40 mins",perWeek:["40 mins", "40 mins", "40 mins", "60 mins", "40 mins", "40 mins", "40 mins", "40 mins", "40 mins", "60 mins", "40 mins", "40 mins"],min:6,split:55,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "iRacing Porsche Cup by CONSPIT - Fixed":{every:"Races every 2 hours at :45 past",length:"16 laps",perWeek:["3 laps", "16 laps", "13 laps", "14 laps", "17 laps", "16 laps", "16 laps", "19 laps", "15 laps", "16 laps", "16 laps", "9 laps"],min:6,split:25,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "iRacing Porsche Cup by CONSPIT":{every:"Races every 2 hours at :45 past",length:"16 laps",perWeek:["3 laps", "16 laps", "13 laps", "14 laps", "17 laps", "16 laps", "16 laps", "19 laps", "15 laps", "16 laps", "16 laps", "9 laps"],min:6,split:25,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "LMP3 Trophy":{every:"Races every 2 hours at :30 past",length:"20 mins",min:6,split:20,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Proto-GT Challenge":{every:"Races every 2 hours at :45 past",length:"30 mins",perWeek:["30 mins", "30 mins", "30 mins", "4 laps", "50 mins", "30 mins", "30 mins", "30 mins", "30 mins", "50 mins", "30 mins", "30 mins"],min:6,split:40,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Radical Esports Cup":{every:"Races every 2 hours on the hour",length:"15 laps",perWeek:["17 laps", "15 laps", "19 laps", "20 laps", "18 laps", "4 laps", "15 laps", "16 laps", "15 laps", "23 laps", "16 laps", "13 laps"],min:6,split:28,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Ring Meister by LVRY":{every:"Races on every hour on the hour | Qualifying every hour at :30",length:"3 laps",min:6,split:30,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Sports Car Challenge by Falken Tyre":{every:"Races every 2 hours at :30 past",length:"30 mins",min:6,split:40,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Stock Car Brasil":{every:"Races every 2 hours at :45",length:"20 mins",min:6,split:28,drops:4,rules:"Penalty at 17 incidents, and every 8 after. No incident DQ."},
  "Supercars Series":{every:"Races every 2 hours at :15 past",length:"26 laps",perWeek:["26 laps", "32 laps", "26 laps", "21 laps", "19 laps", "35 laps", "30 laps", "31 laps", "29 laps", "27 laps", "36 laps", "17 laps"],min:6,split:32,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Supercars Series - Australian Servers":{every:"Races every 2 hours at :15 past",length:"26 laps",perWeek:["26 laps", "32 laps", "26 laps", "21 laps", "19 laps", "35 laps", "30 laps", "31 laps", "29 laps", "27 laps", "36 laps", "17 laps"],min:6,split:32,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Global Endurance Tour":{every:"Races every other Saturday at 7, 18 GMT and Sunday at 14 GMT",length:"360 mins",min:10,split:50,drops:2,rules:"Penalty at 35 incidents, and every 10 after. DQ at 255 incidents."},
  "GT Sprint Series by Simucube":{every:"Races every 2 hours on the hour",length:"40 mins",min:6,split:30,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "GT3 Challenge Fixed by Fanatec":{every:"Races every 2 hours at :15 past",length:"20 mins",min:6,split:20,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "GT3 Regional Tour by SensitHaptics - Americas":{every:"Races every hour at :45 past",length:"20 mins",min:6,split:20,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "GT3 Regional Tour by SensitHaptics - Europe":{every:"Races every hour at :45 past",length:"20 mins",min:6,split:20,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "GT3 Regional Tour by SensitHaptics - Asia Pacific":{every:"Races every hour at :45 past",length:"20 mins",min:6,split:20,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "GTE Sprint Series":{every:"Races every 2 hours on the hour",length:"45 mins",perWeek:["45 mins", "60 mins", "45 mins", "45 mins", "45 mins", "45 mins", "45 mins", "60 mins", "45 mins", "45 mins", "45 mins", "45 mins"],min:6,split:30,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "IMSA Endurance Series":{every:"Races every other Saturday at 2, 7, 18 GMT and Sunday at 14 GMT",length:"160 mins",min:10,split:50,drops:2,rules:"Penalty at 25 incidents, and every 10 after. No incident DQ."},
  "LMP2 Challenge - Fixed":{every:"Races every 2 hours at :00",length:"20 mins",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Prototype Challenge - Fixed":{every:"Races every 2 hours at :00",length:"20 mins",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "IMSA iRacing Series - Fixed by GO Fast":{every:"Races every 2 hours at :45 past",length:"35 mins",min:10,split:50,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "IMSA iRacing Series by GO Fast":{every:"Races every 2 hours at :45 past",length:"45 mins",min:10,split:50,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Formula 1600 Rookie Series by Asetek Racing":{every:"Races every 30 minutes at :15 & :45",length:"12 mins",min:6,split:12,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Formula Vee Series":{every:"Races every 30 minutes at :00 & 30",length:"12 mins",min:6,split:12,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "FIA F4 Esports Regional Tour - America":{every:"Races every hour at :15",length:"15 mins",min:6,split:26,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "FIA F4 Esports Regional Tour - Asia Pacific":{every:"Races every hour at :30",length:"15 mins",min:6,split:26,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "FIA F4 Esports Regional Tour - Europe":{every:"Races every hour at :45",length:"15 mins",min:6,split:26,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "FIA Formula 4 Challenge - Fixed":{every:"Races every hour at :00",length:"15 mins",min:6,split:24,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Motorsport UK FF 1600 Trophy":{every:"Races every hour at :45",length:"20 mins",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Skip Barber Race Series":{every:"Races at every hour at :15",length:"15 laps",perWeek:["23 laps", "3 laps", "10 laps", "16 laps", "15 laps", "22 laps", "12 laps", "12 laps", "14 laps", "8 laps", "15 laps", "14 laps"],min:6,split:23,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "US Open Wheel D - USF 2000 Series - Fixed":{every:"Races every hour at :30",length:"13 laps",perWeek:["13 laps", "60 laps", "9 laps", "18 laps", "11 laps", "13 laps", "10 laps", "14 laps", "13 laps", "10 laps", "45 laps", "12 laps"],min:6,split:18,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Dallara Formula iR":{every:"Races every 2 hours on the hour",length:"30 mins",perWeek:["80 laps", "30 mins", "30 mins", "50 laps", "30 mins", "30 mins", "30 mins", "80 laps", "30 mins", "30 mins", "30 mins", "100 laps"],min:6,split:30,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Formula C - Dallara F3 Series - by Thrustmaster":{every:"Races every 2 hours at :15 past",length:"25 mins",min:6,split:30,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Formula C - Super Formula Lights":{every:"Races every 2 hours at :45 past",length:"30 mins",min:6,split:28,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Formula C - Super Formula Lights - Fixed":{every:"Races every 2 hours at :45 past",length:"20 mins",min:6,split:28,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Formula C - Dallara F3 Series - by Thrustmaster - Fixed":{every:"Races every 2 hours at :15 past",length:"25 mins",min:6,split:30,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Indy NXT Road Series - Fixed":{every:"Races every hour at :00",length:"11 laps",perWeek:["11 laps", "20 laps", "21 laps", "10 laps", "11 laps", "21 laps", "20 laps", "17 laps", "18 laps", "14 laps", "18 laps", "19 laps"],min:6,split:24,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "iRacing Lotus 79 Grand Prix Series":{every:"Races every 2 hours at :30 past",length:"25 laps",perWeek:["25 laps", "22 laps", "20 laps", "25 laps", "25 laps", "21 laps", "23 laps", "21 laps", "23 laps", "23 laps", "21 laps", "18 laps"],min:6,split:38,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Lotus 49 Grand Prix Legends":{every:"Races every 2 hours at :30 past",length:"21 laps",perWeek:["7 laps", "20 laps", "41 laps", "21 laps", "21 laps", "47 laps", "24 laps", "16 laps", "21 laps", "17 laps", "32 laps", "35 laps"],min:6,split:50,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Formula B - Super Formula Series - Fixed":{every:"Races every 2 hours at :30 past",length:"12 laps",perWeek:["13 laps", "12 laps", "17 laps", "14 laps", "13 laps", "16 laps", "12 laps", "15 laps", "14 laps", "12 laps", "16 laps", "11 laps"],min:6,split:25,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Formula B - Super Formula Series":{every:"Races every 2 hours at :30 past",length:"21 laps",perWeek:["22 laps", "21 laps", "28 laps", "24 laps", "22 laps", "28 laps", "21 laps", "26 laps", "25 laps", "21 laps", "27 laps", "19 laps"],min:6,split:25,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "INDYCAR Series":{every:"Races every 2 hours on the hour",length:"37 laps",perWeek:["37 laps", "125 laps", "21 laps", "100 laps", "31 laps", "80 laps", "35 laps", "133 laps", "32 laps", "41 laps", "150 laps", "46 laps"],min:6,split:26,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "INDYCAR Series - Fixed":{every:"Races every 2 hours at :15 past",length:"14 laps",perWeek:["10 laps", "35 laps", "8 laps", "27 laps", "11 laps", "22 laps", "14 laps", "36 laps", "9 laps", "13 laps", "42 laps", "14 laps"],min:8,split:26,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Formula A - Cosworth Cup Grand Prix":{every:"Races every 2 hours on the hour",length:"27 laps",perWeek:["33 laps", "27 laps", "27 laps", "26 laps", "27 laps", "32 laps", "35 laps", "36 laps", "36 laps", "36 laps", "28 laps", "22 laps"],min:6,split:24,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Formula A - Cosworth Cup Grand Prix - Fixed":{every:"Races every 2 hours on the hour",length:"14 laps",perWeek:["17 laps", "14 laps", "14 laps", "13 laps", "14 laps", "16 laps", "18 laps", "18 laps", "18 laps", "18 laps", "14 laps", "11 laps"],min:6,split:24,drops:4,rules:"Penalty every 17 incidents. DQ at 25 incidents."},
  "Dirt Mini Stock Rookie Series":{every:"Races every hour on the hour",length:"20 laps",min:6,split:14,drops:4,rules:"No incident DT penalties. DQ at 14 incidents."},
  "DIRTcar Street Stock Rookie by IMB Racewear":{every:"Races every hour at :30 past",length:"20 laps",min:6,split:12,drops:4,rules:"No incident DT penalties. DQ at 14 incidents."},
  "Micro Non Wing Sprint Car Rookie Series":{every:"Races every hour at half past",length:"25 laps",min:4,split:12,drops:4,rules:"No incident DT penalties. DQ at 14 incidents."},
  "Micro Winged Sprint Car Rookie":{every:"Races every hour on the hour",length:"25 laps",min:4,split:12,drops:4,rules:"No incident DT penalties. DQ at 14 incidents."},
  "Dirt Legends Cup":{every:"Races every hour at :45 past",length:"25 laps",min:6,split:12,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "DIRTcar 305 Sprint Car Series by Fanatec - Fixed":{every:"Races every hour on the hour",length:"30 laps",perWeek:["25 laps", "30 laps", "30 laps", "30 laps", "30 laps", "25 laps", "25 laps", "30 laps", "30 laps", "30 laps", "25 laps", "30 laps"],min:6,split:14,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "DIRTcar 358 Modified Series":{every:"Races every hour at :30 past",length:"30 laps",min:6,split:14,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "DIRTcar Limited Late Model Series - Fixed":{every:"Races every hour on the hour",length:"30 laps",min:6,split:14,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "Big Block Modified Series":{every:"Races hourly at :30",length:"H:8L C:10L F:50L",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "Big Block Modified Series - Fixed":{every:"Races hourly at :00",length:"50 laps",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "Dirt Midget Cup":{every:"Races hourly at :15",length:"H:8L C:10L F:25L",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "Dirt Midget Cup - Fixed":{every:"Races hourly at :45",length:"30 laps",min:6,split:16,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "DIRTcar 360 Sprint Car Series":{every:"Races hourly at :30",length:"H:8L C:10L F:30L",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "DIRTcar 360 Sprint Car Series - Fixed":{every:"Races hourly at :00",length:"30 laps",min:6,split:16,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "DIRTcar Class C Dirt Street Stock Series - Fixed":{every:"Races hourly on the 00",length:"H:8L C:10L F:25L",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "DIRTcar Pro Late Model Series":{every:"Races hourly at :00",length:"H:8L C:10L F:30L",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "DIRTcar Pro Late Model Series - Fixed":{every:"Races hourly at :30",length:"30 laps",min:6,split:16,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "DIRTcar UMP Modified Series - Fixed":{every:"Races hourly at :45",length:"30 laps",min:6,split:16,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "Outlaw Micro Showdown":{every:"Races every hour at :45 past",length:"H:6L F:30L",min:4,split:14,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "USAC 360 Sprint Car Series":{every:"Races hourly at :15",length:"H:8L C:10L F:30L",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "AMSOIL USAC Sprint Car":{every:"Races hourly at :45",length:"H:8L C:10L F:30L",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "DIRTcar UMP Modified Series":{every:"Races hourly at :15",length:"H:8L C:10L F:30L",min:6,split:20,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "World of Outlaws Late Model Series":{every:"Races hourly at :45",length:"H:8L C:10L F:50L",min:6,split:26,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "World of Outlaws Late Model Series - Fixed":{every:"Races hourly at :15",length:"40 laps",min:6,split:18,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "World of Outlaws Sprint Car Series":{every:"Races hourly at :15",length:"H:8L C:10L F:30L",min:6,split:26,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "World of Outlaws Sprint Car Series - Fixed":{every:"Races hourly at :45",length:"30 laps",min:6,split:18,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "FIA Cross Car Championship":{every:"Races at :15 and :45",length:"6 laps",min:4,split:8,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Pro 2 Lite Off-Road Rookie Series":{every:"Races every thirty minutes on the hour and :30 past",length:"6 laps",perWeek:["6 laps", "12 laps", "6 laps", "6 laps", "6 laps", "16 laps", "6 laps", "6 laps", "16 laps", "6 laps", "6 laps", "6 laps"],min:4,split:8,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "VW Lite iRX Rookie Series":{every:"Races every hour at :15 past",length:"6 laps",min:4,split:8,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Advanced Pro2 Lite Off Road Series":{every:"Races hourly at the top of the hour",length:"8 laps",perWeek:["8 laps", "10 laps", "8 laps", "8 laps", "12 laps", "12 laps", "10 laps", "8 laps", "8 laps", "12 laps", "10 laps", "8 laps"],min:4,split:10,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "iRX Volkswagen Beetle Lite Series":{every:"Races every hour at :45 past",length:"8 laps",min:4,split:10,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Pro 4 Off-Road Series - Fixed":{every:"Races hourly at :45 past",length:"8 laps",perWeek:["8 laps", "8 laps", "10 laps", "12 laps", "16 laps", "8 laps", "8 laps", "12 laps", "10 laps", "12 laps", "8 laps", "8 laps"],min:4,split:12,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "Pro 2 Off-Road Series - Fixed":{every:"Races hourly at :15",length:"8 laps",perWeek:["8 laps", "8 laps", "10 laps", "12 laps", "16 laps", "8 laps", "8 laps", "12 laps", "10 laps", "12 laps", "8 laps", "8 laps"],min:4,split:12,drops:4,rules:"No incident DT penalties. DQ at 12 incidents."},
  "Rallycross Series - Fixed":{every:"Races every hour at :30 past",length:"8 laps",min:4,split:10,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Rallycross Series":{every:"Race every hour at the top of the hour",length:"H:5L C:6L F:10L",min:4,split:14,drops:4,rules:"No incident DT penalties. DQ at 17 incidents."},
  "Dallara DW12 Dash":{every:"Races every hour on the hour",length:"25 laps",perWeek:["25 laps", "25 laps", "15 laps", "20 laps", "20 laps", "30 laps", "30 laps", "15 laps", "20 laps", "25 laps", "30 laps", "15 laps", "25 laps"],min:6,split:26,drops:0,rules:"No incident DT penalties. No incident DQ."},
  "NASCAR Carburetor Cup":{every:"Races every hour at :45 past",length:"15 laps",perWeek:["15 laps", "25 laps", "25 laps", "20 laps", "15 laps", "20 laps", "15 laps", "25 laps", "25 laps", "20 laps", "15 laps", "15 laps", "15 laps"],min:6,split:24,drops:0,rules:"No incident DT penalties. No incident DQ."},
  "NASCAR Pickup Cup":{every:"Races every hour at :30 past",length:"25 laps",perWeek:["10 laps", "25 laps", "25 laps", "10 laps", "10 laps", "25 laps", "10 laps", "25 laps", "25 laps", "10 laps", "25 laps", "25 laps", "10 laps"],min:6,split:30,drops:0,rules:"No incident DT penalties. No incident DQ."},
};
```

## 5. Verified facts
**Incident points: confirmed, Sporting Code V.2026.12.08 §3.5.1** (https://ir-core-sites.iracing.com/members/pdfs/iRacing_Sporting_Code.pdf)
| Incident | Pavement | Dirt |
|---|---|---|
| Light contact with another driver | 0x | 0x |
| Wheels off the racing surface | 1x | 1x |
| Loss of control | 2x | 2x |
| Contact with other object (wall, barrier) | **2x** | 2x |
| Heavy contact with another driver | 4x | 2x |
- So contact with an object is **2x, not 0x**. Light contact with another car is 0x: it is noted but adds no points.
- §3.5.2: when incidents happen together (for example a 2x that causes a 4x), only the most serious one counts.
- §3.5.3: incident points are not a ruling on who was at fault.

**Camber rule of thumb: partly confirmed.**
- iRacing's own setup article says a good starting point is about a **10–15° difference between the inside and outside edge temperatures**, with wear close to even across the three zones, and that "optimum camber… usually is the setting that provides the most grip with the lowest lap times". Source: https://www.iracing.com/commodores-garage-12-tire-data/
- That article is written for stock cars and ovals, and it does not say whether the unit is °C or °F. If it is °F, that is about 6–8 °C.
- Recommendation: replace "3–10 °C" with "the inside a little hotter than the outside (roughly 5–8 °C, or 10–15 °F, as a starting point); the fastest lap time decides".
- A GT3-specific official figure is UNCONFIRMED.

## 6. Force feedback basics (iRacing's own guidance)
Source: iRacing support article on controller/wheel settings, https://support.iracing.com/support/solutions/articles/31000133335
- **Auto button:** it sets Strength to the highest value that does not cause **clipping**. Clipping means the sim asks for more force than the wheel's maximum, so detail is lost. Drive several laps first, then return to the garage and click "auto".
- If Auto is greyed out, your Strength already equals the suggested value, or you haven't driven far enough yet.
- Auto "works very well" for gear and belt wheels but is "often too strong" on direct drive wheels. On direct drive, turn Strength down from the Auto value.
- **Manual method:** turn on the steering force meter ("F") under Settings › Interface › On-Screen Displays › System Meters. Set Strength so the F bar is never full (orange) in normal driving; filling up over big bumps and kerbs is OK.
- **Wheel Force:** set it to the manufacturer's torque for your base. The article lists, for example, Logitech G29/G920/G923 2.2 Nm, Logitech G Pro 11 Nm, Thrustmaster T300 4.4 Nm, and CSL Elite 6 Nm. For safety, do NOT set it lower than the manufacturer's figure.
- **Use linear mode** on direct drive. Leaving it off boosts small forces, which helps gear wheels such as the G29/G923 feel more alive.
- **Min Force:** raise it if you can't feel small bumps on gear or belt wheels (Logitech, Thrustmaster, Fanatec CSL). It does not change the overall steering weight.
- Community caveat: Auto is not always accurate; some users find it too heavy. Sources: https://forum.fanatec.com/discussion/comment/97273 and https://driver61.com/sim-racing/iracing-force-feedback-setup/

## 7. Track photos (real in-sim screenshots, 11 Dec 2026)
Where they come from: each track's own page (https://www.iracing.com/tracks/<slug>/) has a gallery slider of in-sim screenshots; the store tile (the `-feature-350x197` image with the logo over a blur) is a different image. 149 of the 152 track pages have a slider. For each of the 154 tracks (91 on the site + 63 new) I took 3 slides (first, middle, last), 437 distinct URLs. Nothing was downloaded.
- **HEAD check: all 437 returned HTTP 200** (423 `image/jpeg`, 14 `image/png`), also when sent with the site's Referer (`https://egety.github.io/iracing_guide/`), so hotlinking works.
- **Looked at:** I viewed 48 of them (16 tracks, both hosts) in the browser: all are in-sim screenshots, with no logo and no blur. Many show the track without cars. I did not look at all 437.
- **Host:** 100 tracks use `s100.iracing.com` (as asked). **51 tracks use `members-assets.iracing.com/public/track-maps-screenshots/<trackid>_screenshots/NN.jpg`**, iRacing's own public asset host: those track pages (mostly the big, popular tracks: Bristol, Daytona, Road America, Spa...) keep their slider there and have no gallery on s100. They are marked `// members-assets` below. Using them is a builder decision, because the brief named s100.
- **None found for 3 tracks:** Coronado, Limaland, Charlotte Dirt Track (their pages have no slider). Keep the store tile for them.
- Tracks that share a product share one page and the same photos (for example Kentucky and Kentucky 2011 (legacy)).
- **Size:** the slider images are full size: median 378 KB, 90th percentile 928 KB, largest 5.2 MB (437 files together about 274 MB). Show one at a time, or use the `-1024x576` copy: for 238 of the 287 s100 URLs the same name with `-1024x576` before the extension exists (HEAD 200, median 107 KB). For the other 49 use the original (`onerror` fallback). members-assets images have no smaller copy that I could check (UNCONFIRMED).

```js
const TRACK_PHOTOS={  // keyed by track name as in TRACKS; arrays are full URLs, no downloads
  "Adelaide":["https://members-assets.iracing.com/public/track-maps-screenshots/538_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/538_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/538_screenshots/05.jpg"],  // members-assets
  "Algarve":["https://members-assets.iracing.com/public/track-maps-screenshots/468_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/468_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/468_screenshots/05.jpg"],  // members-assets
  "Mexico City":["https://members-assets.iracing.com/public/track-maps-screenshots/533_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/533_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/533_screenshots/05.jpg"],  // members-assets
  "Mugello":["https://s100.iracing.com/wp-content/uploads/2023/12/mugello-circuit-1.jpg","https://s100.iracing.com/wp-content/uploads/2023/12/mugello-circuit-6.jpg","https://s100.iracing.com/wp-content/uploads/2023/12/mugello-circuit-10.jpg"],
  "Imola":["https://s100.iracing.com/wp-content/uploads/2020/08/06-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/10.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/07-1.jpg"],
  "Interlagos":["https://s100.iracing.com/wp-content/uploads/2020/08/04-2.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/11.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/06-2.jpg"],
  "Monza":["https://s100.iracing.com/wp-content/uploads/2020/08/01-3.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/08-3.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/13.jpg"],
  "Barber":["https://members-assets.iracing.com/public/track-maps-screenshots/33_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/33_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/33_screenshots/05.jpg"],  // members-assets
  "Brands Hatch":["https://members-assets.iracing.com/public/track-maps-screenshots/91_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/91_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/91_screenshots/05.jpg"],  // members-assets
  "Bristol":["https://members-assets.iracing.com/public/track-maps-screenshots/43_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/43_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/43_screenshots/05.jpg"],  // members-assets
  "Cadwell Park":["https://s100.iracing.com/wp-content/uploads/2024/09/cadwell-park-screenshot-05.jpg","https://s100.iracing.com/wp-content/uploads/2024/09/cadwell-park-screenshot-02.jpg","https://s100.iracing.com/wp-content/uploads/2024/09/cadwell-park-screenshot-04.jpg"],
  "CTMP (Mosport)":["https://s100.iracing.com/wp-content/uploads/2022/05/canadiantiremotorsportspark-gallery-13.jpg","https://s100.iracing.com/wp-content/uploads/2022/05/canadiantiremotorsportspark-gallery-10.jpg","https://s100.iracing.com/wp-content/uploads/2022/05/canadiantiremotorsportspark-gallery-15.jpg"],
  "Charlotte":["https://members-assets.iracing.com/public/track-maps-screenshots/268_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/268_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/268_screenshots/05.jpg"],  // members-assets
  "Chicago Street":["https://members-assets.iracing.com/public/track-maps-screenshots/365_screenshots/04.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/365_screenshots/02.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/365_screenshots/05.jpg"],  // members-assets
  "Barcelona":["https://s100.iracing.com/wp-content/uploads/2020/10/01-16.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/05-15.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/09-5.jpg"],
  "Lédenon":["https://s100.iracing.com/wp-content/uploads/2023/09/ledenon-screen-01-1.jpg","https://s100.iracing.com/wp-content/uploads/2023/09/ledenon-screen-04.jpg","https://s100.iracing.com/wp-content/uploads/2023/09/ledenon-screen-09.jpg"],
  "Magny-Cours":["https://members-assets.iracing.com/public/track-maps-screenshots/420_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/420_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/420_screenshots/05.jpg"],  // members-assets
  "Spa":["https://s100.iracing.com/wp-content/uploads/2024/09/spa-francorchamps-2024-screenshot-01.jpg","https://s100.iracing.com/wp-content/uploads/2024/09/spa-francorchamps-2024-screenshot-04.jpg","https://s100.iracing.com/wp-content/uploads/2024/09/spa-francorchamps-2024-screenshot-05.jpg"],
  "Le Mans":["https://members-assets.iracing.com/public/track-maps-screenshots/204_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/204_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/204_screenshots/05.jpg"],  // members-assets
  "Montréal":["https://s100.iracing.com/wp-content/uploads/2020/08/02-9.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/07-8.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/12-2.jpg"],
  "COTA":["https://members-assets.iracing.com/public/track-maps-screenshots/154_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/154_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/154_screenshots/05.jpg"],  // members-assets
  "Zandvoort":["https://s100.iracing.com/wp-content/uploads/2023/09/zandvoort-screens-01.jpg","https://s100.iracing.com/wp-content/uploads/2023/09/zandvoort-screens-07.jpg","https://s100.iracing.com/wp-content/uploads/2023/09/zandvoort-screens-12.jpg"],
  "Zolder":["https://s100.iracing.com/wp-content/uploads/2024/09/circuit-zolder-2024-screenshot-01.jpg","https://s100.iracing.com/wp-content/uploads/2024/09/circuit-zolder-2024-screenshot-03.jpg","https://s100.iracing.com/wp-content/uploads/2024/09/circuit-zolder-2024-screenshot-05.jpg"],
  "Jerez":["https://s100.iracing.com/wp-content/uploads/2023/03/circuit-jerez-01.jpg","https://s100.iracing.com/wp-content/uploads/2023/03/circuit-jerez-08.jpg","https://s100.iracing.com/wp-content/uploads/2023/03/circuit-jerez-14.jpg"],
  "Navarra":["https://s100.iracing.com/wp-content/uploads/2024/06/circuito-de-nevarra-10.jpg","https://s100.iracing.com/wp-content/uploads/2024/06/circuito-de-nevarra-05.jpg","https://s100.iracing.com/wp-content/uploads/2024/06/circuito-de-nevarra-09.jpg"],
  "Daytona":["https://members-assets.iracing.com/public/track-maps-screenshots/120_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/120_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/120_screenshots/05.jpg"],  // members-assets
  "Belle Isle":["https://s100.iracing.com/wp-content/uploads/2020/08/02-14.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/08-10.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/13-2.jpg"],
  "Donington":["https://s100.iracing.com/wp-content/uploads/2020/08/donington-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/donington-3.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/donington-5.jpg"],
  "Dover":["https://members-assets.iracing.com/public/track-maps-screenshots/100_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/100_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/100_screenshots/05.jpg"],  // members-assets
  "Atlanta (EchoPark)":["https://s100.iracing.com/wp-content/uploads/2020/08/07.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/08.jpg"],
  "Fuji":["https://s100.iracing.com/wp-content/uploads/2022/06/02-1.jpg","https://s100.iracing.com/wp-content/uploads/2022/06/06-1.jpg","https://s100.iracing.com/wp-content/uploads/2022/06/09.jpg"],
  "Hockenheim":["https://s100.iracing.com/wp-content/uploads/2021/03/03.jpg","https://s100.iracing.com/wp-content/uploads/2021/12/hockenheimring-08.jpg","https://s100.iracing.com/wp-content/uploads/2021/12/hockenheimring-14.jpg"],
  "Homestead":["https://members-assets.iracing.com/public/track-maps-screenshots/5_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/5_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/5_screenshots/05.jpg"],  // members-assets
  "Hungaroring":["https://s100.iracing.com/wp-content/uploads/2021/09/01-1.jpg","https://s100.iracing.com/wp-content/uploads/2021/09/05-1.jpg","https://s100.iracing.com/wp-content/uploads/2021/09/10.jpg"],
  "Indianapolis":["https://members-assets.iracing.com/public/track-maps-screenshots/73_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/73_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/73_screenshots/05.jpg"],  // members-assets
  "Iowa":["https://s100.iracing.com/wp-content/uploads/2020/08/iowa-rx-1-scaled.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/iowa-rx-3-scaled.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/iowa-rx-5-scaled.jpg"],
  "Knockhill":["https://s100.iracing.com/wp-content/uploads/2021/12/knockhill-01.jpg","https://s100.iracing.com/wp-content/uploads/2021/12/knockhill-05.jpg","https://s100.iracing.com/wp-content/uploads/2021/12/knockhill-08.jpg"],
  "Phoenix (legacy)":["https://s100.iracing.com/wp-content/uploads/2020/08/04-33.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/06-29.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/05-32.jpg"],
  "Lime Rock":["https://members-assets.iracing.com/public/track-maps-screenshots/304_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/304_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/304_screenshots/05.jpg"],  // members-assets
  "Long Beach":["https://s100.iracing.com/wp-content/uploads/2020/12/05-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/12/11-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/12/04-1.jpg"],
  "Miami":["https://members-assets.iracing.com/public/track-maps-screenshots/505_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/505_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/505_screenshots/05.jpg"],  // members-assets
  "Mid-Ohio":["https://members-assets.iracing.com/public/track-maps-screenshots/96_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/96_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/96_screenshots/05.jpg"],  // members-assets
  "Misano":["https://s100.iracing.com/wp-content/uploads/2024/03/misano-world-circuit-01.jpg","https://s100.iracing.com/wp-content/uploads/2024/03/misano-world-circuit-05.jpg","https://s100.iracing.com/wp-content/uploads/2024/03/misano-world-circuit-08.jpg"],
  "Motegi":["https://s100.iracing.com/wp-content/uploads/2020/10/01-8.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/06-6.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/11-2.jpg"],
  "Aragón":["https://s100.iracing.com/wp-content/uploads/2023/06/08.jpg","https://s100.iracing.com/wp-content/uploads/2023/06/09.jpg","https://s100.iracing.com/wp-content/uploads/2023/06/01.jpg"],
  "Oschersleben":["https://members-assets.iracing.com/public/track-maps-screenshots/410_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/410_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/410_screenshots/05.jpg"],  // members-assets
  "Bathurst":["https://s100.iracing.com/wp-content/uploads/2020/08/mount-panorama-2.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/mount-panorama-6.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/mount-panorama-4.jpg"],
  "New Hampshire":["https://s100.iracing.com/wp-content/uploads/2024/12/nhms-24-screenshot-02.jpg","https://s100.iracing.com/wp-content/uploads/2024/12/nhms-24-screenshot-07.jpg","https://s100.iracing.com/wp-content/uploads/2024/12/nhms-24-screenshot-06.jpg"],
  "Nürburgring Combined":["https://s100.iracing.com/wp-content/uploads/2015/12/shot_02.jpg","https://s100.iracing.com/wp-content/uploads/2015/12/shot_12.jpg","https://s100.iracing.com/wp-content/uploads/2016/08/nurb3-small.jpg"],
  "Nürburgring GP":["https://s100.iracing.com/wp-content/uploads/2015/12/shot_02.jpg","https://s100.iracing.com/wp-content/uploads/2015/12/shot_12.jpg","https://s100.iracing.com/wp-content/uploads/2016/08/nurb3-small.jpg"],
  "Nordschleife":["https://s100.iracing.com/wp-content/uploads/2015/12/shot_02.jpg","https://s100.iracing.com/wp-content/uploads/2015/12/shot_12.jpg","https://s100.iracing.com/wp-content/uploads/2016/08/nurb3-small.jpg"],
  "Okayama":["https://s100.iracing.com/wp-content/uploads/2023/12/okayama-international-circuit-2.jpg","https://s100.iracing.com/wp-content/uploads/2023/12/okayama-international-circuit-4.jpg","https://s100.iracing.com/wp-content/uploads/2023/12/okayama-international-circuit-10.jpg"],
  "Oran Park":["https://members-assets.iracing.com/public/track-maps-screenshots/126_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/126_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/126_screenshots/05.jpg"],  // members-assets
  "Oulton Park":["https://members-assets.iracing.com/public/track-maps-screenshots/117_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/117_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/117_screenshots/05.jpg"],  // members-assets
  "Oxford Plains":["https://s100.iracing.com/wp-content/uploads/2020/08/01-31.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/04-30.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/06-26.jpg"],
  "Phillip Island":["https://s100.iracing.com/wp-content/uploads/2020/08/08-16.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/04-31.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/07-19.jpg"],
  "Pocono":["https://members-assets.iracing.com/public/track-maps-screenshots/225_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/225_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/225_screenshots/05.jpg"],  // members-assets
  "Portland":["https://members-assets.iracing.com/public/track-maps-screenshots/506_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/506_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/506_screenshots/05.jpg"],  // members-assets
  "Coronado":[],  // NONE
  "Red Bull Ring":["https://s100.iracing.com/wp-content/uploads/2021/06/05-1.jpg","https://s100.iracing.com/wp-content/uploads/2021/06/02-1.jpg","https://s100.iracing.com/wp-content/uploads/2021/06/11.jpg"],
  "Road America":["https://members-assets.iracing.com/public/track-maps-screenshots/11_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/11_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/11_screenshots/05.jpg"],  // members-assets
  "Road Atlanta":["https://members-assets.iracing.com/public/track-maps-screenshots/67_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/67_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/67_screenshots/05.jpg"],  // members-assets
  "Rockingham":["https://members-assets.iracing.com/public/track-maps-screenshots/129_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/129_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/129_screenshots/05.jpg"],  // members-assets
  "Rudskogen":["https://s100.iracing.com/wp-content/uploads/2022/09/07-3.jpg","https://s100.iracing.com/wp-content/uploads/2022/09/03-3.jpg","https://s100.iracing.com/wp-content/uploads/2022/09/06-3.jpg"],
  "Sachsenring":["https://s100.iracing.com/wp-content/uploads/2024/06/sachsenring-09.jpg","https://s100.iracing.com/wp-content/uploads/2024/06/sachsenring-06.jpg","https://s100.iracing.com/wp-content/uploads/2024/06/sachsenring-07.jpg"],
  "Sandown":["https://s100.iracing.com/wp-content/uploads/2022/05/02.jpg","https://s100.iracing.com/wp-content/uploads/2022/05/07.jpg","https://s100.iracing.com/wp-content/uploads/2022/05/10.jpg"],
  "Sebring":["https://s100.iracing.com/wp-content/uploads/2022/12/sebring6.jpg","https://s100.iracing.com/wp-content/uploads/2022/12/sebring3.jpg","https://s100.iracing.com/wp-content/uploads/2022/12/sebring8.jpg"],
  "The Bend":["https://members-assets.iracing.com/public/track-maps-screenshots/519_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/519_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/519_screenshots/05.jpg"],  // members-assets
  "Silverstone":["https://s100.iracing.com/wp-content/uploads/2020/07/2019-05-30-12-10-55_0.png","https://s100.iracing.com/wp-content/uploads/2020/07/2019-05-30-12-13-18_0.png","https://s100.iracing.com/wp-content/uploads/2020/07/2019-05-30-12-16-00_0.png"],
  "Snetterton":["https://s100.iracing.com/wp-content/uploads/2017/09/snett-11.jpg","https://s100.iracing.com/wp-content/uploads/2017/09/snett-41.jpg","https://s100.iracing.com/wp-content/uploads/2017/09/snett-7.jpg"],
  "Sonoma":["https://s100.iracing.com/wp-content/uploads/2020/08/sonomaRX-2.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/sonomaRX-3.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/sonomaRX-4.jpg"],
  "St. Petersburg":["https://members-assets.iracing.com/public/track-maps-screenshots/539_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/539_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/539_screenshots/05.jpg"],  // members-assets
  "Summit Point":["https://members-assets.iracing.com/public/track-maps-screenshots/13_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/13_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/13_screenshots/05.jpg"],  // members-assets
  "Suzuka":["https://s100.iracing.com/wp-content/uploads/2020/10/04-2.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/01-2.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/02-3.jpg"],
  "Texas":["https://members-assets.iracing.com/public/track-maps-screenshots/310_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/310_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/310_screenshots/05.jpg"],  // members-assets
  "Thompson":["https://s100.iracing.com/wp-content/uploads/2020/10/01-7.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/04-7.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/06-5.jpg"],
  "Thruxton":["https://members-assets.iracing.com/public/track-maps-screenshots/504_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/504_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/504_screenshots/05.jpg"],  // members-assets
  "Tsukuba":["https://s100.iracing.com/wp-content/uploads/2018/12/iRacing-Motorsport-Simulator-Screenshot-2018.11.28-11.02.29.70-2.png","https://s100.iracing.com/wp-content/uploads/2018/12/iRacing-Motorsport-Simulator-Screenshot-2018.11.28-11.04.14.85.png","https://s100.iracing.com/wp-content/uploads/2018/12/iRacing-Motorsport-Simulator-Screenshot-2018.11.28-11.03.00.02.png"],
  "VIR":["https://s100.iracing.com/wp-content/uploads/2022/12/01-1.jpg","https://s100.iracing.com/wp-content/uploads/2022/12/07-1.jpg","https://s100.iracing.com/wp-content/uploads/2022/12/13.jpg"],
  "Watkins Glen":["https://members-assets.iracing.com/public/track-maps-screenshots/56_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/56_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/56_screenshots/05.jpg"],  // members-assets
  "Laguna Seca":["https://s100.iracing.com/wp-content/uploads/2020/10/05-10.jpg"],
  "Willow Springs":["https://s100.iracing.com/wp-content/uploads/2023/06/07-1.jpg","https://s100.iracing.com/wp-content/uploads/2023/06/01-1.jpg","https://s100.iracing.com/wp-content/uploads/2023/06/06-1.jpg"],
  "Winton":["https://members-assets.iracing.com/public/track-maps-screenshots/397_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/397_screenshots/06.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/397_screenshots/10.jpg"],  // members-assets
  "Paul Ricard":["https://members-assets.iracing.com/public/track-maps-screenshots/560_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/560_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/560_screenshots/05.jpg"],  // members-assets
  "Auto Club":["https://s100.iracing.com/wp-content/uploads/2020/08/auto-club-web-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/auto-club-web-4.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/auto-club-web-2.jpg"],
  "Kentucky":["https://s100.iracing.com/wp-content/uploads/2020/08/04-20.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/02-21.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/06-17.jpg"],
  "Milwaukee Mile":["https://members-assets.iracing.com/public/track-maps-screenshots/41_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/41_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/41_screenshots/05.jpg"],  // members-assets
  "Gateway":["https://members-assets.iracing.com/public/track-maps-screenshots/169_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/169_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/169_screenshots/05.jpg"],  // members-assets
  "Phoenix":["https://members-assets.iracing.com/public/track-maps-screenshots/380_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/380_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/380_screenshots/05.jpg"],  // members-assets
  "iRacing Superspeedway":["https://s100.iracing.com/wp-content/uploads/2020/12/01-4.jpg","https://s100.iracing.com/wp-content/uploads/2020/12/07-2.jpg","https://s100.iracing.com/wp-content/uploads/2020/12/13-1.jpg"],
  "Silverstone 2008 (legacy)":["https://s100.iracing.com/wp-content/uploads/2020/09/01-8.jpg","https://s100.iracing.com/wp-content/uploads/2020/09/05-10.jpg","https://s100.iracing.com/wp-content/uploads/2020/09/08-8.jpg"],
  "Winchester":["https://members-assets.iracing.com/public/track-maps-screenshots/561_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/561_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/561_screenshots/05.jpg"],  // members-assets
  "Huset's":["https://members-assets.iracing.com/public/track-maps-screenshots/503_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/503_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/503_screenshots/05.jpg"],  // members-assets
  "Oswego":["https://s100.iracing.com/wp-content/uploads/2024/06/oswego-speedway-02.jpg","https://s100.iracing.com/wp-content/uploads/2024/06/oswego-speedway-07.jpg","https://s100.iracing.com/wp-content/uploads/2024/09/oswego-speedway-dirt-04.jpg"],
  "Millbridge":["https://members-assets.iracing.com/public/track-maps-screenshots/469_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/469_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/469_screenshots/05.jpg"],  // members-assets
  "Slinger":["https://s100.iracing.com/wp-content/uploads/2023/12/slinger-speedway-1.jpg","https://s100.iracing.com/wp-content/uploads/2023/12/slinger-speedway-5.jpg","https://s100.iracing.com/wp-content/uploads/2023/12/slinger-speedway-10.jpg"],
  "Kern":["https://s100.iracing.com/wp-content/uploads/2023/09/kern-county-screen-01.jpg","https://s100.iracing.com/wp-content/uploads/2023/09/kern-county-screen-05.jpg","https://s100.iracing.com/wp-content/uploads/2023/09/kern-county-screen-09.jpg"],
  "Lincoln Speedway":["https://s100.iracing.com/wp-content/uploads/2022/12/lincoln1.jpg","https://s100.iracing.com/wp-content/uploads/2022/12/lincoln3.jpg","https://s100.iracing.com/wp-content/uploads/2022/12/lincoln4.jpg"],
  "Lucas Oil Speedway":["https://members-assets.iracing.com/public/track-maps-screenshots/412_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/412_screenshots/04.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/412_screenshots/07.jpg"],  // members-assets
  "Port Royal":["https://s100.iracing.com/wp-content/uploads/2022/06/01.jpg","https://s100.iracing.com/wp-content/uploads/2022/06/05.jpg","https://s100.iracing.com/wp-content/uploads/2022/06/07.jpg"],
  "I-55":["https://s100.iracing.com/wp-content/uploads/2022/03/05-2.jpg","https://s100.iracing.com/wp-content/uploads/2022/03/04-2.jpg","https://s100.iracing.com/wp-content/uploads/2022/03/01-2.jpg"],
  "LA Coliseum":["https://s100.iracing.com/wp-content/uploads/2022/01/02.jpg","https://s100.iracing.com/wp-content/uploads/2022/01/07.jpg","https://s100.iracing.com/wp-content/uploads/2022/01/01.jpg"],
  "Bark River":["https://s100.iracing.com/wp-content/uploads/2021/03/3.jpg","https://s100.iracing.com/wp-content/uploads/2021/03/6.jpg","https://s100.iracing.com/wp-content/uploads/2021/03/4.jpg"],
  "Cedar Lake":["https://s100.iracing.com/wp-content/uploads/2020/12/cedar-01.jpg","https://s100.iracing.com/wp-content/uploads/2020/12/cedar-05.jpg","https://s100.iracing.com/wp-content/uploads/2020/12/cedar-03.jpg"],
  "Crandon":["https://s100.iracing.com/wp-content/uploads/2020/09/01-2.jpg","https://s100.iracing.com/wp-content/uploads/2020/09/05-3.jpg","https://s100.iracing.com/wp-content/uploads/2020/09/08-2.jpg"],
  "Fairbury":["https://s100.iracing.com/wp-content/uploads/2020/08/03-16.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/01-16.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/04-16.jpg"],
  "Hickory":["https://s100.iracing.com/wp-content/uploads/2021/09/01.jpg","https://s100.iracing.com/wp-content/uploads/2021/09/05.jpg","https://s100.iracing.com/wp-content/uploads/2021/09/08.jpg"],
  "Lånkebanen (Hell RX)":["https://s100.iracing.com/wp-content/uploads/2020/10/01-14.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/05-13.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/09-4.jpg"],
  "Mount Washington":["https://s100.iracing.com/wp-content/uploads/2021/08/05.jpg","https://s100.iracing.com/wp-content/uploads/2021/08/01.jpg","https://s100.iracing.com/wp-content/uploads/2021/08/04.jpg"],
  "Nashville Fairgrounds":["https://s100.iracing.com/wp-content/uploads/2020/09/09.jpg","https://s100.iracing.com/wp-content/uploads/2020/09/04-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/09/08.jpg"],
  "Nashville Superspeedway":["https://members-assets.iracing.com/public/track-maps-screenshots/353_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/353_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/353_screenshots/05.jpg"],  // members-assets
  "North Wilkesboro":["https://s100.iracing.com/wp-content/uploads/2020/08/NWB_track1.png","https://s100.iracing.com/wp-content/uploads/2020/08/NWB_track2.png"],
  "Texas 2009 (legacy)":["https://s100.iracing.com/wp-content/uploads/2020/10/01-5.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/04-5.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/06-3.jpg"],
  "Weedsport":["https://s100.iracing.com/wp-content/uploads/2020/09/01.jpg","https://s100.iracing.com/wp-content/uploads/2020/09/04.jpg","https://s100.iracing.com/wp-content/uploads/2020/09/07.jpg"],
  "Lernerville":["https://s100.iracing.com/wp-content/uploads/2019/12/2019-11-25-11-56-01_0.png","https://s100.iracing.com/wp-content/uploads/2019/12/2019-11-25-11-58-21_0.png","https://s100.iracing.com/wp-content/uploads/2019/12/2019-11-25-12-00-06_0.png"],
  "Firebird":["https://s100.iracing.com/wp-content/uploads/2020/10/01-12.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/03-12.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/05-11.jpg"],
  "Wild West":["https://s100.iracing.com/wp-content/uploads/2020/10/01-15.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/04-15.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/07-6.jpg"],
  "Chili Bowl":["https://s100.iracing.com/wp-content/uploads/2019/01/20181217125542_1.jpg","https://s100.iracing.com/wp-content/uploads/2019/01/20181217125526_1.jpg","https://s100.iracing.com/wp-content/uploads/2019/01/20181217140654_1.jpg"],
  "Kokomo":["https://s100.iracing.com/wp-content/uploads/2018/08/iRacing-Motorsport-Simulator-Screenshot-2018.08.24-12.02.28.50.png","https://s100.iracing.com/wp-content/uploads/2018/08/iRacing-Motorsport-Simulator-Screenshot-2018.08.24-12.04.05.27.png","https://s100.iracing.com/wp-content/uploads/2018/08/iRacing-Motorsport-Simulator-Screenshot-2018.08.24-12.04.39.83.png"],
  "Eldora":["https://s100.iracing.com/wp-content/uploads/2017/03/10.jpg","https://s100.iracing.com/wp-content/uploads/2017/03/13.jpg","https://s100.iracing.com/wp-content/uploads/2017/03/12.jpg"],
  "Knoxville":["https://s100.iracing.com/wp-content/uploads/2017/12/knoxville-1.jpg","https://s100.iracing.com/wp-content/uploads/2017/12/knoxville-3.jpg","https://s100.iracing.com/wp-content/uploads/2017/12/knoxville-5.jpg"],
  "Myrtle Beach":["https://s100.iracing.com/wp-content/uploads/2020/07/2-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/07/5-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/07/9.jpg"],
  "Southern National":["https://s100.iracing.com/wp-content/uploads/2015/12/shot_071.jpg","https://s100.iracing.com/wp-content/uploads/2015/12/shot_011.jpg","https://s100.iracing.com/wp-content/uploads/2015/12/shot_051.jpg"],
  "Williams Grove":["https://s100.iracing.com/wp-content/uploads/2020/07/WG-1-scaled.jpg","https://s100.iracing.com/wp-content/uploads/2020/07/WG-4-scaled.jpg","https://s100.iracing.com/wp-content/uploads/2020/07/WG-6-scaled.jpg"],
  "Talladega":["https://members-assets.iracing.com/public/track-maps-screenshots/60_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/60_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/60_screenshots/05.jpg"],  // members-assets
  "The Bullring":["https://s100.iracing.com/wp-content/uploads/2017/03/iracing_bullring_11.jpg","https://s100.iracing.com/wp-content/uploads/2017/03/iracing_bullring_3.jpg","https://s100.iracing.com/wp-content/uploads/2017/03/shot_05.jpg"],
  "Volusia":["https://s100.iracing.com/wp-content/uploads/2017/03/valusia.jpg","https://s100.iracing.com/wp-content/uploads/2017/03/shot_04.jpg","https://s100.iracing.com/wp-content/uploads/2017/03/shot_02.jpg"],
  "Limaland":[],  // NONE
  "Michigan":["https://members-assets.iracing.com/public/track-maps-screenshots/224_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/224_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/224_screenshots/05.jpg"],  // members-assets
  "Lanier (dirt)":["https://s100.iracing.com/wp-content/uploads/2020/08/lanier-dirt-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/lanier-dirt-3.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/lanier-dirt-4.jpg"],
  "South Boston":["https://s100.iracing.com/wp-content/uploads/2016/06/1.jpg","https://s100.iracing.com/wp-content/uploads/2016/06/7.jpg","https://s100.iracing.com/wp-content/uploads/2016/06/12.jpg"],
  "Charlotte Dirt Track":[],  // NONE
  "Kansas":["https://members-assets.iracing.com/public/track-maps-screenshots/142_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/142_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/142_screenshots/05.jpg"],  // members-assets
  "Indianapolis Raceway Park":["https://s100.iracing.com/wp-content/uploads/2020/07/lucasoil_rallycross20171204114502_1-scaled.jpg","https://s100.iracing.com/wp-content/uploads/2020/07/lucasoil_rallycross20171204114531_1-scaled.jpg","https://s100.iracing.com/wp-content/uploads/2020/07/lucasoil_rallycross20171204114552_1-scaled.jpg"],
  "Darlington":["https://members-assets.iracing.com/public/track-maps-screenshots/59_screenshots/04.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/59_screenshots/02.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/59_screenshots/05.jpg"],  // members-assets
  "New Smyrna":["https://s100.iracing.com/wp-content/uploads/2020/08/01-27.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/04-26.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/06-22.jpg"],
  "Richmond":["https://members-assets.iracing.com/public/track-maps-screenshots/23_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/23_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/23_screenshots/05.jpg"],  // members-assets
  "Las Vegas":["https://members-assets.iracing.com/public/track-maps-screenshots/54_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/54_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/54_screenshots/05.jpg"],  // members-assets
  "Martinsville":["https://members-assets.iracing.com/public/track-maps-screenshots/26_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/26_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/26_screenshots/05.jpg"],  // members-assets
  "Concord":["https://s100.iracing.com/wp-content/uploads/2020/08/02-12.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/04-12.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/06-10.jpg"],
  "Chicagoland":["https://members-assets.iracing.com/public/track-maps-screenshots/65_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/65_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/65_screenshots/05.jpg"],  // members-assets
  "Stafford":["https://s100.iracing.com/wp-content/uploads/2020/10/02-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/04.jpg","https://s100.iracing.com/wp-content/uploads/2020/10/01.jpg"],
  "Lanier":["https://s100.iracing.com/wp-content/uploads/2020/08/lanier-asphalt-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/lanier-asphalt-3.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/lanier-asphalt-7.jpg"],
  "USA International":["https://s100.iracing.com/wp-content/uploads/2020/07/USA-1-scaled.jpg","https://s100.iracing.com/wp-content/uploads/2020/07/USA-3-scaled.jpg","https://s100.iracing.com/wp-content/uploads/2020/07/USA-5-scaled.jpg"],
  "Irwindale":["https://s100.iracing.com/wp-content/uploads/2020/08/04-18.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/02-19.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/05-17.jpg"],
  "Langley":["https://s100.iracing.com/wp-content/uploads/2020/08/langley-2.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/langley-4.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/langley-1.jpg"],
  "Five Flags":["https://s100.iracing.com/wp-content/uploads/2020/08/five-flags-1.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/five-flags-4.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/five-flags-6.jpg"],
  "USA International (dirt)":["https://s100.iracing.com/wp-content/uploads/2017/03/iRacingSim64DX11-2017-03-24-14-44-05-12.jpg","https://s100.iracing.com/wp-content/uploads/2017/03/iRacingSim64DX11-2017-03-24-14-45-04-57.jpg","https://s100.iracing.com/wp-content/uploads/2017/03/iRacingSim64DX11-2017-03-24-14-45-34-71.jpg"],
  "Daytona Rallycross":["https://members-assets.iracing.com/public/track-maps-screenshots/120_screenshots/01.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/120_screenshots/03.jpg","https://members-assets.iracing.com/public/track-maps-screenshots/120_screenshots/05.jpg"],  // members-assets
  "Centripetal Circuit":["https://s100.iracing.com/wp-content/uploads/2020/08/04-6.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/03-6.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/05-6.jpg"],
  "Pocono 2009 (legacy)":["https://s100.iracing.com/wp-content/uploads/2020/09/08-4.jpg","https://s100.iracing.com/wp-content/uploads/2020/09/05-5.jpg","https://s100.iracing.com/wp-content/uploads/2020/09/03-5.jpg"],
  "Michigan 2009 (legacy)":["https://s100.iracing.com/wp-content/uploads/2020/08/01-24.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/05-22.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/02-24.jpg"],
  "New Jersey Motorsports Park":["https://s100.iracing.com/wp-content/uploads/2020/08/05-24.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/01-26.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/07-16.jpg"],
  "Kentucky 2011 (legacy)":["https://s100.iracing.com/wp-content/uploads/2020/08/04-20.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/02-21.jpg","https://s100.iracing.com/wp-content/uploads/2020/08/06-17.jpg"],
};
```
