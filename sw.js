const NAME='snowy-whoosh-offline';
const FILES=['./','icon.png','snowman-icon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(e.request.mode==='navigate'?'./':e.request,copy)))}
    return r;
  }).catch(()=>caches.open(NAME).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||Response.error())));
});
