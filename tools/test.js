// node tools/test.js : tarife ve zaman mantığı denetimi
const fs=require('fs'),assert=require('assert');const r=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');
const A=new Function('document','window',['art.js','piers.js','data.js','ops.js','weather.js','engine.js'].map(r).join('\n')+'\nreturn{BACK,view,windAlert,readWx,windName,LINES,PIERS,SHIPS,OPS,HOLIDAYS,VALID_TO,CHECKED,stateOf,dayType,day0}')({},{});
const at=s=>Date.parse(s+':00+03:00'),L=id=>A.LINES.find(l=>l.id===id);
const ALL=[...A.LINES.map(l=>A.view(l,false)),...A.LINES.map(l=>A.view(l,true))];
for(const l of ALL){assert(A.PIERS[l.from]&&A.PIERS[l.to]&&A.SHIPS[l.op]&&A.OPS[l.op],l.id+' çizim ya da tema eksik');
 for(const t of l.trips){assert.match(t[0],/^([01]\d|2[0-3]):[0-5]\d$/);assert.match(t[1],/^h?c?p?$/);assert(t[1])}
 for(const k of 'hcp'){const x=l.trips.filter(t=>t[1].includes(k)).map(t=>t[0]);assert.equal(new Set(x).size,x.length,l.id+' yinelenen sefer');assert.deepEqual(x,[...x].sort())}}
const next=(id,s)=>new Date(A.stateOf(L(id),at(s)).next[0].t+108e5).toISOString().slice(0,16);
assert.equal(next('kartal-prenstur','2026-12-26T05:00'),'2026-12-26T07:15'); // yıldızlı sefer hafta sonu yok
assert.equal(next('kartal-prenstur','2026-12-28T05:00'),'2026-12-28T06:20');
assert.equal(next('maltepe-sehir-hatlari','2027-01-01T05:00'),'2027-01-01T09:15'); // resmî tatil
assert.equal(next('bostanci-sehir-hatlari','2026-12-23T23:10'),'2026-12-24T00:00'); // gece yarısı
assert.equal(next('bostanci-sehir-hatlari','2026-12-27T06:30'),'2026-12-27T07:00'); // pazar, Kabataş hattı
assert(!L('bostanci-sehir-hatlari').trips.some(t=>t[0]==='08:20'),'08:20 ring seferi Büyükada’ya uğramaz');
const prev={};for(const l of ALL)for(let t=at('2026-12-23T00:00');t<at('2027-01-06T00:00');t+=6e4){const s=A.stateOf(l,t);assert(s.next.length&&s.ships.length===1,l.id+' tek gemi olmalı');const q=s.ships[0];assert(q.p>=0&&q.p<=1);
 const k=l.id+l.back;if(prev[k]&&prev[k].key!==q.key)assert(prev[k].p===0||prev[k].p>.6,l.id+' gemi yolun ortasında kayboldu '+new Date(t+108e5).toISOString()+' '+prev[k].p);prev[k]=q}
const bk=(id,s)=>new Date(A.stateOf(A.view(L(id),true),at(s)).next[0].t+108e5).toISOString().slice(0,16);
assert.equal(bk('bostanci-mavi-marmara','2026-12-23T22:00'),'2026-12-24T06:20'); // 22:35 yalnız Heybeliada
assert.equal(bk('bostanci-sehir-hatlari','2026-12-23T07:00'),'2026-12-23T08:30'); // 08:20 Bostancı'ya varmaz
assert.equal(bk('bostanci-sehir-hatlari','2026-12-27T07:30'),'2026-12-27T09:15');
assert.equal(bk('maltepe-sehir-hatlari','2026-12-27T07:00'),'2026-12-27T09:30');
assert.equal(bk('kartal-prenstur','2026-12-26T07:00'),'2026-12-26T08:15');
// Rüzgâr uyarısı
const H=f=>({time:[...Array(24)].map((_,i)=>`2026-12-23T${String(i).padStart(2,'0')}:00`),wind_speed_10m:[...Array(24)].map((_,i)=>f(i)[0]),wind_direction_10m:[...Array(24)].map((_,i)=>f(i)[1]),wind_gusts_10m:[...Array(24)].map((_,i)=>f(i)[2])}),n=at('2026-12-23T12:00');
assert.equal(A.windAlert(H(()=>[12,225,20]),n),null);
let w=A.windAlert(H(i=>i>=18&&i<22?[34,225,55]:[10,200,15]),n);assert.equal(w.name,'lodos');assert.equal(w.from,at('2026-12-23T18:00'));assert.equal(w.to,at('2026-12-23T22:00'));assert(!w.on&&!w.strong);
assert.equal(A.windAlert(H(()=>[34,45,50]),n),null);w=A.windAlert(H(()=>[50,45,70]),n);assert(w.on&&w.strong&&w.name=='poyraz');
assert.equal(A.windName(359),'yıldız');assert.equal(A.windName(225),'lodos');
console.log('Tamam:',ALL.map(l=>(l.back?'dönüş ':'')+l.id+' '+l.trips.length).join(', '));
