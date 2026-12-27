/* Atelier jardin : la dernière version en ligne d'abord, la copie gardée sur l'appareil sinon */
const C='atelier-jardin',F=['./','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const cle=r.mode==='navigate'?'./':r;
 const net=fetch(r).then(x=>{if(x.ok&&!x.redirected){const k=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(cle,k)))}return x});
 const local=()=>caches.match(cle);
 e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,5000))]).catch(async()=>await local()||net))});
