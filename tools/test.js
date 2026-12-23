// node tools/test.js : tarife ve zaman mantığı denetimi
const fs=require('fs'),assert=require('assert');const r=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');
const A=new Function('document','window',['art.js','piers.js','data.js','ops.js','engine.js'].map(r).join('\n')+'\nreturn{LINES,PIERS,SHIPS,OPS,HOLIDAYS,VALID_TO,CHECKED,stateOf,dayType,day0}')({},{});
const at=s=>Date.parse(s+':00+03:00'),L=id=>A.LINES.find(l=>l.id===id);
for(const l of A.LINES){assert(A.PIERS[l.from]&&A.PIERS[l.to]&&A.SHIPS[l.op]&&A.OPS[l.op],l.id+' çizim ya da tema eksik');
 for(const t of l.trips){assert.match(t[0],/^([01]\d|2[0-3]):[0-5]\d$/);assert.match(t[1],/^h?c?p?$/);assert(t[1])}
 for(const k of 'hcp'){const x=l.trips.filter(t=>t[1].includes(k)).map(t=>t[0]);assert.equal(new Set(x).size,x.length,l.id+' yinelenen sefer');assert.deepEqual(x,[...x].sort())}}
const next=(id,s)=>new Date(A.stateOf(L(id),at(s)).next[0].t+108e5).toISOString().slice(0,16);
assert.equal(next('kartal-prenstur','2026-12-26T05:00'),'2026-12-26T07:15'); // yıldızlı sefer hafta sonu yok
assert.equal(next('kartal-prenstur','2026-12-28T05:00'),'2026-12-28T06:20');
assert.equal(next('maltepe-sehir-hatlari','2027-01-01T05:00'),'2027-01-01T09:15'); // resmî tatil
assert.equal(next('bostanci-sehir-hatlari','2026-12-23T23:10'),'2026-12-24T00:00'); // gece yarısı
assert.equal(next('bostanci-sehir-hatlari','2026-12-27T06:30'),'2026-12-27T07:00'); // pazar, Kabataş hattı
assert(!L('bostanci-sehir-hatlari').trips.some(t=>t[0]==='08:20'),'08:20 ring seferi Büyükada’ya uğramaz');
for(const l of A.LINES)for(let t=at('2026-12-23T00:00');t<at('2027-01-06T00:00');t+=3e5){const s=A.stateOf(l,t);assert(s.next.length&&s.ships.length&&s.ships.length<4)}
console.log('Tamam:',A.LINES.map(l=>l.id+' '+l.trips.length).join(', '));
