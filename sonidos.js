/* sonidos.js — «Escucha y reconstruye»: NO ves el inglés. Oyes un trozo («How») y marcas su significado en español («Cómo»)
   entre varias palabras; después el siguiente trozo, y al final reconstruyes la frase oída ordenando lo que has marcado.
   Los trozos suenan con la voz del navegador (en la versión definitiva, con audios de Azure). */
(function(){
'use strict';
var TAM=12, OPC=[4,5,5,6,6,7];
/* Banco: «trozo inglés|trozo español» separados por « / ». Alineados a mano, en el mismo orden en ambos idiomas. */
var B={
A1:['How|Cómo / are|estás / you|tú','What|Qué / is|es / your|tu / name|nombre','Where|Dónde / is|está / the|la / station|estación','I|Yo / want|quiero / a|un / coffee|café','I|Yo / live|vivo / in|en / Málaga|Málaga','Good|Buenos / morning|días','How much|Cuánto / is|cuesta / it|esto','I|Yo / am|soy / a|un / student|estudiante'],
A2:['Can you|¿Puedes / help me|ayudarme','I have lost|He perdido / my|mi / passport|pasaporte','We are going|Vamos / to the|a la / beach|playa','She|Ella / works|trabaja / in a|en un / hospital|hospital','Do you have|¿Tienen / a table|una mesa / for two|para dos','The train|El tren / leaves|sale / at eight|a las ocho','I am looking for|Busco / the|la / pharmacy|farmacia','Turn|Gira / left|a la izquierda / here|aquí'],
B1:['I used to|Solía / play|jugar / football|fútbol','I am thinking of|Estoy pensando en / moving|mudarme / to Madrid|a Madrid','She told me|Ella me dijo / that|que / she was|estaba / tired|cansada','If it rains|Si llueve / we will stay|nos quedaremos / at home|en casa','I have lived|He vivido / here|aquí / for ten years|durante diez años','Could you|¿Podría / tell me|decirme / the way|el camino / to the airport|al aeropuerto','He suggested|Él sugirió / going|ir / by train|en tren','The meeting|La reunión / has been|ha sido / postponed|aplazada'],
B2:['Despite|A pesar de / the rain|la lluvia / we|nosotros / went out|salimos','I wish|Ojalá / I had|tuviera / more time|más tiempo','As soon as|En cuanto / I arrive|llegue / I will call you|te llamaré','The report|El informe / must be|debe estar / finished|terminado / by Friday|para el viernes','I would rather|Preferiría / stay|quedarme / at home|en casa / tonight|esta noche','She denied|Ella negó / having seen him|haberlo visto','It is worth|Vale la pena / trying|intentarlo','It is said|Se dice / that he is|que es / very rich|muy rico'],
C1:['Had I known|De haberlo sabido / I would have|te habría / told you|avisado','The findings|Los resultados / call into question|ponen en duda / previous assumptions|las suposiciones previas','He came across|Se topó con / an old friend|un viejo amigo / by chance|por casualidad','Whatever happens|Pase lo que pase / we will carry on|seguiremos adelante','It goes without saying|Ni que decir tiene / that|que / we appreciate|agradecemos / your help|su ayuda','It is expected|Se espera / that the government|que el gobierno / will announce|anuncie / new measures|nuevas medidas','I cannot help|No puedo evitar / feeling|sentir / uneasy|inquietud','At the end of the day|Al fin y al cabo / what matters|lo que importa / is|es / honesty|la honestidad'],
C2:['Were it not for|Si no fuera por / your support|tu apoyo / I would|yo / have given up|me habría rendido','The ramifications|Las repercusiones / of this decision|de esta decisión / are far-reaching|son de gran alcance','He was loath|Se resistía / to admit|a admitir / his mistake|su error','Notwithstanding|No obstante / the objections|las objeciones / the proposal|la propuesta / was approved|fue aprobada','She has|Ella tiene / a knack|un don / for languages|para los idiomas','The plan|El plan / fell through|fracasó / at the last minute|en el último momento','It remains to be seen|Está por ver / whether|si / the agreement|el acuerdo / will hold|se mantendrá','His behaviour|Su comportamiento / was|fue / questionable|cuestionable / to say the least|por decir lo menos']
};
var RELLENO=['él','ella','tener','comer','entre','muy','casa','hoy','nosotros','también','pero','cuando','porque','siempre','nunca','agua','tiempo','un poco','otra vez','más tarde'];

function norma(t){ return String(t).toLowerCase().replace(/[¿¡?!.,;:"“”()]/g,'').replace(/\s+/g,' ').trim(); }
function parse(s){ return s.split(' / ').map(function(p){ var a=p.split('|'); return {en:a[0],es:a[1]}; }); }
function estado(id){ var e=(P().son||{})[id]; return {n:e&&e.n?e.n:0,ok:e&&e.ok?e.ok:0,u:e&&e.u?1:0}; }
function hablar(texto){ return new Promise(function(res){
  if(!('speechSynthesis' in window)||!hayVozEn()){ res(); return; }
  speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(texto), v=vozNavegador('gbF'); if(v){ u.voice=v; u.lang=v.lang; } else u.lang='en-GB';
  u.rate=DB.aj.vel||1; u.onend=res; u.onerror=res; speechSynthesis.speak(u); }); }

var CSS='.rficha.ok{border-color:#3DDC84;background:rgba(20,90,50,.9)}.rficha.mal{border-color:#FF6B6B;background:rgba(110,20,30,.9);text-decoration:line-through}.sprog{font-weight:700;letter-spacing:.08em}';
function css(){ if(document.getElementById('scss')) return; var s=document.createElement('style'); s.id='scss'; s.textContent=CSS; document.head.appendChild(s); }

function instala(){
  css(); DESTREZAS.sonidos='Escucha y reconstruye';
  RENDER.sonidos={
    html:function(it){
      var e=estado(it.id);
      return '<div class="q">🎧 Escucha y reconstruye'+(e.u?' · 🏆 ya la dominaste':'')+'</div>'+
        '<div class="leyenda">No verás el inglés. Escucha cada trozo y marca su significado en español. Al final, ordena la frase que has oído.</div>'+
        '<div class="sprog" id="sProg"></div><div class="botones"><button id="sPlay" class="pri">▶ Escuchar</button>'+selVel()+'</div>'+
        '<div id="sZona"></div><div id="fb"></div>';
    },
    bind:function(it,des){
      var zona=$('#sZona'), pr=$('#sProg'), tz=it.trozos, k=0, fallos=0, dicho=null;
      enlazarVel();
      if(!hayVozEn()){ zona.innerHTML='<div class="aviso">Tu navegador no tiene voz para leer los trozos, así que este ejercicio no se puede hacer aquí. Prueba con Chrome o Edge.</div>'; $('#sPlay').disabled=true; siguienteBtn(); return; }
      function dice(){ hablar(dicho); }
      $('#sPlay').onclick=function(){ dice(); };
      function trozo(){
        dicho=tz[k].en; pr.textContent='Trozo '+(k+1)+' de '+tz.length+'  '+'●'.repeat(k)+'○'.repeat(tz.length-k);
        var ops=shuffle([tz[k].es].concat(it.dist[k]));
        zona.innerHTML='<div class="rbanco" id="sOps"></div>'; var cont=$('#sOps'), hecho=false;
        ops.forEach(function(w){ var b=document.createElement('button'); b.className='rficha'; b.textContent=w;
          b.onclick=function(){ if(hecho) return; hecho=true;
            var bien=norma(w)===norma(tz[k].es); if(!bien) fallos++;
            Array.prototype.forEach.call(cont.children,function(c){ c.disabled=true; if(norma(c.textContent)===norma(tz[k].es)) c.className='rficha ok'; });
            if(!bien) b.className='rficha mal';
            var marca=document.createElement('p'); marca.className='leyenda'; marca.textContent=(bien?'✅ ':'❌ La respuesta era «'+tz[k].es+'». ')+'Sonaba: «'+tz[k].en+'»'; zona.appendChild(marca);
            setTimeout(function(){ k++; if(k<tz.length) trozo(); else final(); }, bien?900:1800); };
          cont.appendChild(b); });
        dice();
      }
      function final(){
        dicho=it.text; pr.textContent='Último paso: ordena la frase que has oído';
        var fichas=shuffle(tz.map(function(t,i){ return {t:t.es,i:i}; }).concat(it.extra.map(function(w,j){ return {t:w,i:100+j}; }))), linea=[];
        zona.innerHTML='<div class="rlinea" id="rLinea"></div><div class="rbanco" id="rBanco"></div>';
        function pinta(){
          var L=$('#rLinea'), Bn=$('#rBanco'); L.innerHTML=''; Bn.innerHTML='';
          linea.forEach(function(i){ var f=fichas.filter(function(x){ return x.i===i; })[0], b=document.createElement('button'); b.className='rficha'; b.textContent=f.t; b.title='Toca para quitarla'; b.onclick=function(){ linea.splice(linea.indexOf(i),1); pinta(); }; L.appendChild(b); });
          if(!linea.length) L.innerHTML='<span class="leyenda">Toca las fichas en el orden en que sonaron…</span>';
          fichas.forEach(function(f){ var b=document.createElement('button'); b.className='rficha'; b.textContent=f.t; b.disabled=linea.indexOf(f.i)>=0; b.onclick=function(){ linea.push(f.i); pinta(); }; Bn.appendChild(b); });
          var c=$('#bComp'); if(c) c.disabled=!linea.length; }
        pinta(); dice();
        pie('<button class="pri" id="bComp" disabled>Comprobar</button><button id="bBorra">↺ Empezar de nuevo</button>');
        $('#bBorra').onclick=function(){ linea=[]; pinta(); };
        $('#bComp').onclick=function(){
          var mia=linea.map(function(i){ return fichas.filter(function(x){ return x.i===i; })[0].t; }), meta=tz.map(function(t){ return t.es; });
          var oF=norma(mia.join(' '))===norma(meta.join(' ')), ok=oF&&fallos<=Math.floor(tz.length*.2);
          document.querySelectorAll('.rficha').forEach(function(b){ b.disabled=true; }); $('#bBorra').disabled=true;
          var E=P().son=P().son||{}, e=estado(it.id), u=(e.u||ok)?1:0; E[it.id]={n:e.n+1,ok:e.ok+(ok?1:0),u:u}; guardar(); registrar(ok,des); contar(ok);
          var marc=mia.map(function(w,x){ return (norma(meta[x]||'')===norma(w)?'✅ ':'❌ ')+esc(w); }).join('  ');
          if($('#rLinea')) marcaCampo($('#rLinea'),ok);
          $('#fb').innerHTML='<div class="fb '+(ok?'bien':'malo')+'"><b>'+(ok?'✅ ¡Bien!':'❌ Todavía no.')+'</b> '+(fallos?'Fallaste '+fallos+' trozo'+(fallos>1?'s':'')+'. ':'')+
            '<p><b>Tu frase:</b> '+marc+'</p><p><b>Frase correcta:</b> '+esc(meta.join(' '))+'</p><p><b>En inglés sonaba:</b> '+esc(it.text)+'</p></div>';
          siguienteBtn(); };
      }
      trozo();
    }
  };
}
var INTRO='<p>Aquí <b>no lees inglés</b>: solo escuchas. Oyes «How» y marcas «Cómo» entre varias palabras en español; oyes «are» y marcas «estás»; oyes «you» y marcas «tú». Al terminar, ordenas la frase completa que has oído.</p>'+
  '<p class="leyenda">Los trozos suenan con la voz de tu navegador. Si fallas más de un trozo de cada cinco, la frase vuelve a salir.</p>';
function crea(){
  if(typeof MODULOS==='undefined'||typeof RENDER==='undefined'||window._sonOk) return; window._sonOk=1; instala();
  var niveles=['A1','A2','B1','B2','C1','C2'];
  niveles.forEach(function(L,li){
    var frases=B[L].map(function(s,i){ var tz=parse(s); return {id:'son_'+L.toLowerCase()+'_'+(i<9?'0':'')+(i+1),text:tz.map(function(t){ return t.en; }).join(' '),tz:tz}; });
    var pool=[]; frases.forEach(function(f){ f.tz.forEach(function(t){ pool.push(t.es); }); });
    var E=P().son||{}, ord=frases.map(function(f){ var e=E[f.id]; return {f:f,s:e&&e.ok?e.ok:0,r:Math.random()}; }).sort(function(a,b){ return a.s-b.s||a.r-b.r; });
    var items=ord.slice(0,TAM).map(function(o){ var f=o.f, mias={}; f.tz.forEach(function(t){ mias[norma(t.es)]=1; });
      var dist=f.tz.map(function(t){ var c=shuffle(pool.filter(function(w){ return !mias[norma(w)]; }).concat(RELLENO.filter(function(w){ return !mias[norma(w)]; })));
        var un=[]; c.forEach(function(w){ if(un.indexOf(w)<0&&un.length<OPC[li]-1) un.push(w); }); return un; });
      var extra=shuffle(RELLENO.filter(function(w){ return !mias[norma(w)]; })).slice(0,2+(li>>1));
      return {t:'sonidos',des:'sonidos',id:f.id,v:'gbF',text:f.text,lvl:L,trozos:f.tz,dist:dist,extra:extra}; });
    shuffle(items);
    MODULO({id:'sonidos_'+L.toLowerCase(),nivel:L,destreza:'sonidos',orden:97,titulo:'Escucha y reconstruye',intro:INTRO,items:items});
  });
}
window.crearSonidos=crea;
})();
