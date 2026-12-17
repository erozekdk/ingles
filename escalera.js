/* escalera.js — «Escalera de frases»: la misma frase practicada con cinco métodos, de más a menos ayuda.
   Método 1: oyes la frase y MARCAS la correcta entre varias.
   Método 2: oyes la frase, ves varias y ESCRIBES la correcta.
   Método 3: solo oyes la frase y la ESCRIBES (sin ver nada).
   Método 4: ves la frase; oyes un trozo y MARCAS la palabra entre las desordenadas; sigues con el siguiente trozo.
   Método 5: oyes un trozo y lo ESCRIBES sin ver nada; sigues con el siguiente.
   Orden de la escalera (de más a menos ayuda): 1 → 2 → 4 → 5 → 3. Si aciertas subes un paso; si fallas bajas uno.
   Los trozos (métodos 4 y 5) suenan con la voz del navegador; las frases completas, con los audios de Azure. */
(function(){ function VZ(){ return (typeof VOZ_APR==='function')?VOZ_APR():'gbF'; }
'use strict';
var ORDEN=[1,2,4,5,3];
var INICIO={A1:0,A2:0,B1:1,B2:2,C1:3,C2:4};
var NOMBRES={1:'marcar la frase',2:'escribir la frase eligiendo entre varias',3:'escribir sin ver nada',4:'marcar trozo a trozo',5:'escribir trozo a trozo'};
var TAM=12;   // frases por sesión y nivel

function palabras(t){ return String(t).split(/\s+/).filter(Boolean); }
function trozos(texto,max){
  var out=[], partes=String(texto).match(/[^,;:.!?—]+[,;:.!?—]*/g)||[texto];
  partes.forEach(function(p){ var w=palabras(p); for(var i=0;i<w.length;i+=max){ var t=w.slice(i,i+max).join(' ').replace(/[,;:.!?—]+$/,''); if(t) out.push(t); } });
  return out;
}
function claveT(t){ return normW(t).join(' '); }
function barajado(a){ return shuffle(a.slice()); }
function similitud(a,b){
  var A=normW(a),B=normW(b),sa={},i,inter=0; A.forEach(function(w){ sa[w]=1; });
  var sb={}; B.forEach(function(w){ sb[w]=1; if(sa[w]) inter++; });
  var uni=Object.keys(sa).length+Object.keys(sb).length-inter;
  return (uni?inter/uni:0)+.15*(1-Math.min(1,Math.abs(A.length-B.length)/Math.max(A.length,B.length,1)));
}
function estado(it){ var e=(P().esc||{})[it.id]; var p=e&&typeof e.p==='number'?e.p:(INICIO[it.lvl]||0); return {p:p,dom:e&&e.dom?1:0,n:e&&e.n?e.n:0}; }
function hablar(texto,alias){
  return new Promise(function(res){
    if(!('speechSynthesis' in window)||!hayVozEn()){ res(); return; }
    speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(texto), v=vozNavegador(alias); if(v){ u.voice=v; u.lang=v.lang; } else u.lang=(typeof ES_CURSO==='function'&&ES_CURSO())?'es-ES':'en-GB';
    u.rate=DB.aj.vel||1; u.onend=res; u.onerror=res; speechSynthesis.speak(u);
  });
}
var CSS='.escopc{margin:.5rem 0 .8rem 1.4rem}.escopc li{margin:.3rem 0;font-size:1.05em}.escpaso{font-weight:700;letter-spacing:.08em}.escarma{min-height:2.2em}.escarma .hueco{display:inline-block;min-width:2.5em;border-bottom:2px dashed currentColor;margin:0 .2em}.escayuda{margin:.5rem 0}.escayuda summary{cursor:pointer;font-weight:700}';
function css(){ if(document.getElementById('esccss')) return; var s=document.createElement('style'); s.id='esccss'; s.textContent=CSS; document.head.appendChild(s); }

/* ---------- fin de una frase: sube o baja de paso ---------- */
function fin(it,des,ok,detalle){
  var E=P().esc=P().esc||{}, e=estado(it), p1=ok?Math.min(4,e.p+1):Math.max(0,e.p-1), dom=e.dom||(ok&&e.p===4)?1:0;
  E[it.id]={p:p1,dom:dom,n:e.n+1}; guardar(); registrar(ok,des); contar(ok);
  var msg;
  if(ok&&e.p===4) msg='🏆 ¡Frase dominada! Sin ninguna ayuda.';
  else if(ok) msg='⬆ Subes al método '+ORDEN[p1]+' ('+NOMBRES[ORDEN[p1]]+'): menos ayudas.';
  else if(e.p===0) msg='Te quedas en el método '+ORDEN[0]+'. Esta frase volverá a salir.';
  else msg='⬇ Bajas al método '+ORDEN[p1]+' ('+NOMBRES[ORDEN[p1]]+'): más ayudas, para afianzarla.';
  var f=document.getElementById('fb');
  f.innerHTML='<div class="fb '+(ok?'bien':'malo')+'"><b>'+(ok?'✅ ¡Bien!':'❌ Todavía no.')+'</b> '+esc(msg)+(detalle||'')+'<p><b>Frase:</b> '+esc(it.text)+(it.es?'<br><span class="leyenda">'+esc(it.es)+'</span>':'')+'</p></div>';
  siguienteBtn();
}

/* ---------- métodos ---------- */
function opcionesDe(it){ return barajado([it.text].concat(it.otras)); }
function metodo1(it,des,caja){
  var ops=opcionesDe(it), idx=ops.indexOf(it.text);
  caja.innerHTML='<div class="botones"><button class="pri" id="ePlay">▶ Escuchar</button>'+selVel()+'<span class="leyenda">Escúchala las veces que quieras.</span></div><div class="q">Marca la frase que has oído:</div><div class="ops">'+ops.map(function(o,i){ return '<button data-op="'+i+'">'+esc(o)+'</button>'; }).join('')+'</div>';
  $('#ePlay').onclick=function(){ reproducir(it.id,it.text,it.v); }; enlazarVel();
  document.querySelectorAll('[data-op]').forEach(function(b){ b.onclick=function(){
    var i=+b.dataset.op, ok=i===idx;
    document.querySelectorAll('[data-op]').forEach(function(x){ x.disabled=true; if(+x.dataset.op===idx) x.classList.add('ok'); });
    if(!ok) b.classList.add('mal');
    fin(it,des,ok,ok?'':'<br>La correcta lleva ✔.'); }; });
  setTimeout(function(){ reproducir(it.id,it.text,it.v); },250);
}
function escribirFrase(it,des,caja,conOpciones){
  var ops=conOpciones?opcionesDe(it):null;
  caja.innerHTML='<div class="botones"><button class="pri" id="ePlay">▶ Escuchar</button>'+selVel()+'<span class="leyenda">Escúchala las veces que quieras.</span></div>'+
    (conOpciones?'<div class="q">Una de estas frases es la que oyes. Escríbela:</div><ol class="escopc" type="a">'+ops.map(function(o){ return '<li>'+esc(o)+'</li>'; }).join('')+'</ol>':'<div class="q">Escribe lo que oyes:</div>')+
    '<textarea id="tIn" placeholder="Escribe aquí la frase…" spellcheck="false" autocapitalize="off"></textarea>';
  $('#ePlay').onclick=function(){ reproducir(it.id,it.text,it.v); }; enlazarVel();
  pie('<button class="pri" id="bComp">Comprobar</button>');
  $('#bComp').onclick=function(){
    var v=$('#tIn').value; if(!v.trim()) return;
    var c=comparar(it.text,v), ok=c.pct>=85; $('#tIn').disabled=true;
    fin(it,des,ok,'<br>Has acertado el '+c.pct+' % de las palabras.<div class="texto" style="margin-top:.4rem">'+c.html+'</div>'+leyendaDiff); };
  setTimeout(function(){ reproducir(it.id,it.text,it.v); },250);
}
function sinVoz(it,caja){
  caja.innerHTML='<div class="aviso">Tu navegador no tiene voz para leer los trozos, así que este método no se puede hacer aquí. Prueba con Chrome o Edge.</div>';
  siguienteBtn();
}
function metodo4(it,des,caja){
  if(!hayVozEn()) return sinVoz(it,caja);
  var tz=trozos(it.text,1), k=0, fallos=0, armado=[];
  var orden=barajado(tz.map(function(t,i){ return {t:t,i:i}; }));
  caja.innerHTML='<div class="texto en">'+esc(it.text)+'</div>'+
    '<div class="q">Escucha el trozo y marca la palabra que oyes:</div>'+
    '<div class="botones"><button class="pri" id="eRep">🔁 Oír el trozo</button>'+selVel()+'<span class="leyenda" id="eNum"></span></div>'+
    '<div class="texto escarma" id="eArma" aria-live="polite"></div><div class="ops" id="eOps">'+orden.map(function(o){ return '<button data-t="'+esc(claveT(o.t))+'">'+esc(o.t)+'</button>'; }).join('')+'</div><div class="leyenda" id="eMsg" aria-live="polite"></div>';
  enlazarVel();
  function pinta(){ $('#eNum').textContent='Trozo '+(k+1)+' de '+tz.length; $('#eArma').innerHTML=armado.map(esc).join(' ')+(k<tz.length?' <span class="hueco">&nbsp;</span>':''); }
  function dice(){ hablar(tz[k],it.v); }
  $('#eRep').onclick=dice; pinta(); setTimeout(dice,250);
  document.querySelectorAll('#eOps button').forEach(function(b){ b.onclick=function(){
    if(k>=tz.length||b.disabled) return;
    if(b.dataset.t===claveT(tz[k])){
      b.disabled=true; b.textContent='✓ '+b.textContent; b.classList.add('ok'); armado.push(tz[k]); k++; $('#eMsg').textContent='';
      if(k>=tz.length){ pinta(); $('#eNum').textContent=''; var ok=fallos<=Math.floor(tz.length*.2); fin(it,des,ok,'<br>'+(fallos?'Te has equivocado '+fallos+' '+(fallos===1?'vez':'veces')+'.':'Sin ningún fallo.')); }
      else { pinta(); dice(); }
    } else { fallos++; $('#eMsg').textContent='❌ Esa no es. Vuelve a escuchar el trozo e inténtalo otra vez.'; }
  }; });
}
function metodo5(it,des,caja){
  if(!hayVozEn()) return sinVoz(it,caja);
  var tz=trozos(it.text,3), k=0, fallos=0, res=[];
  caja.innerHTML='<div class="q">Escucha cada trozo y escríbelo (no ves la frase):</div>'+
    '<div class="botones"><button class="pri" id="eRep">🔁 Oír el trozo</button>'+selVel()+'<span class="leyenda" id="eNum"></span></div>'+
    '<input type="text" class="gap" id="eIn" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:100%;max-width:32rem"><div id="eRes" class="texto escarma" aria-live="polite"></div>';
  enlazarVel();
  var esperando=false;
  function dice(){ hablar(tz[k],it.v); }
  function nuevo(){ $('#eNum').textContent='Trozo '+(k+1)+' de '+tz.length; $('#eIn').value=''; $('#eIn').disabled=false; $('#eIn').focus(); pie('<button class="pri" id="bComp">Comprobar</button>'); $('#bComp').onclick=comprueba; esperando=false; dice(); }
  function comprueba(){
    if(esperando){ siguiente(); return; }
    var v=$('#eIn').value; if(!v.trim()) return;
    var ok=claveT(v)===claveT(tz[k]); if(!ok) fallos++; $('#eIn').disabled=true; esperando=true;
    res.push((ok?'✅ ':'❌ ')+(ok?esc(tz[k]):'tú: «'+esc(v.trim())+'» → era: «'+esc(tz[k])+'»'));
    $('#eRes').innerHTML=res.join('<br>');
    pie('<button class="pri" id="bComp">'+(k+1<tz.length?'Siguiente trozo ▶':'Terminar')+'</button>'); $('#bComp').onclick=siguiente; $('#bComp').focus();
  }
  function siguiente(){ k++; if(k>=tz.length){ $('#eNum').textContent=''; $('#eIn').style.display='none'; var ok=fallos<=Math.floor(tz.length*.2); fin(it,des,ok,'<br>'+(fallos?'Trozos con fallo: '+fallos+' de '+tz.length+'.':'Todos los trozos bien.')); } else nuevo(); }
  $('#eRep').onclick=dice; $('#eIn').onkeydown=function(e){ if(e.key==='Enter'){ e.preventDefault(); comprueba(); } };
  nuevo();
}

/* ---------- ejercicio ---------- */
function instala(){
  css();
  DESTREZAS.escalera='Escalera de frases';
  RENDER.escalera={
    html:function(it){
      var e=estado(it), met=ORDEN[e.p];
      return '<div class="q">🪜 Escalera de frases · <span class="escpaso">Método '+met+'</span> — '+esc(NOMBRES[met])+'</div>'+
        '<div class="leyenda">Paso '+(e.p+1)+' de 5 '+'●'.repeat(e.p+1)+'○'.repeat(4-e.p)+(e.dom?' · 🏆 ya la dominaste':'')+' — si aciertas, subes un paso (menos ayudas); si fallas, bajas uno.</div>'+
        '<div id="eCaja"></div><div id="fb"></div>';
    },
    bind:function(it,des){
      var met=ORDEN[estado(it).p], caja=$('#eCaja');
      if(met===1) metodo1(it,des,caja); else if(met===2) escribirFrase(it,des,caja,true); else if(met===3) escribirFrase(it,des,caja,false);
      else if(met===4) metodo4(it,des,caja); else metodo5(it,des,caja);
    }
  };
}
var INTRO='<p>La misma frase, practicada con <b>cinco métodos</b>, de más ayuda a menos. Tu sistema de repetición propio: cuanto más la repites, menos ayudas necesitas.</p>'+
  '<ol><li><b>Método 1</b>: oyes la frase y marcas la correcta entre varias.</li><li><b>Método 2</b>: oyes la frase, ves varias y escribes la correcta.</li><li><b>Método 4</b>: ves la frase; oyes un trozo y marcas la palabra entre las desordenadas.</li><li><b>Método 5</b>: oyes un trozo y lo escribes sin ver nada.</li><li><b>Método 3</b>: solo oyes la frase completa y la escribes.</li></ol>'+
  '<p class="leyenda">Si aciertas, la frase sube al método siguiente; si fallas, baja uno. Las frases empiezan en un método u otro según el nivel. Los trozos suenan con la voz de tu navegador.</p>';
function construye(L,pool,idMod,titulo){
  if(pool.length<4) return;
  function lote(){
    var E=P().esc||{}, ord=pool.map(function(f){ var e=E[f.id], pend=e&&e.n>0&&!e.dom?0:1; return {f:f,p:e&&typeof e.p==='number'?e.p:(INICIO[L]||0),pr:pend,r:Math.random()}; });
    ord.sort(function(a,b){ return a.p-b.p||a.pr-b.pr||a.r-b.r; });
    var items=ord.slice(0,TAM).map(function(o){
      var f=o.f, otros=pool.filter(function(x){ return x.id!==f.id; }).map(function(x){ return {t:x.text,s:similitud(f.text,x.text)+Math.random()*.12}; }).sort(function(a,b){ return b.s-a.s; }).slice(0,3).map(function(x){ return x.t; });
      return {t:'escalera',des:'escalera',id:f.id,v:f.v,text:f.text,es:f.es,lvl:L,otras:otros}; });
    return shuffle(items);
  }
  var mod={id:idMod,nivel:L,destreza:'escalera',orden:99,titulo:titulo,intro:INTRO,items:lote()};
  mod.renovar=function(){ mod.items=lote(); };
  MODULO(mod);
}

function poolVX(L,vistos,pool,conEs){ if(!(typeof ES_CURSO==='function'&&ES_CURSO())||typeof VX==='undefined') return;
  VX.forEach(function(e){ if(e.nivel!==L||!e.exEn||!e.exEs) return; var n=palabras(e.exEn).length, k=claveT(e.exEn);
    if(n>=2&&n<=12&&!vistos[k]&&pool.length<400){ vistos[k]=1; pool.push({id:e.id+'_ejes',v:VZ(),text:e.exEn,es:conEs?e.exEs:''}); } }); }
function crea(){
  if(typeof MODULOS==='undefined'||typeof RENDER==='undefined'||window._escOk) return; window._escOk=1; instala();
  ['A1','A2','B1','B2','C1','C2'].forEach(function(L){
    var pool=[], vistos={};
    MODULOS.forEach(function(m){ if(m.nivel!==L||m.examen||m.prueba||m.destreza==='escalera') return;
      (m.items||[]).forEach(function(it){ if((it.t==='dict'||it.t==='shadow')&&it.text&&it.id){ var n=palabras(it.text).length, k=claveT(it.text); if(n>=2&&n<=14&&!vistos[k]){ vistos[k]=1; pool.push({id:it.id,v:it.v||VZ(),text:it.text,es:it.es||''}); } } }); });
    poolVX(L,vistos,pool,false);
    construye(L,pool,'escalera_'+L.toLowerCase(),'Escalera de frases');
    var pg=[], vg={}; (window.frasesGramatica?window.frasesGramatica(L):[]).forEach(function(f){ var n=palabras(f.text).length, k=claveT(f.text); if(n>=3&&n<=14&&!vg[k]){ vg[k]=1; pg.push({id:f.id,v:VZ(),text:f.text,es:''}); } });
    construye(L,pg,'escalera_g_'+L.toLowerCase(),'Escalera de gramática');
  });
}
window.crearEscaleras=crea;
})();
