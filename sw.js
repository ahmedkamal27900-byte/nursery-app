// غيّر رقم النسخة عند كل تحديث للبرنامج عشان الموبايل ينزل الجديد
const CACHE = 'nursery-v5';
const ASSETS = ['./', './nursery_management_v5.html', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// الأول من الكاش (عشان يشتغل من غير نت)، ولو مش موجود يجيبه من النت
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
