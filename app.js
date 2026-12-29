const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const L=c=>c.split(',');
const DP={
'Republic States of America':['Sun City'],
'United States (all 50 states)':L('Birmingham AL,Anchorage,Phoenix,Little Rock,San Francisco,Denver,Hartford,Wilmington DE,Miami,Orlando,Atlanta,Honolulu,Boise,Chicago,Indianapolis,Des Moines,Wichita,Louisville,New Orleans,Portland ME,Baltimore,Boston,Detroit,Minneapolis,Jackson MS,St. Louis,Bozeman,Omaha,Las Vegas,Manchester NH,Newark,Albuquerque,New York,Charlotte,Fargo,Columbus,Oklahoma City,Portland OR,Philadelphia,Providence,Charleston SC,Sioux Falls,Nashville,Dallas,Houston,Salt Lake City,Burlington VT,Washington Dulles,Seattle,Charleston WV,Milwaukee,Jackson Hole,Los Angeles'),
'Canada':L('Toronto,Vancouver,Montreal,Calgary,Edmonton,Ottawa,Halifax,Winnipeg,Quebec City'),
'Mexico':L('Mexico City,Cancún,Guadalajara,Monterrey,Puerto Vallarta,Los Cabos,Mérida,Oaxaca'),
'Western Europe':L('London,Manchester,Edinburgh,Dublin,Paris,Nice,Lyon,Amsterdam,Brussels,Luxembourg,Frankfurt,Munich,Berlin,Zurich,Geneva,Vienna,Rome,Milan,Venice,Madrid,Barcelona,Lisbon,Porto'),
'East Asia and Vietnam':L('Tokyo Haneda,Osaka,Seoul,Beijing,Shanghai,Guangzhou,Taipei,Ho Chi Minh City')};
const USA=DP['United States (all 50 states)'].concat(DP['Republic States of America']);
const GSD={'Pacific and Southern Africa':L('Taipei,Sydney,Melbourne,Auckland,Singapore,Bangkok,Johannesburg,Cape Town'),'Asian capitals':L('Beijing,Seoul,Tokyo Haneda'),'Europe':L('London,Rome,Athens,Copenhagen'),'Sun City, Heartlake':['Sun City']};
// Routes that don't fly daily: city -> once every N days
const EVERY={Johannesburg:2,'Cape Town':7,Auckland:2,Athens:2,'Ho Chi Minh City':2};
const often=c=>EVERY[c]?(EVERY[c]==7?' · weekly':` · every ${EVERY[c]} days`):'';
const chips=c=>c.map(x=>`<a class="city chip" href="flights.html?q=${encodeURIComponent(x)}">${x}${often(x)}</a>`).join('');
const cards=(o,r)=>Object.entries(o).map(([n,c])=>`<div class="card" data-r="${r||n}"><h3>${n}</h3>${chips(c)}</div>`).join('');
if($('#dests')){$('#dests').innerHTML=cards(DP);$('#gs').innerHTML=cards(GSD,'GlobeStar Airlines')}
// code, name, color, T1 concourse, destinations, terminals
const A=[
['DP','DreamPacific Airways','#0a7c86','A',Object.values(DP).flat(),'12'],
['GS','GlobeStar Airlines','#5b3fa8','B',Object.values(GSD).flat(),'1'],
['BA','British Airways','#1d3b78','A',L('London Heathrow,London Gatwick'),'1'],['EK','Emirates','#b5121b','A',L('Dubai'),'1'],
['HA','Hawaiian Airlines','#5a2a7e','A',L('Honolulu,Kahului'),'1'],['LH','Lufthansa','#0b1f4d','A',L('Frankfurt,Munich'),'1'],
['UA','United','#0a4a9c','B',L('Chicago O’Hare,Denver,Houston Intercontinental,Los Angeles,Newark,San Francisco,Washington Dulles,Guam,Boston,Las Vegas,Seattle,Orlando,Cancún,Toronto,Vancouver'),'1'],['CX','Cathay Pacific','#00645a','B',L('Hong Kong'),'1'],
['B6','JetBlue','#00337f','B',L('New York JFK,Boston,Fort Lauderdale,Orlando,San Juan,Newark,West Palm Beach,Cancún'),'1'],
['AA','American Airlines','#9b1c31','',L('Dallas/Fort Worth,Charlotte,Chicago O’Hare,Los Angeles,Miami,New York JFK,Philadelphia,Phoenix,Washington National,Boston,Austin,Cancún,Mexico City,Toronto'),'2'],['WN','Southwest','#304cb2','',L('Baltimore,Chicago Midway,Dallas Love Field,Denver,Houston Hobby,Las Vegas,Nashville,Orlando,Phoenix,Oakland,Sacramento,Austin,Kansas City,St. Louis,Cabo San Lucas'),'2'],
['DL','Delta','#c8102e','',L('Atlanta,Detroit,Minneapolis,Salt Lake City,New York JFK,Boston,Seattle,Cancún,Mexico City'),'2'],
['AS','Alaska Airlines','#01426a','B',L('Seattle,Portland OR,Anchorage,San Francisco,Puerto Vallarta'),'1'],
['AC','Air Canada','#d22630','B',L('Toronto,Vancouver,Montreal,Calgary'),'1'],
['AM','Aeromexico','#0b2343','B',L('Mexico City,Guadalajara,Monterrey,Cancún'),'1'],
['WS','WestJet','#00a3ad','B',L('Calgary,Vancouver'),'1']];
// extra cities for the other airlines
const ADD={UA:'Dallas/Fort Worth,Atlanta,Phoenix,Austin,Miami,Philadelphia,Mexico City,Los Angeles',AA:'Denver,Las Vegas,Seattle,San Francisco,Orlando,Austin,Nashville,Los Angeles',
DL:'Dallas/Fort Worth,Orlando,Las Vegas,Miami,Los Angeles',AS:'Dallas/Fort Worth,Denver,Las Vegas,Phoenix,San Diego,Cabo San Lucas,Los Angeles',B6:'Dallas/Fort Worth,Washington National,Las Vegas',
WN:'Atlanta,Tampa,New Orleans',AC:'Ottawa,Edmonton',AM:'Puerto Vallarta',WS:'Toronto,Edmonton'};
A.forEach(a=>{if(a[0]=='DP')a[4]=[...new Set([...a[4],'Los Angeles'])];else if(ADD[a[0]])a[4]=[...new Set([...a[4],...L(ADD[a[0]])])]});
const badge=a=>`<img class="logo" src="${a[0]=='DP'||a[0]=='GS'?a[0].toLowerCase()+'.svg':'https://pics.avs.io/200/80/'+a[0]+'.png'}" alt="${a[1]}" onerror="this.replaceWith('${a[0]} ')">`;
document.querySelectorAll('[data-logos]').forEach(el=>el.innerHTML=el.dataset.logos.split(',').map(c=>badge(A.find(a=>a[0]==c))).join(''));
const P=new URLSearchParams(location.search),al=(P.get('al')||'').trim().toLowerCase(),fn=(P.get('fn')||'').trim();
if($('#airlines'))$('#airlines').innerHTML=A.map(a=>`<div class="card">${badge(a)}<br><small>${a[5]=='12'?'Terminals 1 and 2':'Terminal '+a[5]}</small></div>`).join('');
const region=c=>DP.Canada.includes(c)||/Ottawa|Edmonton|Montreal/.test(c)?'Canada':DP.Mexico.includes(c)||/Cabo|Vallarta/.test(c)?'Mexico':c=='Sun City'?'Republic States of America':/London|Frankfurt|Munich|Dubai/.test(c)?'Europe and Middle East':c=='Hong Kong'?'Asia':'United States';
if($('#hubs')){$('#hubs').className='';$('#hubs').innerHTML=A.slice(2).map(a=>{const g={};a[4].forEach(c=>(g[region(c)]=g[region(c)]||[]).push(c));return `<div class="hub"><h3>${badge(a)} ${a[1]}</h3><div class="grid">${cards(g,a[1])}</div></div>`}).join('')}
const TZ='America/Los_Angeles';
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return (h^h>>>13)>>>0};
const laF=new Intl.DateTimeFormat('en-US',{timeZone:TZ,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'});
const laParts=t=>Object.fromEntries(laF.formatToParts(t).map(p=>[p.type,+p.value]));
// Los Angeles wall-clock time to a real timestamp (handles daylight saving)
const laTime=(y,m,d,min)=>{const g=Date.UTC(y,m-1,d,0,min),p=laParts(g);return g-(Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-g)};
const fmt=t=>new Date(t).toLocaleTimeString('en-US',{timeZone:TZ,hour:'numeric',minute:'2-digit'});
const day=t=>new Date(t).toLocaleDateString('en-US',{timeZone:TZ,weekday:'short',month:'short',day:'numeric'});
const DOM=new Set(USA.concat(L('Kahului,Guam,San Juan,Los Angeles,Chicago O’Hare,Chicago Midway,Houston Intercontinental,Houston Hobby,New York JFK,Fort Lauderdale,Dallas/Fort Worth,Dallas Love Field,Washington National,Oakland')));
const cache={};
// One day of flights. North America runs all day, trans-Pacific in the evening,
// transatlantic mostly in the evening, London morning, midday and night.
const PAC=new Set(L('Tokyo Haneda,Osaka,Seoul,Beijing,Shanghai,Guangzhou,Taipei,Ho Chi Minh City,Sydney,Melbourne,Auckland,Singapore,Bangkok,Hong Kong,Guam'));
const ATL=new Set(Object.values(DP['Western Europe']).concat(GSD.Europe,L('London Heathrow,London Gatwick,Dubai,Johannesburg,Cape Town')));
const POP=new Set(L('New York JFK,Chicago O’Hare,Chicago,Denver,Las Vegas,San Francisco,Seattle,Phoenix,Dallas/Fort Worth,Atlanta,Honolulu,Orlando,Boston,Mexico City,Toronto,Vancouver,Cancún'));
// overnight departures (minutes after midnight), one popular route each
const NIGHT=[10,35,65,120,180,235,270,1275,1310,1345,1390,1420];
function schedule(y,m,d,arr){
 const key=[y,m,d,arr].join('-');if(cache[key])return cache[key];
 const out=[];
 A.forEach(a=>a[4].forEach(city=>{
  if(city=='Los Angeles'||city=='Sun City')return;
  if(EVERY[city]&&(Date.UTC(y,m-1,d)/864e5+city.length)%EVERY[city])return;
  const id=a[0]+city+(arr?'a':'d'),r=hash(id)%10;
  let times;
  const at=(lo,span,k)=>Math.round((lo+hash(id+k)%span)/5)*5;
  if(a[0]=='EK'){
   times=(arr?[720,1085,1290]:[555,1050,1310]).map((t,k)=>at(t,40,k));
  }
  else if(a[0]=='BA'){
   // British Airways: London flights spread across the whole day
   times=(city=='London Heathrow'?[390,660,930,1260]:[510,1095]).map((t,k)=>at(t+(arr?70:0),45,k));
  }
  else if(arr&&(PAC.has(city)||ATL.has(city))){
   const mid=(k)=>at(660,180,k),eve=(k)=>at(1020,355,k);
   times=city.startsWith('London')&&(a[0]=='DP'||city=='London Heathrow')?[mid(0),eve(1),eve(2)]:[hash(id)%5==0?at(300,1080,0):hash(id)%5<3?mid(0):eve(0)];
  }
  else if(PAC.has(city)){times=[at(1020,200,0)];if(r>7)times.push(at(1230,190,1))}
  else if(city=='London Heathrow'||(city=='London'&&a[0]=='DP'))times=[at(450,90,0),at(750,120,1),at(1230,100,2)];
  else if(ATL.has(city))times=[r<7?at(1020,360,0):at(420,480,0)];
  else{const n=POP.has(city)?3:r<4?1:r<8?2:3;times=[...Array(n)].map((_,k)=>at(300+k*990/n,Math.floor(790/n),k))}
  times.forEach((min,k)=>{
   const h=hash(id+key+k),t=a[5]=='12'?(USA.includes(city)&&hash(id+k)%2?'2':'1'):a[5];
   out.push({a,t,city,time:laTime(y,m,d,min),no:a[0]+' '+(100+hash(id+k)%900),h});
  });
 }));
 out.sort((x,y)=>x.time-y.time);
const pool=[];A.forEach(a=>a[4].forEach(c=>{if(POP.has(c))pool.push([a,c])}));
 pool.sort((x,y)=>hash(x[0][0]+x[1]+arr)-hash(y[0][0]+y[1]+arr));
 NIGHT.forEach((min,i)=>{const [a,city]=pool[i],h=hash(a[0]+city+key+'n');out.push({a,city,t:a[5]=='12'?'1':a[5],time:laTime(y,m,d,min),no:a[0]+' '+(100+hash(a[0]+city+'n')%900),h})});
 out.sort((x,y)=>x.time-y.time);
// 8 a day each way to Los Angeles: 4 DreamPacific, 4 others
 const flight=(a,city,min,k)=>out.push({a,city,t:a[5]=='12'?'1':a[5],time:laTime(y,m,d,min),no:a[0]+' '+(100+hash(a[0]+city+k)%900),h:hash(a[0]+city+key+k)});
 [['DP',360],['UA',465],['DP',570],['AA',705],['DP',840],['DL',975],['DP',1110],['AS',1245]].forEach(([c,min],i)=>flight(A.find(a=>a[0]==c),'Los Angeles',min+(arr?50:0),'lax'+i));
 // 7 a day each way to Sun City
 [['DP',420],['GS',555],['DP',690],['GS',825],['DP',960],['GS',1140],['DP',1290]].forEach(([c,min],i)=>flight(A.find(a=>a[0]==c),'Sun City',min+(arr?40:0),'sun'+i));
 // top up to 500 a day, never more than 4 of the same flight
 const count={};out.forEach(f=>count[f.a[0]+f.city]=(count[f.a[0]+f.city]||0)+1);
 const extra=[];for(let k=0;k<3;k++)A.forEach(a=>a[4].forEach(c=>{const id=a[0]+c;if(c!='Los Angeles'&&c!='Sun City'&&!PAC.has(c)&&!ATL.has(c)&&!EVERY[c]&&count[id]+k<4)extra.push([a,c,k])}));
 extra.sort((x,y)=>x[2]-y[2]||hash(x[0][0]+x[1]+arr)-hash(y[0][0]+y[1]+arr));
 for(const [a,c,k] of extra){if(out.length>=500)break;flight(a,c,300+Math.round(hash(a[0]+c+arr+'x'+k)%1080/5)*5,'x'+k)}
 for(let i=out.length-1;i>=0&&out.length>500;i--){const f=out[i],id=f.a[0]+f.city;if(count[id]>2&&!['Los Angeles','Sun City'].includes(f.city)&&!PAC.has(f.city)&&!ATL.has(f.city)){out.splice(i,1);count[id]--}}
 out.sort((x,y)=>x.time-y.time);
 if(!arr){const eve=out.filter(f=>{const h=laParts(f.time).hour;return h>=18&&h<21&&!PAC.has(f.city)&&!ATL.has(f.city)});if(eve.length)eve[hash(key)%eve.length].x=true}
 out.forEach((f,i)=>f.gate=f.t=='2'?'C'+(1+i%6):f.a[3]+(1+i%(f.a[3]=='A'?6:5)));
 return cache[key]=out;
}
function flights(arr){
 const now=Date.now(),p=laParts(now),out=[];
 for(const off of [-1,0,1]){
  const d=new Date(Date.UTC(p.year,p.month-1,p.day+off));
  for(const f of schedule(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),arr)){
   const late=!f.x&&f.h%100<10?15+f.h%4*10:0,mins=(f.time+late*60000-now)/60000;
   if(mins<=0)continue;
   let s,c='go';
   if(arr){s=mins<-15?'At gate':mins<0?'Landed':mins<20?'Approaching':'On time';if(mins<0&&f.t=='1')s+=', bag '+(1+f.h%5)}
   else{s=mins<0?'Departed':mins<10?'Gate closed':mins<15?'Final call':mins<40?'Boarding':'On time';if(mins<0)c='off';else if(mins<15)c='warn'}
   if(late&&mins>=(arr?20:40)){s='Delayed, now '+fmt(f.time+late*60000);c='warn'}
   if(f.x){if(off)continue;s='Canceled';c='warn'}
   out.push({...f,s,c});
  }
 }
 return out;
}
const open_=new Set;
const head='<div class="row head" aria-hidden="true"><span>Time</span><span class="dest">Destination</span><span class="air">Airline</span><span class="gt">Gate</span><span class="st">Status</span></div>';
const counter=f=>f.t=='1'?'1–4 (oversize 5)':(f.a[0]=='DP'?'1–2':'3')+' (oversize 4)';
const row=f=>`<details data-no="${f.no}"${open_.has(f.no)?' open':''}><summary class="row"><time>${fmt(f.time)}${day(f.time)!=day(Date.now())?`<small>${day(f.time)}</small>`:''}</time><b class="dest">${f.city}</b><span class="air">${badge(f.a)}</span><span class="gt">Gate ${f.gate}</span><span class="st ${f.c}">${f.s}</span></summary><p>Check-in counters ${counter(f)}. Flight number ${f.no.split(' ')[1]}. PreCheck / Fast Lane available.</p></details>`;
document.addEventListener&&document.addEventListener('toggle',e=>{const n=e.target.dataset.no;if(n)e.target.open?open_.add(n):open_.delete(n)},true);
if($('#q'))$('#q').value=P.get('q')||'';
let mode=P.get('m')=='a'?'a':'d';
document.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.m==mode));
let lim=40;
function draw(){
 if($('#mini')){const m=flights(false).filter(f=>f.c!='off').slice(0,5);$('#mini').innerHTML=head+m.map(row).join('')};
 if(!$('#full'))return;
 const q=$('#q').value.toLowerCase();
 const all=flights(mode=='a').filter(f=>(f.a[0]+' '+f.a[1]).toLowerCase().includes(al)&&f.no.includes(fn)&&(f.city+f.a[1]+f.no).toLowerCase().includes(q)),list=all.slice(0,lim),x=all.find(f=>f.x);if(x&&!list.includes(x))list.push(x);
 $('#full').innerHTML=list.length?head+list.map(row).join(''):'<p>No matching flights today or tomorrow. Some routes don’t fly daily. See Destinations.</p>';
 if(all.length>lim){const b=document.createElement('button');b.className='go2';b.textContent='Show more flights';b.onclick=()=>{lim+=40;draw()};$('#full').append(b)}
 $('#full .head .dest')&&($('#full .head .dest').textContent=mode=='a'?'From':'Destination');$('#clock').textContent=(mode=='a'?'Arrivals from':'Departures to')+' destinations shown. All times are FLX local (Los Angeles) time. Updated '+fmt(Date.now())+'.';
}
$$('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x==b));draw()});
if($('#full'))$('#q').oninput=draw;draw();setInterval(draw,20000);
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
if($('#book'))$('#book').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),i=new Date(d.get('in')),o=new Date(d.get('out'));
 if(!(o>i)){$('#err').textContent='Choose a leave time after your arrival time.';return}
 $('#err').textContent='';const n=1+Math.floor(Math.random()*1000),p=$('#pass');
 p.innerHTML='<h2>Parking pass</h2><p><b style="font-size:40px">Space '+n+'</b></p><p id="det" style="white-space:pre-line"></p><p><b>Screenshot this pass</b> and keep it with you. It isn’t saved.</p>';
 $('#det').textContent=`Confirmation FLX-${Date.now().toString(36).toUpperCase()}\n${d.get('n')}\nPlate ${d.get('p').toUpperCase()}\nArrive ${i.toLocaleString()}\nLeave ${o.toLocaleString()}\nFLX Parking Lot, T2 F Line station`;
 p.hidden=false;p.scrollIntoView()};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{$('#m').value=b.dataset.tab;document.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x==b))});
const all=s=>[...document.querySelectorAll(s)];
const pick=(group,btn)=>all(group).forEach(x=>x.setAttribute('aria-pressed',x==btn));
all('[data-panel]').forEach(b=>b.onclick=()=>{pick('[data-panel]',b);all('.panel').forEach(p=>p.hidden=p.id!=b.dataset.panel)});
if($('#picker')){$('#picker').innerHTML=A.map((a,i)=>`<button class="chip" data-al="${i}" aria-pressed="false">${badge(a)}</button>`).join('');
all('[data-al]').forEach(b=>b.onclick=()=>{pick('[data-al]',b);const a=A[b.dataset.al];
$('#result').innerHTML=[...a[5]].map(t=>`<div class="card"><h3>Terminal ${t}</h3><p class="huge">Counters ${counter({a,t}).replace(' (','</p><p>(')}</p></div>`).join('')})}
all('[data-gate]').forEach(b=>b.onclick=()=>{pick('[data-gate]',b);const g=b.dataset.gate,f=[...flights(false)].sort((x,y)=>x.time-y.time).find(f=>f.gate==g&&f.c!='off');
$('#gateinfo').innerHTML=f?row(f):`<p>No upcoming departures from ${g}.</p>`});
if($('#dq')){let reg='';const f=()=>{const q=$('#dq').value.toLowerCase();all('#dests .card,#gs .card,#hubs .card').forEach(c=>{let n=0;c.querySelectorAll('.city').forEach(x=>{x.hidden=!x.textContent.toLowerCase().includes(q);if(!x.hidden)n++});c.hidden=!n||(reg&&c.dataset.r!=reg)});all('.hub').forEach(h=>h.hidden=[...h.querySelectorAll('.card')].every(c=>c.hidden));$('#gsh').hidden=!all('#gs .card').some(c=>!c.hidden)};
$('#dq').oninput=f;$('#regions').innerHTML=['All',...Object.keys(DP),'GlobeStar Airlines'].map(r=>`<button class="chip" data-r2="${r}">${r}</button>`).join('');
all('[data-r2]').forEach(b=>b.onclick=()=>{pick('[data-r2]',b);reg=b.dataset.r2=='All'?'':b.dataset.r2;f()})}
all('.logos.go img').forEach(i=>{i.style.cursor='pointer';i.onclick=()=>location.href='flights.html?al='+encodeURIComponent(i.alt)});
