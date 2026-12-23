// ---- Hava: Open-Meteo, Büyükada açıkları (konum sabit, kullanıcının konumu gönderilmez) ----
const WX_URL='https://api.open-meteo.com/v1/forecast?latitude=40.89&longitude=29.11&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m&forecast_days=2&timezone=Europe%2FIstanbul&wind_speed_unit=kmh';
// Uyarı eşikleri (km/sa). Lodos adaları daha çok etkilediği için eşiği daha düşük.
const LIMIT={lodos:{w:28,g:45},other:{w:39,g:60},strong:{w:40,g:62}};
const WINDS=['yıldız','poyraz','gün doğusu','keşişleme','kıble','lodos','gün batısı','karayel'];
const windName=d=>WINDS[Math.round((((d%360)+360)%360)/45)%8];
const wxKind=c=>c>=95?['firtina',3]:c==85||c==86||(c>=71&&c<=77)?['kar',c==75||c==86?3:c==73?2:1]:c>=51?['yagmur',[65,67,82].includes(c)?3:[63,81,66].includes(c)?2:1]:c>=45?['sis',2]:c==3?['kapali',0]:c==2?['parcali',0]:['acik',0];
const WXTXT={acik:'açık',parcali:'parçalı bulutlu',kapali:'kapalı',sis:'sisli',yagmur:'yağmurlu',kar:'karlı',firtina:'şimşekli'};
const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);
// Önümüzdeki 12 saatte kuvvetli rüzgâr var mı?
function windAlert(h,now){
 const rows=h.time.map((t,i)=>({t:Date.parse(t+':00+03:00'),w:h.wind_speed_10m[i],d:h.wind_direction_10m[i],g:h.wind_gusts_10m[i]})).filter(x=>x.t>now-36e5&&x.t<=now+12*36e5&&x.w!=null&&x.d!=null);
 const hit=x=>{const l=LIMIT[windName(x.d)=='lodos'?'lodos':'other'];return x.w>=l.w||x.g>=l.g};
 const s=rows.findIndex(hit);if(s<0)return null;let e=s;while(e+1<rows.length&&(hit(rows[e+1])||(rows[e+2]&&hit(rows[e+2]))))e++;
 const span=rows.slice(s,e+1),name=span.some(x=>hit(x)&&windName(x.d)=='lodos')?'lodos':windName(span.reduce((a,b)=>b.w>a.w?b:a).d);
 return{name,from:rows[s].t,to:rows[e].t+36e5,on:rows[s].t<=now,open:e==rows.length-1,gust:Math.round(Math.max(...span.map(x=>x.g||x.w))),strong:span.some(x=>x.w>=LIMIT.strong.w||x.g>=LIMIT.strong.g)}}
function readWx(j,now){const c=j.current,[kind,power]=wxKind(c.weather_code);
 return{kind,power,temp:Math.round(c.temperature_2m),wind:Math.round(c.wind_speed_10m),dir:c.wind_direction_10m,gust:c.wind_gusts_10m,
  grey:{acik:0,parcali:.08,kapali:.5,sis:.6,yagmur:.6,kar:.5,firtina:.8}[kind],sea:c.wind_speed_10m>=39?2.1:c.wind_speed_10m>=28?1.65:c.wind_speed_10m>=18?1.25:1,alert:windAlert(j.hourly,now)}}
let WX=null;
