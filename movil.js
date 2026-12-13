/* =====================================================================
   movil.js · Versión para móvil y web (GitHub Pages)
   - Barra de navegación inferior en pantallas estrechas y panel «⚙ Más»
   - App instalable (icono en la pantalla de inicio) y funcionamiento sin internet
   - Descarga de audios por nivel para usarlos sin conexión
   - Bienvenida con nombre de perfil la primera vez
   ===================================================================== */
(function(){
const ALOJADA = location.protocol === 'https:';          // GitHub Pages (en el PC se abre por http://localhost)
const IOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const INSTALADA = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
const AUDIOS = 'audios-v1';
const PAQ_NOMBRE = {BAS:'Lo básico y prueba de nivel', A1:'Nivel A1', A2:'Nivel A2', B1:'Nivel B1', B2:'Nivel B2', C1:'Nivel C1', C2:'Nivel C2'};
const KB_MEDIO = 13.3;  // tamaño medio de un audio (365 MB / 27.439)
let avisoInstalar = null;  // evento de Android para instalar
let descarga = null;       // descarga en curso {paq, cancelar}

/* ---------- Service worker (solo en la versión alojada) ---------- */
if (ALOJADA && 'serviceWorker' in navigator){
  window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); avisoInstalar = e; pintarInstalar(); });
window.addEventListener('appinstalled', () => { avisoInstalar = null; pintarInstalar(); });

/* ---------- Utilidades ---------- */
const mb = n => (n * KB_MEDIO / 1024).toFixed(n * KB_MEDIO / 1024 < 10 ? 1 : 0).replace('.', ',') + ' MB';
const fmt = n => n.toLocaleString('es-ES');
let paquetes = null;
async function cargarPaquetes(){
  if (paquetes) return paquetes;
  const r = await fetch('audios/paquetes.json', {cache:'no-cache'});
  paquetes = await r.json(); return paquetes;
}
async function guardados(){
  const c = await caches.open(AUDIOS), ks = await c.keys(), s = new Set();
  ks.forEach(k => { const m = k.url.match(/\/audios\/([^/]+)\.mp3$/); if (m) s.add(decodeURIComponent(m[1])); });
  return s;
}

/* ---------- Pantalla «📥 Sin conexión» ---------- */
window.verDescargas = async function(){
  if (window.pararAudio) pararAudio(); try { run = null; } catch(e){}
  cerrarPanel();
  if (!ALOJADA || !('caches' in window)){
    vista().innerHTML = `<div class="card"><h2>📥 Audios sin conexión</h2>
      <p>Esta opción es para la versión del <b>móvil</b> (la que se abre desde internet).</p>
      <p>Aquí, en el ordenador, los audios ya están en tu disco y funcionan siempre, con o sin internet.</p>
      <div class="botones"><button id="dVolver">🏠 Volver al inicio</button></div></div>`;
    $('#dVolver').onclick = irInicio; return;
  }
  vista().innerHTML = `<div class="card"><h2>📥 Audios sin conexión ${ayudaI('Cómo funciona', 'Cada audio se guarda en el móvil la primera vez que lo escuchas, y a partir de ahí suena aunque no tengas internet. Si quieres tener un nivel ENTERO disponible sin conexión (para el autobús, el trabajo o un sitio sin cobertura), descárgalo aquí. Mejor con wifi.')}</h2>
    <p>Los audios se guardan solos al escucharlos. Para tener un nivel completo sin internet, descárgalo aquí (mejor con <b>wifi</b>).</p>
    <p id="dEspacio" class="leyenda">Calculando espacio…</p>
    <div id="dLista"><p>Cargando…</p></div>
    <div id="dMsg" class="leyenda" role="status"></div>
    <div class="botones"><button id="dVolver">🏠 Volver al inicio</button></div></div>`;
  $('#dVolver').onclick = irInicio;
  try { await pintarDescargas(); } catch(e){ $('#dLista').innerHTML = '<p>⚠ No se pudo leer la lista de audios. Comprueba la conexión e inténtalo de nuevo.</p>'; }
};
async function pintarEspacio(){
  const e = $('#dEspacio'); if (!e || !navigator.storage || !navigator.storage.estimate) { if (e) e.textContent = ''; return; }
  const est = await navigator.storage.estimate();
  e.textContent = `Espacio usado por la app en este móvil: ${(est.usage/1048576).toFixed(0)} MB.`;
}
async function pintarDescargas(){
  const p = await cargarPaquetes(), ya = await guardados();
  const filas = Object.keys(PAQ_NOMBRE).map(k => {
    const tot = p[k].length, hay = p[k].filter(i => ya.has(i)).length, pc = Math.round(100 * hay / tot);
    const enCurso = descarga && descarga.paq === k;
    const estado = hay === tot ? '✔ Descargado entero' : hay ? `${fmt(hay)} de ${fmt(tot)} audios (${pc} %)` : 'No descargado';
    return `<div class="paq" data-paq="${k}">
      <div class="paqCab"><b>${PAQ_NOMBRE[k]}</b> <span class="leyenda">· ${fmt(tot)} audios · unos ${mb(tot)}</span></div>
      <div class="barra" aria-hidden="true"><i style="width:${pc}%"></i></div>
      <div class="paqEst" id="est_${k}">${estado}</div>
      <div class="botones">
        ${enCurso ? `<button data-cancel="${k}">⏹ Detener</button>` :
          hay < tot ? `<button class="pri" data-bajar="${k}" ${descarga ? 'disabled' : ''}>⬇ ${hay ? 'Completar' : 'Descargar'}</button>` : ''}
        ${hay && !enCurso ? `<button data-borrar="${k}">🗑 Borrar</button>` : ''}
      </div></div>`;
  }).join('');
  $('#dLista').innerHTML = filas;
  document.querySelectorAll('[data-bajar]').forEach(b => b.onclick = () => bajar(b.dataset.bajar));
  document.querySelectorAll('[data-cancel]').forEach(b => b.onclick = () => { if (descarga) descarga.cancelar = true; });
  document.querySelectorAll('[data-borrar]').forEach(b => b.onclick = () => {
    if (!b.dataset.c){ b.dataset.c = 1; b.textContent = '⚠ ¿Seguro? Pulsa otra vez'; return; }
    borrar(b.dataset.borrar);
  });
  pintarEspacio();
}
async function bajar(k){
  if (descarga) return;
  try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch(e){}
  const p = await cargarPaquetes(), ya = await guardados(), c = await caches.open(AUDIOS);
  const falta = p[k].filter(i => !ya.has(i)); let hechos = p[k].length - falta.length, errores = 0, idx = 0;
  descarga = {paq:k, cancelar:false};
  await pintarDescargas();
  const msg = t => { const m = $('#dMsg'); if (m) m.textContent = t; };
  const pintar = () => {
    const e = document.getElementById('est_' + k); if (!e) return;
    const pc = Math.round(100 * hechos / p[k].length);
    e.textContent = `Descargando… ${fmt(hechos)} de ${fmt(p[k].length)} (${pc} %)`;
    const bar = e.parentNode.querySelector('.barra i'); if (bar) bar.style.width = pc + '%';
  };
  async function trabajador(){
    while (idx < falta.length && !descarga.cancelar){
      const id = falta[idx++], url = new URL('audios/' + encodeURIComponent(id) + '.mp3', location.href).href;
      let ok = false;
      for (let intento = 0; intento < 3 && !ok; intento++){
        try { const r = await fetch(url); if (r.ok){ await c.put(url, r); ok = true; } } catch(e){}
      }
      if (ok) hechos++; else errores++;
      if (hechos % 10 === 0) pintar();
    }
  }
  await Promise.all(Array.from({length:6}, trabajador));
  const cancelado = descarga.cancelar; descarga = null;
  if ($('#dLista')) await pintarDescargas();
  msg(cancelado ? 'Descarga detenida. Puedes completarla cuando quieras.' :
      errores ? `Terminado, pero ${errores} audios no se pudieron bajar. Pulsa «Completar» para reintentarlos.` :
      `✅ ${PAQ_NOMBRE[k]} descargado entero: ya funciona sin internet.`);
}
async function borrar(k){
  const p = await cargarPaquetes(), c = await caches.open(AUDIOS);
  await Promise.all(p[k].map(id => c.delete(new URL('audios/' + encodeURIComponent(id) + '.mp3', location.href).href)));
  await pintarDescargas(); $('#dMsg').textContent = `Se han borrado los audios de ${PAQ_NOMBRE[k]}. Si los vuelves a escuchar, se guardarán otra vez.`;
}

/* ---------- Panel «⚙ Más» (móvil) ---------- */
function cerrarPanel(){ const h = document.querySelector('header'); if (h) h.classList.remove('abierto'); }
function pintarInstalar(){
  const b = $('#bInstalar'); if (!b) return;
  b.style.display = (avisoInstalar && !INSTALADA) ? '' : 'none';
}

/* ---------- Bienvenida (primera vez en un aparato nuevo) ---------- */
function esPrimeraVez(){
  const ks = Object.keys(DB.perfiles);
  return ALOJADA && !DB.bienvenida && ks.length === 1 && ks[0] === 'Antonio' && !((P().stats.tot || {}).n);
}
function verBienvenida(){
  const sp = $('#selPerfil'); if (sp) sp.style.visibility = 'hidden';
  vista().innerHTML = `<div class="card"><h2>👋 ¡Bienvenido/a!</h2>
    <p>Este es tu curso de inglés de la EOI, de A1 a C2, con audios, vocabulario y simulacros de examen.</p>
    <label for="bNom"><b>¿Cómo te llamas?</b> ${ayudaI('Tu perfil', 'Tu nombre identifica tu progreso. Si en este aparato estudia más de una persona, cada una puede tener su perfil (se cambia arriba, en el desplegable).')}</label>
    <input type="text" id="bNom" placeholder="Tu nombre" autocomplete="given-name">
    <div class="botones"><button class="pri" id="bEmp">Empezar ▶</button></div>
    <p class="leyenda">Si ya estudiabas en otro aparato, después podrás traer tu progreso desde <b>💾 Copia → Importar</b>.</p></div>`;
  const ir = () => {
    const n = $('#bNom').value.trim() || 'Yo';
    if (n !== 'Antonio'){ DB.perfiles[n] = DB.perfiles['Antonio']; delete DB.perfiles['Antonio']; DB.actual = n; }
    DB.bienvenida = 1; guardar(); if (sp) sp.style.visibility = ''; llenarPerfiles(); cabecera(); irInicio();
  };
  $('#bEmp').onclick = ir; $('#bNom').onkeydown = e => { if (e.key === 'Enter') ir(); };
}

/* ---------- Instalación en la interfaz ---------- */
window.instalarMovil = function(){
  const h = document.querySelector('header'); if (!h) return;
  const grps = h.querySelectorAll('.grp');
  const nav = grps[0], ajustes = grps[1];
  if (nav) nav.classList.add('nav');
  if (ajustes) ajustes.classList.add('ajustes');
  // iconos y textos separados en la barra inferior
  if (nav) nav.querySelectorAll('button').forEach(b => {
    const t = b.textContent.trim(), m = t.match(/^(\S+)\s+(.+)$/);
    if (m) b.innerHTML = `<span class="ic" aria-hidden="true">${m[1]}</span><span class="tx">${m[2]}</span>`;
  });
  // botón de descargas sin conexión (solo en la versión alojada)
  if (ALOJADA && nav && !$('#bDesc')){
    const b = document.createElement('button'); b.id = 'bDesc'; b.title = 'Audios para usar sin internet';
    b.innerHTML = '<span class="ic" aria-hidden="true">📥</span><span class="tx">Sin conexión</span>'; b.onclick = verDescargas;
    nav.appendChild(b);
  }
  // botón «⚙ Más» (solo se ve en móvil)
  if (!$('#bMas')){
    const b = document.createElement('button'); b.id = 'bMas'; b.className = 'solo-movil';
    b.innerHTML = '<span class="ic" aria-hidden="true">⚙</span><span class="tx">Más</span>';
    b.title = 'Más opciones: copia, descargas, tema, tamaño de letra';
    b.onclick = () => h.classList.toggle('abierto');
    if (nav) nav.appendChild(b);
  }
  // dentro del panel: accesos a Copia y Descargas e instalación
  if (ajustes && !$('#bInstalar')){
    const extra = document.createElement('div'); extra.className = 'grp extra solo-movil';
    extra.innerHTML = `<button id="pCopia">💾 Copia de seguridad</button>${ALOJADA ? '<button id="pDesc">📥 Audios sin conexión</button>' : ''}<button id="bInstalar" style="display:none">📲 Instalar la app</button>`;
    ajustes.after(extra);
    $('#pCopia').onclick = () => { cerrarPanel(); verSincro(); };
    const pd = $('#pDesc'); if (pd) pd.onclick = verDescargas;
    $('#bInstalar').onclick = async () => { if (!avisoInstalar) return; avisoInstalar.prompt(); try { await avisoInstalar.userChoice; } catch(e){} avisoInstalar = null; pintarInstalar(); };
    pintarInstalar();
  }
  // al navegar, el panel se cierra
  if (nav) nav.addEventListener('click', e => { if (!e.target.closest('#bMas')) cerrarPanel(); });
  // inicio: bienvenida la primera vez y consejo para instalar en iPhone
  const irPrev = irInicio;
  irInicio = function(){
    if (esPrimeraVez()) { verBienvenida(); return; }
    irPrev();
    if (ALOJADA && IOS && !INSTALADA && !DB.ocultarAvisoIOS){
      const av = document.createElement('div'); av.className = 'card aviso-copia';
      av.innerHTML = `<p>📲 <b>Instálala como app en tu iPhone:</b> pulsa el botón <b>Compartir</b> (el cuadrado con la flecha hacia arriba ⬆) y luego <b>«Añadir a pantalla de inicio»</b>. Tendrás su icono y funcionará sin internet.</p><div class="botones"><button id="avIosOk">Entendido</button></div>`;
      vista().prepend(av); $('#avIosOk').onclick = () => { DB.ocultarAvisoIOS = 1; guardar(); av.remove(); };
    }
  };
};
})();
