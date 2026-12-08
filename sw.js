const CACHE = 'mrh-app-v1.6.0';
const PREFIX = 'mrh-app-';
const ASSETS = ['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(path => new URL(path,self.registration.scope).href);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const cache=await caches.open(CACHE); await cache.addAll(ASSETS.map(url=>new Request(url,{cache:"reload"}))); await self.skipWaiting();})());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);} await self.clients.claim();})());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return;
 if(request.mode==='navigate'){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(ASSETS[0]))||fetch(request);})());
 }else if(ASSETS.includes(request.url)){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(request))||fetch(request);})());
 }
});
