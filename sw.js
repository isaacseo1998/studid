const key='studid-1798446754770'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["index.html","style.css","app.js","icon.png","orbit.webp","logo.svg","kokplan.svg","manifest.webmanifest"].map(f=>new Request(new URL(f,self.registration.scope),{cache:"reload"})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>/^studid-[0-9]+$/.test(k)&&k!==key)
 await self.clients.claim()
 await Promise.all(old.map(k=>caches.delete(k)))
 // Only pre-resume builds need a one-time document replacement.
 if(old.length&&old.every(k=>Number(k.slice(7))<=1798396215464)){
  const scope=self.registration.scope
  for(const c of await self.clients.matchAll({type:'window'})){
   const href=c.url.split(/[?#]/)[0]
   if(href===scope||href===scope+'index.html')c.navigate(c.url).catch(()=>{})
  }
 }
})())
self.onfetch=e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin&&!new URL(e.request.url).pathname.startsWith('/api/'))e.respondWith(caches.open(key).then(async c=>await c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreSearch:true})||fetch(e.request,e.request.url.includes('/tex/')?{cache:'no-cache'}:{}).then(r=>{if(r.ok&&e.request.url.includes('/tex/'))c.put(e.request,r.clone());return r})))}