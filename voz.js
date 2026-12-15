/* voz.js — Comparación de voz LOCAL (sin IA, sin enviar nada a ningún servidor).
   Todo se calcula en tu dispositivo con matemáticas de señal clásicas:
   FFT (espectrograma), autocorrelación (tono), LPC (formantes de las vocales) y DTW (alineación en el tiempo).
   API: VozLab.comparar(urlOriginal, urlMia, contenedorHTML) → Promise */
(function(){
'use strict';
var FS=16000, FRAME=400, HOP=160, NFFT=512, NBIN=161;   // 25 ms de ventana, 10 ms de salto, espectro hasta 5 kHz

/* ---------- utilidades ---------- */
function fft(re,im){
  var n=re.length,i,j=0,k,t;
  for(i=0;i<n-1;i++){ if(i<j){ t=re[i];re[i]=re[j];re[j]=t; t=im[i];im[i]=im[j];im[j]=t; } k=n>>1; while(k<=j){ j-=k; k>>=1; } j+=k; }
  for(var len=2;len<=n;len<<=1){
    var ang=-2*Math.PI/len, wr=Math.cos(ang), wi=Math.sin(ang), h=len>>1;
    for(i=0;i<n;i+=len){ var cr=1,ci=0;
      for(k=0;k<h;k++){ var a=i+k,b=a+h, xr=re[b]*cr-im[b]*ci, xi=re[b]*ci+im[b]*cr;
        re[b]=re[a]-xr; im[b]=im[a]-xi; re[a]+=xr; im[a]+=xi;
        var nr=cr*wr-ci*wi; ci=cr*wi+ci*wr; cr=nr; } }
  }
}
function mediana(a){ if(!a.length) return NaN; var b=a.slice().sort(function(x,y){return x-y;}), m=b.length>>1; return b.length%2?b[m]:(b[m-1]+b[m])/2; }
function media(a){ var s=0; for(var i=0;i<a.length;i++) s+=a[i]; return a.length?s/a.length:NaN; }
function desv(a){ var m=media(a),s=0; for(var i=0;i<a.length;i++) s+=(a[i]-m)*(a[i]-m); return a.length?Math.sqrt(s/a.length):NaN; }
function pearson(x,y){ var mx=media(x),my=media(y),sxy=0,sxx=0,syy=0; for(var i=0;i<x.length;i++){ var dx=x[i]-mx,dy=y[i]-my; sxy+=dx*dy; sxx+=dx*dx; syy+=dy*dy; } return (sxx>0&&syy>0)?sxy/Math.sqrt(sxx*syy):0; }
function suavizaMed(v,r){ var o=v.slice(); for(var i=0;i<v.length;i++){ var w=[]; for(var k=-r;k<=r;k++){ var x=v[i+k]; if(x===x&&x!==undefined) w.push(x); } o[i]=(v[i]===v[i]&&w.length>r)?mediana(w):NaN; } return o; }
function limita(x,a,b){ return Math.max(a,Math.min(b,x)); }

/* ---------- decodificar y recortar silencios ---------- */
function decodificar(url){
  return fetch(url).then(function(r){ if(!r.ok) throw new Error('No se pudo leer el audio ('+r.status+')'); return r.arrayBuffer(); }).then(function(buf){
    var C=window.OfflineAudioContext||window.webkitOfflineAudioContext, ctx=new C(1,1,FS);
    return new Promise(function(ok,ko){ var p=ctx.decodeAudioData(buf,ok,ko); if(p&&p.then) p.then(ok,ko); });
  }).then(function(ab){
    var n=ab.length, nc=ab.numberOfChannels, x=new Float32Array(n);
    for(var c=0;c<nc;c++){ var d=ab.getChannelData(c); for(var i=0;i<n;i++) x[i]+=d[i]/nc; }
    return x;
  });
}
function recorta(x){
  var nf=Math.max(1,Math.floor((x.length-FRAME)/HOP)+1), e=new Float32Array(nf), mx=-200;
  for(var f=0;f<nf;f++){ var s=0,o=f*HOP; for(var i=0;i<FRAME;i++){ var v=x[o+i]||0; s+=v*v; } e[f]=10*Math.log10(s/FRAME+1e-10); if(e[f]>mx) mx=e[f]; }
  var piso=Math.min.apply(null,Array.prototype.slice.call(e)), umbral=Math.max(mx-32,piso+8), a=0,b=nf-1;
  while(a<nf&&e[a]<umbral) a++; while(b>a&&e[b]<umbral) b--;
  if(b<=a) return null;
  var ini=Math.max(0,(a-6)*HOP), fin=Math.min(x.length,(b+6)*HOP+FRAME), y=x.slice(ini,fin), pico=0;
  for(var k=0;k<y.length;k++) pico=Math.max(pico,Math.abs(y[k])); if(pico<1e-4) return null;
  for(k=0;k<y.length;k++) y[k]/=pico;
  return y;
}

/* ---------- calidad de la grabación (avisos) ---------- */
function calidad(x){
  var nf=Math.max(1,Math.floor((x.length-FRAME)/HOP)+1), e=[], pico=0, sat=0, i, f;
  for(i=0;i<x.length;i++){ var a=Math.abs(x[i]); if(a>pico) pico=a; if(a>=.98) sat++; }
  for(f=0;f<nf;f++){ var s=0,o=f*HOP; for(i=0;i<FRAME;i++){ var v=x[o+i]||0; s+=v*v; } e.push(10*Math.log10(s/FRAME+1e-10)); }
  var o2=e.slice().sort(function(p,q){return p-q;}), suelo=o2[Math.floor(o2.length*.1)], tope=o2[o2.length-1], snr=tope-suelo, av=[];
  if(pico<.03) av.push('La grabación suena muy baja: acércate al micrófono o habla más alto.');
  if(sat>x.length*.002) av.push('La grabación está saturada (suena “rota”): aléjate un poco del micrófono o habla más bajo.');
  if(snr<25) av.push('Hay bastante ruido de fondo (diferencia de '+Math.round(snr)+' dB entre tu voz y el ruido). Las medidas, sobre todo las de vocales, pueden salir peor de lo que merecen.');
  return av;
}

/* ---------- banco de filtros mel + DCT (para alinear) ---------- */
var MEL=(function(){
  var NM=26, lo=80, hi=7600, mel=function(f){return 2595*Math.log10(1+f/700);}, inv=function(m){return 700*(Math.pow(10,m/2595)-1);};
  var pts=[],i; for(i=0;i<NM+2;i++) pts.push(inv(mel(lo)+(mel(hi)-mel(lo))*i/(NM+1)));
  var bins=pts.map(function(f){return Math.floor((NFFT+1)*f/FS);}), bank=[];
  for(i=1;i<=NM;i++){ var w=new Float32Array(NFFT/2+1); for(var k=bins[i-1];k<bins[i];k++) w[k]=(k-bins[i-1])/Math.max(1,bins[i]-bins[i-1]); for(k=bins[i];k<bins[i+1];k++) w[k]=(bins[i+1]-k)/Math.max(1,bins[i+1]-bins[i]); bank.push(w); }
  var dct=[]; for(var c=1;c<=12;c++){ var row=new Float32Array(NM); for(var m=0;m<NM;m++) row[m]=Math.cos(Math.PI*c*(m+.5)/NM); dct.push(row); }
  return {bank:bank,dct:dct,NM:NM};
})();
var HANN=(function(){ var w=new Float32Array(FRAME); for(var i=0;i<FRAME;i++) w[i]=.5-.5*Math.cos(2*Math.PI*i/(FRAME-1)); return w; })();

/* ---------- tono por autocorrelación ---------- */
function tono(x,centro){
  var L=640, ini=centro-(L>>1); if(ini<0||ini+L>x.length) return 0;
  var r0=0,i,lag; for(i=0;i<L;i++) r0+=x[ini+i]*x[ini+i]; if(r0<1e-6) return 0;
  var mn=40, mx=230, r=new Float32Array(mx+2);
  for(lag=mn-1;lag<=mx+1;lag++){ var s=0,e=0; for(i=0;i+lag<L;i++){ s+=x[ini+i]*x[ini+i+lag]; e+=x[ini+i+lag]*x[ini+i+lag]; } r[lag]=s/Math.sqrt(r0*(e+1e-9)); }
  var best=0,bl=0; for(lag=mn;lag<=mx;lag++) if(r[lag]>best&&r[lag]>=r[lag-1]&&r[lag]>=r[lag+1]){ best=r[lag]; bl=lag; }
  if(best<.5) return 0;
  for(lag=mn;lag<bl;lag++) if(r[lag]>=.9*best&&r[lag]>=r[lag-1]&&r[lag]>=r[lag+1]){ bl=lag; break; }   // evita saltos de octava
  // interpolación parabólica
  var a=r[bl-1],b=r[bl],c=r[bl+1],den=a-2*b+c, d=den!==0?.5*(a-c)/den:0;
  return FS/(bl+limita(d,-1,1));
}

/* ---------- envolvente espectral (la «huella» de cada vocal) ---------- */
// Se suaviza el espectro de cada fotograma con pocos coeficientes cepstrales: queda solo la silueta que dibuja la forma de la boca, sin los armónicos de la voz.
var NENV=56, LO=Math.log(250), HI=Math.log(4200);
function envolvente(sp){
  var NC=14, c=new Float64Array(NC), k,q;
  for(q=0;q<NC;q++){ var t=0; for(k=0;k<NBIN;k++) t+=sp[k]*Math.cos(Math.PI*q*(k+.5)/NBIN); c[q]=t*(q?2:1)/NBIN; }
  var out=new Float32Array(NBIN); for(k=0;k<NBIN;k++){ var v=0; for(q=0;q<NC;q++) v+=c[q]*Math.cos(Math.PI*q*(k+.5)/NBIN); out[k]=v; }
  return out;
}
// Muestra la envolvente en una rejilla logarítmica de frecuencias; «c» estira tu espectro al tamaño de boca del original. Se quitan volumen e inclinación general.
function perfilEnv(env,c){
  var out=new Float32Array(NENV), i, xs=0, ys=0, df=FS/NFFT;
  for(i=0;i<NENV;i++){ var f=Math.exp(LO+(HI-LO)*i/(NENV-1))/c, x=f/df, k0=Math.floor(x), t=x-k0; if(k0<0) k0=0; if(k0>=NBIN-1){ k0=NBIN-2; t=1; } out[i]=env[k0]*(1-t)+env[k0+1]*t; ys+=out[i]; }
  var mu=ys/NENV, mx=(NENV-1)/2, sxy=0, sxx=0; for(i=0;i<NENV;i++){ sxy+=(i-mx)*(out[i]-mu); sxx+=(i-mx)*(i-mx); } var pend=sxy/sxx;
  for(i=0;i<NENV;i++) out[i]-=mu+pend*(i-mx);
  return out;
}
/* ---------- análisis completo de una grabación ---------- */
function analizar(x){
  var nf=Math.max(1,Math.floor((x.length-FRAME)/HOP)+1), i,f,k;
  var A={x:x,nf:nf,dur:x.length/FS,rms:new Float32Array(nf),f0:new Float32Array(nf),spec:[],pw:[],cep:[]};
  var re=new Float64Array(NFFT),im=new Float64Array(NFFT),pre=new Float32Array(x.length), fr=new Float64Array(FRAME);
  pre[0]=x[0]; for(i=1;i<x.length;i++) pre[i]=x[i]-.97*x[i-1];
  var mx=-200;
  for(f=0;f<nf;f++){
    var o=f*HOP, s=0; for(i=0;i<FRAME;i++){ var v=x[o+i]||0; s+=v*v; } A.rms[f]=10*Math.log10(s/FRAME+1e-10); if(A.rms[f]>mx) mx=A.rms[f];
    for(i=0;i<NFFT;i++){ re[i]=i<FRAME?(pre[o+i]||0)*HANN[i]:0; im[i]=0; }
    fft(re,im);
    var mag=new Float32Array(NFFT/2+1); for(k=0;k<=NFFT/2;k++) mag[k]=re[k]*re[k]+im[k]*im[k];
    var sp=new Float32Array(NBIN), pwf=new Float32Array(NBIN); for(k=0;k<NBIN;k++){ sp[k]=10*Math.log10(mag[k]+1e-9); pwf[k]=mag[k]; } A.spec.push(sp); A.pw.push(pwf);
    var le=new Float32Array(MEL.NM); for(var m=0;m<MEL.NM;m++){ var e=0,w=MEL.bank[m]; for(k=0;k<=NFFT/2;k++) e+=w[k]*mag[k]; le[m]=Math.log(e+1e-9); }
    var cc=new Float32Array(12); for(var c=0;c<12;c++){ var t=0,row=MEL.dct[c]; for(m=0;m<MEL.NM;m++) t+=row[m]*le[m]; cc[c]=t; } A.cep.push(cc);
  }
  A.pico=mx;
  // CMVN (quita el efecto del micrófono y de la voz en general)
  for(var c2=0;c2<12;c2++){ var col=[]; for(f=0;f<nf;f++) col.push(A.cep[f][c2]); var mu=media(col), sd=desv(col)||1; for(f=0;f<nf;f++) A.cep[f][c2]=(A.cep[f][c2]-mu)/sd; }
  // tono y formantes solo donde hay voz fuerte
  var f0=new Float32Array(nf).fill(NaN);
  for(f=0;f<nf;f++){
    if(A.rms[f]<mx-28) continue;
    var zc=0,oz=f*HOP; for(i=1;i<FRAME;i++) if((x[oz+i]>=0)!==(x[oz+i-1]>=0)) zc++; if(zc/FRAME>.2) continue;   // fricativas (s, sh…) no tienen tono
    var h=tono(x,f*HOP+(FRAME>>1)); if(h>0) f0[f]=h;
  }
  var f0s=suavizaMed(Array.prototype.slice.call(f0),3); for(f=0;f<nf;f++){ A.f0[f]=(f0s[f]===f0s[f]&&f0[f]===f0[f])?f0s[f]:NaN; }
  // fuera tramos con tono de menos de 5 fotogramas (50 ms): suelen ser errores
  for(f=0;f<nf;){ if(A.f0[f]!==A.f0[f]){ f++; continue; } var e2=f; while(e2<nf&&A.f0[e2]===A.f0[e2]) e2++; if(e2-f<5) for(k=f;k<e2;k++) A.f0[k]=NaN; f=e2; }
  // envolvente de cada fotograma con voz fuerte (las vocales)
  A.env=new Array(nf).fill(null); A.nuc=new Uint8Array(nf);
  for(f=0;f<nf;f++){ if(A.rms[f]>=mx-14&&A.f0[f]>0){ A.env[f]=envolvente(A.spec[f]); A.nuc[f]=1; } }
  return A;
}

/* ---------- DTW ---------- */
function dtw(A,B){
  var n=A.nf, m=B.nf, INF=1e30, D=new Float32Array((n+1)*(m+1)).fill(INF), W=m+1, band=Math.max(40,Math.round(.45*Math.max(n,m)));
  D[0]=0;
  function dist(i,j){ var a=A.cep[i],b=B.cep[j],s=0; for(var c=0;c<12;c++){ var d=a[c]-b[c]; s+=d*d; } var de=(A.rms[i]-A.pico)-(B.rms[j]-B.pico); return Math.sqrt(s)+Math.abs(de)*.03; }
  for(var i=1;i<=n;i++){
    var c0=Math.round(i*m/n), j0=Math.max(1,c0-band), j1=Math.min(m,c0+band);
    for(var j=j0;j<=j1;j++){ var d=dist(i-1,j-1), a=D[(i-1)*W+(j-1)]+2*d, b=D[(i-1)*W+j]+d, c=D[i*W+(j-1)]+d; D[i*W+j]=Math.min(a,b,c); }
  }
  var path=[], i2=n, j2=m;
  while(i2>0&&j2>0){ path.push([i2-1,j2-1]); var a1=D[(i2-1)*W+(j2-1)], b1=D[(i2-1)*W+j2], c1=D[i2*W+(j2-1)], mn=Math.min(a1,b1,c1); if(mn>=INF) break; if(mn===a1){i2--;j2--;} else if(mn===b1) i2--; else j2--; }
  path.reverse();
  var jm=new Float32Array(n).fill(NaN), cnt=new Float32Array(n);
  for(var p=0;p<path.length;p++){ var ii=path[p][0]; jm[ii]=(cnt[ii]?jm[ii]*cnt[ii]+path[p][1]:path[p][1])/(cnt[ii]+1); cnt[ii]++; }
  var last=0; for(i=0;i<n;i++){ if(jm[i]===jm[i]) last=jm[i]; else jm[i]=last; }
  return {path:path,jm:jm,coste:D[n*W+m]/(n+m)};
}

/* ---------- tamaño de boca: cuánto hay que estirar tu espectro medio para que encaje con el del original ---------- */
function ltas(A){
  var acc=new Float64Array(NBIN), n=0, k, f;
  for(f=0;f<A.nf;f++) if(A.f0[f]>0){ for(k=0;k<NBIN;k++) acc[k]+=A.spec[f][k]; n++; }
  if(n<6) return null;
  for(k=0;k<NBIN;k++) acc[k]/=n;
  var sm=new Float64Array(NBIN); for(k=0;k<NBIN;k++){ var s=0,c=0; for(var d=-3;d<=3;d++){ if(k+d>=0&&k+d<NBIN){ s+=acc[k+d]; c++; } } sm[k]=s/c; }
  return sm;
}
function escalaEspectral(O,M){
  var a=ltas(O), b=ltas(M); if(!a||!b) return null;
  var P=100, lo=Math.log(250), hi=Math.log(4200);
  function perfil(v,c){ var out=[]; for(var i=0;i<P;i++){ var f=Math.exp(lo+(hi-lo)*i/(P-1))/c, x=f/(FS/NFFT), k0=Math.floor(x), t=x-k0; if(k0<0||k0>=NBIN-1) return null; out.push(v[k0]*(1-t)+v[k0+1]*t); }
    var xs=[];for(i=0;i<P;i++) xs.push(i); var mu=media(out), m=media(xs), sxy=0,sxx=0; for(i=0;i<P;i++){ sxy+=(xs[i]-m)*(out[i]-mu); sxx+=(xs[i]-m)*(xs[i]-m); } var pend=sxy/sxx; for(i=0;i<P;i++) out[i]-=(mu+pend*(xs[i]-m)); return out; }   // se quita la inclinación general del espectro
  var po=perfil(a,1), best=-2, bc=1; if(!po) return null;
  for(var c=.7;c<=1.45;c+=.01){ var pm=perfil(b,c); if(!pm) continue; var r=pearson(po,pm); if(r>best){ best=r; bc=c; } }
  return {c:bc,r:best};
}

/* ---------- medidas ---------- */
function etiqueta(p){ return p>=75?'Muy parecido':p>=50?'Parecido':'Distinto'; }
function medidas(O,M,al){
  var n=O.nf, m=M.nf, i, R={};
  // Ritmo: duración + cuánto se separa tu tiempo del del original al alinear
  var ratio=M.dur/O.dur, sd=Math.max(0,1-Math.abs(Math.log(ratio))/Math.log(2)), dev=0;
  for(var p=0;p<al.path.length;p++) dev+=Math.abs(al.path[p][1]/m-al.path[p][0]/n); dev/=al.path.length;
  var sw=Math.max(0,1-dev/.3);
  R.ratio=ratio; R.ritmo=Math.round(100*(.4*sd+.6*sw));
  // Entonación: forma de la curva de tono en semitonos (cada voz respecto a su propia mediana)
  var fo=[],fm=[]; for(i=0;i<n;i++) if(O.f0[i]>0) fo.push(O.f0[i]); for(i=0;i<m;i++) if(M.f0[i]>0) fm.push(M.f0[i]);
  R.medO=mediana(fo); R.medM=mediana(fm); R.nvO=fo.length; R.nvM=fm.length;
  O.st=new Float32Array(n).fill(NaN); M.st=new Float32Array(m).fill(NaN);
  for(i=0;i<n;i++) if(O.f0[i]>0) O.st[i]=12*Math.log2(O.f0[i]/R.medO);
  for(i=0;i<m;i++) if(M.f0[i]>0) M.st[i]=12*Math.log2(M.f0[i]/R.medM);
  var xo=[],xm=[];
  // Vocales: se estira tu espectro al «tamaño de boca» del original y se compara la silueta del espectro de cada vocal alineada
  var ee=escalaEspectral(O,M); R.escR=ee?ee.r:null; R.escala=limita((ee&&ee.r>.5)?ee.c:1,.7,1.45);
  var nO=0,nM=0; for(i=0;i<n;i++) nO+=O.nuc[i]; for(i=0;i<m;i++) nM+=M.nuc[i]; R.nfO=nO; R.nfM=nM;
  R.alSt=new Float32Array(n).fill(NaN); R.difV=new Float32Array(n).fill(NaN); R.nuc=[];
  var dz=[];
  for(i=0;i<n;i++){ var j=Math.round(al.jm[i]); j=limita(j,0,m-1);
    R.alSt[i]=M.st[j];
    if(O.st[i]===O.st[i]&&M.st[j]===M.st[j]){ xo.push(O.st[i]); xm.push(M.st[j]); }
    if(O.nuc[i]){ var jb=-1; for(var dj=0;dj<=3&&jb<0;dj++){ if(j-dj>=0&&M.nuc[j-dj]) jb=j-dj; else if(j+dj<m&&M.nuc[j+dj]) jb=j+dj; }
      if(jb>=0){ var po=perfilEnv(O.env[i],1), pm=perfilEnv(M.env[jb],R.escala), q=0; for(var u=0;u<NENV;u++){ var dd=po[u]-pm[u]; q+=dd*dd; } R.difV[i]=Math.sqrt(q/NENV); dz.push(R.difV[i]); } }
  }
  R.nPar=xo.length; R.nParV=dz.length;
  if(xo.length>=8){ var c=pearson(xo,xm), rr=(desv(xm)||.01)/(desv(xo)||.01); R.entCorr=c; R.entRango=rr; R.entonacion=Math.round(100*(.7*Math.max(0,c)+.3*Math.min(rr,1/rr))); }
  else R.entonacion=null;
  if(dz.length>=10){ var ord=dz.slice().sort(function(a,b){return a-b;}), md=ord[Math.floor(ord.length*.7)]; R.vocDist=md; R.vocMed=mediana(dz); R.vocales=Math.round(100*limita(1-(md-3)/7,0,1)); }
  else R.vocales=null;
  // pendiente final del tono (último tramo con voz)
  function finalSt(S){ var idx=[]; for(var k=0;k<S.length;k++) if(S[k]===S[k]) idx.push(k); if(idx.length<8) return null; var t=idx.slice(Math.floor(idx.length*.7)), a=S[t[0]], b=S[t[t.length-1]]; return b-a; }
  R.finO=finalSt(O.st); R.finM=finalSt(M.st);
  return R;
}

/* ---------- dibujo ---------- */
var COL={fondo:'#070b18',cuad:'rgba(160,180,255,.16)',txt:'#EAF0FF',orig:'#FFC857',mia:'#5CE1E6'};
function lienzo(cont,h,w){ var c=document.createElement('canvas'), d=window.devicePixelRatio||1; c.style.width=w+'px'; c.style.height=h+'px'; c.width=Math.round(w*d); c.height=Math.round(h*d); c.className='vlienzo'; var g=c.getContext('2d'); g.scale(d,d); g.fillStyle=COL.fondo; g.fillRect(0,0,w,h); g.font='13px system-ui,Segoe UI,Arial,sans-serif'; cont.appendChild(c); return g; }
function etq(g,t,x,y,col,al){ g.fillStyle=col||COL.txt; g.textAlign=al||'left'; g.fillText(t,x,y); }
function ejeT(g,w,h,x0,tmax,y){ g.strokeStyle=COL.cuad; g.fillStyle='rgba(234,240,255,.85)'; g.textAlign='center'; var paso=tmax>8?2:tmax>3?1:.5; for(var t=0;t<=tmax+1e-6;t+=paso){ var x=x0+(w-x0-6)*t/tmax; g.beginPath(); g.moveTo(x,0); g.lineTo(x,h-16); g.stroke(); g.fillText(t.toFixed(paso<1?1:0)+' s',x,h-3); } }
function dibujaOnda(g,x,x0,y0,h,w,pxs,col){
  var cy=y0+h/2, n=x.length, ancho=Math.max(1,Math.floor(n/FS*pxs)); g.fillStyle=col;
  for(var px=0;px<ancho;px++){ var a=Math.floor(px/pxs*FS), b=Math.min(n,Math.floor((px+1)/pxs*FS)), mn=0,mx=0; for(var i=a;i<b;i++){ var v=x[i]; if(v<mn) mn=v; if(v>mx) mx=v; } g.fillRect(x0+px,cy-mx*h*.46,1,Math.max(1,(mx-mn)*h*.46)); }
}
function mapaCol(v){ // 0..1 → negro, violeta, naranja, amarillo claro
  v=limita(v,0,1); var r,gg,b; if(v<.4){ var t=v/.4; r=10+60*t; gg=6+10*t; b=30+110*t; } else if(v<.75){ var t2=(v-.4)/.35; r=70+185*t2; gg=16+80*t2; b=140-110*t2; } else { var t3=(v-.75)/.25; r=255; gg=96+150*t3; b=30+150*t3; } return [r,gg,b];
}
function dibujaEspectro(g,A,x0,y0,h,w,pxs){
  var ancho=Math.max(1,Math.floor(A.dur*pxs)), img=g.createImageData(ancho,Math.round(h)), top=A.pico+6; // referencia de volumen
  var mx=-1e9; for(var f=0;f<A.nf;f++){ for(var k=0;k<NBIN;k++) if(A.spec[f][k]>mx) mx=A.spec[f][k]; }
  for(var px=0;px<ancho;px++){ var fi=limita(Math.floor(px/pxs/(HOP/FS)),0,A.nf-1);
    for(var py=0;py<img.height;py++){ var bin=Math.floor((1-py/img.height)*(NBIN-1)), v=(A.spec[fi][bin]-(mx-62))/62, c=mapaCol(v), o=(py*ancho+px)*4; img.data[o]=c[0]; img.data[o+1]=c[1]; img.data[o+2]=c[2]; img.data[o+3]=255; } }
  var tmp=document.createElement('canvas'); tmp.width=ancho; tmp.height=img.height; tmp.getContext('2d').putImageData(img,0,0);
  g.imageSmoothingEnabled=true; g.drawImage(tmp,0,0,ancho,img.height,x0,y0,ancho/(window.devicePixelRatio||1)*(window.devicePixelRatio||1),h);
}
function linea(g,xs,ys,col,grueso,disc,marca){
  g.strokeStyle=col; g.lineWidth=grueso; g.setLineDash(disc||[]); g.lineJoin='round'; g.beginPath(); var abierto=false;
  for(var i=0;i<xs.length;i++){ if(ys[i]!==ys[i]){ abierto=false; continue; } if(!abierto){ g.moveTo(xs[i],ys[i]); abierto=true; } else g.lineTo(xs[i],ys[i]); }
  g.stroke(); g.setLineDash([]);
  if(marca){ g.fillStyle=col; for(i=0;i<xs.length;i+=marca.paso){ if(ys[i]!==ys[i]) continue; g.beginPath(); if(marca.forma==='o') g.arc(xs[i],ys[i],3,0,7); else g.rect(xs[i]-3,ys[i]-3,6,6); g.fill(); } }
}

function barra(nombre,pct,ayuda){
  if(pct===null) return '<div class="vmed"><b>'+nombre+'</b><div class="vbar"><i style="width:0"></i></div><span>No hay suficiente voz para medirlo</span></div>';
  return '<div class="vmed"><b>'+nombre+'</b><div class="vbar" role="img" aria-label="'+nombre+' '+pct+' por ciento"><i style="width:'+pct+'%"></i></div><span><strong>'+pct+' %</strong> · '+etiqueta(pct)+'</span></div>';
}
function pista(R,O,M){
  var t=[];
  if(R.ratio>1.15) t.push('Has tardado un '+Math.round((R.ratio-1)*100)+' % más que el original.'); else if(R.ratio<.87) t.push('Has ido un '+Math.round((1-R.ratio)*100)+' % más rápido que el original.'); else t.push('La duración es muy parecida a la del original.');
  if(R.entRango!==undefined){ if(R.entRango<.6) t.push('Tu voz es más plana: el original sube y baja más el tono.'); else if(R.entRango>1.6) t.push('Subes y bajas el tono más que el original.'); }
  if(R.finO!==null&&R.finM!==null){ var so=R.finO>1?'sube':R.finO<-1?'baja':'se mantiene', sm=R.finM>1?'sube':R.finM<-1?'baja':'se mantiene'; if(so!==sm) t.push('Al final de la frase el original '+so+' el tono y el tuyo '+sm+'.'); }
  if(R.vocales!==null&&R.vocales<60){ var mxv=-1,im=-1; for(var q=0;q<R.difV.length;q++) if(R.difV[q]>mxv){ mxv=R.difV[q]; im=q; } t.push('Tus vocales se alejan del original, sobre todo hacia el segundo '+(im*HOP/FS).toFixed(1)+' (mira el apartado 4). Escucha ese trozo otra vez y repítelo.'); }
  else if(R.vocales!==null&&R.vocales>=60) t.push('Tus vocales se parecen a las del original.');
  return t;
}

function pinta(cont,O,M,al,R,avisos){
  var W=Math.max(300,Math.min(960,(cont.clientWidth||600))), x0=44, tmax=Math.max(O.dur,M.dur), pxs=(W-x0-6)/tmax, g, i;
  cont.innerHTML='';
  var h=document.createElement('div'); h.className='vcab';
  h.innerHTML='<div class="vleyenda"><span><svg width="46" height="12" aria-hidden="true"><line x1="2" y1="6" x2="44" y2="6" stroke="'+COL.orig+'" stroke-width="4"/><circle cx="23" cy="6" r="4" fill="'+COL.orig+'"/></svg> <b>Original</b> (línea gruesa continua, círculos)</span><span><svg width="46" height="12" aria-hidden="true"><line x1="2" y1="6" x2="44" y2="6" stroke="'+COL.mia+'" stroke-width="2" stroke-dasharray="6 4"/><rect x="19" y="2" width="8" height="8" fill="'+COL.mia+'"/></svg> <b>Tú</b> (línea discontinua, cuadrados)</span></div>';
  cont.appendChild(h);
  var aq=document.createElement('div'); aq.className='vaviso'; aq.setAttribute('role','note');
  aq.innerHTML='<b>⚠ La calidad de la grabación influye mucho en estas medidas.</b> Para que sean fiables graba en un sitio silencioso, sin eco ni música ni tele, cerca del micrófono y sin auriculares Bluetooth. Si grabas con ruido, los resultados pueden ser peores de lo que merecen.'+(avisos&&avisos.length?'<ul>'+avisos.map(function(t){return '<li><b>En esta grabación:</b> '+t+'</li>';}).join('')+'</ul>':'');
  cont.appendChild(aq);
  var ms=document.createElement('div'); ms.className='vmeds'; ms.innerHTML=barra('Ritmo',R.ritmo)+barra('Entonación',R.entonacion)+barra('Vocales',R.vocales);
  cont.appendChild(ms);
  var ay=document.createElement('details'); ay.className='vayuda'; ay.innerHTML='<summary>ⓘ ¿Cómo leer esto?</summary><p><b>Ritmo</b>: si las pausas y la duración de las partes de la frase caen donde el original. <b>Entonación</b>: si la voz sube y baja en los mismos sitios (cada voz se compara con su propio tono medio, así que da igual que sea de hombre o de mujer). <b>Vocales</b>: si la forma de la boca al decir las vocales se parece a la del original (tu voz se ajusta al tamaño de boca del original antes de comparar).</p><p>Son medidas por frecuencias, sin inteligencia artificial: sirven para ver <i>dónde</i> te separas del original, no para ponerte nota. Funcionan mejor con frases cortas, sin ruido y hablando cerca del micrófono. Tu grabación no sale de este dispositivo.</p>'; cont.appendChild(ay);
  var ls=document.createElement('ul'); ls.className='vpistas'; pista(R,O,M).forEach(function(t){ var li=document.createElement('li'); li.textContent=t; ls.appendChild(li); }); cont.appendChild(ls);

  // 1) Ondas
  var t1=document.createElement('h4'); t1.textContent='1 · Ritmo y pausas (forma de la onda)'; cont.appendChild(t1);
  g=lienzo(cont,170,W); ejeT(g,W,170,x0,tmax);
  dibujaOnda(g,O.x,x0,0,70,W,pxs,COL.orig); dibujaOnda(g,M.x,x0,80,70,W,pxs,COL.mia);
  etq(g,'Original',4,14,COL.orig); etq(g,'Tú',4,94,COL.mia); etq(g,O.dur.toFixed(1)+' s',x0+O.dur*pxs-4,14,COL.orig,'right'); etq(g,M.dur.toFixed(1)+' s',x0+M.dur*pxs-4,94,COL.mia,'right');

  // 2) Entonación
  var t2=document.createElement('h4'); t2.textContent='2 · Entonación (cuándo sube y baja la voz)'; cont.appendChild(t2);
  var all=[]; for(i=0;i<O.nf;i++){ if(O.st[i]===O.st[i]) all.push(O.st[i]); if(R.alSt[i]===R.alSt[i]) all.push(R.alSt[i]); }
  if(all.length<8){ var pp=document.createElement('p'); pp.className='vnota'; pp.textContent='No se detecta bastante voz con tono para dibujar la entonación. Habla un poco más alto o más cerca del micrófono.'; cont.appendChild(pp); }
  else {
    var ymin=Math.min(-3,Math.min.apply(null,all)-1), ymax=Math.max(3,Math.max.apply(null,all)+1), H2=190; g=lienzo(cont,H2,W);
    var yy=function(s){ return 8+(H2-30)*(1-(s-ymin)/(ymax-ymin)); };
    ejeT(g,W,H2,x0,tmax);
    g.strokeStyle='rgba(234,240,255,.35)'; g.beginPath(); g.moveTo(x0,yy(0)); g.lineTo(W-6,yy(0)); g.stroke(); etq(g,'tu voz',4,yy(0)+4,'rgba(234,240,255,.8)'); etq(g,'más agudo ▲',4,16); etq(g,'más grave ▼',4,H2-22);
    var xs=[],yo=[],ym=[]; for(i=0;i<O.nf;i++){ xs.push(x0+(i*HOP/FS)*pxs); yo.push(O.st[i]===O.st[i]?yy(O.st[i]):NaN); ym.push(R.alSt[i]===R.alSt[i]?yy(R.alSt[i]):NaN); }
    linea(g,xs,yo,COL.orig,4,null,{paso:6,forma:'o'}); linea(g,xs,ym,COL.mia,2,[6,4],{paso:6,forma:'r'});
  }

  // 3) Espectrogramas
  var t3=document.createElement('h4'); t3.textContent='3 · Espectrograma (el “dibujo” de los sonidos: abajo graves, arriba agudos)'; cont.appendChild(t3);
  var H3=250; g=lienzo(cont,H3,W); ejeT(g,W,H3,x0,tmax);
  g.fillStyle=COL.fondo; g.fillRect(x0,0,W-x0,H3-16);
  dibujaEspectro(g,O,x0,0,112,W,pxs); dibujaEspectro(g,M,x0,122,112,W,pxs);
  etq(g,'5k',4,12,'rgba(234,240,255,.8)'); etq(g,'0',4,108,'rgba(234,240,255,.8)'); etq(g,'5k',4,134,'rgba(234,240,255,.8)'); etq(g,'0',4,230,'rgba(234,240,255,.8)');
  g.fillStyle='rgba(7,11,24,.72)'; g.fillRect(x0+4,4,66,20); g.fillRect(x0+4,126,40,20); etq(g,'Original',x0+8,19,COL.orig); etq(g,'Tú',x0+8,141,COL.mia);
  g.strokeStyle=COL.orig; g.lineWidth=2; g.strokeRect(x0+.5,.5,O.dur*pxs,112); g.strokeStyle=COL.mia; g.setLineDash([6,4]); g.strokeRect(x0+.5,122.5,M.dur*pxs,112); g.setLineDash([]);

  // 4) Vocales
  var t4=document.createElement('h4'); t4.textContent='4 · Vocales (cuánto se parece cada vocal tuya a la del original)'; cont.appendChild(t4);
  if(R.vocales===null){ var p4=document.createElement('p'); p4.className='vnota'; p4.textContent='No se han podido medir bastantes vocales claras ('+R.nfO+' en el original, '+R.nfM+' en tu grabación). Funciona mejor hablando con claridad, cerca del micrófono y sin ruido.'; cont.appendChild(p4); }
  else {
    var H4=190; g=lienzo(cont,H4,W); ejeT(g,W,H4,x0,tmax);
    var yv=function(d){ return 8+(H4-30)*(1-limita(d/12,0,1)); };
    g.strokeStyle='rgba(255,200,87,.55)'; g.setLineDash([4,4]); g.beginPath(); g.moveTo(x0,yv(6)); g.lineTo(W-6,yv(6)); g.stroke(); g.setLineDash([]);
    etq(g,'más diferente ▲',4,16); etq(g,'más parecida ▼',4,H4-22); etq(g,'⚠ muy diferente',W-10,yv(6)-5,COL.orig,'right');
    var xv=[],yvv=[]; for(i=0;i<O.nf;i++){ xv.push(x0+(i*HOP/FS)*pxs); yvv.push(R.difV[i]===R.difV[i]?yv(R.difV[i]):NaN); }
    linea(g,xv,yvv,COL.orig,3,null,{paso:1,forma:'o'});
    g.fillStyle=COL.orig; g.textAlign='center'; for(i=0;i<O.nf;i++) if(R.difV[i]>6){ g.fillText('▲',xv[i],H4-20); }
    var pn=document.createElement('p'); pn.className='vnota'; pn.textContent='Cada punto es un instante en que se sostiene una vocal. Cuanto más abajo, más se parece a la del original (tu voz se ajusta al tamaño de boca del original antes de comparar). Los ▲ marcan los momentos más distintos: escúchalos otra vez.'; cont.appendChild(pn);
  }
}

/* ---------- API ---------- */
var CSS='.vlab{margin-top:.8rem}.vlab h4{margin:1.1rem 0 .3rem;color:#EAF0FF;font-size:1.05rem}.vlienzo{display:block;max-width:100%;border-radius:10px;border:1px solid rgba(160,180,255,.25)}.vleyenda{display:flex;flex-wrap:wrap;gap:.4rem 1.4rem;margin:.2rem 0 .6rem;color:#EAF0FF}.vmeds{display:grid;gap:.5rem;margin:.4rem 0}.vmed{display:grid;grid-template-columns:7.5rem 1fr 12rem;gap:.6rem;align-items:center;color:#EAF0FF}.vbar{height:16px;border-radius:9px;background:#1b2340;border:1px solid rgba(160,180,255,.35);overflow:hidden}.vbar i{display:block;height:100%;background:repeating-linear-gradient(90deg,#FFC857 0 10px,#e8a21f 10px 12px)}.vpistas{margin:.4rem 0 0 1.1rem;color:#EAF0FF}.vaviso{margin:.5rem 0;padding:.7rem .9rem;border:2px solid #FFC857;border-radius:10px;background:rgba(255,200,87,.09);color:#EAF0FF}.vaviso ul{margin:.4rem 0 0 1.1rem}.vnota{color:#EAF0FF;margin:.3rem 0}.vayuda{margin:.5rem 0;color:#EAF0FF}.vayuda summary{cursor:pointer;font-weight:700}@media(max-width:560px){.vmed{grid-template-columns:1fr}}';
function inyectaCSS(){ if(document.getElementById('vozcss')) return; var s=document.createElement('style'); s.id='vozcss'; s.textContent=CSS; document.head.appendChild(s); }

function comparar(urlOrig,urlMia,cont){
  inyectaCSS(); cont.classList.add('vlab'); cont.innerHTML='<p class="vnota">⏳ Analizando tu voz en este dispositivo…</p>';
  return Promise.all([decodificar(urlOrig),decodificar(urlMia)]).then(function(r){
    var xo=recorta(r[0]), xm=recorta(r[1]), avisos=calidad(r[1]);
    if(!xo) throw new Error('No se ha podido analizar el audio original.');
    if(!xm){ cont.innerHTML='<p class="vnota">No se oye voz en tu grabación. Acércate al micrófono y vuelve a grabarte.</p>'; return null; }
    return new Promise(function(ok){ setTimeout(function(){
      var O=analizar(xo), M=analizar(xm), al=dtw(O,M), R=medidas(O,M,al);
      pinta(cont,O,M,al,R,avisos); ok({O:O,M:M,al:al,R:R,avisos:avisos});
    },30); });
  }).catch(function(e){ cont.innerHTML='<p class="vnota">No se pudo comparar: '+(e&&e.message?e.message:e)+'</p>'; return null; });
}
window.VozLab={comparar:comparar,_analizar:analizar,_recorta:recorta,_dtw:dtw,_medidas:medidas,_decodificar:decodificar};
})();
