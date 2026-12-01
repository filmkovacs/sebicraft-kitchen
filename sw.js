// Offline működés: előbb a hálózatot kérdezi, internet nélkül a tárolt változatot adja. Minden kiadásnál emeld a VERSION értékét!
const VERSION='sebicraft-v2';
const FILES=['./','index.html','app.css','app.js','art.js','vec.js','manifest.webmanifest','vendor/qrcode.js','data/ing.js','data/r-pasta.js','data/r-csirke.js','data/r-street.js','data/r-reggeli.js','data/r-suti.js','data/r-fozelek.js','data/r-vilag.js','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin===location.origin){e.respondWith(fetch(req).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(req,cp))}return res}).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))}
 else if(/fonts\.(googleapis|gstatic)\.com/.test(url.host)){e.respondWith(caches.open(VERSION+'-fonts').then(c=>c.match(req).then(r=>r||fetch(req).then(res=>{c.put(req,res.clone());return res}))))}});
