// Bolsillo Avispado: permite abrir la app sin internet.
// Siempre busca primero la versión publicada. La copia guardada se usa SOLO si no hay conexión,
// así una actualización de la página nunca queda tapada por una copia vieja.
// No toca nada de otros sitios (Kit, Umami, letras) ni guarda lo que la persona escribe.
const COPIA='ba-copia-1',PAGINAS=["/", "/app-idiomas.js", "/app.html", "/app.js", "/como-congelar-tu-credito.html", "/como-disputar-un-error.html", "/como-ganamos.html", "/como-mejorar-tu-credito.html", "/como-saber-si-es-estafa.html", "/comun.js", "/contacto.html", "/cursos.html", "/es-estafa.html", "/estafa-amazon.html", "/estafa-peaje-ezpass.html", "/estafas-bancarias.html", "/estafas-de-trabajo.html", "/estilos.css", "/fuentes.html", "/guias.html", "/guias-idiomas.js", "/hoja-para-la-familia.html", "/idiomas.js", "/logo.svg", "/mi-plan-de-credito.html", "/organizaciones.html", "/paginas-idiomas.js", "/patrocinios.html", "/plan-idiomas.js", "/plan-selector.js", "/plan-voz.js", "/plan.js", "/privacidad.html", "/recomendaciones-datos.js", "/recomendaciones.html", "/recomendaciones.js", "/proximamente.html", "/que-hacer-si-te-estafaron.html", "/sobre-nosotros.html", "/talleres.html", "/terminos.html", "/icono-180.png", "/icono-192.png", "/manifest.webmanifest"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(COPIA).then(c=>Promise.allSettled(PAGINAS.map(p=>c.add(new Request(p,{cache:'no-cache'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ba-copia-')&&k!==COPIA).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);
if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range'))return;
const clave=u.origin+(u.pathname==='/index.html'?'/':u.pathname); // sin lo que va después de "?"
e.respondWith((async()=>{
try{const r=await(q.mode==='navigate'?fetch(q,{cache:'no-cache'}):fetch(q));if(r.ok&&r.type==='basic'){const d=r.clone();e.waitUntil(caches.open(COPIA).then(c=>c.put(clave,d)).catch(()=>{}))}return r}
catch(x){const c=await caches.open(COPIA),g=await c.match(clave)||(q.mode==='navigate'?await c.match(location.origin+'/'):null);if(g)return g;throw x}})())});
