// ---- Ana ekran sürümü ----
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
const isApp=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
document.body.classList.toggle('app',isApp);
if(!isApp){const h=$('#hint');h.hidden=false;h.textContent=/iPhone|iPad/.test(navigator.userAgent)?'Uygulama olarak yükle: Safari’de Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun.':'Uygulama olarak yükle: tarayıcı menüsünden “Ana ekrana ekle”yi seç.'}
build();tick();
