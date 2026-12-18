/* Fonora · traducción de la interfaz.
   Cómo funciona: el texto original está en español. Cada idioma es un archivo i18n/<id>.js con un diccionario
   {"texto en español": "traducción"}. Números → «#» y nombre del perfil → «@» (se rellenan solos).
   Si falta una traducción, se ve el español (nunca una clave rota). Añadir un idioma = añadir un archivo. */
window.I18N=window.I18N||{};
window.IDIOMAS_UI=[{id:'es',flag:'🇪🇸',n:'Español'},{id:'en',flag:'🇬🇧',n:'English'},{id:'fr',flag:'🇫🇷',n:'Français'},{id:'de',flag:'🇩🇪',n:'Deutsch'},{id:'it',flag:'🇮🇹',n:'Italiano'},{id:'pt',flag:'🇧🇷',n:'Português'},{id:'ru',flag:'🇷🇺',n:'Русский'},{id:'zh',flag:'🇨🇳',n:'中文'},{id:'ja',flag:'🇯🇵',n:'日本語'},{id:'pl',flag:'🇵🇱',n:'Polski'},{id:'nl',flag:'🇳🇱',n:'Nederlands'}];
(function(){
  var lang='es', D=null, nombre='', swap=false, hecho=new WeakMap();
  var SW={'🇬🇧':'🇪🇸','🇪🇸':'🇬🇧','Inglés':'Español','inglés':'español','Español':'Inglés','español':'inglés','English':'Spanish','Spanish':'English'};
  function swapL(s){ return s.replace(/🇬🇧|🇪🇸|\b[Ii]ngl[ée]s\b|\b[Ee]spañol\b|\bEnglish\b|\bSpanish\b/g,function(m){return SW[m]||m;}); }
  function swapX(s){ var P=D&&D.__sw; if(!P) return s; for(var i=0;i<P.length;i++){ var a=P[i][0], b=P[i][1], k='\u0001'+i+'\u0002', j='\u0003'+i+'\u0004'; s=s.split(a).join(k).split(b).join(j); s=s.split(k).join(b).split(j).join(a); } return s; }
  function norm(s){ return s.replace(/\s+/g,' ').trim(); }
  function pre(core){
    var P=D&&D.__pre, R=D&&D.__re, i, x;
    if(P) for(i=0;i<P.length;i++) if(core.indexOf(P[i][0])===0) return P[i][1]+core.slice(P[i][0].length);
    if(R) for(i=0;i<R.length;i++){ x=new RegExp(R[i][0]); if(x.test(core)) return core.replace(x,R[i][1]); }
    return null; }
  function tr(s){
    if(!s||(!D&&!swap)) return s;
    var m=s.match(/^(\s*)([\s\S]*?)(\s*)$/); var core=m[2]; if(!core) return s;
    var nums=[], k=norm(core).replace(/\d+/g,function(x){nums.push(x);return '#';});
    if(nombre.length>1) k=k.split(nombre).join('@');
    var t=D?D[k]:undefined, i=0;
    if((t===undefined||t===null)&&D){ var r=pre(core); if(r!==null){ if(swap) r=swapX(swapL(r)); return m[1]+r+m[3]; } }
    if(t===undefined||t===null){ if(swap&&/^(🇬🇧 |🇪🇸 )?(Inglés|Español|English|Spanish)$|^en (inglés|español)$|→/.test(core)) return m[1]+swapL(core)+m[3]; return s; }
    t=t.replace(/#/g,function(){return nums[i++]!==undefined?nums[i-1]:'#';}).split('@').join(nombre);
    if(swap) t=swapX(swapL(t));
    return m[1]+t+m[3];
  }
  window.tr=tr;
  window.trNS=function(x){ var o=swap; swap=false; try{ return tr(x); }finally{ swap=o; } };
  var NOSKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,CODE:1,NOSCRIPT:1};
  var ATTR=['title','aria-label','placeholder','alt'];
  var INLINE={B:1,I:1,EM:1,STRONG:1,SPAN:1,SMALL:1,BR:1,U:1,MARK:1,A:1};
  function inlineOnly(el){ for(var c=el.firstChild;c;c=c.nextSibling){ if(c.nodeType===1&&(!INLINE[c.tagName]||c.firstElementChild&&!inlineOnly(c))) return false; } return true; }
  function skip(el){ return !el||NOSKIP[el.tagName]||(el.closest&&el.closest('[translate=no],.notr')); }
  function procAttr(n){ ATTR.forEach(function(a){ var v=n.getAttribute&&n.getAttribute(a); if(v){ var t=tr(v); if(t!==v) n.setAttribute(a,t); } }); }
  function proc(n){
    if(n.nodeType===3){ if(skip(n.parentNode)) return; var t=tr(n.nodeValue); if(hecho.get(n)===n.nodeValue) return; if(t!==n.nodeValue){ n.nodeValue=t; hecho.set(n,t); } return; }
    if(n.nodeType!==1||skip(n)) return;
    procAttr(n);
    if(n.firstElementChild&&inlineOnly(n)&&n.textContent.trim()){ var h=n.innerHTML, t2=tr(h); if(t2!==h){ n.innerHTML=t2; return; } }
    for(var c=n.firstChild;c;c=c.nextSibling) proc(c);
  }
  var mo=null;
  function todo(){ mo.disconnect(); try{ proc(document.body); document.title=tr(document.title); }finally{ conecta(); } }
  function conecta(){ mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR}); }
  window.instalarI18n=function(){
    lang=(typeof DB!=='undefined'&&DB.aj&&DB.aj.lang)||'es';
    document.documentElement.lang=lang; document.documentElement.dir=(lang==='ar')?'rtl':'ltr';
    swap=!!(typeof cursoAct==='function'&&cursoAct().learn==='es');
    D=(lang!=='es'&&I18N[lang])||null;
    if(!D&&!swap) return;
    nombre=(typeof DB!=='undefined'&&DB.actual)||'';
    if(window.repintaCursos) repintaCursos();
    ['alert','confirm','prompt'].forEach(function(f){ var o=window[f]; window[f]=function(m,d){ return o.call(window,tr(String(m)),d); }; });
    mo=new MutationObserver(function(recs){
      mo.disconnect();
      try{ recs.forEach(function(r){
        if(r.type==='childList') r.addedNodes.forEach(proc);
        else if(r.type==='characterData') proc(r.target);
        else if(r.type==='attributes') procAttr(r.target);
      }); }finally{ conecta(); }
    });
    todo();
  };

  /* Contenido del curso (significados, explicaciones, enunciados) en el idioma de la interfaz.
     contenido/<id>.js define CONT[id] = {m:{texto español → traducción}, v:{id de palabra → [significado, ejemplo, extra]}}.
     Si algo no está traducido se queda en español (nunca se rompe nada). */
  window.CONT=window.CONT||{}; window.CONT_LANGS=['fr'];
  window.aplicarContenidoUI=function(fase){
    var L=(typeof DB!=='undefined'&&DB.aj&&DB.aj.lang)||'es', C=window.CONT&&CONT[L]; if(!C) return;
    var M=C.m||{}, V=C.v||{};
    var X=window.CONTX&&CONTX[L]; if(X&&X.m){ M=Object.assign({},M,X.m); }
    function tm(o){
      if(Array.isArray(o)){ for(var i=0;i<o.length;i++){ var x=o[i]; if(typeof x==='string'){ if(M.hasOwnProperty(x)) o[i]=M[x]; } else if(x&&typeof x==='object') tm(x); } }
      else if(o&&typeof o==='object'){ for(var k in o){ var y=o[k]; if(typeof y==='string'){ if(M.hasOwnProperty(y)) o[k]=M[y]; } else if(y&&typeof y==='object') tm(y); } }
    }
    if(fase==='pre'){
      var vis={};
      function ve(e){
        if(window.VX_TABLA) return;
        if(!e||vis[e.id]) return; vis[e.id]=1; var r=V[e.id]; if(!r) return;
        if(r[0]) e.es=r[0]; if(r[1]&&e.exEs) e.exEs=r[1]; if(r[2]) e.extra=r[2];
        if(e.audios) e.audios.forEach(function(a){
          if(/_es$/.test(a.id)&&r[0]&&e.audEs!=='-'){ a.text=r[0].replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim(); a.v=(a.v==='esM')?'frM':'frF'; }
          else if(/_ejes$/.test(a.id)&&r[1]){ a.text=r[1]; a.v=(a.v==='esM')?'frM':'frF'; }
        });
      }
      if(typeof VX!=='undefined') VX.forEach(ve);
      if(typeof VXB!=='undefined') VXB.forEach(function(s){ (s.items||[]).forEach(ve); });
    }
    if(typeof MODULOS!=='undefined') tm(MODULOS);
    if(typeof LECCIONES!=='undefined') tm(LECCIONES);
    if(typeof VXB!=='undefined') VXB.forEach(function(s){ (s.items||[]).forEach(function(e){ ['es','exEs','extra'].forEach(function(k){ if(typeof e[k]==='string'&&M.hasOwnProperty(e[k])) e[k]=M[e[k]]; }); }); });
    if(typeof VXB!=='undefined') VXB.forEach(function(s){ ['titulo','intro','nota'].forEach(function(k){ if(s[k]&&M.hasOwnProperty(s[k])) s[k]=M[s[k]]; }); });
  };

  window.aplicarContenidoES=function(){
    var L=(typeof DB!=='undefined'&&DB.aj&&DB.aj.lang)||'es', C=window.CONT&&CONT[L]; if(!C||!C.e) return;
    var E=C.e, V=C.v||{};
    var X=window.CONTX&&CONTX[L]; if(X&&X.e){ E=Object.assign({},E,X.e); }
    function tmE(o){
      if(Array.isArray(o)){ for(var i=0;i<o.length;i++){ var x=o[i]; if(typeof x==='string'){ if(E.hasOwnProperty(x)) o[i]=E[x]; } else if(x&&typeof x==='object') tmE(x); } }
      else if(o&&typeof o==='object'){ for(var k in o){ var y=o[k]; if(typeof y==='string'){ if(E.hasOwnProperty(y)) o[k]=E[y]; } else if(y&&typeof y==='object') tmE(y); } }
    }
    function voz(v){ return /M/.test(v||'')?'frM':'frF'; }
    function ve(e){
      if(!e||e.__fr) return; e.__fr=1; var r=V[e.id];
      if(r){
        if(r[0]) e.es=r[0]; if(r[1]&&e.exEs) e.exEs=r[1];
        if(e.audios) e.audios.forEach(function(a){
          if(/_en$/.test(a.id)&&r[0]){ a.text=r[0].replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim(); a.v=voz(a.v); }
          else if(/_ej$/.test(a.id)&&r[1]){ a.text=r[1]; a.v=voz(a.v); }
        });
      }
      else if((L==='de'||L==='it')&&window.VX_GX&&VX_GX[L]&&VX_GX[L][e.id]){ e.es=VX_GX[L][e.id]; var xx=window.VX_EX&&VX_EX[L]&&VX_EX[L][e.id]; if(xx&&e.exEs) e.exEs=xx; }
      if(e.extra&&E.hasOwnProperty(e.extra)) e.extra=E[e.extra];
    }
    if(typeof VX!=='undefined') VX.forEach(ve);
    if(typeof VXB!=='undefined') VXB.forEach(function(s){ (s.items||[]).forEach(ve); });
    if(typeof MODULOS!=='undefined') tmE(MODULOS);
    if(typeof VXB!=='undefined') tmE(VXB);
    if(typeof LECCIONES!=='undefined') tmE(LECCIONES);
  };
  window.cambiarIdiomaUI=function(id){ DB.aj.lang=id; guardar(); location.reload(); };
})();
