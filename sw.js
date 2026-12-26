const C='expenses-v11',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('expenses-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin)return;
 e.respondWith(caches.open(C).then(cache=>cache.match(req).then(cached=>cached||fetch(req).then(res=>{
  if(res&&res.ok)cache.put(req,res.clone()).catch(()=>{});
  return res;
 }).catch(async()=>{
  if(req.mode==='navigate')return (await cache.match('./index.html'))||(await cache.match('./'))||Response.error();
  return Response.error();
 }))));
});
