// Guarda todo el simulador para que abra sin internet. construir.mjs pone la versión y la lista.
const C = 'hema-e85be43774', L = ["./","medula.mp4","sano.mp4","leuc.mp4","frotis.mp4","aceite.mp4","citom.mp4","fibrina.mp4","mega.mp4","fresca.mp4","coagulo.mp4","neubauer.mp4","coulter.mp4","icono-192.png","icono-512.png","icono-lleno-512.png","manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(L.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('hema-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const r = await caches.match(e.request.mode === 'navigate' ? './' : e.request.url, { cacheName: C });
    if (!r) return fetch(e.request);
    const g = /^bytes=(\d*)-(\d*)$/.exec(e.request.headers.get('range') || '');
    if (!g) return r;
    // los videos en iPhone se piden por pedazos
    const b = await r.arrayBuffer(), n = b.byteLength, a = g[1] ? +g[1] : n - g[2], z = g[1] && g[2] ? Math.min(+g[2], n - 1) : n - 1;
    return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${a}-${z}/${n}`, 'Content-Length': z - a + 1, 'Accept-Ranges': 'bytes' } });
  })());
});
