// Service worker de Zarpa: funciona sin conexión y se actualiza solo.
const V = 'zarpa-v39';
const SHELL = ['./', 'index.html', 'fb.js', 'firebase-config.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Firebase (auth y base de datos) siempre por red
  if (/googleapis\.com|firebaseapp\.com|firebaseio\.com/.test(u.hostname)) return;
  const same = u.origin === location.origin;
  if (!same && !/fonts\.(googleapis|gstatic)\.com/.test(u.hostname)) return;
  // Red primero (para recibir cambios), caché si no hay conexión
  e.respondWith(fetch(r, same ? { cache: 'no-cache' } : undefined).then((res) => {
    if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r).then((m) => m || (r.mode === 'navigate' ? caches.match('index.html') : undefined))));
});
