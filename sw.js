const C='mimbar-kultum-481db0d4';
const SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./brand-mark.png'];
const DATAF=["d/lahir.js", "d/empat.js", "d/tujuh.js", "d/khitan.js", "d/nikah.js", "d/rumah-usaha.js", "d/sekolah.js", "d/duka.js", "d/safar.js", "d/desa.js", "d/kultum.js", "d/hari-besar.js", "d/ramadhan.js", "d/search.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL).then(()=>Promise.all(DATAF.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    if(res&&(res.status===200||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}
    return res}).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))
});
