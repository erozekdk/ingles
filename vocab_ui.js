/* ==========================================================
   Entrenador de vocabulario por niveles + «Lo básico»
   + mejoras visuales de la portada.
   Se instala desde iniciar() con instalarVocabUI().
   ========================================================== */
var VX_NIVELES = ['A1','A2','B1','B2','C1','C2'];
var VX_INTERVALOS = [0,1,3,7,16,35,80];   // días según la caja
var vxSes = null;                          // sesión de práctica en curso

/* ---------- utilidades ---------- */
function vxEstado(id){ return (P().vx = P().vx || {})[id]; }
function vxTipoEstado(e){
  const s = vxEstado(e.id);
  if (!s) return 'nueva';
  if (s.c >= 4) return 'dominada';
  return 'aprendiendo';
}
const VX_EST = {
  nueva:      {ico:'🌑', txt:'Nueva'},
  aprendiendo:{ico:'🌓', txt:'Aprendiendo'},
  dominada:   {ico:'🌕', txt:'Dominada'}
};
function vxPendiente(e){ const s = vxEstado(e.id); return s && s.c < VX_INTERVALOS.length && s.p <= hoy(); }
function vxFallada(e){ const s = vxEstado(e.id); return s && s.f > 0 && s.c < 4; }
function vxQuitaTildes(s){ return String(s).replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,''); }
function vxInicial(txt){ const t = vxQuitaTildes(String(txt).replace(VX_LEARN === 'de' ? /^(der |die |das )/i : /^(to |the |a |an |el |la |los |las |un |una )/i,'')).trim().toUpperCase(); return /[A-Z]/.test(t[0]) ? t[0] : '#'; }
function vxNorm(s, lengua){
  let t = String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/\(.*?\)/g,' ').replace(/[.,;:!?¡¿"]/g,' ').replace(/\s+/g,' ').trim();
  if (lengua === 'en') t = t.replace(/^(to|the|a|an) /,'');
  else if (lengua === 'de') t = t.replace(/^(der|die|das|ein|eine) (?=\S)/,'');
  else t = t.replace(/^(el|la|los|las|un|una|unos|unas|le|les|l'|des|une) ?(?=\S)/,'');
  return t;
}
function vxAlternativas(txt, lengua){
  return String(txt).split(/\s*[\/;,]\s*/).map(x => vxNorm(x, lengua)).filter(Boolean);
}
function vxComprobar(resp, e, haciaEn){
  const objetivo = haciaEn ? e.en : e.es, lengua = haciaEn ? VX_LEARN : vxG();
  const alts = vxAlternativas(objetivo, lengua).concat([vxNorm(objetivo, lengua)]);
  const r = vxNorm(resp, lengua);
  if (!r) return {ok:false};
  if (alts.includes(r)) return {ok:true};
  if (alts.map(vxQuitaTildes).includes(vxQuitaTildes(r))) return {ok:true, tilde:true};
  if (lengua === 'de'){ const dd = s => String(s).replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss'); if (alts.map(dd).includes(dd(r))) return {ok:true, tilde:true}; }
  return {ok:false};
}
function vxAudio(e, cual){
  const suf = (e.rol && e.rol[cual]) || cual;
  const a = e.audios.find(x => x.id.endsWith('_' + suf)); if (!a) return Promise.resolve();
  return reproducir(a.id, a.text, a.v);
}
function vxBotonAudio(e, cual, etiqueta){ return `<button class="audio-btn" data-aud="${esc(e.id)}|${cual}" title="Escuchar">🔊 ${etiqueta||''}</button>`; }
function vxEnlazarAudios(raiz){
  (raiz||document).querySelectorAll('[data-aud]').forEach(b => b.onclick = ev => {
    ev.stopPropagation(); const [id, cual] = b.dataset.aud.split('|'); const e = VX.find(x => x.id === id) || vxBuscarBasico(id); if (e) vxAudio(e, cual); });
}
function vxBuscarBasico(id){ for (const s of VXB) for (const e of s.items) if (e.id === id) return e; return null; }
function vxFiesta(el){
  if (document.body.classList.contains('quieto')) return;
  const r = el.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
  const cols = ['#ffd166','#06d6a0','#118ab2','#ef476f','#a78bfa','#f78c6b'];
  for (let i = 0; i < 22; i++){
    const c = document.createElement('i'); c.className = 'chispa';
    const ang = Math.random()*Math.PI*2, dist = 60 + Math.random()*90;
    c.style.left = cx+'px'; c.style.top = cy+'px'; c.style.background = cols[i % cols.length];
    c.style.setProperty('--dx', Math.cos(ang)*dist+'px'); c.style.setProperty('--dy', (Math.sin(ang)*dist - 40)+'px'); c.style.setProperty('--r', (Math.random()*540)+'deg');
    document.body.appendChild(c); setTimeout(() => c.remove(), 1000);
  }
}
/* ---------- ayudas «i» ---------- */
function ayudaI(titulo, texto){ return `<button class="info" data-info-t="${esc(titulo)}" data-info="${esc(texto)}" aria-label="Ayuda: ${esc(titulo)}">i</button>`; }
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('[data-info]');
  document.querySelectorAll('.globo').forEach(g => g.remove());
  if (!b) return;
  ev.stopPropagation();
  const g = document.createElement('div'); g.className = 'globo';
  g.innerHTML = `<b>${esc(b.dataset.infoT)}</b>${esc(b.dataset.info)}`;
  const VW = Math.min(document.documentElement.clientWidth || innerWidth, innerWidth), VH = Math.min(document.documentElement.clientHeight || innerHeight, innerHeight);
  g.style.maxWidth = Math.min(416, VW - 16) + 'px'; g.style.boxSizing = 'border-box'; g.style.left = '0px'; g.style.top = '0px';
  document.body.appendChild(g);
  const r = b.getBoundingClientRect(), w = g.offsetWidth, h = g.offsetHeight;
  let x = Math.max(8, Math.min(r.left - w/2 + r.width/2, VW - w - 8)), y = r.bottom + 8;
  if (y + h > VH - 8) y = r.top - h - 8;
  g.style.left = x + 'px'; g.style.top = Math.max(8, y) + 'px';
});

/* ---------- configuración guardada ---------- */
function vxCfg(){
  DB.aj.vx = DB.aj.vx || {};
  const c = DB.aj.vx;
  return Object.assign(c, {
    tab: c.tab || 'A1', letra: vxArr(c.letra), cat: vxArr(c.cat), est: c.est || 'todas',
    dir: c.dir || 'en-es', modo: c.modo || 'elegir', cant: c.cant || 20, audP: c.audP !== false, audE: c.audE === true, tdir: c.tdir || 'mix'
  });
}
function vxDelNivel(n){ return VX.filter(e => e.nivel === n); }
function vxArr(x){ return Array.isArray(x) ? x : (x && x !== '*' ? [x] : []); }
function vxFiltrar(lista, cfg, ignorar){
  const LC = vxArr(cfg.cat), LL = vxArr(cfg.letra);
  return lista.filter(e => {
    if (ignorar !== 'cat' && LC.length && !LC.includes(e.cat)) return false;
    if (ignorar !== 'letra' && LL.length){
      const txt = cfg.dir === 'es-en' ? e.es : e.en;
      if (!LL.includes(vxInicial(txt))) return false;
    }
    if (ignorar !== 'est'){
      if (cfg.est === 'nuevas' && vxEstado(e.id)) return false;
      if (cfg.est === 'repasar' && !vxPendiente(e)) return false;
      if (cfg.est === 'falladas' && !vxFallada(e)) return false;
      if (cfg.est === 'aprendiendo' && vxTipoEstado(e) !== 'aprendiendo') return false;
      if (cfg.est === 'dominadas' && vxTipoEstado(e) !== 'dominada') return false;
    }
    return true;
  });
}

/* ---------- pantalla principal ---------- */
function verVocabulario(){ if(window.salirNiveles) salirNiveles(profNav()+1); return verVocabulario0(); }
function verVocabulario0(){
  pararAudio(); run = null; vxSes = null;
  const cfg = vxCfg();
  const tabs = `<div class="tabs">
     ${VXB.length?`<button data-tab="BAS" class="${cfg.tab==='BAS'?'act':''}">🧱 Lo básico</button>`:''}
     ${VX_NIVELES.map(n => { const k = vxDelNivel(n).length; return `<button data-tab="${n}" class="${cfg.tab===n?'act':''}" ${k?'':'disabled title="Próximamente"'}>${n}${k?` <small>(${k})</small>`:' · pronto'}</button>`; }).join('')}
   </div>`;
  let h = `<div class="card"><h2>📚 Vocabulario ${ayudaI('Cómo funciona','Elige nivel y qué palabras practicar. Lo que falles vuelve a salir.')}</h2>
   <div class="botones tarj-row"><button class="pri" id="vxTarj" style="font-size:1.1em;padding:.7rem 1.2rem;font-weight:800">🃏 Tarjetas</button><button type="button" id="vxTarjI" aria-expanded="false" aria-label="Opciones de las tarjetas" title="Opciones">ⓘ</button></div>
   <div id="vxTarjOp" hidden><span class="leyenda">10 palabras, escribes la respuesta. Las que falles vuelven a salir.</span><div class="seg">${[['en-es',vxLF()+' → '+vxGF()],['es-en',vxGF()+' → '+vxLF()],['mix','🔀 Mezcla']].map(([k,t]) => `<button data-tdir="${k}" class="${cfg.tdir===k?'act':''}">${t}</button>`).join('')}</div></div>${tabs}`;
  if (cfg.tab === 'BAS') h += vxHtmlBasico();
  else h += vxHtmlNivel(cfg);
  h += `</div>`;
  vista().innerHTML = h;
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { cfg.tab = b.dataset.tab; cfg.letra = []; cfg.cat = []; guardar(); verVocabulario(); });
  if (cfg.tab === 'BAS') vxEnlazarBasico(); else vxEnlazarNivel(cfg);
  $('#vxTarjI').onclick = () => { const d = $('#vxTarjOp'); d.hidden = !d.hidden; $('#vxTarjI').setAttribute('aria-expanded', String(!d.hidden)); };
  document.querySelectorAll('[data-tdir]').forEach(b => b.onclick = () => { cfg.tdir = b.dataset.tdir; guardar(); document.querySelectorAll('[data-tdir]').forEach(x => x.classList.toggle('act', x === b)); });
  $('#vxTarj').onclick = () => {
    const tab = cfg.tab, todas = vxDelNivel(tab).length ? vxDelNivel(tab) : vxDelNivel('A1'), pr = e => (vxPendiente(e) || vxFallada(e)) ? 0 : (vxTipoEstado(e) === 'nueva' ? 1 : 2);
    const cola = shuffle(todas.slice()).sort((a,b) => pr(a) - pr(b)).slice(0, 10);
    vxEmpezar(cola, Object.assign({}, cfg, {cant:10, est:'todas', letra:[], cat:[], modo:'escribir', dir:cfg.tdir}), 'Tarjetas · ' + (tab === 'BAS' ? 'Lo básico' : tab), {tal:true, tarj:true});
  };
}
let vxAb = {L:false, C:false};
function vxHtmlNivel(cfg){
  const todas = vxDelNivel(cfg.tab);
  const cuenta = {nueva:0, aprendiendo:0, dominada:0}; todas.forEach(e => cuenta[vxTipoEstado(e)]++);
  const pend = todas.filter(vxPendiente).length;
  const pctDom = todas.length ? Math.round(100*cuenta.dominada/todas.length) : 0;
  const baseLetras = vxFiltrar(todas, cfg, 'letra');
  const porLetra = {}; baseLetras.forEach(e => { const l = vxInicial(cfg.dir==='es-en'?e.es:e.en); porLetra[l] = (porLetra[l]||0)+1; });
  const baseCats = vxFiltrar(todas, cfg, 'cat');
  const porCat = {}; baseCats.forEach(e => porCat[e.cat] = (porCat[e.cat]||0)+1);
  const sel = vxFiltrar(todas, cfg);
  const seg = (campo, ops) => `<div class="seg">${ops.map(([v,t]) => `<button data-${campo}="${v}" class="${String(cfg[campo])===String(v)?'act':''}">${t}</button>`).join('')}</div>`;
  const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const LL = vxArr(cfg.letra), LC = vxArr(cfg.cat);
  return `
  <div class="saludo"><div class="anillo" style="--p:${pctDom}"><span>${pctDom}%</span></div>
   <div class="txt"><b>Nivel ${cfg.tab}: ${todas.length} palabras solo de este nivel</b> ${ayudaI('Estados de cada palabra','🌑 Nueva · 🌓 Aprendiendo · 🌕 Dominada (acertada varias veces en días distintos).')}
    <div class="estados"><span><span class="ico-est">🌑</span> ${cuenta.nueva} nuevas</span><span><span class="ico-est">🌓</span> ${cuenta.aprendiendo} aprendiendo</span><span><span class="ico-est">🌕</span> ${cuenta.dominada} dominadas</span><span>⏰ ${pend} para repasar hoy</span></div></div></div>
  <div class="botones" style="margin:.8rem 0"><button class="pri" id="vxRec" style="font-size:1.15em;padding:.8rem 1.4rem" ${todas.length?'':'disabled'}>⚡ Sesión recomendada · 20 preguntas</button>
   <span class="leyenda">${pend ? '⏰ ' + pend + ' para repasar hoy, y el resto, palabras nuevas.' : 'Palabras nuevas y las que más te cuestan.'} ${ayudaI('Sesión recomendada','20 preguntas ya elegidas: primero repaso y fallos, luego nuevas.')}</span></div>
  <div class="botones" style="margin:.4rem 0 .8rem"><button type="button" id="vxPers" aria-expanded="${cfg.fil?'true':'false'}" aria-controls="vxFil" style="font-size:1.15em;padding:.8rem 1.4rem;font-weight:800">⚙️ Personalizar <span aria-hidden="true">${cfg.fil?'▴':'▾'}</span></button><span class="leyenda">Elige dirección, forma de responder, letra o tema.</span></div>
  <div id="vxFil" ${cfg.fil?'':'hidden'}>
  <div class="opciones">
   <div><h3>Dirección ${ayudaI('Dirección','Elige en qué dirección practicas. «Mezcla» las alterna. Escribir en el idioma que aprendes es lo más difícil.')}</h3>${seg('dir',[['en-es',vxLF()+' → '+vxGF()],['es-en',vxGF()+' → '+vxLF()],['mix','🔀 Mezcla']])}</div>
   <div><h3>Forma de responder ${ayudaI('Forma de responder','✓ Elegir: 4 opciones · ✓ Escribir: la tecleas tú (cuesta más y se recuerda mejor).')}</h3>${seg('modo',[['elegir','☑️ Elegir'],['escribir','⌨️ Escribir'],['mix','🔀 Mezcla']])}</div>
   <div><h3>Cuántas preguntas</h3>${seg('cant',[[10,'10'],[20,'20'],[50,'50'],[9999,'Todas']])}</div>
   <div><h3>Cuáles ${ayudaI('Qué palabras','Todas · Nuevas · Para repasar hoy · Falladas.')}</h3>${seg('est',[['todas','Todas'],['nuevas','🌑 Nuevas'],['repasar','⏰ Repasar'],['falladas','✖ Falladas'],['dominadas','🌕 Dominadas']])}</div>
  </div>
  <button type="button" class="acord" id="vxAcL" aria-expanded="${vxAb.L?'true':'false'}"><span>🔤 Por letra${LL.length?': <b>'+LL.join(', ')+'</b>':''}</span><span>${vxAb.L?'Ocultar ▴':'Ver más ▾'}</span></button>
  <div id="vxCuL" ${vxAb.L?'':'hidden'}><div class="letras"><button data-letra="*" class="todas ${LL.length?'':'act'}">Todas<small>${baseLetras.length}</small></button>${letras.map(l => `<button data-letra="${l}" class="${LL.includes(l)?'act':''}" ${porLetra[l]?'':'disabled'}>${l}<small>${porLetra[l]||0}</small></button>`).join('')}</div></div>
  <button type="button" class="acord" id="vxAcC" aria-expanded="${vxAb.C?'true':'false'}"><span>🏷️ Por tema${LC.length?': <b>'+LC.map(c=>esc(VX_CATS[c]||c)).join(', ')+'</b>':''}</span><span>${vxAb.C?'Ocultar ▴':'Ver más ▾'}</span></button>
  <div id="vxCuC" ${vxAb.C?'':'hidden'}><div class="chips"><button data-cat="*" class="${LC.length?'':'act'}">Todos (${baseCats.length})</button>${Object.keys(porCat).sort((a,b)=>{ const o=Object.keys(VX_CATS); return (o.indexOf(a)<0?99:o.indexOf(a))-(o.indexOf(b)<0?99:o.indexOf(b)); }).map(c => `<button data-cat="${esc(c)}" class="${LC.includes(c)?'act':''}">${esc(VX_CATS[c]||c)} (${porCat[c]})</button>`).join('')}</div></div>
  <div class="botones" style="margin-top:1rem">
   <button class="pri" id="vxEmp" ${sel.length?'':'disabled'}>▶ Empezar (${Math.min(sel.length, cfg.cant)} de ${sel.length})</button>
   <button id="vxLista" ${sel.length?'':'disabled'}>📋 Ver la lista</button>
  </div>
  <div class="audios-p"><label class="chk"><input type="checkbox" id="vxAudP" ${cfg.audP?'checked':''}> 🔊 Oír la palabra al aparecer</label>
   <label class="chk"><input type="checkbox" id="vxAudE" ${cfg.audE?'checked':''}> 🔊 Oír la frase de ejemplo al responder</label></div></div>`;
}
function vxEnlazarNivel(cfg){
  ['dir','modo','cant','est','letra','cat'].forEach(campo => document.querySelectorAll(`[data-${campo}]`).forEach(b => b.onclick = () => {
    let v = b.dataset[campo]; if (campo === 'cant') v = +v;
    if (campo === 'letra' || campo === 'cat'){ const A = vxArr(cfg[campo]).slice(); if (v === '*') cfg[campo] = []; else { const k = A.indexOf(v); if (k >= 0) A.splice(k,1); else A.push(v); cfg[campo] = A; } }
    else cfg[campo] = v;
    if (campo === 'dir') cfg.letra = [];
    guardar(); verVocabulario(); }));
  $('#vxAudP').onchange = e => { cfg.audP = e.target.checked; guardar(); };
  $('#vxAudE').onchange = e => { cfg.audE = e.target.checked; guardar(); };
  [['vxAcL','vxCuL','L'],['vxAcC','vxCuC','C']].forEach(([b,c,k]) => { const bb = $('#'+b); if (bb) bb.onclick = () => { vxAb[k] = !vxAb[k]; $('#'+c).hidden = !vxAb[k]; bb.setAttribute('aria-expanded', String(vxAb[k])); bb.lastElementChild.textContent = vxAb[k] ? 'Ocultar ▴' : 'Ver más ▾'; }; });
  const pers = $('#vxPers'); if (pers) pers.onclick = () => { const d = $('#vxFil'); d.hidden = !d.hidden; cfg.fil = !d.hidden; guardar(); pers.setAttribute('aria-expanded', String(cfg.fil)); pers.lastElementChild.textContent = cfg.fil ? '▴' : '▾'; };
  $('#vxRec').onclick = () => {
    const todas = vxDelNivel(cfg.tab), pr = e => (vxPendiente(e) || vxFallada(e)) ? 0 : (vxTipoEstado(e) === 'nueva' ? 1 : 2);
    const cola = shuffle(todas.slice()).sort((a,b) => pr(a) - pr(b)).slice(0, 20);
    vxEmpezar(cola, Object.assign({}, cfg, {cant:20, est:'todas', letra:[], cat:[]}), 'Sesión recomendada · ' + cfg.tab, {tal:true});
  };
  const sel = () => vxFiltrar(vxDelNivel(cfg.tab), cfg);
  $('#vxEmp').onclick = () => vxEmpezar(sel(), cfg, 'Nivel ' + cfg.tab);
  $('#vxLista').onclick = () => vxVerLista(sel(), 'Nivel ' + cfg.tab);
}

/* ---------- lista para estudiar ---------- */
function vxVerLista(lista, titulo){
  pararAudio();
  const orden = lista.slice().sort((a,b) => vxQuitaTildes(a.en).localeCompare(vxQuitaTildes(b.en)));
  vista().innerHTML = `<div class="card"><div class="meta"><span>📋 ${esc(titulo)}</span><span>${orden.length} entradas</span></div>
   <p class="leyenda">Pulsa 🔊 para oír cada palabra o la frase de ejemplo. ${selVel()}</p>
   <table class="lista-vx"><tr><th></th><th>${vxLN()}</th><th>${vxGN()}</th><th>Ejemplo</th></tr>
   ${orden.map(e => `<tr><td title="${VX_EST[vxTipoEstado(e)].txt}">${VX_EST[vxTipoEstado(e)].ico}</td>
     <td><b>${esc(e.en)}</b> ${vxBotonAudio(e,'en')}<br><span class="tipo">${esc(VX_TIPOS[e.tipo]||e.tipo||'')}</span>${e.extra?`<div class="leyenda">${esc(e.extra)}</div>`:''}</td>
     <td>${esc(e.es)} ${vxBotonAudio(e,'es')}</td>
     <td>${e.exEn?`${esc(e.exEn)} ${vxBotonAudio(e,'ej')}<div class="leyenda">${esc(e.exEs||'')}</div>`:''}</td></tr>`).join('')}</table>
   <div class="botones"><button id="vxVolver">◀ Volver</button></div></div>`;
  vxEnlazarAudios(); enlazarVel();
  $('#vxVolver').onclick = verVocabulario;
}

/* ---------- sesión de práctica ---------- */
function vxEmpezar(lista, cfg, titulo, opciones){
  if(window.pushVista){ salirNiveles(profNav()+1); pushVista(verVocabulario0); }
  opciones = opciones || {};
  let elegidas = shuffle(lista.slice());
  // primero las que tocan repasar y las falladas, luego el resto
  if (!opciones.tal) elegidas.sort((a,b) => (vxPendiente(b)||vxFallada(b)?1:0) - (vxPendiente(a)||vxFallada(a)?1:0));
  elegidas = elegidas.slice(0, cfg.cant || 20);
  shuffle(elegidas);
  const cola = elegidas.map(e => ({e, intento:1}));
  vxSes = {cola, i:0, titulo, cfg, primeras:{}, fallos:new Set(), total:elegidas.length, aciertos:0, opciones, origen:lista};
  vxPregunta();
}
function vxDistractores(e, haciaEn){
  const campo = haciaEn ? 'en' : 'es', obj = e[campo];
  const pool = (e.nivel === 'BAS' ? VX.filter(x => x.nivel === 'BAS') : VX.filter(x => x.nivel === e.nivel)).filter(x => x[campo] !== obj && vxNorm(x[campo], haciaEn?'en':'es') !== vxNorm(obj, haciaEn?'en':'es'));
  const mismaCatTipo = pool.filter(x => x.cat === e.cat && x.tipo === e.tipo);
  const mismaCat = pool.filter(x => x.cat === e.cat);
  const mismoTipo = pool.filter(x => x.tipo === e.tipo);
  const res = [], vistos = new Set([obj]);
  for (const grupo of [shuffle(mismaCatTipo.slice()), shuffle(mismaCat.slice()), shuffle(mismoTipo.slice()), shuffle(pool.slice())])
    for (const x of grupo){ if (res.length >= 3) break; if (!vistos.has(x[campo])){ vistos.add(x[campo]); res.push(x[campo]); } }
  return res;
}
function vxPregunta(){
  pararAudio();
  const S = vxSes; if (!S) return;
  if (S.i >= S.cola.length) return vxFinSesion();
  const q = S.cola[S.i], e = q.e, cfg = S.cfg;
  q.haciaEn = cfg.dir === 'es-en' ? true : cfg.dir === 'en-es' ? false : (q.haciaEn !== undefined ? q.haciaEn : Math.random() < .5);
  q.modo = cfg.modo === 'mix' ? (q.modo || (Math.random() < .5 ? 'elegir' : 'escribir')) : cfg.modo;
  const pregunta = q.haciaEn ? e.es : e.en, bandera = q.haciaEn ? vxGF() : vxLF(), pide = q.haciaEn ? vxLP() : vxGP();
  const hechas = Object.keys(S.primeras).length;
  let cuerpo;
  if (q.modo === 'elegir'){
    q.ops = shuffle([q.haciaEn ? e.en : e.es].concat(vxDistractores(e, q.haciaEn)));
    cuerpo = `<div class="ops dos">${q.ops.map((o,k) => `<button data-op="${k}"><span class="kbd">${k+1}</span> ${esc(o)}</button>`).join('')}</div>`;
  } else {
    cuerpo = `<input type="text" class="escribe" id="vxIn" placeholder="${esc(vxUI().w.replace('{p}', pide))}" autocomplete="off" autocapitalize="off" spellcheck="false">
      <div class="botones"><button class="pri" id="vxComp">Comprobar</button><button id="vxNoSe">No lo sé</button></div>`;
  }
  vista().innerHTML = `<div class="card">
    <div class="meta"><span>📚 ${esc(S.titulo)}${q.intento>1?' · 🔁 repaso de un fallo':''}</span><span>${Math.min(hechas+1,S.total)} de ${S.total} · ✅ ${S.aciertos}</span></div>
    <div class="progreso-ses"><i style="width:${S.total?Math.round(100*hechas/S.total):0}%"></i></div>${avisoVoz}
    <div class="leyenda">${bandera} ${vxUI().q.replace('{p}', pide)}</div>
    <div class="palabra">${esc(pregunta)}</div>
    <div class="botones"><span class="tipo">${esc(VX_TIPOS[e.tipo]||'')}</span>${e.nivel==='BAS'&&e.extra?`<span class="tipo">${esc(e.extra)}</span>`:''}
      <button class="audio-btn" id="vxOir">🔊 Escuchar</button>${selVel()}</div>
    ${cuerpo}
    <div id="vxFb"></div>
    <div class="botones" id="vxPie"></div>
    <div class="botones" style="margin-top:4rem"><button id="vxSalir" class="btn-salir">✖ Terminar</button></div></div>`;
  enlazarVel();
  const oir = () => vxAudio(e, q.haciaEn ? 'es' : 'en');
  $('#vxOir').onclick = oir;
  if (cfg.audP !== false) setTimeout(oir, 250);
  $('#vxSalir').onclick = () => { if (confirm('¿Terminar la sesión ahora?')) vxFinSesion(); };
  if (q.modo === 'elegir'){
    document.querySelectorAll('[data-op]').forEach(b => b.onclick = () => vxResponder(q.ops[+b.dataset.op] === (q.haciaEn ? e.en : e.es), b));
  } else {
    const f = () => { const r = $('#vxIn').value; if (!r.trim()) return; const c = vxComprobar(r, e, q.haciaEn); vxResponder(c.ok, $('#vxIn'), c.tilde, r); };
    $('#vxComp').onclick = f; $('#vxIn').onkeydown = ev => { if (ev.key === 'Enter'){ ev.preventDefault(); f(); } };
    $('#vxNoSe').onclick = () => vxResponder(false, $('#vxIn'), false, '');
    $('#vxIn').focus();
  }
}
function vxResponder(ok, el, tilde, escrito){
  const S = vxSes, q = S.cola[S.i], e = q.e;
  if (q.respondida) return; q.respondida = true;
  // registro: solo cuenta la primera vez que sale en la sesión
  if (!(e.id in S.primeras)){
    S.primeras[e.id] = ok; if (ok) S.aciertos++; else S.fallos.add(e.id);
    const st = (P().vx = P().vx || {});
    const s = st[e.id] = st[e.id] || {c:0, p:hoy(), a:0, f:0};
    if (ok){ s.a++; s.c = Math.min(s.c + 1, VX_INTERVALOS.length - 1); } else { s.f++; s.c = 0; }
    const d = new Date(); d.setDate(d.getDate() + (ok ? VX_INTERVALOS[s.c] : 0)); s.p = d.toISOString().slice(0,10); s.u = hoy();
    registrar(ok, 'vocab');
  }
  if (!ok && q.intento < 3){ // vuelve a salir unas preguntas más tarde
    const pos = Math.min(S.cola.length, S.i + 3 + Math.floor(Math.random()*3));
    S.cola.splice(pos, 0, {e, intento:q.intento + 1, haciaEn:q.haciaEn});
  }
  // marcar botones
  if (q.modo === 'elegir'){
    const buena = q.haciaEn ? e.en : e.es;
    document.querySelectorAll('[data-op]').forEach(b => { b.disabled = true; const t = q.ops[+b.dataset.op]; if (t === buena) b.classList.add('ok'); });
    if (!ok) el.classList.add('mal');
  } else {
    el.disabled = true; $('#vxComp').disabled = true; $('#vxNoSe').disabled = true;
    if (escrito !== '') marcaCampo(el, ok);
  }
  if (ok) vxFiesta(el);
  const titulo = ok ? (tilde ? '✔ ¡Bien! Ojo con las tildes.' : '✔ ¡Correcto!') : (escrito === '' ? '📖 Esta es:' : '✖ Fallaste.');
  $('#vxFb').innerHTML = `<div class="fb ${ok?'bien':'malo'}"><b>${titulo}</b>
    <div class="resp">
      <span class="lab">${vxLF()} ${vxLN()}</span><span><b style="font-size:1.2rem">${esc(e.en)}</b> ${vxBotonAudio(e,'en')} ${e.extra&&e.nivel!=='BAS'?`<span class="leyenda">${esc(e.extra)}</span>`:''}</span>
      <span class="lab">${vxGF()} ${vxGN()}</span><span><b style="font-size:1.2rem">${esc(e.es)}</b> ${vxBotonAudio(e,'es')}</span>
      ${e.exEn?`<span class="lab">Ejemplo</span><span style="font-size:1.15rem">${esc(e.exEn)} ${vxBotonAudio(e,'ej')}<br><span class="leyenda">${esc(e.exEs||'')}</span></span>`:''}
    </div>${!ok&&q.intento<3?'<p class="leyenda">🔁 Te la volveré a preguntar dentro de unas preguntas.</p>':''}</div>`;
  vxEnlazarAudios($('#vxFb'));
  if (S.cfg.audE && e.exEn) setTimeout(() => { if (vxSes === S && q.respondida && S.cola[S.i] === q) vxAudio(e, 'ej'); }, 450);
  $('#vxPie').innerHTML = '';
  $('#vxFb').insertAdjacentHTML('afterbegin', `<div class="botones sig-cerca"><button class="pri" id="vxSig">Siguiente ▶ <span class="kbd">Intro</span></button></div>`);
  plegarExpl($('#vxFb'));
  $('#vxSig').onclick = () => { S.i++; vxPregunta(); };
  setTimeout(() => { const b = $('#vxSig'); if (b) b.focus(); }, 30);
}
document.addEventListener('keydown', ev => {
  if (!vxSes || !document.querySelector('.palabra')) return;
  if (/^[1-4]$/.test(ev.key) && document.activeElement && document.activeElement.tagName !== 'INPUT'){
    const b = document.querySelector(`[data-op="${+ev.key-1}"]`); if (b && !b.disabled){ ev.preventDefault(); b.click(); }
  }
});
function vxFinSesion(){
  pararAudio();
  const S = vxSes; if (!S) return verVocabulario();
  const hechas = Object.keys(S.primeras).length, p = hechas ? Math.round(100*S.aciertos/hechas) : 0;
  const fallos = [...S.fallos].map(id => S.cola.find(q => q.e.id === id).e);
  vxSes = null;
  vista().innerHTML = `<div class="card"><h2>🏁 Sesión terminada</h2>
    <div class="saludo"><div class="anillo" style="--p:${p}"><span>${p}%</span></div>
    <div class="txt"><p class="big" style="margin:0">${S.aciertos} de ${hechas} a la primera</p>
    <p class="leyenda">${p>=90?'¡Excelente! Estas ya casi las tienes.':p>=70?'Muy bien. Repite las falladas y quedarán asentadas.':'Normal al principio: repite la sesión de fallos y verás cómo sube.'}</p></div></div>
    ${fallos.length?`<h3>Las que fallaste</h3><table class="lista-vx">${fallos.map(e => `<tr><td><b>${esc(e.en)}</b> ${vxBotonAudio(e,'en')}</td><td>${esc(e.es)} ${vxBotonAudio(e,'es')}</td></tr>`).join('')}</table>`:''}
    <div class="botones">${fallos.length?'<button class="pri" id="vxRepF">🔁 Repetir solo las falladas</button>':''}<button ${fallos.length?'':'class="pri"'} id="vxOtra">▶ Otra sesión igual</button><button id="vxVolver">◀ Volver al vocabulario</button></div></div>`;
  vxEnlazarAudios();
  if (fallos.length) $('#vxRepF').onclick = () => vxEmpezar(fallos, Object.assign({}, S.cfg, {cant:9999}), S.titulo + ' · fallos', {tal:true});
  $('#vxOtra').onclick = () => vxEmpezar(S.origen, S.cfg, S.titulo, S.opciones);
  $('#vxVolver').onclick = verVocabulario;
}

/* ---------- Lo básico ---------- */
function vxHtmlBasico(){
  if (!VXB.length) return '<p>Cargando…</p>';
  return `<p>Lo imprescindible para arrancar: cómo suena cada letra, números, fechas, horas, dinero… Toca cualquier tarjeta para oírla. ${ayudaI('Lo básico','Toca una tarjeta para oírla. «Practicar» te pregunta esas palabras.')}</p>
   <div class="heroes">${VXB.map(s => `<div class="hero" data-sec="${esc(s.id)}"><div class="gran">${s.icono||'🧱'}</div><b>${esc(s.titulo)}</b><small>${s.items.length} ${s.juego==='deletreo'?'palabras para deletrear':'tarjetas'}</small></div>`).join('')}</div>`;
}
function vxEnlazarBasico(){ document.querySelectorAll('[data-sec]').forEach(d => d.onclick = () => vxVerSeccion(d.dataset.sec)); }
function vxVerSeccion(id){
  pararAudio();
  const s = VXB.find(x => x.id === id); if (!s) return;
  if (s.juego === 'deletreo') return vxDeletreo(s);
  vista().innerHTML = `<div class="card"><div class="meta"><span>🧱 Lo básico</span><span>${s.items.length} tarjetas</span></div>
    <h2>${s.icono||''} ${esc(s.titulo)}</h2>${s.intro?`<div>${s.intro}</div>`:''}
    <div class="botones"><button class="pri" id="vxTodo">▶ Escuchar todo en orden</button><button id="vxPar">⏹ Parar</button>${s.soloLectura?'':'<button id="vxPrac">🎯 Practicar esta sección</button>'}${selVel()}</div>${avisoVoz}
    <div class="basico-grid">${s.items.map((e,k) => `<div class="tile" data-k="${k}">${e.extra?`<span class="grande">${esc(e.extra)}</span>`:''}<span class="en">${esc(e.en)}</span><br><span class="es">${esc(e.es)}</span>${e.exEn?`<div class="leyenda" style="margin-top:.3rem">${esc(e.exEn)}</div>`:''}</div>`).join('')}</div>
    <div class="botones"><button id="vxVolver">◀ Volver a Lo básico</button></div></div>`;
  enlazarVel();
  let parar = false;
  const tocar = async (k, ambos) => {
    document.querySelectorAll('.tile').forEach(t => t.classList.remove('sonando'));
    const t = document.querySelector(`.tile[data-k="${k}"]`); if (t){ t.classList.add('sonando'); t.scrollIntoView({block:'nearest', behavior:'smooth'}); }
    await vxAudio(s.items[k], 'en'); if (ambos && !parar) await vxAudio(s.items[k], 'es');
  };
  document.querySelectorAll('.tile').forEach(t => t.onclick = () => { parar = true; pararAudio(); parar = false; tocar(+t.dataset.k, true); });
  $('#vxTodo').onclick = async () => { parar = false; for (let k = 0; k < s.items.length && !parar; k++){ await tocar(k, false); await new Promise(r => setTimeout(r, 250)); } };
  $('#vxPar').onclick = () => { parar = true; pararAudio(); document.querySelectorAll('.tile').forEach(t => t.classList.remove('sonando')); };
  if (!s.soloLectura) $('#vxPrac').onclick = () => { const cfg = Object.assign({}, vxCfg(), {cant:9999}); vxEmpezar(s.items, cfg, 'Lo básico · ' + s.titulo); };
  $('#vxVolver').onclick = () => { parar = true; verVocabulario(); };
}
function vxDeletreo(s){
  pararAudio();
  const orden = shuffle(s.items.slice()); let i = 0, ok = 0;
  const pinta = () => {
    if (i >= orden.length){ vista().innerHTML = `<div class="card"><h2>🔤 Deletreo terminado</h2><p class="big">${ok} de ${orden.length}</p><div class="botones"><button class="pri" id="d1">↺ Otra vez</button><button id="d2">◀ Volver</button></div></div>`; $('#d1').onclick = () => vxDeletreo(s); $('#d2').onclick = verVocabulario; return; }
    const e = orden[i];
    vista().innerHTML = `<div class="card"><div class="meta"><span>🔤 ${esc(s.titulo)}</span><span>${i+1} de ${orden.length} · ✅ ${ok}</span></div>
      <div class="progreso-ses"><i style="width:${Math.round(100*i/orden.length)}%"></i></div>${s.intro||''}${avisoVoz}
      <div class="botones"><button class="pri" id="dOir">🔊 Escuchar el deletreo</button>${selVel()}</div>
      <input type="text" class="escribe" id="dIn" placeholder="Escribe la palabra que han deletreado…" autocomplete="off" spellcheck="false">
      <div class="botones"><button class="pri" id="dComp">Comprobar</button></div><div id="dFb"></div><div class="botones" id="dPie"></div>
      <div class="botones"><button id="dSalir">✖ Salir</button></div></div>`;
    enlazarVel();
    const oir = () => vxAudio(e, 'en'); $('#dOir').onclick = oir; setTimeout(oir, 300);
    const f = () => { const r = $('#dIn').value.trim(); if (!r) return; const bien = vxQuitaTildes(r.toLowerCase().replace(/[\s.\-]/g,'')) === vxQuitaTildes(e.es.toLowerCase().replace(/[\s.\-]/g,''));
      if (bien){ ok++; vxFiesta($('#dIn')); } registrar(bien, 'escucha');
      $('#dFb').innerHTML = `<div class="fb ${bien?'bien':'malo'}"><b>${bien?'✅ ¡Correcto!':'❌ Era:'}</b> <span style="font-size:1.3rem;font-weight:800;letter-spacing:.15em">${esc(e.es.toUpperCase())}</span><div class="leyenda">${esc(e.en)}</div></div>`;
      $('#dComp').disabled = true; $('#dIn').disabled = true;
      $('#dPie').innerHTML = '<button class="pri" id="dSig">Siguiente ▶</button>'; $('#dSig').onclick = () => { i++; pinta(); }; $('#dSig').focus(); };
    $('#dComp').onclick = f; $('#dIn').onkeydown = ev => { if (ev.key === 'Enter') f(); }; $('#dIn').focus();
    $('#dSalir').onclick = verVocabulario;
  };
  pinta();
}

/* ---------- portada y cabecera ---------- */
const VX_ICO_DES = {gramatica:'🧩', vocab:'🗂️', lectura:'📖', escucha:'🎧', escritura:'✍️', oral:'🗣️', mediacion:'🔄', prueba:'🧭', muestra:'🧪', examen:'📝'};
function instalarVocabUI(){
  // cabecera
  const logo = $('#logo'); if (logo && !logo.querySelector('.marca')) logo.innerHTML = '🇬🇧 <span class="marca">Inglés EOI</span>';
  const bRep = $('#bVocab'); if (bRep) bRep.innerHTML = '🔁 Repaso';
  if (!$('#bVx')){
    const b = document.createElement('button'); b.id = 'bVx'; b.innerHTML = '📚 Vocabulario'; b.onclick = verVocabulario;
    bRep.parentNode.insertBefore(b, bRep);
    const m = document.createElement('button'); m.id = 'bMov'; m.title = 'Activar o desactivar animaciones';
    const pintaMov = () => { m.innerHTML = DB.aj.quieto ? '✨ No' : '✨ Sí'; };
    m.onclick = () => { DB.aj.quieto = !DB.aj.quieto; guardar(); aplicarAjustes(); pintaMov(); }; pintaMov();
    $('#bTema').parentNode.insertBefore(m, $('#bTema'));
  }
  // portada con accesos grandes y anillo
  const original = irInicio;
  irInicio = function(){
    vxSes = null;
    original();
    const primera = document.querySelector('#vista .card'); if (!primera) return;
    const p = P(), s = p.stats, ef = pct(s.tot);
    const domin = VX.filter(e => vxTipoEstado(e) === 'dominada').length, pend = VX.filter(vxPendiente).length;
    const h2 = primera.querySelector('h2');
    if (h2){ const cont = document.createElement('div'); cont.className = 'saludo';
      cont.innerHTML = `<div class="anillo" style="--p:${ef}" title="Eficacia global"><span>${ef}%</span></div><div class="txt"></div>`;
      primera.insertBefore(cont, h2); const txt = cont.querySelector('.txt');
      while (cont.nextSibling && cont.nextSibling.className !== 'botones') txt.appendChild(cont.nextSibling);
      txt.insertAdjacentHTML('beforeend', `<p class="leyenda">Eficacia global en ${s.tot.n} respuestas ${ayudaI('Eficacia','% de aciertos de siempre y de tus últimas 50 respuestas.')}</p>`);
    }
    const heroes = document.createElement('div'); heroes.className = 'heroes';
    heroes.innerHTML = `
      <div class="hero" id="hVx"><div class="gran">📚</div><b>Vocabulario por niveles</b><small>${VX.filter(e=>e.nivel!=='BAS').length} palabras · ${domin} dominadas · ${pend} para hoy</small></div>
      ${VXB.length?`<div class="hero" id="hBas"><div class="gran">🧱</div><b>Lo básico</b><small>Abecedario, números, fechas, horas, dinero…</small></div>`:''}
      <div class="hero" id="hRep"><div class="gran">🔁</div><b>Repaso de tarjetas</b><small>${tarjetasPendientes().length} pendientes de los módulos</small></div>`;
    primera.parentNode.insertBefore(heroes, primera.nextSibling);
    $('#hVx').onclick = () => { const c = vxCfg(); if (c.tab === 'BAS') c.tab = 'A1'; guardar(); verVocabulario(); };
    if($('#hBas')) $('#hBas').onclick = () => { vxCfg().tab = 'BAS'; guardar(); verVocabulario(); };
    $('#hRep').onclick = verRepaso;
    // iconos y color de nivel en los módulos
    document.querySelectorAll('[data-mod]').forEach(d => {
      const m = MODULOS.find(x => x.id === d.dataset.mod); if (!m) return;
      if (/^[ABC][12]$/.test(m.nivel)) d.style.setProperty('--niv', `var(--${m.nivel.toLowerCase()})`);
      const b = d.querySelector('b'); if (b && !b.querySelector('.ico')) b.insertAdjacentHTML('afterbegin', `<span class="ico">${VX_ICO_DES[m.examen?'examen':m.destreza]||'📘'}</span>`);
    });
  };
}
