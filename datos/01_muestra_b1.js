MODULO({id:'muestra_b1', nivel:'B1', destreza:'muestra', orden:0,
titulo:'Muestra de formatos (B1)',
intro:`<h2>Muestra de todos los formatos</h2>
<p>Este módulo corto trae un ejercicio de cada tipo, para que veas cómo funciona cada uno antes de que llegue el B1 completo:</p>
<ul>
<li><b>Vocabulario</b> con repaso espaciado: las palabras vuelven a salir hasta que las domines.</li>
<li><b>Gramática</b>: huecos para escribir y preguntas de opción múltiple.</li>
<li><b>Shadowing</b>: escuchar, repetir, grabarte y compararte. Puedes comprobar la pronunciación con reconocimiento de voz.</li>
<li><b>Dictado.</b></li>
<li><b>Escucha</b> con preguntas y transcripción.</li>
<li><b>Escritura y mediación</b>: con respuesta modelo y botón para copiar tu texto y que yo te lo corrija.</li>
<li><b>Oral</b>: tarjeta de tarea con cronómetro, grabación y práctica conmigo.</li>
</ul>
<p class="leyenda">El micrófono funciona en Chrome o Edge: la primera vez el navegador te pedirá permiso.</p>`,
items:[
{t:'card',id:'mb1_c1',v:'gbF',en:'to look forward to',es:'tener ganas de, esperar con ilusión',ex:"I'm really looking forward to the holidays."},
{t:'card',id:'mb1_c2',v:'gbM',en:'to run out of',es:'quedarse sin, acabarse',ex:"We've run out of milk, so I'll pop to the shop."},
{t:'card',id:'mb1_c3',v:'usF',en:'to get on well with',es:'llevarse bien con',ex:'I get on really well with my neighbours.'},
{t:'card',id:'mb1_c4',v:'gbF2',en:'a bargain',es:'una ganga',ex:"Only ten pounds? That's a bargain!"},
{t:'gap',des:'gramatica',q:"I've been waiting ___ two hours.",a:['for'],exp:'«For» + periodo de tiempo (two hours); «since» + momento de inicio (since 9 o\'clock).'},
{t:'gap',des:'gramatica',q:"She's the woman ___ lives next door.",a:['who','that'],exp:'Relativo para personas: who (o that en especificativas).'},
{t:'gap',des:'gramatica',q:'If I have time, I ___ you later. (call)',a:["'ll call",'will call'],exp:'Primer condicional: if + presente, will + infinitivo.'},
{t:'mc',des:'gramatica',q:"We didn't go out ___ the rain.",ops:['because','because of','so','although'],ok:1,exp:'«Because of» + sustantivo; «because» + oración.'},
{t:'mc',des:'gramatica',q:"I ___ my keys. I can't find them anywhere.",ops:['lost','have lost','was losing','had lost'],ok:1,exp:'Present perfect: acción pasada con resultado ahora (no las encuentro).'},
{t:'shadow',des:'oral',id:'mb1_s1',v:'gbF',text:"Would you mind opening the window? It's a bit hot in here.",es:'¿Te importaría abrir la ventana? Hace un poco de calor aquí.'},
{t:'shadow',des:'oral',id:'mb1_s2',v:'usM',text:"Sorry, I didn't catch that. Could you say it again a bit more slowly?",es:'Perdona, no lo he pillado. ¿Puedes repetirlo un poco más despacio?'},
{t:'dict',des:'escucha',id:'mb1_d1',v:'gbM',text:"We're thinking of renting a flat near the beach for a couple of weeks."},
{t:'listen',des:'escucha',id:'mb1_l1',titulo:'Plans for the weekend',ctx:'Two friends talk on the phone.',lines:[
 ['gbF2','Tom, are you still up for the trip to the mountains on Saturday?','Lucy'],
 ['gbM',"Definitely. But I've just checked the forecast and it's supposed to rain in the morning.",'Tom'],
 ['gbF2','Oh no. Shall we leave a bit later, then? Around eleven?','Lucy'],
 ['gbM',"Good idea. I'll pick you up at your place. Can you bring some sandwiches?",'Tom'],
 ['gbF2',"Sure. And I'll ask Sarah if she wants to come. She's been dying to see the lake.",'Lucy']],
 qs:[{q:'What is the problem?',ops:['The car has broken down','Rain is forecast for the morning','Lucy is ill','The lake is closed'],ok:1},
     {q:'Who is going to drive?',ops:['Lucy','Tom','Sarah','Nobody: they are taking the train'],ok:1,exp:'«I\'ll pick you up» = te recojo (con el coche).'},
     {q:'What will Lucy do?',ops:['Bring sandwiches and invite Sarah','Book a hotel','Check the forecast','Pick Tom up'],ok:0}]},
{t:'write',des:'escritura',tarea:'You have just come back from a weekend in a city you had never visited. Write an email to an English-speaking friend telling them about the trip: where you went, what you did, what you liked most and whether you would recommend it.',palabras:'125-150',
 criterios:['Saludo y despedida adecuados para un amigo (Hi…, / Take care,…)','He respondido a TODOS los puntos de la tarea','He usado conectores (first, then, also, however, because…)','He usado pasado simple correctamente','He revisado la extensión (125-150 palabras)'],
 modelo:`Hi Sam,

How are you? I've just got back from a weekend in Porto and I had to tell you about it!

We arrived on Friday evening and went straight to a little restaurant by the river, where we had the best grilled fish I've ever tasted. On Saturday we walked around the old town, which is full of narrow streets and colourful houses, and in the afternoon we visited one of the famous wine cellars. On Sunday morning we took a boat trip under the six bridges before catching the train home.

What I liked most was the atmosphere: the people were really friendly and everything felt relaxed. However, be ready for lots of hills - my legs still hurt!

I'd definitely recommend it, especially in spring or autumn, when it isn't too hot.

Take care,
Antonio`},
{t:'med',des:'mediacion',tarea:'Your English friend Mark is staying in your town this summer and wants to use the local library. Read the notice (in Spanish) and write him a short message in English explaining the information that is useful for him.',palabras:'50-60',
 fuente:'AVISO: Por obras, la biblioteca municipal permanecerá cerrada del 1 al 15 de julio. Durante ese periodo, los libros prestados podrán devolverse en el buzón exterior. El servicio de wifi gratuito seguirá disponible en el centro cívico de la calle Mayor, de 9:00 a 14:00.',
 criterios:['No he traducido palabra por palabra: he seleccionado lo que le sirve a Mark','He adaptado el registro (mensaje a un amigo)','He incluido fechas y horario correctamente','50-60 palabras'],
 modelo:`Hi Mark,
Just so you know, the town library will be closed from 1st to 15th July because of building work. If you've got any books to return, you can leave them in the box outside. And if you need free wifi, you can use the community centre on Calle Mayor from 9 am to 2 pm.
See you!`},
{t:'speak',des:'oral',tipo:'Monólogo (producción oral)',prep:60,habla:150,tarea:'Talk about a trip or holiday you remember well. Say where you went and who with, what you did, what happened that made it memorable, and whether you would go back. Speak for about 2-3 minutes.',
 ayuda:"I'd like to talk about… / It was back in… / What I remember most is… / The funny thing was that… / Looking back, I think… / I'd definitely go back because…"}
]});
