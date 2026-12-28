// Newest version when online, saved copy when offline.
const C='a2trainer-1',F=['./','app.js','lessons-1.js','lessons-2.js','mocks.js','pictures.js','words.json','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;const mine=u.href.startsWith(self.registration.scope),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mine&&!font)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
