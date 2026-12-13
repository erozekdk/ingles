MODULO({id:"c1_g1", nivel:"C1", destreza:"gramatica", orden:10,
titulo:"Gramática 1 · Inversión, oraciones escindidas y énfasis",
intro:`<h2>Inversión y énfasis</h2>
<h3>Inversión tras expresiones negativas o restrictivas</h3>
<p>Al principio de la frase, el auxiliar va delante del sujeto, como en una pregunta. Se usa en registro formal o enfático.</p>
<ul>
<li>Never / Rarely / Seldom: <i>Never <b>have I</b> seen…</i></li>
<li>Not only…, but also: <i>Not only <b>was he</b> late, but…</i></li>
<li>Hardly… when / No sooner… than: <i>No sooner <b>had I</b> sat down than…</i></li>
<li>Not until / Only after / Only by: <i>Not until I got home <b>did I</b> realise…</i></li>
<li>Under no circumstances / On no account: <i>Under no circumstances <b>should you</b>…</i></li>
<li>Little: <i>Little <b>did she know</b>…</i></li>
<li>So + adjetivo: <i>So difficult <b>was the exam</b> that…</i></li>
</ul>
<h3>Condicionales con inversión (sin if)</h3>
<ul>
<li><i><b>Should</b> you need help…</i> (= if you need)</li>
<li><i><b>Had</b> I known…</i> (= if I had known)</li>
<li><i><b>Were</b> I in your position…</i> (= if I were)</li>
<li><i>Had it not been for…</i> (= si no hubiera sido por)</li>
</ul>
<h3>Oraciones escindidas (cleft sentences)</h3>
<p>Sirven para enfocar una parte de la frase:</p>
<ul>
<li><i><b>It was</b> my sister <b>who</b> told me.</i></li>
<li><i><b>What</b> annoys me <b>is</b> his attitude.</i></li>
<li><i><b>All</b> I want <b>is</b> some peace.</i></li>
<li><i><b>The reason why</b> I called <b>is</b>…</i></li>
</ul>`,
items:[
{t:"mc",q:"Never ___ such a beautiful sunset.",ops:["have I seen","I have seen","I saw","did I saw"],ok:0,exp:"Never al principio → inversión: have I seen."},
{t:"mc",q:"Not until I got home ___ that I'd lost my keys.",ops:["I realised","did I realise","I did realise","realised I"],ok:1,exp:"Not until… + inversión en la oración principal."},
{t:"mc",q:"Only after the meeting ___ the truth.",ops:["did they discover","they discovered","they did discover","discovered they"],ok:0,exp:"Only after + inversión."},
{t:"mc",q:"No sooner ___ than the phone rang.",ops:["had I sat down","I had sat down","did I sit down","I sat down"],ok:0,exp:"No sooner + had + sujeto + participio… than."},
{t:"mc",q:"Under no circumstances ___ leave the building during the test.",ops:["should you","you should","you must","must"],ok:0,exp:"Under no circumstances + inversión."},
{t:"mc",q:"Rarely ___ such dedication in a young player.",ops:["we see","do we see","we do see","see we"],ok:1,exp:"Rarely + auxiliar do + sujeto."},
{t:"mc",q:"So difficult ___ that nobody passed.",ops:["the exam was","was the exam","did the exam be","the exam had"],ok:1,exp:"So + adjetivo + verbo + sujeto + that."},
{t:"mc",q:"___ you need any help, don't hesitate to call me.",ops:["Should","Would","Had","Were"],ok:0,exp:"Should you… = If you (happen to)…"},
{t:"mc",q:"___ it not been for your advice, I would have given up.",ops:["Had","Were","Was","Should"],ok:0,exp:"Had it not been for… = If it hadn't been for…"},
{t:"mc",q:"It was my sister ___ told me the news.",ops:["who","which","what","whom"],ok:0,exp:"Cleft: It was + persona + who/that."},
{t:"mc",q:"What annoys me ___ the way he talks to people.",ops:["is","are","it is","being"],ok:0,exp:"What-cleft: What… is…"},
{t:"mc",q:"All I want ___ a bit of peace and quiet.",ops:["is","are","it's","be"],ok:0,exp:"All I want is… (= lo único que quiero es)."},
{t:"mc",q:"The reason ___ I called is to apologise.",ops:["why","because","what","for"],ok:0,exp:"The reason why…"},
{t:"gap",q:"___ did I imagine that I would end up living abroad.",a:["Little","Never"],exp:"Little/Never + inversión: «jamás imaginé…»."},
{t:"gap",q:"Hardly ___ we arrived when it started to snow.",a:["had"],exp:"Hardly had + sujeto + participio… when."},
{t:"mc",q:"It's not the money ___ bothers me; it's his attitude.",ops:["that","what","which it","who"],ok:0,exp:"It's not X that…, it's Y."},
{t:"mc",q:"Only by working together ___ solve this problem.",ops:["we can","can we","we could","do we"],ok:1,exp:"Only by + -ing + inversión."},
{t:"mc",q:"Little ___ about the surprise they had planned.",ops:["did she know","she knew","she did know","knew she"],ok:0,exp:"Little did she know…"},
{t:"mc",q:"Not only ___ the deadline, but they also went over budget.",ops:["did they miss","they missed","missed they","they did miss"],ok:0,exp:"Not only + inversión en la primera parte."},
{t:"mc",q:"Were I in your position, I ___ accept the offer.",ops:["would","will","had","should have"],ok:0,exp:"Were I… = If I were…, con would."}
]});

MODULO({id:"c1_g2", nivel:"C1", destreza:"gramatica", orden:11,
titulo:"Gramática 2 · Condicionales mixtas, wish, modales perfectos y pasiva avanzada",
intro:`<h2>Hipótesis, lamentos y deducciones sobre el pasado</h2>
<h3>Condicionales mixtas</h3>
<ul>
<li>Pasado → presente: <i>If I had taken that job, I <b>would be living</b> in London now.</i></li>
<li>Presente → pasado: <i>If she weren't so stubborn, she <b>wouldn't have started</b> the argument.</i></li>
</ul>
<h3>Wish / If only</h3>
<ul>
<li>Lamento sobre el presente: <i>I wish I had more time.</i></li>
<li>Lamento sobre el pasado: <i>I wish I hadn't said that.</i></li>
<li>Queja sobre lo que hace otro: <i>I wish you would stop…</i></li>
</ul>
<h3>Modales perfectos (modal + have + participio)</h3>
<ul>
<li><b>must have:</b> deducción segura.</li>
<li><b>can't have:</b> imposible.</li>
<li><b>might / may have:</b> posible.</li>
<li><b>should have:</b> reproche.</li>
<li><b>needn't have:</b> lo hiciste, pero no hacía falta.</li>
</ul>
<h3>Pasiva de verbos de opinión</h3>
<ul>
<li><i>He is said <b>to be</b>…</i></li>
<li><i>He is believed <b>to have left</b>…</i></li>
<li><i><b>It is expected that</b>…</i></li>
</ul>
<h3>Otras estructuras</h3>
<ul>
<li><i>I'd rather you <b>didn't</b>…</i></li>
<li><i>It's (high) time we <b>made</b>…</i></li>
<li><i><b>Provided that / Supposing / But for</b>…</i></li>
<li>Subjuntivo: <i>They insisted that the report <b>be</b> published.</i></li>
</ul>`,
items:[
{t:"mc",q:"If I had taken that job, I ___ in London now.",ops:["would be living","would have lived","will be living","had lived"],ok:0,exp:"Mixta: condición pasada, resultado presente (now)."},
{t:"mc",q:"If she weren't so stubborn, she ___ the argument yesterday.",ops:["wouldn't have started","wouldn't start","won't start","didn't start"],ok:0,exp:"Mixta: rasgo presente, consecuencia pasada (yesterday)."},
{t:"mc",q:"I wish I ___ to him like that. It was unfair.",ops:["hadn't spoken","didn't speak","wouldn't speak","haven't spoken"],ok:0,exp:"Lamento sobre el pasado: wish + pasado perfecto."},
{t:"mc",q:"I wish you ___ interrupting me all the time!",ops:["would stop","stopped","had stopped","stop"],ok:0,exp:"Queja sobre el comportamiento de otro: wish + would."},
{t:"mc",q:"If only I ___ more time to finish the project.",ops:["had","have","would have","will have"],ok:0,exp:"Deseo sobre el presente: if only + pasado."},
{t:"mc",q:"He ___ have left already: his car isn't here.",ops:["must","can't","should","would"],ok:0,exp:"Deducción segura sobre el pasado: must have."},
{t:"mc",q:"She ___ have seen us. She was looking the other way.",ops:["can't","mustn't","should","must"],ok:0,exp:"Imposibilidad en el pasado: can't have (no mustn't have)."},
{t:"mc",q:"We ___ have taken a taxi. The station was only five minutes away.",ops:["needn't","mustn't","can't","couldn't"],ok:0,exp:"Needn't have: lo hicimos, pero no hacía falta."},
{t:"mc",q:"They ___ have got lost. Let's give them a call.",ops:["might","must not","can","should"],ok:0,exp:"Posibilidad en el pasado: might/may have."},
{t:"mc",q:"The suspect is believed ___ the country last night.",ops:["to have left","to leave","leaving","having left"],ok:0,exp:"Pasiva de opinión sobre algo anterior: to have + participio."},
{t:"mc",q:"It ___ that the company will announce job cuts.",ops:["is expected","expects","is expecting","has expected"],ok:0,exp:"It is expected/said/believed that…"},
{t:"mc",q:"The painting is thought ___ by a student of Velázquez.",ops:["to have been painted","to paint","to be painting","painted"],ok:0,exp:"Pasiva doble en pasado: to have been + participio."},
{t:"mc",q:"I'd rather you ___ anyone about this.",ops:["didn't tell","don't tell","won't tell","not tell"],ok:0,exp:"Would rather + otro sujeto + pasado."},
{t:"mc",q:"Supposing you ___ the job, would you move abroad?",ops:["were offered","are offered","would be offered","had offered"],ok:0,exp:"Supposing = imagina que (hipótesis de tipo 2)."},
{t:"mc",q:"But for her help, we ___ on time.",ops:["wouldn't have finished","didn't finish","hadn't finished","won't finish"],ok:0,exp:"But for = si no hubiera sido por."},
{t:"mc",q:"Provided that the weather ___ good, the event will take place outdoors.",ops:["is","will be","would be","be"],ok:0,exp:"Provided that = siempre que; como if: presente, no will."},
{t:"mc",q:"The committee insisted that the report ___ published immediately.",ops:["be","is","was being","will be"],ok:0,exp:"Subjuntivo tras insist/demand/recommend that (también «should be»)."},
{t:"mc",q:"You ___ have told me you were coming. I'd have cooked something.",ops:["should","must","can","need"],ok:0,exp:"Reproche: should have."}
]});

MODULO({id:"c1_g3", nivel:"C1", destreza:"gramatica", orden:12,
titulo:"Use of English · Transformaciones y formación de palabras",
intro:`<h2>Las dos tareas reinas del C1</h2>
<h3>1. Transformaciones con palabra clave</h3>
<p>Reescribe la frase con la palabra dada (sin cambiarla) para que signifique lo mismo. Escribe <b>solo lo que va en el hueco</b>, normalmente entre 2 y 5 palabras.</p>
<p><i>It's possible that she missed the train. (MAY)</i> → She <b>may have missed</b> the train.</p>
<h3>2. Formación de palabras</h3>
<p>Transforma la palabra en mayúsculas para que encaje. Pregúntate tres cosas:</p>
<ul>
<li>¿Qué hace falta en el hueco: sustantivo, adjetivo, adverbio o verbo?</li>
<li>¿Va en plural?</li>
<li>¿Es negativa? (un-, in-, im-, dis-)</li>
</ul>
<p>Sufijos frecuentes:</p>
<ul>
<li>sustantivos: -tion, -ment, -ness, -ity, -ance;</li>
<li>adjetivos: -ful, -less, -ive, -able, -ous, -al;</li>
<li>adverbios: -ly.</li>
</ul>
<p class="leyenda">La app acepta las variantes correctas más habituales: contracciones, ortografía británica o americana…</p>`,
items:[
{t:"gap",q:"I regret not studying harder at school. (WISH) → I ___ harder at school.",a:["wish I had studied","wish I'd studied"],exp:"Lamento sobre el pasado: wish + past perfect."},
{t:"gap",q:"It's possible that she missed the train. (MAY) → She ___ the train.",a:["may have missed"],exp:"Posibilidad en el pasado: may have + participio."},
{t:"gap",q:"People say he is a brilliant cook. (SAID) → He ___ a brilliant cook.",a:["is said to be"],exp:"Pasiva de opinión: is said to be."},
{t:"gap",q:"I didn't realise how late it was until I looked at my watch. (UNTIL) → Not ___ at my watch did I realise how late it was.",a:["until I looked"],exp:"Not until + oración + inversión."},
{t:"gap",q:"It wasn't necessary for you to bring food, but you did. (NEED) → You ___ food.",a:["needn't have brought","need not have brought"],exp:"Needn't have: se hizo sin que hiciera falta."},
{t:"gap",q:"He started working here three years ago. (FOR) → He ___ three years.",a:["has been working here for","has worked here for","'s been working here for","'s worked here for"],exp:"Present perfect (continuous) + for."},
{t:"gap",q:"The concert was cancelled because of the storm. (CALLED) → The concert ___ because of the storm.",a:["was called off"],exp:"Call off = cancelar."},
{t:"gap",q:"I'm sure he didn't take the money. (CAN'T) → He ___ the money.",a:["can't have taken","cannot have taken"],exp:"Imposibilidad en el pasado."},
{t:"gap",q:"I'd prefer you not to smoke in here. (RATHER) → I'd ___ in here.",a:["rather you didn't smoke","rather you did not smoke"],exp:"Would rather + sujeto + pasado."},
{t:"gap",q:"If you need anything, just call me. (SHOULD) → ___ anything, just call me.",a:["Should you need"],exp:"Inversión condicional con should."},
{t:"gap",q:"The ___ of the new hospital will create hundreds of jobs. (CONSTRUCT)",a:["construction"],exp:"Hace falta un sustantivo: construction."},
{t:"gap",q:"Her ___ to help others is admirable. (WILLING)",a:["willingness"],exp:"Sustantivo con -ness."},
{t:"gap",q:"It's ___ to drive in this weather. (ADVISE)",a:["inadvisable","unadvisable"],exp:"Adjetivo negativo: in- + advise + -able."},
{t:"gap",q:"Many people feel ___ about the future of the planet. (PESSIMISM)",a:["pessimistic"],exp:"Adjetivo: -istic."},
{t:"gap",q:"The film was a complete ___. (DISAPPOINT)",a:["disappointment"],exp:"Sustantivo: -ment."},
{t:"gap",q:"His ___ of the facts was completely wrong. (INTERPRET)",a:["interpretation"],exp:"Sustantivo: -ation."},
{t:"gap",q:"The government's decision was widely ___. (CRITIC)",a:["criticised","criticized"],exp:"Verbo en pasiva: criticise (británico) / criticize (americano)."},
{t:"gap",q:"There has been a ___ increase in prices this year. (SIGNIFY)",a:["significant"],exp:"Adjetivo: significant."},
{t:"gap",q:"The instructions were so ___ that nobody knew what to do. (CONFUSE)",a:["confusing"],exp:"Adjetivo -ing: algo que confunde."},
{t:"gap",q:"Their ___ on the project was the key to its success. (COLLABORATE)",a:["collaboration"],exp:"Sustantivo: collaboration."}
]});
