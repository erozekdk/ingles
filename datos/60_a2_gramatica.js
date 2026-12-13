MODULO({id:"a2_g1", nivel:"A2", destreza:"gramatica", orden:10,
titulo:"Gramática 1 · Pasado simple y pasado continuo",
intro:`<h2>Contar lo que pasó</h2>
<ul>
<li><b>Pasado simple</b>: acciones terminadas. Regulares con <b>-ed</b> (<i>worked, stopped, studied</i>); irregulares de memoria (<i>went, took, left, told, thought, felt, found, lost, spent</i>).</li>
<li>Negativa y pregunta con <b>did</b> + verbo base: <i>We didn't stay long. When did you arrive?</i></li>
<li><b>Pasado continuo</b> (was/were + -ing): una acción que <b>estaba en marcha</b>. <i>At ten o'clock I was having breakfast.</i></li>
<li>Juntos: la acción larga en continuo y la que la interrumpe en simple: <i>I <b>was walking</b> home when it <b>started</b> to rain.</i></li>
<li><b>When / while:</b> <i>while</i> + continuo (<i>while I was cooking</i>), <i>when</i> + simple (<i>when the phone rang</i>).</li>
<li><b>ago</b>: <i>two years ago</i> = hace dos años. Va detrás del tiempo.</li>
</ul>
<div class="truco"><b>Ojo con la pronunciación de -ed:</b> /t/ en <i>worked, stopped</i>; /d/ en <i>played, lived</i>; /id/ solo detrás de t o d: <i>wanted, needed</i>. «Worked» tiene una sílaba, no dos.</div>`,
items:[
{t:"gap",q:"We ___ the museum last Sunday. (visit)",a:["visited"],exp:"Regular: -ed."},
{t:"gap",q:"She ___ her keys at the restaurant. (leave)",a:["left"],exp:"Leave → left."},
{t:"gap",q:"I ___ a lot of money on holiday. (spend)",a:["spent"],exp:"Spend → spent."},
{t:"gap",q:"They ___ us about the party. (not / tell)",a:["didn't tell","did not tell"],exp:"Negativa: didn't + verbo base."},
{t:"mc",q:"When ___ to Málaga?",ops:["did you move","you moved","did you moved","do you moved"],ok:0,exp:"Pregunta: did + sujeto + verbo base."},
{t:"mc",q:"I met my wife twenty years ___.",ops:["ago","before","past","since"],ok:0,exp:"Hace + tiempo = tiempo + ago."},
{t:"mc",q:"At eight o'clock last night I ___ dinner.",ops:["was having","had","have","am having"],ok:0,exp:"Acción en marcha en un momento del pasado: pasado continuo."},
{t:"mc",q:"I ___ a shower when the phone rang.",ops:["was having","had","have had","did have"],ok:0,exp:"La acción larga (la ducha) en continuo; la que interrumpe (rang) en simple."},
{t:"mc",q:"While we ___ TV, the lights went out.",ops:["were watching","watched","was watching","are watching"],ok:0,exp:"While + pasado continuo. We → were."},
{t:"mc",q:"She was driving to work when she ___ an accident.",ops:["saw","was seeing","sees","has seen"],ok:0,exp:"Acción corta que interrumpe: pasado simple."},
{t:"gap",q:"What ___ you doing at midnight? (be)",a:["were"],exp:"Pasado continuo con you: were."},
{t:"mc",q:"It ___ when we left the house, so we took umbrellas.",ops:["was raining","rained","rains","has rained"],ok:0,exp:"Situación que ya estaba en marcha: pasado continuo."},
{t:"mc",q:"I ___ you at the party. Where were you?",ops:["didn't see","wasn't seeing","don't see","haven't saw"],ok:0,exp:"Hecho terminado: pasado simple negativo."},
{t:"mc",q:"How long ___ in London?",ops:["did you stay","were you stay","did you stayed","you stayed"],ok:0,exp:"Did + you + stay."},
{t:"gap",q:"He ___ very tired after the trip. (feel)",a:["felt"],exp:"Feel → felt."},
{t:"mc",q:"«¿Qué estabas haciendo?» →",ops:["What were you doing?","What did you do?","What was you doing?","What you were doing?"],ok:0,exp:"Pasado continuo: What were you doing?"},
{t:"mc",q:"I ___ English when I was at school.",ops:["studied","was studying","study","have studied"],ok:0,exp:"Periodo terminado visto como un todo: pasado simple."},
{t:"mc",q:"We ___ dinner when our friends arrived, so we invited them to join us.",ops:["were having","had","have","had had"],ok:0,exp:"La cena estaba en marcha cuando llegaron: continuo."},
{t:"gap",q:"I ___ my wallet yesterday, but I found it this morning. (lose)",a:["lost"],exp:"Lose → lost."},
{t:"mc",q:"Ordena: (ago / bought / car / I / this / months / three)",ops:["I bought this car three months ago.","I bought three months ago this car.","Three months I bought this car ago.","I this car bought three months ago."],ok:0,exp:"Sujeto + verbo + complemento + tiempo + ago."}
]});

MODULO({id:"a2_g2", nivel:"A2", destreza:"gramatica", orden:11,
titulo:"Gramática 2 · Futuro, comparativos y present perfect",
intro:`<h2>Planes, comparaciones y experiencias</h2>
<ul>
<li><b>Going to:</b> planes ya decididos. <i>I'm going to paint the kitchen this weekend.</i></li>
<li><b>Will:</b> decisiones en el momento y predicciones. <i>It's cold. I'll close the window. I think she'll win.</i></li>
<li><b>Presente continuo para el futuro:</b> citas ya fijadas. <i>I'm meeting Juan on Friday.</i></li>
<li><b>Comparativos:</b> palabras cortas + <b>-er than</b> (<i>cheaper than, bigger than</i>); largas con <b>more … than</b> (<i>more expensive than</i>). Irregulares: <i>good → better, bad → worse, far → further</i>.</li>
<li><b>Superlativos:</b> <i>the cheapest, the biggest, the most expensive, the best, the worst</i>.</li>
<li><b>(not) as … as:</b> <i>My car isn't as fast as yours.</i></li>
<li><b>Present perfect</b> (have/has + participio) para experiencias sin fecha: <i>I've been to London. Have you ever eaten sushi? I've never seen snow.</i> Con fecha concreta, pasado simple: <i>I went to London in 2019.</i></li>
</ul>`,
items:[
{t:"mc",q:"We've bought the paint. We ___ the kitchen on Saturday.",ops:["are going to paint","will paint","paint","painted"],ok:0,exp:"Plan ya decidido (ya tienen la pintura): going to."},
{t:"mc",q:"The phone's ringing. — I ___ it.",ops:["'ll answer","'m going to answer","answer","answered"],ok:0,exp:"Decisión en el momento: will."},
{t:"mc",q:"I think it ___ tomorrow.",ops:["will rain","is raining","rains","rained"],ok:0,exp:"Predicción con «I think»: will."},
{t:"mc",q:"I ___ the dentist at 4 pm tomorrow. It's in my diary.",ops:["'m seeing","see","will see","saw"],ok:0,exp:"Cita fijada: presente continuo con valor de futuro."},
{t:"gap",q:"A train is ___ than a car. (fast)",a:["faster"],exp:"Palabra corta: -er."},
{t:"gap",q:"This hotel is ___ than the other one. (expensive)",a:["more expensive"],exp:"Palabra larga: more + adjetivo."},
{t:"gap",q:"Today the weather is ___ than yesterday. (bad)",a:["worse"],exp:"Bad → worse (irregular)."},
{t:"mc",q:"My new job is ___ than my old one.",ops:["better","more good","gooder","best"],ok:0,exp:"Good → better."},
{t:"mc",q:"This is ___ restaurant in town.",ops:["the best","the better","the most good","best"],ok:0,exp:"Superlativo de good: the best."},
{t:"gap",q:"Everest is the ___ mountain in the world. (high)",a:["highest"],exp:"Superlativo corto: the + -est."},
{t:"mc",q:"It's ___ film I've ever seen.",ops:["the most boring","the boringest","more boring","most boring"],ok:0,exp:"Palabra larga: the most + adjetivo."},
{t:"mc",q:"My flat isn't ___ big ___ yours.",ops:["as / as","so / than","more / than","as / than"],ok:0,exp:"(not) as + adjetivo + as."},
{t:"mc",q:"Have you ___ been to Ireland?",ops:["ever","never","yet","already"],ok:0,exp:"Pregunta de experiencia: Have you ever…?"},
{t:"mc",q:"I've ___ eaten Indian food. I'd like to try it.",ops:["never","ever","yet","ago"],ok:0,exp:"Nunca (en present perfect): never."},
{t:"gap",q:"She has ___ to Paris three times. (be)",a:["been"],exp:"Experiencia de viaje: has been."},
{t:"mc",q:"I ___ to Rome in 2018.",ops:["went","have been","have gone","was going"],ok:0,exp:"Con fecha concreta (in 2018): pasado simple."},
{t:"mc",q:"«¿Has estado alguna vez en Escocia?» →",ops:["Have you ever been to Scotland?","Did you ever be in Scotland?","Have you ever gone in Scotland?","Were you ever to Scotland?"],ok:0,exp:"Have you ever been to…?"},
{t:"mc",q:"Look at those black clouds! It ___ rain.",ops:["'s going to","will","is","goes to"],ok:0,exp:"Predicción con una prueba que se ve: going to."},
{t:"mc",q:"Madrid is ___ from Málaga than Granada.",ops:["further","more far","farer","the furthest"],ok:0,exp:"Far → further (o farther)."},
{t:"gap",q:"He ___ never driven a lorry. (have)",a:["has","'s"],exp:"3ª persona: has + participio."}
]});

MODULO({id:"a2_g3", nivel:"A2", destreza:"gramatica", orden:12,
titulo:"Gramática 3 · Cantidades, modales y verbos con -ing",
intro:`<h2>Las piezas que dan soltura</h2>
<ul>
<li><b>Contables e incontables:</b> <i>a few / many</i> + plural (<i>many people, a few friends</i>); <i>a little / much</i> + incontable (<i>much money, a little time</i>). <b>A lot of</b> vale para los dos.</li>
<li><b>some / any:</b> <i>some</i> en afirmativas y ofrecimientos (<i>Would you like some tea?</i>); <i>any</i> en negativas y preguntas (<i>Have you got any milk? There isn't any bread.</i>).</li>
<li><b>How much / how many:</b> <i>How much water? How many people?</i></li>
<li><b>Must / have to:</b> obligación. <i>You must wear a helmet. I have to get up at six.</i> <b>Don't have to</b> = no hace falta. <b>Mustn't</b> = prohibido.</li>
<li><b>Should:</b> consejo. <i>You should see a doctor.</i></li>
<li><b>Could:</b> pasado de can y petición educada. <i>I could swim when I was five. Could you help me?</i></li>
<li><b>Verbo + -ing / to:</b> <i>enjoy, love, hate, finish, don't mind</i> + -ing (<i>I enjoy cooking</i>). <i>want, need, decide, hope, would like</i> + to (<i>I want to learn</i>).</li>
</ul>`,
items:[
{t:"mc",q:"How ___ money have you got?",ops:["much","many","few","lot"],ok:0,exp:"Money es incontable: how much."},
{t:"mc",q:"How ___ people came to the meeting?",ops:["many","much","little","lot"],ok:0,exp:"People es contable plural: how many."},
{t:"mc",q:"There isn't ___ milk in the fridge.",ops:["any","some","many","a few"],ok:0,exp:"Negativa: any."},
{t:"mc",q:"Would you like ___ cake?",ops:["some","any","many","a few"],ok:0,exp:"Ofrecimiento: some."},
{t:"mc",q:"I've got ___ friends in London, so I'm not alone there.",ops:["a few","a little","much","any"],ok:0,exp:"Contable plural en afirmativa: a few."},
{t:"mc",q:"Hurry up! We haven't got ___ time.",ops:["much","many","few","a few"],ok:0,exp:"Time incontable en negativa: much."},
{t:"mc",q:"You ___ smoke in the hospital. It's forbidden.",ops:["mustn't","don't have to","shouldn't to","haven't to"],ok:0,exp:"Prohibición: mustn't."},
{t:"mc",q:"Tomorrow is Sunday, so I ___ get up early.",ops:["don't have to","mustn't","haven't","shouldn't to"],ok:0,exp:"No hace falta: don't have to."},
{t:"mc",q:"My son ___ wear a uniform at school.",ops:["has to","have to","must to","has"],ok:0,exp:"Obligación, 3ª persona: has to."},
{t:"mc",q:"You look ill. You ___ go to bed.",ops:["should","must to","have","could to"],ok:0,exp:"Consejo: should + verbo."},
{t:"mc",q:"___ you open the door for me, please?",ops:["Could","Should","Must","Have"],ok:0,exp:"Petición educada: Could you…?"},
{t:"mc",q:"When I was young, I ___ run very fast.",ops:["could","can","must","should"],ok:0,exp:"Habilidad en el pasado: could."},
{t:"mc",q:"I enjoy ___ in the sea.",ops:["swimming","to swim","swim","swam"],ok:0,exp:"Enjoy + -ing."},
{t:"mc",q:"We decided ___ a new car.",ops:["to buy","buying","buy","bought"],ok:0,exp:"Decide + to."},
{t:"mc",q:"Have you finished ___ the report?",ops:["writing","to write","write","wrote"],ok:0,exp:"Finish + -ing."},
{t:"mc",q:"I'd like ___ a table for four.",ops:["to book","booking","book","booked"],ok:0,exp:"Would like + to."},
{t:"mc",q:"I don't mind ___ late if it's necessary.",ops:["working","to work","work","worked"],ok:0,exp:"Don't mind + -ing."},
{t:"gap",q:"I need ___ to the bank today. (go)",a:["to go"],exp:"Need + to + verbo."},
{t:"mc",q:"There are ___ cars in the city centre at night.",ops:["a lot of","much","a little","any"],ok:0,exp:"A lot of vale para contables e incontables."},
{t:"mc",q:"«No hace falta que vengas» →",ops:["You don't have to come.","You mustn't come.","You haven't come.","You shouldn't to come."],ok:0,exp:"Ausencia de obligación: don't have to. «Mustn't» sería «no debes venir»."}
]});
