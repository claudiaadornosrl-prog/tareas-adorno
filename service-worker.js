// Service Worker · network-first para HTML, cache-first para assets
const CACHE_VERSION = 'tareas-v1';
const CACHE_ASSETS = ['fonts/URWGothic-Book.ttf', './', './index.html', './manual.js', './adorno-tablas.js', './manifest.webmanifest'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(CACHE_ASSETS)).catch(err => console.warn('[SW]', err)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  // (25-nov-2026, Infra) los módulos comparten el dominio y las cachés: borrar SOLO las viejas propias (prefijo de CACHE_VERSION)
  const PROPIO = (CACHE_VERSION.match(/^(.+?-)v[0-9]/) || [, CACHE_VERSION])[1];
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PROPIO) && k !== CACHE_VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.includes('supabase.co') || url.hostname.includes('jsdelivr.net') || url.hostname.includes('cdnjs.cloudflare.com')) return;
  if (url.pathname.startsWith('/hub/')) { e.respondWith(fetch(req, { cache: 'no-cache' }).catch(() => caches.match(req))); return; }
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    // cache: 'no-cache' → el CDN de GitHub Pages revalida contra el origen (si no, hasta 10 min puede devolver la versión anterior)
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { if (r && r.ok) { const c = r.clone(); if (/\/(index\.html)?$/.test(url.pathname)) caches.open(CACHE_VERSION).then(x => x.put('./index.html', c)); } return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(cached => cached || fetch(req).then(r => {
    if (r && r.ok) { const c = r.clone(); caches.open(CACHE_VERSION).then(x => x.put(req, c)); } return r; }).catch(() => cached)));
});

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'Tareas', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Tareas · Claudia Adorno', { body: d.body || '', icon: d.icon || './icon-192-moneda.png', badge: './icon-192-moneda.png', tag: d.tag || 'tareas', renotify: true, data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    for (const c of l) if (c.url.includes('/tareas-adorno/') && 'focus' in c) { c.navigate(url); return c.focus(); }
    return clients.openWindow(url);
  }));
});
