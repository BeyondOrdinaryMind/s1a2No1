const P0='bom-s1a2no1-',V=P0+'v13',PRE=['./','three.min.js','manifest.json','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
const SCOPE=new URL(self.registration.scope).pathname;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(PRE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P0)&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||!u.pathname.startsWith(SCOPE))return;
const html=r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/');
if(html){e.respondWith(fetch(r,{cache:'no-store'}).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(d=>d.put(r,c))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('./'))));return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>{const n=fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(d=>d.put(r,c))}return x}).catch(()=>h);return h||n}))});
