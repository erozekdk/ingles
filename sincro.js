/* =====================================================================
   sincro.js · Copia de seguridad y sincronización del progreso
   - Exportar: guarda TODO el progreso (todos los perfiles) en un archivo .json
   - Importar: COMBINA el archivo con lo que hay en este aparato (sin perder
     lo estudiado en ninguno de los dos) o, si se elige, lo SUSTITUYE.
   - Antes de importar se guarda una copia automática para poder deshacer.
   ===================================================================== */
(function(){
const LS_DEV = 'inglesEOI_dispositivo';      // identificador de ESTE aparato (no viaja en el archivo)
const LS_DESHACER = 'inglesEOI_antes_importar';
const FORMATO = 'inglesEOI-progreso';

function idAparato(){
  let id = null;
  try { id = localStorage.getItem(LS_DEV); } catch(e){}
  if (!id){
    id = 'ap-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,8);
    try { localStorage.setItem(LS_DEV, id); } catch(e){}
  }
  return id;
}
const DEV = idAparato();
function nombreAparato(){
  const ua = navigator.userAgent;
  if (/iPhone|iPad/i.test(ua)) return 'iPhone/iPad';
  if (/Android/i.test(ua)) return /Mobile/i.test(ua) ? 'móvil Android' : 'tablet Android';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Mac/i.test(ua)) return 'Mac';
  return 'otro aparato';
}
const clon = o => JSON.parse(JSON.stringify(o));
const vacio = () => ({tot:{ok:0,n:0}, des:{}, dias:{}});

/* ---------- Estadísticas por aparato ----------
   Las estadísticas (respuestas, eficacia, días) son contadores. Para poder
   juntar dos aparatos sin contar dos veces lo mismo, cada aparato guarda
   también "su parte" (sdev). Al combinar, de cada aparato se queda la versión
   más avanzada, y el total se recalcula sumando las partes. */
function prepararPerfil(p, idPart){
  p.stats = p.stats || {tot:{ok:0,n:0}, des:{}, dias:{}, rec:[]};
  p.srs = p.srs || {}; p.hechos = p.hechos || {};
  if (!p.sdev){
    const s = p.stats;
    p.sdev = {}; p.sdev[idPart || DEV] = {tot:clon(s.tot), des:clon(s.des), dias:clon(s.dias)};
  }
  return p;
}
function sumarPartes(p){
  const t = vacio();
  const add = (a, b) => { a.ok += b.ok||0; a.n += b.n||0; };
  Object.values(p.sdev).forEach(b => {
    add(t.tot, b.tot||{});
    Object.entries(b.des||{}).forEach(([k,v]) => add(t.des[k] = t.des[k]||{ok:0,n:0}, v));
    Object.entries(b.dias||{}).forEach(([k,v]) => add(t.dias[k] = t.dias[k]||{ok:0,n:0}, v));
  });
  p.stats.tot = t.tot; p.stats.des = t.des; p.stats.dias = t.dias;
}
function prepararTodo(){ Object.values(DB.perfiles).forEach(prepararPerfil); }

/* ---------- Combinar dos progresos ---------- */
function fechaES(f){ // "13/12/2026" -> número comparable
  if (!f) return 0; const m = String(f).match(/(\d+)\/(\d+)\/(\d+)/);
  return m ? (+m[3])*10000 + (+m[2])*100 + (+m[1]) : 0;
}
function combinarPerfil(loc, ext, idExt){
  prepararPerfil(loc); prepararPerfil(ext, idExt);
  // estadísticas: por aparato, la versión con más respuestas
  Object.entries(ext.sdev).forEach(([id, b]) => {
    const a = loc.sdev[id];
    if (!a || (b.tot.n||0) > (a.tot.n||0)) loc.sdev[id] = clon(b);
  });
  sumarPartes(loc);
  // vocabulario (entrenador): por palabra, la más reciente; si empatan, la más practicada
  loc.vx = loc.vx || {};
  Object.entries(ext.vx || {}).forEach(([id, e]) => {
    const l = loc.vx[id];
    if (!l) { loc.vx[id] = clon(e); return; }
    const ue = e.u||'', ul = l.u||'';
    if (ue > ul || (ue === ul && (e.a+e.f) > (l.a+l.f))) loc.vx[id] = clon(e);
  });
  // tarjetas de repaso de los módulos: la de próxima fecha más tardía (la más trabajada)
  Object.entries(ext.srs || {}).forEach(([id, e]) => {
    const l = loc.srs[id];
    if (!l || e.prox > l.prox || (e.prox === l.prox && e.caja > l.caja)) loc.srs[id] = clon(e);
  });
  // módulos hechos: el que más veces se ha hecho
  Object.entries(ext.hechos || {}).forEach(([id, e]) => {
    const l = loc.hechos[id];
    if (!l || (e.veces||0) > (l.veces||0)) loc.hechos[id] = clon(e);
  });
  // simulacros: se juntan todos, sin repetir
  const vistos = new Set((loc.examenes||[]).map(x => JSON.stringify(x)));
  loc.examenes = (loc.examenes||[]).concat((ext.examenes||[]).filter(x => !vistos.has(JSON.stringify(x))));
  loc.examenes.sort((a,b) => fechaES(a.fecha) - fechaES(b.fecha));
  // prueba de nivel: la más reciente
  if (ext.prueba && (!loc.prueba || fechaES(ext.prueba.fecha) > fechaES(loc.prueba.fecha))) loc.prueba = clon(ext.prueba);
  loc.creado = Math.min(loc.creado || Date.now(), ext.creado || Date.now());
  return loc;
}
function resumen(p){
  const s = p.stats || {tot:{n:0}}, dias = Object.keys(s.dias||{}).sort();
  return { resp: (s.tot||{}).n||0, pal: Object.keys(p.vx||{}).length + Object.keys(p.srs||{}).length,
           ex: (p.examenes||[]).length, ult: dias.length ? dias[dias.length-1].split('-').reverse().join('/') : '—' };
}

/* ---------- Exportar ---------- */
function marcaFecha(){ const d = new Date(), z = n => String(n).padStart(2,'0');
  return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}_${z(d.getHours())}${z(d.getMinutes())}`; }
async function exportar(msg){
  prepararTodo();
  const datos = { formato: FORMATO, version: 2, fecha: new Date().toISOString(),
                  aparato: nombreAparato(), idAparato: DEV,
                  perfiles: DB.perfiles, actual: DB.actual };
  const texto = JSON.stringify(datos);
  const nombre = `ingles-progreso_${marcaFecha()}.json`;
  const ok = () => { DB.ultimaExport = Date.now(); guardar(); msg('✅ Copia guardada: «' + nombre + '». Guárdala en un sitio seguro o pásala al otro aparato.'); pintarEstado(); };
  try {
    // Móvil: menú «Compartir» (WhatsApp, correo, Drive, Archivos…)
    const f = new File([texto], nombre, {type:'application/json'});
    if (navigator.canShare && navigator.canShare({files:[f]}) && /Android|iPhone|iPad/i.test(navigator.userAgent)){
      await navigator.share({files:[f], title:'Progreso Inglés EOI'}); ok(); return;
    }
    // Chrome/Edge de escritorio: te deja elegir la carpeta (por ejemplo en G:)
    if (window.showSaveFilePicker){
      const h = await showSaveFilePicker({suggestedName:nombre, types:[{description:'Progreso Inglés EOI', accept:{'application/json':['.json']}}]});
      const w = await h.createWritable(); await w.write(texto); await w.close(); ok(); return;
    }
  } catch(e){ if (e && e.name === 'AbortError') { msg('Exportación cancelada.'); return; } }
  // Resto: descarga normal
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([texto],{type:'application/json'}));
  a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); ok();
}

/* ---------- Importar ---------- */
function leerArchivo(texto){
  const d = JSON.parse(texto);
  if (d && d.formato === FORMATO && d.perfiles) return d;          // formato nuevo
  if (d && d.perfiles) return {formato:FORMATO, version:1, fecha:null, aparato:'versión anterior', perfiles:d.perfiles, actual:d.actual}; // formato antiguo
  throw new Error('no válido');
}
function previsualizar(d, msg){
  const fila = (n, p) => { const r = resumen(p); return `<tr><td><b>${esc(n)}</b></td><td>${r.resp}</td><td>${r.pal}</td><td>${r.ex}</td><td>${r.ult}</td></tr>`; };
  const cab = '<tr><th>Perfil</th><th>Respuestas</th><th>Palabras en estudio</th><th>Simulacros</th><th>Último día</th></tr>';
  const cuando = d.fecha ? new Date(d.fecha).toLocaleString('es-ES') : 'fecha desconocida';
  const z = $('#sinPrev');
  z.innerHTML = `<div class="card">
    <h3>📄 Archivo recibido ${ayudaI('Qué estoy viendo', 'Arriba ves lo que trae el archivo y abajo lo que tienes ahora en este aparato. Compáralos antes de decidir. Nada se cambia hasta que pulses uno de los dos botones.')}</h3>
    <p>Creado en <b>${esc(d.aparato||'?')}</b> el <b>${esc(cuando)}</b>.</p>
    <table>${cab}${Object.entries(d.perfiles).map(([n,p]) => fila(n, prepararPerfil(clon(p)))).join('')}</table>
    <h3>💻 Lo que hay ahora en este aparato</h3>
    <table>${cab}${Object.entries(DB.perfiles).map(([n,p]) => fila(n,p)).join('')}</table>
    <div class="botones">
      <button class="pri" id="sinComb">🔀 Combinar (recomendado)</button>
      <button id="sinSust">♻ Sustituir todo</button>
      <button id="sinCanc">✖ Cancelar</button>
    </div>
    <p class="leyenda">🔀 <b>Combinar</b> junta lo estudiado en los dos aparatos: no se pierde nada de ninguno. De cada palabra se queda su estado más reciente.<br>
    ♻ <b>Sustituir</b> borra lo de este aparato y deja exactamente lo del archivo. Úsalo solo si sabes que el archivo es más completo.<br>
    En los dos casos se guarda antes una copia para poder <b>deshacer</b>.</p></div>`;
  const aplicar = modo => {
    try { localStorage.setItem(LS_DESHACER, JSON.stringify({fecha:Date.now(), db:DB})); } catch(e){}
    if (modo === 'sust'){
      DB.perfiles = clon(d.perfiles);
      Object.values(DB.perfiles).forEach(q => prepararPerfil(q, 'ext-' + (d.idAparato || 'antiguo')));
      if (!DB.perfiles[DB.actual]) DB.actual = d.actual && DB.perfiles[d.actual] ? d.actual : Object.keys(DB.perfiles)[0];
      prepararTodo();
    } else {
      Object.entries(d.perfiles).forEach(([n, p]) => {
        const idExt = 'ext-' + (d.idAparato || ('antiguo-' + (d.fecha || 'sinfecha')));
        if (!DB.perfiles[n]) DB.perfiles[n] = prepararPerfil(clon(p), idExt);
        else combinarPerfil(DB.perfiles[n], clon(p), idExt);
      });
    }
    guardar(); llenarPerfiles(); cabecera();
    z.innerHTML = '';
    msg(modo === 'sust' ? '✅ Progreso sustituido por el del archivo.' : '✅ Progreso combinado: ya tienes en este aparato lo estudiado en los dos.');
    pintarEstado();
  };
  $('#sinComb').onclick = () => aplicar('comb');
  $('#sinSust').onclick = () => { const b = $('#sinSust'); if (b.dataset.c) aplicar('sust'); else { b.dataset.c = 1; b.textContent = '⚠ ¿Seguro? Pulsa otra vez'; } };
  $('#sinCanc').onclick = () => { z.innerHTML = ''; msg('Importación cancelada. No se ha cambiado nada.'); };
}

/* ---------- Pantalla ---------- */
function haceDias(ts){ if (!ts) return null; return Math.floor((Date.now() - ts) / 86400000); }
function textoUltima(){
  const d = haceDias(DB.ultimaExport);
  if (d === null) return '⚠ Todavía no has hecho ninguna copia de tu progreso.';
  if (d === 0) return '✔ Última copia: hoy.';
  if (d === 1) return '✔ Última copia: ayer.';
  return (d > 7 ? '⚠ ' : '✔ ') + `Última copia: hace ${d} días.`;
}
function pintarEstado(){ const e = $('#sinEstado'); if (e) e.textContent = textoUltima(); }

window.verSincro = function(){
  if (window.pararAudio) pararAudio(); try { run = null; } catch(e){}
  prepararTodo();
  const hayDeshacer = (() => { try { return !!localStorage.getItem(LS_DESHACER); } catch(e){ return false; } })();
  vista().innerHTML = `<div class="card">
    <h2>💾 Copia de seguridad y sincronización ${ayudaI('Para qué sirve', 'Tu progreso (respuestas, palabras aprendidas, repasos, simulacros) se guarda solo en el navegador de este aparato. Si se borran los datos del navegador, se pierde. Con estos botones lo guardas en un archivo y lo puedes recuperar aquí o pasarlo a otro aparato (del PC al móvil y al revés).')}</h2>
    <p id="sinEstado" class="big"></p>
    <h3>1 · Exportar ${ayudaI('Exportar', 'Crea un archivo pequeño (unos pocos KB) con el progreso de TODOS los perfiles. En el PC te deja elegir dónde guardarlo (por ejemplo en G:). En el móvil se abre el menú de compartir para mandarlo por WhatsApp, correo o guardarlo en Archivos.')}</h3>
    <p>Guarda todo tu progreso en un archivo. Hazlo de vez en cuando como copia de seguridad, y siempre antes de cambiar de aparato.</p>
    <div class="botones"><button class="pri" id="sinExp">⬇ Exportar mi progreso</button></div>
    <h3>2 · Importar ${ayudaI('Importar', 'Abre un archivo exportado antes (desde este u otro aparato). Antes de cambiar nada te enseña lo que trae y te deja elegir entre COMBINAR (junta lo de los dos aparatos, recomendado) o SUSTITUIR (deja solo lo del archivo).')}</h3>
    <p>Abre un archivo de progreso exportado aquí o en otro aparato. Antes de cambiar nada verás qué trae.</p>
    <div class="botones"><button id="sinImp">⬆ Importar un archivo</button><input type="file" id="sinFile" accept=".json,application/json" class="oculto">
    ${hayDeshacer ? `<button id="sinDes">↩ Deshacer la última importación</button>` : ''}</div>
    <div id="sinMsg" class="leyenda" role="status"></div>
    <div id="sinPrev"></div>
    <h3>¿Cómo paso mi progreso del PC al móvil? ${ayudaI('Paso a paso', '1) En el PC: Exportar. 2) Pasa el archivo al móvil (WhatsApp, correo, cable o la nube). 3) En el móvil: Importar → Combinar. Para volver del móvil al PC, lo mismo al revés. Si estudias en los dos, combina siempre: así no se pierde nada de ninguno.')}</h3>
    <ol><li>En este aparato pulsa <b>Exportar</b>.</li><li>Pasa el archivo al otro aparato (WhatsApp, correo, cable…).</li><li>En el otro aparato pulsa <b>Importar</b> y elige <b>Combinar</b>.</li></ol>
    <p class="leyenda">Los ajustes de pantalla (tema, tamaño de letra, velocidad) no viajan en el archivo: cada aparato conserva los suyos.</p>
    <div class="botones"><button id="sinVolver">🏠 Volver al inicio</button></div></div>`;
  const msg = t => { $('#sinMsg').textContent = t; };
  pintarEstado();
  $('#sinExp').onclick = () => exportar(msg);
  $('#sinImp').onclick = () => $('#sinFile').click();
  $('#sinFile').onchange = e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    f.text().then(t => { try { previsualizar(leerArchivo(t), msg); msg(''); } catch(err){ msg('⚠ Ese archivo no es un archivo de progreso de esta app.'); } });
  };
  const bd = $('#sinDes'); if (bd) bd.onclick = () => {
    if (!bd.dataset.c){ bd.dataset.c = 1; bd.textContent = '⚠ ¿Seguro? Pulsa otra vez'; return; }
    try { const c = JSON.parse(localStorage.getItem(LS_DESHACER)); DB.perfiles = c.db.perfiles; DB.actual = c.db.actual; localStorage.removeItem(LS_DESHACER);
      guardar(); llenarPerfiles(); cabecera(); verSincro(); $('#sinMsg').textContent = '↩ Se ha vuelto al progreso que había antes de la última importación.'; }
    catch(e){ msg('⚠ No se pudo deshacer.'); }
  };
  $('#sinVolver').onclick = irInicio;
};

/* registrar(): además de lo de siempre, apunta la respuesta en la parte de ESTE aparato */
function envolverRegistrar(){
const registrarOriginal = registrar;
registrar = function(ok, des){
  registrarOriginal(ok, des);
  const p = prepararPerfil(P());
  const b = p.sdev[DEV] = p.sdev[DEV] || vacio();
  const inc = o => { o.n++; if (ok) o.ok++; };
  inc(b.tot); inc(b.des[des] = b.des[des]||{ok:0,n:0}); inc(b.dias[hoy()] = b.dias[hoy()]||{ok:0,n:0});
  guardar();
};
}

/* ---------- Instalación en la interfaz ---------- */
window.instalarSincro = function(){
  prepararTodo(); guardar(); envolverRegistrar();
  // botón en la cabecera
  const bp = $('#bProg');
  if (bp && !$('#bSincro')){ const b = document.createElement('button'); b.id = 'bSincro'; b.textContent = '💾 Copia'; b.title = 'Copia de seguridad y sincronización del progreso'; b.onclick = verSincro; bp.after(b); }
  // aviso en el inicio si hace tiempo que no se hace copia
  const irInicioPrev = irInicio;
  irInicio = function(){
    irInicioPrev();
    const d = haceDias(DB.ultimaExport), n = (P().stats.tot||{}).n||0;
    if (n >= 60 && (d === null || d > 7)){
      const av = document.createElement('div'); av.className = 'card aviso-copia';
      av.innerHTML = `<p style="margin:0;font-size:.9rem">💾 ${d === null ? 'Aún no has guardado ninguna copia de tu progreso.' : 'Hace ' + d + ' días que no guardas una copia de tu progreso.'} <button id="avCopia" type="button">Hacer copia</button></p>`;
      av.style.padding = '.5rem .9rem';
      const primera = vista().querySelector('.card'); if (primera) primera.after(av); else vista().appendChild(av);
      $('#avCopia').onclick = verSincro;
    }
  };
};
})();
