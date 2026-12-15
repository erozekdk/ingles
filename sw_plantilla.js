/* Service worker de Inglés EOI (generado automáticamente: no editar a mano, se crea desde sw_plantilla.js)
   - La app (HTML, JS, datos) se guarda en el móvil para funcionar sin internet; si hay internet, siempre se usa la versión más nueva.
   - Los audios se guardan la primera vez que se escuchan (o al descargar un nivel) y luego suenan sin internet. */
const VERSION = '__VERSION__';
const APP = 'app-' + VERSION;
const AUDIOS = 'audios-v2'; // súbela (v3, v4…) cuando se regeneren los audios
const ARCHIVOS = __ARCHIVOS__;

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(APP).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => (k.startsWith('app-') && k !== APP) || (k.startsWith('audios-') && k !== AUDIOS)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function conTiempo(p, ms){ return Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('tiempo')), ms))]); }

// Respuesta parcial (Safari pide los audios por trozos: «Range»)
async function trozo(resp, rango){
  const buf = await resp.arrayBuffer(), tam = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(rango || '');
  if (!m) return new Response(buf, {status:200, headers:{'Content-Type':'audio/mpeg','Content-Length':String(tam),'Accept-Ranges':'bytes'}});
  let ini = m[1] === '' ? 0 : parseInt(m[1], 10);
  let fin = m[2] === '' ? tam - 1 : Math.min(parseInt(m[2], 10), tam - 1);
  if (m[1] === '' && m[2] !== ''){ ini = Math.max(0, tam - parseInt(m[2], 10)); fin = tam - 1; }
  return new Response(buf.slice(ini, fin + 1), {status:206, headers:{
    'Content-Type':'audio/mpeg', 'Content-Length':String(fin - ini + 1),
    'Content-Range':`bytes ${ini}-${fin}/${tam}`, 'Accept-Ranges':'bytes'}});
}
async function audio(req){
  const url = req.url.split('#')[0].split('?')[0];
  const c = await caches.open(AUDIOS);
  let r = await c.match(url);
  if (!r){
    r = await fetch(url);
    if (!r.ok) return r;
    await c.put(url, r.clone());
  }
  return trozo(r, req.headers.get('range'));
}
async function app(req){
  const c = await caches.open(APP);
  try {
    const r = await conTiempo(fetch(req), 5000);
    if (r && r.ok && new URL(req.url).origin === location.origin) c.put(req, r.clone());
    return r;
  } catch(e){
    const g = await c.match(req, {ignoreSearch:true});
    if (g) return g;
    if (req.mode === 'navigate'){ const i = await c.match('./index.html'); if (i) return i; }
    throw e;
  }
}
self.addEventListener('fetch', ev => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;
  if (/\/audios\/[^/]+\.mp3$/.test(u.pathname)) { ev.respondWith(audio(req)); return; }
  if (u.pathname.endsWith('/audios/manifest.json')) return;
  ev.respondWith(app(req));
});
