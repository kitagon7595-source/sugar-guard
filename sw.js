/* มื้อพอดี service worker: network-first, offline fallback from cache */
const CACHE="muepordee-quality-v16";
const CORE=["images/food-main-photos.css","images/food-extra-photos.css","images/product-packs-photos.css","images/meal-packs-photos.css", "./","index.html","styles.css","app.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","images/pordee/welcome.webp","images/pordee/thanks.webp","images/pordee/avatar.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):undefined))));
});
