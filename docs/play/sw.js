// Keeps the game once it has been fetched. The page itself is always asked for first, so an update is never missed.
const KEEP="ironbound-0.48.0",BIG=["engine.wasm","game.wasm","story.wasm","rest.wasm","tunes.wasm","godot.js","index.audio.worklet.js","index.audio.position.worklet.js"];
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("ironbound-")&&n!==KEEP).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||e.request.headers.has("range"))return;
const n=u.pathname.split("/").pop(),put=r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(KEEP).then(k=>k.put(u.pathname,c)).catch(()=>{}))}return r};
if(BIG.includes(n))e.respondWith(caches.open(KEEP).then(k=>k.match(u.pathname)).then(h=>h||fetch(e.request).then(put)));
else if(n===""||n==="index.html")e.respondWith(fetch(e.request,{cache:"no-cache"}).then(put).catch(()=>caches.open(KEEP).then(k=>k.match(u.pathname))))});
