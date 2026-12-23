// Önce ağ (yeni tarife hemen gelsin), ağ yoksa ya da yavaşsa kayıtlı sürüm
const C='buyukada-bc83dc051d',F=['./','manifest.webmanifest','fredoka-latin.woff2','fredoka-latin-ext.woff2','icon-192.png','apple-touch-icon.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{cache:'reload'})).catch(x=>{if(u==='./')throw x})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('buyukada-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const saved=()=>caches.match(q.mode==='navigate'?'./':q,{ignoreSearch:true});
 if(q.mode==='navigate'){e.respondWith((async()=>{const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put('./',r.clone())}return r});e.waitUntil(net.catch(()=>{}));
  const slow=new Promise(r=>setTimeout(r,2500));const a=await Promise.race([net.catch(()=>null),slow]);return a||await saved()||net})())}
 else e.respondWith(saved().then(r=>r||fetch(q)))});
