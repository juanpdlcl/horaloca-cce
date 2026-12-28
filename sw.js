/* ═══════════════════════════════════════════
   CC ENTERTAINMENT — modo a prueba de fallos
   La página queda guardada en el dispositivo:
   si el servidor o el internet fallan, igual abre.
   ═══════════════════════════════════════════ */
const VERSION = 'cce-v38';
const SHELL = `${VERSION}-shell`;
const MEDIA = `${VERSION}-media`;

/* lo mínimo para que la página abra sin internet */
const BASE = [
  '/',
  '/cotiza/',
  '/css/styles.css?v=90',
  '/js/main.js?v=90',
  '/js/config.js',
  '/assets/img/logo-mark-glow.webp',
  '/assets/img/hero-feathers.webp',
  '/assets/img/hero-poster.jpg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(SHELL)
      .then((c) => Promise.allSettled(BASE.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;      // Supabase y fuentes: directo a la red
  if (url.pathname.startsWith('/admin')) return;   // el panel siempre en vivo

  /* Los videos no se guardan: pesan megas, el navegador los pide por tramos
     (206) y guardar un tramo suelto rompe la reproducción. Van directo a la
     red, que para eso ya son chicos. */
  if (url.pathname.endsWith('.mp4')) return;

  /* fotos y PDFs: se muestran al instante desde el dispositivo y se refrescan
     en segundo plano, para que una foto reemplazada no se quede pegada
     (stale-while-revalidate) */
  if (url.pathname.startsWith('/assets/') || url.pathname.endsWith('.pdf')) {
    const red = fetch(req).then((res) => {
      if (!res.ok) return res;
      const copia = res.clone();
      return caches.open(MEDIA).then((c) => c.put(req, copia)).then(() => res);
    });
    /* El refresco se engancha al evento AQUÍ, mientras sigue vivo: si se
       enganchaba dentro del then, con acierto en caché el evento ya estaba
       cerrado, el navegador podía matar al worker a medio guardar y la foto
       reemplazada se quedaba pegada. */
    e.waitUntil(red.catch(() => {}));
    e.respondWith(caches.match(req).then(
      (hit) => hit || red.catch(() => new Response('', { status: 504 }))
    ));
    return;
  }

  /* páginas, CSS y JS: siempre lo más nuevo; si no hay red, lo guardado */
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) {
        const copia = res.clone();
        caches.open(SHELL).then((c) => c.put(req, copia));
      }
      return res;
    }).catch(async () => {
      /* caches.match devuelve una promesa, y una promesa siempre es "verdadera":
         con `hit || caches.match(...) || new Response(504)` el 504 no se
         alcanzaba nunca y el respondWith podía resolver en undefined. */
      const hit = await caches.match(req);
      if (hit) return hit;
      const alt = await caches.match(req.mode === 'navigate' ? '/' : req);
      return alt || new Response('', { status: 504 });
    })
  );
});
