const key='studid-1798387214635'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["index.html","style.css","app.js","icon.png","orbit.webp","logo.svg","kokplan.svg","manifest.webmanifest"])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('studid-')&&k!==key).map(k=>caches.delete(k)))))
self.onfetch=e=>{if(new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(key).then(async c=>await c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreSearch:true})||fetch(e.request)))}