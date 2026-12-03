const APP_VERSION="4.1.0";
const CACHE="wrappo-"+APP_VERSION;
const FILES=["./","index.html","style.css","app.js","veh.js","logo.js","pdf.js","ship.js","lst.js","order.js","comuni.js","addr.js","sync.js","proforma.html","lib/pdf.min.js","lib/pdf.worker.min.js","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* solo i file del sito: le chiamate ad altri siti (cloud, Packlink, indirizzi) non passano dalla cache */
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{const c=r.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))))});
