MODULO({id:"b1_e1", nivel:"B1", destreza:"escucha", orden:30,
titulo:"Escucha · Conversaciones y avisos (8 audios)",
intro:`<h2>Comprensión oral B1</h2>
<p>Hay conversaciones, mensajes y avisos con distintas voces y acentos (británico, americano, irlandés, australiano), como en el examen.</p>
<p><b>Método para cada audio:</b></p>
<ol>
<li><b>Lee las preguntas antes de escuchar.</b> Así sabes qué información buscas.</li>
<li>Escucha una vez sin parar y responde lo que puedas.</li>
<li>Escucha una segunda vez para confirmar. En el examen se oye dos veces.</li>
<li>Al comprobar aparece la transcripción. Vuelve a escuchar frase a frase lo que no entendiste: <b>ahí es donde de verdad se aprende</b>.</li>
</ol>
<p class="leyenda">Si al principio te cuesta, pon la velocidad a 0.85×. El objetivo es acabar entendiéndolo todo a velocidad normal.</p>`,
items:[
{t:"listen",id:"b1_l01",titulo:"At the doctor's",ctx:"A patient talks to a doctor.",lines:[
 ["gbF","Good morning. Come in and sit down. What seems to be the problem?","Doctor"],
 ["usM","Well, I've had a terrible sore throat for about four days, and last night I had a temperature.","Patient"],
 ["gbF","I see. Have you taken anything for it?","Doctor"],
 ["usM","Just some paracetamol, but it doesn't really help.","Patient"],
 ["gbF","Let me have a look. Hmm, it's quite red. I don't think you need antibiotics, but you should rest and drink plenty of water.","Doctor"],
 ["usM","Can I go to work tomorrow?","Patient"],
 ["gbF","I'd stay at home for a couple of days. If you still feel bad on Friday, come back and see me.","Doctor"]],
 qs:[{q:"How long has the patient had a sore throat?",ops:["Since last night","For about four days","For a week","For two days"],ok:1},
     {q:"What does the doctor prescribe?",ops:["Antibiotics","Paracetamol","Rest and water","Nothing, he can go to work"],ok:2},
     {q:"When should he come back?",ops:["Tomorrow","If he still feels bad on Friday","In a week","He doesn't need to come back"],ok:1}]},
{t:"listen",id:"b1_l02",titulo:"A phone call about a job",ctx:"A woman calls about a job advertisement.",lines:[
 ["gbF2","Hello, I'm calling about the job in the newspaper, the receptionist position.","Woman"],
 ["gbM","Ah yes. Have you got any experience?","Manager"],
 ["gbF2","I worked in a hotel for two years, mostly at the front desk, and I speak Spanish and French.","Woman"],
 ["gbM","That's great. It's a part-time job, mornings only, from eight till two. Is that OK for you?","Manager"],
 ["gbF2","Perfect. I've got classes in the afternoon, so mornings are ideal.","Woman"],
 ["gbM","Could you come for an interview on Thursday at ten?","Manager"],
 ["gbF2","Thursday's a bit difficult. Could we make it Friday?","Woman"],
 ["gbM","Friday at ten, then. And please bring a copy of your CV.","Manager"]],
 qs:[{q:"What experience does the woman have?",ops:["She has never worked","Two years in a hotel","Two years as a teacher","Five years in a shop"],ok:1},
     {q:"What are the working hours?",ops:["8 to 2","9 to 5","Afternoons only","Weekends"],ok:0},
     {q:"When is the interview?",ops:["Thursday at ten","Friday at ten","Friday at two","Thursday at two"],ok:1,exp:"El jueves le viene mal y lo cambian al viernes."}]},
{t:"listen",id:"b1_l03",titulo:"Airport announcement",ctx:"An announcement at an airport.",lines:[
 ["gbM2","Attention please. This is an announcement for passengers on flight BA four-two-seven to Edinburgh.","Announcer"],
 ["gbM2","Due to bad weather in Scotland, this flight has been delayed by approximately ninety minutes.","Announcer"],
 ["gbM2","The new departure time is eleven forty-five. Boarding will now take place at gate twenty-two, not gate fifteen.","Announcer"],
 ["gbM2","Passengers can collect a free drink and snack voucher from the information desk on the ground floor.","Announcer"],
 ["gbM2","We apologise for any inconvenience.","Announcer"]],
 qs:[{q:"Why is the flight delayed?",ops:["A technical problem","Bad weather","A strike","Late passengers"],ok:1},
     {q:"Which gate should passengers go to now?",ops:["Fifteen","Twenty-two","Twenty-seven","Forty-two"],ok:1},
     {q:"What can passengers get at the information desk?",ops:["A new ticket","A hotel room","A voucher for food and a drink","Their money back"],ok:2}]},
{t:"listen",id:"b1_l04",titulo:"Flatmates",ctx:"Two people who share a flat are talking.",lines:[
 ["usF","Mike, have you seen the kitchen? There are dirty plates everywhere again.","Kate"],
 ["auM","Sorry, Kate. I was going to wash them last night, but I got home really late.","Mike"],
 ["usF","That's what you said last week. Look, I think we need a rota for the housework.","Kate"],
 ["auM","OK, fair enough. How about I do the kitchen and the rubbish, and you do the bathroom?","Mike"],
 ["usF","And the living room?","Kate"],
 ["auM","We could take turns. One week each.","Mike"],
 ["usF","Great. I'll write it down and stick it on the fridge.","Kate"]],
 qs:[{q:"Why is Kate annoyed?",ops:["Mike is noisy","Mike left the kitchen dirty","Mike didn't pay the rent","Mike lost his keys"],ok:1},
     {q:"What will Mike be responsible for?",ops:["The bathroom","The kitchen and the rubbish","The living room every week","Everything"],ok:1},
     {q:"What will Kate do with the plan?",ops:["Send it by email","Put it on the fridge","Show it to the landlord","Forget it"],ok:1}]},
{t:"listen",id:"b1_l05",titulo:"A voicemail message",ctx:"You hear a message on your phone.",lines:[
 ["ieF","Hi, it's Emma. I'm just calling about Saturday. The restaurant we wanted is closed for a private party, so I've booked another one.","Emma"],
 ["ieF","It's an Italian place called Bella Vista, on King Street, opposite the cinema. The table's for half past eight.","Emma"],
 ["ieF","Oh, and Paul can't come because he's working, but his sister is coming instead. Call me back when you can. Bye!","Emma"]],
 qs:[{q:"Why did Emma change the restaurant?",ops:["It was too expensive","It's closed for a private party","Paul didn't like it","It was full"],ok:1},
     {q:"Where is the new restaurant?",ops:["Next to the cinema","Opposite the cinema","Behind the station","On Queen Street"],ok:1},
     {q:"Who is coming instead of Paul?",ops:["His brother","His sister","His girlfriend","Nobody"],ok:1}]},
{t:"listen",id:"b1_l06",titulo:"Weather and traffic",ctx:"A local radio update.",lines:[
 ["usM","Good morning, it's eight o'clock. Here's the weather and traffic.","Presenter"],
 ["usM","It's a cold, cloudy start, but the sun should come out by lunchtime, with temperatures reaching fourteen degrees.","Presenter"],
 ["usM","Take an umbrella if you're going out this evening, though: heavy rain is expected from about six.","Presenter"],
 ["usM","On the roads, there's been an accident on the ring road near the hospital, so expect delays of around twenty minutes. If you can, use the coast road instead.","Presenter"]],
 qs:[{q:"What will the weather be like at lunchtime?",ops:["Rainy","Sunny","Snowy","Foggy"],ok:1},
     {q:"When is the rain expected?",ops:["In the morning","At lunchtime","From about six in the evening","Tomorrow"],ok:2},
     {q:"What does the presenter recommend to drivers?",ops:["Go to the hospital","Use the coast road","Leave twenty minutes later","Take the train"],ok:1}]},
{t:"listen",id:"b1_l07",titulo:"A complaint at a hotel",ctx:"A guest speaks to the receptionist.",lines:[
 ["auF","Excuse me, I'm in room three-one-two. I'm afraid there's a problem with the air conditioning. It isn't working at all.","Guest"],
 ["gbM","Oh, I'm sorry about that. I'll send someone up to look at it straight away.","Receptionist"],
 ["auF","Thanks. And the room is also really noisy. It's right above the bar.","Guest"],
 ["gbM","I understand. Would you like to move? I've got a quieter room on the fifth floor, with a sea view.","Receptionist"],
 ["auF","That would be lovely. Is there an extra charge?","Guest"],
 ["gbM","No, not at all. It's the least we can do.","Receptionist"]],
 qs:[{q:"What is the first problem?",ops:["The shower","The air conditioning","The TV","The window"],ok:1},
     {q:"Why is the room noisy?",ops:["It's next to the lift","It's above the bar","There's building work","The neighbours have a party"],ok:1},
     {q:"How much more will the new room cost?",ops:["Nothing","A little more","Twice as much","The receptionist doesn't say"],ok:0}]},
{t:"listen",id:"b1_l08",titulo:"A city tour",ctx:"A tour guide talks to a group.",lines:[
 ["gbF","OK everyone, welcome to the old town. We'll start here in the main square, which was built in the sixteenth century.","Guide"],
 ["gbF","In about ten minutes we'll walk up to the castle. It's quite steep, so take your time.","Guide"],
 ["gbF","After the castle, you'll have an hour of free time for lunch. There are some great cafés by the river.","Guide"],
 ["gbF","We'll meet again at two o'clock in front of the cathedral. Please don't be late, because the bus leaves at quarter past two.","Guide"]],
 qs:[{q:"When was the main square built?",ops:["In the 15th century","In the 16th century","In the 18th century","Ten years ago"],ok:1},
     {q:"What does the guide say about the walk to the castle?",ops:["It's very long","It's steep","It's closed today","It's by bus"],ok:1},
     {q:"Where will they meet after lunch?",ops:["At the castle","By the river","In front of the cathedral","At the bus station"],ok:2}]}
]});

MODULO({id:"b1_e2", nivel:"B1", destreza:"escucha", orden:31,
titulo:"Dictados B1 (20 frases)",
intro:`<h2>Dictados</h2><p>Es el mejor ejercicio para educar el oído. Escribe <b>exactamente</b> lo que oyes. Al comprobar verás en rojo lo que se te escapó.</p><p>Fíjate en los sonidos que se «comen» en el inglés hablado: <i>want to → «wanna»</i>, <i>did you → «didja»</i>, las palabras que se enlazan… La app acepta las contracciones (I'm = I am).</p>`,
items:[
 ["gbF","I'm going to visit my grandparents this weekend."],
 ["usM","Could you tell me how to get to the train station?"],
 ["gbM","We've been waiting for the bus for over twenty minutes."],
 ["ieF","If I were you, I'd take a jacket. It might get cold later."],
 ["auM","She told me she had already seen the film twice."],
 ["gbF2","There's a really good market in the square every Saturday morning."],
 ["usF","I didn't know you could play the guitar so well."],
 ["gbM2","The meeting has been moved from Tuesday to Thursday afternoon."],
 ["gbF","How long have you been living in this neighbourhood?"],
 ["usM","I'd rather stay in tonight and watch a film."],
 ["ieM","My brother works for a company that makes solar panels."],
 ["gbF2","You don't have to bring anything, but a bottle of wine would be nice."],
 ["auF","When I was younger, I used to spend every summer by the sea."],
 ["gbM","I'll call you as soon as I get home."],
 ["usF","The restaurant was so crowded that we couldn't find a table."],
 ["gbM2","Have you ever thought about working abroad?"],
 ["gbF","It took us almost three hours to get there because of the traffic."],
 ["usM","Can you remind me to buy some milk on the way back?"],
 ["ieF","I'm not sure, but I think the shop closes at half past eight."],
 ["gbM","We should book the tickets now before they sell out."]
].map((x,i)=>({t:"dict",id:"b1_d"+String(i+1).padStart(2,"0"),v:x[0],text:x[1]}))
});

MODULO({id:"b1_e3", nivel:"B1", destreza:"oral", orden:32,
titulo:"Shadowing B1 (25 frases para hablar)",
intro:`<h2>Shadowing: tu entrenamiento diario de pronunciación</h2>
<ol>
<li>Escucha la frase original <b>dos o tres veces</b>.</li>
<li>Repítela imitando el <b>ritmo y la entonación</b>, no solo las palabras. En inglés se acentúan las palabras importantes y el resto «se come».</li>
<li><b>Grábate</b> y pulsa «Original + la mía» para comparar.</li>
<li>Comprueba con el reconocimiento de voz: si te entiende la frase entera, vas bien.</li>
</ol>
<p class="leyenda">Son frases muy útiles para la vida real y para el oral de la EOI. Si las dices de memoria, ganas fluidez de verdad.</p>`,
items:[
 ["gbF","Sorry, could you say that again, please?","Perdona, ¿puedes repetirlo, por favor?"],
 ["usM","What do you do for a living?","¿A qué te dedicas?"],
 ["gbM","I've been learning English for a while, but I still need to practise speaking.","Llevo un tiempo aprendiendo inglés, pero aún necesito practicar la conversación."],
 ["gbF2","It depends on the weather, really.","Depende del tiempo, la verdad."],
 ["usF","I'm not sure I agree with you on that.","No estoy seguro de estar de acuerdo contigo en eso."],
 ["ieM","That sounds like a great idea!","¡Eso suena genial!"],
 ["gbM2","Would you like to come round for dinner on Friday?","¿Te apetece venir a cenar el viernes?"],
 ["auF","I'm afraid I can't make it. I've got something on.","Me temo que no puedo ir. Tengo un compromiso."],
 ["gbF","How long does it take to get there by car?","¿Cuánto se tarda en llegar en coche?"],
 ["usM","Could I have the bill, please?","¿Me trae la cuenta, por favor?"],
 ["gbM","In my opinion, it's better to live in a small town.","En mi opinión, es mejor vivir en un pueblo pequeño."],
 ["gbF2","On the one hand it's cheaper, but on the other hand it takes longer.","Por un lado es más barato, pero por otro tarda más."],
 ["ieF","I used to play football when I was a kid.","Jugaba al fútbol cuando era pequeño."],
 ["usF","What I like most about my job is the people.","Lo que más me gusta de mi trabajo es la gente."],
 ["gbM2","I'm really looking forward to the summer holidays.","Tengo muchas ganas de que lleguen las vacaciones de verano."],
 ["auM","Let me think about it and I'll get back to you.","Déjame pensarlo y te digo algo."],
 ["gbF","Do you mind if I open the window?","¿Te importa si abro la ventana?"],
 ["usM","I didn't catch your name. Could you spell it for me?","No he pillado tu nombre. ¿Me lo deletreas?"],
 ["gbM","The thing is, I don't have much free time at the moment.","La cosa es que ahora mismo no tengo mucho tiempo libre."],
 ["gbF2","If I had more time, I'd love to learn to play the piano.","Si tuviera más tiempo, me encantaría aprender a tocar el piano."],
 ["ieM","To be honest, I'd rather stay at home tonight.","Si te soy sincero, prefiero quedarme en casa esta noche."],
 ["usF","Have you ever been to Scotland? It's absolutely beautiful.","¿Has estado alguna vez en Escocia? Es preciosa."],
 ["gbM2","I work in construction, mainly renovating flats and houses.","Trabajo en la construcción, sobre todo reformando pisos y casas."],
 ["auF","What would you recommend for someone visiting for the first time?","¿Qué recomendarías a alguien que viene por primera vez?"],
 ["gbF","Anyway, it was really nice talking to you. See you soon!","En fin, me ha encantado hablar contigo. ¡Nos vemos pronto!"]
].map((x,i)=>({t:"shadow",id:"b1_s"+String(i+1).padStart(2,"0"),v:x[0],text:x[1],es:x[2]}))
});
