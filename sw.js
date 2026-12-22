/* Zuerst das Neueste aus dem Netz, ohne Internet die gespeicherte Version */
const C='kabumm',A=["./", "manifest.webmanifest", "three.min.js", "icon-192.png", "icon-512.png", "fonts/bowlby-one-latin-400-normal.woff2", "fonts/barlow-semi-condensed-latin-500-normal.woff2", "fonts/barlow-semi-condensed-latin-600-normal.woff2", "fonts/barlow-semi-condensed-latin-700-normal.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;const nav=q.mode=='navigate',key=nav?'./':q;
  const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(key,r.clone())}return r});e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{const old=await caches.match(key);if(!old)return net;if(!nav){net.catch(()=>{});return old}
    return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(k=>setTimeout(()=>k(old),4000))])})())});
