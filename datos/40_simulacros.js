/* Simulacros de examen EOI: B1, B2 y C1. Textos y audios nuevos (no aparecen en los módulos de práctica). */
MODULO({id:"ex_b1", nivel:"B1", examen:true, destreza:"examen", orden:90,
titulo:"Simulacro de examen B1",
tiempos:{lectura:50,escucha:35,escritura:75,oral:15,mediacion:30},
intro:`<p>Examen completo de nivel B1 con las cinco partes de la EOI. Hazlo de una sentada si puedes (unas 3 horas y media) o parte a parte en días distintos.</p>`,
items:[
{sec:"lectura",t:"read",titulo:"Community garden",ctx:"Read the article and answer the questions.",texto:`Two years ago, the empty land behind Victoria Road was full of rubbish. Today it is a community garden where more than forty families grow vegetables, fruit and flowers.

The idea came from Linda Price, a retired teacher who lives opposite. 'I was tired of looking at the mess,' she says. 'So I knocked on doors and asked my neighbours if they would help.' To her surprise, almost everyone said yes.

The council agreed to lend them the land for free, as long as the residents looked after it. A local garden centre donated tools and seeds. Now each family has a small area of its own, and there is a shared space where children learn how to plant and water.

Linda says the best result is not the vegetables. 'Before, we just said hello in the street. Now we have barbecues together every summer.'`,
 qs:[{q:"What was the land like two years ago?",ops:["A park","Full of rubbish","A car park","A school garden"],ok:1},
     {q:"How did Linda start the project?",ops:["She wrote to the council","She asked her neighbours for help","She put an advert in a newspaper","She bought the land"],ok:1},
     {q:"What did the council ask the residents to do?",ops:["Pay a small rent","Take care of the land","Grow only flowers","Open it to tourists"],ok:1},
     {q:"Who gave the tools and seeds?",ops:["The council","Linda","A garden centre","The school"],ok:2},
     {q:"According to Linda, what is the most important result?",ops:["The vegetables","Saving money","The neighbours have become closer","The children's education"],ok:2}]},
{sec:"lectura",t:"read",titulo:"Hotel information",ctx:"Read the information for guests and answer the questions.",texto:`WELCOME TO THE SEAVIEW HOTEL

Breakfast is served in the restaurant on the ground floor from 7 to 10 am on weekdays and from 8 to 11 am at weekends. If you need to leave earlier, a breakfast bag can be prepared: please ask at reception the night before.

The swimming pool is open from 9 am to 8 pm. Towels are available by the pool, so please do not take the towels from your room.

Rooms must be left by 11 am on the day of departure. If you would like a late check-out, this is possible until 2 pm for an extra charge of £20, subject to availability.

Free Wi-Fi is available throughout the hotel. The password is printed on your key card.`,
 qs:[{q:"When does breakfast start on Saturday?",ops:["7 am","8 am","9 am","10 am"],ok:1},
     {q:"What should you do if you need to leave before breakfast?",ops:["Go to the restaurant at 6 am","Ask at reception the evening before","Eat in your room","Nothing: breakfast starts at 6"],ok:1},
     {q:"Which towels should you use at the pool?",ops:["The ones in your room","The ones by the pool","Your own","You must buy them"],ok:1},
     {q:"How much does it cost to stay in the room until 2 pm?",ops:["Nothing","£11","£20","It is not possible"],ok:2},
     {q:"Where can you find the Wi-Fi password?",ops:["At reception","On your key card","In the restaurant","By the pool"],ok:1}]},
{sec:"escucha",t:"listen",id:"exb1_l1",titulo:"Booking a course",ctx:"A woman phones a sports centre.",lines:[
 ["gbM","Riverside Sports Centre, good morning.","Receptionist"],
 ["usF","Hi, I'm calling about the beginners' swimming course for adults. Are there any places left?","Woman"],
 ["gbM","Let me check. The Monday evening group is full, I'm afraid, but there are still two places on Wednesdays, from seven to eight.","Receptionist"],
 ["usF","Wednesday's fine. How much is it?","Woman"],
 ["gbM","It's sixty pounds for ten lessons, or forty-five if you're a member of the centre.","Receptionist"],
 ["usF","I'm not a member. Do I need to bring anything?","Woman"],
 ["gbM","Just a swimming cap. They're compulsory in the pool. We sell them at reception if you haven't got one.","Receptionist"]],
 qs:[{q:"Which day will the woman go?",ops:["Monday","Tuesday","Wednesday","Thursday"],ok:2},
     {q:"How much will she pay?",ops:["£45","£50","£60","£70"],ok:2,exp:"No es socia: paga 60 libras."},
     {q:"What must she wear in the pool?",ops:["Goggles","A swimming cap","Special shoes","A wetsuit"],ok:1},
     {q:"Why can't she join the Monday group?",ops:["It's too expensive","It's for advanced swimmers","It's full","It starts too late"],ok:2}]},
{sec:"escucha",t:"listen",id:"exb1_l2",titulo:"A message from a friend",ctx:"You hear a voicemail message.",lines:[
 ["auM","Hi, it's Dan. Listen, about tomorrow: I'm not going to be able to pick you up at nine as we said. My car's at the garage.","Dan"],
 ["auM","Could you get the bus to my place instead? The number twelve stops right outside. We can go together in my brother's car from here.","Dan"],
 ["auM","Oh, and the weather forecast says it's going to be cold up in the mountains, so bring a warm jacket and some gloves.","Dan"],
 ["auM","And don't worry about food, my brother's making sandwiches for everyone. See you around half nine!","Dan"]],
 qs:[{q:"Why can't Dan pick up his friend?",ops:["He's ill","His car is being repaired","He has to work","He overslept"],ok:1},
     {q:"How will they travel to the mountains?",ops:["By bus","In Dan's car","In Dan's brother's car","By train"],ok:2},
     {q:"What should the friend bring?",ops:["Sandwiches","Warm clothes","A map","Drinks"],ok:1},
     {q:"What time does Dan expect to see his friend?",ops:["At nine","At about half past nine","At ten","At twelve"],ok:1}]},
{sec:"escritura",t:"write",tipo:"Producción",tarea:"You have recently moved to a new flat. Write an email to an English-speaking friend describing the flat and the neighbourhood, explaining why you moved and inviting them to visit.",palabras:"125-150",criterios:["Todos los puntos","Registro informal","Conectores","Extensión"],modelo:""},
{sec:"escritura",t:"write",tipo:"Coproducción",tarea:"You receive this message from your English teacher: 'Next month we're organising a trip for the class. Where would you like to go, and what activities would you like to do? Any ideas about dates?' Reply with your suggestions.",palabras:"100-125",criterios:["Respondo a las tres preguntas","Justifico mis propuestas","Registro adecuado (profesor)"],modelo:""},
{sec:"oral",t:"speak",tipo:"Monólogo",prep:60,habla:150,tarea:"Talk about your favourite way of spending free time. What do you do, who with, how often, and why do you enjoy it?",ayuda:""},
{sec:"oral",t:"speak",tipo:"Diálogo (coproducción)",prep:60,habla:180,tarea:"You and a friend want to celebrate a classmate's birthday. Decide together where to celebrate, what present to buy and how to share the cost. (Claude will be your friend.)",ayuda:""},
{sec:"mediacion",t:"med",tarea:"Your English friend Helen is visiting your city and wants to visit the cathedral. Read the information (in Spanish) and write her a message with what she needs to know.",palabras:"50-60",
 fuente:"CATEDRAL. Horario: lunes a sábado de 10:00 a 18:00; domingos solo por la tarde, de 15:00 a 18:00. Entrada: 8 €; jubilados y estudiantes, 5 €. La subida a la torre (200 escalones) no está incluida y cuesta 3 € más. No se permite la entrada con pantalón corto ni camisetas sin mangas.",criterios:["Horario","Precios","Torre","Ropa"],modelo:""},
{sec:"mediacion",t:"speak",tipo:"Mediación oral",prep:60,habla:90,tarea:"An English tourist asks you about a sign at a train station: 'Debido a obras, el tren a Granada sale hoy del andén 6 en lugar del andén 2. Los pasajeros con billete para las 17:00 deberán tomar un autobús de sustitución desde la puerta principal.' Explain it to them. (Claude will be the tourist.)",ayuda:""}
]});

MODULO({id:"ex_b2", nivel:"B2", examen:true, destreza:"examen", orden:91,
titulo:"Simulacro de examen B2",
tiempos:{lectura:60,escucha:40,escritura:90,oral:20,mediacion:30},
intro:`<p>Examen completo de nivel B2 con las cinco partes de la EOI. Calcula unas 4 horas en total.</p>`,
items:[
{sec:"lectura",t:"read",titulo:"The four-legged colleague",ctx:"Read the article and answer the questions.",texto:`More and more companies are allowing employees to bring their dogs to work. Supporters claim that having animals in the office reduces stress, encourages people to take breaks and even improves communication between colleagues, who often start conversations about the dogs.

At a software company in Bristol, which introduced the policy three years ago, managers say staff now stay longer in their jobs. 'People tell us it's one of the main reasons they don't leave,' says HR director Emma Collins. 'It costs us almost nothing, and it makes a real difference.'

However, the policy is not without problems. Some employees are allergic or simply afraid of dogs, and a barking animal can make it difficult to concentrate. To deal with this, the company has introduced strict rules: dogs must be well trained, they are not allowed in meeting rooms, and there is a dog-free floor for those who prefer it.

Collins admits it would not work everywhere. 'In a small office with no space, it could be a nightmare. You have to plan it carefully.'`,
 qs:[{q:"According to supporters, how do dogs improve communication?",ops:["They make people work in teams","They give colleagues something to talk about","They reduce the number of meetings","They make managers friendlier"],ok:1},
     {q:"What effect has the policy had at the Bristol company?",ops:["Productivity has doubled","Employees stay in the company longer","Costs have risen","More dogs have been adopted"],ok:1},
     {q:"Why was a dog-free floor created?",ops:["For visitors","For employees who are allergic or afraid","For the managers","For meeting rooms"],ok:1},
     {q:"What is Emma Collins's view?",ops:["Every company should allow dogs","It works well, but only with careful planning","It was a mistake","Small offices are ideal for it"],ok:1},
     {q:"What does 'it' refer to in 'it could be a nightmare'?",ops:["A small office","Allowing dogs at work","Planning","Communication"],ok:1}]},
{sec:"lectura",t:"read",titulo:"Reviews: a new museum",ctx:"Read the two reviews and answer the questions.",texto:`REVIEW A (Sarah, 4 stars)
The new Science Museum is a huge improvement on the old one. The interactive exhibitions are brilliant for children, and my two kids didn't want to leave. The café is overpriced, though, so take your own snacks. Tip: go early on a weekday to avoid the queues.

REVIEW B (Mark, 2 stars)
I had high expectations, but I was disappointed. Almost everything is designed for children, so as an adult interested in science I found very little real information. It was also extremely noisy because of school groups. The building itself is impressive, and the staff were helpful, but I wouldn't go back.`,
 qs:[{q:"What do both reviewers say something positive about?",ops:["The café","The noise level","Something about the museum (exhibitions, building or staff)","The price of tickets"],ok:2},
     {q:"What advice does Sarah give?",ops:["Avoid weekends and go early","Eat at the café","Go with school groups","Don't take children"],ok:0},
     {q:"Why was Mark disappointed?",ops:["The museum was closed","It had little to offer adults","The staff were rude","It was too small"],ok:1},
     {q:"Who would probably enjoy the museum most?",ops:["Adults interested in science","Families with children","People who want a quiet visit","Architects only"],ok:1}]},
{sec:"escucha",t:"listen",id:"exb2_l1",titulo:"A radio phone-in",ctx:"A listener calls a radio programme about money.",lines:[
 ["gbF","Our next caller is Michael. Michael, what's your question?","Presenter"],
 ["ieM","Hi. Well, I've been offered a job in another city. The salary's about fifteen per cent higher, but rents there are much more expensive, and I'd have to sell my car because parking is impossible.","Michael"],
 ["gbF","So you're wondering whether it's really worth it financially.","Presenter"],
 ["ieM","Exactly. On paper it looks like a promotion, but I'm not sure I'd actually be better off.","Michael"],
 ["gbF","My advice would be to sit down and work out your monthly costs in both places. Don't forget that selling your car could also save you money on insurance and petrol.","Presenter"],
 ["gbF","And think about the long term. Will this job give you experience that leads to something better in two or three years? Sometimes that matters more than the salary.","Presenter"]],
 qs:[{q:"What is Michael's dilemma?",ops:["Whether to buy a car","Whether a better-paid job in another city is worth it","Whether to ask for a pay rise","Whether to rent or buy a flat"],ok:1},
     {q:"Why might he not be better off?",ops:["The job is temporary","Living costs are higher in the new city","He would have to pay for a course","The salary is lower"],ok:1},
     {q:"What does the presenter say about selling the car?",ops:["It's a bad idea","It could save him some money","He'll need a car for work","He should keep it for emergencies"],ok:1},
     {q:"What does the presenter suggest he should consider?",ops:["Only the salary","Future career opportunities","His family's opinion","Asking for a car park"],ok:1}]},
{sec:"escucha",t:"listen",id:"exb2_l2",titulo:"Planning a festival",ctx:"Two organisers discuss a local festival.",lines:[
 ["usF","So, the main issue this year is the budget. The council has cut our funding by a third.","Lisa"],
 ["gbM2","I know. I was thinking we could charge a small entrance fee, maybe two or three euros.","Tom"],
 ["usF","I'm not keen on that. The whole point of the festival is that it's open to everyone. What about getting more sponsors from local businesses?","Lisa"],
 ["gbM2","We tried that last year and only got two. Although, to be fair, we contacted them very late.","Tom"],
 ["usF","Exactly. If we start now, we've got four months. Let's draw up a list this week and split it between us.","Lisa"],
 ["gbM2","Fine. But if we haven't found enough money by March, we'll have to think about the entrance fee again.","Tom"]],
 qs:[{q:"What is the main problem this year?",ops:["Bad weather","Less money from the council","Too few volunteers","The venue is closed"],ok:1},
     {q:"Why is Lisa against an entrance fee?",ops:["It would be too expensive to collect","The festival should be accessible to everyone","Sponsors don't like it","It's not allowed"],ok:1},
     {q:"Why did they get few sponsors last year, according to Tom?",ops:["Businesses had no money","They asked too late","The festival was too small","They only asked big companies"],ok:1},
     {q:"What do they finally agree?",ops:["To charge an entrance fee now","To look for sponsors and review the fee in March","To cancel the festival","To ask the council again"],ok:1}]},
{sec:"escritura",t:"write",tipo:"Producción",tarea:"Opinion essay: 'Cities should ban cars from their historic centres.' Write an essay giving your opinion, with arguments for and against.",palabras:"175-200",criterios:["Introducción","Argumentos a favor y en contra","Opinión clara","Conectores variados","Conclusión"],modelo:""},
{sec:"escritura",t:"write",tipo:"Coproducción",tarea:"You bought a product online and it arrived damaged. Reply to the company's email, which says: 'We're sorry to hear about the problem. Could you describe what happened and tell us how you would like us to solve it?'",palabras:"125-150",criterios:["Describo el problema","Pido una solución concreta","Registro formal"],modelo:""},
{sec:"oral",t:"speak",tipo:"Monólogo",prep:60,habla:180,tarea:"'It's better to have a job you love than a job that pays well.' Give your opinion with examples.",ayuda:""},
{sec:"oral",t:"speak",tipo:"Diálogo (coproducción)",prep:60,habla:240,tarea:"You and a colleague must choose a new benefit for the staff: free lunches, flexible working hours or an extra week of holiday. Discuss the options and reach an agreement. (Claude will be your colleague.)",ayuda:""},
{sec:"mediacion",t:"med",tarea:"An English colleague has to attend a training course in Spain. Read the information (in Spanish) and write her an email with the key details.",palabras:"70-90",
 fuente:"CURSO DE PREVENCIÓN DE RIESGOS LABORALES. Fechas: 12 y 13 de marzo, de 9:00 a 14:00. Lugar: sala B del edificio central (2.ª planta). Asistencia obligatoria para todo el personal nuevo. Es necesario traer el DNI o pasaporte. Al final habrá una prueba tipo test; quienes no la superen deberán repetir el curso en abril. Se servirá café a las 11:00.",criterios:["Fechas, horario y lugar","Obligatoriedad","Documento","Prueba final y consecuencia"],modelo:""},
{sec:"mediacion",t:"speak",tipo:"Mediación oral",prep:60,habla:120,tarea:"Your English-speaking friend wants to rent a car in Spain and asks you to explain the conditions from the rental website (in Spanish): 'Edad mínima: 23 años. Conductores menores de 25 pagan un suplemento de 10 € al día. El depósito se devuelve lleno; si no, se cobra el combustible más 30 € de gestión. Seguro a todo riesgo opcional: 15 €/día.' Explain the conditions and give your advice. (Claude will be your friend, who is 24.)",ayuda:""}
]});

MODULO({id:"ex_c1", nivel:"C1", examen:true, destreza:"examen", orden:92,
titulo:"Simulacro de examen C1",
tiempos:{lectura:70,escucha:45,escritura:90,oral:20,mediacion:35},
intro:`<p>Examen completo de nivel C1 con las cinco partes de la EOI. Calcula unas 4 horas y media. Las preguntas buscan sobre todo inferencia, actitud y matices.</p>`,
items:[
{sec:"lectura",t:"read",titulo:"In praise of boredom",ctx:"Read the article and answer the questions.",texto:`Boredom has a bad reputation. We treat it as a problem to be solved, usually by reaching for a phone, and we go to considerable lengths to protect children from it. Yet a number of psychologists have begun to argue that boredom, far from being useless, may serve an important purpose.

Their reasoning runs as follows. Boredom is an unpleasant signal that what we are doing is not meaningful or engaging enough. Like hunger, it pushes us to act. In the past, that push might have led someone to daydream, start a project or seek out other people. Today, the signal is almost instantly silenced by an endless supply of easy distraction, and the push never comes.

Some researchers go further, suggesting that periods of boredom are linked to creativity. In one frequently cited study, participants who first completed a deliberately dull task, copying numbers from a phone directory, subsequently came up with more inventive ideas than a control group. The findings are intriguing, though it would be rash to draw sweeping conclusions from a handful of small experiments.

What seems beyond dispute is that the capacity to tolerate a little emptiness is worth cultivating. A mind that is never left alone with itself may be comfortable, but it is unlikely to be very interesting.`,
 qs:[{q:"According to the psychologists mentioned, what is the function of boredom?",ops:["It helps us rest","It signals that we need something more meaningful and pushes us to act","It makes us more sociable","It has no clear function"],ok:1},
     {q:"Why is boredom less useful today, according to the text?",ops:["People are busier","Distractions silence it before it can lead to action","Children are never bored","People are more creative"],ok:1},
     {q:"What is the writer's attitude to the creativity study?",ops:["Completely convinced","Interested but cautious","Dismissive","Hostile"],ok:1,exp:"«The findings are intriguing, though it would be rash to draw sweeping conclusions»."},
     {q:"What does the writer consider 'beyond dispute'?",ops:["That boredom causes creativity","That being able to tolerate some boredom is valuable","That phones should be banned","That children should be bored more often"],ok:1},
     {q:"What does the final sentence suggest?",ops:["Constant stimulation may make our minds less interesting","Comfort is the most important goal","Being alone is dangerous","Interesting people are never bored"],ok:0}]},
{sec:"lectura",t:"read",titulo:"The myth of multitasking",ctx:"Read the extract and answer the questions.",texto:`Few claims are made as confidently in job interviews as the ability to multitask. Yet what we call multitasking is, for the most part, something rather different: rapidly switching attention from one task to another. Each switch carries a small cost, as the brain disengages from one set of rules and loads another, and these costs accumulate.

The irony is that people who multitask most heavily tend to rate their own ability most highly, while performing worse on tests of attention than those who rarely do so. Whether heavy multitasking erodes concentration, or whether easily distracted people are simply drawn to it, remains unclear.

None of this is to say that we can never do two things at once. Walking while talking poses no difficulty, precisely because walking requires almost no conscious attention. The trouble starts when both tasks demand thought. In those cases, the most efficient strategy is, unglamorously, to do one thing at a time.`,
 qs:[{q:"According to the text, what is multitasking really?",ops:["Doing two things at exactly the same time","Switching quickly between tasks","A skill that improves with practice","Working faster than others"],ok:1},
     {q:"What is 'ironic' about heavy multitaskers?",ops:["They earn more money","They think they are good at it but perform worse","They avoid job interviews","They are better at tests"],ok:1},
     {q:"What remains unclear, according to the writer?",ops:["Whether multitasking exists","The direction of cause and effect","Whether walking requires attention","How much switching costs"],ok:1},
     {q:"Why can we walk and talk at the same time?",ops:["Both are simple tasks","Walking needs almost no conscious attention","We have practised a lot","Talking is automatic"],ok:1}]},
{sec:"escucha",t:"listen",id:"exc1_l1",titulo:"Rewilding",ctx:"An interview with an ecologist about returning land to nature.",lines:[
 ["gbF2","Rewilding has become something of a buzzword. What does it actually mean to you?","Interviewer"],
 ["auM","For me it's about stepping back. Rather than managing every square metre of a landscape, you restore some of the natural processes, such as flooding rivers or grazing animals, and then let nature take its course.","Ecologist"],
 ["gbF2","Critics say it's a luxury that ignores the people who make a living from the land.","Interviewer"],
 ["auM","That criticism isn't entirely unfair. There have been projects imposed from above, with very little consultation, and they've rightly been resented.","Ecologist"],
 ["auM","But the most successful schemes I've seen have been led by farmers themselves, often because traditional farming on poor land simply wasn't paying any more. Tourism and new kinds of work have followed.","Ecologist"],
 ["gbF2","So it's not a question of nature versus people.","Interviewer"],
 ["auM","It shouldn't be. If it becomes that, the project has probably already failed.","Ecologist"]],
 qs:[{q:"How does the ecologist define rewilding?",ops:["Planting as many trees as possible","Restoring natural processes and letting nature develop","Banning farming completely","Managing every part of the land carefully"],ok:1},
     {q:"How does he respond to the criticism mentioned by the interviewer?",ops:["He rejects it completely","He partly accepts it","He ignores it","He says critics are farmers"],ok:1},
     {q:"What does he say about the most successful projects?",ops:["They were imposed by governments","They were led by farmers","They avoided tourism","They were very expensive"],ok:1},
     {q:"What does his final comment imply?",ops:["Nature is more important than people","A project that sets nature against people is likely to fail","Projects always fail","People should leave rural areas"],ok:1}]},
{sec:"escucha",t:"listen",id:"exc1_l2",titulo:"A debate on online learning",ctx:"Two education experts discuss online university courses.",lines:[
 ["usM","The data are pretty clear: completion rates for online courses are far lower than for traditional ones. Most people who sign up never finish.","Speaker 1"],
 ["ieF","I'd be careful with that comparison, though. People sign up for a free online course on a whim; nobody enrols in a degree on a whim. You're not comparing like with like.","Speaker 2"],
 ["usM","Fair point. But even on paid online degrees, students say they miss the sense of belonging.","Speaker 1"],
 ["ieF","Some do, certainly. Others, particularly those with jobs or children, say it's the only way they could study at all. For them, the alternative isn't a campus, it's nothing.","Speaker 2"],
 ["usM","So perhaps the question isn't which is better, but better for whom.","Speaker 1"],
 ["ieF","Exactly. That's the conversation we should be having.","Speaker 2"]],
 qs:[{q:"What is Speaker 2's objection to the completion rate data?",ops:["The data are false","The comparison is unfair because the courses attract different kinds of students","Online courses are longer","Traditional courses are free"],ok:1},
     {q:"What problem does Speaker 1 mention about paid online degrees?",ops:["They are too expensive","Students miss a sense of community","They are not recognised","They are too difficult"],ok:1},
     {q:"What does Speaker 2 say about students with jobs or children?",ops:["They prefer campus courses","For many of them, online study is the only option","They usually drop out","They don't need degrees"],ok:1},
     {q:"Where do the speakers end up?",ops:["In complete disagreement","Agreeing that the key question is who each format suits","Agreeing that online learning is better","Agreeing that traditional learning is better"],ok:1}]},
{sec:"escritura",t:"write",tipo:"Producción",tarea:"Essay: 'Advances in artificial intelligence will create more problems than they solve.' To what extent do you agree? Write an essay discussing the issue.",palabras:"200-250",criterios:["Introducción y tesis","Argumentos matizados con ejemplos","Contraargumento y refutación","Registro formal","Conclusión"],modelo:""},
{sec:"escritura",t:"write",tipo:"Coproducción",tarea:"Your town council has published a proposal on its website to replace a large public park with a shopping centre and car park, and is inviting comments. Write a formal response giving your views and suggesting alternatives.",palabras:"175-200",criterios:["Registro formal","Postura clara y argumentada","Alternativas concretas","Cierre adecuado"],modelo:""},
{sec:"oral",t:"speak",tipo:"Monólogo",prep:90,habla:240,tarea:"'Success is more about luck than effort.' Discuss this statement, considering different perspectives, and give your own view.",ayuda:""},
{sec:"oral",t:"speak",tipo:"Debate (coproducción)",prep:90,habla:300,tarea:"You and a colleague are planning how your company should reduce its environmental impact. You have money for only one of these: solar panels on the building, paying employees to commute by public transport, or eliminating business flights. Debate and agree. (Claude will be your colleague.)",ayuda:""},
{sec:"mediacion",t:"med",tarea:"An English-speaking friend is considering buying a flat in Spain and has sent you this paragraph from a Spanish newspaper. Write them an email explaining the main points and what they imply for them.",palabras:"100-120",
 fuente:"Los expertos prevén que el precio de la vivienda seguirá subiendo este año, aunque a un ritmo menor que en los anteriores. La subida de los tipos de interés ha encarecido las hipotecas, lo que ha reducido el número de compradores. Sin embargo, la escasez de vivienda nueva, sobre todo en las grandes ciudades y en la costa, sigue empujando los precios al alza. Los analistas recomiendan a quienes busquen comprar que comparen ofertas hipotecarias y no se precipiten.",criterios:["Síntesis, no traducción","Implicaciones para mi amigo","Recomendación","Registro adecuado"],modelo:""},
{sec:"mediacion",t:"speak",tipo:"Mediación oral",prep:90,habla:150,tarea:"At an international meeting, your English-speaking colleague missed a presentation in Spanish. The key points were: sales rose 8% last year, mainly thanks to online orders; shop sales fell 3%; the company plans to close two shops and invest in its website; staff from those shops will be offered jobs in other branches. Summarise the presentation and answer your colleague's questions. (Claude will be your colleague.)",ayuda:""}
]});
