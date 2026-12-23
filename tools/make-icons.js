// Simge ve açılış ekranlarını kendi çizimlerimizden üretir
const {chromium}=require('playwright');const {sizes}=require('./build-pwa.js');(async()=>{const b=await chromium.launch();
const p=await b.newPage();await p.goto('file://'+__dirname+'/../tmp/index.html');
const {ship,gull}=await p.evaluate(()=>{__t('2026-06-23T09:00:00Z');return{ship:__x.SHIPS.sh,gull:document.querySelector('.gl svg').outerHTML}});
const vars=await p.evaluate(()=>document.documentElement.getAttribute('style'));
// kare sahne, 100 birim
const scene=(ground)=>`<div class="s"><i class="sun"></i><div class="g g1">${gull}</div><div class="g g2">${gull}</div><svg class="w" style="bottom:25%" viewBox="0 0 100 40" preserveAspectRatio="none"><path fill="#2aa9ec" d="M0 5q12.500-6 25 0t25 0 25 0 25 0V40H0Z"/></svg><div class="ship">${ship}</div><svg class="w" style="bottom:-9%" viewBox="0 0 100 40" preserveAspectRatio="none"><path fill="#0a63c4" d="M0 6q10-6 20 0t20 0 20 0 20 0 20 0V40H0Z"/><path fill="#074a9c" d="M0 19q12.500-6 25 0t25 0 25 0 25 0V40H0Z"/></svg></div>`;
const css=u=>`*{box-sizing:border-box}html{${vars}}body{margin:0;overflow:hidden}.s{position:absolute;overflow:hidden;background:linear-gradient(#ffb90f,#ffe08a 62%)}.s>*{position:absolute}.sun{width:${46*u}px;height:${46*u}px;left:${44*u}px;top:${15*u}px;border-radius:50%;background:#fff3c4;box-shadow:0 0 0 ${6*u}px #fff3c455}.w{left:0;width:100%;height:${40*u}px}.ship{left:${9*u}px;bottom:${23*u}px;width:${82*u}px;transform:rotate(-2deg)}.ship svg,.g svg{display:block;overflow:visible;width:100%}.g{width:${22*u}px;left:${8*u}px;top:${15*u}px}.g2{width:${13*u}px;left:${34*u}px;top:${9*u}px}`;
for(const [f,n] of [['apple-touch-icon',180],['icon-192',192],['icon-512',512]]){await p.setViewportSize({width:n,height:n});await p.setContent(`<style>${css(n/100)}.s{inset:0}</style>${scene()}`);await p.screenshot({path:__dirname+'/../docs/'+f+'.png'})}
await p.close();
await Promise.all(sizes.map(async([w,h,d])=>{const q=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:d});const z=132;
 await q.setContent(`<style>${css(z/100)}body{background:linear-gradient(#0b62d6,#0a2f6e);height:100vh}.s{width:${z}px;height:${z}px;left:calc(50% - ${z/2}px);top:calc(50% - ${z/2}px);border-radius:30px}</style>${scene()}`);
 await q.screenshot({path:`${__dirname}/../docs/splash-${w*d}x${h*d}.png`});await q.close()}));
await b.close()})()
