const C='unknown-acc-v6',A=['./','index.html','scrypt.js','sql-wasm.js','sql-wasm.wasm','manifest.webmanifest','app-icon-192.png','app-icon-512.png','logo-full.png','Vazirmatn-Regular.woff2','Vazirmatn-Bold.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// اول شبکه تا به‌روزرسانی فوراً دیده شود؛ آفلاین از کش
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
e.respondWith(caches.open(C).then(c=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request))))});
