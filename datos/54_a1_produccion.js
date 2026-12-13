MODULO({id:"a1_w1", nivel:"A1", destreza:"escritura", orden:50,
titulo:"Escritura · Textos cortos (4 tareas)",
intro:`<h2>Escribir en A1</h2>
<p>En A1 se escriben textos muy cortos (unas <b>30–50 palabras</b>): una presentación, una postal, una nota, un formulario. Lo importante es:</p>
<ul>
<li>Contestar a <b>todo</b> lo que pide la tarea.</li>
<li>Frases sencillas pero correctas: sujeto + verbo + resto. En inglés <b>siempre</b> hay sujeto: <i>It's cold</i> (no «is cold»).</li>
<li>Unir las ideas con <b>and, but, because</b>.</li>
<li>Mayúscula en <b>I</b>, en los días, meses, países e idiomas: <i>I, Monday, May, Spain, English</i>.</li>
</ul>
<p>Escribe tu texto, revisa la lista y pulsa <b>«Copiar para corregir con Claude»</b>. Después mira el modelo.</p>`,
items:[
{t:"write",tarea:"Write about yourself for a language-exchange website: your name, age, where you are from and where you live, your job, your family and what you like doing.",palabras:"30-50",
 criterios:["Nombre, edad y de dónde soy","Trabajo y familia","Algo que me gusta (I like + -ing)","Uso and / but","Mayúsculas en I, países e idiomas"],
 modelo:`Hi! My name is Antonio and I'm 58. I'm from Málaga, in Spain, and I live there with my mother. I'm a builder. I've got two daughters and a son. I like computers and music, but I don't like shopping. I want to speak English with you!`},
{t:"write",tarea:"You are on holiday. Write a postcard to an English friend: where you are, who you are with, what the weather is like, and what you do every day.",palabras:"30-50",
 criterios:["Saludo y despedida (Hi… / See you soon)","Dónde y con quién","El tiempo (It's sunny / hot…)","Qué hago (presente simple)"],
 modelo:`Hi Kate,

I'm in Lisbon with my sister. It's a beautiful city! The weather is sunny and hot. Every morning we walk in the old town, and in the afternoon we go to the beach. The food is great.

See you soon,
Ana`},
{t:"write",tarea:"Write a note to your English flatmate. You are not at home this evening. Say where you are, what time you are back, and ask them to do two things for you.",palabras:"25-40",
 criterios:["Dónde estoy y a qué hora vuelvo","Dos peticiones (Can you…, please?)","Despedida y nombre"],
 modelo:`Hi Mark,

I'm at the gym and then at my sister's house. I'm back at ten. Can you buy some bread, please? And can you take the rubbish out? Thanks!

Antonio`},
{t:"write",tarea:"Coproducción. Fill in the form to join an English club and answer the question at the end. Name · Nationality · Phone number · Free days. Question: Why do you want to join the club? (2–3 sentences)",palabras:"30-40",
 criterios:["Todos los datos del formulario","Respondo a la pregunta con because","Frases completas con sujeto"],
 modelo:`Name: Antonio Navas
Nationality: Spanish
Phone number: 655 123 456
Free days: Tuesday and Saturday

I want to join the club because I want to speak English better. I can read English, but I can't speak very well. I also want to meet new people.`}
]});

MODULO({id:"a1_m1", nivel:"A1", destreza:"mediacion", orden:51,
titulo:"Mediación · Explicar algo sencillo (3 tareas)",
intro:`<h2>Mediación en A1</h2>
<p>Mediar es pasar información de un idioma a otro para ayudar a alguien. En A1 son datos muy concretos: un horario, un precio, una instrucción. <b>No hay que traducir palabra por palabra</b>: solo lo que la otra persona necesita.</p>`,
items:[
{t:"med",tarea:"Your English friend wants to visit a museum in your city. Read the sign (in Spanish) and write her a short message with the information she needs.",palabras:"25-40",
 fuente:"MUSEO DE LA CIUDAD. Horario: de martes a domingo, de 10:00 a 18:00. Cerrado los lunes. Entrada: 6 €. Gratis los domingos.",
 criterios:["Días y horas","Que cierra los lunes","Precio y domingo gratis"],
 modelo:`Hi Jenny! The museum is open from Tuesday to Sunday, from 10 am to 6 pm. It's closed on Mondays. A ticket is 6 euros, but on Sunday it's free! Let's go on Sunday.`},
{t:"med",tarea:"An English tourist at the bus stop can't read the notice. Write a short note explaining it in English.",palabras:"20-35",
 fuente:"AVISO: El autobús 11 no para aquí hoy por obras. Use la parada de la plaza de la Constitución, a 200 metros.",
 criterios:["Qué autobús","Que hoy no para aquí","Dónde está la otra parada"],
 modelo:`The number 11 bus doesn't stop here today. There are works in the street. Go to the stop in Constitución Square. It's 200 metres from here.`},
{t:"speak",des:"mediacion",tipo:"Mediación oral",prep:60,habla:60,tarea:"An English visitor in a restaurant asks you to explain the menu of the day: 'Menú del día: 12 €. Primer plato: ensalada o sopa. Segundo plato: pollo con patatas o pescado. Postre o café. Bebida incluida.' Explain it to him. (Claude will be the visitor.)",
 ayuda:"It costs… / First, you can have… or… / Then… / And after that… / A drink is included."}
]});

MODULO({id:"a1_o1", nivel:"A1", destreza:"oral", orden:52,
titulo:"Expresión oral · Monólogos y diálogos (6 tareas)",
intro:`<h2>Hablar en A1</h2>
<p>En A1 se habla de uno mismo y de cosas muy cercanas: tu familia, tu casa, tu día. Frases cortas, sin miedo a los errores.</p>
<ol>
<li>Prepara en un minuto 3 o 4 ideas (sin escribir frases enteras).</li>
<li>Habla el tiempo que marca el reloj. Si te quedas en blanco, usa la ayuda.</li>
<li>Pulsa «Copiar para practicar con Claude» para hacerlo conmigo en una conversación.</li>
</ol>`,
items:[
{t:"speak",tipo:"Monólogo",prep:60,habla:60,tarea:"Introduce yourself: your name, age, where you are from, your job and your family.",
 ayuda:"My name is… / I'm … years old. / I'm from… / I work as a… / I've got…"},
{t:"speak",tipo:"Monólogo",prep:60,habla:60,tarea:"Describe your home: is it a house or a flat, how many rooms has it got, what is your favourite room and why?",
 ayuda:"I live in a… / It's got… rooms. / There's a… / My favourite room is… because…"},
{t:"speak",tipo:"Monólogo",prep:60,habla:90,tarea:"Talk about a normal day in your life: what time you get up, what you do in the morning, afternoon and evening.",
 ayuda:"I usually get up at… / Then I… / In the afternoon… / In the evening I… / I go to bed at…"},
{t:"speak",tipo:"Monólogo",prep:60,habla:60,tarea:"Talk about what you like and don't like doing in your free time.",
 ayuda:"I like… / I love… / I don't like… / At the weekend I often… / My favourite… is…"},
{t:"speak",tipo:"Diálogo (coproducción)",prep:60,habla:90,tarea:"You are in a clothes shop. You want to buy a jacket. Ask about sizes, colours and the price, and decide if you buy it. (Claude will be the shop assistant.)",
 ayuda:"Have you got this in size…? / Have you got it in black? / How much is it? / Can I try it on? / I'll take it."},
{t:"speak",tipo:"Diálogo (coproducción)",prep:60,habla:90,tarea:"You and an English friend want to meet this weekend. Decide together what to do, the day, the time and where to meet. (Claude will be your friend.)",
 ayuda:"Are you free on…? / Let's… / What time? / How about…? / OK, see you at… in front of…"}
]});
