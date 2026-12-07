const CACHE_PREFIX='chroniken-wissen-v';
const CACHE=CACHE_PREFIX+'0.1.2';
const ASSETS=['./','./index.html','./css/style.css','./css/teen-theme.css','./data/academy.js','./js/core.js','./js/app.js','./assets/emblem.svg','./manifest.webmanifest','./offline.html'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;event.respondWith(caches.match(r).then(found=>found||fetch(r).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(r,copy)).catch(()=>{});}return response;}).catch(()=>r.mode==='navigate'?caches.match('./index.html'):caches.match('./offline.html'))));});
