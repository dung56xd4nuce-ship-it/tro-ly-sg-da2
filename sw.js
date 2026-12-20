const version='sg-da2-20261220-6',files=['./','./index.html','./da2-map.html','./app.webmanifest','./icon-192.png','./icon-512.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(version);await c.addAll(files);await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('sg-da2-')&&k!==version)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin||!files.some(f=>new URL(f,self.registration.scope).pathname===u.pathname))return
 e.respondWith(fetch(e.request).then(res=>{if(res.ok)caches.open(version).then(c=>c.put(e.request,res.clone()));return res}).catch(()=>caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true}))))
})
