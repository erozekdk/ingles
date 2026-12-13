MODULO({id:"a2_w1", nivel:"A2", destreza:"escritura", orden:50,
titulo:"Escritura · Producción y coproducción (5 tareas)",
intro:`<h2>Producción y coproducción escrita (EOI A2)</h2>
<ul>
<li><b>Producción:</b> un texto tuyo (correo, mensaje, descripción, relato breve) de unas <b>75–100 palabras</b>.</li>
<li><b>Coproducción:</b> responder a un mensaje o completar un formulario, unas <b>50–75 palabras</b>.</li>
</ul>
<h3>Qué valora el examinador</h3>
<ol>
<li><b>Cumplir la tarea:</b> todos los puntos del enunciado.</li>
<li><b>Organización:</b> saludo, párrafos y despedida; conectores sencillos (and, but, because, so, then).</li>
<li><b>Variedad:</b> pasado, futuro (going to / will), comparativos…</li>
<li><b>Corrección:</b> pocos errores que impidan entender.</li>
</ol>
<p>Escribe, revisa la lista y pulsa <b>«Copiar para corregir con Claude»</b>. Luego compara con el modelo.</p>`,
items:[
{t:"write",tarea:"Producción. Write an email to an English-speaking friend about your last holiday: where you went, who with, what you did and what you liked most.",palabras:"75-100",
 criterios:["Saludo y despedida informales","Dónde y con quién","Qué hicimos (pasado simple)","Lo que más me gustó y por qué","Conectores: then, after that, but, because"],
 modelo:`Hi Kate,

How are you? I'm back from my holiday in Asturias, in the north of Spain. I went with my brother and his wife.

We stayed in a small hotel in the mountains. Every day we walked for hours and then we had lunch in a village. One day we went to the beach, but it was cold and windy, so we didn't swim.

What I liked most was the food. The cheese and the fish were delicious! The only problem was the rain.

Write soon,
Antonio`},
{t:"write",tarea:"Producción. Describe your best friend for an English-language blog: how you met, what they look like, what their personality is like and what you do together.",palabras:"75-100",
 criterios:["Cómo nos conocimos (pasado)","Aspecto físico","Personalidad con adjetivos variados","Qué hacemos juntos","Párrafos"],
 modelo:`My best friend is called Juanjo. We met thirty years ago, when we worked together in a computer shop in Málaga.

He's tall and thin, and he's got short grey hair and glasses. He always wears jeans and a black jacket.

Juanjo is very funny and generous. He always helps me when I have a problem, and he's the best person to talk to when I'm worried.

We don't see each other very often now because we're both busy, but we usually have lunch together once a month and talk about old times.`},
{t:"write",tarea:"Producción. Write an email to a hotel to book a room. Say when you are arriving and leaving, what kind of room you want, and ask two questions (for example, about parking or breakfast).",palabras:"75-100",
 criterios:["Registro formal (Dear Sir or Madam / Yours faithfully)","Fechas de llegada y salida","Tipo de habitación","Dos preguntas","Despedida formal"],
 modelo:`Dear Sir or Madam,

I would like to book a double room at your hotel from 14th to 17th August. We are two adults, and we would prefer a quiet room with a view of the sea, if possible.

I have two questions. Firstly, is breakfast included in the price? Secondly, is there a car park at the hotel, and how much does it cost?

Could you please confirm the booking and tell me the total price?

I look forward to hearing from you.

Yours faithfully,
José Antonio Navas`},
{t:"write",tarea:"Producción. Write a short story that begins: 'It was a beautiful morning, but everything went wrong.'",palabras:"75-100",
 criterios:["Empiezo con la frase dada","Pasado simple y pasado continuo","Conectores de tiempo: first, then, suddenly, in the end","Un final"],
 modelo:`It was a beautiful morning, but everything went wrong. First, my alarm didn't ring, so I woke up an hour late. I had a quick shower and ran to the bus stop, but the bus was leaving when I arrived.

While I was waiting for the next bus, it suddenly started to rain, and I didn't have an umbrella. When I finally got to work, I was completely wet.

Then my boss said: "Why are you here? It's a holiday today!" In the end, I went home and slept all afternoon.`},
{t:"write",tarea:"Coproducción. You receive this message from an English friend: 'Hi! I'm coming to your city for three days next month. What can I do there? Is it better to stay in the centre or near the beach? Can we meet one day?' Reply to your friend.",palabras:"50-75",
 criterios:["Respondo a las tres preguntas","Recomiendo con should / you can","Propongo un día para quedar","Saludo y despedida"],
 modelo:`Hi Tom!

Great news! In Málaga you can visit the cathedral, the Alcazaba and the Picasso Museum, and of course go to the beach.

I think you should stay in the centre, because it's easier to walk everywhere, and the beach is only fifteen minutes away.

Of course we can meet! How about Saturday? I can show you the old town and then we can have lunch by the sea.

See you soon,
Antonio`}
]});

MODULO({id:"a2_m1", nivel:"A2", destreza:"mediacion", orden:51,
titulo:"Mediación · Explicar información (4 tareas)",
intro:`<h2>Mediación en A2</h2>
<p>Tienes un texto en español y una persona que no lo entiende. Tu trabajo es explicarle <b>solo lo que necesita</b>, con tus palabras y frases sencillas. No traduzcas línea a línea: selecciona.</p>
<div class="truco">Frases útiles: <i>It says that… · You have to… · You don't have to… · It's open from… to… · It costs… · Don't forget to…</i></div>`,
items:[
{t:"med",tarea:"Your English friend wants to join a gym in your town. Read the information (in Spanish) and write her a message with the important details.",palabras:"50-70",
 fuente:"GIMNASIO VITAL. Abierto de lunes a sábado, de 7:00 a 22:00. Domingos cerrado. Cuota mensual: 35 €. Matrícula: 20 € (gratis en septiembre). Incluye piscina y clases de yoga y pilates. Es obligatorio usar gorro en la piscina.",
 criterios:["Horario y día de cierre","Precio y matrícula gratis en septiembre","Lo que incluye","La norma del gorro"],
 modelo:`Hi Sarah! The gym is open from Monday to Saturday, from 7 am to 10 pm, but it's closed on Sundays. It costs 35 euros a month, and you usually pay 20 euros to join, but it's free in September! The price includes the pool and yoga and pilates classes. Don't forget you have to wear a swimming cap in the pool.`},
{t:"med",tarea:"An English neighbour received this note from the community. Write him a short message explaining what it says.",palabras:"40-60",
 fuente:"COMUNIDAD DE VECINOS. El próximo martes 12, de 9:00 a 14:00, se cortará el agua por una reparación en las tuberías. Les recomendamos guardar agua. El ascensor tampoco funcionará esa mañana. Disculpen las molestias.",
 criterios:["Qué día y a qué horas","Por qué","Consejo de guardar agua","El ascensor"],
 modelo:`Hi Mike! The note says that next Tuesday, the 12th, there won't be any water from 9 am to 2 pm, because they're repairing the pipes. They recommend keeping some water in bottles. Also, the lift won't work that morning.`},
{t:"speak",des:"mediacion",tipo:"Mediación oral",prep:60,habla:90,tarea:"An English tourist at the train station asks you about this notice: 'Por obras en la vía, los trenes a Córdoba salen del andén 6 en lugar del 2. El tren de las 10:30 sale con 20 minutos de retraso. Los billetes ya comprados son válidos.' Explain it to her and answer her questions. (Claude will be the tourist.)",
 ayuda:"Because of works… / The trains to Córdoba leave from… / The 10:30 train is… / Don't worry, your ticket…"},
{t:"speak",des:"mediacion",tipo:"Mediación oral",prep:60,habla:90,tarea:"Your English friend is ill and asks you to explain the instructions from the pharmacist: 'Tomar una pastilla cada ocho horas, después de las comidas, durante cinco días. No tomar con alcohol. Si tiene fiebre más de tres días, vaya al médico.' (Claude will be your friend.)",
 ayuda:"You have to take… every… / After meals… / For five days. / You mustn't… / If you still have a temperature…"}
]});

MODULO({id:"a2_o1", nivel:"A2", destreza:"oral", orden:52,
titulo:"Expresión oral · Monólogos y diálogos (8 tareas)",
intro:`<h2>Producción y coproducción oral (EOI A2)</h2>
<ul>
<li><b>Monólogo:</b> hablar 1–2 minutos sobre un tema cercano (tu vida, tus experiencias, tus planes).</li>
<li><b>Diálogo:</b> conversación con otra persona para ponerse de acuerdo o resolver algo.</li>
</ul>
<p>Prepara 3 o 4 ideas en un minuto, habla el tiempo que marca el reloj y usa la ayuda si te quedas en blanco. Luego practícalo conmigo con «Copiar para practicar con Claude».</p>`,
items:[
{t:"speak",tipo:"Monólogo",prep:60,habla:90,tarea:"Talk about your last holiday or a trip you remember: where you went, who with, what you did and how it was.",
 ayuda:"Last summer / A few years ago I went to… / I went with… / We stayed in… / The best thing was… / The worst thing was…"},
{t:"speak",tipo:"Monólogo",prep:60,habla:90,tarea:"Describe your job or your studies: what you do, a typical day, and what you like and don't like about it.",
 ayuda:"I work as… / Every day I… / What I like most is… / The problem is… / In the future I'd like to…"},
{t:"speak",tipo:"Monólogo",prep:60,habla:90,tarea:"Talk about your plans for next weekend or your next holidays.",
 ayuda:"Next weekend I'm going to… / I'm meeting… on… / If the weather is good, I'll… / I'd like to…"},
{t:"speak",tipo:"Monólogo",prep:60,habla:90,tarea:"Compare the place where you live now with a place where you lived before (or another city you know).",
 ayuda:"Now I live in… / Before, I lived in… / … is bigger / quieter / more expensive than… / I prefer… because…"},
{t:"speak",tipo:"Diálogo (coproducción)",prep:60,habla:120,tarea:"You and a friend want to have dinner out on Saturday. Decide together where to go, what time and how to get there. (Claude will be your friend.)",
 ayuda:"How about…? / Why don't we…? / I'd prefer… because… / What time is good for you? / Shall we take a taxi or…?"},
{t:"speak",tipo:"Diálogo (coproducción)",prep:60,habla:120,tarea:"You bought a phone last week and it doesn't work properly. Go back to the shop, explain the problem and ask for a solution. (Claude will be the shop assistant.)",
 ayuda:"I bought this phone last… / The problem is that… / I've got the receipt. / Can I have a new one / my money back?"},
{t:"speak",tipo:"Diálogo (coproducción)",prep:60,habla:120,tarea:"An English colleague is new in your city and asks you for advice: where to live, how to get around and what to do in the evenings. (Claude will be your colleague.)",
 ayuda:"You should… / I'd recommend… / The best way to get around is… / Have you tried…? / Don't…"},
{t:"speak",tipo:"Diálogo (coproducción)",prep:60,habla:120,tarea:"You and a friend want to buy a present for another friend who is leaving the company. Decide together what to buy and how much to spend. (Claude will be your friend.)",
 ayuda:"What about…? / She loves… / That's too expensive. / Let's spend about… / OK, I agree. I'll buy it tomorrow."}
]});
