/* Juegos opcionales de aprendizaje.
   Módulo aparte del camino principal: no cuentan en la «eficacia» de los módulos.
   Los récords se guardan en el aparato (P().jg). Lo fallado entra en el repaso de vocabulario.
   Más adelante los récords podrán enviarse a un ranking mundial (servidor); por eso cada
   récord se guarda con una clave "juego|nivel|modo" y un valor simple. */
(function(){
'use strict';
var NIVELES = ['A1','A2','B1','B2','C1','C2'];
var EXCL = {gramatica:1, expresiones:1, ideas:1};   // temas demasiado difusos para el Intruso
var G = null;                                        // partida en curso

function JG(){ var p = P(); p.jg = p.jg || {}; p.jg.cfg = p.jg.cfg || {}; p.jg.rec = p.jg.rec || {}; p.jg.n = p.jg.n || 0; return p.jg; }
function az(a){ return a[Math.floor(Math.random()*a.length)]; }
function css(){
  if (document.getElementById('jgcss')) return;
  var s = document.createElement('style'); s.id = 'jgcss';
  s.textContent =
  '.jg-top{display:flex;flex-wrap:wrap;gap:.6rem 1.2rem;align-items:center;justify-content:space-between;margin-bottom:.6rem;font-size:1.05rem}' +
  '.jg-top b{font-size:1.25rem}' +
  '.jg-barra{height:.6rem;border-radius:1rem;background:var(--chip,#2a2118);overflow:hidden;margin:.2rem 0 .8rem;border:1px solid var(--bd,#5a4220)}' +
  '.jg-barra i{display:block;height:100%;background:linear-gradient(90deg,var(--acc,#F0A23A),var(--acc2,#5CE1E6));transition:width .1s linear}' +
  '.jg-grid{display:grid;grid-template-columns:1fr;gap:.7rem;margin:.6rem 0}@media(min-width:620px){.jg-grid{grid-template-columns:1fr 1fr}}' +
  '.jg-w:disabled{opacity:1;color:var(--tx,#fff)}' +
  '.jg-t{border:2px solid var(--bd,#5a4220);border-radius:1rem;background:var(--panel2,#17110a);padding:.5rem .6rem;display:grid;grid-template-columns:1fr auto;gap:.3rem .5rem;align-items:center}' +
  '.jg-w{font-size:1.4rem;font-weight:700;padding:.9rem .6rem;min-height:3.6rem;text-align:left;border-radius:.8rem;cursor:pointer;overflow-wrap:anywhere}' +
  '.jg-s{font-size:1.4rem;padding:.7rem .8rem;min-height:3.6rem;border-radius:.8rem;cursor:pointer}' +
  '.jg-es,.jg-b{grid-column:1 / -1;font-size:1.05rem}' +
  '.jg-es{opacity:.95}' +
  '.jg-b{font-weight:800}' +
  '.jg-t.ok{border-width:4px;border-style:solid}' +
  '.jg-t.mal{border-width:4px;border-style:dashed}' +
  '.jg-t.int{border-width:4px;border-style:double;box-shadow:0 0 0 3px var(--acc2,#5CE1E6) inset}' +
  '.jg-fb{margin:.6rem 0;padding:.7rem .9rem;border-radius:.9rem;border:2px solid var(--bd,#5a4220);font-size:1.1rem}' +
  '.jg-fb.bien{border-style:solid}.jg-fb.malo{border-style:dashed}' +
  '.jg-grande{font-size:3rem;font-weight:800;line-height:1.1}' +
  '.jg-chips{display:flex;flex-wrap:wrap;gap:.5rem;margin:.4rem 0 .8rem}' +
  '.jg-chip{font-size:1.1rem;padding:.55rem .9rem;border-radius:2rem;min-width:3.2rem;cursor:pointer}' +
  '.jg-chip[aria-pressed="true"]{border-width:3px;font-weight:800;box-shadow:0 0 0 2px var(--acc,#F0A23A) inset}' +
  '.jg-lista{list-style:none;padding:0;margin:.3rem 0}.jg-lista li{padding:.25rem 0}';
  document.head.appendChild(s);
}

/* ---------- vocabulario y repaso ---------- */
function marcarFallo(e){
  var st = (P().vx = P().vx || {});
  var s = st[e.id] = st[e.id] || {c:0, p:hoy(), a:0, f:0};
  s.f++; s.c = 0; s.p = hoy(); s.u = hoy();
}
function curados(){ return VX.filter(function(e){ var s = vxEstado(e.id); return s && s.f > 0 && s.c >= 3; }); }
function porCurar(){ return VX.filter(function(e){ var s = vxEstado(e.id); return s && s.f > 0 && s.c < 3; }); }
function sonar(e){ pararAudio(); try { vxAudio(e, 'en'); } catch(x){} }

/* ---------- portada de juegos ---------- */
function verJuegos(){
  css(); pararAudio(); if (G && G.tmr) clearInterval(G.tmr); G = null; run = null; vxSes = null;
  var cur = curados(), pend = porCurar();
  var lista = cur.slice(0, 12).map(function(e){ return '<li>🏆 <b>' + esc(e.en) + '</b> — ' + esc(e.es) + '</li>'; }).join('');
  var rec = JG().rec, mejor = 0;
  NIVELES.forEach(function(n){ ['t','s'].forEach(function(m){ var r = rec['intruso|' + n + '|' + m]; if (r && r.best > mejor) mejor = r.best; }); });
  vista().innerHTML =
    '<div class="botones" style="margin:0 0 .9rem"><button id="jgAtras">◀ Inicio</button></div>' +
    '<div class="card"><h2>🎮 Juegos ' + ayudaI('Juegos', 'Son opcionales: sirven para repetir palabras de forma rápida y divertida. No cuentan en la eficacia de tus módulos. Lo que falles aquí vuelve a salir en tu repaso, y cuando lo aciertes varias veces seguidas pasa a «Errores curados».') + '</h2>' +
    '<p class="leyenda">Juegos opcionales de aprendizaje</p></div>' +
    '<div class="card"><h2>🏆 Errores curados ' + ayudaI('Errores curados', 'Palabras que antes fallabas y ahora ya has acertado 3 veces seguidas en tu repaso. Es la prueba de que lo que te costaba ya lo dominas.') + '</h2>' +
    '<p><b style="font-size:1.6rem">' + cur.length + '</b> curados · ' + pend.length + ' por curar</p>' +
    (cur.length ? '<ul class="jg-lista">' + lista + '</ul>' : '<p class="leyenda">Aún no hay ninguno. Cuando falles una palabra y la aciertes 3 veces seguidas en tu repaso, aparecerá aquí.</p>') + '</div>' +
    '<div class="card"><h2>Elige un juego</h2><div class="modgrid">' +
    '<div class="mod" id="jgIntruso" tabindex="0" role="button"><b>👽 El Intruso</b><small>Tres palabras son del mismo tema y una no. Tócala.' + (mejor ? ' · mejor marca: ' + mejor : '') + '</small></div>' +
    '</div></div>';
  $('#jgAtras').onclick = irInicio;
  var d = $('#jgIntruso'); d.onclick = menuIntruso; d.onkeydown = function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); menuIntruso(); } };
}

/* ---------- El Intruso: menú ---------- */
var CONCRETOS = {personas:1, cuerpo:1, casa:1, objetos:1, comida:1, ropa:1, compras:1, ciudad:1, transporte:1, trabajo:1, ocio:1, naturaleza:1, tiempo:1};
function gruposOk(l){ var c = {}; l.forEach(function(e){ c[e.cat] = (c[e.cat] || 0) + 1; }); return Object.keys(c).filter(function(k){ return c[k] >= 4; }).length >= 3; }
/* Mejor solo sustantivos de temas concretos (sin ambigüedad). Si el nivel no tiene bastantes, se usan todos los temas claros. */
function poolIntruso(nivel){
  var fino = VX.filter(function(e){ return e.nivel === nivel && CONCRETOS[e.cat] && e.tipo === 'n'; });
  if (fino.length >= 16 && gruposOk(fino)) return fino;
  return VX.filter(function(e){ return e.nivel === nivel && e.cat && !EXCL[e.cat] && VX_CATS[e.cat]; });
}
function menuIntruso(){
  css(); pararAudio(); if (G && G.tmr) clearInterval(G.tmr); G = null;
  var c = JG().cfg.intruso = JG().cfg.intruso || {nivel:'A1', modo:'t'};
  var pool = poolIntruso(c.nivel), r = JG().rec['intruso|' + c.nivel + '|' + c.modo];
  vista().innerHTML =
    '<div class="botones" style="margin:0 0 .9rem"><button id="jgAtras">◀ Juegos</button></div>' +
    '<div class="card"><h2>👽 El Intruso ' + ayudaI('El Intruso', 'Salen 4 palabras en inglés. Tres son del mismo tema (por ejemplo, comida) y una no. Toca la que no encaja. Puedes oír cada palabra con el altavoz. Al acertar o fallar verás el significado de las cuatro.') + '</h2>' +
    '<p>Tres palabras son del mismo tema y una se ha colado. <b>Toca el intruso.</b></p>' +
    '<h3>Nivel</h3><div class="jg-chips">' + NIVELES.map(function(n){ return '<button class="jg-chip" data-n="' + n + '" aria-pressed="' + (n === c.nivel) + '">' + (n === c.nivel ? '✔ ' : '') + n + '</button>'; }).join('') + '</div>' +
    '<h3>Modo</h3><div class="jg-chips">' +
    '<button class="jg-chip" data-m="t" aria-pressed="' + (c.modo === 't') + '">' + (c.modo === 't' ? '✔ ' : '') + '⏱ Con tiempo · 60 s</button>' +
    '<button class="jg-chip" data-m="s" aria-pressed="' + (c.modo === 's') + '">' + (c.modo === 's' ? '✔ ' : '') + '🧘 Sin tiempo · 10 rondas</button></div>' +
    '<p class="leyenda">' + pool.length + ' palabras en este nivel. ' + (r ? 'Tu mejor marca aquí: <b>' + r.best + '</b>.' : 'Todavía no tienes marca en este nivel y modo.') + '</p>' +
    '<div class="botones"><button class="pri" id="jgEmp"' + (pool.length < 12 ? ' disabled' : '') + '>Empezar ▶</button></div></div>';
  $('#jgAtras').onclick = verJuegos;
  document.querySelectorAll('[data-n]').forEach(function(b){ b.onclick = function(){ c.nivel = b.dataset.n; guardar(); menuIntruso(); }; });
  document.querySelectorAll('[data-m]').forEach(function(b){ b.onclick = function(){ c.modo = b.dataset.m; guardar(); menuIntruso(); }; });
  $('#jgEmp').onclick = function(){ empezarIntruso(c.nivel, c.modo); };
}

/* ---------- El Intruso: partida ---------- */
function nuevaRonda(){
  var por = {}; G.pool.forEach(function(e){ (por[e.cat] = por[e.cat] || []).push(e); });
  var cats = Object.keys(por), may = cats.filter(function(c){ return por[c].length >= 4; });
  for (var t = 0; t < 40; t++){
    var c = az(may), libres = por[c].filter(function(e){ return !G.usadas[e.id]; });
    if (libres.length < 3) libres = por[c];
    var tres = []; var cp = libres.slice();
    while (tres.length < 3 && cp.length){ var x = cp.splice(Math.floor(Math.random()*cp.length), 1)[0]; if (!tres.some(function(y){ return y.en.toLowerCase() === x.en.toLowerCase(); })) tres.push(x); }
    if (tres.length < 3) continue;
    var otras = cats.filter(function(k){ return k !== c; });
    var mismoTipo = otras.filter(function(k){ return por[k].some(function(e){ return e.tipo === tres[0].tipo; }); });
    var d = az(mismoTipo.length ? mismoTipo : otras);
    var cand = por[d].filter(function(e){ return e.tipo === tres[0].tipo && !G.usadas[e.id]; });
    if (!cand.length) cand = por[d].filter(function(e){ return !G.usadas[e.id]; });
    if (!cand.length) cand = por[d];
    var intr = az(cand);
    if (tres.some(function(y){ return y.en.toLowerCase() === intr.en.toLowerCase(); })) continue;
    tres.concat([intr]).forEach(function(e){ G.usadas[e.id] = 1; });
    var ops = shuffle(tres.concat([intr]));
    return {ops: ops, k: ops.indexOf(intr), intr: intr, catM: c, catI: d};
  }
  return null;
}
function empezarIntruso(nivel, modo){
  css(); pararAudio();
  G = {juego:'intruso', nivel:nivel, modo:modo, pool:poolIntruso(nivel), ac:0, n:0, racha:0, mejorRacha:0, fallos:[], usadas:{}, t:60000, pausa:false, resp:false, fin:false, r:null, tmr:null, aut:null};
  pintaRonda();
  if (modo === 't'){
    G.tmr = setInterval(function(){
      if (!G || G.fin) return clearInterval(G && G.tmr);
      if (G.pausa) return;
      G.t -= 100; var seg = Math.max(0, Math.ceil(G.t / 1000));
      var rj = $('#jgReloj'); if (rj) rj.textContent = '⏱ ' + seg + ' s' + (seg <= 10 ? ' ⚠' : '');
      var br = $('#jgBar'); if (br) br.style.width = Math.max(0, G.t / 600) + '%';
      if (G.t <= 0) finIntruso();
    }, 100);
  }
}
function pintaRonda(){
  var r = G.r = nuevaRonda();
  if (!r){ vista().innerHTML = '<div class="card"><p>No hay suficientes palabras en este nivel para jugar.</p><div class="botones"><button id="jgAtras">◀ Juegos</button></div></div>'; $('#jgAtras').onclick = menuIntruso; if (G.tmr) clearInterval(G.tmr); return; }
  G.resp = false; G.n++;
  var timed = G.modo === 't';
  vista().innerHTML =
    '<div class="card"><div class="jg-top"><span>' + (timed ? '<b id="jgReloj">⏱ ' + Math.max(0, Math.ceil(G.t/1000)) + ' s</b>' : 'Ronda <b>' + G.n + '</b> de 10') + '</span>' +
    '<span>Aciertos: <b id="jgAc">' + G.ac + '</b></span><span id="jgRacha">' + (G.racha >= 2 ? '🔥 Racha ' + G.racha : '') + '</span>' +
    '<button id="jgSalir">✖ Salir</button></div>' +
    (timed ? '<div class="jg-barra" aria-hidden="true"><i id="jgBar" style="width:' + Math.max(0, G.t/600) + '%"></i></div>' : '') +
    '<h2>👽 ¿Cuál es el intruso?</h2>' +
    '<div class="jg-grid">' + r.ops.map(function(e, i){
      return '<div class="jg-t" id="jgT' + i + '"><button class="jg-w" data-i="' + i + '"><span class="leyenda">' + (i+1) + '</span> ' + esc(e.en) + '</button><button class="jg-s" data-s="' + i + '" aria-label="Escuchar ' + esc(e.en) + '">🔊</button></div>';
    }).join('') + '</div>' +
    '<div id="jgFb" aria-live="polite"></div><div class="botones" id="jgPie"></div></div>';
  $('#jgSalir').onclick = function(){ if (G && G.tmr) clearInterval(G.tmr); if (G) G.fin = true; menuIntruso(); };
  document.querySelectorAll('.jg-w').forEach(function(b){ b.onclick = function(){ responder(+b.dataset.i); }; });
  document.querySelectorAll('.jg-s').forEach(function(b){ b.onclick = function(ev){ ev.stopPropagation(); sonar(r.ops[+b.dataset.s]); }; });
}
function responder(i){
  if (!G || G.resp || G.fin) return; G.resp = true;
  var r = G.r, ok = i === r.k, timed = G.modo === 't';
  if (ok){ G.ac++; G.racha++; if (G.racha > G.mejorRacha) G.mejorRacha = G.racha; }
  else { G.racha = 0; G.pausa = true; [r.intr, r.ops[i]].forEach(function(e){ marcarFallo(e); if (!G.fallos.some(function(f){ return f.id === e.id; })) G.fallos.push(e); }); }
  guardar();
  r.ops.forEach(function(e, j){
    var t = $('#jgT' + j); if (!t) return;
    var b = t.querySelector('.jg-w'); b.disabled = true;
    var marca = '';
    if (j === r.k){ t.classList.add('int'); marca = '👽 Intruso'; }
    if (j === i){ t.classList.add(ok ? 'ok' : 'mal'); marca = ok ? '✔ Acertaste · 👽 Intruso' : '✖ Elegiste esta'; }
    t.insertAdjacentHTML('beforeend', '<div class="jg-es">🇪🇸 ' + esc(e.es) + '</div>' + (marca ? '<div class="jg-b">' + marca + '</div>' : ''));
  });
  var ac = $('#jgAc'); if (ac) ac.textContent = G.ac;
  var rc = $('#jgRacha'); if (rc) rc.textContent = G.racha >= 2 ? '🔥 Racha ' + G.racha : '';
  if (ok){ try { vxFiesta($('#jgT' + i)); } catch(x){} }
  $('#jgFb').innerHTML = '<div class="jg-fb ' + (ok ? 'bien' : 'malo') + '"><b>' + (ok ? '✔ ¡Correcto!' : '✖ No era esa.') + '</b> El intruso era <b>' + esc(r.intr.en) + '</b> (' + esc(VX_CATS[r.catI]) + '). Las otras tres son de «' + esc(VX_CATS[r.catM]) + '».' + (ok ? '' : '<br><span class="leyenda">🔁 Las he apuntado para tu repaso.</span>') + '</div>';
  var ult = !timed && G.n >= 10;
  if (ok && timed){ G.aut = setTimeout(sig, 1300); }
  else {
    $('#jgPie').innerHTML = '<button class="pri" id="jgSig">' + (ult ? 'Ver resultado ▶' : 'Siguiente ▶') + ' <span class="kbd">Intro</span></button>';
    $('#jgSig').onclick = sig; setTimeout(function(){ var b = $('#jgSig'); if (b) b.focus(); }, 30);
  }
}
function sig(){
  if (!G || G.fin) return; clearTimeout(G.aut);
  if (G.modo === 's' && G.n >= 10) return finIntruso();
  G.pausa = false; pintaRonda();
}
function finIntruso(){
  if (!G || G.fin) return; G.fin = true; clearInterval(G.tmr); clearTimeout(G.aut); pararAudio();
  var key = 'intruso|' + G.nivel + '|' + G.modo, rec = JG().rec, prev = rec[key];
  var nuevo = G.ac > 0 && (!prev || G.ac > prev.best);
  if (nuevo) rec[key] = {best:G.ac, f:hoy()};
  JG().n++; guardar();
  var mej = rec[key] ? rec[key].best : 0;
  var falla = G.fallos.map(function(e){ return '<li><b>' + esc(e.en) + '</b> — ' + esc(e.es) + ' <button class="jg-s" data-f="' + esc(e.id) + '" aria-label="Escuchar ' + esc(e.en) + '">🔊</button></li>'; }).join('');
  vista().innerHTML =
    '<div class="card"><h2>👽 El Intruso · ' + G.nivel + (G.modo === 't' ? ' · con tiempo' : ' · sin tiempo') + '</h2>' +
    (G.modo === 't' ? '<p>⏱ ¡Tiempo!</p>' : '') +
    '<div class="jg-grande">' + G.ac + (G.modo === 's' ? ' / 10' : '') + '</div><p>aciertos · mejor racha: <b>' + G.mejorRacha + '</b></p>' +
    (nuevo ? '<div class="jg-fb bien"><b>🏆 ¡Nuevo récord!</b>' + (prev ? ' Antes: ' + prev.best + '.' : '') + '</div>' : '<p class="leyenda">Tu mejor marca en este nivel y modo: <b>' + mej + '</b>.</p>') +
    (G.fallos.length ? '<h3>Para repasar (ya están en tu repaso)</h3><ul class="jg-lista">' + falla + '</ul>' : '<p>🌟 Sin fallos esta vez.</p>') +
    '<div class="botones"><button class="pri" id="jgOtra">Jugar otra vez ▶</button><button id="jgCamb">Cambiar nivel o modo</button><button id="jgJ">◀ Juegos</button></div></div>';
  var niv = G.nivel, modo = G.modo;
  document.querySelectorAll('[data-f]').forEach(function(b){ b.onclick = function(){ var e = VX.find(function(x){ return x.id === b.dataset.f; }); if (e) sonar(e); }; });
  $('#jgOtra').onclick = function(){ empezarIntruso(niv, modo); };
  $('#jgCamb').onclick = menuIntruso; $('#jgJ').onclick = verJuegos;
}
document.addEventListener('keydown', function(ev){
  if (!G || G.fin || G.juego !== 'intruso') return;
  if (/^[1-4]$/.test(ev.key) && !G.resp && document.querySelector('.jg-w')){ ev.preventDefault(); responder(+ev.key - 1); }
  else if (ev.key === 'Enter' && G.resp){ var b = $('#jgSig'); if (b){ ev.preventDefault(); b.click(); } }
});

/* ---------- acceso desde el inicio ---------- */
window.verJuegos = verJuegos;
window.instalarJuegos = function(){
  var original = irInicio;
  irInicio = function(){
    if (G && G.tmr) clearInterval(G.tmr); G = null;
    original();
    var h = document.querySelector('#vista > .heroes'); if (!h || document.getElementById('hJg')) return;
    var d = document.createElement('div'); d.className = 'hero'; d.id = 'hJg'; d.tabIndex = 0; d.setAttribute('role', 'button');
    d.innerHTML = '<div class="gran">🎮</div><b>Juegos</b><small>Juegos opcionales de aprendizaje · ' + curados().length + ' errores curados</small>';
    d.onclick = verJuegos; d.onkeydown = function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); verJuegos(); } };
    h.appendChild(d);
  };
};
})();
