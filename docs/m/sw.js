// The page moved to https://stellamoa.github.io/. A phone that opened the old one still keeps it: take that away.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(all => Promise.all(all.filter(n => n.startsWith('stellamoa-m-')).map(n => caches.delete(n))))
  .then(() => self.registration.unregister())));
