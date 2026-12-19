/* Service worker de Inglés EOI (generado automáticamente: no editar a mano, se crea desde sw_plantilla.js)
   - La app (HTML, JS, datos) se guarda en el móvil para funcionar sin internet; si hay internet, siempre se usa la versión más nueva.
   - Los audios se guardan la primera vez que se escuchan (o al descargar un nivel) y luego suenan sin internet. */
const VERSION = '158e70bdcd26';
const APP = 'app-' + VERSION;
const AUDIOS = 'audios-v2'; // súbela (v3, v4…) cuando se regeneren los audios
const ARCHIVOS = ["./", "./index.html", "./app.html", "./estilo_pro.css", "./manifest.webmanifest", "./movil.js", "./sincro.js", "./vocab_core.js", "./vocab_ui.js", "./iconos/icono-180.png", "./iconos/icono-192.png", "./iconos/icono-512-maskable.png", "./iconos/icono-512.png", "./datos/00_prueba_nivel.js", "./datos/01_muestra_b1.js", "./datos/10_b1_gramatica.js", "./datos/11_b1_vocabulario.js", "./datos/12_b1_escucha.js", "./datos/13_b1_lectura.js", "./datos/14_b1_produccion.js", "./datos/20_c1_gramatica.js", "./datos/21_c1_vocabulario.js", "./datos/22_c1_escucha.js", "./datos/23_c1_lectura.js", "./datos/24_c1_produccion.js", "./datos/30_b2_gramatica.js", "./datos/31_b2_vocabulario.js", "./datos/32_b2_escucha.js", "./datos/33_b2_lectura.js", "./datos/34_b2_produccion.js", "./datos/40_simulacros.js", "./datos/41_simulacros_a2_c2.js", "./datos/50_a1_gramatica.js", "./datos/51_a1_vocabulario.js", "./datos/52_a1_escucha.js", "./datos/53_a1_lectura.js", "./datos/54_a1_produccion.js", "./datos/60_a2_gramatica.js", "./datos/61_a2_vocabulario.js", "./datos/62_a2_escucha.js", "./datos/63_a2_lectura.js", "./datos/64_a2_produccion.js", "./datos/70_c2_gramatica.js", "./datos/71_c2_vocabulario.js", "./datos/72_c2_escucha.js", "./datos/73_c2_lectura.js", "./datos/74_c2_produccion.js", "./datos/_lista.js", "./datos/es_genero.js", "./datos/es_notas.js", "./datos/basico_es.js", "./datos/es_a1_gramatica.js", "./datos/es_a2_gramatica.js", "./datos/es_b1_gramatica.js", "./datos/es_b2_gramatica.js", "./datos/es_c1_gramatica.js", "./datos/es_c2_gramatica.js", "./datos/es_prueba.js", "./datos/es_simulacros.js", "./datos/es_destrezas.js", "./datos/fr_a1_gramatica.js", "./datos/fr_a2_gramatica.js", "./datos/fr_b1_gramatica.js", "./datos/fr_b2_gramatica.js", "./datos/fr_c1_gramatica.js", "./datos/fr_c2_gramatica.js", "./datos/fr_destrezas_a.js", "./datos/tabla_vocab.js", "./datos/fr_destrezas_b.js", "./datos/fr_prueba.js", "./datos/fr_simulacros.js", "./datos/fr_noticias.js", "./datos/basico_fr.js", "./datos/es_noticias.js", "./datos/basico.js", "./datos/vx_a1_1.js", "./datos/vx_a1_2.js", "./datos/vx_a1_3.js", "./datos/vx_a1_4.js", "./datos/vx_a1_5.js", "./datos/vx_a2_1.js", "./datos/vx_a2_2.js", "./datos/vx_a2_3.js", "./datos/vx_a2_4.js", "./datos/vx_a2_5.js", "./datos/vx_a2_6.js", "./datos/vx_a2_7.js", "./datos/vx_a2_8.js", "./datos/vx_a2_9.js", "./datos/vx_b1_1.js", "./datos/vx_b1_10.js", "./datos/vx_b1_11.js", "./datos/vx_b1_12.js", "./datos/vx_b1_13.js", "./datos/vx_b1_14.js", "./datos/vx_b1_15.js", "./datos/vx_b1_16.js", "./datos/vx_b1_17.js", "./datos/vx_b1_18.js", "./datos/vx_b1_2.js", "./datos/vx_b1_3.js", "./datos/vx_b1_4.js", "./datos/vx_b1_5.js", "./datos/vx_b1_6.js", "./datos/vx_b1_7.js", "./datos/vx_b1_8.js", "./datos/vx_b1_9.js", "./datos/vx_b2_1.js", "./datos/vx_b2_10.js", "./datos/vx_b2_11.js", "./datos/vx_b2_12.js", "./datos/vx_b2_13.js", "./datos/vx_b2_14.js", "./datos/vx_b2_15.js", "./datos/vx_b2_16.js", "./datos/vx_b2_17.js", "./datos/vx_b2_2.js", "./datos/vx_b2_3.js", "./datos/vx_b2_4.js", "./datos/vx_b2_5.js", "./datos/vx_b2_6.js", "./datos/vx_b2_7.js", "./datos/vx_b2_8.js", "./datos/vx_b2_9.js", "./datos/vx_c1_1.js", "./datos/vx_c1_10.js", "./datos/vx_c1_11.js", "./datos/vx_c1_12.js", "./datos/vx_c1_13.js", "./datos/vx_c1_14.js", "./datos/vx_c1_15.js", "./datos/vx_c1_16.js", "./datos/vx_c1_2.js", "./datos/vx_c1_3.js", "./datos/vx_c1_4.js", "./datos/vx_c1_5.js", "./datos/vx_c1_6.js", "./datos/vx_c1_7.js", "./datos/vx_c1_8.js", "./datos/vx_c1_9.js", "./datos/vx_c2_1.js", "./datos/vx_c2_10.js", "./datos/vx_c2_11.js", "./datos/vx_c2_12.js", "./datos/vx_c2_13.js", "./datos/vx_c2_14.js", "./datos/vx_c2_15.js", "./datos/vx_c2_16.js", "./datos/vx_c2_17.js", "./datos/vx_c2_18.js", "./datos/vx_c2_19.js", "./datos/vx_c2_2.js", "./datos/vx_c2_20.js", "./datos/vx_c2_21.js", "./datos/vx_c2_3.js", "./datos/vx_c2_4.js", "./datos/vx_c2_5.js", "./datos/vx_c2_6.js", "./datos/vx_c2_7.js", "./datos/vx_c2_8.js", "./datos/vx_c2_9.js", "./datos/vx_cats.js", "./audios/paquetes.json", "./inicio.html", "./estilo_fonora.css", "./estilo_hiper.css", "./cursos.js", "./i18n.js", "./i18n/en.js", "./i18n/fr.js", "./contenido/fr.js", "./contenido/fren.js", "./contenido/frx.js", "./contenido/x_de.js", "./contenido/x_it.js", "./contenido/g_de.js", "./contenido/g_it.js", "./contenido/e_de.js", "./contenido/e_it.js", "./contenido/ex_de.js", "./contenido/ex_it.js", "./contenido/fx_de.js", "./contenido/fx_it.js", "./contenido/de_vocab.js", "./contenido/basico_de.js", "./contenido/gr_de_a1.js", "./contenido/gr_de_a2.js", "./contenido/gr_de_b1.js", "./contenido/gr_de_b2.js", "./contenido/gr_de_c1.js", "./contenido/gr_de_c2.js", "./contenido/ds_de_a1.js", "./contenido/ds_de_a2.js", "./contenido/ds_de_b1.js", "./contenido/ds_de_b2.js", "./contenido/ds_de_c1.js", "./contenido/ds_de_c2.js", "./contenido/sim_de.js", "./contenido/prueba_de.js", "./contenido/de_ej_es.js", "./contenido/de_ej_en.js", "./contenido/de_ej_fr.js", "./contenido/de_ej_it.js", "./contenido/de_propio.js", "./i18n/ar.js", "./i18n/ko.js", "./i18n/hi.js", "./i18n/nl.js", "./i18n/pl.js", "./i18n/tr.js", "./i18n/ja.js", "./i18n/zh.js", "./i18n/ru.js", "./i18n/pt.js", "./i18n/it.js", "./i18n/de.js", "./efectos.js", "./fondo.js", "./planetas.js", "./cielo.jpg", "./logo_fonora.svg", "./logo_sol.svg", "./fuentes/TwemojiCountryFlags.woff2", "./voz.js", "./escalera.js", "./reconstruir.js", "./sonidos.js", "./lecciones.js", "./gramatica_extra.js", "./juegos.js", "./aviso-legal.html", "./privacidad.html", "./cookies.html", "./condiciones.html"];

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
    if (req.mode === 'navigate'){ const i = await c.match('./app.html'); if (i) return i; }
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
