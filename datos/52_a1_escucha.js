MODULO({id:"a1_e1", nivel:"A1", destreza:"escucha", orden:30,
titulo:"Escucha · Diálogos cortos (6 audios)",
intro:`<h2>Comprensión oral A1</h2>
<p>Diálogos muy cortos y claros, de situaciones del día a día: presentarse, comprar, preguntar una dirección, quedar a una hora.</p>
<p><b>Método:</b></p>
<ol>
<li>Lee las preguntas <b>antes</b> de escuchar: así sabes qué dato buscas (un número, una hora, un sitio).</li>
<li>Escucha una vez y responde lo que puedas. Escucha otra vez para confirmar.</li>
<li>Al comprobar verás la transcripción: vuelve a escuchar frase a frase.</li>
</ol>
<p class="leyenda">Si va muy rápido, pon la velocidad a 0.8×. No pasa nada: en A1 lo importante es entender, no la velocidad.</p>`,
items:[
{t:"listen",id:"a1_l01",titulo:"Nice to meet you",ctx:"Two people meet at a language school.",lines:[
 ["gbF","Hi! I'm Emma. What's your name?","Emma"],
 ["usM","Hello, Emma. I'm Carlos.","Carlos"],
 ["gbF","Nice to meet you, Carlos. Where are you from?","Emma"],
 ["usM","I'm from Mexico, from Guadalajara. And you?","Carlos"],
 ["gbF","I'm from Manchester, in England. Are you a student here?","Emma"],
 ["usM","Yes, I am. I'm in the beginners' class, on Tuesdays and Thursdays.","Carlos"]],
 qs:[{q:"Where is Carlos from?",ops:["Spain","Mexico","England","The USA"],ok:1},
     {q:"Where is Emma from?",ops:["London","Manchester","Guadalajara","Madrid"],ok:1},
     {q:"When is Carlos's class?",ops:["Mondays and Wednesdays","Tuesdays and Thursdays","Every day","At the weekend"],ok:1}]},
{t:"listen",id:"a1_l02",titulo:"In a café",ctx:"A customer orders in a café.",lines:[
 ["gbM","Good morning. What would you like?","Waiter"],
 ["gbF2","Can I have a coffee with milk and a cheese sandwich, please?","Customer"],
 ["gbM","Of course. Anything else?","Waiter"],
 ["gbF2","And a bottle of water, please. How much is that?","Customer"],
 ["gbM","That's seven pounds fifty.","Waiter"],
 ["gbF2","Can I pay by card?","Customer"],
 ["gbM","Yes, no problem.","Waiter"]],
 qs:[{q:"What sandwich does she order?",ops:["Chicken","Cheese","Egg","Fish"],ok:1},
     {q:"How much does she pay?",ops:["£5.70","£7.50","£17.50","£7.15"],ok:1},
     {q:"How does she pay?",ops:["In cash","By card","She doesn't pay","With her phone"],ok:1}]},
{t:"listen",id:"a1_l03",titulo:"Where's the station?",ctx:"A tourist asks for directions.",lines:[
 ["ieF","Excuse me, where's the train station, please?","Tourist"],
 ["gbM2","The station? Go straight on and take the second street on the left.","Man"],
 ["ieF","The second on the left. Is it far?","Tourist"],
 ["gbM2","No, it's about five minutes on foot. The station is opposite a big supermarket.","Man"],
 ["ieF","Great. Thank you very much!","Tourist"],
 ["gbM2","You're welcome.","Man"]],
 qs:[{q:"Which street does she take?",ops:["The first on the right","The second on the left","The second on the right","The first on the left"],ok:1},
     {q:"How long does it take to walk there?",ops:["Two minutes","Five minutes","Fifteen minutes","Fifty minutes"],ok:1},
     {q:"What is opposite the station?",ops:["A bank","A supermarket","A church","A park"],ok:1}]},
{t:"listen",id:"a1_l04",titulo:"Let's go to the cinema",ctx:"Two friends make plans on the phone.",lines:[
 ["usF","Hi, Tom! Are you free on Saturday?","Lisa"],
 ["auM","Saturday morning, no. I work until two. But I'm free in the evening.","Tom"],
 ["usF","Great! Let's go to the cinema. There's a new comedy.","Lisa"],
 ["auM","Good idea. What time does it start?","Tom"],
 ["usF","At half past eight. Let's meet in front of the cinema at eight fifteen.","Lisa"],
 ["auM","Perfect. See you on Saturday!","Tom"]],
 qs:[{q:"When does Tom work on Saturday?",ops:["In the evening","In the morning","All day","He doesn't work"],ok:1},
     {q:"What time does the film start?",ops:["8:00","8:15","8:30","2:00"],ok:2},
     {q:"Where do they meet?",ops:["At Tom's house","In front of the cinema","In a café","At the station"],ok:1}]},
{t:"listen",id:"a1_l05",titulo:"A hotel room",ctx:"A man arrives at a hotel.",lines:[
 ["gbF","Good evening. Welcome to the Park Hotel.","Receptionist"],
 ["usM","Hello. I've got a reservation. My name is David Brown.","Guest"],
 ["gbF","Yes, Mr Brown. A single room for three nights. You're in room two hundred and fourteen, on the second floor.","Receptionist"],
 ["usM","Thank you. What time is breakfast?","Guest"],
 ["gbF","From seven to ten, in the restaurant on the ground floor.","Receptionist"],
 ["usM","And is there Wi-Fi in the room?","Guest"],
 ["gbF","Yes, it's free. The password is on your key card.","Receptionist"]],
 qs:[{q:"How many nights is he staying?",ops:["One","Two","Three","Four"],ok:2},
     {q:"What is his room number?",ops:["240","214","204","412"],ok:1},
     {q:"Where is the Wi-Fi password?",ops:["At reception","On the key card","In the restaurant","There is no Wi-Fi"],ok:1}]},
{t:"listen",id:"a1_l06",titulo:"My family",ctx:"A woman shows a photo to a friend.",lines:[
 ["gbF2","Look, this is a photo of my family.","Sara"],
 ["ieM","Oh, nice! Who's the tall man?","Paul"],
 ["gbF2","That's my brother, Michael. He's thirty-five and he's a police officer.","Sara"],
 ["ieM","And the little girl?","Paul"],
 ["gbF2","That's his daughter, Lucy. She's six. And these are my parents. They live in a small village near the sea.","Sara"],
 ["ieM","Your mum looks very young!","Paul"]],
 qs:[{q:"What is Michael's job?",ops:["Teacher","Police officer","Doctor","Builder"],ok:1},
     {q:"Who is Lucy?",ops:["Sara's sister","Michael's daughter","Paul's daughter","Sara's mother"],ok:1},
     {q:"Where do Sara's parents live?",ops:["In a big city","In a village near the sea","In the mountains","With Sara"],ok:1}]}
]});

MODULO({id:"a1_e2", nivel:"A1", destreza:"escucha", orden:31,
titulo:"Dictados A1 (15 frases)",
intro:`<h2>Dictados</h2><p>Frases cortas y lentas. Escribe <b>exactamente</b> lo que oyes; al comprobar verás en rojo lo que se te escapó. Escucha todas las veces que necesites.</p><p class="leyenda">Fíjate en las palabras pequeñas (a, the, is, are, at, on): son las que más se escapan.</p>`,
items:[
 ["gbF","My name is Laura and I'm from Spain."],
 ["usM","I live in a small flat near the beach."],
 ["gbM","Have you got any brothers or sisters?"],
 ["ieF","The shop opens at nine o'clock."],
 ["auM","Can I have a coffee with milk, please?"],
 ["gbF2","We go to the beach on Sundays."],
 ["usF","Where is the nearest bus stop?"],
 ["gbM2","My son is twelve years old."],
 ["gbF","There are two bedrooms in my house."],
 ["usM","I don't like getting up early."],
 ["ieM","How much is this jacket?"],
 ["gbF2","She works in a hospital in the city centre."],
 ["auF","What time does the film start?"],
 ["gbM","Yesterday I went to the supermarket."],
 ["usF","Turn left at the end of the street."]
].map((x,i)=>({t:"dict",id:"a1_d"+String(i+1).padStart(2,"0"),v:x[0],text:x[1]}))
});

MODULO({id:"a1_e3", nivel:"A1", destreza:"oral", orden:32,
titulo:"Shadowing A1 (20 frases para empezar a hablar)",
intro:`<h2>Shadowing: tus primeras frases en voz alta</h2>
<ol>
<li>Escucha la frase dos o tres veces.</li>
<li>Repítela imitando el ritmo, no solo las palabras.</li>
<li>Grábate y compara con el original.</li>
</ol>
<p>Son frases que vas a usar de verdad: presentarte, pedir algo, preguntar y quedar.</p>`,
items:[
 ["gbF","Hello, my name is Antonio. Nice to meet you.","Hola, me llamo Antonio. Encantado."],
 ["usM","I'm from Málaga, in the south of Spain.","Soy de Málaga, en el sur de España."],
 ["gbM","I'm a builder. I work in Málaga.","Soy constructor. Trabajo en Málaga."],
 ["ieF","I've got two daughters and a son.","Tengo dos hijas y un hijo."],
 ["auM","Sorry, can you repeat that, please?","Perdona, ¿puedes repetirlo, por favor?"],
 ["gbF2","Can you speak more slowly, please?","¿Puedes hablar más despacio, por favor?"],
 ["usF","Excuse me, where's the toilet?","Perdone, ¿dónde está el servicio?"],
 ["gbM2","Can I have the bill, please?","¿Me trae la cuenta, por favor?"],
 ["gbF","How much is it?","¿Cuánto es?"],
 ["usM","Can I pay by card?","¿Puedo pagar con tarjeta?"],
 ["ieM","I'd like a table for two, please.","Quería una mesa para dos, por favor."],
 ["gbF2","What time does it open?","¿A qué hora abre?"],
 ["auF","Let's meet at eight o'clock.","Quedamos a las ocho."],
 ["gbM","I like football, but I don't like tennis.","Me gusta el fútbol, pero no el tenis."],
 ["usF","At the weekend I go to the beach.","El fin de semana voy a la playa."],
 ["gbF","Is there a chemist's near here?","¿Hay una farmacia cerca?"],
 ["usM","A return ticket to Granada, please.","Un billete de ida y vuelta a Granada, por favor."],
 ["gbM2","Sorry, I don't understand.","Perdona, no lo entiendo."],
 ["ieF","Thank you very much. You're very kind.","Muchas gracias. Es usted muy amable."],
 ["auM","Have a nice day! See you later!","¡Que tengas un buen día! ¡Hasta luego!"]
].map((x,i)=>({t:"shadow",id:"a1_s"+String(i+1).padStart(2,"0"),v:x[0],text:x[1],es:x[2]}))
});
