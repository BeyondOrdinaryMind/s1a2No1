// Only cache the app shell. Session parameters and AI requests never become cache keys.
const scope = self.registration.scope
const prefix = 'bom-s1a2no1-' + scope + '-'
const version = prefix + 'v20'
const shell = ['./','three.min.js','manifest.json','icon-180.png','icon-192.png',
  'icon-512.png','icon-maskable-512.png'].map(path => new URL(path,scope).href)

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version)
    // addAll is atomic. An incomplete install leaves the previous worker active.
    await cache.addAll(shell.map(url => new Request(url,{cache:'reload'})))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key === version) continue
      if (key.startsWith(prefix)) await caches.delete(key)
      if (/^bom-s1a2no1-v\d+$/.test(key)) {
        const legacy = await caches.open(key)
        for (const request of await legacy.keys()) {
          const url = new URL(request.url)
          url.search = ''
          if (shell.includes(url.href) || url.href === scope+'index.html') await legacy.delete(request)
        }
      }
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  url.search = ''
  if (url.href === scope+'index.html') url.href = scope
  if (!shell.includes(url.href)) return
  event.respondWith((async () => {
    const cache = await caches.open(version)
    if (url.href === scope) {
      try {
        const response = await fetch(request,{cache:'no-store'})
        if (response.ok && !response.redirected) {
          await cache.put(scope,response.clone()).catch(()=>{})
          return response
        }
        if (response.status<500) return response
      } catch {}
    }
    return await cache.match(url.href) || fetch(request)
  })())
})
