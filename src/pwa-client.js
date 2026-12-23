// ---- Ana ekran sürümü ----
// Yeni sürüm: uygulama öne gelince ve yarım saatte bir bakılır. Hazır olunca ana ekrandayken kendini yeniler, yeniden kurulum gerekmez.
const VER='__VER__',BUILT='__BUILT__';let pending=false;
if('serviceWorker' in navigator){const sw=navigator.serviceWorker;let last=0;
 const look=()=>{if(document.hidden||Date.now()-last<6e4)return;last=Date.now();sw.getRegistration().then(r=>r&&r.update()).catch(()=>{})};
 const check=async()=>{const k=(await caches.keys()).filter(x=>x.startsWith('buyukada-'));pending=k.length>0&&!k.includes('buyukada-'+VER)};
 // Bu olay eski kayıt silinmeden önce gelir, o yüzden biraz beklenir
 sw.addEventListener('controllerchange',()=>[1500,6000].forEach(ms=>setTimeout(()=>check().catch(()=>{}),ms)));
 sw.register('sw.js',{updateViaCache:'none'}).then(()=>{last=Date.now()}).catch(()=>{});
 document.addEventListener('visibilitychange',look);addEventListener('pageshow',look);setInterval(look,18e5);
 setInterval(()=>{if(!pending||cur||document.hidden)return;pending=false;try{if(sessionStorage.yenilendi===VER)return;sessionStorage.yenilendi=VER}catch{return}location.reload()},1000)}
put($('#ver'),'Sürüm: '+BUILT);
try{if(localStorage.surum&&localStorage.surum!==VER){const n=$('#toast');n.hidden=false;setTimeout(()=>n.hidden=true,4000)}localStorage.surum=VER}catch{}
const isApp=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
document.body.classList.toggle('app',isApp);
if(!isApp){const h=$('#hint');h.hidden=false;h.textContent=/iPhone|iPad/.test(navigator.userAgent)?'Uygulama olarak yükle: Safari’de Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun.':'Uygulama olarak yükle: tarayıcı menüsünden “Ana ekrana ekle”yi seç.'}
build();tick();
