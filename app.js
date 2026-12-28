const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const L=c=>c.split(',');
const USA=L('New York,Chicago,Seattle,Miami,Denver,Honolulu,Anchorage,Boston,Atlanta,Dallas,Phoenix,Bricksburg Sun City (Heartlake)');
// code, name, color, T1 concourse, destinations, terminals
const A=[
['DP','DreamPacific Airways','#0a7c86','A',L('London,Paris,Rome,Madrid,Amsterdam,Tokyo,Beijing,Shanghai,Seoul,Ho Chi Minh City,Delhi,Toronto,Vancouver,Mexico City,Cancún').concat(USA),'12'],
['GS','GlobeStar Airlines','#5b3fa8','B',L('Sydney,Melbourne,Auckland,Taipei,Singapore,Bangkok,Johannesburg,Cape Town'),'1'],
['BA','British Airways','#1d3b78','A',['London'],'1'],['EK','Emirates','#b5121b','A',['Dubai'],'1'],
['HA','Hawaiian Airlines','#5a2a7e','A',L('Honolulu,Kahului'),'1'],['LH','Lufthansa','#0b1f4d','A',L('Frankfurt,Munich'),'1'],
['UA','United','#0a4a9c','B',L('Tokyo,Newark,London,Chicago'),'1'],['CX','Cathay Pacific','#00645a','B',['Hong Kong'],'1'],
['B6','JetBlue','#00337f','B',L('New York,Boston'),'1'],
['AA','American Airlines','#9b1c31','',L('Dallas,Chicago,Miami,Phoenix'),'2'],['WN','Southwest','#304cb2','',L('Denver,Las Vegas,Phoenix,Oakland'),'2']];
const badge=a=>`<span class="code" style="background:${a[2]}">${a[0]}</span>`;
if($('#airlines'))$('#airlines').innerHTML=A.map(a=>`<div class="card">${badge(a)}<b>${a[1]}</b><br><small>${a[5]=='12'?'Terminals 1 and 2':'Terminal '+a[5]}</small></div>`).join('');
const rnd=(n,s)=>{let x=Math.imul(n^(s*2654435761),2246822519);x^=x>>>13;return (Math.imul(x,3266489917)>>>0)%1000};
const mix=[0,0,0,0,1,2,3,4,5,6,7,8,9,10,9,10];
const STEP=9*60000;
const fmt=t=>new Date(t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:false});
function flights(arr){
 const now=Date.now(),out=[],base=Math.floor(now/STEP);
 for(let i=base-6;i<base+40;i++){
  const k=i*2+(arr?1:0),a=A[mix[rnd(k,1)%mix.length]];
  const t=a[5]=='12'?(rnd(k,2)%2?'1':'2'):a[5];
  const list=t=='2'&&a[0]=='DP'?USA:a[4];
  const late=rnd(k,3)<110?15+rnd(k,4)%4*10:0;
  const time=i*STEP+(arr?240000:0),mins=(time+late*60000-now)/60000;
  const gate=t=='2'?'T2-'+(1+((i%6)+6)%6):a[3]+(1+((i%(a[3]=='A'?6:5))+11)%(a[3]=='A'?6:5));
  let s,c='go';
  if(arr){s=mins<-15?'At gate':mins<0?'Landed':mins<20?'Approaching':'On time';if(mins<0&&t=='1')s+=', bag '+(1+rnd(k,5)%5)}
  else{s=mins<0?'Departed':mins<10?'Gate closed':mins<15?'Final call':mins<40?'Boarding':'On time';if(mins<0)c='off';else if(mins<15)c='warn'}
  if(late&&mins>=(arr?20:40)){s='Delayed, now '+fmt(time+late*60000);c='warn'}
  if(mins>-30)out.push({a,t,gate,time,s,c,city:list[rnd(k,6)%list.length],no:a[0]+' '+(100+rnd(k,7))});
 }
 return out;
}
const row=f=>`<div class="row"><time>${fmt(f.time)}</time><span><b>${f.city}</b><small>${badge(f.a)}${f.no} ${f.a[1]}</small></span><span>${f.gate.startsWith('T2')?'T2 gate '+f.gate.slice(3):'T1 gate '+f.gate}<small class="${f.c}">${f.s}</small></span></div>`;
let mode='d';
function draw(){
 if($('#mini'))$('#mini').innerHTML=flights(false).filter(f=>f.c!='off').slice(0,5).map(row).join('');
 if(!$('#full'))return;
 const term=$('#term').value,q=$('#q').value.toLowerCase();
 const list=flights(mode=='a').filter(f=>(!term||f.t==term)&&(f.city+f.a[1]+f.no).toLowerCase().includes(q)).slice(0,24);
 $('#full').innerHTML=list.map(row).join('')||'<p>No matching flights. Try another city or terminal.</p>';
 $('#clock').textContent=(mode=='a'?'Arrivals from':'Departures to')+' destinations shown. Updated '+fmt(Date.now())+' (your local time).';
}
$$('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x==b));draw()});
if($('#full'))$('#term').onchange=$('#q').oninput=draw;draw();setInterval(draw,20000);
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
if($('#book'))$('#book').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),i=new Date(d.get('in')),o=new Date(d.get('out'));
 if(!(o>i)){$('#err').textContent='Choose a leave time after your arrival time.';return}
 $('#err').textContent='';const n=1+Math.floor(Math.random()*1000),p=$('#pass');
 p.innerHTML='<h2>Parking pass</h2><p><b style="font-size:40px">Space '+n+'</b></p><p id="det" style="white-space:pre-line"></p><p><b>Screenshot this pass</b> and keep it with you. It isn’t saved.</p>';
 $('#det').textContent=`Confirmation FLX-${Date.now().toString(36).toUpperCase()}\n${d.get('n')}\nPlate ${d.get('p').toUpperCase()}\nArrive ${i.toLocaleString()}\nLeave ${o.toLocaleString()}\nFLX Parking Lot, T2 F Line station`;
 p.hidden=false;p.scrollIntoView()};
