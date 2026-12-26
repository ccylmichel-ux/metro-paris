// Répond depuis le cache (utile dans le métro) et met à jour en arrière-plan.
const N='metro-v1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('metro-')&&n!==N).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const net=fetch(e.request).then(async r=>{if(r.ok||r.type==='opaque'){const k=r.clone();await(await caches.open(N)).put(e.request,k)}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(c=>c||net))});
