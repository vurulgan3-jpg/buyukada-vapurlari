// ---- Zaman (İstanbul, UTC+3 sabit) ----
const H3=108e5,DAY=864e5,MIN=6e4;
let skew=0; const now=()=>Date.now()+skew;
const loc=t=>new Date(t+H3);
const day0=t=>Math.floor((t+H3)/DAY)*DAY-H3;
const iso=t=>loc(t).toISOString().slice(0,10);
const hm=t=>loc(t).toISOString().slice(11,16);
const dayType=d0=>{const w=loc(d0).getUTCDay();return HOLIDAYS[iso(d0)]||w==0?'p':w==6?'c':'h'};
const tripsOf=(L,d0)=>{const k=dayType(d0);return L.trips.filter(x=>x[1].includes(k)).map(x=>({t:d0+(+x[0].slice(0,2)*60+ +x[0].slice(3))*MIN,via:x[2]||'',dur:(x[3]||L.dur)*MIN}))};
const around=(L,t)=>{const d=day0(t);return [-1,0,1,2].flatMap(i=>tripsOf(L,day0(d+i*DAY+H3)))};

// ---- Güneş ve renkler ----
const sunAlt=t=>{const l=loc(t),N=(day0(t)-Date.UTC(l.getUTCFullYear(),0,1))/DAY+1,r=Math.PI/180,de=-23.44*Math.cos(2*Math.PI*(N+10)/365)*r,B=2*Math.PI*(N-81)/364,eot=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B);
 const h=l.getUTCHours()+l.getUTCMinutes()/60-1.064+eot/60,H=(h-12)*15*r,f=40.9*r;return{alt:Math.asin(Math.sin(f)*Math.sin(de)+Math.cos(f)*Math.cos(de)*Math.cos(H))/r,h}};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,p)=>{a=rgb(a);b=rgb(b);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*p).toString(16).padStart(2,'0')).join('')};
const lum=h=>{const v=rgb(h).map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const tri=(a,p)=>p.n>0?mix(a[1],a[2],p.n):mix(a[0],a[1],p.d);
const phase=t=>{const s=sunAlt(t);return{...s,n:clamp((-s.alt-2)/5),d:clamp((12-s.alt)/13)}};
function paint(t){
 const p=phase(t),R=document.documentElement.style;
 for(const h of REG)R.setProperty('--c'+h.slice(1),mix(mix(h,'#ff9a5c',p.d*(1-p.n)*.14),'#1b2a5c',p.n*.5));
 const gr=WX?WX.grey:0,fog=(h,a)=>gr?mix(h,p.n>.5?'#1d2738':'#8f9dad',gr*a):h;
 const set=(k,a)=>R.setProperty(k,tri(a,p));
 set('--win',['#8fd3f0','#ffd08a','#ffd166']);set('--win2',['#6db9e0','#ffb45e','#ffb03b']);set('--lamp',['#fff3c4','#ffe08a','#fff0a8']);
 R.setProperty('--night',p.n);R.setProperty('--glow',clamp(p.n+p.d*.4));
 for(const [k,o] of Object.entries(OPS)){for(const v of['sky1','sky2','far','near','sea1','sea2','foam'])R.setProperty(`--${k}-${v}`,fog(tri(o[v],p),{sky1:.3,sky2:.85,far:.7,near:.6,sea1:.6,sea2:.4,foam:0}[v]));
  const top=fog(tri(o.sky1,p),.3);R.setProperty(`--${k}-ink`,lum(top)>.3?'#0b1f3d':'#ffffff')}
 const day=clamp((p.h-6.5)/11.5);R.setProperty('--sunx',(p.alt>-4?day*46+27:62)+'%');R.setProperty('--suny',clamp(p.alt/45)*30-(p.alt<0?-p.alt*3:0)+'');
 document.body.classList.toggle('isnight',p.n>.5);R.setProperty('--cloud',mix('#ffffff','#7d8a9b',gr*.75));R.setProperty('--cloud2',mix('#cfe0f2','#5f6c7d',gr*.75));R.setProperty('--clear',Math.max(0,1-gr*1.7));R.setProperty('--meta',tri(['#ffffff','#fff1dc','#0c1838'],p));R.setProperty('--ink',p.n>.5?'#ffffff':'#0b1f3d');R.setProperty('--soft',p.n>.5?'#b9c7e6':'#4a5d7c');
 R.setProperty('--card',p.n>.5?'#1a2a55':'#eaf1fa');
 document.querySelector('meta[name=theme-color]').content=p.n>.5?'#0c1838':'#ffffff';
}

// ---- Sahne ----
// Dönüşte iskeleler CSS ile aynalanır. Tabela yazısı burada bir kez daha aynalanıp düz okunur (CSS ile yapılınca Safari'de kayıyor)
const unflip=s=>s.replace(/<text x="([\d.]+)"/g,(m,x)=>`<text transform="translate(${2*x} 0) scale(-1 1)" x="${x}"`);
const wave=(W,H,amp,per)=>{amp*=WX?WX.sea:1;let d=`M0 ${amp}`;for(let x=0;x<W;x+=per)d+=`q${per/4} ${-amp*2} ${per/2} 0t${per/2} 0`;return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}V${H}H0Z"/></svg>`};
const gull=`<svg viewBox="0 0 60 44"><g class="wb"><path d="M28 22Q22 6 2 6Q14 12 20 25Z" fill="${c('#b7c6d8')}"/><path d="M2 6q7 .6 11 3l-3 3Q6 8 2 6Z" fill="${c('#2b3546')}"/></g><path d="M10 25Q24 16 40 19Q44 14.500 49 17Q52 18.500 51.500 21Q46 31 30 30Q18 30 4 28.500Q5 26 10 25Z" fill="${c('#ffffff')}"/><path d="M10 27Q30 30 47 25Q41 31 30 30Q18 30 4 28.500Z" fill="${c('#cfdbe8')}"/><path d="M51 18.300L58 21Q55 22.600 51.300 21.600Z" fill="${c('#ff9d1f')}"/><circle cx="48" cy="19" r="1.100" fill="#14263f"/><g class="wf"><path d="M36 21Q32 3 10-1Q20 9 24 25Z" fill="${c('#e9f0f7')}"/><path d="M10-1q8 1.600 12 4.600l-4 3Q14 2 10-1Z" fill="${c('#2b3546')}"/></g></svg>`;
const cloud=`<svg viewBox="0 0 120 44"><path d="M14 42Q0 42 2 31Q4 22 15 23Q17 9 33 10Q42-2 58 4Q70 7 72 17Q84 10 94 19Q99 25 97 29Q116 27 117 37Q116 42 108 42Z" fill="var(--cloud)"/><path d="M14 42Q0 42 2 31Q20 40 46 34Q74 42 97 29Q116 27 117 37Q116 42 108 42Z" fill="var(--cloud2)" opacity=".7"/></svg>`;
const farHills=`<svg viewBox="0 0 400 60" preserveAspectRatio="none"><path class="h1" d="M150 60Q200 44 232 40Q262 20 288 24Q310 40 326 38Q346 14 366 16Q390 26 400 34V60Z"/><path class="h2" d="M0 60V44h10V34h9v-6h8v10h10v-12h11v14h8V30h3l1.500-12 1.500 12h3v12h9V34h12v8h10v-6h9v10h12v-7h9v9h14v4h18v6h20v4Z"/></svg>`;
const ease=p=>p<=0?0:p>=1?1:p<.08?p*p*6.25*.9+p*.1*.5:p; // iskeleden ağırca kopuş
function makeScene(host,L,k){
 const o=L.op,Wd=3200,wv=(cls,h,a,p)=>`<div class="wv ${cls}" style="--p:${p*k}px">${wave(Wd*Math.max(1,k*.7),h*k,a*k,p*k)}</div>`;
 host.className='scene op-'+o;host.style.setProperty('--k',k);
 host.innerHTML=`<i class="stars"></i><i class="sun"></i><i class="moon"></i>
 <div class="cl a">${cloud}</div><div class="cl b">${cloud}</div><div class="cl c">${cloud}</div><div class="cl d">${cloud}</div><i class="flash"></i>
 <div class="far${L.back?" mir":""}">${farHills}</div><div class="sea"></div>${wv('w1',50,1.6,46)}
 <div class="pier L${L.back?" flip":""}">${L.back?unflip(PIERS[L.from]):PIERS[L.from]}</div><div class="pier R${L.back?" flip":""}">${L.back?unflip(PIERS[L.to]):PIERS[L.to]}</div>
 <div class="walk">${rep(3,i=>`<svg viewBox="-5 -4 10 14" style="--i:${i}">${heads(0,0,1,0)}</svg>`)}</div>
 ${wv('w2',34,2,64)}<div class="ships"></div>${wv('w3',21,2.4,88)}
 <div class="gulls">${rep(3,i=>`<div class="gl g${i}"><div>${gull}</div></div>`)}</div><i class="fog"></i><i class="fall f1"></i><i class="fall f2"></i>`;
 const box=host.querySelector('.ships'),els=new Map();
 return {host,draw(list,boarding){
  const w=host.clientWidth,sw=98*k,x0=58*k,x1=w-68*k-sw;const seen=new Set();
  for(const s of list){seen.add(s.key);let e=els.get(s.key);
   if(!e){e=document.createElement('div');e.className='ship enter';e.innerHTML=`<div class="wake"></div><div class="bob"><div class="puff">${rep(3,i=>`<i style="--i:${i}"></i>`)}</div>${SHIPS[o]}</div><b></b>`;const wait=box.childElementCount?900:0;box.append(e);els.set(s.key,e);void e.offsetWidth;if(wait)setTimeout(()=>e.classList.remove('enter'),wait);else e.classList.remove('enter')}
   e.style.transform=`translate3d(${(x0+(x1-x0)*ease(s.p)).toFixed(2)}px,0,0)`;e.dataset.x=x0+(x1-x0)*ease(s.p);
   e.classList.toggle('go',s.p>0&&s.p<1);e.classList.toggle('hot',!!s.hot||(s.p>0&&s.p<1));
   const b=e.lastElementChild,tx=s.p>.14&&s.label||'';if(b.textContent!==tx)b.textContent=tx;b.hidden=!tx}
  for(const[key,e]of els)if(!seen.has(key)){els.delete(key);e.classList.add('out');setTimeout(()=>e.remove(),900)}
  host.classList.toggle('board',!!boarding)}};
}
// Hattın o anki hâli. Sahnede her zaman tek gemi var: yolda olan varsa o, yoksa sıradaki seferi bekleyen.
// Sıradaki kalkışa az kala yoldaki gemi karşıya varmış olur ki yeni gemi iskeleye geçebilsin.
function stateOf(L,t){
 const all=around(L,t),next=all.filter(x=>x.t>=t-2e4),n=next[0],g=all.filter(x=>x.t<t).pop();let ship=null;
 if(g){const f=all.find(x=>x.t>g.t),arr=g.t+g.dur,free=f?Math.max(f.t-5*MIN,g.t+(f.t-g.t)*.6):Infinity,end=Math.min(arr,free);
  if(t<Math.min(arr+3*MIN,free))ship={key:g.t,p:clamp((t-g.t)/(end-g.t)),label:t<arr?`${L.approx?'≈ ':''}${hm(arr)} varış`:'Vardı'}}
 const docked=!ship&&n;if(docked)ship={key:n.t,p:0,hot:n.t-t<12*MIN};
 return{next,ships:ship?[ship]:[],boarding:!!docked&&n.t-t<10*MIN};
}
const gap=(ms)=>{const m=Math.ceil(ms/MIN);return ms<=2e4?'Kalkıyor':m<60?`${m} dk sonra`:m%60?`${Math.floor(m/60)} sa ${m%60} dk sonra`:`${m/60} saat sonra`};
const dayWord=(t,n)=>{const d=Math.round((day0(t)-day0(n))/DAY);return d==0?'':d==1?'yarın':['pazar','pazartesi','salı','çarşamba','perşembe','cuma','cumartesi'][loc(t).getUTCDay()]};
