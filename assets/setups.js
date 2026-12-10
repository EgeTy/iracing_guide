// Setup diagnosis data and the picker used on the home page and the Setups page.
// General vehicle-dynamics starting points, not car-specific numbers: every car has its own ranges.
const SYMPTOMS = [
  { id: 'us-slow', name: 'Pushes wide in slow corners', note: 'Understeer: the front gives up before the rear.', fixes: [
    ['Front anti-roll bar', 'Softer, or the rear stiffer. Gives the front more grip mid-corner.'],
    ['Brake bias', 'A click rearward. A lighter front on turn-in helps the car rotate.'],
    ['Front camber', 'More negative, but only while the inside edge of the tyre stays cooler than the middle.'],
    ['Front tyre pressure', 'Lower a little if the middle of the tyre runs hotter than the edges.'],
  ] },
  { id: 'us-fast', name: 'Pushes wide in fast corners', note: 'Understeer that grows with speed: aero balance.', fixes: [
    ['Front wing', 'More angle, or the rear wing less. Moves downforce to the front.'],
    ['Front ride height', 'Lower, within the car’s legal limit. Tilts the car nose-down.'],
    ['Front springs', 'Softer, if the car allows it and does not bottom out.'],
  ] },
  { id: 'os-exit', name: 'Rear steps out on throttle', note: 'Power oversteer on corner exit.', fixes: [
    ['Differential power lock', 'Less. A more open diff stops the rear wheels fighting each other.'],
    ['Rear anti-roll bar', 'Softer, or the front stiffer. Adds rear grip on exit.'],
    ['Rear wing', 'More angle. Helps most in medium and fast corners.'],
    ['Rear tyre pressure', 'A touch lower if the rear tyres are overheating in the middle.'],
  ] },
  { id: 'os-entry', name: 'Rear snaps when you lift or brake', note: 'Entry oversteer: the rear gets light.', fixes: [
    ['Brake bias', 'Forward. More front brake keeps the rear settled.'],
    ['Differential coast lock', 'More, if the car has it. A locked rear is more stable off throttle.'],
    ['Rear toe', 'More toe-in. A calmer, more stable rear.'],
    ['Rear anti-roll bar', 'Softer. The rear keeps more grip when the weight shifts forward.'],
  ] },
  { id: 'lock-f', name: 'Front tyres lock under braking', note: 'Smoke from the front, the car will not turn in.', fixes: [
    ['Brake bias', 'Rearward, one click at a time.'],
    ['Brake pressure', 'Lower, if the car has the setting.'],
    ['ABS', 'If the car has adjustable ABS, a stronger setting helps. Fixed series may not allow it.'],
  ] },
  { id: 'hot', name: 'Tyres overheat or wear fast', note: 'Read the temperatures across the tyre first.', fixes: [
    ['Middle hotter than the edges', 'Pressure is too high. Lower it.'],
    ['Edges hotter than the middle', 'Pressure is too low. Raise it.'],
    ['Inside hotter than the outside', 'Too much negative camber. Reduce it.'],
    ['Outside hotter than the inside', 'Too little camber. Add some.'],
  ] },
  { id: 'bump', name: 'Bottoms out or skips on kerbs', note: 'The floor hits the track.', fixes: [
    ['Ride height', 'Raise it, front and rear, in small steps.'],
    ['Springs and bump stops', 'Stiffer springs or bump stops stop the car using up its travel.'],
    ['Line', 'Take less kerb. It is often the fastest fix.'],
  ] },
];

// draws the chip row into `chips` and the fixes for the chosen symptom into `out`
function mountDiag(chips, out) {
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const show = id => {
    const s = SYMPTOMS.find(x => x.id === id);
    chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
    out.innerHTML = `<h3>${esc(s.name)}</h3><p class="muted">${esc(s.note)}</p>
      <ul class="fixes">${s.fixes.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul>
      <p class="small muted">Change one thing, run five laps, compare. Treat these as starting points: every car has its own ranges.</p>`;
  };
  chips.innerHTML = SYMPTOMS.map(s => `<button type="button" class="chip" data-id="${s.id}" aria-pressed="false">${esc(s.name)}</button>`).join('');
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.id); });
  show(SYMPTOMS[0].id);
}
