/* العطوي البرجندي - service worker
   بيخزّن كل ملفات اللعبة عشان تشتغل من غير نت بعد أول تحميل.
   لو غيّرت أي ملف، غيّر رقم النسخة تحت (v1 -> v2) عشان الموبايل ينزّل الجديد. */
const VERSION = 'attawi-v7';

const ASSETS = [
  './',
  './index.html',
  './style.css',
  './engine.js',
  './app.js',
  './pwa.js',
  './manifest.json',
  './data/settings.js',
  './data/items.js',
  './data/questions.js',
  './assets/logo.jpg',
  './assets/character.jpg',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      /* بنجيب كل ملف من الشبكة مباشرة (cache: 'reload') عشان مناخدش نسخة قديمة
         من كاش المتصفح وقت التثبيت */
      return Promise.all(ASSETS.map(function (u) {
        return fetch(new Request(u, { cache: 'reload' }))
          .then(function (res) {
            if (res && (res.ok || res.type === 'opaque')) return cache.put(u, res);
          })
          .catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) {
          return k === VERSION ? null : caches.delete(k);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  /* فتح الصفحة نفسها: جرّب النت الأول، ولو مفيش نت هات المخزّن */
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then(function (res) {
          var copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
          return res;
        })
        .catch(function () {
          return caches.match('./index.html').then(function (hit) {
            return hit || caches.match('./');
          });
        })
    );
    return;
  }

  /* باقي الملفات: المخزّن الأول، وبعدين النت */
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put(req, copy); });
        return res;
      });
    })
  );
});
