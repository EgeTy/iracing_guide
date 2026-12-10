const state={cat:'s',tab:'plans',cars:new Set(),tracks:new Set()};
const $=s=>document.querySelector(s);
const hasTrack=(t,set=state.tracks)=>TRACKS[t].price===0||set.has(t)||(t===NCOMBINED&&set.has(NGP)&&set.has(NORD));
const hasCar=s=>s.cars.some(c=>CARS[c].price===0||state.cars.has(c));
const allowed=s=>s.lic!=='B'||$('#canB').checked;
const inCat=()=>SERIES.filter(s=>s.cat===state.cat);
// series for the cars you picked; with nothing picked, the free-car series
const mine=()=>{
  const bought=inCat().filter(s=>allowed(s)&&s.cars.some(c=>state.cars.has(c)));
  return bought.length?bought:inCat().filter(s=>allowed(s)&&hasCar(s));
};

// cheapest way to reach `need` race weeks: free tracks first, then the paid track that fills most weeks
function plan(s,need){
  const count=new Map();
  s.weeks.forEach(t=>t!==null&&count.set(t,(count.get(t)||0)+1));
  const total=s.weeks.filter(t=>t!==null).length;
  need=Math.min(need,total);
  const popular=t=>SERIES.filter(x=>x.weeks.includes(t)).length;
  let covered=0;
  for(const [t,n] of count)if(TRACKS[t].price===0)covered+=n;
  const free=covered,buy=new Set();
  const paid=[...count.keys()].filter(t=>TRACKS[t].price>0).sort((a,b)=>count.get(b)-count.get(a)||popular(b)-popular(a));
  for(const t of paid){
    if(covered>=need)break;
    (t===NCOMBINED?[NGP,NORD]:[t]).forEach(x=>buy.add(x));
    covered+=count.get(t);
  }
  const car=s.cars.find(c=>CARS[c].price===0)||s.cars[0];
  return{car,buy,free,need,total,price:cost([car],buy).total};
}

const storage={
  get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}},
};
// stored plans are filtered when read, never rewritten, so an older copy of this page cannot strip them
const clean=p=>({name:String(p?.name||'').slice(0,60),cat:p?.cat==='f'?'f':'s',cars:(p?.cars||[]).filter(c=>CARS[c]?.price),tracks:(p?.tracks||[]).filter(t=>TRACKS[t]?.price)});
let saved=storage.get('iracing.plans',[]);
if(!Array.isArray(saved))saved=[];
let opened='',armed=null; // saved plan being edited; delete button waiting for a second click
// a name no saved plan uses, so a new version never overwrites an old one
function freeName(base){let name=base,n=2;while(saved.some(p=>p.name===name))name=`${base} ${n++}`;return name}

function load(cars,tracks,cat,name,from){
  state.cars=new Set(cars.filter(c=>CARS[c].price>0));
  state.tracks=new Set([...tracks].filter(t=>TRACKS[t].price>0));
  if(cat)state.cat=cat;
  $('#planName').value=name;opened=from;
  state.tab='sched';
  render();scrollTo(0,0);
}


function planCard(p,why,buttons){
  const c=cost(p.cars.filter(x=>CARS[x].price),p.tracks);
  return `<div class="plan"><div class="row" style="gap:var(--space-xs) var(--space-md)"><b>${esc(p.name)}</b><span class="price">${money(c.total)}</span>${c.rate?`<span class="dim">(${money(c.full)} before ${c.rate*100}% off)</span>`:''}</div>
    <div class="dim">${why}</div>
    <div class="thumbs">${p.cars.map(x=>`<figure>${photo(CARS[x])}<figcaption>${CARS[x].name}<br>${tag(CARS[x].price)}</figcaption></figure>`).join('')}
    ${p.tracks.map(t=>`<figure>${photo(TRACKS[t])}<figcaption>${TRACKS[t].name}<br>${tag(TRACKS[t].price)}</figcaption></figure>`).join('')}</div>
    ${buttons}</div>`;
}

function renderPlans(){
  const own=saved.map((raw,i)=>{const p=clean(raw);return planCard(p,p.cat==='f'?'Formula':'Sports Car',
    `<button data-mine="${i}">Open</button> <button data-del="${i}">${armed===i?'Click again to delete':'Delete'}</button>`)}).join('');
  // both categories are listed, so a Formula car is not hidden behind the switch at the top
  const ready=[state.cat,state.cat==='s'?'f':'s'].map(cat=>`<h2>Ready plans: ${cat==='s'?'Sports Car':'Formula'}</h2>`
    +PLANS.map((p,i)=>(p.cat||state.cat)!==cat?'':planCard(p,p.why,`<button data-plan="${i}">Open and show weekly schedule</button>`)).join('')).join('');
  $('#plans').innerHTML=`<h2>My plans (saved in this browser)</h2>${own||'<p class="dim">Nothing saved yet. Open a ready plan or pick your own cars and tracks, name it at the top and press Save.</p>'}
    <p class="dim">To make your own version: open a ready plan, change cars or tracks, then press Save.</p>${ready}`;
}

function renderAll(){
  // a one-car plan makes no sense where the car changes weekly; the weekly schedule covers it
  const rows=inCat().map((s,i)=>({s,i,a:plan(s,8),b:plan(s,12)})).filter(r=>!r.s.byWeek).sort((x,y)=>LIC.indexOf(x.s.lic)-LIC.indexOf(y.s.lic)||x.a.price-y.a.price);
  $('#all').innerHTML=`<h2>Every series: what to buy and what it costs (${rows.length})</h2>
  <p class="dim">One car plus the fewest tracks. Switch Sports Car / Formula at the top. Where a series takes many cars, the first or the free one is shown.</p>
  <div class="scroll"><table><tr><th>Series</th><th>Car</th><th>Weeks on free tracks</th><th>Buy for 8 weeks</th><th>Price</th><th>All weeks</th><th></th></tr>
  ${rows.map(({s,a,b,i})=>`<tr><td><span class="lic ${s.lic}">${s.lic}</span>${s.name}${allowed(s)?'':'<div class="dim">needs B or SR 4.0+</div>'}</td>
    <td>${photo(CARS[a.car],'mini')}${CARS[a.car].name}</td><td>${a.free} of ${a.total}</td>
    <td>${[...a.buy].map(t=>TRACKS[t].name).join(', ')||'nothing'}${a.total<8?`<div class="dim">series has only ${a.total} weeks</div>`:''}</td>
    <td class="price">${money(a.price)}</td><td class="price">${money(b.price)}</td>
    <td><button data-load="${i}">Load</button></td></tr>`).join('')}</table></div>`;
}

function renderCars(){
  const groups={};
  Object.values(CARS).forEach(c=>{
    const n=SERIES.filter(s=>s.cars.includes(c.id)).length;
    if(n)(groups[c.group]||=[]).push({c,n});
  });
  $('#cars').innerHTML=Object.entries(groups).map(([g,list])=>`<h2>${g}</h2><div class="grid">${list.map(({c,n})=>
    `<button class="card" data-car="${c.id}" aria-pressed="${c.price===0||state.cars.has(c.id)}" ${c.price?'':'disabled'}>${photo(c)}<span>${c.name}</span><span>${tag(c.price)} <span class="dim">${n} series</span></span></button>`).join('')}</div>`).join('');
}

// the car you would drive: one you picked, else a free one, else the first option
const driveCar=s=>CARS[s.cars.find(c=>state.cars.has(c))||s.cars.find(c=>!CARS[c].price)||s.cars[0]];
const canRace=(s,w)=>hasCar(s.byWeek?{cars:s.byWeek[w]}:s);
const carCell=s=>s.byWeek?'<div class="warn">A different car every week (see Weekly schedule)</div>':hasCar(s)?`<div class="free">Car: ${driveCar(s).name}</div>`
  :`<div class="warn">Needs: ${needs(s)}</div><select data-addcar aria-label="Add a car for ${s.name}"><option value="">Add a car…</option>${s.cars.map(c=>`<option value="${c}">${CARS[c].name} (${money(CARS[c].price)})</option>`).join('')}</select>`;
const byReady=(a,b)=>LIC.indexOf(b.lic)-LIC.indexOf(a.lic)||hasCar(b)-hasCar(a); // B first, it is the goal

const openTracks=new Set();
function pickedPanel(){
  if(!state.tracks.size)return '<p class="dim">Pick a track and this shows every series that races there and the car it needs.</p>';
  return '<h2>Your picked tracks: what races there, and with which car</h2>'+[...state.tracks].reverse().map(t=>{
    const ids=t===NORD&&hasTrack(NCOMBINED)?[NORD,NCOMBINED]:[t];
    const list=inCat().filter(s=>allowed(s)&&s.weeks.some(x=>ids.includes(x))).sort(byReady);
    return `<details data-t="${t}" ${openTracks.has(t)?'open':''}><summary><b>${TRACKS[t].name}</b> ${list.length?`${list.length} series race here, you have the car for ${list.filter(hasCar).length}`:`no ${state.cat==='s'?'Sports Car':'Formula'} series here (switch at the top)`}</summary>
    ${list.length?`<div class="scroll"><table><tr><th>Series</th><th>Week</th><th>Car</th></tr>${list.map(s=>{
      const w=s.weeks.flatMap((x,i)=>ids.includes(x)?[i+1]:[]);
      return `<tr><td><span class="lic ${s.lic}">${s.lic}</span>${s.name}</td><td>${w.length===12?'every week':w.join(', ')}</td><td>${s.byWeek?'':photo(driveCar(s),'mini')}${carCell(s)}</td></tr>`}).join('')}</table></div>`:''}</details>`;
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
    `<button class="card" data-track="${t.id}" aria-pressed="${hasTrack(t.id)}" ${t.price?'':'disabled'}>${photo(t)}<span>${t.name}</span><span>${tag(t.price)} <span class="dim">${all.length} series${state.cars.size?`, ${n} with your cars`:''}</span></span><span class="dim cars">Cars: ${carsHere(all)||'none here'}</span></button>`).join('')}</div>`;
  $('#tracks').innerHTML=pickedPanel()+group('Paid tracks, most useful first',r=>r.t.price>0)+group('Free tracks (already yours)',r=>r.t.price===0);
}

function renderSched(){
  const yours=mine();
  const picked=t=>t!=null&&(state.tracks.has(t)||(t===NCOMBINED&&hasTrack(t)));
  // also list series that use a picked track even without the car, so the missing car is visible
  const list=[...yours,...inCat().filter(s=>allowed(s)&&!yours.includes(s)&&s.weeks.some(picked))].sort(byReady);
  const weeks=[...Array(12).keys()];
  const open=weeks.map(w=>list.filter(s=>canRace(s,w)&&s.weeks[w]!=null&&hasTrack(s.weeks[w])).length);
  $('#sched').innerHTML=`<h2>Weekly schedule</h2>
  <p class="dim"><span class="free">Green</span> = you can race it. <span class="warn">Amber</span> = you have the track but need a car. Grey = track not picked. Click a week to add or remove its track. You have a race in ${open.filter(Boolean).length} of 12 weeks.</p>
  <div class="scroll"><table class="sched"><tr><th>Series</th>${weeks.map(w=>`<th>Week ${w+1}<div class="dim">${weekDate(w)}</div><div class="dim">${open[w]} open</div></th>`).join('')}</tr>
  ${list.map(s=>`<tr><td><span class="lic ${s.lic}">${s.lic}</span>${s.name}${carCell(s)}<div class="dim">${s.weeks.filter(t=>t!=null&&hasTrack(t)).length} of ${s.weeks.filter(t=>t!=null).length} tracks</div></td>
  ${weeks.map(w=>{const t=s.weeks[w];if(t==null)return'<td class="dim">–</td>';const has=hasTrack(t),car=canRace(s,w),T=TRACKS[t];
    return `<td class="wk ${!has?'no':car?'yes':'need'}" data-track="${t}">${photo(T)}${T.name}<br>${has?(car?'✓':'need car'):T.price&&t!==NCOMBINED?money(T.price):'GP + Nordschleife'}${s.byWeek?`<div>${needs({cars:s.byWeek[w]})}</div>`:''}</td>`}).join('')}</tr>`).join('')}</table></div>`;
}

function render(){
  storage.set('iracing.current',{name:$('#planName').value,cat:state.cat,cars:[...state.cars],tracks:[...state.tracks],opened,canB:$('#canB').checked});
  $('#save').textContent=saved.some(p=>p.name===$('#planName').value.trim())?'Update saved plan':'Save new plan';
  const c=cost(state.cars,state.tracks);
  $('#sum').innerHTML=`${c.items} item${c.items===1?'':'s'}${c.rate?`, ${money(c.full)} − ${c.rate*100}%`:''} <b>${money(c.total)}</b>`;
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
  const el=e.target.closest('[data-cat],[data-tab],[data-car],[data-track],[data-plan],[data-load],[data-mine],[data-del],#clear,#save');
  if(!el)return;
  const d=el.dataset;
  say('');
  if(d.del===undefined)armed=null;
  if(el.id==='save')return save();
  if(d.cat){state.cat=d.cat}
  else if(d.tab)state.tab=d.tab;
  else if(d.car){
    toggle(state.cars,d.car);
    // follow a newly picked car to its category, or its series would not show
    if(state.cars.has(d.car)&&!inCat().some(s=>s.cars.includes(d.car)))state.cat=state.cat==='s'?'f':'s';
  }
  else if(d.track){
    const t=+d.track;
    if(t===NCOMBINED){state.tracks.add(NGP);state.tracks.add(NORD)}
    else if(TRACKS[t].price){toggle(state.tracks,t);if(state.tracks.has(t))openTracks.add(t)}
  }
  else if(d.plan){const p=PLANS[+d.plan];return load(p.cars,p.tracks,p.cat,freeName(p.name+' (my version)'),'')}
  else if(d.load){const s=inCat()[+d.load],a=plan(s,8);return load([a.car],a.buy,'',freeName(s.name),'')}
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
  const y=scrollY;render();scrollTo(0,y);
});
document.addEventListener('change',e=>{
  if(e.target.id==='canB')return render();
  if(!e.target.matches('[data-addcar]')||!e.target.value)return;
  state.cars.add(e.target.value);
  const y=scrollY;render();scrollTo(0,y);
});
// toggle does not bubble, so listen while capturing: keeps opened track lists open across re-renders
document.addEventListener('toggle',e=>{const t=+e.target.dataset.t;if(t||e.target.dataset.t==='0')e.target.open?openTracks.add(t):openTracks.delete(t)},true);
$('#planName').addEventListener('input',()=>{say('');render()});
$('#planName').addEventListener('keydown',e=>{if(e.key==='Enter')save()});

// self-check: data transcription and price maths
console.assert(RAW.reduce((a,s)=>a+s.weeks.reduce((x,t)=>x+(t||0),0),0)===31727,'schedule data changed');
console.assert(SETS.flat().every(c=>CARS[c]),'unknown car id');
console.assert(RAW.every(s=>s.weeks.every(t=>t===null||TRACKS[t])),'unknown track id');
console.assert(money(cost(['amg3'],[61,66,30,73,17]).total)==='$73.70','price maths');
console.assert(JSON.stringify(clean({name:'x',cars:['amg3','nope','mx5'],tracks:[17,9999]}))==='{"name":"x","cat":"s","cars":["amg3"],"tracks":[17]}','saved plan cleanup');
console.assert(esc('<img>')==='&#60;img&#62;','name escaping');
console.assert(weekDate(0)==='15 Dec'&&weekDate(11)==='2 Mar','week dates');
console.assert(RING.flat().every(c=>CARS[c])&&PLANS.every(p=>p.cars.every(c=>CARS[c])&&p.tracks.every(t=>TRACKS[t]?.price)),'bad Ring Meister car or ready plan');

const last=storage.get('iracing.current',null);
if(last){
  const p=clean(last);
  state.cat=p.cat;state.cars=new Set(p.cars);state.tracks=new Set(p.tracks);
  $('#planName').value=p.name;opened=String(last.opened||'');$('#canB').checked=last.canB!==false;
}
// planner/#plan=1 opens that ready plan (the home page links here)
const hashPlan=/^#plan=(\d+)$/.exec(location.hash);
if(hashPlan&&PLANS[+hashPlan[1]]){
  const p=PLANS[+hashPlan[1]];
  load(p.cars,p.tracks,p.cat,freeName(p.name+' (my version)'),'');
  history.replaceState(null,'',location.pathname);
}else render();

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
