/* Fonora · efectos visuales compartidos (portada y app).
   1) Foco de luz que sigue al puntero en tarjetas.
   2) Aparición suave al hacer scroll (solo en la portada).
   No toca datos ni lógica de la app. Se desactiva con «reducir movimiento». */
(function(){
  // ---- Control de zoom (regla con aguja). Funciona siempre, también con «reducir movimiento». ----
  function iniciaZoom(){
    var el=document.querySelector('.zoom'), api=window.fzoomApi; if(!el||!api||el.dataset.ok)return; el.dataset.ok='1';
    var dial=el.querySelector('.zdial'), val=el.querySelector('.zv'), n=Math.round((api.max-api.min)/api.step)+1, i, ticks=[];
    dial.setAttribute('role','slider'); dial.setAttribute('tabindex','0'); dial.setAttribute('aria-label','Tamaño del texto');
    for(i=0;i<n;i++){var t=document.createElement('i'); t.style.height=(.42+.78*i/(n-1)).toFixed(2)+'rem'; dial.appendChild(t); ticks.push(t);}
    function idx(){return Math.max(0,Math.min(n-1,Math.round((api.get()-api.min)/api.step)));}
    function pon(k){k=Math.max(0,Math.min(n-1,k)); api.set(+(api.min+k*api.step).toFixed(3));}
    function pinta(c){ticks.forEach(function(t,k){t.className=k<c?'on':(k===c?'cur':'');}); val.textContent=api.pct(api.min+c*api.step);}
    window.fzRefresh=function(){var c=idx(); pinta(c); dial.setAttribute('aria-valuemin','0'); dial.setAttribute('aria-valuemax',String(n-1)); dial.setAttribute('aria-valuenow',String(c)); dial.setAttribute('aria-valuetext',api.pct(api.get()));};
    /* Mientras se arrastra solo se previsualiza la aguja; el zoom se aplica al soltar (si no, el diseño se mueve bajo el puntero y salta sin parar) */
    var arr=false, pend=0;
    function kde(e){var r=dial.getBoundingClientRect(), f=(e.clientX-r.left-6)/(r.width-12); return Math.max(0,Math.min(n-1,Math.round(f*(n-1))));}
    dial.addEventListener('pointerdown',function(e){arr=true;try{dial.setPointerCapture(e.pointerId);}catch(x){} pend=kde(e); pinta(pend); el.classList.add('arrastra'); e.preventDefault();});
    dial.addEventListener('pointermove',function(e){if(arr){var k=kde(e); if(k!==pend){pend=k; pinta(k);}}});
    function suelta(ap){if(!arr)return; arr=false; el.classList.remove('arrastra'); if(ap)pon(pend); window.fzRefresh();}
    dial.addEventListener('pointerup',function(){suelta(true);}); dial.addEventListener('pointercancel',function(){suelta(false);});
    dial.addEventListener('keydown',function(e){var c=idx(); if(e.key==='ArrowRight'||e.key==='ArrowUp'){pon(c+1);e.preventDefault();} else if(e.key==='ArrowLeft'||e.key==='ArrowDown'){pon(c-1);e.preventDefault();} else if(e.key==='Home'){pon(0);e.preventDefault();} else if(e.key==='End'){pon(n-1);e.preventDefault();}});
    window.fzRefresh();
  }
  iniciaZoom(); document.addEventListener('DOMContentLoaded',iniciaZoom);

  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (quieto) return;
  var SEL = '.card,.mod,.tile,.precio';
  document.addEventListener('pointermove', function(e){
    var t = e.target && e.target.closest ? e.target.closest(SEL) : null;
    if (!t) return;
    var r = t.getBoundingClientRect();
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    t.style.setProperty('--my', (e.clientY - r.top) + 'px');
    var k = Math.min(9, 2600 / r.width); var nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
    t.style.setProperty('--ry', (nx * k).toFixed(2) + 'deg');
    t.style.setProperty('--rx', (-ny * k).toFixed(2) + 'deg');
  }, {passive:true});

  // Solo en la portada (tiene la órbita con id «sistema»)
  if (document.getElementById('sistema') && 'IntersectionObserver' in window){
    var els = document.querySelectorAll('.mod,.precio,section h2');
    var io = new IntersectionObserver(function(es){
      es.forEach(function(x){ if (x.isIntersecting){ x.target.classList.add('vis'); io.unobserve(x.target); } });
    }, {threshold:.15});
    els.forEach(function(el,i){ el.classList.add('rv'); el.addEventListener('transitionend', function f(ev){ if(ev.propertyName==='transform' && el.classList.contains('vis')){ el.classList.remove('rv','vis'); el.style.transitionDelay=''; el.removeEventListener('transitionend',f);} }); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  }
})();
