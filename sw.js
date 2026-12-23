/* R Budget: versioned offline shell, atomic installation. */
const V='3.0.0-beta.2',C='rb3-'+V;
const A=['./','index.html','auth-sdk.js?v='+V,'cloud.js?v='+V,'welcome.js?v='+V,'theme.js?v='+V,'style.css?v='+V,'app.js?v='+V,'manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','privacy.html'];
const base=self.registration.scope;
const shell=new Map(A.map(p=>{const u=new URL(p,base),k=new URL(u);k.search='';return [k.href,u.href]}));
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(async c=>{
    await c.addAll(A.map(u=>new Request(new URL(u,base),{cache:'reload'})));
    // Reject a mixed deployment instead of activating an old app with a new worker.
    const app=await c.match(new URL('app.js?v='+V,base));
    const html=await c.match(new URL('index.html',base));
    const home=await c.match(new URL('./',base));
    if(!app||!html||!home||!(await home.text()).includes('app.js?v='+V)||!(await app.text()).includes("APP_VER='"+V+"'")||!(await html.text()).includes('app.js?v='+V))throw Error('Release files do not match '+V);
  }).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rb3-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',e=>{if(e.data==='RB_VERSION'&&e.ports[0])e.ports[0].postMessage(V)});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const clean=new URL(u);clean.search='';clean.hash='';
  const key=shell.get(clean.href);if(!key)return;
  e.respondWith(caches.open(C).then(async c=>{
    const cached=await c.match(key);if(cached)return cached;
    if(r.mode==='navigate'){const index=await c.match(new URL('index.html',base));if(index)return index}
    return fetch(r);
  }));
});
