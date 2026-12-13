MODULO({id:"b2_g1", nivel:"B2", destreza:"gramatica", orden:10,
titulo:"Gramática 1 · Tiempos narrativos, futuros y hábitos",
intro:`<h2>Tiempos narrativos, futuros y hábitos</h2>
<h3>Narrar el pasado</h3>
<ul>
<li><b>Pasado simple:</b> los hechos principales.</li>
<li><b>Pasado continuo:</b> el fondo de la escena.</li>
<li><b>Pasado perfecto:</b> lo que pasó antes.</li>
<li><b>Pasado perfecto continuo:</b> duración antes de otro momento del pasado. <i>She had been waiting for an hour when he arrived.</i></li>
</ul>
<h3>Present perfect simple o continuo</h3>
<ul>
<li><b>Simple:</b> resultado o cantidad. <i>I've written three emails.</i></li>
<li><b>Continuo:</b> actividad o duración. <i>I've been writing emails all morning.</i></li>
</ul>
<h3>Futuros</h3>
<ul>
<li><b>Futuro continuo:</b> acción en curso en un momento futuro. <i>This time tomorrow I'll be flying to Rome.</i></li>
<li><b>Futuro perfecto:</b> acción acabada antes de un momento futuro. <i>By June I'll have finished.</i></li>
</ul>
<h3>Hábitos</h3>
<ul>
<li><b>used to / would:</b> hábitos pasados. Would no vale con estados (<i>✘ I would have a dog</i>).</li>
<li><b>be used to + -ing:</b> estar acostumbrado.</li>
<li><b>get used to + -ing:</b> acostumbrarse.</li>
</ul>`,
items:[
{t:"mc",q:"She ___ for over an hour when he finally arrived.",ops:["had been waiting","has been waiting","was waiting","waited"],ok:0,exp:"Duración antes de un momento pasado: past perfect continuous."},
{t:"mc",q:"I ___ three emails this morning, and I still have two to write.",ops:["'ve written","'ve been writing","wrote","was writing"],ok:0,exp:"Cantidad o resultado: present perfect simple."},
{t:"mc",q:"Your eyes are red. ___ ?",ops:["Have you been crying","Have you cried","Did you cry","Were you crying"],ok:0,exp:"Actividad reciente con efectos visibles: present perfect continuous."},
{t:"mc",q:"This time tomorrow, I ___ on a beach in Greece.",ops:["'ll be lying","'ll lie","'ll have lain","lie"],ok:0,exp:"Acción en curso en un momento futuro: future continuous."},
{t:"mc",q:"By the end of the year, we ___ the house.",ops:["will have finished","will finish","will be finishing","have finished"],ok:0,exp:"Acabado antes de un momento futuro (by): future perfect."},
{t:"gap",q:"Don't call me at eight. I ___ dinner then. (have)",a:["'ll be having","will be having"],exp:"Future continuous: estaré cenando."},
{t:"mc",q:"When I was a child, my grandfather ___ tell us stories every night.",ops:["would","was used to","is used to","got used to"],ok:0,exp:"Would para acciones habituales del pasado (no estados)."},
{t:"mc",q:"Which sentence is NOT correct?",ops:["I used to have a dog.","I would have a dog when I was young.","I used to play tennis.","We would go camping every summer."],ok:1,exp:"Would no se usa con estados (have = tener)."},
{t:"mc",q:"I'm not ___ driving on the left yet.",ops:["used to","use to","using to","usually"],ok:0,exp:"Be used to + -ing = estar acostumbrado."},
{t:"gap",q:"It took me months to get used to ___ up at five. (get)",a:["getting"],exp:"Get used to + -ing."},
{t:"mc",q:"When I got to the station, the train ___.",ops:["had already left","already left","has already left","was already leaving"],ok:0,exp:"Anterior a otro pasado: past perfect."},
{t:"mc",q:"We ___ along the beach when it started to rain.",ops:["were walking","had walked","walked","have walked"],ok:0,exp:"Acción de fondo interrumpida: past continuous."},
{t:"mc",q:"How long ___ English before you moved to London?",ops:["had you been studying","have you been studying","were you studying","did you study"],ok:0,exp:"Duración hasta un momento pasado."},
{t:"mc",q:"I promise I ___ you as soon as I land.",ops:["'ll call","'m calling","call","'ll have called"],ok:0,exp:"Promesa: will."},
{t:"mc",q:"Don't worry, by the time you get home I ___ dinner.",ops:["'ll have made","'ll make","'m making","make"],ok:0,exp:"Future perfect con «by the time»."},
{t:"gap",q:"She ___ in the same company since 2010. (work)",a:["has been working","'s been working","has worked","'s worked"],exp:"Desde 2010 hasta ahora: present perfect (simple o continuo)."},
{t:"mc",q:"The film ___ by the time we found our seats.",ops:["had started","started","has started","was starting"],ok:0},
{t:"mc",q:"I ___ to the gym a lot, but now I prefer running outdoors.",ops:["used to go","was used to going","would to go","use to go"],ok:0},
{t:"mc",q:"Hurry up! The concert ___ in ten minutes.",ops:["starts","will have started","has started","is starting to"],ok:0,exp:"Horario: presente simple."},
{t:"mc",q:"I can't meet you on Friday. I ___ my parents.",ops:["'m visiting","visit","'ll have visited","visited"],ok:0,exp:"Plan concertado: presente continuo."}
]});

MODULO({id:"b2_g2", nivel:"B2", destreza:"gramatica", orden:11,
titulo:"Gramática 2 · Tercer condicional, wish, pasiva y verbos de estilo indirecto",
intro:`<h2>Condicionales, wish, pasiva y verbos de estilo indirecto</h2>
<h3>Tercer condicional y wish</h3>
<ul>
<li><b>Tercer condicional</b> (pasado imposible): <i>If I <b>had known</b>, I <b>would have told</b> you.</i></li>
<li><b>wish + pasado:</b> deseo sobre el presente. <i>I wish I lived by the sea.</i></li>
<li><b>wish + pasado perfecto:</b> lamento sobre el pasado. <i>I wish I hadn't said that.</i></li>
</ul>
<h3>Pasiva</h3>
<ul>
<li>Con modales: <i>It <b>must be done</b> today. It <b>could have been</b> worse.</i></li>
<li>Causativa: <i>I <b>had</b> my car <b>repaired</b> / I <b>got</b> my hair <b>cut</b>.</i></li>
</ul>
<h3>Verbos de estilo indirecto (en vez de repetir «said»)</h3>
<ul>
<li><b>+ -ing:</b> deny, admit, suggest, recommend. <i>He denied stealing it.</i></li>
<li><b>+ to:</b> refuse, offer, agree, promise, threaten. <i>She refused to help.</i></li>
<li><b>+ persona + to:</b> advise, warn, remind, persuade. <i>He warned me not to go.</i></li>
<li><b>+ preposición + -ing:</b> accuse of, apologise for, insist on. <i>She accused him of lying.</i></li>
</ul>
<div class="aviso"><b>suggest</b> nunca va con persona + to. Se dice <i>He suggested going</i> o <i>He suggested that we go</i>, no <i>✘ He suggested me to go</i>.</div>`,
items:[
{t:"mc",q:"If I ___ about the party, I would have come.",ops:["had known","knew","would know","have known"],ok:0,exp:"Tercer condicional: if + past perfect."},
{t:"gap",q:"If you had left earlier, you ___ the train. (not / miss)",a:["wouldn't have missed","would not have missed"],exp:"Would have + participio."},
{t:"mc",q:"I wish I ___ so much last night. I feel terrible.",ops:["hadn't eaten","didn't eat","wouldn't eat","haven't eaten"],ok:0,exp:"Lamento sobre el pasado."},
{t:"mc",q:"I wish I ___ a bigger flat. This one is tiny.",ops:["had","have","had had","would have"],ok:0,exp:"Deseo sobre el presente: wish + pasado."},
{t:"mc",q:"The report must ___ by Friday.",ops:["be finished","finish","have finished","be finishing"],ok:0,exp:"Pasiva con modal: must be + participio."},
{t:"mc",q:"The accident could ___ much worse.",ops:["have been","be","had been","has been"],ok:0,exp:"Could have been: pudo haber sido."},
{t:"mc",q:"I ___ my car serviced last week.",ops:["had","made","did","let"],ok:0,exp:"Causativa: have something done."},
{t:"gap",q:"She's going to ___ her eyes tested tomorrow. (have / get)",a:["have","get"],exp:"Have/get + objeto + participio."},
{t:"mc",q:"He denied ___ the money.",ops:["taking","to take","that take","take"],ok:0},
{t:"mc",q:"She refused ___ me with my homework.",ops:["to help","helping","help","for helping"],ok:0},
{t:"mc",q:"My doctor advised me ___ less coffee.",ops:["to drink","drinking","drink","that drinking"],ok:0},
{t:"mc",q:"Which sentence is correct?",ops:["He suggested me to take a taxi.","He suggested taking a taxi.","He suggested to take a taxi.","He suggested me taking a taxi."],ok:1,exp:"Suggest + -ing (o suggest that…)."},
{t:"mc",q:"They accused him ___ lying.",ops:["of","for","about","with"],ok:0},
{t:"mc",q:"She apologised ___ late.",ops:["for being","to be","of being","being"],ok:0},
{t:"mc",q:"He warned me ___ touch the wire.",ops:["not to","to not","don't","not"],ok:0},
{t:"mc",q:"'I'll help you with the move.' → He ___ to help me with the move.",ops:["offered","suggested","denied","accused"],ok:0},
{t:"mc",q:"If she hadn't missed the bus, she ___ here now.",ops:["would be","would have been","will be","is"],ok:0,exp:"Condicional mixto: pasado → presente (now)."},
{t:"gap",q:"Can you remind me ___ the tickets? (buy)",a:["to buy"],exp:"Remind + persona + to."},
{t:"mc",q:"The new bridge ___ next year.",ops:["will be built","will build","is building","builds"],ok:0},
{t:"mc",q:"She insisted ___ for the meal.",ops:["on paying","to pay","paying","for paying"],ok:0}
]});

MODULO({id:"b2_g3", nivel:"B2", destreza:"gramatica", orden:12,
titulo:"Gramática 3 · Deducción, relativas, gerundio/infinitivo y contraste",
intro:`<h2>Deducción, relativas, gerundio o infinitivo y contraste</h2>
<h3>Deducción sobre el pasado</h3>
<ul>
<li><b>must have:</b> seguro que sí.</li>
<li><b>might / may / could have:</b> quizá.</li>
<li><b>can't / couldn't have:</b> imposible.</li>
</ul>
<h3>Relativas</h3>
<ul>
<li><b>Especificativas</b> (sin comas): se puede usar <i>that</i> y omitir el relativo si es objeto.</li>
<li><b>Explicativas</b> (con comas): nunca <i>that</i>; se usa <i>who / which</i>.</li>
<li><b>which</b> puede referirse a toda la frase anterior: <i>He passed, which surprised everyone.</i></li>
</ul>
<h3>Verbos que cambian de significado según lleven -ing o to</h3>
<ul>
<li><b>remember / forget doing:</b> recordar algo hecho. <b>remember / forget to do:</b> acordarse de hacer.</li>
<li><b>try doing:</b> probar. <b>try to do:</b> intentar.</li>
<li><b>regret doing:</b> arrepentirse. <b>regret to tell:</b> lamentar comunicar.</li>
<li><b>stop doing:</b> dejar de. <b>stop to do:</b> parar para.</li>
</ul>
<h3>Contraste</h3>
<ul>
<li><b>although / even though</b> + oración.</li>
<li><b>despite / in spite of</b> + sustantivo o -ing.</li>
<li><b>however</b> entre frases.</li>
<li><b>in case:</b> por si acaso (≠ if).</li>
</ul>`,
items:[
{t:"mc",q:"She ___ have forgotten. I reminded her this morning.",ops:["can't","must","should","would"],ok:0,exp:"Imposible: can't have."},
{t:"mc",q:"The ground is wet. It ___ have rained last night.",ops:["must","can't","shouldn't","needn't"],ok:0,exp:"Deducción segura: must have."},
{t:"mc",q:"I'm not sure where Tom is. He ___ have gone to the gym.",ops:["might","must","can't","should"],ok:0,exp:"Posibilidad: might have."},
{t:"mc",q:"My brother, ___ lives in Canada, is visiting next week.",ops:["who","that","which","whose"],ok:0,exp:"Explicativa con persona: who (nunca that)."},
{t:"mc",q:"He passed all his exams, ___ surprised everyone.",ops:["which","that","what","who"],ok:0,exp:"Which se refiere a toda la oración anterior."},
{t:"mc",q:"The woman ___ son I teach is a doctor.",ops:["whose","who","whom","which"],ok:0},
{t:"mc",q:"That's the hotel ___ we stayed in last year.",ops:["that","where","what","who"],ok:0,exp:"«That/which» con preposición al final (o «where» sin preposición)."},
{t:"mc",q:"I remember ___ the door, but now it's open!",ops:["locking","to lock","lock","locked"],ok:0,exp:"Remember + -ing: recuerdo haberlo hecho."},
{t:"mc",q:"Please remember ___ the lights before you leave.",ops:["to turn off","turning off","turn off","turned off"],ok:0,exp:"Remember + to: acordarse de hacer algo."},
{t:"mc",q:"If you can't sleep, try ___ a glass of warm milk.",ops:["drinking","to drink","drink","drank"],ok:0,exp:"Try + -ing = probar algo como solución."},
{t:"mc",q:"I tried ___ the window, but it was stuck.",ops:["to open","opening","open","opened"],ok:0,exp:"Try + to = intentar (con esfuerzo)."},
{t:"mc",q:"I regret ___ him my secret.",ops:["telling","to tell","tell","told"],ok:0,exp:"Regret + -ing = arrepentirse."},
{t:"mc",q:"On the way home, we stopped ___ some petrol.",ops:["to buy","buying","buy","bought"],ok:0,exp:"Stop + to = parar para hacer algo."},
{t:"mc",q:"___ the rain, we enjoyed the trip.",ops:["Despite","Although","However","Even though"],ok:0},
{t:"mc",q:"___ she was exhausted, she kept working.",ops:["Even though","Despite","In spite of","However"],ok:0},
{t:"gap",q:"In spite ___ feeling ill, he went to work.",a:["of"],exp:"In spite of + -ing."},
{t:"mc",q:"Take an umbrella ___ it rains.",ops:["in case","if","unless","so that"],ok:0,exp:"In case = por si acaso."},
{t:"mc",q:"I spoke slowly ___ everyone could understand.",ops:["so that","in order to","in case","so as"],ok:0,exp:"So that + oración (finalidad)."},
{t:"mc",q:"The house ___ roof was damaged has been sold.",ops:["whose","which","that","who's"],ok:0},
{t:"mc",q:"I'll lend you the money ___ you pay me back next week.",ops:["as long as","in case","unless","even if"],ok:0,exp:"As long as = siempre que."}
]});
