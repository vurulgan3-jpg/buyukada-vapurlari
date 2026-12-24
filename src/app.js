const $=s=>document.querySelector(s);
const main=$('#lanes');
// Yön: son seçim 6 saat hatırlanır, sonra yeniden adaya gidiş açılır
let back=false;try{const s=JSON.parse(localStorage.yon||'0');back=!!(s&&s.back&&Date.now()-s.t<216e5)}catch{}
const K=()=>innerWidth>=900?clamp(Math.min(innerWidth/2/390,main.clientHeight/2/200),1,2):clamp(Math.min(innerWidth/390,main.clientHeight/LINES.length/182),.9,1.35);
const lanes=LINES.map((L,i)=>{const a=document.createElement('a');a.style.setProperty('--sd',i);a.className='lane op-'+L.op;a.href='#'+L.id;
 a.innerHTML=`<div class="scene"></div><div class="txt"><h2></h2><p class="op"></p><time></time><p class="in"></p></div><p class="nx"></p>`;main.append(a);return{base:L,L:view(L,back),a,q:s=>a.querySelector(s)}});
let k0=0;
function build(force){const k=+K().toFixed(2);if(k===k0&&!force)return;k0=k;for(const l of lanes)l.sc=makeScene(l.a.firstElementChild,l.L,k)}
const put=(e,t)=>{if(e.textContent!==t)e.textContent=t};
let order='';
function tick(){
 const t=now();put($('#clock'),hm(t));tickAlert(t);
 if(cur){drawDetail(t);return}
 const st=lanes.map(l=>({l,s:stateOf(l.L,t)}));
 for(const{l,s}of st){const n=s.next[0];l.sc.draw(s.ships,s.boarding);if(!n)continue;
  put(l.q('time'),hm(n.t));const dw=dayWord(n.t,t);put(l.q('.txt .in'),dw&&n.t-t>6*60*MIN?`${dw} ilk sefer`:gap(n.t-t));l.a.classList.toggle('soon',n.t-t<10*MIN);
  put(l.q('.op'),OPS[l.L.op].name+(n.via?` · ${n.via=="3 ada"?"3 adaya uğrar":"Heybeli’ye uğrar"}`:''));
  put(l.q('.nx'),'Sonra '+s.next.slice(1,4).map(x=>hm(x.t)).join('   '));
  l.a.setAttribute('aria-label',`${l.L.full}, ${OPS[l.L.op].name}, sıradaki kalkış ${hm(n.t)}`)}
 st.sort((a,b)=>(a.s.next[0]?.t??9e15)-(b.s.next[0]?.t??9e15));const o=st.map(x=>x.l.L.id).join();
 if(o!==order){const first=!order,old=new Map(lanes.map(l=>[l,l.a.getBoundingClientRect()]));order=o;
  st.forEach((x,i)=>{x.l.a.style.order=i;x.l.a.style.zIndex=i+1}); // Safari üst üste binme sırasını order'dan almıyor
  if(!first&&!matchMedia('(prefers-reduced-motion:reduce)').matches)for(const l of lanes){const a=old.get(l),b=l.a.getBoundingClientRect();if(a.top-b.top||a.left-b.left)l.a.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px)`},{transform:'none'}],{duration:900,easing:'cubic-bezier(.3,1.2,.4,1)'})}}
}
// ---- Gidiş / dönüş düğmesi ----
function paintDir(){put($('#h'),back?'Büyükada’dan':'Büyükada’ya');put($('#swapt'),back?'Gidiş':'Dönüş');$('#swap').setAttribute('aria-label',back?'Büyükada’ya gidiş seferlerini göster':'Büyükada’dan dönüş seferlerini göster');
 $('#swap').classList.toggle('on',back);for(const l of lanes)put(l.q('h2'),l.L.title)}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#swap').onclick=()=>{back=!back;try{localStorage.yon=JSON.stringify({back,t:Date.now()})}catch{}
 for(const l of lanes)l.L=view(l.base,back);order='';paintDir();build(true);tick();
 if(!calm())for(const l of lanes){const d=+l.a.style.order*70,x=back?-1:1;l.a.querySelector('.scene').animate([{transform:`translateX(${x*100}%)`},{transform:'none'}],{duration:620,delay:d,easing:'cubic-bezier(.2,.9,.3,1)',fill:'backwards'});l.q('.txt').animate([{opacity:0,transform:`translateX(${x*26}px)`},{opacity:1,transform:'none'}],{duration:420,delay:d+160,easing:'ease-out',fill:'backwards'})}};
// ---- Hava ----
let wxJson=null,wxAt=0,wxBusy=false;
function useWx(j,t){let w;try{w=readWx(j,now())}catch{return}const sea=WX&&WX.sea;wxJson=j;wxAt=t;WX=w;
 const B=document.body;for(const x of[...B.classList])if(x.startsWith('wx-'))B.classList.remove(x);
 B.classList.add('wx-'+w.kind,'wx-p'+w.power);if(w.wind>=28||w.gust>=45)B.classList.add('wx-ruzgar');
 const east=w.dir>=180,R=document.documentElement.style;R.setProperty('--lean',(east?-1:1)*Math.min(38,4+w.wind*.7)+'deg');R.setProperty('--gale',Math.max(.45,1-w.wind/80));R.setProperty('--rock',Math.min(3.2,.8+w.wind/18));
 put($('#wx'),`${w.temp}°, ${WXTXT[w.kind]} · ${windName(w.dir)} ${w.wind} km/sa`);
 paint(now());if(w.sea!==(sea||1)){build(true);if(cur&&!play)dsc=makeScene($('#world .scene'),cur,+dsc.host.style.getPropertyValue('--k'))}tick()}
function noWx(){if(WX&&Date.now()-wxAt>3*36e5){WX=null;put($('#wx'),'');for(const x of[...document.body.classList])if(x.startsWith('wx-'))document.body.classList.remove(x);build(true);paint(now())}}
async function loadWx(){noWx();if(wxBusy||Date.now()-wxAt<9e5)return;wxBusy=true;
 try{const r=await fetch(WX_URL);if(!r.ok)throw 0;const j=await r.json();useWx(j,Date.now());localStorage.hava=JSON.stringify({t:wxAt,j})}
 catch{if(!wxJson)try{const s=JSON.parse(localStorage.hava);if(Date.now()-s.t<3*36e5)useWx(s.j,s.t)}catch{}}
 wxBusy=false}
function tickAlert(t){const a=wxJson&&WX?windAlert(wxJson.hourly,t):null,e=$('#alert');e.hidden=$('#dalert').hidden=!a;if(!a)return;
 const when=!a.on?`saat ${hm(a.from)} ile ${hm(a.to)} arasında bekleniyor`:a.open?'önümüzdeki 12 saat sürebilir':`${hm(a.to)} saatine kadar sürebilir`;
 const tx=`${a.strong?'Kuvvetli '+a.name:cap(a.name)} ${when}, hamlesi ${a.gust} km/sa. ${a.strong?'Seferler iptal olabilir, çıkmadan işletmeyi ara.':'Seferler aksayabilir.'}`;
 e.classList.toggle('strong',a.strong);$('#dalert').classList.toggle('strong',a.strong);put($('#alertt'),tx);put($('#dalert'),tx)}
// ---- Hat ayrıntısı ----
let cur=null,dsc=null,tab='h',play=0;const TABS=[['h','Hafta içi'],['c','Cumartesi'],['p','Pazar ve tatil']];
function open(B){const L=cur=view(B,back);document.body.classList.add('det');const d=$('#detail');d.hidden=false;d.className='op-'+L.op;
 $('#dp').textContent=L.full;$('#do').textContent=OPS[L.op].name;tab=dayType(day0(now()));
 dsc=makeScene($('#world .scene'),L,Math.min(2.1,Math.max(1.6,$('#world').clientHeight/165)));
 $('#info').textContent=L.note;$('#src').href=L.src;$('#src').textContent=L.srcName;play=0;tabs();drawDetail(now(),true);d.scrollTop=0;$('#close').focus({preventScroll:true})}
function shut(){if(!cur)return;cur=null;play=0;document.body.classList.remove('det');$('#detail').hidden=true;$('#world .scene').innerHTML='';dsc=null;tick()}
function tabs(){$('#tabs').innerHTML=TABS.map(([k,n])=>`<button id="tab-${k}" aria-pressed="${k==tab}" data-k="${k}">${n}</button>`).join('');
 const t=now(),today=dayType(day0(t))==tab,cm=hm(t),L=cur;let nx=0;
 $('#grid').innerHTML=L.trips.filter(x=>x[1].includes(tab)).map(x=>{const past=today&&x[0]<cm,n=today&&!past&&!nx++;return `<li class="${past?'past':n?'next':''}">${x[0]}${x[2]?`<small>${x[2]}</small>`:''}</li>`}).join('')}
let lastNext=0;
function follow(e,smooth){const w=$('#world');if(!e)return;w.scrollTo({left:+e.dataset.x+49*dsc.host.style.getPropertyValue('--k')-w.clientWidth/2,behavior:smooth?'smooth':'auto'})}
function drawDetail(t,first){if(!dsc)return;const s=stateOf(cur,t),n=s.next[0];
 if(n){put($('#dt'),hm(n.t));const dw=dayWord(n.t,t),ms=n.t-t;put($('#dc'),dw&&ms>6*60*MIN?`${dw} ilk sefer`:ms<60*MIN&&ms>2e4?`${ms>=MIN?Math.floor(ms/MIN)+' dk ':''}${String(Math.floor(ms/1e3)%60).padStart(2,'0')} sn`:gap(ms));
  if(lastNext&&lastNext!==n.t)tabs();lastNext=n.t}
 if(play)return;dsc.draw(s.ships,s.boarding);if(first)follow(dsc.host.querySelector('.ship'))}
function replay(){if(!dsc)return;const id=play=performance.now();const T=11000;let start=0;
 const f=n=>{if(play!==id||!dsc)return;start||=n;const q=(n-start-1300)/T,p=clamp(q),e=p*p*(3-2*p);dsc.draw([{key:'x',p:e,hot:1}],q<0);follow(dsc.host.querySelector('.ship:not(.out)'));
  if(q<1.12)requestAnimationFrame(f);else{play=0;drawDetail(now(),true)}};requestAnimationFrame(f)}
$('#tabs').onclick=e=>{const k=e.target.dataset.k;if(k){tab=k;tabs();$('#tab-'+k).focus()}};
$('#play').onclick=replay;$('#close').onclick=()=>{if(history.length>1&&opened)history.back();else{location.hash='';route()}};
let opened=false;
function route(){const L=LINES.find(l=>'#'+l.id===location.hash);if(L){if(!cur||cur.id!==L.id)open(L)}else shut()}
main.addEventListener('click',()=>opened=true);addEventListener('hashchange',route);addEventListener('keydown',e=>{if(e.key=='Escape'&&cur)$('#close').click()});
addEventListener('resize',()=>{build();tick()});
const stale=iso(now())>VALID_TO||now()-Date.parse(CHECKED)>75*DAY;$('#fresh').textContent=stale?'Bu saatler 23 Aralık 2026 tarihli, eskimiş olabilir. Yola çıkmadan işletmeden doğrula.':'Kış tarifesi, 23 Aralık 2026.';
$('.crest').innerHTML=wave(3200,40,2.4,88);$('.bed').innerHTML=seabed;
paintDir();build();paint(now());tick();route();
loadWx();setInterval(loadWx,6e5);
setInterval(tick,1000);setInterval(()=>paint(now()),30000);document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('sleep',document.hidden);if(!document.hidden){paint(now());tick();loadWx()}});
