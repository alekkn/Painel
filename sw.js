/* Faz o painel abrir na hora e funcionar sem internet. Os números não passam por aqui. */
const CAIXA = 'painel-44fea759', ARQS = ['./', 'icone-180.png', 'icone-192.png', 'icone-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CAIXA).then(c => c.addAll(ARQS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('painel-') && k != CAIXA).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method != 'GET' || u.origin != location.origin) return;
  const chave = e.request.mode == 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CAIXA).then(async c => {
    const tem = await c.match(chave, { ignoreSearch: true });
    const nova = fetch(e.request.mode == 'navigate' ? new Request('./', { cache: 'no-cache' }) : e.request).then(r => { if (r.ok) c.put(chave, r.clone()); return r });
    if (!tem) return nova;
    e.waitUntil(nova.catch(() => { }));
    return tem;
  }));
});
