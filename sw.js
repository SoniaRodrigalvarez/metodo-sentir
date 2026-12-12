// Guarda la app para que funcione sin conexión
const CACHE='sentir-v25';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))); });
self.addEventListener('message',e=>{ if(e.data==='SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET') return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.status===200&&!e.request.headers.has('range')&&new URL(e.request.url).origin===location.origin&&!/\.mp4$/.test(new URL(e.request.url).pathname)){ const c=r.clone(); caches.open(CACHE).then(ca=>ca.put(e.request,c)).catch(()=>{}); } return r; }).catch(()=>caches.match(e.request))); });
