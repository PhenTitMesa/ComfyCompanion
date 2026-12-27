const CACHE = 'comfy-v1';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest', 'assets/favicon.svg', 'assets/brand.svg', 'assets/dark-mode.svg', 'assets/light-mode.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('comfy-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  const fresh = fetch(req, { cache: 'no-cache' }).then(async res => {
    if (res.status === 200) await (await caches.open(CACHE)).put(req, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));

  // Images: show the saved copy at once and update it in the background
  // Code and dialogue: newest from the network, saved copy when offline
  const saved = () => caches.match(req);
  e.respondWith(req.destination === 'image'
    ? saved().then(hit => hit || fresh)
    : fresh.catch(async () => (await saved()) || Response.error()));
});
