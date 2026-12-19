/* TIME · service worker
   Guarda la app en el dispositivo para que abra al instante y funcione sin Internet.
   Si cambias algún archivo de la app, sube el número de VERSION para que se actualice. */
const VERSION = 'time-v109';
const ASSETS = [
  './', './index.html', './i18n.js', './ref.js', './stats.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/badge-96.png',
  './fonts/great-vibes-latin-400-normal.woff2',
  './fonts/dancing-script-latin-500-normal.woff2', './fonts/dancing-script-latin-700-normal.woff2',
  './fonts/nunito-latin-400-normal.woff2', './fonts/nunito-latin-600-normal.woff2',
  './fonts/nunito-latin-700-normal.woff2', './fonts/nunito-latin-800-normal.woff2',
  './fonts/playfair-display-latin-500-normal.woff2', './fonts/playfair-display-latin-700-normal.woff2',
  './fonts/playfair-display-latin-500-italic.woff2'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== 'time-pending').map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.startsWith('/api/')) return;   // la sincronización siempre va a la red
  if (url.pathname.startsWith('/admin')) return;
  // Solo la pantalla de la app (/) se sirve desde el caché; las demás páginas (gracias, comprar, políticas) van siempre a la red.
  if (req.mode === 'navigate' && url.pathname !== '/' && url.pathname !== '/index.html') return;
  if (url.pathname.startsWith('/img/') || url.pathname.startsWith('/guias/') || url.pathname.startsWith('/bonus/')) return;

  // Abrir la app: se muestra lo guardado al instante y se actualiza en segundo plano.
  const key = req.mode === 'navigate' ? './index.html' : req;
  e.respondWith(
    caches.match(key).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(key, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});

/* ---------- Avisos (notificaciones push) ----------
   El servidor manda el aviso a la hora exacta; aquí se muestra aunque la app esté cerrada. */
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  // El color de la tarea viaja en la dirección (&c=fucsia): el aviso se ve con ese color.
  const cm = /[?&]c=([a-z]{3,12})(?:&|$)/.exec(d.url || '');
  const opts = {
    body: d.body || '',
    icon: cm ? './icons/n/' + cm[1] + '.png' : './icons/icon-192.png',
    badge: './icons/badge-96.png',
    data: { url: d.url || './' }
  };
  if (/[?&]alarm=/.test(d.url || '')) { opts.requireInteraction = true; opts.vibrate = [400, 150, 400, 150, 800]; }   // alarma con premio: no se esconde sola
  if (d.tag) opts.tag = d.tag;      // mismo "tag" = no se duplica si la app también lo avisó
  // Si la app ya mostró este mismo aviso (misma etiqueta), se reemplaza en silencio: nunca suena dos veces.
  e.waitUntil((async () => {
    try { if (opts.tag) { const ex = await self.registration.getNotifications({ tag: opts.tag }); if (ex.length) opts.silent = true; } } catch (_) {}
    await self.registration.showNotification(d.title || 'TIME', opts);
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil((async () => {
    // Respaldo: se anota a qué tarea ir; la app lo lee al abrirse o al volver al frente (en iPhone la dirección a veces se pierde).
    try { const pc = await caches.open('time-pending'); await pc.put('./__pending', new Response(JSON.stringify({ u: target, t: Date.now() }))); } catch (_) {}
    return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (wins) => {
      const w = wins.find((c) => c.url.indexOf(self.registration.scope) === 0);
      if (w) {
        try { await w.focus(); } catch (_) {}
        // Con la app ya abierta se le avisa directamente (sin recargar); si no responde en 600 ms, se navega.
        let acked = false;
        const ch = new MessageChannel();
        ch.port1.onmessage = () => { acked = true; };
        try { w.postMessage({ type: 'open-url', url: target }, [ch.port2]); } catch (_) {}
        await new Promise((r) => setTimeout(r, 600));
        if (!acked) {
          if ('navigate' in w) { try { await w.navigate(target); return; } catch (_) {} }
          return self.clients.openWindow(target);
        }
        return;
      }
      return self.clients.openWindow(target);
    });
  })());
});
