const V='bom-v9';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>{
const n=fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const cl=r.clone();caches.open(V).then(c=>c.put(e.request,cl))}return r}).catch(()=>h||caches.match('./'));
return h||n}))});
