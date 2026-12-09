// Gestione Lavori - funziona anche senza rete (prima prova la rete, poi la copia salvata)
const C='gestione-lavori-v5';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icons/logo-96.png','icons/logo.png','icons/icon-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;const u=new URL(e.request.url);
  const mia=u.origin===location.origin, lib=u.hostname==='cdn.jsdelivr.net';
  if(!mia&&!lib)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.match(e.request).then(r=>r||(mia?caches.match('index.html'):Response.error()))));
});
