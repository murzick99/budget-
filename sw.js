/* R Бюджет: атомарна установка офлайн-оболонки. */
const V='2.0.0-rc.1',C='rb-'+V;
const A=['./','index.html','theme.js','style.css','app.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const base=self.registration.scope;
const shell=new Set(A.map(u=>new URL(u,base).href));
self.addEventListener('install',e=>{
  // addAll is atomic: a missing critical asset rejects installation.
  e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(new URL(u,base),{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rb-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  u.search='';u.hash='';
  if(!shell.has(u.href))return;
  // Serve a consistent release; reg.update() checks the versioned worker.
  e.respondWith(caches.open(C).then(async c=>{
    const cached=await c.match(u.href);
    if(cached)return cached;
    if(r.mode==='navigate'){const index=await c.match(new URL('index.html',base));if(index)return index}
    return fetch(r);
  }));
});
