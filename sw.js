const NAME='snowy-whoosh-offline';
const FILES=['./','icon.png','snowman-icon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin||new URL(e.request.url).searchParams.has('fresh')&&e.request.mode!=='navigate')return;
  const page=e.request.mode==='navigate';
  e.respondWith((page?fetch(e.request.url,{cache:'no-store'}):fetch(e.request)).then(r=>{
    if(r.ok){const copy=r.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(page?'./':e.request,copy)))}
    return r;
  }).catch(()=>caches.open(NAME).then(c=>c.match(page?'./':e.request)).then(r=>r||Response.error())));
});
