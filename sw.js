/* Offline support for the whole Revision app (landing page and every subject).
   Network first, so updates arrive whenever there is internet; the saved copy is used offline.
   When you add or rename a file, add it to FILES and change VERSION. */
const VERSION = 'rev-v49';
const FILES = [
  './', './index.html', './manifest.webmanifest', './icon-180.png', './icon-512.png',
  './shared/engine.js', './shared/odin.js', './shared/styles.css', './shared/subjects.js', './shared/topics.js',
  './timetable/', './timetable/index.html', './timetable/plan.js', './timetable/timetable.js', './timetable/timetable.css',
  './chemistry/', './chemistry/index.html', './chemistry/subject.js', './chemistry/icon-180.png',
  './chemistry/content/ks3-1.js', './chemistry/content/ks3-2.js', './chemistry/content/draw-ks3.js', './chemistry/content/make-ks3.js',
  './chemistry/content/igcse-diagrams.js', './chemistry/content/igcse-1.js', './chemistry/content/igcse-2.js', './chemistry/content/igcse-3.js', './chemistry/content/exam-1.js', './chemistry/content/exam-2.js', './chemistry/content/exam-3.js', './chemistry/content/exam-ks3.js', './chemistry/content/more-ks3.js', './chemistry/content/more-ig1.js', './chemistry/content/more-ig2.js', './chemistry/content/more-ig3.js', './chemistry/content/more-ig4.js', './chemistry/content/pastpapers.js', './chemistry/content/note-diagrams.js', './chemistry/content/note-diagrams-ks3.js', './chemistry/content/note-diagrams-ig1.js', './chemistry/content/note-diagrams-ig2.js',
  './biology/', './biology/index.html', './biology/subject.js', './biology/content/ks3-1.js', './biology/content/ks3-2.js', './biology/content/draw-ks3.js', './biology/content/make-ks3.js', './biology/content/igcse-diagrams.js', './biology/content/igcse-1.js', './biology/content/igcse-2.js', './biology/content/igcse-3.js', './biology/content/igcse-4.js', './biology/content/more-ks3.js', './biology/content/more-ig1.js', './biology/content/more-ig2.js', './biology/content/more-ig3.js', './biology/content/pastpapers.js', './biology/content/note-diagrams.js', './biology/content/note-diagrams-ks3.js', './biology/content/note-diagrams-ig1.js', './biology/content/note-diagrams-ig2.js',
  './history/', './history/index.html', './history/subject.js',
  './history/content/ks3-1.js', './history/content/ks3-2.js', './history/content/ks3-3.js',
  './english/', './english/index.html', './english/subject.js',
  './english/content/ks3-1.js', './english/content/ks3-2.js', './english/content/gcse-1.js', './english/content/gcse-2.js', './english/content/gcse-3.js', './english/content/gcse-4.js', './english/content/pastpapers.js',
  './englang/', './englang/index.html', './englang/subject.js',
  './englang/content/ks3-1.js', './englang/content/ks3-2.js', './englang/content/gcse-1.js', './englang/content/gcse-2.js', './englang/content/gcse-3.js', './englang/content/pastpapers.js',
  './german/', './german/index.html', './german/subject.js',
  './german/content/ks3-1.js', './german/content/ks3-2.js', './german/content/gcse-1.js', './german/content/gcse-2.js', './german/content/gcse-3.js',
  './latin/', './latin/index.html', './latin/subject.js',
  './latin/content/ks3-1.js', './latin/content/ks3-2.js', './latin/content/gcse-1.js', './latin/content/gcse-2.js', './latin/content/pastpapers.js',
  './geography/', './geography/index.html', './geography/subject.js',
  './geography/content/ks3-1.js', './geography/content/ks3-2.js', './geography/content/ks3-3.js', './geography/content/exam-ks3-1.js', './geography/content/exam-ks3-2.js', './geography/content/note-diagrams.js', './geography/content/note-diagrams-2.js', './geography/content/draw-ks3.js', './geography/content/make-ks3.js',
  './maths/', './maths/index.html', './maths/subject.js',
  './maths/content/ks3-1.js', './maths/content/ks3-2.js', './maths/content/ks3-3.js', './maths/content/ks3-4.js',
  './maths/content/igcse-1.js', './maths/content/igcse-2.js', './maths/content/igcse-3.js', './maths/content/igcse-4.js', './maths/content/igcse-5.js', './maths/content/more-ks3.js', './maths/content/ks3-5.js', './maths/content/more-ig1.js', './maths/content/more-ig2.js', './maths/content/pastpapers.js', './maths/content/note-diagrams.js', './maths/content/note-diagrams-2.js', './maths/content/draw-ks3.js', './maths/content/make-ks3.js',
  './physics/', './physics/index.html', './physics/subject.js',
  './physics/content/ks3-1.js', './physics/content/ks3-2.js', './physics/content/igcse-1.js', './physics/content/igcse-2.js', './physics/content/igcse-3.js', './physics/content/igcse-4.js', './physics/content/more-ks3.js', './physics/content/ks3-3.js', './physics/content/draw-ks3.js', './physics/content/make-ks3.js', './physics/content/more-ig1.js', './physics/content/more-ig2.js', './physics/content/more-ig3.js', './physics/content/pastpapers.js', './physics/content/note-diagrams.js', './physics/content/note-diagrams-2.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
