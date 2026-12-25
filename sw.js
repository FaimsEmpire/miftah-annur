const C='ma-13';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.js?v=12','config.js?v=2','icon.png'].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ma-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;const home=e.request.mode=='navigate'&&u.pathname=='/',k=home?'./':e.request;
e.respondWith(caches.open(C).then(async c=>{const h=await c.match(k),n=fetch(home?new Request('./',{cache:'no-cache'}):e.request).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
