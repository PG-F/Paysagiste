/* Atelier jardin : la dernière version en ligne d'abord, la copie gardée sur l'appareil sinon */
const C='atelier-jardin-2',F=['./','3d.html','manifest.webmanifest','manifest-3d.webmanifest','icone-192.png','icone-512.png','icone-3d-192.png','icone-3d-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>c.add(new Request(f,{cache:'reload'})).catch(x=>{if(f==='./')throw x})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k!==C&&k.startsWith('atelier-jardin')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 /* chaque page a sa propre copie : la 3D ne prend jamais la place de l'app */
 const cle=r.mode==='navigate'?(/\/3d(\.html)?$/.test(u.pathname)?'3d.html':'./'):r;
 const net=fetch(r).then(x=>{if(x.ok&&!x.redirected){const k=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(cle,k)))}return x});
 const local=()=>caches.match(cle);
 e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,5000))]).catch(async()=>await local()||net))});
