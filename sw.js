// 인터넷이 되면 새 내용을, 안 되면 저장해 둔 내용을 보여 준다
const CACHE='explorer-v4';
const FILES=['./','index.html','art.js','content.js','words.js','talk.js','phonics.js','versions.js','sky.js','myths.js','isle.js','voices.html','classic.html','data.js','lessons.js','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(fetch(e.request).then(r=>{ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); return r; }).catch(()=>caches.match(e.request)));
});
