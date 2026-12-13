MODULO({id:"a1_g1", nivel:"A1", destreza:"gramatica", orden:10,
titulo:"Gramática 1 · To be, have got y los pronombres",
intro:`<h2>Lo primero de todo: «ser/estar» y «tener»</h2>
<ul>
<li><b>To be</b> (ser y estar, es el mismo verbo): <i>I am · you are · he/she/it is · we are · they are</i>. En la conversación se contrae: <i>I'm, you're, he's, it's, we're, they're</i>.</li>
<li>Negativa: se añade <b>not</b>. <i>I'm not tired. She isn't here. They aren't at home.</i></li>
<li>Pregunta: se da la vuelta. <i>Are you Spanish? Is he your brother? Where are they?</i></li>
<li><b>Have got</b> (tener): <i>I've got a car. She's got two sisters. Have you got a pen? He hasn't got a dog.</i> Ojo: en la 3ª persona es <b>has</b> got.</li>
<li><b>Pronombres sujeto y posesivos:</b>
  <ul><li>I → <b>my</b> · you → <b>your</b> · he → <b>his</b> · she → <b>her</b> · it → <b>its</b> · we → <b>our</b> · they → <b>their</b></li></ul></li>
<li><b>This / that / these / those:</b> <i>this book</i> (este, cerca) · <i>that house</i> (esa/aquella, lejos) · <i>these shoes</i> (estos) · <i>those people</i> (esos).</li>
</ul>
<div class="truco"><b>Trampa típica del hispanohablante:</b> la edad se dice con <b>be</b>, no con have: <i>I'm 58</i> (nunca «I have 58»). Igual con el hambre, la sed, el frío y el calor: <i>I'm hungry, I'm thirsty, I'm cold, I'm hot</i>.</div>`,
items:[
{t:"gap",q:"I ___ from Málaga. (be)",a:["'m","am"],exp:"I + am (contraído: I'm)."},
{t:"gap",q:"She ___ a teacher. (be)",a:["'s","is"],exp:"He/she/it + is."},
{t:"mc",q:"We ___ at home now.",ops:["are","is","am","be"],ok:0,exp:"We + are."},
{t:"mc",q:"___ you tired?",ops:["Are","Is","Am","Do"],ok:0,exp:"Pregunta con to be: se pone el verbo delante. Are you…?"},
{t:"gap",q:"They ___ in the kitchen. (not / be)",a:["aren't","are not","'re not"],exp:"Negativa: are not = aren't."},
{t:"mc",q:"«Tengo 30 años» →",ops:["I'm 30.","I have 30.","I have 30 years.","I've got 30 years."],ok:0,exp:"La edad va con «be»: I'm 30 (years old)."},
{t:"mc",q:"«Tengo hambre» →",ops:["I'm hungry.","I have hungry.","I've got hunger.","I am hunger."],ok:0,exp:"Hambre, sed, frío y calor van con «be»: I'm hungry."},
{t:"gap",q:"He ___ got two brothers. (have)",a:["has","'s"],exp:"3ª persona: he has got (he's got)."},
{t:"mc",q:"___ you got a car?",ops:["Have","Has","Do","Are"],ok:0,exp:"Pregunta con have got: Have you got…?"},
{t:"mc",q:"She ___ got a dog. She's got a cat.",ops:["hasn't","haven't","isn't","doesn't"],ok:0,exp:"Negativa de has got: hasn't got."},
{t:"mc",q:"This is my sister. ___ name is Laura.",ops:["Her","His","She","Their"],ok:0,exp:"De ella → her."},
{t:"mc",q:"Paul and Ana live in Madrid. ___ house is very big.",ops:["Their","They","Our","His"],ok:0,exp:"De ellos → their."},
{t:"mc",q:"Is this ___ phone, John?",ops:["your","you","yours","you're"],ok:0,exp:"Posesivo delante de un sustantivo: your phone."},
{t:"mc",q:"The dog is hungry. Give it ___ food.",ops:["its","it's","his","it"],ok:0,exp:"«Its» = su (de una cosa o animal). «It's» = it is."},
{t:"mc",q:"Look at ___ birds over there!",ops:["those","this","that","these"],ok:0,exp:"Plural y lejos: those."},
{t:"mc",q:"___ shoes are very comfortable. (los que llevo puestos)",ops:["These","This","That","Those"],ok:0,exp:"Plural y cerca: these."},
{t:"gap",q:"Where ___ my keys? (be)",a:["are"],exp:"«Keys» es plural: are."},
{t:"mc",q:"My name ___ Antonio.",ops:["is","are","am","be"],ok:0,exp:"My name (= it) is…"},
{t:"mc",q:"Contesta: «Is your brother married?» (sí)",ops:["Yes, he is.","Yes, he's.","Yes, is.","Yes, he married."],ok:0,exp:"En respuestas cortas afirmativas no se contrae: Yes, he is."},
{t:"mc",q:"It ___ cold today. Take a coat.",ops:["'s","has","have","are"],ok:0,exp:"El tiempo atmosférico va con «it is»: It's cold."}
]});

MODULO({id:"a1_g2", nivel:"A1", destreza:"gramatica", orden:11,
titulo:"Gramática 2 · Presente, there is/are y can",
intro:`<h2>Hablar del día a día</h2>
<ul>
<li><b>Presente simple</b> (costumbres y cosas que son siempre así): <i>I work in an office. We live in Málaga.</i>
  <ul><li>Con <b>he/she/it</b> se añade <b>-s</b>: <i>She works. He lives. It opens at nine.</i> (go → goes, watch → watches, study → studies, have → has)</li>
  <li>Negativa: <b>don't / doesn't</b> + verbo: <i>I don't like coffee. He doesn't work on Sundays.</i></li>
  <li>Pregunta: <b>Do / Does</b>: <i>Do you speak English? Does she live here?</i></li></ul></li>
<li><b>Presente continuo</b> (lo que pasa ahora mismo): am/is/are + <b>-ing</b>. <i>I'm cooking. They're watching TV.</i></li>
<li><b>There is / there are</b> (hay): <i>There's a bank near here. There are two beds in the room. Is there a lift? There aren't any shops.</i></li>
<li><b>Can</b> (poder, saber hacer): <i>I can swim. She can't drive. Can you help me?</i> Nunca lleva -s ni «to»: <i>He can play</i> (no «he cans», no «can to play»).</li>
<li><b>Adverbios de frecuencia</b>: always, usually, often, sometimes, never. Van <b>delante del verbo</b> (<i>I always get up early</i>), pero <b>detrás de to be</b> (<i>She is never late</i>).</li>
</ul>`,
items:[
{t:"gap",q:"My father ___ in a bank. (work)",a:["works"],exp:"3ª persona singular: -s."},
{t:"gap",q:"She ___ to the gym on Mondays. (go)",a:["goes"],exp:"Go → goes."},
{t:"gap",q:"He ___ English at university. (study)",a:["studies"],exp:"Consonante + y → -ies."},
{t:"mc",q:"I ___ like fish.",ops:["don't","doesn't","not","am not"],ok:0,exp:"Negativa con I/you/we/they: don't."},
{t:"mc",q:"My sister ___ eat meat.",ops:["doesn't","don't","isn't","not"],ok:0,exp:"Negativa con he/she/it: doesn't + verbo sin -s."},
{t:"mc",q:"___ you speak French?",ops:["Do","Does","Are","Is"],ok:0,exp:"Pregunta en presente con you: Do."},
{t:"mc",q:"___ your brother live in London?",ops:["Does","Do","Is","Has"],ok:0,exp:"Pregunta con he/she/it: Does + verbo sin -s."},
{t:"mc",q:"Where ___ she work?",ops:["does","do","is","works"],ok:0,exp:"Where + does + she + work."},
{t:"mc",q:"Be quiet! The baby ___.",ops:["is sleeping","sleeps","sleep","are sleeping"],ok:0,exp:"Ahora mismo: presente continuo."},
{t:"mc",q:"Look! It ___.",ops:["'s raining","rains","rain","is rain"],ok:0,exp:"Está pasando ahora: is raining."},
{t:"gap",q:"What ___ you doing? (be)",a:["are"],exp:"Presente continuo: What are you doing?"},
{t:"mc",q:"___ a supermarket near my house.",ops:["There's","There are","It's","Has"],ok:0,exp:"Hay (singular): there is / there's."},
{t:"mc",q:"___ three bedrooms in the flat.",ops:["There are","There is","They are","Have"],ok:0,exp:"Hay (plural): there are."},
{t:"mc",q:"___ a chemist's near here?",ops:["Is there","Are there","There is","Has it"],ok:0,exp:"Pregunta: Is there…?"},
{t:"mc",q:"«¿Sabes nadar?» →",ops:["Can you swim?","Do you can swim?","Can you to swim?","Are you swim?"],ok:0,exp:"Can + sujeto + verbo, sin «do» ni «to»."},
{t:"mc",q:"My grandmother ___ use a computer.",ops:["can't","doesn't can","can't to","not can"],ok:0,exp:"Negativa: can't + verbo."},
{t:"mc",q:"She ___ play the piano very well.",ops:["can","cans","can to","is can"],ok:0,exp:"Can no cambia nunca: she can."},
{t:"mc",q:"Ordena: (always / I / breakfast / have)",ops:["I always have breakfast.","I have always breakfast.","Always I have breakfast.","I have breakfast always."],ok:0,exp:"El adverbio de frecuencia va delante del verbo principal."},
{t:"mc",q:"Ordena: (late / is / he / never)",ops:["He is never late.","He never is late.","Never he is late.","He is late never."],ok:0,exp:"Con to be, el adverbio va detrás: He is never late."},
{t:"mc",q:"«¿Cuánto cuesta?» →",ops:["How much is it?","How many is it?","How much it is?","What cost it?"],ok:0,exp:"Precio: How much is it? / How much does it cost?"}
]});

MODULO({id:"a1_g3", nivel:"A1", destreza:"gramatica", orden:12,
titulo:"Gramática 3 · Pasado, artículos y preposiciones",
intro:`<h2>El primer pasado y las palabras pequeñas</h2>
<ul>
<li><b>Pasado de to be:</b> <i>I/he/she/it <b>was</b> · you/we/they <b>were</b></i>. <i>I was at home yesterday. Were you tired?</i></li>
<li><b>Pasado simple</b> de los verbos regulares: <b>-ed</b>. <i>I worked, she played, we watched.</i> Es igual para todas las personas.</li>
<li>Los irregulares hay que aprenderlos: <i>go → went, have → had, see → saw, eat → ate, buy → bought, get → got, make → made, come → came</i>.</li>
<li>Negativa y pregunta con <b>did</b> + verbo normal: <i>I didn't go. Did you see it?</i> (nunca «did you saw»).</li>
<li><b>a / an / the:</b> <i>a car, an apple</i> (an delante de sonido vocal: <i>an hour</i>). <b>The</b> cuando ya sabemos de cuál hablamos. Sin artículo para hablar en general: <i>I like cats</i> (no «the cats»).</li>
<li><b>Preposiciones de tiempo:</b> <b>at</b> + hora (<i>at 7 o'clock, at night</i>) · <b>on</b> + día (<i>on Monday, on 3rd May</i>) · <b>in</b> + mes, año, partes del día (<i>in July, in 2024, in the morning</i>).</li>
<li><b>Preposiciones de lugar:</b> <i>in</i> (dentro), <i>on</i> (encima), <i>under</i> (debajo), <i>next to</i> (al lado), <i>between</i> (entre), <i>opposite</i> (enfrente).</li>
</ul>`,
items:[
{t:"gap",q:"I ___ at home last night. (be)",a:["was"],exp:"I + was."},
{t:"gap",q:"We ___ very happy with the hotel. (be)",a:["were"],exp:"We + were."},
{t:"mc",q:"___ you at the party on Saturday?",ops:["Were","Was","Did","Are"],ok:0,exp:"Pasado de to be con you: were."},
{t:"gap",q:"Yesterday I ___ football with my son. (play)",a:["played"],exp:"Regular: -ed."},
{t:"gap",q:"Last summer we ___ to Portugal. (go)",a:["went"],exp:"Go → went (irregular)."},
{t:"gap",q:"She ___ a new phone last week. (buy)",a:["bought"],exp:"Buy → bought."},
{t:"mc",q:"I ___ a great film on Friday.",ops:["saw","seed","seen","see"],ok:0,exp:"See → saw."},
{t:"mc",q:"We ___ go out last night. We stayed at home.",ops:["didn't","don't","weren't","not"],ok:0,exp:"Negativa en pasado: didn't + verbo."},
{t:"mc",q:"Did you ___ the email?",ops:["get","got","gets","getting"],ok:0,exp:"Después de «did», el verbo va en forma normal."},
{t:"mc",q:"What ___ you have for dinner?",ops:["did","do you","were","was"],ok:0,exp:"Pregunta en pasado: What did you have…?"},
{t:"mc",q:"I've got ___ umbrella.",ops:["an","a","the","—"],ok:0,exp:"«Umbrella» empieza por sonido vocal: an."},
{t:"mc",q:"She's ___ doctor.",ops:["a","an","the","—"],ok:0,exp:"Las profesiones llevan a/an en inglés: She's a doctor."},
{t:"mc",q:"I don't like ___ horror films.",ops:["—","the","a","an"],ok:0,exp:"En general, sin artículo."},
{t:"mc",q:"Can you close ___ window, please?",ops:["the","a","an","—"],ok:0,exp:"Sabemos de qué ventana hablamos: the."},
{t:"mc",q:"The class starts ___ 9 o'clock.",ops:["at","on","in","to"],ok:0,exp:"Hora: at."},
{t:"mc",q:"My birthday is ___ November.",ops:["in","on","at","the"],ok:0,exp:"Mes: in."},
{t:"mc",q:"I'll see you ___ Monday.",ops:["on","in","at","the"],ok:0,exp:"Día de la semana: on."},
{t:"mc",q:"The cat is ___ the table. (debajo)",ops:["under","on","in","next"],ok:0,exp:"Debajo: under."},
{t:"mc",q:"The bank is ___ the post office and the café.",ops:["between","next","opposite","in"],ok:0,exp:"Entre dos cosas: between."},
{t:"mc",q:"I usually read ___ the evening.",ops:["in","on","at","by"],ok:0,exp:"Partes del día: in the morning/afternoon/evening (pero at night)."}
]});
