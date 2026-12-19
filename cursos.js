/* Cursos de Fonora. Cada curso = idioma que se aprende + idioma de las explicaciones.
   (La interfaz tendrá su propio idioma aparte: ajuste `ui`.) */
window.CURSOS=[
  {id:'en',flag:'🇬🇧',nombre:'Inglés EOI',corto:'Inglés EOI',learn:'en',gloss:'es',listo:true},
  {id:'es',flag:'🇪🇸',nombre:'Español para extranjeros',corto:'Español',learn:'es',gloss:'en',listo:true},
  {id:'fr',flag:'🇫🇷',nombre:'Francés',corto:'Francés',learn:'fr',gloss:'es',listo:true},
  {id:'de',flag:'🇩🇪',nombre:'Alemán',corto:'Alemán',learn:'de',gloss:'es',listo:false}
];
/* Lista de comprobación del curso de español: un módulo por cada módulo del curso de inglés. ok:true cuando exista. */
window.CHECK_ES=[
  {n:'Vocabulario por niveles A1–C2',d:'4.542 palabras con artículo y audio',ok:true,go:'vx'},
  {n:'Lo básico',d:'Alfabeto con ñ, números, fechas, horas, dinero',ok:true,go:'vx'},
  {n:'Gramática A1–C2',d:'18 módulos, unos 650 ejercicios',ok:true,go:'vx'},
  {n:'Sonidos y pronunciación',d:'Vocales, ñ, rr, j, z/c, b/v, h muda, acentos',ok:true,go:'vx'},
  {n:'Escalera de frases y Reconstruir',d:'Con las frases de ejemplo',ok:true,go:'vx'},
  {n:'Escucha',d:'Audios en español por nivel',ok:true,go:'vx'},
  {n:'Lectura',d:'Textos en español por nivel',ok:true,go:'vx'},
  {n:'Expresión escrita y oral',d:'Producción por nivel',ok:true,go:'vx'},
  {n:'Prueba de nivel',d:'Te dice por dónde empezar',ok:true,go:'vx'},
  {n:'Simulacros A1–C2',d:'Examen completo con nota y nivel',ok:true,go:'vx'},
  {n:'Juegos de aprendizaje',d:'Los 8 juegos y errores curados',ok:true,go:'vx'},
  {n:'Repaso de tarjetas',d:'Repetición espaciada del curso',ok:true,go:'vx'},
  {n:'Noticias por nivel',d:'Noticias en español adaptadas',ok:true,go:'vx'}
];
window.CHECK_FR=[
  {n:'Vocabulario por niveles A1–C2',d:'Unas 8.800 palabras con ejemplo y voz en francés',ok:true,go:'vx'},
  {n:'Juegos y repaso de tarjetas',d:'Con el vocabulario del curso',ok:true,go:'vx'},
  {n:'Lo básico',d:'Alfabeto, números, fechas, horas',ok:false},
  {n:'Gramática A1–C2',d:'Pendiente',ok:false},
  {n:'Sonidos y pronunciación',d:'Pendiente',ok:false},
  {n:'Escucha, lectura y expresión',d:'Pendiente',ok:false},
  {n:'Prueba de nivel y simulacros',d:'Pendiente',ok:false}
];
window.CHECK_DE=[
  {n:'Vocabulario A1',d:'Unas 700 palabras con artículo, plural y frase propia, con voz en alemán',ok:true,go:'vx'},
  {n:'Vocabulario A2–C2',d:'Pendiente',ok:false},
  {n:'Lo básico',d:'Alfabeto con ä ö ü ß, números, fechas, horas',ok:false},
  {n:'Gramática A1–C2',d:'Pendiente',ok:false},
  {n:'Sonidos y pronunciación',d:'Pendiente',ok:false},
  {n:'Escucha, lectura y expresión',d:'Pendiente',ok:false},
  {n:'Prueba de nivel y simulacros',d:'Pendiente',ok:false}
];
window.cursoAct=function(){ var id=(typeof DB!=='undefined'&&DB.curso)||'en'; return CURSOS.find(function(c){return c.id===id;})||CURSOS[0]; };
window.instalarCursos=function(){
  var T=function(s){return window.trNS?trNS(s):s;};
  var eh=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var prev=window.irInicio;
  window.irInicio=function(){
    var c=cursoAct();
    if(c.listo) return prev();
    var CK=(c.id==='fr')?CHECK_FR:(c.id==='de')?CHECK_DE:CHECK_ES; var n=CK.filter(function(x){return x.ok;}).length;
    var v=document.querySelector('#vista'); window.scrollTo(0,0);
    v.innerHTML='<span id="bIndice" hidden></span><div class="card curso-pend"><h2>'+c.flag+' '+eh(c.nombre)+'</h2>'
      +'<p><b>Curso en construcción.</b> Se abre módulo a módulo; aquí ves qué hay y qué falta.</p>'
      +'<p class="cp-n">'+n+' de '+CK.length+' módulos listos</p>'
      +'<ul class="cp-lista">'+CK.map(function(x){var cuerpo='<span class="cp-i" aria-hidden="true">'+(x.ok?'✅':'🔜')+'</span><span><b>'+eh(x.n)+'</b><small>'+eh(x.d)+(x.ok?'':' · Próximamente')+'</small></span>'; return '<li class="'+(x.ok?'ok':'')+'">'+(x.go?'<button type="button" class="cp-go" data-go="'+x.go+'">'+cuerpo+'</button>':cuerpo)+'</li>';}).join('')+'</ul>'
      +'<div class="botones"><button type="button" class="pri" id="bVolverEn">🇬🇧 Volver al curso de Inglés</button></div></div>';
    document.querySelector('#bVolverEn').onclick=function(){ window.cambiarCurso('en'); };
    document.querySelectorAll('.cp-go').forEach(function(b){ b.onclick=function(){ if(b.dataset.go==='vx'&&window.verVocabulario) verVocabulario(); }; });
  };
  window.cambiarCurso=function(id){
    if(!CURSOS.some(function(c){return c.id===id;})) return;
    DB.curso=id; var k=CURSOS.find(function(x){return x.id===id;}); if(!DB.aj.langManual) DB.aj.lang=(k&&k.gloss)||'es'; guardar(); location.reload();
  };
  var panel=null;
  function cierra(){ if(panel){panel.remove(); panel=null;} var b=document.querySelector('#bCurso'); if(b)b.setAttribute('aria-expanded','false'); }
  function pintaCurso(){
    var c=cursoAct(), el=document.querySelector('header .fcurso'); if(!el) return;
    el.outerHTML='<button type="button" translate="no" id="bCurso" class="fcurso" aria-haspopup="true" aria-expanded="false" title="'+(window.tr?tr('Cambiar de curso'):'Cambiar de curso')+'">'+c.flag+' '+eh(T(c.corto))+' ▾</button>';
    var b=document.querySelector('#bCurso');
    b.onclick=function(e){
      e.stopPropagation();
      if(panel){cierra();return;}
      panel=document.createElement('div'); panel.className='pcurso'; panel.setAttribute('translate','no'); panel.setAttribute('role','menu');
      panel.innerHTML=CURSOS.map(function(k){return '<button type="button" role="menuitem" data-c="'+k.id+'"'+(k.id===c.id?' aria-current="true"':'')+'><span class="pc-f">'+k.flag+'</span><span><b>'+eh(T(k.nombre))+'</b><small>'+T(k.listo?'Curso completo':'En construcción')+'</small></span>'+(k.id===c.id?'<span class="pc-v" aria-hidden="true">✓</span>':'')+'</button>';}).join('');
      document.body.appendChild(panel);
      var r=b.getBoundingClientRect(); panel.style.top=(r.bottom+6)+'px'; panel.style.left=Math.max(8,Math.min(r.left,innerWidth-panel.offsetWidth-8))+'px';
      b.setAttribute('aria-expanded','true');
      panel.querySelectorAll('button').forEach(function(x){ x.onclick=function(ev){ev.stopPropagation(); var id=x.dataset.c; cierra(); if(id!==cursoAct().id) cambiarCurso(id);}; });
    };
  }
  var panelI=null;
  function cierraI(){ if(panelI){panelI.remove(); panelI=null;} var b=document.querySelector('#bIdioma'); if(b)b.setAttribute('aria-expanded','false'); }
  function pintaIdioma(){
    var lista=(window.IDIOMAS_UI||[]).filter(function(x){return x.id==='es'||(window.I18N&&I18N[x.id]);}); if(lista.length<2) return;
    var act=(DB.aj&&DB.aj.lang)||'es', cur=lista.find(function(x){return x.id===act;})||lista[0];
    var h=document.querySelector('#bIdioma'); if(h) h.remove();
    var ref=document.querySelector('#bCurso'); if(!ref) return;
    var b=document.createElement('button'); b.type='button'; b.id='bIdioma'; b.className='fcurso'; b.setAttribute('translate','no'); b.setAttribute('aria-haspopup','true'); b.setAttribute('aria-expanded','false'); b.title='Idioma / Language';
    b.textContent='🌐 '+cur.n+' ▾'; ref.insertAdjacentElement('afterend',b);
    b.onclick=function(e){
      e.stopPropagation(); cierra();
      if(panelI){cierraI();return;}
      panelI=document.createElement('div'); panelI.className='pcurso pidioma'; panelI.setAttribute('translate','no'); panelI.setAttribute('role','menu');
      panelI.innerHTML=lista.map(function(k){return '<button type="button" role="menuitem" data-l="'+k.id+'"'+(k.id===cur.id?' aria-current="true"':'')+'><span class="pc-f">'+k.flag+'</span><span><b>'+eh(k.n)+'</b></span>'+(k.id===cur.id?'<span class="pc-v" aria-hidden="true">✓</span>':'')+'</button>';}).join('');
      document.body.appendChild(panelI);
      var r=b.getBoundingClientRect(); panelI.style.width=Math.min(28*16,innerWidth-16)+'px'; panelI.style.left=Math.max(8,Math.min(r.left,innerWidth-panelI.offsetWidth-8))+'px'; panelI.style.top=Math.max(8,Math.min(r.bottom+6,innerHeight-panelI.offsetHeight-8))+'px';
      b.setAttribute('aria-expanded','true');
      panelI.querySelectorAll('button').forEach(function(x){ x.onclick=function(ev){ev.stopPropagation(); var id=x.dataset.l; cierraI(); if(id!==cur.id&&window.cambiarIdiomaUI){ DB.aj.langManual=1; cambiarIdiomaUI(id); }}; });
    };
  }
  window.addEventListener('scroll',function(){cierraI();cierra();},true); window.addEventListener('resize',function(){cierraI();cierra();});
  document.addEventListener('click',cierraI); document.addEventListener('keydown',function(e){if(e.key==='Escape')cierraI();});
  document.addEventListener('click',cierra); document.addEventListener('keydown',function(e){if(e.key==='Escape')cierra();});
  window.repintaCursos=function(){ pintaCurso(); pintaIdioma(); };
  pintaCurso(); pintaIdioma();
};
