// Ana ekrana eklenen sürümü docs/ klasörüne (GitHub Pages burayı yayınlar) üretir
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');
const js=['art.js','piers.js','data.js','ops.js','weather.js','engine.js','seabed.js','app.js'].map(r).join('\n');
const sizes=[[375,667,2],[375,812,3],[414,896,2],[414,896,3],[390,844,3],[393,852,3],[402,874,3],[428,926,3],[430,932,3],[440,956,3]];
const splash=sizes.map(([w,h,d])=>`<link rel="apple-touch-startup-image" media="(device-width:${w}px) and (device-height:${h}px) and (-webkit-device-pixel-ratio:${d}) and (orientation:portrait)" href="splash-${w*d}x${h*d}.png">`).join('\n');
let h=r('shell.html').replace(/<meta name="claude:search"[^>]*>\n/,'').replace('width=device-width,initial-scale=1','width=device-width,initial-scale=1,viewport-fit=cover')
 .replace(/<link rel="preconnect".*\n/,()=>`<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Büyükada"><meta name="format-detection" content="telephone=no">
<meta name="description" content="Bostancı, Maltepe ve Kartal'dan Büyükada'ya sıradaki vapurlar">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="apple-touch-icon.png">
${splash}\n`)
 .replace('/*CSS*/',()=>r('style.css')+r('pwa.css')).replace('/*FOOT*/',()=>r('foot.txt').trim()+'<p id="ver"></p><p id="hint" hidden></p>').replace('/*JS*/',()=>js+'\n'+r('pwa-client.js')).replace('<section id="detail"','<p id="toast" role="status" hidden>Uygulama güncellendi</p>\n<section id="detail"');
fs.writeFileSync(__dirname+'/../docs/manifest.webmanifest',JSON.stringify({name:'Büyükada vapurları',short_name:'Büyükada',lang:'tr',id:'./',start_url:'./',scope:'./',display:'standalone',orientation:'portrait',background_color:'#0b62d6',theme_color:'#0b2a5c',icons:[{src:'icon-192.png',sizes:'192x192',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]},null,1));
const v=require('crypto').createHash('sha1').update(h).digest('hex').slice(0,10);
const built=new Date().toLocaleString('tr-TR',{timeZone:'Europe/Istanbul',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'});
fs.writeFileSync(__dirname+'/../docs/index.html',h.replace('__VER__',v).replace('__BUILT__',built));
fs.writeFileSync(__dirname+'/../docs/sw.js',`// Önce ağ (yeni tarife hemen gelsin), ağ yoksa ya da yavaşsa kayıtlı sürüm
const C='buyukada-${v}',F=['./','manifest.webmanifest','fredoka-latin.woff2','fredoka-latin-ext.woff2','icon-192.png','apple-touch-icon.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{cache:'reload'})).catch(x=>{if(u==='./')throw x})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('buyukada-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const saved=()=>caches.match(q.mode==='navigate'?'./':q,{ignoreSearch:true});
 if(q.mode==='navigate'){e.respondWith((async()=>{const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put('./',r.clone())}return r});e.waitUntil(net.catch(()=>{}));
  const slow=new Promise(r=>setTimeout(r,2500));const a=await Promise.race([net.catch(()=>null),slow]);return a||await saved()||net})())}
 else e.respondWith(saved().then(r=>r||fetch(q)))});
`);
module.exports={sizes};
