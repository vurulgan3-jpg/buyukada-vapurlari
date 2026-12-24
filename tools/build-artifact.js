// Tek dosyalık sürüm: tmp/index.html. DEV=1 ile saat değiştirme kancaları eklenir
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');
const js=['art.js','piers.js','data.js','ops.js','weather.js','engine.js','seabed.js','app.js'].map(r).join('\n');
fs.writeFileSync(__dirname+'/../tmp/index.html',r('shell.html').replace('/*CSS*/',()=>r('style.css')).replace('/*FOOT*/',()=>r('foot.txt').trim()).replace('/*JS*/',()=>js+(process.env.DEV?"\nwindow.__t=s=>{skew=Date.parse(s)-Date.now();paint(now());tick()};window.__x={open,replay,LINES,PIERS,SHIPS,useWx,wx:()=>wxJson,stateOf,around,dayType,day0};":'')));
