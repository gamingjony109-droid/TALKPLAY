const files=['offline.html','ludo.js','skin.js','carrom.js','smart.js','real.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open('tp1').then(c=>c.addAll(files))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{if(r.ok&&files.some(f=>e.request.url.includes(f))){const copy=r.clone();caches.open('tp1').then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}))));
