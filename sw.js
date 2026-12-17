// Landspan offline support. The page itself is network-first (so updates show at once), everything else cache-first.
const V='landspan-4c827f9175',CORE=['./','index.html','manifest.webmanifest?v=2a3a9b26','icon-192.png?v=2a3a9b26','icon-512.png?v=2a3a9b26','apple-touch-icon.png?v=2a3a9b26','favicon.png?v=2a3a9b26'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.pathname.includes('/rest/v1/'))return; // never cache live player data
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok&&(u.origin===location.origin||u.host.includes('fonts.')))caches.open(V).then(c=>c.put(r,res.clone()));return res})))});
