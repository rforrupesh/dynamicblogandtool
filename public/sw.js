/* Keeps the PDF engines and the tool code on the device, so tools open instantly the next time. */
const VENDOR = 'unificarpdf-vendor-v1', TOOLS = 'unificarpdf-tools-v3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (![VENDOR, TOOLS].includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  const B = new URL(self.registration.scope).pathname, p = u.pathname.startsWith(B) ? u.pathname.slice(B.length - 1) : u.pathname;
  if (p.startsWith('/vendor/')) {            // never changes: cache first
    e.respondWith(caches.open(VENDOR).then(async c => (await c.match(r)) || fetch(r).then(x => { if (x.ok) c.put(r, x.clone()); return x; })));
  } else if (/^\/v-[a-z]+\.min\.js$/.test(p)) {   // versioned by ?v= : cache first
    e.respondWith(caches.open(TOOLS).then(async c => (await c.match(r)) || fetch(r).then(x => { if (x.ok) c.put(r, x.clone()); return x; })));
  } else if (p === '/tools.min.js' || p === '/app.js') {   // may change: show cached, refresh in background
    e.respondWith(caches.open(TOOLS).then(async c => { const hit = await c.match(r); const net = fetch(r).then(x => { if (x.ok) c.put(r, x.clone()); return x; }).catch(() => hit); return hit || net; }));
  }
});
