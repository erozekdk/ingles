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

/* ---------- Tabla única de vocabulario ----------
   Cada palabra vive una sola vez en datos/tabla_vocab.js, con una columna por idioma.
   Un curso = idioma que se aprende (learn) + idioma de los significados (gloss), que sigue al idioma de la interfaz.
   Dentro de la app «en» es siempre la lengua que se aprende y «es» el significado (así los módulos no cambian). */
var VX_GLOSS = 'es', BASICO_FR_DATA = null, BASICO_DE_DATA = null, VX_TABLA = null;
var VX_LANGS = {de:{f:'🇩🇪', n:'Alemán', p:'en alemán'}, it:{f:'🇮🇹', n:'Italiano', p:'en italiano'}, en:{f:'🇬🇧', n:'Inglés', p:'en inglés'}, es:{f:'🇪🇸', n:'Español', p:'en español'}, fr:{f:'🇫🇷', n:'Francés', p:'en francés'}};
function TABLA_VOCAB(t){ VX_TABLA = {langs: t.langs, fila: {}}; t.filas.forEach(function(r){ VX_TABLA.fila[r.id] = r; }); }
function BASICO_FR(d){ BASICO_FR_DATA = d; }
function BASICO_DE(d){ BASICO_DE_DATA = d; }
/* Idioma de los significados: el de la interfaz si hay columna para él; si no, inglés (o español si se aprende inglés). */
function vxGlosaPara(learn, ui){
  var cols = (VX_TABLA && VX_TABLA.langs) || ['en','es'];
  if (ui && ui !== learn && cols.indexOf(ui) >= 0) return ui;
  return learn !== 'en' ? 'en' : 'es';
}
function vxVozDe(lang, i, e){
  if (lang === 'fr') return ['frF','frM'][i % 2];
  if (lang === 'de') return ['deF','deM'][i % 2];
  if (lang === 'es') return e.vEs || VX_VOCES_ES[i % 2];
  return e.vEn || VX_VOCES_EN[i % VX_VOCES_EN.length];
}
function vxSufijo(lang, ej){ if (lang === 'de' || lang === 'it') return lang + (ej ? 'ej' : ''); return lang === 'en' ? (ej ? 'ej' : 'en') : lang === 'es' ? (ej ? 'ejes' : 'es') : (ej ? 'ejfr' : 'fr'); }
/* Rellena VX y VXB con las palabras de la tabla para (learn, gloss). */
function vxAplicarTabla(learn){
  if (!VX_TABLA) return false;
  var ui = (typeof DB !== 'undefined' && DB.aj && DB.aj.lang) || 'es', gl = vxGlosaPara(learn, ui);
  var GX = ((learn === 'en' || learn === 'fr' || learn === 'de') && (ui === 'de' || ui === 'it') && ui !== learn && window.VX_GX && VX_GX[ui]) || null, glC = gl;
  if (GX) gl = ui;
  VX_LEARN = learn; VX_GLOSS = gl;
  var F = VX_TABLA.fila;
  if (learn === 'fr'){
    VX = VX.filter(function(e){ return e.nivel !== 'BAS' && F[e.id] && F[e.id].fr && F[e.id].fr.w; });
    VXB.length = 0;
    if (BASICO_FR_DATA){
      BASICO_FR_DATA.forEach(function(sec){ sec.id = 'fr_' + sec.id; });
      BASICO(BASICO_FR_DATA); BASICO_FR_DATA = null;
      VXB.forEach(function(sec){ sec.items.forEach(function(e, i){
        var t = e.en; e.en = e.es; e.es = t; t = e.exEn; e.exEn = e.exEs; e.exEs = t;
        var v = ['frF','frM'][i % 2];
        e.audios = [{id: e.id + '_fr', v: v, text: vxTextoAudio(e.en)}, {id: e.id + '_es', v: 'esF', text: vxTextoAudio(e.es)}];
        if (e.exEn) e.audios.push({id: e.id + '_ejfr', v: v, text: e.exEn});
        if (e.exEs) e.audios.push({id: e.id + '_ejes', v: 'esF', text: e.exEs});
        e.rol = {en:'fr', es:'es', ej:'ejfr', ejes:'ejes'};
      }); });
    }
  }
  if (learn === 'de'){
    var CD = (window.VX_COL && VX_COL.de) || {};
    VX = VX.filter(function(e){ return e.nivel !== 'BAS' && CD[e.id] && CD[e.id].w; });
    if (window.DE_PROPIO && !VX.some(function(e){ return /^dp_/.test(e.id); })){
      DE_PROPIO.forEach(function(x, i){
        var e = vxAlta('dp_' + x[0].toLowerCase() + '_', x[0], {en:x[1], tipo:x[2], es:x[3], cat:x[4], exEn:x[5], exEs:x[6], extra:x[7]}, i);
        e.propioDe = 1; VX.push(e);
        var v = ['deF','deM'][i % 2];
        e.audios = [{id: e.id + '_de', v: v, text: vxTextoAudio(e.en)}, {id: e.id + '_es', v: 'esF', text: vxTextoAudio(e.es)}];
        if (e.exEn) e.audios.push({id: e.id + '_ejde', v: v, text: e.exEn});
        if (e.exEs) e.audios.push({id: e.id + '_ejes', v: 'esF', text: e.exEs});
        e.rol = {en:'de', es:'es', ej:'ejde', ejes:'ejes'};
      });
    }
    VXB.length = 0;
    if (BASICO_DE_DATA){
      BASICO_DE_DATA.forEach(function(sec){ sec.id = 'de_' + sec.id; });
      BASICO(BASICO_DE_DATA); BASICO_DE_DATA = null;
      VXB.forEach(function(sec){ sec.items.forEach(function(e, i){
        var t = e.en; e.en = e.es; e.es = t; t = e.exEn; e.exEn = e.exEs; e.exEs = t;
        var v = ['deF','deM'][i % 2];
        e.audios = [{id: e.id + '_de', v: v, text: vxTextoAudio(e.en)}, {id: e.id + '_es', v: 'esF', text: vxTextoAudio(e.es)}];
        if (e.exEn) e.audios.push({id: e.id + '_ejde', v: v, text: e.exEn});
        if (e.exEs) e.audios.push({id: e.id + '_ejes', v: 'esF', text: e.exEs});
        e.rol = {en:'de', es:'es', ej:'ejde', ejes:'ejes'};
      }); });
    }
  }
  var todos = VX.slice();
  if (learn === 'en') VXB.forEach(function(sec){ sec.items.forEach(function(e){ if (todos.indexOf(e) < 0) todos.push(e); }); });
  todos.forEach(function(e, i){
    var r = F[e.id]; if (!r || e.nivel === 'BAS' && (learn === 'fr' || learn === 'de')) return;
    var L = r[learn] || (window.VX_COL && VX_COL[learn] && VX_COL[learn][e.id]) || {}, G = r[GX ? glC : gl] || {};
    if (!L.w) return;
    var orig = {es:e.es, exEs:e.exEs, extra:e.extra};
    e.en = L.w; e.exEn = L.ex || ''; e.es = (GX && GX[e.id]) || G.w || orig.es; e.exEs = learn === 'de' ? ((window.VX_EXDE && VX_EXDE[gl] && VX_EXDE[gl][e.id]) || '') : GX ? ((window.VX_EX && VX_EX[ui] && VX_EX[ui][e.id]) || '') : (e.exEn ? (G.ex || '') : '');
    if (e.nivel !== 'BAS') e.extra = learn === 'fr' ? '' : learn === 'de' ? (L.n || '') : (G.n || (gl === 'es' ? orig.extra : '') || '');
    var vl = learn === 'fr' ? vxVozDe('fr', i, e) : vxVozDe(learn, i, e), vg = vxVozDe(gl, i, e);
    if (learn === 'fr') e.vFr = vl;
    var propios = e.audios || [], pEn = propios.filter(function(a){ return /_en$/.test(a.id); })[0], pEj = propios.filter(function(a){ return /_ej$/.test(a.id); })[0];
    e.audios = [{id: e.id + '_' + vxSufijo(learn), v: vl, text: (learn === 'en' && e.audEn) || vxTextoAudio(L.w)}];
    if (e.audEs !== '-' && !GX) e.audios.push({id: e.id + '_' + vxSufijo(gl), v: vg, text: (gl === 'es' && e.audEs) || vxTextoAudio(e.es)});
    if (e.exEn) e.audios.push({id: e.id + '_' + vxSufijo(learn, 1), v: vl, text: e.exEn});
    if (e.exEs && !GX) e.audios.push({id: e.id + '_' + vxSufijo(gl, 1), v: vg, text: e.exEs});
    e.rol = {en: vxSufijo(learn), es: vxSufijo(gl), ej: vxSufijo(learn, 1), ejes: vxSufijo(gl, 1)};
  });
  return true;
}
function vxInvertirFr(){ return vxAplicarTabla('fr'); }
/* Idioma de los significados que se está usando y textos/banderas de cada lado. */
function vxG(){ return VX_LEARN === 'es' ? (((typeof DB !== 'undefined' && DB.aj && DB.aj.lang) === 'fr') ? 'fr' : 'en') : VX_GLOSS; }
function vxLF(){ return VX_LANGS[VX_LEARN].f; }   function vxGF(){ return VX_LANGS[vxG()].f; }
var VX_NOM = {"es": {"en": ["Inglés", "en inglés"], "es": ["Español", "en español"], "fr": ["Francés", "en francés"], "de": ["Alemán", "en alemán"], "it": ["Italiano", "en italiano"], "q": "¿Cómo se dice {p}?", "w": "Escríbela {p}…"}, "en": {"en": ["English", "in English"], "es": ["Spanish", "in Spanish"], "fr": ["French", "in French"], "de": ["German", "in German"], "it": ["Italian", "in Italian"], "q": "How do you say it {p}?", "w": "Type it {p}…"}, "fr": {"en": ["Anglais", "en anglais"], "es": ["Espagnol", "en espagnol"], "fr": ["Français", "en français"], "de": ["Allemand", "en allemand"], "it": ["Italien", "en italien"], "q": "Comment le dit-on {p} ?", "w": "Écris-le {p}…"}, "de": {"en": ["Englisch", "auf Englisch"], "es": ["Spanisch", "auf Spanisch"], "fr": ["Französisch", "auf Französisch"], "q": "Wie sagt man das {p}?", "w": "Tippe es {p}…", "de": ["Deutsch", "auf Deutsch"], "it": ["Italienisch", "auf Italienisch"]}, "it": {"en": ["Inglese", "in inglese"], "es": ["Spagnolo", "in spagnolo"], "fr": ["Francese", "in francese"], "q": "Come si dice {p}?", "w": "Scrivilo {p}…", "it": ["Italiano", "in italiano"], "de": ["Tedesco", "in tedesco"]}, "pt": {"en": ["Inglês", "em inglês"], "es": ["Espanhol", "em espanhol"], "fr": ["Francês", "em francês"], "q": "Como se diz {p}?", "w": "Escreve {p}…"}, "nl": {"en": ["Engels", "in het Engels"], "es": ["Spaans", "in het Spaans"], "fr": ["Frans", "in het Frans"], "q": "Hoe zeg je dat {p}?", "w": "Typ het {p}…"}, "pl": {"en": ["Angielski", "po angielsku"], "es": ["Hiszpański", "po hiszpańsku"], "fr": ["Francuski", "po francusku"], "q": "Jak to powiedzieć {p}?", "w": "Wpisz to {p}…"}, "ru": {"en": ["Английский", "по-английски"], "es": ["Испанский", "по-испански"], "fr": ["Французский", "по-французски"], "q": "Как это сказать {p}?", "w": "Напиши это {p}…"}, "zh": {"en": ["英语", "用英语"], "es": ["西班牙语", "用西班牙语"], "fr": ["法语", "用法语"], "q": "{p}怎么说？", "w": "{p}写出来…"}, "ja": {"en": ["英語", "英語で"], "es": ["スペイン語", "スペイン語で"], "fr": ["フランス語", "フランス語で"], "q": "{p}なんと言いますか？", "w": "{p}入力…"}};
function vxUI(){ var u = (typeof DB !== 'undefined' && DB.aj && DB.aj.lang) || 'es'; return VX_NOM[u] || VX_NOM.es; }
function vxLN(){ return vxUI()[VX_LEARN][0]; }  function vxGN(){ return vxUI()[vxG()][0]; }
function vxLP(){ return vxUI()[VX_LEARN][1]; }  function vxGP(){ return vxUI()[vxG()][1]; }

