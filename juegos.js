/* Juegos opcionales de aprendizaje.
   Módulo aparte del camino principal: no cuentan en la «eficacia» de los módulos.
   Los récords se guardan en el aparato (P().jg.rec) con la clave "juego|nivel|modo" y un valor simple
   {best, f}: así más adelante podrán enviarse a un ranking mundial (servidor) sin cambiar el formato.
   Lo fallado entra en el repaso de vocabulario (P().vx). Todos los juegos son de elegir una entre varias fichas
   y comparten el mismo motor: cada juego solo define cómo fabricar una ronda. */
(function(){
'use strict';
var NIVELES = ['A1','A2','B1','B2','C1','C2'];
var EXCL = {gramatica:1, expresiones:1, ideas:1};
var CONCRETOS = {personas:1, cuerpo:1, casa:1, objetos:1, comida:1, ropa:1, compras:1, ciudad:1, transporte:1, trabajo:1, ocio:1, naturaleza:1, tiempo:1};
var G = null;   // partida en curso
function ESC(){ return typeof ES_CURSO === 'function' && ES_CURSO(); }
function VZ(){ return ESC() ? 'esF' : 'gbF'; }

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
  '.jg-t.noaud .jg-w{grid-column:1 / -1}' +
  '.jg-w{font-size:1.4rem;font-weight:700;padding:.9rem .6rem;min-height:3.6rem;text-align:left;border-radius:.8rem;cursor:pointer;overflow-wrap:anywhere}' +
  '.jg-s2{font-size:1.1rem;padding:.6rem .9rem;min-height:3rem;border-radius:.8rem;cursor:pointer;margin:.2rem .3rem .2rem 0}' +
  '.jg-s{font-size:1.4rem;padding:.7rem .8rem;min-height:3.6rem;border-radius:.8rem;cursor:pointer}' +
  '.jg-es,.jg-b{grid-column:1 / -1;font-size:1.05rem}' +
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
  '.jg-frase{font-size:1.5rem;font-weight:700;line-height:1.5;margin:.5rem 0;overflow-wrap:anywhere}' +
  '.jg-pal{font-size:2rem;font-weight:800;margin:.4rem 0;overflow-wrap:anywhere}' +
  '.jg-lista{list-style:none;padding:0;margin:.3rem 0}.jg-lista li{padding:.25rem 0}' +
  '.jg-fr{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0}.jg-pf{font-size:1.35rem;padding:.7rem .9rem;min-height:3.2rem;border-radius:.8rem;cursor:pointer;border:2px solid var(--bd,#5a4220);font-weight:700}' +
  '.jg-pf.ok{border-width:4px;border-style:solid}.jg-pf.mal{border-width:4px;border-style:dashed}.jg-pf.int{border-width:4px;border-style:double;box-shadow:0 0 0 3px var(--acc2,#5CE1E6) inset}' +
  '.jg-tab{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin:.6rem 0}.jg-col{display:flex;flex-direction:column;gap:.6rem}' +
  '.jg-p{font-size:1.2rem;font-weight:700;padding:.8rem .6rem;min-height:3.6rem;border-radius:.8rem;cursor:pointer;text-align:left;overflow-wrap:anywhere;border:2px solid var(--bd,#5a4220)}' +
  '.jg-p.sel{border-width:4px;box-shadow:0 0 0 3px var(--acc,#F0A23A) inset}.jg-p.hecho{border-width:4px;border-style:solid}.jg-p.mal{border-width:4px;border-style:dashed}.jg-p:disabled{opacity:1;color:var(--tx,#fff)}';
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
function sonar(e, cual){ pararAudio(); try { vxAudio(e, cual || 'en'); } catch(x){} }
function norm(s){ return String(s).toLowerCase().replace(/\s*[\(\[].*$/, '').split(/[,;\/]/)[0].trim(); }
function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function reEsc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function poolNivel(n){ return VX.filter(function(e){ return e.nivel === n && e.es && e.en; }); }
function otrosDe(pool, e, n, filtro){
  var base = norm(e.es), vistos = {}; vistos[norm(e.es)] = 1; vistos[e.en.toLowerCase()] = 1;
  var a = shuffle(pool.filter(function(x){ return x.id !== e.id; }));
  var mism = a.filter(function(x){ return x.tipo === e.tipo; }), resto = a.filter(function(x){ return x.tipo !== e.tipo; });
  var res = [];
  mism.concat(resto).forEach(function(x){
    if (res.length >= n) return; if (filtro && !filtro(x)) return;
    var k = norm(x.es); if (vistos[k] || vistos[x.en.toLowerCase()]) return;
    if (k && base && (k.indexOf(base) >= 0 || base.indexOf(k) >= 0)) return;
    vistos[k] = 1; vistos[x.en.toLowerCase()] = 1; res.push(x);
  });
  return res;
}

/* =================== DEFINICIÓN DE LOS JUEGOS =================== */
var JUEGOS = {};
function CT(d){ return ESC() && d.cortoES ? d.cortoES : d.corto; }
function AY(d){ return ESC() && d.ayudaES ? d.ayudaES : d.ayuda; }

/* ---- Cajas de clasificación ----
   Cada tema tiene 2 o 3 «cajas» y una lista de elementos por caja. unir: cómo se dice entero lo que va en la caja correcta. */
var CAJAS = [
 {id:'inat', nivel:'A1', t:'IN · ON · AT (tiempo)', unir:'pre', cubos:['in','on','at'], items:[
   ['July','the morning','2024','summer','the evening','winter','May','the afternoon'],
   ['Monday','Friday','my birthday','Sunday morning','5th May','Christmas Day','Saturday night'],
   ["7 o'clock",'night','noon','midnight','lunchtime','6:30','dinner time']]},
 {id:'cont', nivel:'A1', t:'Contable · Incontable', unir:'solo', cubos:['Contable','Incontable'], items:[
   ['apple','book','chair','egg','banana','student','car','table','phone'],
   ['water','milk','bread','rice','money','music','coffee','sugar','cheese']]},
 {id:'aan', nivel:'A1', t:'a · an', unir:'pre', cubos:['a','an'], items:[
   ['car','house','university','uniform','user','book','dog'],
   ['apple','egg','hour','umbrella','orange','honest man','elephant']]},
 {id:'mm', nivel:'A2', t:'MUCH · MANY', unir:'pre', cubos:['many','much'], items:[
   ['apples','books','people','friends','cars','students','tomatoes','chairs'],
   ['water','money','time','milk','rice','traffic','homework','luggage']]},
 {id:'sa', nivel:'A2', t:'SOME · ANY', unir:'hueco', cubos:['some','any'], items:[
   ["I'd like ___ water.",'There is ___ milk in the fridge.','Would you like ___ tea?',"Can I have ___ bread, please?",'We have ___ eggs.'],
   ["I don't have ___ money.",'Is there ___ bread?',"She hasn't got ___ friends here.",'Do you have ___ brothers?',"There isn't ___ milk."]]},
 {id:'ww', nivel:'A2', t:'WAS · WERE', unir:'post', cubos:['was','were'], items:[
   ['I','he','she','it','my mother','the dog','Maria'],
   ['you','we','they','the dogs','my parents','Maria and Tom','the children']]},
 {id:'md', nivel:'B1', t:'MAKE · DO', unir:'pre', cubos:['make','do'], items:[
   ['a mistake','a decision','a cake','money','a noise','a phone call','an effort','breakfast','friends','a plan','an appointment','a promise'],
   ['homework','the washing-up','a favour','business','exercise','the shopping','your best','research','nothing','housework','the cooking']]},
 {id:'fs', nivel:'B1', t:'FOR · SINCE', unir:'pre', cubos:['for','since'], items:[
   ['three days','two hours','a long time','ten years','a week','ages','six months','twenty minutes'],
   ['Monday','2019','last year','I was a child','9 o\'clock','yesterday','January','we met']]},
 {id:'ing', nivel:'B1', t:'Verbo + -ING · Verbo + TO', unir:'solo', cubos:['+ -ing','+ to'], items:[
   ['enjoy','avoid','finish','mind','suggest','keep','consider','practise','miss','imagine'],
   ['want','decide','hope','plan','promise','refuse','manage','offer','afford','learn','agree','expect']]},
 {id:'st', nivel:'B2', t:'SAY · TELL', unir:'pre', cubos:['say','tell'], items:[
   ['hello','sorry','thanks','goodbye','yes','no','a few words','good night'],
   ['me','a lie','the truth','a joke','a secret','the time','a story','her']]},
 {id:'adjp', nivel:'B2', t:'Adjetivo + preposición (OF · IN · AT · WITH)', unir:'post', cubos:['of','in','at','with'], items:[
   ['afraid','proud','scared','fond','capable','tired'],
   ['interested','involved','successful','rich'],
   ['good','bad','brilliant','terrible','hopeless','surprised'],
   ['pleased','satisfied','annoyed','delighted','familiar']]},
 {id:'hs', nivel:'C1', t:'HEAVY · STRONG', unir:'pre', cubos:['heavy','strong'], items:[
   ['rain','traffic','smoker','drinker','burden','snow'],
   ['coffee','accent','wind','evidence','opinion','smell','tea']]},
 {id:'fi', nivel:'C1', t:'Formal · Informal', unir:'solo', cubos:['Formal','Informal'], items:[
   ['furthermore','nevertheless','consequently','moreover','whereas','notwithstanding','hence'],
   ['anyway','plus','kind of','sort of','by the way','mind you','to be honest']]},
 {id:'pref', nivel:'C2', t:'Prefijos negativos: IM- · IR- · IL-', unir:'prefijo', cubos:['im-','ir-','il-'], items:[
   ['possible','polite','patient','mature','perfect','probable','moral','mortal'],
   ['regular','relevant','responsible','rational','replaceable','reversible'],
   ['legal','logical','legible','literate','legitimate']]}
];


var ERR_ES = [
 ['A2','Yo soy cansado hoy.','Yo estoy cansado hoy.'],['A2','Me gusta las manzanas.','Me gustan las manzanas.'],['A2','Hay muy gente en la calle.','Hay mucha gente en la calle.'],['A2','Ayer yo voy al cine.','Ayer yo fui al cine.'],
 ['A2','Mi hermana es en casa.','Mi hermana está en casa.'],['A2','Tengo veinte años edad.','Tengo veinte años.'],['A2','Vamos a la casa de Ana mañana en.','Vamos a casa de Ana mañana.'],['A2','Ella tiene un coche roja.','Ella tiene un coche rojo.'],
 ['B1','Cuando era niño, fui a la playa cada verano.','Cuando era niño, iba a la playa cada verano.'],['B1','Yo conozco que vive aquí.','Yo sé que vive aquí.'],['B1','Hace dos años que vivo en Madrid desde.','Vivo en Madrid desde hace dos años.'],
 ['B1','Ya he ido al banco ayer.','Ya fui al banco ayer.'],['B1','Dame lo libro, por favor.','Dame el libro, por favor.'],['B1','Se lo dije a ella ayer.','Se lo dije a ella ayer.'],
 ['B1','Voy a comprar pan para me.','Voy a comprar pan para mí.'],['B1','No tengo nada de dinero.','No tengo nada de dinero.'],['B1','Les di el regalo a mis padres, y yo les quiero.','Les di el regalo a mis padres, y los quiero.'],,
 ['B2','Espero que vienes mañana.','Espero que vengas mañana.'],['B2','Si tendría dinero, viajaría.','Si tuviera dinero, viajaría.'],['B2','Me alegro que estés aquí.','Me alegro de que estés aquí.'],['B2','Dudo que es verdad.','Dudo que sea verdad.'],
 ['C1','No es rojo pero azul.','No es rojo sino azul.'],['C1','Me preocupa de que no llegue.','Me preocupa que no llegue.'],
 ['C1','Es la persona que su hijo vive en Londres.','Es la persona cuyo hijo vive en Londres.'],['C1','Pienso de que tienes razón.','Pienso que tienes razón.'],['C1','Cuanto más estudias, más aprendes mejor.','Cuanto más estudias, más aprendes.'],['C1','Se la di a ellos ayer.','Se lo di a ellos ayer.'],
 ['C1','Habían muchos invitados en la fiesta.','Había muchos invitados en la fiesta.'],['C1','Hace tres años atrás que me mudé.','Hace tres años que me mudé.'],['C1','Quisiera que me ayudas con esto.','Quisiera que me ayudaras con esto.'],['C1','Les recomiendo que lo piensan bien.','Les recomiendo que lo piensen bien.'],
 ['C2','Cuyas razones me convencen poco.','Cuyas razones me convencen poco.'],['C2','Dijo que le gustaría que vengas.','Dijo que le gustaría que vinieras.'],['C2','En cuanto lleguen, se lo diré.','En cuanto lleguen, se lo diré.'],['C2','Por mucho que lo intentas, no lo lograrás.','Por mucho que lo intentes, no lo lograrás.'],
 ['C2','Quien lo sepa, que lo diga.','Quien lo sepa, que lo diga.'],['C2','No sabía a dónde ir.','No sabía adónde ir.'],['C2','Con respecto a tu pregunta, te lo diré.','Con respecto a tu pregunta, te lo diré.'],
 ['C2','Contra más lo pienso, menos lo entiendo.','Cuanto más lo pienso, menos lo entiendo.'],['C2','Es de suponer de que vendrá.','Es de suponer que vendrá.'],['C2','Me enteré que había dimitido.','Me enteré de que había dimitido.'],['C2','Habló sobre que era necesario cambiar.','Habló de que era necesario cambiar.'],
 ['C2','Lo vi en frente de la casa.','Lo vi enfrente de la casa.'],['C2','El problema es de que nadie lo sabe.','El problema es que nadie lo sabe.'],
 ['C2','Se fue sin que nadie lo ve.','Se fue sin que nadie lo viera.'],['C2','A nivel de empresa, hay cambios.','A nivel de empresa, hay cambios.'],['C2','Detrás mío hay una silla.','Detrás de mí hay una silla.'],['C2','Había mucha gentes allí.','Había mucha gente allí.']
].filter(function(x){ return x[1] !== x[2]; });
function errEs(L){
  return ERR_ES.filter(function(x){ return x[0] === L; }).map(function(x){
    var a = x[2].split(/\s+/), b = x[1].split(/\s+/), p = 0, s2 = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) p++;
    while (s2 < a.length - p && s2 < b.length - p && a[a.length-1-s2] === b[b.length-1-s2]) s2++;
    var ini = p, fin = b.length - s2 - 1; if (fin < ini){ ini = Math.max(0, p-1); fin = Math.min(b.length-1, p); }
    return {full:x[2], mal:x[1], words:b, ini:ini, fin:fin};
  });
}
var CAJAS_ES = [
 {id:'elala', nivel:'A1', t:'EL · LA', unir:'pre', cubos:['el','la'], items:[
   ['coche','libro','día','problema','mapa','teléfono','agua','pan','café','tren'],
   ['casa','mesa','mano','foto','noche','ciudad','leche','calle','playa','radio']]},
 {id:'serestar1', nivel:'A1', t:'ES · ESTÁ', unir:'hueco', cubos:['es','está'], items:[
   ['Madrid ___ la capital de España','Mi padre ___ profesor','Hoy ___ lunes','La casa ___ grande','Ella ___ de México'],
   ['El café ___ caliente','Mi madre ___ en casa','La farmacia ___ cerca','Hoy ___ nublado','El libro ___ en la mesa']]},
 {id:'muymucho', nivel:'A1', t:'MUY · MUCHO', unir:'hueco', cubos:['muy','mucho'], items:[
   ['El café está ___ caliente','Es ___ simpático','Vivo ___ lejos','Estoy ___ cansada','Habla ___ bien'],
   ['Me gusta ___','Trabajo ___','Come ___ pan','Llueve ___','Duermo ___']]},
 {id:'porpara', nivel:'A2', t:'POR · PARA', unir:'hueco', cubos:['por','para'], items:[
   ['Gracias ___ tu ayuda','Paseo ___ el parque','Trabajo ___ la mañana','Voy a Madrid ___ el puente','Lo compré ___ diez euros'],
   ['Este regalo es ___ ti','Estudio ___ ser médico','Salimos ___ Madrid a las ocho','Necesito el informe ___ mañana','Es bueno ___ la salud']]},
 {id:'aen', nivel:'A2', t:'A · EN', unir:'hueco', cubos:['a','en'], items:[
   ['Voy ___ Madrid','Llego ___ las ocho','Vamos ___ la playa','Subimos ___ casa de Ana','Salgo ___ las seis'],
   ['Vivo ___ Madrid','Estoy ___ casa','Nos vemos ___ el cine','Trabajo ___ un hotel','Viajo ___ tren']]},
 {id:'gusta', nivel:'A2', t:'GUSTA · GUSTAN', unir:'hueco', cubos:['gusta','gustan'], items:[
   ['Me ___ el chocolate','Le ___ bailar','Nos ___ esta ciudad','¿Te ___ el café?','Me ___ viajar'],
   ['Me ___ los gatos','Le ___ las películas','Nos ___ estos zapatos','¿Te ___ las fresas?','Me ___ tus ideas']]},
 {id:'indimp', nivel:'B1', t:'PRETÉRITO · IMPERFECTO', unir:'hueco', cubos:['fui','iba'], items:[
   ['Ayer ___ al cine','El lunes ___ al médico','Anoche ___ a casa temprano','El año pasado ___ a Italia','Esta mañana ___ al mercado'],
   ['De niño ___ a la playa cada verano','Siempre ___ a pie al colegio','Cuando era joven ___ al gimnasio','Antes ___ en bici','Todos los domingos ___ a casa de mi abuela']]},
 {id:'saberconocer', nivel:'B1', t:'SABER · CONOCER', unir:'hueco', cubos:['sé','conozco'], items:[
   ['Yo ___ hablar tres idiomas','Ya ___ la respuesta','No ___ dónde vive','___ cocinar muy bien','Ya ___ la hora'],
   ['Yo ___ Sevilla','___ a tu hermano','No ___ ese restaurante','___ a mucha gente aquí','___ bien este barrio']]},
 {id:'modos', nivel:'B2', t:'INDICATIVO · SUBJUNTIVO', unir:'hueco', cubos:['viene','venga'], items:[
   ['Creo que ___ mañana','Es verdad que ___ tarde','Sé que ___ con su hermana','Pienso que ___ a las ocho','Estoy seguro de que ___ hoy'],
   ['Espero que ___ mañana','Quiero que ___ pronto','Dudo que ___ hoy','No creo que ___ solo','Es posible que ___ tarde']]},
 {id:'porparab2', nivel:'B2', t:'POR · PARA (matices)', unir:'hueco', cubos:['por','para'], items:[
   ['Lo hizo ___ amor al arte','Se fue ___ el mal tiempo','Estamos aquí ___ casualidad','Votó ___ el partido nuevo','Cambié el coche ___ una moto'],
   ['Lo hizo ___ ganar dinero','Se fue ___ buscar trabajo','Estamos aquí ___ ayudarte','Votó ___ cambiar el país','Cambié el coche ___ ahorrar']]},
 {id:'perosino', nivel:'C1', t:'PERO · SINO', unir:'hueco', cubos:['pero','sino'], items:[
   ['Quiero ir, ___ no tengo tiempo','Es caro, ___ merece la pena','Estudia mucho, ___ no aprueba','Es pequeño, ___ muy cómodo','Llegó pronto, ___ nadie lo vio'],
   ['No quiero té, ___ café','No es azul, ___ verde','No vino ella, ___ su hermano','No trabaja, ___ estudia','No lo hizo por dinero, ___ por amistad']]},
 {id:'prefneg', nivel:'C1', t:'Prefijos: IN- · IM- · DES-', unir:'prefijo', cubos:['in-','im-','des-'], items:[
   ['capaz','justo','seguro','visible','útil','activo'],
   ['posible','perfecto','paciente','probable','puro','prudente'],
   ['confiar','hacer','cubrir','orden','igual','agradable']]},
 {id:'sinosi', nivel:'C2', t:'SINO · SI NO', unir:'hueco', cubos:['sino','si no'], items:[
   ['No es rojo, ___ azul','No solo canta, ___ también baila','No quiero eso, ___ esto','Nadie, ___ él, lo sabía','No lo dijo ella, ___ él'],
   ['___ vienes, me voy','Dime ___ estás de acuerdo','___ llueve, saldremos','No sé ___ llegará a tiempo','___ estudias, no aprobarás']]},
 {id:'porque4', nivel:'C2', t:'PORQUE · POR QUÉ · PORQUÉ', unir:'hueco', cubos:['porque','por qué','porqué'], items:[
   ['No fui ___ estaba enfermo','Llegó tarde ___ perdió el tren','Lo hizo ___ quiso','Me quedé en casa ___ llovía'],
   ['¿___ no vienes?','No sé ___ lloras','Dime ___ te fuiste','¿___ lo hiciste así?'],
   ['No entiendo el ___ de tu enfado','Quiero saber el ___ de todo esto','Es el ___ de la cuestión','Explícame el ___ de tu decisión']]}
];

function temasDe(nivel){ return (ESC() ? CAJAS_ES : CAJAS).filter(function(c){ return c.nivel === nivel; }); }
function temaCfg(nivel, c){ var l = temasDe(nivel); return l.filter(function(x){ return x.id === c.tema; })[0] || l[0] || null; }
function fraseCaja(T, k, it){
  var lab = T.cubos[k].replace(/-$/, '');
  if (T.unir === 'pre') return lab + ' ' + it;
  if (T.unir === 'post') return it + ' ' + lab;
  if (T.unir === 'hueco') return it.replace('___', lab);
  if (T.unir === 'prefijo') return lab + it;
  return it + ' → ' + T.cubos[k];
}
JUEGOS.cajas = {
  cortoES:'A word or sentence appears and you put it in its box: el/la, es/está, por/para…',
  ayudaES:'Each topic has 2 or 3 boxes. A word or sentence appears and you tap the box it goes in. When you answer you hear the whole sentence, so the right form ends up sounding right to your ear without studying the rule.',
  ico:'📦', nombre:'Cajas de clasificación', corto:'Va saliendo una palabra y la metes en su caja: in/on/at, make/do, for/since…',
  ayuda:'Cada tema tiene 2 o 3 cajas. Va saliendo una palabra o expresión y tocas la caja donde va. Al responder oyes la expresión completa, para que acabe sonándote «bien» o «mal» de oído, sin estudiar la regla. Puedes usar las teclas 1, 2, 3.',
  modos:{t:'⏱ Con tiempo · 60 s', s:'🧘 Sin tiempo · 10 rondas'}, nivelTxt:'Nivel', min:1, auto:1100, cuenta:'temas', temas:true,
  pool:function(nivel){ return temasDe(nivel); },
  ronda:function(G){
    var T = G.tema; if (!T) return null;
    var k = Math.floor(Math.random() * T.cubos.length), libres = T.items[k].filter(function(x){ return !G.usadas[T.id + k + x]; });
    if (!libres.length){ k = Math.floor(Math.random() * T.cubos.length); libres = T.items[k]; }
    var it = az(libres); G.usadas[T.id + k + it] = 1;
    var frase = fraseCaja(T, k, it), hueco = T.unir === 'hueco';
    return {
      titulo:'📦 ¿A qué caja va?',
      prompt:'<div class="jg-pal">' + esc(it) + (hueco ? '' : ' <button id="jgOir" class="jg-s" aria-label="Escuchar">🔊</button>') + '</div>',
      tiles:T.cubos.map(function(c){ return {txt:c}; }), k:k,
      fallos:function(){ return []; }, fallosTxt:function(){ return [frase]; }, marcaK:'Caja correcta',
      oir:function(){ pararAudio(); hablarNavegador(hueco ? it.replace('___', '') : it, VZ(), DB.aj.vel || 1); },
      alResponder:function(){ pararAudio(); hablarNavegador(frase.replace(/\s*→.*$/, ''), VZ(), DB.aj.vel || 1); },
      fb:function(ok){ return '<b>' + (ok ? '✔ ¡Bien!' : '✖ No.') + '</b> Se dice: <b>' + esc(frase) + '</b>'; }
    };
  }
};

/* ---- Ráfaga ---- */
JUEGOS.rafaga = {
  ico:'⚡', nombre:'Ráfaga', corto:'Parejas rápidas: ¿es correcta la traducción o es una trampa?',
  ayuda:'Sale una palabra en inglés con una traducción. Mitad de las veces es correcta y mitad es una trampa (la traducción de otra palabra). Pulsa ✔ si es correcta o ✖ si es una trampa. Puedes usar las flechas del teclado (derecha = correcta, izquierda = trampa). Con el tiempo verás cómo cada vez aciertas más en un minuto.',
  modos:{t:'⏱ Con tiempo · 60 s', s:'🧘 Sin tiempo · 10 rondas'}, nivelTxt:'Nivel', min:16, auto:900, flechas:true,
  pool:function(nivel){ return poolNivel(nivel).filter(function(e){ return e.en.length <= 20 && e.es.length <= 40; }); },
  ronda:function(G){
    var libres = G.pool.filter(function(e){ return !G.usadas[e.id]; }); if (!libres.length) libres = G.pool;
    for (var t = 0; t < 20; t++){
      var e = az(libres), real = Math.random() < 0.5, falsa = null;
      if (!real){ var o = otrosDe(G.pool, e, 1); if (!o.length) continue; falsa = o[0]; }
      G.usadas[e.id] = 1;
      var mostrada = real ? e.es : falsa.es;
      return {
        titulo:'⚡ ¿Es correcta o es una trampa?',
        prompt:'<div class="jg-pal">' + esc(e.en) + ' <button id="jgOir" class="jg-s" aria-label="Escuchar">🔊</button></div><div class="jg-pal" style="font-size:1.6rem">= ' + esc(mostrada) + '</div>',
        tiles:[{txt:'✔ Correcta'}, {txt:'✖ Trampa'}], k:real ? 0 : 1,
        fallos:function(){ return [e]; }, marcaK:'Respuesta correcta',
        oir:function(){ sonar(e, 'en'); },
        fb:function(ok){ return '<b>' + (ok ? '✔ ¡Bien!' : '✖ No.') + '</b> ' + (real ? 'Era correcta: ' : 'Era una trampa. En realidad: ') + '<b>' + esc(e.en) + '</b> = ' + esc(e.es) + (real ? '' : ' (no «' + esc(falsa.es) + '»)'); }
      };
    }
    return null;
  }
};

/* ---- El Intruso ---- */
JUEGOS.intruso = {
  ico:'👽', nombre:'El Intruso', corto:'Tres palabras son del mismo tema y una no. Tócala.',
  ayuda:'Salen 4 palabras en inglés. Tres son del mismo tema (por ejemplo, comida) y una no. Toca la que no encaja. Puedes oír cada palabra con el altavoz. Al acertar o fallar verás el significado de las cuatro.',
  modos:{t:'⏱ Con tiempo · 60 s', s:'🧘 Sin tiempo · 10 rondas'}, nivelTxt:'Nivel', min:16,
  pool:function(nivel){
    var fino = VX.filter(function(e){ return e.nivel === nivel && CONCRETOS[e.cat] && e.tipo === 'n'; });
    if (fino.length >= 16 && grupos(fino) >= 3) return fino;
    return VX.filter(function(e){ return e.nivel === nivel && e.cat && !EXCL[e.cat] && VX_CATS[e.cat]; });
  },
  ronda:function(G){
    var por = {}; G.pool.forEach(function(e){ (por[e.cat] = por[e.cat] || []).push(e); });
    var cats = Object.keys(por), may = cats.filter(function(c){ return por[c].length >= 4; });
    if (!may.length || cats.length < 2) return null;
    for (var t = 0; t < 40; t++){
      var c = az(may), libres = por[c].filter(function(e){ return !G.usadas[e.id]; });
      if (libres.length < 3) libres = por[c];
      var tres = [], cp = libres.slice();
      while (tres.length < 3 && cp.length){ var x = cp.splice(Math.floor(Math.random()*cp.length), 1)[0]; if (!tres.some(function(y){ return y.en.toLowerCase() === x.en.toLowerCase(); })) tres.push(x); }
      if (tres.length < 3) continue;
      var otras = cats.filter(function(k){ return k !== c; });
      var mt = otras.filter(function(k){ return por[k].some(function(e){ return e.tipo === tres[0].tipo; }); });
      var d = az(mt.length ? mt : otras);
      var cand = por[d].filter(function(e){ return e.tipo === tres[0].tipo && !G.usadas[e.id]; });
      if (!cand.length) cand = por[d].filter(function(e){ return !G.usadas[e.id]; });
      if (!cand.length) cand = por[d];
      var intr = az(cand);
      if (tres.some(function(y){ return y.en.toLowerCase() === intr.en.toLowerCase(); })) continue;
      tres.concat([intr]).forEach(function(e){ G.usadas[e.id] = 1; });
      var ops = shuffle(tres.concat([intr]));
      return {
        titulo:'👽 ¿Cuál es el intruso?', prompt:'<p class="leyenda">Tres son del mismo tema. Toca la que no encaja.</p>',
        tiles:ops.map(function(e){ return {txt:e.en, aud:e, rev:'🇪🇸 ' + esc(e.es)}; }), k:ops.indexOf(intr),
        fallos:function(i){ return [intr, ops[i]]; },
        marcaK:'👽 Intruso',
        fb:function(ok){ return '<b>' + (ok ? '✔ ¡Correcto!' : '✖ No era esa.') + '</b> El intruso era <b>' + esc(intr.en) + '</b> (' + esc(VX_CATS[d]) + '). Las otras tres son de «' + esc(VX_CATS[c]) + '».'; }
      };
    }
    return null;
  }
};
function grupos(l){ var c = {}; l.forEach(function(e){ c[e.cat] = (c[e.cat] || 0) + 1; }); return Object.keys(c).filter(function(k){ return c[k] >= 4; }).length; }

/* ---- Hueco al vuelo ---- */
function huecoDe(e){
  if (!e.exEn) return null;
  var L = ESC() ? 'A-Za-zÁÉÍÓÚÜÑáéíóúüñ' : 'A-Za-z';
  var w = ESC() ? e.en.split(/[,;\/]/)[0].replace(/^(el|la|los|las|un|una)\s+/i, '').replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim() : e.en.replace(/^to /i, '').replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim(); if (!w) return null;
  var m = new RegExp('(^|[^' + L + '])(' + reEsc(w) + ')(?=[^' + L + ']|$)', 'i').exec(e.exEn); if (!m) return null;
  var ini = m.index + m[1].length;
  return {w:w, hallada:m[2], ant:e.exEn.slice(0, ini), pos:e.exEn.slice(ini + m[2].length)};
}
JUEGOS.hueco = {
  ico:'🧩', nombre:'Hueco al vuelo', corto:'Oyes una frase y completas la palabra que falta.',
  ayuda:'Suena una frase completa con voz natural y la ves escrita con un hueco. Toca la palabra que falta. Así repites la palabra dentro de una situación real, con su entonación. Al responder ves la frase completa y su traducción.',
  modos:{t:'⏱ Con tiempo · 60 s', s:'🧘 Sin tiempo · 10 rondas'}, nivelTxt:'Nivel', min:12, auto:2300,
  pool:function(nivel){ return poolNivel(nivel).filter(function(e){ return huecoDe(e); }); },
  ronda:function(G){
    var libres = G.pool.filter(function(e){ return !G.usadas[e.id]; }); if (libres.length < 1) libres = G.pool;
    for (var t = 0; t < 30; t++){
      var e = az(libres), h = huecoDe(e); if (!h) continue;
      var frase = e.exEn.toLowerCase();
      var dis = otrosDe(poolNivel(G.nivel), e, 3, function(x){ var w = x.en.replace(/^to /i, '').toLowerCase(); return w && !new RegExp('(^|[^a-z])' + reEsc(w) + '([^a-z]|$)').test(frase); });
      if (dis.length < 3) continue;
      G.usadas[e.id] = 1;
      var mayus = /^[A-Z]/.test(h.hallada) && h.ant.replace(/\W/g, '') === '';
      var txtDe = function(x){ var w = x === e ? h.hallada : x.en.replace(/^to /i, '').replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim(); return mayus ? cap(w) : w; };
      var ops = shuffle([e].concat(dis));
      var oir = function(){ sonar(e, 'ej'); };
      return {
        titulo:'🧩 Completa la frase',
        prompt:'<div class="botones" style="margin:.2rem 0"><button id="jgOir" class="pri">🔊 Escuchar la frase</button></div>' +
               '<div class="jg-frase">' + esc(h.ant) + '<span aria-label="hueco">______</span>' + esc(h.pos) + '</div>',
        tiles:ops.map(function(x){ return {txt:txtDe(x), aud:null, rev:(ESC() ? '🇬🇧 ' : '🇪🇸 ') + esc(x.es)}; }), k:ops.indexOf(e),
        fallos:function(){ return [e]; }, marcaK:'✔ Era esta',
        oir:oir, alMostrar:oir, alResponder:oir,
        fb:function(ok){ return '<b>' + (ok ? '✔ ¡Correcto!' : '✖ No era esa.') + '</b><br>' + esc(h.ant) + '<b>' + esc(h.hallada) + '</b>' + esc(h.pos) + '<br><span class="leyenda">🇪🇸 ' + esc(e.exEs || '') + '</span>'; }
      };
    }
    return null;
  }
};

/* ---- Sube la Torre ---- */
JUEGOS.torre = {
  ico:'🏔️', nombre:'Sube la Torre', corto:'Tres vidas. Cada 4 aciertos seguidos subes una planta (A1 → C2).',
  ayuda:'Empiezas en la planta que elijas y tienes 3 vidas. Cada vez que aciertas 4 seguidas subes a la planta siguiente (A1, A2, B1, B2, C1, C2). Cada fallo te quita una vida. Unas veces ves la palabra en inglés y otras solo la oyes. Elige su significado en español. Tu marca es el número de aciertos y la planta a la que llegas.',
  modos:null, modoFijo:'v', reglas:'❤️ ❤️ ❤️ · 4 aciertos seguidos = subes una planta · cada fallo quita una vida.', nivelTxt:'Planta de salida', min:16, auto:1200, vidas:3, porPlanta:4,
  pool:function(nivel){ return poolNivel(nivel); },
  ronda:function(G){
    var pool = poolNivel(NIVELES[G.pl]); if (pool.length < 8) return null;
    var libres = pool.filter(function(e){ return !G.usadas[e.id]; }); if (!libres.length) libres = pool;
    var e = az(libres); G.usadas[e.id] = 1;
    var dis = otrosDe(pool, e, 3); if (dis.length < 3) return null;
    var ops = shuffle([e].concat(dis)), oyendo = Math.random() < 0.4;
    var oir = function(){ sonar(e, 'en'); };
    return {
      titulo:oyendo ? '🎧 Escucha y elige el significado' : '🇬🇧 ¿Qué significa?',
      prompt:oyendo ? '<div class="botones" style="margin:.2rem 0"><button id="jgOir" class="pri">🔊 Escuchar otra vez</button></div>'
                    : '<div class="jg-pal">' + esc(e.en) + ' <button id="jgOir" class="jg-s" aria-label="Escuchar">🔊</button></div>',
      tiles:ops.map(function(x){ return {txt:x.es, aud:null, rev:'🇬🇧 ' + esc(x.en)}; }), k:ops.indexOf(e),
      fallos:function(){ return [e]; }, marcaK:'✔ Era esta',
      oir:oir, alMostrar:oyendo ? oir : null, alResponder:oyendo ? null : oir,
      fb:function(ok){ return '<b>' + (ok ? '✔ ¡Correcto!' : '✖ No era esa.') + '</b> <b>' + esc(e.en) + '</b> = ' + esc(e.es) + (e.exEn ? '<br><span class="leyenda">' + esc(e.exEn) + ' — ' + esc(e.exEs || '') + '</span>' : ''); }
    };
  }
};
/* ---- El Cirujano ---- */
JUEGOS.cirujano = {
  ico:'🕵️', nombre:'El Cirujano', corto:'Una frase tiene un error típico. Toca la palabra culpable.',
  ayuda:'Sale una frase en inglés con un único error de gramática (de los que cometen casi todos los estudiantes). Toca la palabra que está mal. Al responder oyes la frase correcta.',
  modos:{t:'⏱ Con tiempo · 60 s', s:'🧘 Sin tiempo · 10 rondas'}, nivelTxt:'Nivel', min:12, auto:2300, cuenta:'frases',
  pool:function(nivel){ var b = window.errorGram ? errorGram(nivel) : []; return ESC() ? b.concat(errEs(nivel)) : b; },
  ronda:function(G){
    var libres = G.pool.filter(function(x){ return !G.usadas[x.mal]; }); if (!libres.length) libres = G.pool; if (!libres.length) return null;
    var x = az(libres); G.usadas[x.mal] = 1;
    var oir = function(){ pararAudio(); hablarNavegador(x.full, VZ(), DB.aj.vel || 1); };
    return {
      titulo:'🕵️ Caza la trampa', inline:true,
      prompt:'<p class="leyenda">Esta frase tiene un error de gramática. Toca la palabra culpable.</p>',
      tiles:x.words.map(function(w){ return {txt:w.replace(/[.,;:!?]+$/, '')}; }),
      esOk:function(i){ return i >= x.ini && i <= x.fin; },
      fallos:function(){ return []; }, fallosTxt:function(){ return [x.full]; },
      alResponder:oir,
      fb:function(ok){ return '<b>' + (ok ? '✔ ¡Lo pillaste!' : '✖ El error estaba en la palabra marcada con 🎯.') + '</b><br>Frase correcta: <b>' + esc(x.full) + '</b>'; }
    };
  }
};

/* ---- Tablero relámpago ---- */
JUEGOS.tablero = {
  ico:'🔗', nombre:'Tablero relámpago', corto:'Une 5 parejas en 3 rondas: leyendo, oyendo y mezclando. Gana el menor tiempo.',
  ayuda:'Cinco palabras, tres rondas. Ronda 1: une cada palabra en inglés con su significado. Ronda 2: pulsa 🔊, oye la palabra en inglés y únela con su significado en español. Ronda 3: oyes la palabra y la unes con el inglés escrito. Cada error suma 2 segundos. Gana el tiempo más bajo.',
  modos:null, modoFijo:'c', unidad:' s', menor:true, nivelTxt:'Nivel', min:12,
  reglas:'Cada error suma 2 segundos. Gana el tiempo más bajo.',
  pool:function(nivel){ return poolNivel(nivel).filter(function(e){ return e.en.length <= 16 && e.es.length <= 30; }); },
  custom:function(nivel){ empezarTablero(nivel); }
};
function eligeCinco(pool){
  var res = [], vistos = {};
  shuffle(pool.slice()).forEach(function(e){ if (res.length >= 5) return; var k = norm(e.es), w = e.en.toLowerCase(); if (vistos[k] || vistos[w]) return; vistos[k] = 1; vistos[w] = 1; res.push(e); });
  return res;
}
function empezarTablero(nivel){
  css(); pararAudio(); parar();
  var d = JUEGOS.tablero, ws = eligeCinco(d.pool(nivel)); if (ws.length < 5) return;
  G = {id:'tablero', def:d, nivel:nivel, modo:'c', ws:ws, ronda:0, err:0, fallos:[], fallosTxt:[], fin:false, t0:Date.now(), tmr:null, aut:null, sel:null, hechos:0, bloq:false};
  G.tmr = setInterval(function(){ if (!G || G.fin) return; var q = $('#jgReloj'); if (q) q.textContent = '⏱ ' + ((Date.now() - G.t0) / 1000).toFixed(1) + ' s'; }, 100);
  pintaTablero();
}
function pintaTablero(){
  var R = G.ronda, cfg = [
    {l:'en', r:'es', txt:'Une cada palabra en inglés con su significado en español.'},
    {l:'au', r:'es', txt:'Pulsa 🔊, oye la palabra y únela con su significado en español.'},
    {l:'au', r:'en', txt:'Pulsa 🔊, oye la palabra y únela con la palabra escrita en inglés.'}][R];
  var L = shuffle(G.ws.slice()), Rr = shuffle(G.ws.slice()); G.sel = null; G.hechos = 0; G.bloq = false;
  function txt(e, tipo, i){ return tipo === 'en' ? e.en : tipo === 'es' ? e.es : '🔊 Oír ' + (i + 1); }
  function tile(e, lado, tipo, i){ var t = txt(e, tipo, i); return '<button class="jg-p" data-lado="' + lado + '" data-id="' + esc(e.id) + '" data-txt="' + esc(t) + '">' + esc(t) + '</button>'; }
  vista().innerHTML =
    '<div class="card"><div class="jg-top"><b id="jgReloj">⏱ ' + ((Date.now() - G.t0) / 1000).toFixed(1) + ' s</b><span>Ronda <b>' + (R + 1) + '</b> de 3</span><span>Errores: <b id="jgErr">' + G.err + '</b></span><button id="jgSalir">✖ Salir</button></div>' +
    '<h2>🔗 Une las parejas</h2><p class="leyenda">' + cfg.txt + ' Toca una de cada columna.</p>' +
    '<div class="jg-tab"><div class="jg-col">' + L.map(function(e, i){ return tile(e, 'L', cfg.l, i); }).join('') + '</div><div class="jg-col">' + Rr.map(function(e, i){ return tile(e, 'R', cfg.r, i); }).join('') + '</div></div>' +
    '<div id="jgFb" aria-live="polite"></div></div>';
  $('#jgSalir').onclick = function(){ parar(); pararAudio(); G = null; menuJuego('tablero'); };
  function pon(x, m){ x.textContent = m + x.dataset.txt; }
  function ent(b){ return G.ws.filter(function(e){ return e.id === b.dataset.id; })[0]; }
  document.querySelectorAll('.jg-p').forEach(function(b){ b.onclick = function(){
    if (!G || G.fin || G.bloq || b.classList.contains('hecho')) return;
    var lado = b.dataset.lado;
    if (lado === 'L' && cfg.l === 'au') sonar(ent(b));
    if (!G.sel || G.sel.dataset.lado === lado){
      if (G.sel){ G.sel.classList.remove('sel'); pon(G.sel, ''); }
      G.sel = b; b.classList.add('sel'); pon(b, '◉ '); return;
    }
    var a = G.sel; G.sel = null; a.classList.remove('sel'); pon(a, '');
    if (a.dataset.id === b.dataset.id){
      [a, b].forEach(function(x){ x.classList.add('hecho'); x.disabled = true; pon(x, '✔ '); });
      G.hechos++; if (G.hechos >= 5) finRondaTablero();
    } else {
      G.err++; var q = $('#jgErr'); if (q) q.textContent = G.err;
      var izq = ent(a.dataset.lado === 'L' ? a : b);
      marcarFallo(izq); if (!G.fallos.some(function(f){ return f.id === izq.id; })) G.fallos.push(izq); guardar();
      G.bloq = true; [a, b].forEach(function(x){ x.classList.add('mal'); pon(x, '✖ '); });
      setTimeout(function(){ if (!G || G.fin || G.ronda !== R) return; [a, b].forEach(function(x){ x.classList.remove('mal'); pon(x, ''); }); G.bloq = false; }, 650);
    }
  }; });
}
function finRondaTablero(){
  if (G.ronda < 2){
    G.bloq = true; var f = $('#jgFb'); if (f) f.innerHTML = '<div class="jg-fb bien"><b>✔ Ronda ' + (G.ronda + 1) + ' completada</b></div>';
    G.aut = setTimeout(function(){ if (!G || G.fin) return; G.ronda++; pintaTablero(); }, 900);
  } else finTablero();
}
function finTablero(){
  if (!G || G.fin) return; parar(); pararAudio();
  var seg = (Date.now() - G.t0) / 1000, pen = G.err * 2, total = Math.round((seg + pen) * 10) / 10;
  var key = 'tablero|' + G.nivel + '|c', rec = JG().rec, prev = rec[key], nuevo = !prev || total < prev.best;
  if (nuevo) rec[key] = {best:total, f:hoy(), menor:1};
  JG().n++; guardar();
  var falla = G.fallos.map(function(e){ return '<li><b>' + esc(e.en) + '</b> — ' + esc(e.es) + ' <button class="jg-s" data-f="' + esc(e.id) + '" aria-label="Escuchar ' + esc(e.en) + '">🔊</button></li>'; }).join('');
  var niv = G.nivel;
  vista().innerHTML =
    '<div class="card"><h2>🔗 Tablero relámpago · ' + niv + '</h2>' +
    '<div class="jg-grande">' + total.toFixed(1) + ' s</div><p>' + seg.toFixed(1) + ' s de juego + ' + pen + ' s por ' + G.err + ' error' + (G.err === 1 ? '' : 'es') + '</p>' +
    (nuevo ? '<div class="jg-fb bien"><b>🏆 ¡Nuevo récord!</b>' + (prev ? ' Antes: ' + prev.best.toFixed(1) + ' s.' : '') + '</div>' : '<p class="leyenda">Tu mejor tiempo: <b>' + rec[key].best.toFixed(1) + ' s</b>.</p>') +
    (G.fallos.length ? '<h3>Para repasar (ya están en tu repaso)</h3><ul class="jg-lista">' + falla + '</ul>' : '<p>🌟 Sin errores.</p>') +
    '<div class="botones"><button class="pri" id="jgOtra">Jugar otra vez ▶</button><button id="jgCamb">Cambiar nivel</button><button id="jgJ">◀ Juegos</button></div></div>';
  document.querySelectorAll('[data-f]').forEach(function(b){ b.onclick = function(){ var e = VX.find(function(x){ return x.id === b.dataset.f; }); if (e) sonar(e); }; });
  $('#jgOtra').onclick = function(){ empezarTablero(niv); }; $('#jgCamb').onclick = function(){ menuJuego('tablero'); }; $('#jgJ').onclick = verJuegos;
}
/* ---- Pares mínimos: Oído de francotirador ---- */

var PARES_ES = [
 ['A1','pero','but','perro','dog'],['A1','caro','expensive','carro','cart'],['A1','pena','pity','peña','rock; group'],['A1','cana','grey hair','caña','reed; small beer'],
 ['A1','mesa','table','misa','mass'],['A1','casa','house','cosa','thing'],['A1','pelo','hair','palo','stick'],['A1','sal','salt','sol','sun'],
 ['A1','tos','cough','dos','two'],['A1','gato','cat','pato','duck'],['A1','rata','rat','lata','tin can'],['A1','ropa','clothes','rosa','rose'],
 ['A1','tía','aunt','día','day'],['A1','mono','monkey','moño','bun'],['A1','para','for','pera','pear'],['A1','queso','cheese','beso','kiss'],
 ['A2','foca','seal','boca','mouth'],['A2','canto','I sing','campo','countryside'],['A2','cuento','story','cuenta','bill'],['A2','peso','weight','beso','kiss'],
 ['A2','poder','to be able','poner','to put'],['A2','hablo','I speak','habló','he spoke'],['A2','esta','this','está','is'],['A2','papa','potato','papá','dad'],
 ['A2','tomo','I take','tomó','he took'],['A2','cara','face','cada','each'],['A2','vaso','glass','paso','step'],
 ['B1','canto','I sing','cantó','he sang'],['B1','miro','I look','miró','he looked'],['B1','compro','I buy','compró','he bought'],['B1','llego','I arrive','llegó','he arrived'],
 ['B1','trabajo','work','trabajó','he worked'],['B1','termino','I finish','terminó','he finished'],['B1','paro','I stop','paró','he stopped'],['B1','salto','jump','saltó','he jumped'],
 ['B1','sábana','sheet','sabana','savannah'],['B1','práctica','practice','practica','he practises'],['B1','pago','payment','pagó','he paid'],['B1','espero','I wait','esperó','he waited'],
 ['B2','célebre','famous','celebré','I celebrated'],['B2','ánimo','spirit','animó','he cheered up'],['B2','práctico','practical','practico','I practise'],['B2','depósito','tank','deposito','I deposit'],
 ['B2','público','public','publico','I publish'],['B2','tránsito','traffic','transito','I pass through'],['B2','término','term','terminó','he finished'],['B2','límite','limit','limité','I limited'],
 ['B2','título','title','titulé','I titled'],['B2','número','number','numeré','I numbered'],['B2','médico','doctor','medico','I measure'],['B2','hábito','habit','habito','I live in'],
 ['C1','estímulo','stimulus','estimulo','I stimulate'],['C1','cálculo','calculation','calculo','I calculate'],['C1','crítica','criticism','critica','he criticises'],['C1','diálogo','dialogue','dialogó','he talked'],
 ['C1','cantara','he sang (subj.)','cantará','he will sing'],['C1','hablara','he spoke (subj.)','hablará','he will speak'],['C1','comiera','he ate (subj.)','comerá','he will eat'],['C1','viviera','he lived (subj.)','vivirá','he will live'],
 ['C1','sabía','he knew','sabia','wise'],['C1','hacia','towards','hacía','he did'],['C1','pelícano','pelican','película','film'],['C1','secretaria','secretary','secretaría','secretariat'],
 ['C2','continuo','continuous','continúo','I continue'],['C2','continuó','he continued','continuo','continuous'],
 ['C2','hablé','I spoke','hable','speak (subj.)'],['C2','cambié','I changed','cambie','change (subj.)'],['C2','miré','I looked','mire','look (subj.)'],['C2','jugó','he played','jugo','juice'],
 ['C2','bebé','baby','bebe','he drinks'],['C2','mamá','mum','mama','he breastfeeds'],['C2','baño','bathroom','bañó','he bathed'],['C2','paso','step','pasó','he passed'],
 ['C2','dimitió','he resigned','dimito','I resign'],['C2','amó','he loved','amo','I love']
];

var PARES = [
 ['A1','ship','barco','sheep','oveja'],['A1','live','vivir','leave','irse'],['A1','full','lleno','fool','tonto'],['A1','bad','malo','bed','cama'],
 ['A1','cat','gato','cut','cortar'],['A1','hat','sombrero','hot','caliente'],['A1','pen','bolígrafo','pan','sartén'],['A1','sit','sentarse','seat','asiento'],
 ['A1','bit','trozo','beat','golpear'],['A1','fill','llenar','feel','sentir'],['A1','walk','caminar','work','trabajar'],['A1','chicken','pollo','kitchen','cocina'],
 ['A1','three','tres','tree','árbol'],['A1','pull','tirar','pool','piscina'],['A1','look','mirar','luck','suerte'],['A1','cap','gorra','cup','taza'],
 ['A1','back','espalda','bag','bolsa'],['A1','this','este','these','estos'],
 ['A2','beach','playa','peach','melocotón'],['A2','choose','elegir','shoes','zapatos'],['A2','cheap','barato','chip','patata frita'],['A2','heat','calor','hit','golpear'],
 ['A2','meat','carne','mat','alfombrilla'],['A2','sink','hundir','think','pensar'],['A2','thank','agradecer','tank','depósito'],['A2','day','día','they','ellos'],
 ['A2','woman','mujer','women','mujeres'],['A2','rice','arroz','rise','subir'],['A2','price','precio','prize','premio'],['A2','coat','abrigo','caught','atrapó'],
 ['A2','world','mundo','word','palabra'],['A2','light','luz','right','derecha'],['A2','long','largo','wrong','equivocado'],['A2','thought','pensó','taught','enseñó'],
 ['B1','bought','compró','boat','barco'],['B1','law','ley','low','bajo'],['B1','beer','cerveza','bear','oso'],['B1','hear','oír','hair','pelo'],
 ['B1','ear','oreja','air','aire'],['B1','though','aunque','dough','masa'],['B1','breath','aliento','breathe','respirar'],['B1','loose','flojo','lose','perder'],
 ['B1','advice','consejo','advise','aconsejar'],['B1','sheet','sábana','seat','asiento'],['B1','dead','muerto','dad','papá'],['B1','pepper','pimienta','paper','papel'],
 ['B1','bet','apuesta','bat','murciélago'],['B1','mouth','boca','mouse','ratón'],['B1','bath','baño','bathe','bañarse'],
 ['B2','accept','aceptar','except','excepto'],['B2','affect','afectar','effect','efecto'],['B2','dessert','postre','desert','desierto'],['B2','quiet','tranquilo','quite','bastante'],
 ['B2','later','más tarde','latter','último'],['B2','conscience','conciencia','conscious','consciente'],['B2','wary','cauteloso','weary','cansado'],['B2','sword','espada','sort','tipo'],
 ['B2','thread','hilo','threat','amenaza'],['B2','cattle','ganado','kettle','hervidor'],['B2','dairy','lácteos','diary','diario'],['B2','wander','vagar','wonder','preguntarse'],
 ['B2','sheer','puro','share','compartir'],['B2','loath','reacio','loathe','odiar'],['B2','personal','personal (privado)','personnel','plantilla'],
 ['C1','proceed','proceder','precede','preceder'],['C1','ensure','asegurarse','insure','asegurar (póliza)'],['C1','elicit','provocar','illicit','ilícito'],['C1','eminent','eminente','imminent','inminente'],
 ['C1','adverse','adverso','averse','reacio'],['C1','prescribe','recetar','proscribe','proscribir'],['C1','ingenious','ingenioso','ingenuous','ingenuo'],['C1','allusion','alusión','illusion','ilusión'],
 ['C1','detract','restar','distract','distraer'],['C1','sceptic','escéptico','septic','séptico'],['C1','emerge','emerger','immerse','sumergir'],['C1','envelop','envolver','envelope','sobre'],
 ['C1','comprise','comprender (constar de)','compromise','ceder'],
 ['C2','liable','responsable','libel','difamación'],['C2','ascetic','asceta','aesthetic','estético'],['C2','militate','militar (en contra)','mitigate','mitigar'],['C2','perspective','perspectiva','prospective','futuro'],
 ['C2','continual','repetido','continuous','ininterrumpido'],['C2','definite','definido','definitive','definitivo'],['C2','collision','colisión','collusion','confabulación'],['C2','fortuitous','fortuito','fortunate','afortunado'],
 ['C2','abjure','abjurar','adjure','exhortar']
];
function dosPares(a, b){
  if (!G) return; clearTimeout(G.pT); pararAudio();
  var v = (DB.aj.vel || 1) * 0.85;
  hablarNavegador(a, VZ(), v);
  G.pT = setTimeout(function(){ if (G && !G.fin){ pararAudio(); hablarNavegador(b, VZ(), v); } }, 1600);
}
JUEGOS.pares = {
  cortoES:'You hear a word and choose which of two almost identical words it was: pero / perro.',
  ayudaES:'A Spanish word plays and you see two words that sound almost the same (for example pero and perro). Tap the one you heard. You can listen again as many times as you like. When you answer you hear both in a row to notice the difference and you see what each one means. With the browser voice some pairs sound very alike: that is normal, it is ear training.',
  ico:'🎯', nombre:'Oído de francotirador', corto:'Oyes una palabra y eliges cuál de las dos, casi iguales, era: ship / sheep.',
  ayuda:'Suena una palabra en inglés y ves dos palabras que suenan casi igual (por ejemplo ship y sheep). Toca la que has oído. Puedes volver a escucharla las veces que quieras. Al responder oyes las dos seguidas para notar la diferencia y ves lo que significa cada una. Con la voz del navegador algunas parejas suenan muy parecidas: es normal, es entrenamiento de oído. Puedes usar las teclas 1 y 2.',
  modos:{t:'⏱ Con tiempo · 60 s', s:'🧘 Sin tiempo · 10 rondas'}, nivelTxt:'Nivel', min:6, manual:1, cuenta:'parejas',
  pool:function(nivel){ return (ESC() ? PARES_ES : PARES).filter(function(p){ return p[0] === nivel; }); },
  ronda:function(G){
    var libres = G.pool.filter(function(p){ return !G.usadas[p[1]]; }); if (!libres.length) libres = G.pool;
    var p = az(libres); G.usadas[p[1]] = 1;
    var w = [{en:p[1], es:p[2]}, {en:p[3], es:p[4]}], ops = shuffle(w.slice()), tg = w[Math.random() < 0.5 ? 0 : 1], otro = tg === w[0] ? w[1] : w[0];
    var oir = function(){ pararAudio(); hablarNavegador(tg.en, VZ(), DB.aj.vel || 1); };
    return {
      titulo:'🎯 ¿Cuál has oído?',
      prompt:'<div class="botones" style="margin:.2rem 0"><button id="jgOir" class="pri">🔊 Escuchar otra vez</button></div>',
      tiles:ops.map(function(x){ return {txt:x.en, aud:null, rev:'🇪🇸 ' + esc(x.es)}; }), k:ops.indexOf(tg),
      fallos:function(){ return []; }, fallosTxt:function(){ return [tg.en + ' / ' + otro.en]; }, marcaK:'🎯 Era esta',
      oir:oir, alMostrar:oir,
      alResponder:function(){ dosPares(tg.en, otro.en); },
      alFb:function(){
        var a = $('#jgPa'), b = $('#jgPb'), c = $('#jgPc');
        if (a) a.onclick = function(){ clearTimeout(G && G.pT); pararAudio(); hablarNavegador(tg.en, VZ(), (DB.aj.vel || 1) * 0.85); };
        if (b) b.onclick = function(){ clearTimeout(G && G.pT); pararAudio(); hablarNavegador(otro.en, VZ(), (DB.aj.vel || 1) * 0.85); };
        if (c) c.onclick = function(){ dosPares(tg.en, otro.en); };
      },
      fb:function(ok){ return '<b>' + (ok ? '✔ ¡Bien oído!' : '✖ No era esa.') + '</b> Sonaba: <b>' + esc(tg.en) + '</b> (' + esc(tg.es) + '). La otra: <b>' + esc(otro.en) + '</b> (' + esc(otro.es) + ').' +
        '<div class="botones" style="margin:.6rem 0 0"><button id="jgPa" class="jg-s2">🔊 ' + esc(tg.en) + '</button><button id="jgPb" class="jg-s2">🔊 ' + esc(otro.en) + '</button><button id="jgPc" class="jg-s2">🔊 Las dos, despacio</button></div>'; }
    };
  }
};

var ORDEN = ['rafaga', 'intruso', 'hueco', 'torre', 'tablero', 'cirujano', 'cajas', 'pares'];

/* =================== PORTADA DE JUEGOS =================== */
function mejorDe(id){
  var rec = JG().rec, m = 0, menor = JUEGOS[id].menor;
  Object.keys(rec).forEach(function(k){ if (k.indexOf(id + '|') !== 0) return; var b = rec[k].best; if (!m || (menor ? b < m : b > m)) m = b; });
  return m;
}
function verJuegos(){
  css(); pararAudio(); parar(); G = null; run = null; vxSes = null;
  var cur = curados(), pend = porCurar();
  var lista = cur.slice(0, 12).map(function(e){ return '<li>🏆 <b>' + esc(e.en) + '</b> — ' + esc(e.es) + '</li>'; }).join('');
  vista().innerHTML =
    '<div class="botones" style="margin:0 0 .9rem"><button id="jgAtras">◀ Inicio</button></div>' +
    '<div class="card"><h2>🎮 Juegos ' + ayudaI('Juegos', 'Opcionales y rápidos. No cuentan en tus módulos. Lo que falles vuelve a tu repaso.') + '</h2>' +
    '<p class="leyenda">Juegos opcionales de aprendizaje</p></div>' +
    '<div class="card"><h2>🏆 Errores curados ' + ayudaI('Errores curados', 'Palabras que fallabas y ya has acertado 3 veces seguidas.') + '</h2>' +
    '<p><b style="font-size:1.6rem">' + cur.length + '</b> curados · ' + pend.length + ' por curar</p>' +
    (cur.length ? '<ul class="jg-lista">' + lista + '</ul>' : '<p class="leyenda">Aún no hay ninguno. Cuando falles una palabra y la aciertes 3 veces seguidas en tu repaso, aparecerá aquí.</p>') + '</div>' +
    '<div class="card"><h2>Elige un juego</h2><div class="modgrid">' +
    ORDEN.map(function(id){ var d = JUEGOS[id], m = mejorDe(id); return '<div class="mod" data-jg="' + id + '" tabindex="0" role="button"><b>' + d.ico + ' ' + d.nombre + '</b><small>' + CT(d) + (m ? ' · mejor marca: ' + m + (d.unidad || '') : '') + '</small></div>'; }).join('') +
    '</div></div>';
  $('#jgAtras').onclick = irInicio;
  document.querySelectorAll('[data-jg]').forEach(function(d){ var id = d.dataset.jg; d.onclick = function(){ menuJuego(id); }; d.onkeydown = function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); menuJuego(id); } }; });
}
function clave(id, c, d){ var T = d && d.temas ? temaCfg(c.nivel, c) : null; return id + '|' + c.nivel + (T ? ':' + T.id : '') + '|' + c.modo; }
function parar(){ if (G){ G.fin = true; clearInterval(G.tmr); clearTimeout(G.aut); } }

/* =================== MENÚ DE CADA JUEGO =================== */
function menuJuego(id){
  css(); pararAudio(); parar(); G = null;
  var d = JUEGOS[id], c = JG().cfg[id] = JG().cfg[id] || {nivel:'A1', modo:d.modos ? 't' : (d.modoFijo || 'v')};
  if (!d.modos) c.modo = d.modoFijo || 'v';
  var pool = d.pool(c.nivel), r = JG().rec[clave(id, c, d)], Tm = d.temas ? temaCfg(c.nivel, c) : null;
  vista().innerHTML =
    '<div class="botones" style="margin:0 0 .9rem"><button id="jgAtras">◀ Juegos</button></div>' +
    '<div class="card"><h2>' + d.ico + ' ' + d.nombre + ' ' + ayudaI(d.nombre, AY(d)) + '</h2><p>' + esc(CT(d)) + '</p>' +
    '<h3>' + d.nivelTxt + '</h3><div class="jg-chips">' + NIVELES.map(function(n){ return '<button class="jg-chip" data-n="' + n + '" aria-pressed="' + (n === c.nivel) + '">' + (n === c.nivel ? '✔ ' : '') + n + '</button>'; }).join('') + '</div>' +
    (d.temas ? '<h3>Tema</h3><div class="jg-chips">' + temasDe(c.nivel).map(function(x){ var sel = Tm && x.id === Tm.id; return '<button class="jg-chip" data-t="' + x.id + '" aria-pressed="' + !!sel + '">' + (sel ? '✔ ' : '') + esc(x.t) + '</button>'; }).join('') + '</div>' : '') +
    (d.modos ? '<h3>Modo</h3><div class="jg-chips">' + Object.keys(d.modos).map(function(m){ return '<button class="jg-chip" data-m="' + m + '" aria-pressed="' + (c.modo === m) + '">' + (c.modo === m ? '✔ ' : '') + d.modos[m] + '</button>'; }).join('') + '</div>' : '<p class="leyenda">' + esc(d.reglas || '') + '</p>') +
    '<p class="leyenda">' + (d.temas ? 'Elige el tema que quieres practicar. ' : pool.length + ' ' + (d.cuenta || 'palabras') + ' en este nivel. ') + (r ? 'Tu mejor marca aquí: <b>' + r.best + (d.unidad || '') + '</b>.' : 'Todavía no tienes marca en este nivel' + (d.modos ? ' y modo' : '') + '.') + '</p>' +
    '<div class="botones"><button class="pri" id="jgEmp"' + ((d.temas ? !Tm : pool.length < d.min) ? ' disabled' : '') + '>Empezar ▶</button></div></div>';
  $('#jgAtras').onclick = verJuegos;
  document.querySelectorAll('[data-n]').forEach(function(b){ b.onclick = function(){ c.nivel = b.dataset.n; guardar(); menuJuego(id); }; });
  document.querySelectorAll('[data-m]').forEach(function(b){ b.onclick = function(){ c.modo = b.dataset.m; guardar(); menuJuego(id); }; });
  document.querySelectorAll('[data-t]').forEach(function(b){ b.onclick = function(){ c.tema = b.dataset.t; guardar(); menuJuego(id); }; });
  $('#jgEmp').onclick = function(){ empezar(id, c.nivel, c.modo); };
}

/* =================== MOTOR DE PARTIDA =================== */
function empezar(id, nivel, modo){
  css(); pararAudio(); parar();
  var d = JUEGOS[id];
  if (d.custom) return d.custom(nivel);
  G = {id:id, def:d, nivel:nivel, modo:modo, pool:d.pool(nivel), pl:NIVELES.indexOf(nivel), plMax:NIVELES.indexOf(nivel),
       tema:d.temas ? temaCfg(nivel, JG().cfg[id] || {}) : null, ac:0, n:0, racha:0, mejorRacha:0, rachaPl:0, vidas:d.vidas || 0, fallos:[], fallosTxt:[], usadas:{}, clave:'', t:60000, pausa:false, resp:false, fin:false, r:null, tmr:null, aut:null, subida:''};
  G.clave = clave(id, {nivel:nivel, modo:modo, tema:G.tema && G.tema.id}, d);
  pintaRonda();
  if (modo === 't'){
    G.tmr = setInterval(function(){
      if (!G || G.fin) return;
      if (G.pausa) return;
      G.t -= 100; var seg = Math.max(0, Math.ceil(G.t / 1000));
      var rj = $('#jgReloj'); if (rj) rj.textContent = '⏱ ' + seg + ' s' + (seg <= 10 ? ' ⚠' : '');
      var br = $('#jgBar'); if (br) br.style.width = Math.max(0, G.t / 600) + '%';
      if (G.t <= 0) fin();
    }, 100);
  }
}
function vidasTxt(){ var s = ''; for (var i = 0; i < G.def.vidas; i++) s += i < G.vidas ? '❤️' : '🖤'; return s + ' ' + G.vidas + '/' + G.def.vidas; }
function pintaRonda(){
  var d = G.def, r = G.r = d.ronda(G);
  if (!r){ parar(); vista().innerHTML = '<div class="card"><p>No hay suficientes palabras en este nivel para jugar.</p><div class="botones"><button id="jgAtras">◀ Juegos</button></div></div>'; $('#jgAtras').onclick = function(){ menuJuego(G.id); }; return; }
  G.resp = false; G.n++;
  var timed = G.modo === 't', vidas = G.modo === 'v';
  var izq = timed ? '<b id="jgReloj">⏱ ' + Math.max(0, Math.ceil(G.t / 1000)) + ' s</b>' : vidas ? '<b id="jgVidas">' + vidasTxt() + '</b>' : 'Ronda <b>' + G.n + '</b> de 10';
  vista().innerHTML =
    '<div class="card"><div class="jg-top"><span>' + izq + '</span>' +
    (vidas ? '<span>🏔️ Planta <b id="jgPl">' + NIVELES[G.pl] + '</b></span>' : '') +
    '<span>Aciertos: <b id="jgAc">' + G.ac + '</b></span><span id="jgRacha">' + (G.racha >= 2 ? '🔥 Racha ' + G.racha : '') + '</span>' +
    '<button id="jgSalir">✖ Salir</button></div>' +
    (timed ? '<div class="jg-barra" aria-hidden="true"><i id="jgBar" style="width:' + Math.max(0, G.t / 600) + '%"></i></div>' : '') +
    '<h2>' + r.titulo + '</h2>' + r.prompt +
    (r.inline ? '<div class="jg-fr">' + r.tiles.map(function(t, i){ return '<button class="jg-pf jg-w" id="jgT' + i + '" data-i="' + i + '" data-txt="' + esc(t.txt) + '">' + esc(t.txt) + '</button>'; }).join('') + '</div>'
              : '<div class="jg-grid">' + r.tiles.map(function(t, i){
      return '<div class="jg-t' + (t.aud ? '' : ' noaud') + '" id="jgT' + i + '"><button class="jg-w" data-i="' + i + '"><span class="leyenda">' + (i + 1) + '</span> ' + esc(t.txt) + '</button>' +
             (t.aud ? '<button class="jg-s" data-s="' + i + '" aria-label="Escuchar ' + esc(t.txt) + '">🔊</button>' : '') + '</div>';
    }).join('') + '</div>') +
    '<div id="jgFb" aria-live="polite"></div><div class="botones" id="jgPie"></div></div>';
  $('#jgSalir').onclick = function(){ var id = G.id; parar(); pararAudio(); G = null; menuJuego(id); };
  document.querySelectorAll('.jg-w').forEach(function(b){ b.onclick = function(){ responder(+b.dataset.i); }; });
  document.querySelectorAll('.jg-s[data-s]').forEach(function(b){ b.onclick = function(ev){ ev.stopPropagation(); sonar(r.tiles[+b.dataset.s].aud); }; });
  var bo = $('#jgOir'); if (bo && r.oir) bo.onclick = function(){ pararAudio(); r.oir(); };
  if (r.alMostrar) setTimeout(function(){ if (G && !G.fin && G.r === r) { try { r.alMostrar(); } catch(x){} } }, 120);
}
function responder(i){
  if (!G || G.resp || G.fin) return; G.resp = true;
  var d = G.def, r = G.r, ok = r.esOk ? r.esOk(i) : i === r.k, timed = G.modo === 't', vidas = G.modo === 'v', subida = '';
  if (ok){
    G.ac++; G.racha++; if (G.racha > G.mejorRacha) G.mejorRacha = G.racha;
    if (vidas){ G.rachaPl++; if (G.rachaPl >= d.porPlanta && G.pl < NIVELES.length - 1){ G.pl++; G.rachaPl = 0; if (G.pl > G.plMax) G.plMax = G.pl; subida = '<br><b>⬆ ¡Subes a la planta ' + NIVELES[G.pl] + '!</b>'; } }
  } else {
    G.racha = 0; G.rachaPl = 0; G.pausa = true;
    if (vidas) G.vidas--;
    r.fallos(i).forEach(function(e){ marcarFallo(e); if (!G.fallos.some(function(f){ return f.id === e.id; })) G.fallos.push(e); });
    if (r.fallosTxt) r.fallosTxt(i).forEach(function(t){ if (G.fallosTxt.indexOf(t) < 0) G.fallosTxt.push(t); });
  }
  if (d.manual) G.pausa = true;
  guardar();
  if (r.inline){
    r.tiles.forEach(function(t, j){
      var el = $('#jgT' + j); if (!el) return; el.disabled = true;
      var buena = r.esOk(j), pref = '';
      if (buena && j !== i){ el.classList.add('int'); pref = '🎯 '; }
      if (j === i){ el.classList.add(ok ? 'ok' : 'mal'); pref = ok ? '✔ ' : '✖ '; }
      el.textContent = pref + el.dataset.txt;
    });
  } else r.tiles.forEach(function(t, j){
    var el = $('#jgT' + j); if (!el) return;
    el.querySelector('.jg-w').disabled = true;
    var marca = '';
    if (j === r.k){ if (!ok){ el.classList.add('int'); } marca = r.marcaK; }
    if (j === i){ el.classList.add(ok ? 'ok' : 'mal'); marca = ok ? '✔ Acertaste' : '✖ Elegiste esta'; }
    el.insertAdjacentHTML('beforeend', (t.rev ? '<div class="jg-es">' + t.rev + '</div>' : '') + (marca ? '<div class="jg-b">' + marca + '</div>' : ''));
  });
  var q;
  q = $('#jgAc'); if (q) q.textContent = G.ac;
  q = $('#jgRacha'); if (q) q.textContent = G.racha >= 2 ? '🔥 Racha ' + G.racha : '';
  q = $('#jgVidas'); if (q) q.textContent = vidasTxt();
  q = $('#jgPl'); if (q) q.textContent = NIVELES[G.pl];
  if (ok){ try { vxFiesta($('#jgT' + i)); } catch(x){} }
  $('#jgFb').innerHTML = '<div class="jg-fb ' + (ok ? 'bien' : 'malo') + '">' + r.fb(ok, i) + subida + (ok || !r.fallos(i).length ? '' : '<br><span class="leyenda">🔁 Lo he apuntado para tu repaso.</span>') + '</div>';
  if (r.alFb){ try { r.alFb(ok); } catch(x){} }
  if (r.alResponder){ setTimeout(function(){ if (G && !G.fin && G.r === r) { try { r.alResponder(); } catch(x){} } }, 150); }
  var acaba = (vidas && G.vidas <= 0) || (G.modo === 's' && G.n >= 10);
  if (ok && !acaba && (timed || vidas) && !d.manual){ G.aut = setTimeout(sig, d.auto || 1300); }
  else {
    $('#jgPie').innerHTML = '<button class="pri" id="jgSig">' + (acaba ? 'Ver resultado ▶' : 'Siguiente ▶') + ' <span class="kbd">Intro</span></button>';
    $('#jgSig').onclick = sig; setTimeout(function(){ var b = $('#jgSig'); if (b) b.focus(); }, 30);
  }
}
function sig(){
  if (!G || G.fin) return; clearTimeout(G.aut); clearTimeout(G.pT); pararAudio();
  if ((G.modo === 'v' && G.vidas <= 0) || (G.modo === 's' && G.n >= 10)) return fin();
  G.pausa = false; pintaRonda();
}
function fin(){
  if (!G || G.fin) return; var d = G.def; parar(); pararAudio();
  var key = G.clave || (G.id + '|' + G.nivel + '|' + G.modo), rec = JG().rec, prev = rec[key];
  var nuevo = G.ac > 0 && (!prev || G.ac > prev.best);
  if (nuevo) rec[key] = {best:G.ac, f:hoy(), pl:NIVELES[G.plMax]};
  JG().n++; guardar();
  var mej = rec[key] ? rec[key].best : 0;
  var falla = G.fallos.map(function(e){ return '<li><b>' + esc(e.en) + '</b> — ' + esc(e.es) + ' <button class="jg-s" data-f="' + esc(e.id) + '" aria-label="Escuchar ' + esc(e.en) + '">🔊</button></li>'; }).join('') +
              G.fallosTxt.map(function(t, k){ return '<li>' + esc(t) + ' <button class="jg-s" data-ft="' + k + '" aria-label="Escuchar la frase">🔊</button></li>'; }).join('');
  var hayFallos = G.fallos.length + G.fallosTxt.length;
  var sub = G.modo === 't' ? ' · con tiempo' : G.modo === 's' ? ' · sin tiempo' : '';
  vista().innerHTML =
    '<div class="card"><h2>' + d.ico + ' ' + d.nombre + ' · ' + G.nivel + sub + '</h2>' + (G.tema ? '<p class="leyenda">' + esc(G.tema.t) + '</p>' : '') +
    (G.modo === 't' ? '<p>⏱ ¡Tiempo!</p>' : '') +
    '<div class="jg-grande">' + G.ac + (G.modo === 's' ? ' / 10' : '') + '</div><p>aciertos · mejor racha: <b>' + G.mejorRacha + '</b>' + (G.modo === 'v' ? ' · 🏔️ planta alcanzada: <b>' + NIVELES[G.plMax] + '</b>' : '') + '</p>' +
    (nuevo ? '<div class="jg-fb bien"><b>🏆 ¡Nuevo récord!</b>' + (prev ? ' Antes: ' + prev.best + '.' : '') + '</div>' : '<p class="leyenda">Tu mejor marca aquí: <b>' + mej + '</b>.</p>') +
    (hayFallos ? '<h3>' + (G.fallosTxt.length && !G.fallos.length ? 'Frases correctas para repasar' : 'Para repasar (ya están en tu repaso)') + '</h3><ul class="jg-lista">' + falla + '</ul>' : '<p>🌟 Sin fallos esta vez.</p>') +
    '<div class="botones"><button class="pri" id="jgOtra">Jugar otra vez ▶</button><button id="jgCamb">Cambiar ajustes</button><button id="jgJ">◀ Juegos</button></div></div>';
  var id = G.id, niv = G.nivel, modo = G.modo, ftx = G.fallosTxt.slice();
  document.querySelectorAll('[data-ft]').forEach(function(b){ b.onclick = function(){ pararAudio(); hablarNavegador(ftx[+b.dataset.ft], VZ(), DB.aj.vel || 1); }; });
  document.querySelectorAll('[data-f]').forEach(function(b){ b.onclick = function(){ var e = VX.find(function(x){ return x.id === b.dataset.f; }); if (e) sonar(e); }; });
  $('#jgOtra').onclick = function(){ empezar(id, niv, modo); };
  $('#jgCamb').onclick = function(){ menuJuego(id); }; $('#jgJ').onclick = verJuegos;
}
document.addEventListener('keydown', function(ev){
  if (!G || G.fin) return;
  if (/^[1-4]$/.test(ev.key) && !G.resp && document.querySelector('.jg-w')){ ev.preventDefault(); responder(+ev.key - 1); }
  else if (G.def && G.def.flechas && !G.resp && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') && document.querySelector('.jg-w')){ ev.preventDefault(); responder(ev.key === 'ArrowRight' ? 0 : 1); }
  else if (ev.key === 'Enter' && G.resp){ var b = $('#jgSig'); if (b){ ev.preventDefault(); b.click(); } }
});

/* =================== ACCESO DESDE EL INICIO =================== */
window.verJuegos = verJuegos;
window._jgEstado = function(){ return G; };
window.instalarJuegos = function(){
  var original = irInicio;
  irInicio = function(){
    parar(); G = null;
    original();
    var h = document.querySelector('#vista > .heroes'); if (!h || document.getElementById('hJg')) return;
    var d = document.createElement('div'); d.className = 'hero'; d.id = 'hJg'; d.tabIndex = 0; d.setAttribute('role', 'button');
    d.innerHTML = '<div class="gran">🎮</div><b>Juegos</b><small>Juegos opcionales de aprendizaje · ' + curados().length + ' errores curados</small>';
    d.onclick = verJuegos; d.onkeydown = function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); verJuegos(); } };
    h.appendChild(d);
  };
};
})();
