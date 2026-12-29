// Deutsch A2 – offline cache. Bump VERSION when the app changes.
const VERSION='a2-v25';
const CORE=['./','./index.html','./restaurant.html','./praxis.html','./umzug.html','./laden.html','./reise.html','./buero.html','./postamt.html','./kueche.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^a2-v/.test(k)&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com/.test(r.url);
  if(r.mode==='navigate'){ // network first for the page, cache fallback offline
    const key=/restaurant\.html/.test(r.url)?'./restaurant.html':/praxis\.html/.test(r.url)?'./praxis.html':/umzug\.html/.test(r.url)?'./umzug.html':/laden\.html/.test(r.url)?'./laden.html':/reise\.html/.test(r.url)?'./reise.html':/buero\.html/.test(r.url)?'./buero.html':/postamt\.html/.test(r.url)?'./postamt.html':/kueche\.html/.test(r.url)?'./kueche.html':'./index.html';e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put(key,c));return res}).catch(()=>caches.match(key)));return;}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{ if(font||new URL(r.url).origin===location.origin){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))} return res})));
});
