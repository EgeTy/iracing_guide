const state={cat:'s',tab:'plans',lic:'R',cars:new Set(),tracks:new Set()}; // lic: the highest licence class you hold
const $=s=>document.querySelector(s);
const CATNAME={s:'Sports Car',f:'Formula',o:'Oval',do:'Dirt oval',dr:'Dirt road',u:'Unranked'};
const hasTrack=(t,set=state.tracks)=>TRACKS[t].price===0||set.has(t)||(t===NCOMBINED&&set.has(NGP)&&set.has(NORD));
const hasCar=s=>s.cars.some(c=>CARS[c].price===0||state.cars.has(c));
const allowed=s=>LIC.indexOf(s.lic)<=LIC.indexOf(state.lic);
const inCat=()=>SERIES.filter(s=>s.cat===state.cat);
// series for the cars you picked; with nothing picked, the free-car series
const mine=()=>{
  const bought=inCat().filter(s=>allowed(s)&&s.cars.some(c=>state.cars.has(c)));
  return bought.length?bought:inCat().filter(s=>allowed(s)&&hasCar(s));
};

const storage={
  get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}},
};
// stored plans are filtered when read, never rewritten, so an older copy of this page cannot strip them
const clean=p=>({name:String(p?.name||'').slice(0,60),cat:CATNAME[p?.cat]?p.cat:'s',cars:(p?.cars||[]).filter(c=>CARS[c]?.price),tracks:(p?.tracks||[]).filter(t=>TRACKS[t]?.price)});
let saved=storage.get('iracing.plans',[]);
if(!Array.isArray(saved))saved=[];
let opened='',armed=null; // saved plan being edited; delete button waiting for a second click
// a name no saved plan uses, so a new version never overwrites an old one
function freeName(base){let name=base,n=2;while(saved.some(p=>p.name===name))name=`${base} ${n++}`;return name}

// scroll so a heading lands below the sticky header and tools bar
const jump=el=>{const t=$('.tools'),h=$('#top').offsetHeight+(getComputedStyle(t).position==='sticky'?t.offsetHeight:0);scrollTo({top:el.getBoundingClientRect().top+scrollY-h-16})};
// `minLic`: the class of a series loaded on its own. A plan that races above your licence raises it, or its schedule would be empty.
function load(cars,tracks,cat,name,from,minLic){
  state.cars=new Set(withPacks(cars.filter(c=>CARS[c].price>0)));
  state.tracks=new Set([...tracks].filter(t=>TRACKS[t].price>0));
  if(cat)state.cat=cat;
  const top=Math.max(minLic?LIC.indexOf(minLic):-1,...inCat().filter(s=>s.cars.some(c=>state.cars.has(c))).map(s=>LIC.indexOf(s.lic)));
  const raised=top>LIC.indexOf(state.lic);if(raised)state.lic=LIC[top];
  $('#planName').value=name;opened=from;
  state.tab='sched';
  say(raised?`This plan races in class ${LIC[top]} series, so My licence is now ${LIC[top]}.`:'');
  render();jump($('#sched'));
}


function planCard(p,why,buttons){
  const c=cost(p.cars.filter(x=>CARS[x].price),p.tracks);
  return `<div class="plan"><div class="row" style="gap:var(--space-xs) var(--space-md)"><b>${esc(p.name)}</b><span class="price">${money(c.total)}</span>${c.rate?`<span class="dim">(${money(c.full)} before ${c.rate*100}% off)</span>`:''}</div>
    <div class="dim">${why}</div>
    <div class="thumbs">${p.cars.map(x=>`<figure>${photo(CARS[x],'',false,true)}<figcaption>${CARS[x].name}<br>${tag(CARS[x].price)}</figcaption></figure>`).join('')}
    ${p.tracks.map(t=>`<figure>${photo(TRACKS[t],'',false,true)}<figcaption>${TRACKS[t].name}<br>${tag(TRACKS[t].price)}</figcaption></figure>`).join('')}</div>
    ${buttons}</div>`;
}

// One question: what do you want to race? Each answer is a ready plan, with its price and the weeks it covers.
const ASK=[['GT3',1,'amg3'],['Formula',5,'sf23'],['Oval',10,'ngc'],['Cheapest',0,'mx5']]; // label, index in PLANS, photo
let asked=null;
const planTotal=p=>cost(p.cars.filter(x=>CARS[x].price),p.tracks).total;
const priceText=n=>n?money(n):'Free';
// the weeks that have a race on a free track or one of the plan's tracks, in the series that take its cars
const raceWeeks=p=>{const cars=new Set(p.cars),tr=new Set(p.tracks),ss=SERIES.filter(s=>s.cat===(p.cat||'s')&&!s.byWeek&&s.cars.some(c=>cars.has(c)));return Array.from({length:12},(_,w)=>ss.some(s=>s.weeks[w]!=null&&hasTrack(s.weeks[w],tr)))};
const topLic=(cat,cars)=>LIC[Math.max(0,...SERIES.filter(s=>s.cat===cat&&s.cars.some(c=>cars.includes(c))).map(s=>LIC.indexOf(s.lic)))];
const shareLink=(cat,lic,cars,tracks)=>`${location.href.split('#')[0]}#cat=${cat}&lic=${lic}&cars=${[...cars].join(',')}&tracks=${[...tracks].join(',')}`;
async function share(url,out=say){
  try{await navigator.clipboard.writeText(url);out('Link copied. Anyone who opens it gets this plan.')}
  catch{out('Copy this link: '+url)}
}
function renderAsk(){
  document.querySelectorAll('[data-ask]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ask===asked));
  const el=$('#askOut');if(!el)return;
  if(asked===null){el.innerHTML='';return}
  const p=PLANS[asked],t=planTotal(p),wk=raceWeeks(p),n=wk.filter(Boolean).length;
  el.innerHTML=`<div class="ask__out"><span class="fig ${t?'price':'free'}">${priceText(t)}</span><div class="stack"><h3>${esc(p.name)}</h3><p class="dim">${p.why}</p>
    <div class="weeks" role="img" aria-label="${n} of 12 weeks have a race you can enter">${wk.map(on=>`<span class="${on?'race':''}"></span>`).join('')}</div>
    <p class="small muted">${n} of 12 weeks have a race you can enter with this plan.</p>
    <p class="row"><button class="btn btn--primary" data-plan="${asked}">Open this plan</button><button class="btn" data-share="${asked}" type="button">Share this plan</button><span class="free small sharemsg" role="status"></span></p></div></div>`;
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-ask]'),s=e.target.closest('[data-share],#share');
  if(a){asked=+a.dataset.ask;renderAsk()}
  else if(s){
    const p=s.dataset.share!==undefined?PLANS[+s.dataset.share]:null;
    if(p)share(shareLink(p.cat||'s',topLic(p.cat||'s',p.cars),p.cars.filter(c=>CARS[c].price),p.tracks.filter(t=>TRACKS[t].price)),m=>s.parentElement.querySelector('.sharemsg').textContent=m);
    else share(shareLink(state.cat,state.lic,state.cars,state.tracks));
  }
});

function renderPlans(){
  const own=saved.map((raw,i)=>{const p=clean(raw);return planCard(p,CATNAME[p.cat],
    `<button class="btn" data-mine="${i}">Open<span class="visually-hidden">: ${esc(p.name)}</span></button> <button class="btn btn--del" data-del="${i}">${armed===i?'Click again to delete':'Delete'}<span class="visually-hidden">: ${esc(p.name)}</span></button>`)}).join('');
  // road and formula list both, so a Formula car is not hidden behind the switch at the top
  const ready=(state.cat==='s'||state.cat==='f'?[state.cat,state.cat==='s'?'f':'s']:[state.cat]).map(cat=>`<h2>Ready plans: ${CATNAME[cat]}</h2>`
    +PLANS.map((p,i)=>(p.cat||(state.cat==='f'?'f':'s'))!==cat?'':planCard(p,p.why,`<button class="btn" data-plan="${i}">Open this plan<span class="visually-hidden">: ${esc(p.name)}</span></button>`)).join('')).join('');
  // ready plans lead; saved plans come first only when there are some
  $('#plans').innerHTML=`<section class="ask" aria-labelledby="askH"><h2 id="askH">What do you want to race?</h2>
    <div class="ask__cards">${ASK.map(([n,i,c])=>`<button class="tile ask__card" type="button" data-ask="${i}" aria-pressed="false">${photo(CARS[c],'',false,true)}<span class="tile__cap"><b>${n}</b><span>${priceText(planTotal(PLANS[i]))}</span></span></button>`).join('')}</div><div id="askOut" aria-live="polite"></div></section>
    ${saved.length?`<h2>My plans (saved in this browser)</h2>${own}`:''}<p class="dim">To make your own version: open a ready plan, change cars or tracks, name it at the top and press Save.</p>${ready}`;
  renderAsk();
}

function renderAll(){
  // a one-car plan makes no sense where the car changes weekly; the weekly schedule covers it
  const rows=inCat().map((s,i)=>({s,i,a:plan(s,8),b:plan(s,12)})).filter(r=>!r.s.byWeek).sort((x,y)=>LIC.indexOf(x.s.lic)-LIC.indexOf(y.s.lic)||x.a.price-y.a.price);
  $('#all').innerHTML=`<h2>Every series, priced (${rows.length})</h2>
  <p class="dim">One car plus the fewest tracks. Switch the racing category at the top. Where a series takes many cars, the first or the free one is shown.</p>
  <div class="scroll"><table><tr><th>Series</th><th>Car</th><th>Weeks on free tracks</th><th>Buy for 8 weeks</th><th>Price</th><th>All weeks</th><th></th></tr>
  ${rows.map(({s,a,b,i})=>`<tr><td><span class="lic ${s.lic}">${s.lic}</span>${s.name}${allowed(s)?'':`<div class="dim">needs a class ${s.lic} licence</div>`}</td>
    <td>${photo(CARS[a.car],'mini',false,true)}${CARS[a.car].name}</td><td>${a.free} of ${a.total}</td>
    <td>${[...a.buy].map(t=>TRACKS[t].name).join(', ')||'nothing'}${a.total<8?`<div class="dim">series has only ${a.total} weeks</div>`:''}</td>
    <td class="price">${money(a.price)}</td><td class="price">${money(b.price)}</td>
    <td><button class="btn" data-load="${i}">Load<span class="visually-hidden"> ${esc(s.name)}</span></button></td></tr>`).join('')}</table></div>`;
}

// the two car packs: said where their cars are on screen
const PACKNOTE=`<p class="small muted" style="margin-top:var(--space-lg);max-width:80ch">Two pairs of cars are one purchase each: the ${PACKS.map(p=>p.name).join(' and the ')}. The planner charges each pair once, at $11.95, iRacing's standard price for a new car. The store is behind a login, so that price is worked out, not read from it. Sources: <a href="https://www.iracing.com/iracing-101-new-street-stocks/" rel="noopener">iRacing 101: new Street Stocks</a>, <a href="https://support.iracing.com/support/solutions/articles/31000179517-2026-season-4-initial-release-notes-2026-09-09-01-" rel="noopener">2026 Season 4 release notes</a>, <a href="https://support.iracing.com/support/solutions/articles/31000140123-how-much-does-it-cost-to-use-iracing" rel="noopener">iRacing support: how much does it cost</a>.</p>`;
function renderCars(){
  const groups={};
  Object.values(CARS).forEach(c=>{
    const n=inCat().filter(s=>s.cars.includes(c.id)).length; // the cars of the category you picked at the top
    if(n)(groups[c.group]||=[]).push({c,n});
  });
  $('#cars').innerHTML=Object.entries(groups).map(([g,list])=>`<h2>${g}</h2><div class="grid">${list.map(({c,n})=>
    `<button class="card" data-car="${c.id}" aria-pressed="${c.price===0||state.cars.has(c.id)}" ${c.price?'':'disabled'}>${photo(c,'',false,true)}<span>${c.name}</span><span>${tag(c.price)} <span class="dim">${n} series${packOf(c.id)?`, one purchase with the ${packOf(c.id).ids.filter(x=>x!==c.id).map(x=>CARS[x].name).join(', ')}`:''}</span></span></button>`).join('')}</div>`).join('')
    +(Object.values(groups).flat().some(({c})=>packOf(c.id))?PACKNOTE:'');
}

// the car you would drive: one you picked, else a free one, else the first option
const driveCar=s=>CARS[s.cars.find(c=>state.cars.has(c))||s.cars.find(c=>!CARS[c].price)||s.cars[0]];
const canRace=(s,w)=>hasCar(s.byWeek?{cars:s.byWeek[w]}:s);
const carCell=s=>s.byWeek?'<div class="warn">A different car every week (see Weekly schedule)</div>':hasCar(s)?`<div class="free">Car: ${driveCar(s).name}</div>`
  :`<div class="warn">Needs: ${needs(s)}</div><select data-addcar aria-label="Add a car for ${s.name}"><option value="">Add a car…</option>${s.cars.map(c=>`<option value="${c}">${CARS[c].name} (${money(CARS[c].price)})</option>`).join('')}</select>`;
const byReady=(a,b)=>LIC.indexOf(b.lic)-LIC.indexOf(a.lic)||hasCar(b)-hasCar(a); // highest class first, it is the goal
const owned=s=>s.weeks.filter(t=>t!=null&&hasTrack(t)).length;

const openTracks=new Set();
function pickedPanel(){
  if(!state.tracks.size)return '<p class="dim">Pick a track and this shows every series that races there and the car it needs.</p>';
  return '<h2>Your picked tracks: what races there, and with which car</h2>'+[...state.tracks].reverse().map(t=>{
    const ids=t===NORD&&hasTrack(NCOMBINED)?[NORD,NCOMBINED]:[t];
    const list=inCat().filter(s=>allowed(s)&&s.weeks.some(x=>ids.includes(x))).sort(byReady);
    return `<details data-t="${t}" ${openTracks.has(t)?'open':''}><summary><b>${TRACKS[t].name}</b> ${list.length?`${list.length} series race here, you have the car for ${list.filter(hasCar).length}`:`no ${CATNAME[state.cat]} series here (switch at the top)`}</summary>
    ${list.length?`<div class="scroll"><table><tr><th>Series</th><th>Week</th><th>Car</th></tr>${list.map(s=>{
      const w=s.weeks.flatMap((x,i)=>ids.includes(x)?[i+1]:[]);
      return `<tr><td><span class="lic ${s.lic}">${s.lic}</span>${s.name}</td><td>${w.length===12?'every week':w.join(', ')}</td><td>${s.byWeek?'':photo(driveCar(s),'mini',false,true)}${carCell(s)}</td></tr>`}).join('')}</table></div>`:''}</details>`;
  }).join('');
}

function renderTracks(){
  const list=mine();
  const carsHere=series=>{
    const count=new Map();
    series.flatMap(carParts).forEach(p=>count.set(p,(count.get(p)||0)+1));
    const p=[...count].sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
    return p.slice(0,4).join(', ')+(p.length>4?` +${p.length-4} more`:'');
  };
  const rows=TRACKS.filter(t=>t.id!==NCOMBINED)
    .map(t=>({t,all:inCat().filter(s=>allowed(s)&&s.weeks.includes(t.id)),n:state.cars.size?list.filter(s=>s.weeks.includes(t.id)).length:0}))
    .filter(r=>r.all.length||state.tracks.has(r.t.id))
    .sort((a,b)=>b.n-a.n||b.all.length-a.all.length||a.t.name.localeCompare(b.t.name));
  const group=(title,f)=>`<h2>${title}</h2><div class="grid">${rows.filter(f).map(({t,all,n})=>
    `<button class="card" data-track="${t.id}" aria-pressed="${hasTrack(t.id)}" ${t.price?'':'disabled'}>${photo(t,'',false,true)}<span>${t.name}</span><span>${tag(t.price)} <span class="dim">${all.length} series${state.cars.size?`, ${n} with your cars`:''}</span></span><span class="dim cars">Cars: ${carsHere(all)||'none here'}</span></button>`).join('')}</div>`;
  $('#tracks').innerHTML=pickedPanel()+group('Paid tracks, most useful first',r=>r.t.price>0)+group('Free tracks (already yours)',r=>r.t.price===0);
}

function renderSched(){
  const yours=mine();
  const picked=t=>t!=null&&(state.tracks.has(t)||(t===NCOMBINED&&hasTrack(t)));
  // also list series that use a picked track even without the car, so the missing car is visible
  const list=[...yours,...inCat().filter(s=>allowed(s)&&!yours.includes(s)&&s.weeks.some(picked))].sort((a,b)=>byReady(a,b)||owned(b)-owned(a));
  const weeks=[...Array(12).keys()];
  const open=weeks.map(w=>list.filter(s=>canRace(s,w)&&s.weeks[w]!=null&&hasTrack(s.weeks[w])).length);
  $('#sched').innerHTML=`<h2>Weekly schedule</h2>
  <p class="dim"><span class="free">Green, Race</span> = you can race it. <span class="warn">Amber, Need car</span> = you have the track but not a car. Grey, with a price = track not picked. Click a week to add or remove its track. You have a race in ${open.filter(Boolean).length} of 12 weeks.</p>
  <div class="scroll scroll--tall"><table class="sched"><thead><tr><th>Series</th>${weeks.map(w=>`<th>Week ${w+1}<div class="dim">${weekDate(w)}</div><div class="dim">${open[w]} open</div></th>`).join('')}</tr></thead><tbody>
  ${list.map(s=>`<tr><td><span class="lic ${s.lic}">${s.lic}</span>${s.name}${carCell(s)}<div class="dim">${owned(s)} of ${s.weeks.filter(t=>t!=null).length} tracks</div></td>
  ${weeks.map(w=>{const t=s.weeks[w];if(t==null)return'<td class="dim">–</td>';const has=hasTrack(t),car=canRace(s,w),T=TRACKS[t];
    const inner=`${photo(T,'',false,true)}${T.name}<br>${has?(car?'Race':'Need car'):T.price&&t!==NCOMBINED?money(T.price):'GP + Nordschleife'}${s.byWeek?`<div>${needs({cars:s.byWeek[w]})}</div>`:''}`;
    // free tracks are already yours, so they get no button; the combined ring is only added, never removed
    const cell=T.price>0&&!(t===NCOMBINED&&has)?`<button type="button" class="wk__btn" data-track="${t}" aria-pressed="${has}" aria-label="${esc(`Week ${w+1}, ${T.name}, ${T.price&&t!==NCOMBINED?money(T.price):'GP and Nordschleife'}, ${car?'car ready':'car needed'}`)}">${inner}</button>`:`<div class="wk__btn">${inner}</div>`;
    return `<td class="wk ${!has?'no':car?'yes':'need'}">${cell}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;
}

// the parts of render() a plan-name keystroke needs: remember the plan and label the Save button
function sync(){
  storage.set('iracing.current',{name:$('#planName').value,cat:state.cat,cars:[...state.cars],tracks:[...state.tracks],opened,lic:state.lic});
  $('#save').textContent=saved.some(p=>p.name===$('#planName').value.trim())?'Update saved plan':'Save new plan';
}
function render(){
  sync();
  const c=cost(state.cars,state.tracks);
  document.querySelectorAll('[data-sum]').forEach(el=>el.innerHTML=`${c.items} item${c.items===1?'':'s'}${c.rate?`, ${money(c.full)} − ${c.rate*100}%`:''} <b>${money(c.total)}</b>`);
  document.querySelectorAll('[data-lic]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lic===state.lic));
  document.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===state.cat));
  document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===state.tab));
  document.querySelectorAll('.app section').forEach(s=>s.hidden=s.id!==state.tab);
  ({plans:renderPlans,all:renderAll,cars:renderCars,tracks:renderTracks,sched:renderSched})[state.tab]();
}

const toggle=(set,v)=>set.has(v)?set.delete(v):set.add(v);
const say=msg=>$('#saveMsg').textContent=msg;

function save(){
  const name=$('#planName').value.trim()||freeName('My plan');
  const i=saved.findIndex(p=>p.name===name);
  // typing the name of another saved plan must not silently replace it
  if(i>=0&&name!==opened){opened=name;return say(`"${name}" already exists. Press Save again to replace it, or type another name.`)}
  const p={name,cat:state.cat,cars:[...state.cars],tracks:[...state.tracks]};
  const next=i>=0?saved.map((old,j)=>j===i?p:old):[...saved,p];
  if(!storage.set('iracing.plans',next))return say('Could not save: this browser blocks storage for this page.');
  saved=next;$('#planName').value=opened=name;
  say(`Saved "${name}". You find it under Plans.`);
  render();
}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-lic],[data-cat],[data-tab],[data-car],[data-track],[data-plan],[data-load],[data-mine],[data-del],#clear,#save');
  if(!el)return;
  const d=el.dataset;
  say('');
  if(d.del===undefined)armed=null;
  if(el.id==='save')return save();
  if(d.lic){state.lic=d.lic}
  else if(d.cat){state.cat=d.cat}
  else if(d.tab)state.tab=d.tab;
  else if(d.car){
    {const on=!state.cars.has(d.car);withPacks([d.car]).forEach(c=>on?state.cars.add(c):state.cars.delete(c))} // a pack is picked or dropped whole
    // follow a newly picked car to its category, or its series would not show
    if(state.cars.has(d.car)&&!inCat().some(s=>s.cars.includes(d.car)))state.cat=(SERIES.find(s=>s.cars.includes(d.car))||{cat:state.cat}).cat;
  }
  else if(d.track){
    const t=+d.track;
    if(t===NCOMBINED){state.tracks.add(NGP);state.tracks.add(NORD)}
    else if(TRACKS[t].price){toggle(state.tracks,t);if(state.tracks.has(t))openTracks.add(t)}
  }
  else if(d.plan){const p=PLANS[+d.plan];return load(p.cars,p.tracks,p.cat,freeName(p.name+' (my version)'),'')}
  else if(d.load){const s=inCat()[+d.load],a=plan(s,8);return load([a.car],a.buy,'',freeName(s.name),'',s.lic)}
  else if(d.mine){const p=clean(saved[+d.mine]);return load(p.cars,p.tracks,p.cat,p.name,p.name)}
  else if(d.del!==undefined){
    const i=+d.del;
    if(armed!==i)armed=i;
    else{
      const next=saved.filter((_,j)=>j!==i);
      if(storage.set('iracing.plans',next))saved=next;else say('Could not delete: storage is blocked.');
      armed=null;
    }
  }
  else{state.cars.clear();state.tracks.clear();openTracks.clear();$('#planName').value=opened=''}
  const y=scrollY,k=d.car?`[data-car="${d.car}"]`:d.track?`[data-track="${d.track}"]`:'',box=$('.scroll--tall'),top=box?box.scrollTop:0;
  render();scrollTo(0,y);
  // cards and schedule cells are rebuilt: give focus and the table's own scroll back, or a keyboard user restarts from the top of the page
  if($('.scroll--tall'))$('.scroll--tall').scrollTop=top;
  if(k&&e.detail===0){const n=$(`#${state.tab} ${k}`);if(n)n.focus({preventScroll:true})}
});
document.addEventListener('change',e=>{
  if(!e.target.matches('[data-addcar]')||!e.target.value)return;
  withPacks([e.target.value]).forEach(c=>state.cars.add(c));
  const y=scrollY;render();scrollTo(0,y);
});
// toggle does not bubble, so listen while capturing: keeps opened track lists open across re-renders
document.addEventListener('toggle',e=>{const t=+e.target.dataset.t;if(t||e.target.dataset.t==='0')e.target.open?openTracks.add(t):openTracks.delete(t)},true);
$('#planName').addEventListener('input',()=>{say('');sync()});
$('#planName').addEventListener('keydown',e=>{if(e.key==='Enter')save()});

// self-check: data transcription and price maths
console.assert(RAW.reduce((a,s)=>a+s.weeks.reduce((x,t)=>x+(t||0),0),0)===114841,'schedule data changed');
console.assert(SETS.flat().every(c=>CARS[c]),'unknown car id');
console.assert(RAW.every(s=>s.weeks.every(t=>t===null||TRACKS[t])),'unknown track id');
console.assert(TRACKS.length===154&&Object.keys(CARS).length===151&&RAW.length===133&&SETS.length===97,'data size changed'); // WO4: 63 tracks, 70 cars, 72 series and 49 car sets added
console.assert(LIC==='RDCBA'&&RAW.every(s=>LIC.includes(s.lic))&&RAW.every(s=>s.cat in CATNAME),'licence or category code'); // class A and the oval, dirt and unranked codes
console.assert(Object.values(CARS).every(c=>c.big&&c.img&&c.small)&&TRACKS.every(t=>t.kind&&t.region),'car photo or track kind missing');
console.assert(money(cost(['amg3'],[61,66,30,73,17]).total)==='$73.70','price maths');
console.assert(cost(['ssc','sse','c420','caca'],[]).items===2&&money(cost(['ssc','sse','c420','caca'],[]).total)==='$23.90'&&withPacks(['caca']).includes('c420'),'a car pack is one purchase');
console.assert(JSON.stringify(clean({name:'x',cars:['amg3','nope','mx5'],tracks:[17,9999]}))==='{"name":"x","cat":"s","cars":["amg3"],"tracks":[17]}','saved plan cleanup');
console.assert(esc('<img>')==='&#60;img&#62;','name escaping');
console.assert(weekDate(0)==='15 Dec'&&weekDate(11)==='2 Mar','week dates');
console.assert(RING.flat().every(c=>CARS[c])&&PLANS.every(p=>p.cars.every(c=>CARS[c])&&p.tracks.every(t=>TRACKS[t]?.price)),'bad Ring Meister car or ready plan');

const last=storage.get('iracing.current',null);
if(last){
  const p=clean(last);
  state.cat=p.cat;state.cars=new Set(withPacks(p.cars));state.tracks=new Set(p.tracks);
  $('#planName').value=p.name;opened=String(last.opened||'');
  state.lic=LIC.includes(last.lic)?last.lic:last.canB===false?'C':last.canB?'B':'R'; // canB: what an older copy of this page saved
}
// planner/#plan=1 opens that ready plan (the home page links here).
// #car=id and #track=n add that item to your picks (the car and track dialogs link here).
// #cat=s&lic=B&cars=amg3,sf23&tracks=6,17 is a shared plan: it replaces your picks (the Share button makes it).
const H=new URLSearchParams(location.hash.slice(1));
const hashIds=k=>(H.get(k)||'').split(',').filter(Boolean);
if(H.has('plan')&&PLANS[+H.get('plan')]){
  const p=PLANS[+H.get('plan')];
  load(p.cars,p.tracks,p.cat,freeName(p.name+' (my version)'),'');
}else if(H.has('cars')||H.has('tracks')){
  state.cars=new Set(withPacks(hashIds('cars').filter(c=>CARS[c]?.price)));state.tracks=new Set(hashIds('tracks').map(Number).filter(t=>TRACKS[t]?.price));
  if(CATNAME[H.get('cat')])state.cat=H.get('cat');
  if(LIC.includes(H.get('lic')))state.lic=H.get('lic');
  state.tab='sched';$('#planName').value='';say('Opened a shared plan.');render();
}else if(CARS[H.get('car')]||(H.has('track')&&TRACKS[+H.get('track')])){
  const c=CARS[H.get('car')]?H.get('car'):null,t=H.has('track')&&TRACKS[+H.get('track')]?+H.get('track'):null;
  if(c){
    if(CARS[c].price)withPacks([c]).forEach(x=>state.cars.add(x));
    const own=SERIES.find(s=>s.cars.includes(c));if(own)state.cat=own.cat;
    state.tab=CARS[c].price?'cars':'sched';
  }
  if(t!=null){
    if(TRACKS[t].price)state.tracks.add(t);
    if(!inCat().some(s=>s.weeks.includes(t))){const own=SERIES.find(s=>s.weeks.includes(t));if(own)state.cat=own.cat}
    if(!c)state.tab=TRACKS[t].price?'tracks':'plans';
  }
  render();
}else render();
if(location.hash)history.replaceState(null,'',location.pathname);
addEventListener('hashchange',()=>{if(/^#(plan|car|track|cat|cars|tracks)=/.test(location.hash))location.reload()}); // a link pasted into this tab; not the skip link

// export / import: plans live in this browser only, so a file is the way to move them
document.addEventListener('click',e=>{
  if(!e.target.closest('#exportPlans'))return;
  const a=Object.assign(document.createElement('a'),{href:URL.createObjectURL(new Blob([JSON.stringify({plans:saved},null,1)],{type:'application/json'})),download:'iracing-plans.json'});
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
});
document.addEventListener('change',e=>{
  if(e.target.id!=='importPlans'||!e.target.files[0])return;
  e.target.files[0].text().then(t=>{
    const data=JSON.parse(t),list=(Array.isArray(data)?data:data.plans).map(clean).filter(p=>p.name);
    const next=[...saved];
    for(const p of list){let name=p.name,n=2;while(next.some(x=>x.name===name))name=`${p.name} ${n++}`;next.push({...p,name})}
    if(!storage.set('iracing.plans',next))return say('Could not import: this browser blocks storage for this page.');
    saved=next;say(`Imported ${list.length} plan${list.length===1?'':'s'}.`);render();
  }).catch(()=>say('That file is not a plan export.')).finally(()=>{e.target.value=''});
});
