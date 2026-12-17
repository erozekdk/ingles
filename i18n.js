/* Fonora · traducción de la interfaz.
   Cómo funciona: el texto original está en español. Cada idioma es un archivo i18n/<id>.js con un diccionario
   {"texto en español": "traducción"}. Números → «#» y nombre del perfil → «@» (se rellenan solos).
   Si falta una traducción, se ve el español (nunca una clave rota). Añadir un idioma = añadir un archivo. */
window.I18N=window.I18N||{};
window.IDIOMAS_UI=[{id:'es',flag:'🇪🇸',n:'Español'},{id:'en',flag:'🇬🇧',n:'English'}];
(function(){
  var lang='es', D=null, nombre='', orig=new WeakMap();
  function norm(s){ return s.replace(/\s+/g,' ').trim(); }
  function tr(s){
    if(!D||!s) return s;
    var m=s.match(/^(\s*)([\s\S]*?)(\s*)$/); var core=m[2]; if(!core) return s;
    var nums=[], k=norm(core).replace(/\d+/g,function(x){nums.push(x);return '#';});
    if(nombre.length>1) k=k.split(nombre).join('@');
    var t=D[k]; if(t===undefined||t===null) return s;
    var i=0; t=t.replace(/#/g,function(){return nums[i++]!==undefined?nums[i-1]:'#';}).split('@').join(nombre);
    return m[1]+t+m[3];
  }
  window.tr=tr;
  var NOSKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,CODE:1,NOSCRIPT:1};
  var ATTR=['title','aria-label','placeholder','alt'];
  var INLINE={B:1,I:1,EM:1,STRONG:1,SPAN:1,SMALL:1,BR:1,U:1,MARK:1,A:1};
  function inlineOnly(el){ for(var c=el.firstChild;c;c=c.nextSibling){ if(c.nodeType===1&&(!INLINE[c.tagName]||c.firstElementChild&&!inlineOnly(c))) return false; } return true; }
  function skip(el){ return !el||NOSKIP[el.tagName]||(el.closest&&el.closest('[translate=no],.notr')); }
  function proc(n){
    if(n.nodeType===3){ if(skip(n.parentNode)) return; var t=tr(n.nodeValue); if(t!==n.nodeValue) n.nodeValue=t; return; }
    if(n.nodeType!==1||skip(n)) return;
    ATTR.forEach(function(a){ var v=n.getAttribute&&n.getAttribute(a); if(v){ var t=tr(v); if(t!==v) n.setAttribute(a,t); } });
    if(n.firstElementChild&&inlineOnly(n)&&n.textContent.trim()){ var h=n.innerHTML, t2=tr(h); if(t2!==h){ n.innerHTML=t2; return; } }
    for(var c=n.firstChild;c;c=c.nextSibling) proc(c);
  }
  var mo=null;
  function todo(){ mo.disconnect(); try{ proc(document.body); document.title=tr(document.title); }finally{ conecta(); } }
  function conecta(){ mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR}); }
  window.instalarI18n=function(){
    lang=(typeof DB!=='undefined'&&DB.aj&&DB.aj.lang)||'es';
    document.documentElement.lang=lang;
    if(lang==='es'||!I18N[lang]) return;
    D=I18N[lang]; nombre=(typeof DB!=='undefined'&&DB.actual)||'';
    ['alert','confirm','prompt'].forEach(function(f){ var o=window[f]; window[f]=function(m,d){ return o.call(window,tr(String(m)),d); }; });
    mo=new MutationObserver(function(recs){
      mo.disconnect();
      try{ recs.forEach(function(r){
        if(r.type==='childList') r.addedNodes.forEach(proc);
        else if(r.type==='characterData') proc(r.target);
        else if(r.type==='attributes') proc(r.target);
      }); }finally{ conecta(); }
    });
    todo();
  };
  window.cambiarIdiomaUI=function(id){ DB.aj.lang=id; guardar(); location.reload(); };
})();
