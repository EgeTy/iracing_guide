# Content gaps — iRacing Guide (researcher report, 10 Dec 2026; PDF check, track photos and discount wording added 11 Dec 2026)

Scope: the season is 2027 Season 1 (15 Dec 2026 to 8 Mar 2027). Compared against the site's `assets/data.js` and the pages start, buy, gear, setups, series, cars and tracks.
**Totals:** 105 missing cars, 62 missing tracks (+1 legacy = 63 entries), 72 missing series, 12 wrong-data items (one of them covers 26 series' setup flags), plus the 9 differences found by the PDF (PDF check) and items 13–16 from the second round.
Priority: **P1** = fix or add first, **P2** = next, **P3** = nice to have. **UNCONFIRMED** = I could not verify it from an official source.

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
