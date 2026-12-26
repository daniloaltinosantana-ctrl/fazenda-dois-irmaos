// texturas e modelos ficam no aparelho; o programa busca sempre a versão nova e usa a guardada sem internet
const C = 'fazenda-32', A = 'fazenda-pecas-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('fazenda-') && n !== C && n !== A).map(n => caches.delete(n)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(registration.scope)) return;
  const put = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(u.pathname.includes('/a/') ? A : C).then(k => k.put(e.request, c))); } return r; };
  e.respondWith(u.pathname.includes('/a/') ? caches.match(e.request).then(r => r || fetch(e.request).then(put)) : fetch(e.request, { cache: 'no-cache' }).then(put).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
