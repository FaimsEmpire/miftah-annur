const C='ma-18';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.js?v=17','config.js?v=2','icon.png'].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(x=>x.startsWith('ma-')&&x!=C);await Promise.all(k.map(x=>caches.delete(x)));await clients.claim();if(k.length)for(const c of await clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;const home=e.request.mode=='navigate'&&u.pathname=='/',k=home?'./':e.request;
e.respondWith(caches.open(C).then(async c=>{const h=await c.match(k),n=fetch(home?new Request('./',{cache:'no-cache'}):e.request).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
