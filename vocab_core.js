/* Núcleo de datos del vocabulario (sin pantalla).
   Lo usan la app y el script que prepara la lista de audios, así que los
   identificadores y los textos de audio salen siempre iguales.

   Formato de una entrada de VOCAB:
   [inglés, tipo, español, categoría, ejemplo en inglés, ejemplo en español, extra]
   tipo: n sustantivo · v verbo · adj · adv · prep · pron · conj · det · num · int · pv phrasal verb · exp expresión
   extra: formas irregulares, avisos («incontable»), etc.
*/
var VX = [], VXB = [];
var VX_TIPOS = {n:'sustantivo', v:'verbo', adj:'adjetivo', adv:'adverbio', prep:'preposición', pron:'pronombre', conj:'conjunción', det:'determinante', num:'número', int:'interjección', pv:'phrasal verb', exp:'expresión'};
var VX_VOCES_EN = ['gbF','usM','gbM','usF','gbF2','gbM2','ieF','auM'];
var VX_VOCES_ES = ['esF','esM'];
var VX_USADOS = {};
var VX_CATS = {};
function VX_CATEGORIAS(o){ for (var k in o) VX_CATS[k] = o[k]; }
function vxSlug(s){
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,40) || 'x';
}
function vxTextoAudio(t){
  return String(t).replace(/\([^)]*\)/g, ' ').replace(/\s*[\/·]\s*/g, ', ').replace(/\s+/g, ' ').replace(/\s+([,.?!])/g, '$1').trim();
}
function vxAlta(pre, nivel, e, i){
  var base = pre + vxSlug(e.en) + (nivel === 'BAS' ? '' : '_' + (e.tipo || 'x')), id = base, k = 2;
  while (VX_USADOS[id]) id = base + '_' + (k++);
  VX_USADOS[id] = 1;
  e.id = id; e.nivel = nivel;
  e.vEn = VX_VOCES_EN[i % VX_VOCES_EN.length];
  e.vEs = VX_VOCES_ES[i % 2];
  e.audios = [
    {id: id + '_en', v: e.vEn, text: e.audEn || vxTextoAudio(e.en)}
  ];
  if (e.audEs !== '-') e.audios.push({id: id + '_es', v: e.vEs, text: e.audEs || vxTextoAudio(e.es)});
  if (e.exEn) e.audios.push({id: id + '_ej', v: e.vEn, text: e.exEn});
  if (e.exEs) e.audios.push({id: id + '_ejes', v: e.vEs, text: e.exEs});
  return e;
}
function VOCAB(nivel, lista){
  var pre = 'vx_' + nivel.toLowerCase() + '_';
  for (var i = 0; i < lista.length; i++){
    var x = lista[i];
    VX.push(vxAlta(pre, nivel, {en:x[0], tipo:x[1], es:x[2], cat:x[3], exEn:x[4], exEs:x[5], extra:x[6]}, i));
  }
}
/* Secciones de «Lo básico». Cada elemento:
   [inglés, español, extra (lo que se ve en grande: 13, 1st, £…), ejemplo EN, ejemplo ES, texto de audio EN, texto de audio ES] */
function BASICO(secciones){
  for (var s = 0; s < secciones.length; s++){
    var sec = secciones[s];
    var pre = 'bx_' + sec.id + '_';
    sec.items = sec.items.map(function(x, i){
      return vxAlta(pre, 'BAS', {en:x[0], es:x[1], extra:x[2], exEn:x[3], exEs:x[4], audEn:x[5], audEs:x[6], tipo:sec.tipo || 'exp', cat:sec.id}, i);
    });
    VXB.push(sec);
    for (var j = 0; j < sec.items.length; j++) if (!sec.soloLectura) VX.push(sec.items[j]);
  }
}

/* Curso con otra lengua a aprender: se invierten los pares (la lengua que se aprende pasa a ocupar el sitio de «en»).
   Así todos los módulos funcionan igual sin cambios. e.rol dice qué audio corresponde a cada papel. */
var VX_LEARN = 'en', BASICO_ES_DATA = null;
function BASICO_ES(d){ BASICO_ES_DATA = d; }
function vxInvertir(){
  VX_LEARN = 'es';
  VX = VX.filter(function(e){ return e.nivel !== 'BAS'; });
  VXB.length = 0;
  if (BASICO_ES_DATA){ BASICO(BASICO_ES_DATA); BASICO_ES_DATA = null; }
  var todos = VX.slice();
  VXB.forEach(function(sec){ sec.items.forEach(function(e){ if (todos.indexOf(e) < 0) todos.push(e); }); });
  todos.forEach(function(e){
    var t = e.en; e.en = e.es; e.es = t;
    t = e.exEn; e.exEn = e.exEs; e.exEs = t;
    if (e.nivel !== 'BAS') e.extra = (window.ES_NOTAS && ES_NOTAS[e.id]) || '';
    e.audios = e.audios.filter(function(a){ return a.text !== '-'; });
    e.rol = {en:'es', es:'en', ej:'ejes'};
    if (window.ES_GEN && ES_GEN[e.id]) e.en = ES_GEN[e.id];
  });
}

/* Curso de francés (solo vocabulario por ahora): el francés ocupa el sitio de «en»; el significado va en español o inglés. */
var VX_GLOSS = 'es', BASICO_FR_DATA = null;
function BASICO_FR(d){ BASICO_FR_DATA = d; }
function vxInvertirFr(){
  VX_LEARN = 'fr';
  VX_GLOSS = (window.DB && DB.aj && DB.aj.lang === 'en') ? 'en' : 'es';
  var gl = VX_GLOSS, F = (window.CONT && CONT.fr && CONT.fr.v) || {};
  VX = VX.filter(function(e){ return e.nivel !== 'BAS' && F[e.id] && F[e.id][0]; });
  VXB.length = 0;
  if (BASICO_FR_DATA){
    BASICO_FR_DATA.forEach(function(sec){ sec.id = 'fr_' + sec.id; });
    BASICO(BASICO_FR_DATA); BASICO_FR_DATA = null;
    VXB.forEach(function(sec){ sec.items.forEach(function(e, i){
      var t = e.en; e.en = e.es; e.es = t; t = e.exEn; e.exEn = e.exEs; e.exEs = t;
      var v = ['frF','frM'][i % 2], ft = vxTextoAudio(e.en);
      e.audios = [{id: e.id + '_fr', v: v, text: ft}, {id: e.id + '_es', v: 'esF', text: vxTextoAudio(e.es)}];
      if (e.exEn) e.audios.push({id: e.id + '_ejfr', v: v, text: e.exEn});
      if (e.exEs) e.audios.push({id: e.id + '_ejes', v: 'esF', text: e.exEs});
      e.rol = {en:'fr', es:'es', ej:'ejfr', ejes:'ejes'};
    }); });
    VX.filter(function(e){ return e.nivel === 'BAS'; });
  }
  VX.forEach(function(e, i){
    if (e.nivel === 'BAS') return;
    var f = F[e.id], v = ['frF','frM'][i % 2];
    var sig = gl === 'en' ? e.en : e.es, exSig = gl === 'en' ? e.exEn : e.exEs;
    e.en = f[0]; e.es = sig; e.exEn = f[1] || ''; e.exEs = f[1] ? exSig : ''; e.extra = '';
    e.vFr = v;
    e.audios = [{id: e.id + '_fr', v: v, text: vxTextoAudio(f[0])}, {id: e.id + '_' + (gl === 'en' ? 'en' : 'es'), v: gl === 'en' ? e.vEn : e.vEs, text: vxTextoAudio(sig)}];
    if (e.exEn) e.audios.push({id: e.id + '_ejfr', v: v, text: e.exEn});
    if (e.exEs) e.audios.push({id: e.id + (gl === 'en' ? '_ej' : '_ejes'), v: gl === 'en' ? e.vEn : e.vEs, text: e.exEs});
    e.rol = {en:'fr', es: gl, ej:'ejfr', ejes: gl === 'en' ? 'ej' : 'ejes'};
  });
}
