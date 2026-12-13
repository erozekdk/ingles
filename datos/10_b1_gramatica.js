MODULO({id:"b1_g1", nivel:"B1", destreza:"gramatica", orden:10,
titulo:"Gramática 1 · Tiempos verbales",
intro:`<h2>Los tiempos verbales del B1</h2>
<ul>
<li><b>Presente simple:</b> hábitos y verdades. <i>I work in Málaga. Water boils at 100 °C.</i> Ojo con la -s en la 3ª persona: <i>she works</i>.</li>
<li><b>Presente continuo</b> (am/is/are + -ing): lo que pasa ahora o planes ya fijados. <i>Look! It's snowing. We're having a party on Saturday.</i></li>
<li><b>Pasado simple:</b> acción terminada en un momento concreto. <i>I saw him yesterday.</i></li>
<li><b>Pasado continuo:</b> acción en curso interrumpida. <i>I was cooking when the lights went out.</i></li>
<li><b>Present perfect</b> (have/has + participio): experiencias sin fecha (<i>I've been to Paris</i>), resultado ahora (<i>I've lost my keys</i>), y con <i>for/since, already, yet, just, ever</i>.</li>
<li><b>Present perfect continuous:</b> duración hasta ahora. <i>I've been studying English for three years.</i></li>
<li><b>Pasado perfecto</b> (had + participio): algo anterior a otro pasado. <i>The film had started when we arrived.</i></li>
<li><b>Futuro:</b>
  <ul>
  <li><b>will:</b> decisiones del momento y predicciones (<i>I'll answer it</i>);</li>
  <li><b>going to:</b> planes y evidencias (<i>Look at those clouds! It's going to rain</i>);</li>
  <li><b>presente simple:</b> horarios (<i>The train leaves at 7.45</i>).</li>
  </ul></li>
<li><b>used to:</b> costumbres del pasado que ya no existen. <i>I used to play football.</i></li>
</ul>
<p><b>Truco clave para un hispanohablante:</b> «Lo conozco desde hace años» NO es presente en inglés: <i>I've known him for years</i>.</p>`,
items:[
{t:"gap",q:"She ___ in a hospital. (work)",a:["works"],exp:"Presente simple, 3ª persona del singular: -s."},
{t:"gap",q:"Look! It ___! (snow)",a:["'s snowing","is snowing"],exp:"Algo que está pasando ahora: presente continuo."},
{t:"mc",q:"I ___ coffee in the morning, but today I'm drinking tea.",ops:["usually drink","am usually drinking","usually drinks","drink usually"],ok:0,exp:"Hábito: presente simple. El adverbio de frecuencia va delante del verbo."},
{t:"mc",q:"Water ___ at 100 degrees.",ops:["boils","is boiling","boil","boiled"],ok:0,exp:"Verdad general: presente simple."},
{t:"gap",q:"We ___ out last night. (not / go)",a:["didn't go","did not go"],exp:"Pasado simple negativo: didn't + infinitivo."},
{t:"mc",q:"When I was a child, I ___ in the countryside.",ops:["lived","have lived","am living","live"],ok:0,exp:"Pasado terminado (when I was a child): pasado simple. También vale «used to live»."},
{t:"gap",q:"While I ___, the lights went out. (cook)",a:["was cooking"],exp:"Acción en curso interrumpida: pasado continuo."},
{t:"mc",q:"I ___ to Paris three times.",ops:["have been","went","have gone","was"],ok:0,exp:"Experiencia sin fecha concreta: present perfect."},
{t:"mc",q:"She ___ to Paris. She'll be back on Monday.",ops:["has been","has gone","went","is going"],ok:1,exp:"«Has gone» = se ha ido y sigue allí; «has been» = ha estado y ha vuelto."},
{t:"mc",q:"I ___ him yesterday.",ops:["have seen","saw","have saw","was seen"],ok:1,exp:"Con «yesterday» (momento terminado), pasado simple. Nunca present perfect."},
{t:"mc",q:"How long ___ here?",ops:["do you live","have you lived","are you living","did you live"],ok:1,exp:"«¿Cuánto tiempo llevas viviendo aquí?» → present perfect (o present perfect continuous)."},
{t:"mc",q:"I haven't finished my homework ___.",ops:["already","yet","still","just"],ok:1,exp:"«Yet» en negativas y preguntas, al final de la frase."},
{t:"mc",q:"No, thanks. I've ___ had lunch.",ops:["yet","just","still","ever"],ok:1,exp:"«Just» = acabo de."},
{t:"gap",q:"I ___ here since nine o'clock. (be)",a:["'ve been","have been"],exp:"«Since» + momento de inicio, con present perfect."},
{t:"mc",q:"Look at those clouds! It ___ rain.",ops:["will","is going to","rains","is raining"],ok:1,exp:"Predicción con evidencia presente: going to."},
{t:"mc",q:"A: The phone's ringing. B: I ___ answer it.",ops:["'ll","'m going to","answer","am answering"],ok:0,exp:"Decisión tomada en ese momento: will."},
{t:"mc",q:"We ___ a party on Saturday. Everybody's invited.",ops:["have","are having","had","have had"],ok:1,exp:"Plan ya organizado: presente continuo."},
{t:"mc",q:"The train ___ at 7.45 tomorrow morning.",ops:["leaves","is leave","will leaving","left"],ok:0,exp:"Horarios oficiales: presente simple con valor de futuro."},
{t:"gap",q:"I ___ to play football when I was young, but now I don't.",a:["used"],exp:"«Used to» + infinitivo: costumbre del pasado."},
{t:"mc",q:"Did you ___ to live in Madrid?",ops:["use","used","using","uses"],ok:0,exp:"En preguntas y negativas con did: «use to» (sin -d)."},
{t:"mc",q:"When we arrived, the film ___ already started.",ops:["has","had","was","is"],ok:1,exp:"Algo anterior a otro momento del pasado: pasado perfecto."},
{t:"gap",q:"I can't go out: I ___ my work yet. (not / finish)",a:["haven't finished","have not finished"],exp:"Present perfect negativo con «yet»."},
{t:"mc",q:"She's been ___ English for three years.",ops:["study","studying","studied","studies"],ok:1,exp:"Present perfect continuous: have/has been + -ing."},
{t:"mc",q:"Which sentence is correct?",ops:["I know him for years.","I've known him for years.","I'm knowing him for years.","I knew him since years."],ok:1,exp:"«Desde hace años» con un estado que continúa: present perfect + for."},
{t:"mc",q:"What ___ at eight o'clock last night?",ops:["did you do","were you doing","have you done","do you do"],ok:1,exp:"Acción en curso en un momento concreto del pasado: pasado continuo."},
{t:"mc",q:"I ___ my wallet! Can you help me look for it?",ops:["lost","'ve lost","was losing","lose"],ok:1,exp:"Resultado presente (no la encuentro ahora): present perfect."}
]});

MODULO({id:"b1_g2", nivel:"B1", destreza:"gramatica", orden:11,
titulo:"Gramática 2 · Condicionales, pasiva y estilo indirecto",
intro:`<h2>Condicionales, pasiva y estilo indirecto</h2>
<h3>Condicionales</h3>
<ul>
<li><b>Tipo 0</b> (siempre se cumple): if + presente, presente. <i>If you heat ice, it melts.</i></li>
<li><b>Tipo 1</b> (posible): if + presente, will + infinitivo. <i>If it rains, we'll stay at home.</i></li>
<li><b>Tipo 2</b> (imaginario): if + pasado, would + infinitivo. <i>If I had more money, I'd buy a car.</i> En registro cuidado: <i>If I were you…</i></li>
<li><b>Unless</b> = if… not. <i>Unless you hurry, you'll miss the bus.</i></li>
</ul>
<h3>La pasiva</h3>
<p>Se forma con <b>be</b> en el tiempo que toque + participio:</p>
<ul>
<li>presente: <i>English is spoken here</i>;</li>
<li>pasado: <i>The bridge was built in 1890</i>;</li>
<li>continuo: <i>My car is being repaired</i>.</li>
</ul>
<p>Para decir quién lo hace se usa <b>by</b>.</p>
<p><b>Have something done</b>: cuando te lo hace otro. <i>I'm having my hair cut.</i></p>
<h3>Estilo indirecto</h3>
<p>Los tiempos «retroceden» un paso:</p>
<ul>
<li>presente → pasado;</li>
<li>will → would;</li>
<li>can → could;</li>
<li>pasado → pasado perfecto.</li>
</ul>
<ul>
<li><b>say</b> no lleva persona detrás («she said that…»); <b>tell</b> sí («she told me that…»).</li>
<li><b>Preguntas:</b> if/whether, u orden de afirmativa. «He asked me where I worked».</li>
<li><b>Órdenes:</b> tell/ask + (not) to + infinitivo. «He told me not to be late».</li>
</ul>`,
items:[
{t:"mc",q:"If you heat ice, it ___.",ops:["melts","melted","would melt","had melted"],ok:0,exp:"Condicional tipo 0 (hecho que siempre se cumple)."},
{t:"gap",q:"If it ___ tomorrow, we'll stay at home. (rain)",a:["rains"],exp:"Tipo 1: if + presente (nunca will después de if)."},
{t:"mc",q:"If I ___ more money, I'd buy a new car.",ops:["have","had","would have","will have"],ok:1,exp:"Tipo 2: if + pasado simple."},
{t:"mc",q:"What would you do if you ___ the lottery?",ops:["win","won","will win","would win"],ok:1,exp:"Situación imaginaria: tipo 2."},
{t:"gap",q:"If I were you, I ___ to her. (talk)",a:["'d talk","would talk"],exp:"Consejo con tipo 2: would + infinitivo."},
{t:"mc",q:"Unless you hurry, you ___ the bus.",ops:["miss","'ll miss","would miss","missed"],ok:1,exp:"«Unless» = if not; tipo 1."},
{t:"mc",q:"English ___ all over the world.",ops:["speaks","is spoken","is speaking","has spoke"],ok:1,exp:"Pasiva en presente: is + participio."},
{t:"gap",q:"This bridge ___ in 1890. (build)",a:["was built"],exp:"Pasiva en pasado: was/were + participio."},
{t:"mc",q:"My car ___ at the moment, so I'm taking the bus.",ops:["is repaired","is being repaired","repairs","has repaired"],ok:1,exp:"Pasiva en presente continuo: is being + participio."},
{t:"mc",q:"The letters ___ yesterday.",ops:["were sent","sent","have sent","are sent"],ok:0,exp:"Pasiva en pasado: las cartas no envían, son enviadas."},
{t:"gap",q:"The thief ___ by the police last night. (arrest)",a:["was arrested"],exp:"Pasiva en pasado con agente (by the police)."},
{t:"mc",q:"I'm having my hair ___ tomorrow.",ops:["cut","cutting","to cut","cuts"],ok:0,exp:"Have something done: me lo corta otra persona."},
{t:"mc",q:"She said she ___ tired.",ops:["is","was","has","be"],ok:1,exp:"Estilo indirecto: presente → pasado."},
{t:"mc",q:"He told me he ___ the film the day before.",ops:["saw","had seen","has seen","sees"],ok:1,exp:"Pasado → pasado perfecto en estilo indirecto."},
{t:"gap",q:"'I'll call you.' → She said she ___ call me.",a:["would"],exp:"will → would."},
{t:"mc",q:"He asked me ___ I liked jazz.",ops:["if","that","what","do"],ok:0,exp:"Pregunta de sí/no en estilo indirecto: if / whether."},
{t:"mc",q:"She asked me where ___.",ops:["I worked","did I work","do I work","worked I"],ok:0,exp:"En pregunta indirecta, orden de afirmativa (sujeto + verbo)."},
{t:"mc",q:"He told me ___ late.",ops:["not to be","don't be","not be","to not being"],ok:0,exp:"Orden en estilo indirecto: tell + persona + (not) to + infinitivo."},
{t:"mc",q:"'Can you help me?' → She asked me if I ___ help her.",ops:["can","could","will","should"],ok:1,exp:"can → could."},
{t:"mc",q:"Which sentence is correct?",ops:["She said me that she was ill.","She told me that she was ill.","She told that she was ill.","She said to me she is ill yesterday."],ok:1,exp:"Tell + persona; say sin persona (o «say to someone»)."},
{t:"mc",q:"If I see Tom, I ___ him your message.",ops:["give","'ll give","would give","gave"],ok:1,exp:"Tipo 1: situación posible y real."},
{t:"mc",q:"These cars ___ in Germany.",ops:["make","are made","are making","made"],ok:1,exp:"Pasiva en presente: se fabrican."}
]});

MODULO({id:"b1_g3", nivel:"B1", destreza:"gramatica", orden:12,
titulo:"Gramática 3 · Modales, comparativos, relativos y verbos + -ing / to",
intro:`<h2>Modales, comparativos, relativos y verbos + -ing / to</h2>
<h3>Modales</h3>
<ul>
<li><b>must</b>: obligación o deducción segura. <i>He must be at home: the lights are on.</i></li>
<li><b>mustn't</b>: prohibición.</li>
<li><b>don't have to</b>: no es necesario. ¡Ojo, no es lo mismo que mustn't!</li>
<li><b>should</b>: consejo.</li>
<li><b>can't</b>: imposibilidad lógica. <i>She can't be in Paris.</i></li>
<li><b>could</b>: habilidad en pasado y peticiones educadas.</li>
<li><b>Shall I…?</b>: ofrecimientos.</li>
</ul>
<h3>Comparativos</h3>
<ul>
<li>Adjetivos cortos: <i>-er / the -est</i> (old → older → the oldest).</li>
<li>Adjetivos largos: <i>more / the most</i>.</li>
<li>Irregulares: good → better → the best; bad → worse → the worst.</li>
<li><i>as… as</i>; <i>the more…, the better</i>.</li>
</ul>
<h3>Relativos</h3>
<ul>
<li><b>who</b>: personas.</li>
<li><b>which</b>: cosas.</li>
<li><b>that</b>: personas y cosas, solo en especificativas.</li>
<li><b>where</b>: lugares.</li>
<li><b>whose</b>: cuyo.</li>
</ul>
<h3>Verbo + -ing o verbo + to</h3>
<ul>
<li><b>-ing:</b> enjoy, mind, finish, avoid, look forward to, be interested in. También después de cualquier preposición.</li>
<li><b>to:</b> decide, want, hope, plan, learn, would like.</li>
<li><b>stop:</b> stop smoking = dejar de fumar; stop to smoke = parar para fumar.</li>
</ul>
<h3>Cantidades</h3>
<ul>
<li><b>many / few</b>: contables.</li>
<li><b>much / little</b>: incontables.</li>
<li><b>so</b> + adjetivo; <b>such (a)</b> + sustantivo.</li>
<li><b>too</b> + adjetivo = demasiado; adjetivo + <b>enough</b> = suficiente.</li>
</ul>`,
items:[
{t:"mc",q:"You ___ smoke in hospitals. It's forbidden.",ops:["mustn't","don't have to","needn't","shouldn't to"],ok:0,exp:"Prohibición: mustn't."},
{t:"mc",q:"You ___ come if you don't want to.",ops:["mustn't","don't have to","can't","shouldn't"],ok:1,exp:"No es necesario: don't have to."},
{t:"mc",q:"You look ill. You ___ see a doctor.",ops:["should","must to","would","might to"],ok:0,exp:"Consejo: should + infinitivo sin to."},
{t:"mc",q:"He ___ be at home. The lights are on.",ops:["must","can't","mustn't","has to"],ok:0,exp:"Deducción segura afirmativa: must."},
{t:"mc",q:"She ___ be in Paris. I saw her here an hour ago.",ops:["can't","mustn't","must","should"],ok:0,exp:"Deducción de imposibilidad: can't (no mustn't)."},
{t:"gap",q:"___ I open the window? It's very hot.",a:["Shall","Can","May","Could"],exp:"Ofrecimiento: Shall I…? (también Can/Could/May I…?)."},
{t:"mc",q:"I ___ swim when I was five.",ops:["could","can","was able","managed"],ok:0,exp:"Habilidad general en el pasado: could."},
{t:"mc",q:"This is ___ film I've ever seen.",ops:["the worse","the worst","the baddest","worst"],ok:1,exp:"Superlativo irregular: bad → worse → the worst."},
{t:"gap",q:"My brother is two years ___ than me. (old)",a:["older"],exp:"Comparativo de adjetivo corto: -er + than."},
{t:"mc",q:"Today isn't ___ hot as yesterday.",ops:["as","so much","than","more"],ok:0,exp:"Comparación de igualdad: (not) as… as."},
{t:"mc",q:"The more you practise, ___ you get.",ops:["the better","better","the best","more better"],ok:0,exp:"Estructura doble: the + comparativo, the + comparativo."},
{t:"mc",q:"That's the man ___ helped me.",ops:["who","which","whose","where"],ok:0,exp:"Persona: who (o that)."},
{t:"mc",q:"This is the town ___ I was born.",ops:["where","which","who","what"],ok:0,exp:"Lugar: where."},
{t:"gap",q:"The book ___ I'm reading is great.",a:["that","which"],exp:"Cosa: that / which (en especificativas incluso se puede omitir)."},
{t:"mc",q:"I enjoy ___ to music.",ops:["listen","listening","to listen","listened"],ok:1,exp:"Enjoy + -ing."},
{t:"mc",q:"I decided ___ a new job.",ops:["look for","looking for","to look for","looked for"],ok:2,exp:"Decide + to + infinitivo."},
{t:"mc",q:"Do you mind ___ the door?",ops:["close","closing","to close","closed"],ok:1,exp:"Mind + -ing."},
{t:"mc",q:"I'm looking forward to ___ you.",ops:["see","seeing","have seen","saw"],ok:1,exp:"Aquí «to» es preposición: va seguido de -ing."},
{t:"mc",q:"She stopped ___ when she got pregnant.",ops:["to smoke","smoking","smoke","smoked"],ok:1,exp:"Stop + -ing = dejar de hacer algo."},
{t:"gap",q:"I'm interested ___ learning Italian.",a:["in"],exp:"Interested in + -ing."},
{t:"mc",q:"There aren't ___ people here today.",ops:["much","many","a lot","a few of"],ok:1,exp:"Contables en negativa: many."},
{t:"mc",q:"I've got very ___ money left, so I can't go out.",ops:["little","few","a few","many"],ok:0,exp:"Incontable y con sentido negativo: (very) little."},
{t:"mc",q:"He's ___ tall that he can touch the ceiling.",ops:["so","such","too","enough"],ok:0,exp:"So + adjetivo + that."},
{t:"mc",q:"It was ___ a good film that we watched it twice.",ops:["so","such","too","very"],ok:1,exp:"Such a + adjetivo + sustantivo + that."},
{t:"mc",q:"She isn't old ___ to drive.",ops:["enough","too","so","such"],ok:0,exp:"Adjetivo + enough."},
{t:"mc",q:"This coffee is ___ hot to drink.",ops:["too","enough","so","very much"],ok:0,exp:"Too + adjetivo + to = demasiado… para."}
]});
