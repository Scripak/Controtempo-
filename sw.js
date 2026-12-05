const V="controtempo-1";
const FILES=["./","index.html","manifest.json","icona-192.png","icona-512.png","https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js","https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(u=>fetch(u,u.startsWith("http")?{mode:"no-cors"}:{cache:"reload"}).then(r=>c.put(u,r))))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("controtempo-")&&n!=V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// prima la rete (per ricevere gli aggiornamenti), poi la copia salvata
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=="opaque"){const x=r.clone();caches.open(V).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
