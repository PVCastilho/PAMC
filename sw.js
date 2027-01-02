// Guarda o app no celular para abrir sem internet. A cada abertura com sinal, busca a versão nova para a próxima vez.
const C='aves-pamc',F=['./','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/acessos.json'))return; // a lista de acessos vem sempre da internet
  const k=e.request.mode==='navigate'?new URL('./',self.registration.scope).href:u.href;
  const net=fetch(k,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put(k,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(k)).then(r=>r||net));
});
