/* gramatica_extra.js — Más métodos de repetición dentro de los módulos de gramática, generados a partir de las propias frases del módulo:
   «Oír y elegir la frase», «Ordenar la frase oída», «Encontrar el error» y «Dictado». Todos suenan con la voz del navegador (en la versión definitiva, Azure). */
(function(){
'use strict';
var FASE={mc:0,gap:1,goir:2,gordena:3,gerror:4,gdicta:5};
var ESP=/[¿¡ñ]|\b(el|la|los|las|que|una|por|con|para|está|soy|eres|yo|tú)\b/i;
function llenar(q,resp){ var base=String(q).replace(/\s*\([^)]*\)\s*$/,''); return base.replace(/(\s*)___/,function(m,sp){ return /^['’]/.test(resp)?resp:sp+resp; }); }
function valida(q){ q=String(q||''); return q.split('___').length===2&&!ESP.test(q); }
function norma(t){ return String(t).toLowerCase().replace(/[’‘]/g,"'").replace(/[.,;:!?"“”()]/g,'').replace(/\s+/g,' ').trim(); }
function toks(t){ return String(t).trim().split(/\s+/); }
function fuentes(m){ var r=[];
  (m.items||[]).forEach(function(it){
    if(it.t==='mc'&&valida(it.q)&&it.ops&&it.ops.length>=2){ var ok=it.ops[it.ok], full=llenar(it.q,ok); r.push({tipo:'mc',full:full,valid:[full],wrongs:it.ops.filter(function(o,i){ return i!==it.ok; }).map(function(o){ return llenar(it.q,o); })}); }
    else if(it.t==='gap'&&valida(it.q)&&it.a&&it.a.length){ var v=[]; it.a.forEach(function(x){ var f=llenar(it.q,x); if(v.indexOf(f)<0) v.push(f); }); r.push({tipo:'gap',full:v[0],valid:v,wrongs:[]}); } });
  return r; }
function ids(L){ return L; }
window.frasesGramatica=function(L){ var out=[], n=0;
  MODULOS.forEach(function(m){ if(m.nivel!==L||m.destreza!=='gramatica') return; fuentes(m._orig?{items:m._orig}:m).forEach(function(f){ n++; out.push({id:'gr_'+L+'_'+n,text:f.full}); }); });
  return out; };
window.ampliarGramatica=function(m){
  if(m.destreza!=='gramatica'||m._amp) return; m._amp=1; m._orig=m.items.slice();
  var src=fuentes(m), extra=[], ci={mc:0,gap:0}, secMc=['goir','gordena','gerror','gdicta'], secGap=['gordena','gdicta'];
  src.forEach(function(f,i){
    var tipo=f.tipo==='mc'?secMc[ci.mc++%secMc.length]:secGap[ci.gap++%secGap.length];
    if(tipo==='goir'&&f.wrongs.length<2) tipo='gordena';
    if(tipo==='gerror'&&!f.wrongs.length) tipo='gdicta';
    extra.push({t:tipo,des:'gramatica',full:f.full,valid:f.valid,wrongs:f.wrongs,v:'gbF'}); });
  var todos=m.items.concat(extra).map(function(x,i){ return {x:x,i:i}; });
  todos.sort(function(a,b){ return (FASE[a.x.t]||0)-(FASE[b.x.t]||0)||a.i-b.i; });
  m.items=todos.map(function(o){ return o.x; });
};
function dice(t){ pararAudio(); return hablarNavegador(t,'gbF',DB.aj.vel||1); }
function barra(){ return '<div class="botones"><button class="pri" id="gPlay">▶ Escuchar</button>'+selVel()+'</div>'; }
function oye(it){ var b=$('#gPlay'); if(b) b.onclick=function(){ dice(it.full); }; setTimeout(function(){ dice(it.full); },250); }
function reg(ok,des){ registrar(ok,des); contar(ok); }
function instala(){
  /* 1) Oír y elegir la frase */
  RENDER.goir={
    html:function(it){ it._o=shuffle([it.full].concat(shuffle(it.wrongs.slice()).slice(0,3)));
      return '<div class="q">🎧 Escucha y marca la frase correcta</div>'+barra()+'<div class="ops">'+it._o.map(function(o,i){ return '<button data-op="'+i+'">'+esc(o)+'</button>'; }).join('')+'</div><div id="fb"></div>'; },
    bind:function(it,des){ oye(it);
      document.querySelectorAll('[data-op]').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.op, ok=it._o[i]===it.full; reg(ok,des);
        document.querySelectorAll('[data-op]').forEach(function(x){ x.disabled=true; if(it._o[+x.dataset.op]===it.full) x.classList.add('ok'); }); if(!ok) b.classList.add('mal');
        $('#fb').innerHTML='<div class="fb '+(ok?'bien':'malo')+'"><b>'+(ok?'✔ ¡Correcto!':'✖ Fallaste. La que sonaba lleva ✔.')+'</b><br>'+esc(it.full)+'</div>'; siguienteBtn(); }; }); } };
  /* 2) Ordenar la frase oída */
  RENDER.gordena={
    html:function(it){ return '<div class="q">🧩 Escucha y ordena la frase</div>'+barra()+'<div class="rlinea" id="rLinea"></div><div class="rbanco" id="rBanco"></div><div id="fb"></div>'; },
    bind:function(it,des){ oye(it); var meta=toks(it.full), fichas=shuffle(meta.map(function(w,i){ return {t:w,i:i}; })), linea=[];
      function pinta(){ var L=$('#rLinea'), B=$('#rBanco'); L.innerHTML=''; B.innerHTML='';
        linea.forEach(function(i){ var f=fichas.filter(function(x){ return x.i===i; })[0], b=document.createElement('button'); b.className='rficha'; b.textContent=f.t; b.title='Toca para quitarla'; b.onclick=function(){ linea.splice(linea.indexOf(i),1); pinta(); }; L.appendChild(b); });
        if(!linea.length) L.innerHTML='<span class="leyenda">Toca las palabras en el orden en que las oyes…</span>';
        fichas.forEach(function(f){ var b=document.createElement('button'); b.className='rficha'; b.textContent=f.t; b.disabled=linea.indexOf(f.i)>=0; b.onclick=function(){ linea.push(f.i); pinta(); }; B.appendChild(b); });
        var c=$('#bComp'); if(c) c.disabled=!linea.length; }
      pinta(); pie('<button class="pri" id="bComp" disabled>Comprobar</button><button id="bBorra">↺ Empezar de nuevo</button>');
      $('#bBorra').onclick=function(){ linea=[]; pinta(); };
      $('#bComp').onclick=function(){ var mia=linea.map(function(i){ return fichas.filter(function(x){ return x.i===i; })[0].t; }).join(' '), ok=it.valid.some(function(v){ return norma(v)===norma(mia); });
        document.querySelectorAll('.rficha').forEach(function(b){ b.disabled=true; }); $('#bBorra').disabled=true; reg(ok,des); marcaCampo($('#rLinea'),ok);
        $('#fb').innerHTML='<div class="fb '+(ok?'bien':'malo')+'"><b>'+(ok?'✅ ¡Bien!':'❌ Todavía no.')+'</b><p><b>Tu frase:</b> '+esc(mia)+'</p><p><b>Frase correcta:</b> '+esc(it.full)+'</p></div>'; siguienteBtn(); }; } };
  /* 3) Encontrar el error */
  RENDER.gerror={
    html:function(it){ return '<div class="q">🔎 Encuentra el error: toca la palabra que está mal</div><div class="leyenda">La frase tiene un fallo de gramática. Tócalo.</div><div class="rbanco" id="rBanco"></div><div id="fb"></div>'; },
    bind:function(it,des){ var mal=it.wrongs[Math.floor(Math.random()*it.wrongs.length)], a=toks(it.full), b=toks(mal), p=0, s=0;
      while(p<a.length&&p<b.length&&a[p]===b[p]) p++; while(s<a.length-p&&s<b.length-p&&a[a.length-1-s]===b[b.length-1-s]) s++;
      var ini=p, fin=b.length-s-1, B=$('#rBanco'), hecho=false; if(fin<ini){ ini=Math.max(0,p-1); fin=Math.min(b.length-1,p); }
      b.forEach(function(w,i){ var x=document.createElement('button'); x.className='rficha'; x.textContent=w;
        x.onclick=function(){ if(hecho) return; hecho=true; var ok=i>=ini&&i<=fin; reg(ok,des);
          Array.prototype.forEach.call(B.children,function(c,j){ c.disabled=true; if(j>=ini&&j<=fin) c.className='rficha ok'; }); if(!ok) x.className='rficha mal';
          $('#fb').innerHTML='<div class="fb '+(ok?'bien':'malo')+'"><b>'+(ok?'✅ ¡Lo encontraste!':'❌ El error estaba en la palabra marcada.')+'</b><p><b>Frase correcta:</b> '+esc(it.full)+'</p></div>'; dice(it.full); siguienteBtn(); };
        B.appendChild(x); }); } };
  /* 4) Dictado */
  RENDER.gdicta={
    html:function(it){ return '<div class="q">✍️ Dictado: escucha y escribe la frase</div>'+barra()+'<textarea id="tIn" placeholder="Escribe aquí lo que oyes…" spellcheck="false" autocapitalize="off"></textarea><div id="fb"></div>'; },
    bind:function(it,des){ oye(it); pie('<button class="pri" id="bComp">Comprobar</button>');
      $('#bComp').onclick=function(){ var v=$('#tIn').value; if(!v.trim()) return; var mejor=null; it.valid.forEach(function(t){ var c=comparar(t,v); if(!mejor||c.pct>mejor.pct) mejor=c; }); var ok=mejor.pct===100; reg(ok,des); marcaCampo($('#tIn'),ok);
        $('#fb').innerHTML='<div class="fb '+(ok?'bien':'malo')+'"><b>'+(ok?'✅ ¡Perfecto!':'❌ Has acertado el '+mejor.pct+'% de las palabras.')+'</b><div class="texto" style="margin-top:.4rem">'+mejor.html+'</div>'+leyendaDiff+'<p><b>Frase correcta:</b> '+esc(it.full)+'</p></div>'; siguienteBtn(); }; } };
}
/* Frases con un error típico (para el juego «El Cirujano»): se sacan de las opciones incorrectas de los ejercicios de elegir. */
window.errorGram=function(L){ var out=[];
  MODULOS.forEach(function(m){ if(m.nivel!==L||m.destreza!=='gramatica') return;
    fuentes(m._orig?{items:m._orig}:m).forEach(function(f){ if(f.tipo!=='mc') return;
      f.wrongs.forEach(function(mal){ var a=toks(f.full), b=toks(mal), p=0, s=0;
        while(p<a.length&&p<b.length&&a[p]===b[p]) p++;
        while(s<a.length-p&&s<b.length-p&&a[a.length-1-s]===b[b.length-1-s]) s++;
        var ini=p, fin=b.length-s-1; if(fin<ini){ ini=Math.max(0,p-1); fin=Math.min(b.length-1,p); }
        if(fin-ini>2||b.length<3) return;
        out.push({full:f.full,mal:mal,words:b,ini:ini,fin:fin}); }); }); });
  return out; };
window.ampliarGramaticas=function(){ if(typeof MODULOS==='undefined'||typeof RENDER==='undefined') return; if(!window._gxOk){ window._gxOk=1; instala(); } MODULOS.forEach(window.ampliarGramatica); };
})();
