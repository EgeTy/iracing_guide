// Setup sources and the handling fixer used on the home page and the Setups page.
// Every direction below is one an iRacing document states (car manuals first, then iRacing's articles and guides).
// iRacing publishes no ranking of what to try first: the order inside each list is ours (fewest side effects first).
// source: _team/content-gaps.md, "Setups research (12 Dec 2026)", sections 1 and 2.
const SRC = {
  mx5: ['Mazda MX-5 Cup manual', 'https://s100.iracing.com/wp-content/uploads/2025/02/Global-Mazda-MX5_Manual_V2.pdf'],
  m4: ['BMW M4 GT3 manual', 'https://s100.iracing.com/wp-content/uploads/2024/07/BMW-M4-GT3-Manual_V3.pdf'],
  f296: ['Ferrari 296 GT3 manual', 'https://s100.iracing.com/wp-content/uploads/2024/06/Ferrari-296-GT3-V4.pdf'],
  m2: ['BMW M2 CSR manual', 'https://s100.iracing.com/wp-content/uploads/2024/12/BMW-M2-CSR-Manual_V2.pdf'],
  gr86: ['Toyota GR86 manual', 'https://s100.iracing.com/wp-content/uploads/2024/09/Toyota_GR86_Manual_V2.pdf'],
  tcr: ['Hyundai Elantra N TCR manual', 'https://s100.iracing.com/wp-content/uploads/2025/03/Hyundai-Elantra-N-TCR_V3.pdf'],
  f4: ['FIA F4 manual', 'https://s100.iracing.com/wp-content/uploads/2024/04/FIA-F4-Manual-V3.pdf'],
  ir01: ['Dallara iR-01 manual', 'https://s100.iracing.com/wp-content/uploads/2023/10/UM-Dallara-iR01-Manual.pdf'],
  ir18: ['Dallara IR18 manual', 'https://s100.iracing.com/wp-content/uploads/2026/01/Dallara-IR18-V3.pdf'],
  fvee: ['Formula Vee manual', 'https://s100.iracing.com/wp-content/uploads/2023/10/Formula-Vee-Manual.pdf'],
  lms: ['Late Model Stock manual', 'https://s100.iracing.com/wp-content/uploads/2024/09/Late-Model-Stock-Manual_V6.pdf'],
  arca: ['ARCA manual', 'https://s100.iracing.com/wp-content/uploads/2025/03/ARCA_25_Manual_V1.pdf'],
  nextgen: ['NASCAR Next Gen manual', 'https://s100.iracing.com/wp-content/uploads/2024/03/NASCAR-NextGen-Cars-Manual-V2.pdf'],
  gen4: ['NASCAR Gen 4 Cup manual', 'https://s100.iracing.com/wp-content/uploads/2025/06/NASCAR-Gen4-Cup-Cars.pdf'],
  srx: ['SRX manual', 'https://s100.iracing.com/wp-content/uploads/2024/03/SRX_Manual_V3.pdf'],
  mini: ['Mini Stock manual', 'https://s100.iracing.com/wp-content/uploads/2024/09/Mini_Stock_Manual-V1.pdf'],
  street: ['Street Stock manual', 'https://s100.iracing.com/wp-content/uploads/2024/05/StreetStocks_Manual_V2.pdf'],
  legends: ['Legends Ford Coupe manual', 'https://s100.iracing.com/wp-content/uploads/2025/03/Legends-Ford-Coupe_Manual_V1.pdf'],
  micro: ['Dirt Micro Sprint manual', 'https://s100.iracing.com/wp-content/uploads/2024/03/Dirt_Micro-Sprint_Manual.pdf'],
  bbm: ['Big Block Modified manual', 'https://s100.iracing.com/wp-content/uploads/2023/10/UM-Big-Block-Modified-V2.pdf'],
  dmini: ['Dirt Mini Stock manual', 'https://s100.iracing.com/wp-content/uploads/2024/09/Dirt_Mini_Stock_Manual.pdf'],
  shock: ['iRacing Shock Tuning guide', 'https://s100.iracing.com/wp-content/uploads/2021/08/Shock-Tuning-User-Guide.pdf'],
  g2010: ['iRacing Car Setup Guide, 2010', 'https://ir-core-sites.iracing.com/members/pdfs/iRacing_Car_Setup_Guide_20100910.pdf'],
  skippy: ['Skip Barber tuning guide, 2011', 'https://ir-core-sites.iracing.com/members/pdfs/Skippy_Tuning_Guide_2011_S3_080311.pdf'],
  cgtire: ['Commodore’s Garage: tire data', 'https://www.iracing.com/commodores-garage-12-tire-data/'],
  cgpress: ['Commodore’s Garage: tire pressures', 'https://www.iracing.com/commodores-garage-13-tire-pressures/'],
  cgcross: ['Commodore’s Garage: crossweight', 'https://www.iracing.com/commodores-garage-19-crossweight/'],
  cgcamber: ['Commodore’s Garage: camber', 'https://www.iracing.com/commodores-garage-23-camber/'],
  cgpush: ['Commodore’s Garage: the dreaded push-loose', 'https://www.iracing.com/commodores-garage-24-the-dreaded-push-loose/'],
  cgindex: ['Commodore’s Garage index', 'https://www.iracing.com/tag/commodores-garage/'],
  gotsetup: ['iRacing: Got Setup? (2011)', 'https://www.iracing.com/got-setup/'],
  openg: ['iRacing: Open Garage at Indianapolis (2014)', 'https://www.iracing.com/nascar-iracing-series-open-garage-indianapolis-motor-speedway/'],
  enascar: ['iRacing: fixed setup in eNASCAR (2024)', 'https://www.iracing.com/the-fixed-setup-is-in-enascar-goes-fixed-setup-racing-again-at-talladega/'],
  sporting: ['iRacing Sporting Code', 'https://ir-core-sites.iracing.com/members/pdfs/iRacing_Sporting_Code.pdf'],
  begin: ['iRacing support: setup, a beginner’s guide', 'https://support.iracing.com/support/solutions/articles/31000168572-iracing-setup-a-beginner-s-guide-on-how-to-get-started'],
  load: ['iRacing support: loading custom setups', 'https://support.iracing.com/support/solutions/articles/31000133513-load-custom-setups-onto-your-racecar-'],
  bbox: ['iRacing support: black box', 'https://support.iracing.com/support/solutions/articles/31000167257-black-box-screen-information-and-controls'],
  keys: ['iRacing support: hot-keys', 'https://support.iracing.com/support/solutions/articles/31000133517'],
  guide2009: ['iRacing Beginner’s Guide, 2009', 'https://ir-core-sites.iracing.com/members/pdfs/Beginners_Guide_100909.pdf'],
  manuals: ['iRacing user manuals', 'https://www.iracing.com/resources/user-manuals/'],
};
const srcLinks = ids => ids.map(i => `<a href="${SRC[i][1]}" rel="noopener">${SRC[i][0]}</a>`).join(', ');

// FIX[kind] = { name, items: [{ id, name, note, tries: [[setting, what to do]], src: [source ids], after }] }
const FIX = {
  road: { name: 'Road', after: 'Not every car has every setting: the MX-5 Cup manual lists no differential, brake bias or ABS, for example. Check the car’s garage.', afterSrc: ['mx5'], items: [
    { id: 'entry-us', name: 'Pushes wide on turn-in', note: 'Understeer on entry: braking and turning in, off the throttle.', tries: [
      ['Brake bias', 'Rearward: a lower front percentage.'],
      ['Differential', 'Less preload, or fewer friction faces, on cars that have them.'],
      ['Front anti-roll bar', 'Softer (fewer blades), or a softer front spring.'],
      ['Front toe', 'A little more toe-out.'],
      ['Front camber', 'More negative: more front grip, but less braking, so move the brake bias rearward too.'],
    ], src: ['m4', 'f296', 'm2', 'mx5', 'g2010'] },
    { id: 'entry-os', name: 'Rear steps out on entry', note: 'Oversteer when you lift or brake.', tries: [
      ['Brake bias', 'Forward.'],
      ['Differential', 'More preload: less lift-off oversteer and more stability on entry.'],
      ['Anti-roll bars', 'A softer rear bar, or a stiffer front bar.'],
      ['Rear toe', 'More toe-in: more stability under braking.'],
      ['Rear wing', 'Up, on cars that have one.'],
    ], src: ['m4', 'f296', 'm2', 'tcr'] },
    { id: 'mid-us', name: 'Pushes wide mid-corner', note: 'Understeer at the apex.', tries: [
      ['Anti-roll bars', 'A stiffer rear bar, or a softer front bar.'],
      ['Rear ride height', 'Higher. On the MX-5, a lower rear height means understeer.'],
      ['Aero', 'On cars with aero: a lower rear wing, or more rake (rear higher). The balance moves forward and the car rotates more.'],
      ['Cross weight', 'Back to 50% if it is above: above 50% means more understeer in left-hand corners.'],
      ['Springs', 'A softer front spring, or a stiffer rear spring.'],
    ], src: ['mx5', 'm4', 'tcr', 'm2'] },
    { id: 'mid-os', name: 'Rear steps out mid-corner', note: 'Oversteer at the apex.', tries: [
      ['Anti-roll bars', 'A stiffer front bar, or a softer rear bar.'],
      ['Rear ride height', 'Lower.'],
      ['Aero', 'Rear wing up, or less rake.'],
      ['Cross weight', 'Back to 50% if it is above: above 50% means more oversteer in right-hand corners.'],
      ['Springs', 'A stiffer front spring, or a softer rear spring.'],
    ], src: ['mx5', 'm4', 'tcr', 'm2'] },
    { id: 'exit-us', name: 'Pushes wide on the throttle', note: 'Understeer on corner exit.', tries: [
      ['Differential', 'More preload, or more friction faces: more oversteer on throttle.'],
      ['Rear damper', 'Less low-speed compression: more of it adds understeer on throttle.'],
      ['Front damper', 'Less low-speed rebound: more of it adds understeer on throttle.'],
    ], src: ['m4', 'f296'] },
    { id: 'exit-os', name: 'Rear steps out on the throttle', note: 'Power oversteer on corner exit.', tries: [
      ['Differential', 'Less preload, or fewer friction faces.'],
      ['Traction control', 'More intervention, on cars that have it. Too much stunts the exit.'],
      ['Rear damper', 'More low-speed compression.'],
      ['Rear springs and bar', 'Softer. Very stiff rear springs react badly exiting slow corners on aggressive throttle.'],
      ['Rear toe', 'More toe-in.'],
    ], src: ['m4', 'm2'] },
    { id: 'brake-f', name: 'Front tyres lock under braking', note: 'Smoke from the front.', tries: [
      ['Brake bias', 'Rearward.'],
      ['Pads and ABS', 'Less pad friction, or more ABS, on cars that have them.'],
    ], src: ['m4', 'gr86'] },
    { id: 'brake-r', name: 'Rear tyres lock under braking', note: 'The rear gets light and snaps.', tries: [
      ['Brake bias', 'Forward.'],
      ['Elantra N TCR', 'Raise the bias adjuster first, then fine-tune the rear proportioning valve.'],
    ], src: ['m4', 'tcr'] },
    { id: 'bump', name: 'Bottoms out, or fails tech', note: 'The floor hits the track.', tries: [
      ['Ride height', 'Raise it with the spring perch offsets: a lower offset raises that corner. Set too low, a car can bottom out, and a failed tech inspection is usually ride heights.'],
    ], src: ['skippy', 'mx5', 'm4', 'm2'] },
    { id: 'hot', name: 'Tyres overheat or wear fast', note: 'Read the temperatures across the tyre first: the tyre reader below does it.', tries: [
      ['Middle hotter or more worn', 'The pressure is too high: lower it.'],
      ['Middle cooler or less worn', 'The pressure is too low: raise it.'],
      ['Inside far hotter than outside', 'Too much negative camber: reduce it.'],
    ], src: ['mx5', 'cgtire', 'cgpress', 'g2010'] },
  ] },
  formula: { name: 'Formula', after: 'The FIA F4 and the Formula Vee have no adjustable differential, so use the wings, bars, pressures and brakes.', afterSrc: ['f4', 'fvee'], items: [
    { id: 'entry-us', name: 'Pushes wide on turn-in', note: 'Understeer on entry.', tries: [
      ['Brake bias', 'Rearward: a higher front percentage means understeer under braking.'],
      ['Differential', 'Less coast locking: a higher coast ramp angle, or fewer clutch plates, on the Dallara iR-01 and IR18.'],
      ['Front anti-roll bar', 'Softer.'],
      ['Front wing', 'More. It only matters at speed.'],
    ], src: ['ir18', 'ir01', 'f4'] },
    { id: 'entry-os', name: 'Rear steps out on entry', note: 'Oversteer on entry.', tries: [
      ['Brake bias', 'Forward.'],
      ['Differential', 'More coast locking: a lower coast ramp angle, or more clutch plates.'],
      ['Rear wing', 'Up.'],
      ['Front wing', 'Less.'],
    ], src: ['ir18', 'ir01', 'f4'] },
    { id: 'mid-us', name: 'Pushes wide mid-corner', note: 'Understeer at the apex.', tries: [
      ['Wings', 'More front mainplane, or less rear wing. The FIA F4 manual says more front mainplane gives more cornering in medium and fast corners and shifts the balance forward.'],
      ['Rake', 'More rake: the balance moves forward.'],
      ['Front anti-roll bar', 'Softer.'],
    ], src: ['f4', 'ir18'] },
    { id: 'mid-os', name: 'Rear steps out mid-corner', note: 'Oversteer at the apex.', tries: [
      ['Wings', 'Less front mainplane, or more rear wing: more rear wing means more understeer.'],
      ['Rake', 'Less rake: the balance moves rearward.'],
      ['Anti-roll bars', 'A stiffer front bar, or a softer rear bar.'],
    ], src: ['f4', 'ir18'] },
    { id: 'exit-us', name: 'Pushes wide on the throttle', note: 'Understeer on corner exit.', tries: [
      ['Differential', 'More clutch plates, or more preload: more oversteer on throttle.'],
    ], src: ['ir18'] },
    { id: 'exit-os', name: 'Rear steps out on the throttle', note: 'Power oversteer on corner exit.', tries: [
      ['Differential', 'Fewer clutch plates, or less preload.'],
    ], src: ['ir18'] },
  ] },
  oval: { name: 'Oval', after: 'A car that pushes in the middle of the corner and then snaps loose on exit is understeering first. The fix usually starts mid-corner, not at the exit. Settings differ by car: the Next Gen has no track bar, and stagger is on the Mini Stock, Street Stock and dirt Mini Stock.', afterSrc: ['arca', 'cgpush', 'nextgen', 'mini', 'street', 'dmini'], items: [
    { id: 'entry-t', name: 'Tight on entry', note: 'Tight: the front pushes toward the outside wall.', tries: [
      ['Stagger', 'Less front stagger, on cars that have it: more front stagger means understeer on deceleration and turn-in.'],
      ['Front bump damper', 'Softer: more front bump tightens the car under braking and on entry.'],
      ['Brake bias', 'Rearward: more front bias means understeer while braking.'],
      ['Cross weight', 'Lower: it helps rotation, but too low makes entry unstable.'],
    ], src: ['mini', 'street', 'lms', 'nextgen'] },
    { id: 'entry-l', name: 'Loose on entry', note: 'Loose: the rear steps out.', tries: [
      ['Cross weight', 'Higher: it stabilises entry.'],
      ['Packers', 'Add right-front packers: the weight reaches the right front sooner and steadies the car.'],
      ['Brake bias', 'Forward.'],
      ['Front bump damper', 'Stiffer.'],
    ], src: ['nextgen', 'lms', 'openg'] },
    { id: 'mid-t', name: 'Tight in the middle', note: 'Tight through the centre of the corner.', tries: [
      ['Cross weight', 'Lower: the ARCA manual says to decrease it if the car understeers through the centre.'],
      ['Track bar', 'Raise the left mount to help the car rotate into the centre, or raise both mounts to free it in every phase (Late Model Stock).'],
      ['Left-rear spring', 'Softer: it rolls the chassis left and frees the car.'],
      ['Rear stagger', 'More: oversteer through the centre and on throttle.'],
    ], src: ['arca', 'lms', 'mini', 'street'] },
    { id: 'mid-l', name: 'Loose in the middle', note: 'Loose through the centre of the corner.', tries: [
      ['Cross weight', 'Higher.'],
      ['Track bar', 'Lower at both ends: less rear roll stiffness, which tightens the car.'],
      ['Left-rear spring', 'Stiffer: it tightens the car.'],
      ['Rear stagger', 'Less.'],
    ], src: ['arca', 'lms', 'mini'] },
    { id: 'exit-t', name: 'Tight on exit', note: 'Tight when you get back on the throttle.', tries: [
      ['Cross weight', 'Lower: too much rear traction on throttle shows up as understeer on exit.'],
      ['Rear bump damper', 'Softer: more rear bump tightens the car on acceleration and exit.'],
      ['Front rebound', 'More right-front rebound frees the exit; more left-front rebound adds traction and understeer.'],
    ], src: ['arca', 'lms'] },
    { id: 'exit-l', name: 'Loose on exit', note: 'Loose when you get back on the throttle.', tries: [
      ['Cross weight', 'Higher: the ARCA manual says to raise it if the rear tyres spin too easily on the first of the throttle.'],
      ['Rear bump damper', 'Stiffer.'],
      ['Track bar', 'Lower the right mount: more right-rear grip.'],
      ['Left-front rebound', 'Stiffer.'],
    ], src: ['arca', 'lms'] },
    { id: 'temp', name: 'The track gets hotter or cooler', note: 'Grip changes with the track temperature.', tries: [
      ['Cross weight', 'A hotter track means less grip and often oversteer on throttle, so raise the cross weight; a cooler track needs less. The ARCA manual calls it the only adjustment needed.'],
    ], src: ['arca', 'srx'] },
  ] },
  dirt: { name: 'Dirt', after: 'These directions come from the Dirt Micro Sprint, Big Block Modified and Dirt Mini Stock manuals, the only dirt car manuals on iRacing’s manuals page. Other dirt cars may differ.', afterSrc: ['manuals'], items: [
    { id: 'tight', name: 'Tight', note: 'The front pushes.', tries: [
      ['Cross weight', 'Higher: it generally tightens the car.'],
      ['Left-rear wheel', 'More outboard: it tightens the car. The right rear is the opposite.'],
      ['Springs', 'Stiffer: bite in loose dirt and moisture.'],
      ['Right-front bump damper', 'More: understeer.'],
      ['Front rebound', 'More: understeer on throttle.'],
    ], src: ['micro', 'bbm'] },
    { id: 'loose', name: 'Loose', note: 'The rear steps out.', tries: [
      ['Cross weight', 'Lower.'],
      ['Left-rear wheel', 'More inboard: it frees the car.'],
      ['Springs', 'Softer: more roll and slower load transfer, better on rougher or slicker tracks.'],
    ], src: ['micro', 'bbm'] },
    { id: 'stagger', name: 'Stagger (Dirt Mini Stock)', note: 'The difference in tyre size left to right.', tries: [
      ['Front stagger', 'More: understeer on deceleration and turn-in.'],
      ['Rear stagger', 'More: oversteer through the centre and on throttle.'],
    ], src: ['dmini'] },
    { id: 'bite', name: 'Traction on the throttle', note: 'Dirt cars often show cross weight as bite: how much more weight is on the left rear than on the right rear.', tries: [
      ['Bite', 'More load on the left rear gives more traction on the throttle.'],
    ], src: ['cgcross'] },
  ] },
};

// chips = a container; the fixer draws two chip groups into it (the kind of car, then what it does) and the answer into `out`
function mountDiag(chips, out) {
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  let kind = 'road', id = FIX.road.items[0].id;
  const draw = () => {
    const k = FIX[kind], s = k.items.find(x => x.id === id) || k.items[0];
    chips.innerHTML = `<div class="chips" role="group" aria-label="Kind of car">${Object.entries(FIX).map(([key, v]) => `<button type="button" class="chip" data-kind="${key}" aria-pressed="${key === kind}">${esc(v.name)}</button>`).join('')}</div>
      <div class="chips" role="group" aria-label="What the car is doing">${k.items.map(x => `<button type="button" class="chip" data-id="${x.id}" aria-pressed="${x.id === s.id}">${esc(x.name)}</button>`).join('')}</div>`;
    out.innerHTML = `<h3>${esc(s.name)}</h3><p class="muted">${esc(s.note)}</p>
      <ol class="fixes">${s.tries.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>
      <p class="small muted">Try them in this order, one at a time. ${esc(k.after)}${k.afterSrc ? ` Sources: ${srcLinks(k.afterSrc)}.` : ''}</p>
      <p class="small muted">Sources: ${srcLinks(s.src)}. iRacing publishes no ranking of what to try first: the order is ours, with the fewest side effects first.</p>`;
  };
  chips.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.kind) { kind = b.dataset.kind; id = FIX[kind].items[0].id; } else id = b.dataset.id;
    draw();
    chips.querySelector(`[aria-pressed="true"][${b.dataset.kind ? 'data-kind' : 'data-id'}]`)?.focus();
  });
  draw();
}

// Phones (C49): each setting's effects, Careful note and sources fold into one <details> under its demo, so the page is
// shorter and the fixer is closer. Without JS, or wider than 60rem, everything shows.
if (matchMedia('(max-width: 60rem)').matches) document.querySelectorAll('.setting').forEach(a => {
  const parts = a.querySelectorAll(':scope > .setting__fx, :scope > .setting__care, :scope > .setting__src');
  if (!parts.length) return;
  const more = document.createElement('details'); more.className = 'setting__more';
  more.innerHTML = '<summary>What it changes, and the sources</summary>';
  parts[0].before(more); more.append(...parts);
});
