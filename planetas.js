/* Fonora · texturas de planetas generadas al cargar (sin imágenes externas).
   fabricar(nombre) devuelve una URL de imagen de 128x64 que se repite en horizontal. */
(function(){
  var W=128,H=64;
  function rng(s){s=s>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
  function ruido(seed,cell){
    var r=rng(seed),gx=W/cell,gy=Math.ceil(H/cell)+1,g=[],x,y;
    for(y=0;y<=gy;y++){g[y]=[];for(x=0;x<gx;x++)g[y][x]=r();}
    return function(px,py){
      var fx=px/cell,fy=py/cell,x0=Math.floor(fx),y0=Math.floor(fy),tx=fx-x0,ty=fy-y0;
      tx=tx*tx*(3-2*tx);ty=ty*ty*(3-2*ty);
      var a=g[y0][x0%gx],b=g[y0][(x0+1)%gx],c=g[y0+1][x0%gx],d=g[y0+1][(x0+1)%gx];
      return (a+(b-a)*tx)*(1-ty)+(c+(d-c)*tx)*ty;
    };
  }
  function fbm(seed){var n=[ruido(seed,32),ruido(seed+1,16),ruido(seed+2,8),ruido(seed+3,4)];
    return function(x,y){return n[0](x,y)*.5+n[1](x,y)*.27+n[2](x,y)*.15+n[3](x,y)*.08;};}
  function mez(a,b,t){t=Math.max(0,Math.min(1,t));return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
  // bandas horizontales deformadas por ruido (planetas gaseosos)
  function bandas(paleta,seed,fuerza,freq){
    var f=fbm(seed);
    return function(x,y){var v=y/H*freq+(f(x,y)-.5)*fuerza;v=(Math.sin(v*6.283)+1)/2;
      var i=v*(paleta.length-1),k=Math.floor(i);return mez(paleta[k],paleta[Math.min(k+1,paleta.length-1)],i-k);};
  }
  function craters(base,osc,seed,n){
    var f=fbm(seed),r=rng(seed+9),cs=[],i;
    for(i=0;i<n;i++)cs.push([r()*W,r()*H,2+r()*6]);
    return function(x,y){var v=f(x,y),c=mez(base,osc,(v-.4)*2.2),k,d,dx;
      for(k=0;k<cs.length;k++){dx=Math.abs(x-cs[k][0]);if(dx>W/2)dx=W-dx;d=Math.sqrt(dx*dx+(y-cs[k][1])*(y-cs[k][1]))/cs[k][2];
        if(d<1)c=mez(c,[40,38,36],.45*(1-d*d)); else if(d<1.25)c=mez(c,[225,222,215],.35*(1.25-d)*4);}
      return c;};
  }
  var TIPOS={
    tierra:function(){var f=fbm(11),nu=fbm(77);return function(x,y){var n=f(x,y),c;
      if(n>.53){c=n>.64?mez([140,110,70],[200,180,140],(n-.64)*6):mez([60,130,60],[140,110,70],(n-.53)*9);}
      else c=mez([8,35,100],[30,100,180],(n-.25)*3.5);
      var p=Math.min(y,H-y);if(p<5)c=mez(c,[245,250,255],(5-p)/3);
      var cl=nu(x*1.3,y*.8);if(cl>.55)c=mez(c,[255,255,255],(cl-.55)*4.5);return c;};},
    marte:function(){var f=fbm(21),g=fbm(5);return function(x,y){var n=f(x,y),c=mez([150,65,35],[215,125,70],n*1.4);
      if(g(x,y)>.6)c=mez(c,[85,40,30],.7);var p=Math.min(y,H-y);if(p<3)c=mez(c,[250,250,250],(3-p)/2);return c;};},
    jupiter:function(){var b=bandas([[238,222,196],[190,130,85],[245,230,205],[170,105,70],[230,205,170],[150,95,65]],31,.6,3),r=rng(3);
      return function(x,y){var c=b(x,y),dx=x-45,dy=(y-H*.64)*1.9,d=Math.sqrt(dx*dx*.35+dy*dy)/6;
        if(d<1)c=mez(c,[190,70,45],.85*(1-d*d*.6));return c;};},
    saturno:function(){return bandas([[232,210,160],[205,175,120],[240,222,175],[215,190,140]],41,.35,4);},
    venus:function(){return bandas([[235,205,140],[215,170,100],[245,222,165],[205,160,95]],51,1.6,2);},
    mercurio:function(){return craters([140,135,130],[95,90,88],61,26);},
    luna:function(){return craters([185,183,178],[110,108,106],71,22);},
    ceres:function(){return craters([120,115,110],[70,66,64],81,30);},
    urano:function(){return bandas([[165,232,236],[140,215,225],[175,238,240]],91,.2,2);},
    neptuno:function(){var b=bandas([[40,80,215],[60,110,235],[30,60,185],[70,125,240]],101,.5,3);
      return function(x,y){var c=b(x,y),dx=x-70,dy=(y-H*.58)*1.7,d=Math.sqrt(dx*dx*.4+dy*dy)/6;if(d<1)c=mez(c,[12,25,110],.8*(1-d*d*.5));return c;};},
    pluton:function(){var f=fbm(111);return function(x,y){var n=f(x,y),c=mez([150,110,90],[215,190,165],n*1.5),dx=x-50,dy=y-H*.5,d=Math.sqrt(dx*dx*.3+dy*dy*1.2)/10;
      if(d<1)c=mez(c,[240,225,205],.8*(1-d));return c;};},
    io:function(){var f=fbm(121),r=rng(8),pts=[],i;for(i=0;i<14;i++)pts.push([r()*W,r()*H]);
      return function(x,y){var c=mez([225,205,70],[240,225,120],f(x,y)),k,dx,d;
        for(k=0;k<pts.length;k++){dx=Math.abs(x-pts[k][0]);if(dx>W/2)dx=W-dx;d=Math.sqrt(dx*dx+(y-pts[k][1])*(y-pts[k][1]));if(d<4)c=mez(c,[170,70,25],.85*(1-d/4));}
        return c;};},
    europa:function(){var f=fbm(131),g=fbm(133);return function(x,y){var c=mez([232,226,214],[205,190,165],f(x,y)),l=Math.abs(g(x,y)-.5);
      if(l<.022)c=mez(c,[150,95,60],.8);return c;};},
    titan:function(){var f=fbm(141);return function(x,y){return mez([205,140,60],[230,175,90],f(x,y)*1.3);};},
    triton:function(){var f=fbm(151);return function(x,y){var n=f(x,y),c=mez([225,195,190],[240,225,220],n*1.5);if(n>.58)c=mez(c,[170,190,215],.5);return c;};}
  };
  window.fabricar=function(nombre){
    var cv=document.createElement('canvas');cv.width=W;cv.height=H;var cx=cv.getContext('2d'),im=cx.createImageData(W,H),f=(TIPOS[nombre]||TIPOS.luna)(),x,y,i,c;
    for(y=0;y<H;y++)for(x=0;x<W;x++){c=f(x,y);i=(y*W+x)*4;im.data[i]=c[0];im.data[i+1]=c[1];im.data[i+2]=c[2];im.data[i+3]=255;}
    cx.putImageData(im,0,0);return cv.toDataURL('image/png');
  };
})();
