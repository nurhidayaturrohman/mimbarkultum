const C='mimbar-kultum-0f6c26fe';
const SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./brand-mark.png'];
const DATAF=["lahir.js", "empat.js", "tujuh.js", "khitan.js", "nikah.js", "rumah-usaha.js", "sekolah.js", "duka.js", "safar.js", "desa.js", "kultum.js", "hari-besar.js", "ramadhan.js", "search.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.concat(DATAF).map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    if(res&&(res.status===200||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}
    return res}).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))
});
