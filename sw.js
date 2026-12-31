// guarda o jogo no aparelho para abrir sem internet
const V='pogo-a7b7d19beb';self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pogo-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const pag=e.request.mode==='navigate';
e.respondWith((async()=>{const c=await caches.open(V);if(!pag){const r=await c.match(e.request,{ignoreSearch:true});if(r)return r}try{const r=await fetch(pag?e.request:new Request(e.request,{cache:'no-cache'}));if(r.ok)c.put(e.request,r.clone());return r}catch(x){const r=await c.match(e.request,{ignoreSearch:true});if(r)return r;throw x}})())});
