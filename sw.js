// Data always comes from the network; only the app shell is cached for offline startup.
const CACHE = 'electric-workshop-62ceb2bfc59c-mx0mc1fd';

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') void self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api') || url.pathname.startsWith('/icons')) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      if (request.mode === 'navigate') {
        try {
          const response = await fetch(request);
          if (response.ok) await cache.put('./index.html', response.clone());
          return response;
        } catch {
          return (await cache.match('./index.html')) ?? Response.error();
        }
      }
      const cached = await cache.match(request, { ignoreSearch: true });
      const network = fetch(request)
        .then(async (res) => {
          if (res.ok) await cache.put(request, res.clone());
          return res;
        })
        .catch(() => null);
      return cached ?? (await network) ?? Response.error();
    })(),
  );
});
