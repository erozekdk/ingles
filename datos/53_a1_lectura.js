MODULO({id:"a1_r1", nivel:"A1", destreza:"lectura", orden:40,
titulo:"Lectura · 5 textos A1",
intro:`<h2>Comprensión lectora A1</h2>
<p>Textos cortos de la vida diaria: un perfil, un anuncio, un correo, un horario y una nota.</p>
<ol>
<li>Lee primero las preguntas.</li>
<li>Busca en el texto la palabra o el número que responde a cada pregunta.</li>
<li>No hace falta entender todas las palabras: con las importantes es suficiente.</li>
</ol>`,
items:[
{t:"read",titulo:"About me",texto:`Hi! My name is Julia and I'm 34. I'm from Bristol, in England, but now I live in Valencia, in Spain. I'm an English teacher in a language school.

I live in a flat with my husband, Marco, and our cat, Oscar. Marco is Italian. He's a cook in a restaurant near the beach.

In my free time I like swimming and reading. At the weekend we often go to the mountains. I don't like big cities: they are very noisy!`,
 qs:[{q:"Where does Julia live now?",ops:["In Bristol","In Valencia","In Italy","In the mountains"],ok:1},
     {q:"What is her job?",ops:["Cook","English teacher","Student","Doctor"],ok:1},
     {q:"Who is Oscar?",ops:["Her husband","Her son","Her cat","Her student"],ok:2},
     {q:"What doesn't Julia like?",ops:["Swimming","Reading","Big cities","The mountains"],ok:2}]},
{t:"read",titulo:"Flat for rent",texto:`FLAT FOR RENT – CITY CENTRE

Small, modern flat on the third floor. Two bedrooms, a living room, a kitchen and one bathroom. There is a lift.

Two minutes from the bus station and five minutes from the beach. There are shops and restaurants in the same street.

Price: €750 a month. No pets, please.

Call Mrs Ortega on 655 123 456 (from Monday to Friday, 10 am to 6 pm).`,
 qs:[{q:"How many bedrooms has the flat got?",ops:["One","Two","Three","Four"],ok:1},
     {q:"What is near the flat?",ops:["The airport","The bus station","A school","A park"],ok:1},
     {q:"Can you have a dog in the flat?",ops:["Yes","No","Only a small dog","It doesn't say"],ok:1},
     {q:"When can you call Mrs Ortega?",ops:["At the weekend","In the evening","On weekdays, 10 to 6","Every day"],ok:2}]},
{t:"read",titulo:"An email to a friend",texto:`Hi Sam,

How are you? I'm in London with my sister for a week. The hotel is very nice and it's near Hyde Park.

Yesterday we visited the British Museum. It's free! In the evening we had dinner in a Chinese restaurant. The food was delicious.

Today it's raining, so we're in a café near the hotel. Tomorrow we want to go shopping in Oxford Street.

See you next Sunday!
Lucía`,
 qs:[{q:"Who is Lucía with?",ops:["Sam","Her sister","Her mother","A friend"],ok:1},
     {q:"How much does the British Museum cost?",ops:["£5","£10","Nothing","It doesn't say"],ok:2},
     {q:"What is the weather like today?",ops:["Sunny","Rainy","Cold and windy","Hot"],ok:1},
     {q:"What do they want to do tomorrow?",ops:["Visit a museum","Go shopping","Go to Hyde Park","Go home"],ok:1}]},
{t:"read",titulo:"Sports centre timetable",texto:`GREENWOOD SPORTS CENTRE

Swimming pool: Monday to Friday, 7 am – 9 pm. Saturday and Sunday, 9 am – 2 pm.

Yoga class: Tuesday and Thursday, 6 pm – 7 pm. Room 3.

Tennis courts: every day, 8 am – 8 pm. Please book at reception.

Price: adults £5, children under 12 £2. Students £3 (with a student card).

The café is on the first floor.`,
 qs:[{q:"When does the pool close on Saturday?",ops:["At 9 pm","At 2 pm","At 7 am","At 8 pm"],ok:1},
     {q:"Which days is the yoga class?",ops:["Monday and Wednesday","Tuesday and Thursday","Every day","Saturday"],ok:1},
     {q:"What do you need to do to play tennis?",ops:["Bring a student card","Book at reception","Pay £2","Go to room 3"],ok:1},
     {q:"How much does a 10-year-old child pay?",ops:["£2","£3","£5","Nothing"],ok:0}]},
{t:"read",titulo:"A note on the fridge",texto:`Pablo,

I'm at work until eight tonight. There's chicken and rice in the fridge for lunch. Please don't eat the cake: it's for Grandma's birthday tomorrow!

Can you take the dog for a walk at five? And please buy bread and milk at the supermarket. The money is on the kitchen table.

Your dad is home at seven.

Love,
Mum`,
 qs:[{q:"What can Pablo eat for lunch?",ops:["Cake","Chicken and rice","Bread","Nothing"],ok:1},
     {q:"Why can't Pablo eat the cake?",ops:["It's old","It's for Grandma's birthday","It's for his dad","It's not ready"],ok:1},
     {q:"What time is the dog's walk?",ops:["At five","At seven","At eight","In the morning"],ok:0},
     {q:"Who comes home first?",ops:["Mum","Dad","Grandma","They come together"],ok:1}]}
]});
