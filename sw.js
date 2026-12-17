const C='kasir-v1';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||!(u.origin===location.origin||u.hostname==='www.gstatic.com'||u.hostname.startsWith('fonts.')))return;
  e.respondWith(fetch(r,u.origin===location.origin?{cache:'no-cache'}:{}).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(r,k));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));
});
