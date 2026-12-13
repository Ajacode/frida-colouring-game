// The offline helper (service worker). It keeps a copy of the app on the device, so it opens without internet.
// How it works: the app opens at once from the copy, and at the same time asks the internet for a newer version,
// which it saves for the next opening. So a change you publish shows up the second time the app is opened.
// When you add a file the app needs, add it to FILES below and change VERSION (for example coloveo-2).
const VERSION = 'coloveo-1';
const FILES = [
  './', 'index.html', 'icons.js', 'letters.js', 'palettes.js', 'shapes.js', 'manifest.json',
  'appicons/icon-192.png', 'appicons/icon-512.png', 'appicons/icon-maskable-512.png', 'appicons/apple-touch-icon.png', 'appicons/favicon-48.png',
];

// Installing: copy every file
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
// A new version takes over: throw away the old copies
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Every file the app asks for: answer from the copy straight away, and refresh the copy from the internet
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const kept = await c.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => kept);
    if (kept) { e.waitUntil(fresh); return kept; }
    return fresh;
  }));
});
