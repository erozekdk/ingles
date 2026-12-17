/* reconstruir.js — «Reconstruir frases»: ves una frase en un idioma y construyes su traducción tocando fichas.
   Pasos de dificultad (por frase): 1) inglés → español con pocas trampas, 2) inglés → español con más,
   3) español → inglés con muchas, 4) español → inglés con aún más. Si aciertas subes; si fallas bajas. */
(function(){ function VZ(){ return (typeof VOZ_APR==='function')?VOZ_APR():'gbF'; }
'use strict';
var INICIO={A1:0,A2:0,B1:1,B2:1,C1:2,C2:2};
var TRAMPAS=[3,4,6,8], TAM=12;

function palabrasDe(t){
  return String(t).split(/\s+/).map(function(w){ return w.replace(/^[¿¡"“”'‘’(\[]+/,'').replace(/[.,;:!?…"“”)\]]+$/,''); }).filter(Boolean);
}
function norma(t){ return String(t).toLowerCase().replace(/[’‘]/g,"'").replace(/[¿¡?!.,;:"“”()]/g,'').replace(/\s+/g,' ').trim(); }
function estado(it){ var e=(P().rcn||{})[it.id]; var p=e&&typeof e.p==='number'?e.p:(INICIO[it.lvl]||0); return {p:p,dom:e&&e.dom?1:0,n:e&&e.n?e.n:0}; }
function dir(p){ return p<2?'en-es':'es-en'; }

var CSS='.rlinea{min-height:3.2rem;padding:.6rem;border:2px dashed rgba(160,180,255,.55);border-radius:12px;display:flex;flex-wrap:wrap;gap:.4rem;align-items:center}.rbanco{display:flex;flex-wrap:wrap;gap:.5rem;margin:.8rem 0}.rficha{padding:.5rem .9rem;border-radius:10px;font:inherit;font-size:1.05em;cursor:pointer;border:2px solid rgba(160,180,255,.6);background:rgba(20,30,70,.9);color:#EAF0FF}.rficha:disabled{opacity:.3;cursor:default;border-style:dashed}.rlinea .rficha{border-color:#FFC857}.rpaso{font-weight:700;letter-spacing:.08em}';
function css(){ if(document.getElementById('rcss')) return; var s=document.createElement('style'); s.id='rcss'; s.textContent=CSS; document.head.appendChild(s); }

function fin(it,des,ok,html){
  var E=P().rcn=P().rcn||{}, e=estado(it), p1=ok?Math.min(3,e.p+1):Math.max(0,e.p-1), dom=(e.dom||(ok&&e.p===3))?1:0;
  E[it.id]={p:p1,dom:dom,n:e.n+1}; guardar(); registrar(ok,des); contar(ok);
  var msg=ok&&e.p===3?'🏆 ¡Frase dominada!':ok?'⬆ Subes al paso '+(p1+1)+' (más trampas'+(dir(p1)!==dir(e.p)?' y ahora al revés':'')+').':e.p===0?'Te quedas en el paso 1. Esta frase volverá a salir.':'⬇ Bajas al paso '+(p1+1)+' para afianzarla.';
  if($('#rLinea')) marcaCampo($('#rLinea'),ok);
  $('#fb').innerHTML='<div class="fb '+(ok?'bien':'malo')+'"><b>'+(ok?'✅ ¡Bien!':'❌ Todavía no.')+'</b> '+esc(msg)+html+'</div>';
  siguienteBtn();
}

function instala(){
  css(); DESTREZAS.reconstruir='Reconstruir frases';
  RENDER.reconstruir={
    html:function(it){
      var e=estado(it), d=dir(e.p), origen=d==='en-es'?it.text:it.es;
      return '<div class="q">🧩 Reconstruir · <span class="rpaso">Paso '+(e.p+1)+' de 4</span> '+'●'.repeat(e.p+1)+'○'.repeat(3-e.p)+(e.dom?' · 🏆 ya la dominaste':'')+'</div>'+
        '<div class="leyenda">Traduce al '+(((typeof ES_CURSO==='function'&&ES_CURSO())?d!=='en-es':d==='en-es')?'español':'inglés')+' tocando las fichas en orden. Hay fichas que sobran. Si aciertas, subes un paso; si fallas, bajas.</div>'+
        '<div class="texto '+(d==='en-es'?'en':'')+'" id="rOri">'+esc(origen)+'</div>'+
        (d==='en-es'?'<div class="botones"><button id="rPlay">▶ Escuchar</button>'+selVel()+'</div>':'')+
        '<div class="rlinea" id="rLinea" aria-live="polite"></div><div class="rbanco" id="rBanco"></div><div id="fb"></div>';
    },
    bind:function(it,des){
      var e=estado(it), d=dir(e.p), meta=palabrasDe(d==='en-es'?it.es:it.text), enBase=d==='es-en';
      if(d==='en-es'){ $('#rPlay').onclick=function(){ reproducir(it.id,it.text,it.v); }; enlazarVel(); }
      // fichas: las de la respuesta + trampas del mismo idioma
      var enResp={}; meta.forEach(function(w){ enResp[norma(w)]=1; });
      var cand=(it.trampas&&it.trampas[d])||[], extra=shuffle(cand.filter(function(w){ return !enResp[norma(w)]; })).slice(0,TRAMPAS[e.p]);
      var fichas=shuffle(meta.concat(extra).map(function(w,i){ return {t:w,i:i}; })), linea=[];
      function pinta(){
        var L=$('#rLinea'), B=$('#rBanco'); L.innerHTML=''; B.innerHTML='';
        linea.forEach(function(i){ var f=fichas.filter(function(x){ return x.i===i; })[0], b=document.createElement('button'); b.className='rficha'; b.textContent=f.t; b.title='Toca para quitarla'; b.onclick=function(){ linea.splice(linea.indexOf(i),1); pinta(); }; L.appendChild(b); });
        if(!linea.length) L.innerHTML='<span class="leyenda">Toca las fichas de abajo para construir la frase…</span>';
        fichas.forEach(function(f){ var b=document.createElement('button'); b.className='rficha'; b.textContent=f.t; b.disabled=linea.indexOf(f.i)>=0; b.onclick=function(){ linea.push(f.i); pinta(); }; B.appendChild(b); });
        var c=$('#bComp'); if(c) c.disabled=!linea.length;
      }
      pinta();
      pie('<button class="pri" id="bComp" disabled>Comprobar</button><button id="bBorra">↺ Empezar de nuevo</button>');
      $('#bBorra').onclick=function(){ linea=[]; pinta(); };
      $('#bComp').onclick=function(){
        var mia=linea.map(function(i){ return fichas.filter(function(x){ return x.i===i; })[0].t; }), ok=norma(mia.join(' '))===norma(meta.join(' '));
        document.querySelectorAll('.rficha').forEach(function(b){ b.disabled=true; });
        $('#bBorra').disabled=true;
        var marc=mia.map(function(w,k){ var b=meta[k]&&norma(meta[k])===norma(w); return (b?'✅ ':'❌ ')+esc(w); }).join('  ');
        fin(it,des,ok,'<p><b>Tu frase:</b> '+marc+'</p><p><b>Frase correcta:</b> '+esc(d==='en-es'?it.es:it.text)+'</p><p class="leyenda">Puede haber otras traducciones válidas; aquí se da por buena la de la lista.</p>'); };
    }
  };
}
var INTRO='<p>Ves una frase y la <b>reconstruyes</b> en el otro idioma tocando fichas. Por ejemplo: «How are you» → fichas «tú», «él», «estás», «tener», «Cómo», «comer»… y construyes «Cómo estás tú».</p>'+
  '<p class="leyenda">Cuatro pasos por frase: primero del inglés al español con pocas fichas de más; después, al revés (del español al inglés) y con muchas más trampas. Si aciertas, la frase sube de paso; si fallas, baja.</p>';

function poolVX(L,vistos,pool,frEn,frEs){ if(!(typeof ES_CURSO==='function'&&ES_CURSO())||typeof VX==='undefined') return;
  VX.forEach(function(e){ if(e.nivel!==L||!e.exEn||!e.exEs) return; var a=palabrasDe(e.exEn), b=palabrasDe(e.exEs), k=norma(e.exEn);
    if(a.length>=2&&a.length<=12&&b.length>=2&&b.length<=12&&!vistos[k]&&pool.length<400){ vistos[k]=1; pool.push({id:e.id+'_ejes',v:VZ(),text:e.exEn,es:e.exEs}); a.forEach(function(w){ var n=norma(w); frEn[n]=frEn[n]||{w:w,c:0}; frEn[n].c++; }); b.forEach(function(w){ var n=norma(w); frEs[n]=frEs[n]||{w:w,c:0}; frEs[n].c++; }); } }); }
function crea(){
  if(typeof MODULOS==='undefined'||typeof RENDER==='undefined'||window._recOk) return; window._recOk=1; instala();
  ['A1','A2','B1','B2','C1','C2'].forEach(function(L){
    var pool=[], vistos={}, frEn={}, frEs={};
    MODULOS.forEach(function(m){ if(m.nivel!==L||m.examen||m.prueba||m.destreza==='escalera'||m.destreza==='reconstruir') return;
      (m.items||[]).forEach(function(it){ if((it.t==='dict'||it.t==='shadow')&&it.text&&it.es&&it.id){
        var a=palabrasDe(it.text), b=palabrasDe(it.es), k=norma(it.text);
        if(a.length>=2&&a.length<=12&&b.length>=2&&b.length<=12&&!vistos[k]){ vistos[k]=1; pool.push({id:it.id,v:it.v||VZ(),text:it.text,es:it.es}); a.forEach(function(w){ var n=norma(w); frEn[n]=frEn[n]||{w:w,c:0}; frEn[n].c++; }); b.forEach(function(w){ var n=norma(w); frEs[n]=frEs[n]||{w:w,c:0}; frEs[n].c++; }); } } }); });
    poolVX(L,vistos,pool,frEn,frEs);
    if(pool.length<4) return;
    function trampasDe(fr){ return Object.keys(fr).map(function(k){ return {w:fr[k].w,s:fr[k].c+Math.random()*2}; }).sort(function(a,b){ return b.s-a.s; }).slice(0,80).map(function(x){ return x.w; }); }
    var tr={'en-es':trampasDe(frEs),'es-en':trampasDe(frEn)};
    function lote(){
      var E=P().rcn||{}, ord=pool.map(function(f){ var e=E[f.id], pend=e&&e.n>0&&!e.dom?0:1; return {f:f,p:e&&typeof e.p==='number'?e.p:(INICIO[L]||0),pr:pend,r:Math.random()}; }).sort(function(a,b){ return a.p-b.p||a.pr-b.pr||a.r-b.r; });
      return shuffle(ord.slice(0,TAM).map(function(o){ var f=o.f; return {t:'reconstruir',des:'reconstruir',id:f.id,v:f.v,text:f.text,es:f.es,lvl:L,trampas:tr}; }));
    }
    var mod={id:'reconstruir_'+L.toLowerCase(),nivel:L,destreza:'reconstruir',orden:98,titulo:'Reconstruir frases',intro:INTRO,items:lote()};
    mod.renovar=function(){ mod.items=lote(); };
    MODULO(mod);
  });
}
window.crearReconstruir=crea;
})();
