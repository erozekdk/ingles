/* Fonora · cielo nocturno: Vía Láctea difusa con nubes de polvo + estrellas de distintos tamaños y colores.
   Las más brillantes parpadean (animación CSS, sin coste). Se pinta una sola vez (y al cambiar el tamaño de ventana). */
(function(){
  function rng(s){s=s>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
  // ruido de valor sencillo y reproducible
  function crearRuido(seed,n){var r=rng(seed),g=[],i;for(i=0;i<n*n;i++)g.push(r());
    return function(x,y){var x0=Math.floor(x),y0=Math.floor(y),tx=x-x0,ty=y-y0;tx=tx*tx*(3-2*tx);ty=ty*ty*(3-2*ty);
      function v(a,b){return g[((b%n+n)%n)*n+((a%n+n)%n)];}
      return (v(x0,y0)*(1-tx)+v(x0+1,y0)*tx)*(1-ty)+(v(x0,y0+1)*(1-tx)+v(x0+1,y0+1)*tx)*ty;};}
  var n1=crearRuido(7,64),n2=crearRuido(19,64);
  function fbm(x,y){return n1(x,y)*.55+n1(x*2.1+5,y*2.1)*.28+n1(x*4.3,y*4.3+9)*.17;}

  var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:-3;pointer-events:none';
  var tw=document.createElement('div');tw.setAttribute('aria-hidden','true');
  tw.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none;overflow:hidden';
  document.body.insertBefore(tw,document.body.firstChild);document.body.insertBefore(cv,document.body.firstChild);

  var foto=new Image();foto.src='cielo.jpg';foto.onload=function(){dibuja();};   // Imagen: ESO (eso0931a), NGC 4945
  var COL=[[255,255,255],[255,255,255],[255,255,255],[205,222,255],[190,210,255],[255,238,205],[255,222,175],[255,196,160]];
  function dibuja(){
    var w=Math.max(320,window.innerWidth),h=Math.max(320,window.innerHeight),dpr=Math.min(window.devicePixelRatio||1,1.5);
    cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);var c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#000103';c.fillRect(0,0,w,h);
    // --- Foto real (ESO, NGC 4945): se ajusta a pantalla, se oscurece y se aparta el centro del texto
    if(foto.complete&&foto.naturalWidth){
      var s=Math.max(w/foto.naturalWidth,h/foto.naturalHeight),iw=foto.naturalWidth*s,ih=foto.naturalHeight*s;
      var dx=(w-iw)*(w>h?.78:.5),dy=(h-ih)*.5;                                             // en pantallas anchas, la galaxia queda hacia la derecha
      c.save();c.globalAlpha=.9;c.drawImage(foto,dx,dy,iw,ih);c.restore();
      var gl=c.createLinearGradient(0,0,w,0);gl.addColorStop(0,'rgba(0,1,3,.5)');gl.addColorStop(.5,'rgba(0,1,3,.15)');gl.addColorStop(1,'rgba(0,1,3,0)');
      c.fillStyle=gl;c.fillRect(0,0,w,h);
      c.fillStyle='rgba(0,1,3,.5)';c.fillRect(0,0,w,h);                                    // oscurece toda la foto: negro profundo, protagonismo bajo
    }
    var r=rng(2027),i,b=document.createDocumentFragment(),vivas=0;tw.innerHTML='';
    // estrellas que parpadean (se añaden sobre las de la foto)
    for(i=0;i<420&&vivas<90;i++){
      var sx=r()*w,sy=r()*h,m=Math.pow(r(),2.2),rad=.55+m*1.5,col=COL[Math.floor(r()*COL.length)];
      if(m<.18)continue;vivas++;var e=document.createElement('i'),dd=(rad*2.1).toFixed(1);
      e.style.cssText='position:absolute;left:'+(sx/w*100).toFixed(2)+'%;top:'+(sy/h*100).toFixed(2)+'%;width:'+dd+'px;height:'+dd+'px;margin:-'+(dd/2)+'px 0 0 -'+(dd/2)+'px;border-radius:50%;background:rgb('+col[0]+','+col[1]+','+col[2]+');box-shadow:0 0 '+(rad*3.8).toFixed(1)+'px '+(rad*1.2).toFixed(1)+'px rgba('+col[0]+','+col[1]+','+col[2]+',.85);animation:centella '+(2.2+r()*5).toFixed(2)+'s ease-in-out '+(-r()*8).toFixed(2)+'s infinite'+(r()<.5?' alternate':'');
      e.className=r()<.5?'tA':'tB';b.appendChild(e);
    }
    // unas pocas estrellas muy brillantes con destello en cruz
    for(i=0;i<7;i++){var bx=r()*w,by=r()*h*.85,bl=7+r()*7;c.strokeStyle='rgba(235,245,255,.6)';c.lineWidth=.7;c.beginPath();c.moveTo(bx-bl,by);c.lineTo(bx+bl,by);c.moveTo(bx,by-bl);c.lineTo(bx,by+bl);c.stroke();
      var gg=c.createRadialGradient(bx,by,0,bx,by,5);gg.addColorStop(0,'rgba(255,255,255,.95)');gg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gg;c.beginPath();c.arc(bx,by,5,0,6.2832);c.fill();}
    tw.appendChild(b);
  }
  var t=null;
  function pinta(){dibuja();}
  window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(pinta,250);});
  pinta();
})();
