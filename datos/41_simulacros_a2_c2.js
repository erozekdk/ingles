/* Simulacros de examen EOI: A2 y C2. Textos y audios nuevos (no aparecen en los módulos de práctica). */
MODULO({id:"ex_a2", nivel:"A2", examen:true, destreza:"examen", orden:90,
titulo:"Simulacro de examen A2",
tiempos:{lectura:45,escucha:30,escritura:60,oral:12,mediacion:25},
intro:`<p>Examen completo de nivel A2 con las cinco partes de la EOI. Calcula unas 3 horas en total. Hazlo de una sentada o parte a parte en días distintos.</p>`,
items:[
{sec:"lectura",t:"read",titulo:"A cooking class for everyone",ctx:"Read the article and answer the questions.",texto:`Every Thursday evening, the kitchen of a small restaurant in Leeds becomes a classroom. Chef Amir Khan, who opened the restaurant five years ago, teaches cooking to groups of eight people.

"Most of my students can't cook at all when they start," says Amir. "Some are young people who have just left home. Others are older men who never cooked because their wives did it."

The course lasts ten weeks. In each class, the students make a complete meal: a starter, a main course and a dessert. At the end, they eat together. "That's the best part," says Amir. "People who didn't know each other become friends."

The classes cost £15 each, but students who are unemployed pay only £5. Amir says he doesn't do it for the money. "My mother taught me to cook. Now I want to teach other people."`,
 qs:[{q:"When are the classes?",ops:["Every evening","On Thursday evenings","At the weekend","Five times a week"],ok:1},
     {q:"Who are many of the students?",ops:["Professional cooks","People who can't cook","Restaurant owners","Amir's family"],ok:1},
     {q:"What do the students do at the end of each class?",ops:["Take an exam","Eat together","Wash the dishes","Go to a restaurant"],ok:1},
     {q:"How much do unemployed students pay?",ops:["Nothing","£5","£10","£15"],ok:1},
     {q:"Why does Amir teach the classes?",ops:["To earn more money","To find new staff","Because he wants to share what his mother taught him","Because the restaurant is empty on Thursdays"],ok:2}]},
{sec:"lectura",t:"read",titulo:"Library information",ctx:"Read the information and answer the questions.",texto:`CENTRAL LIBRARY – INFORMATION FOR NEW MEMBERS

Opening hours: Monday to Friday, 9 am – 8 pm. Saturday, 10 am – 2 pm. Closed on Sundays and public holidays.

You can borrow up to six books for three weeks. If you need them for longer, you can renew them online or by phone, but only once.

DVDs can be borrowed for one week. There is a charge of £1 per DVD.

Free Wi-Fi is available on all floors. Computers can be used for one hour per day; please book at the information desk.

Children's story time: every Saturday at 11 am, on the first floor.`,
 qs:[{q:"When does the library close on Saturday?",ops:["At 8 pm","At 2 pm","At 10 am","It is closed on Saturday"],ok:1},
     {q:"How many times can you renew a book?",ops:["Never","Once","Twice","As many times as you want"],ok:1},
     {q:"What do you have to pay for?",ops:["Books","Wi-Fi","DVDs","Computers"],ok:2},
     {q:"What must you do to use a computer?",ops:["Pay £1","Book at the information desk","Bring your own Wi-Fi","Go to the first floor"],ok:1},
     {q:"When is story time for children?",ops:["Every day at 11","Saturday at 11","Sunday morning","Friday evening"],ok:1}]},
{sec:"escucha",t:"listen",id:"exa2_l1",titulo:"At the hairdresser's",ctx:"A woman phones a hairdresser.",lines:[
 ["gbF2","Good morning, Style Studio.","Receptionist"],
 ["usF","Hi. I'd like to make an appointment for a haircut, please. Have you got anything on Friday?","Customer"],
 ["gbF2","Let me see. Friday morning is full, I'm afraid, but we've got something at half past four in the afternoon.","Receptionist"],
 ["usF","Hmm, I finish work at five. Have you got anything on Saturday?","Customer"],
 ["gbF2","Yes, Saturday at ten with Lucy.","Receptionist"],
 ["usF","Perfect. How much is a cut and dry?","Customer"],
 ["gbF2","It's thirty-two pounds.","Receptionist"],
 ["usF","Great. My name's Helen Clark.","Customer"]],
 qs:[{q:"Why can't Helen go on Friday afternoon?",ops:["She's on holiday","She is working","The hairdresser is closed","She has another appointment"],ok:1},
     {q:"When is her appointment?",ops:["Friday at 4:30","Friday at 5","Saturday at 10","Saturday at 4:30"],ok:2},
     {q:"How much will she pay?",ops:["£23","£30","£32","£42"],ok:2}]},
{sec:"escucha",t:"listen",id:"exa2_l2",titulo:"Talking about a new job",ctx:"Two friends talk in a café.",lines:[
 ["gbM","So, how's the new job going?","Ben"],
 ["ieF","Really well, thanks. I'm much happier than in the old one. My colleagues are lovely, and my boss is very patient.","Kate"],
 ["gbM","Is it far from your flat?","Ben"],
 ["ieF","It's about forty minutes by bus, which is a bit long. But I read on the bus, so I don't mind.","Kate"],
 ["gbM","And the hours?","Ben"],
 ["ieF","I start at eight, so I have to get up very early. But I finish at three, so I've got the afternoons free. Next month I'm going to start a painting course.","Kate"]],
 qs:[{q:"How does Kate feel about her new job?",ops:["Worried","Happier than before","Bored","Tired"],ok:1},
     {q:"What does she do on the bus?",ops:["Sleeps","Reads","Listens to music","Works"],ok:1},
     {q:"What is she going to do next month?",ops:["Change jobs","Start a painting course","Move flat","Go on holiday"],ok:1}]},
{sec:"escucha",t:"listen",id:"exa2_l3",titulo:"Airport announcement",ctx:"You hear an announcement at an airport.",lines:[
 ["gbM2","Attention, please. Passengers on flight BA four seven two to Dublin: this flight is now delayed by forty-five minutes because of bad weather in Dublin.","Announcer"],
 ["gbM2","The new departure time is twelve fifteen. Boarding will now take place at gate fourteen, not gate nine.","Announcer"],
 ["gbM2","Passengers can collect a free drink voucher at the information desk. We apologise for the delay.","Announcer"]],
 qs:[{q:"Why is the flight delayed?",ops:["A technical problem","Bad weather","A strike","Late passengers"],ok:1},
     {q:"Which gate is the flight leaving from now?",ops:["4","9","14","45"],ok:2},
     {q:"What can passengers get at the information desk?",ops:["A free meal","A free drink voucher","A new ticket","Money back"],ok:1}]},
{sec:"escritura",t:"write",tipo:"Producción",tarea:"You moved to a new town a few weeks ago. Write an email to an English-speaking friend telling them about the town, your new home and what you do in your free time there. Invite your friend to visit.",palabras:"75-100",criterios:["Saludo y despedida","La ciudad y la casa","Tiempo libre","Invitación con propuesta concreta"],modelo:""},
{sec:"escritura",t:"write",tipo:"Coproducción",tarea:"You see this message on your English class website: 'We're organising an end-of-year party for the class. What kind of party would you like? What food and music? Which day is best for you?' Write your reply.",palabras:"50-75",criterios:["Respondo a las tres preguntas","Doy razones (because…)","Tono adecuado"],modelo:""},
{sec:"oral",t:"speak",tipo:"Monólogo",prep:60,habla:90,tarea:"Talk about a celebration you enjoyed (a birthday, a wedding, a festival…): when it was, who was there, what you did and why you liked it.",ayuda:""},
{sec:"oral",t:"speak",tipo:"Diálogo (coproducción)",prep:60,habla:120,tarea:"You and a friend want to do a sport together once a week. Talk about different options and decide which sport, when and where. (Claude will be your friend.)",ayuda:""},
{sec:"mediacion",t:"med",tarea:"Your English friend wants to go on an excursion in Spain. Read the information (in Spanish) and write her a message with the important details.",palabras:"50-70",
 fuente:"EXCURSIÓN A RONDA. Salida: sábado a las 8:30 desde la estación de autobuses. Regreso: a las 19:00. Precio: 35 € (incluye autobús, guía y entrada a la plaza de toros). La comida no está incluida. Es necesario llevar calzado cómodo. Reservas hasta el jueves.",criterios:["Día y horas","Precio y lo que incluye","Comida no incluida","Calzado y plazo de reserva"],modelo:""},
{sec:"mediacion",t:"speak",tipo:"Mediación oral",prep:60,habla:90,tarea:"An English tourist in your town asks you about this sign on a shop door: 'Cerrado por vacaciones del 1 al 15 de agosto. Para recoger encargos, llamen al 952 123 456. Disculpen las molestias.' Explain it and answer their questions. (Claude will be the tourist.)",ayuda:""}
]});

MODULO({id:"ex_c2", nivel:"C2", examen:true, destreza:"examen", orden:93,
titulo:"Simulacro de examen C2",
tiempos:{lectura:75,escucha:50,escritura:105,oral:25,mediacion:40},
intro:`<p>Examen completo de nivel C2 con las cinco partes de la EOI. Calcula unas 5 horas. Las preguntas exigen captar implicaciones, ironía y matices finos de actitud.</p>`,
items:[
{sec:"lectura",t:"read",titulo:"The myth of the lone genius",ctx:"Read the article and answer the questions.",texto:`Popular history is fond of the solitary genius: the scientist struck by inspiration in the bath, the composer scribbling a symphony in a feverish night. These stories are seductive precisely because they are simple. They are also, for the most part, misleading.

Closer examination of almost any celebrated breakthrough reveals a dense web of collaborators, rivals and predecessors. Ideas that appear to spring fully formed from a single mind turn out to have been circulating, in rougher form, for years. Indeed, the phenomenon of "multiple discovery", in which the same invention is made independently by different people at roughly the same time, is so common as to suggest that many breakthroughs were less a matter of individual brilliance than of an idea whose time had come.

None of this is to diminish the achievements of exceptional individuals. Someone still had to make the connection, refine the theory, write the music. But the myth has consequences. It encourages institutions to fund star researchers rather than the networks that sustain them, and it persuades young people that, unless they are visited by sudden inspiration, they have no business attempting anything ambitious. That, perhaps, is its most damaging legacy.`,
 qs:[{q:"Why, according to the writer, are stories of lone geniuses so appealing?",ops:["They are historically accurate","They are simple","They are about famous people","They are inspiring for scientists"],ok:1},
     {q:"What does 'multiple discovery' suggest?",ops:["Genius is extremely rare","Many breakthroughs depended on the right moment as much as on individuals","Scientists often copy each other","Inventions are usually made by teams"],ok:1},
     {q:"What is the writer's attitude to exceptional individuals?",ops:["He denies their importance","He acknowledges their role while questioning the myth","He believes they are overrated","He thinks they should receive more funding"],ok:1},
     {q:"What does the writer consider the most harmful effect of the myth?",ops:["Funding for star researchers","Discouraging young people from ambitious projects","Inaccurate history books","Rivalry between scientists"],ok:1},
     {q:"What does 'have no business attempting' mean?",ops:["Cannot make money from","Have no right or reason to try","Are not allowed by law to try","Have no time to try"],ok:1}]},
{sec:"lectura",t:"read",titulo:"Reviews of a controversial play",ctx:"Read the two reviews and answer the questions.",texto:`REVIEW A
Daring, abrasive and frequently uncomfortable, «The Inheritance» is the most important new play of the season. Its refusal to offer the audience a sympathetic character is not a flaw but the point: we are forced to recognise our own complacency in people we would rather despise. The final scene, in which nothing is resolved and no one apologises, left the audience in stunned silence. I cannot remember the last time a play provoked such argument in the bar afterwards.

REVIEW B
There is a fine line between challenging an audience and simply alienating it, and «The Inheritance» crosses it early and never looks back. Admittedly, the performances are superb, and the writing has moments of real wit. But a play populated entirely by monsters soon becomes monotonous, and the much-praised ending struck me less as bold than as evasive, as if the playwright had run out of things to say. The silence at the end was not, I suspect, the silence of awe.`,
 qs:[{q:"How does Reviewer A view the lack of sympathetic characters?",ops:["As a weakness","As intentional and effective","As a commercial mistake","As unrealistic"],ok:1},
     {q:"What do both reviewers agree on?",ops:["The ending is brilliant","The play provokes reactions","The acting is excellent","The play is monotonous"],ok:1},
     {q:"What does Reviewer B imply about the silence at the end?",ops:["The audience was deeply moved","The audience may have been bored or confused rather than impressed","The audience was waiting for more","The theatre was half empty"],ok:1},
     {q:"Which word best describes Reviewer B's overall attitude?",ops:["Enthusiastic","Indifferent","Critical but fair","Hostile and unfair"],ok:2}]},
{sec:"escucha",t:"listen",id:"exc2_l1",titulo:"The economics of attention",ctx:"An economist is interviewed about the attention economy.",lines:[
 ["gbM","You've argued that attention is now the scarcest resource we have. Isn't that a bit melodramatic?","Presenter"],
 ["usF","Only if you think scarcity is melodramatic. Information used to be scarce and attention plentiful. Now it's the reverse, and whole industries are built on harvesting the latter.","Economist"],
 ["gbM","Harvesting is a loaded word.","Presenter"],
 ["usF","Deliberately so. When a product is free, you're paying with something, and in this case it's your time and your focus, which are then sold to advertisers. That's not a conspiracy theory; it's the business model, and the companies are quite open about it.","Economist"],
 ["gbM","So what's the answer? Regulation?","Presenter"],
 ["usF","Partly. But I'm wary of the idea that legislation alone will fix it. We regulated tobacco, but it was the change in social attitudes that really made the difference. I suspect the same will be true here: at some point, constantly checking your phone will simply look as odd as smoking at a dinner table.","Economist"]],
 qs:[{q:"How does the economist respond to the charge of being melodramatic?",ops:["She admits she exaggerated","She defends her claim as a simple economic fact","She changes the subject","She agrees with the presenter"],ok:1},
     {q:"Why does she say she used the word 'harvesting'?",ops:["By accident","Intentionally, to make a point","Because it is a technical term","Because the companies use it"],ok:1},
     {q:"What does she suggest will be most effective in the long run?",ops:["Stricter laws","Changes in social attitudes","Technical solutions","Higher prices"],ok:1}]},
{sec:"escucha",t:"listen",id:"exc2_l2",titulo:"A debate on tourism",ctx:"A mayor and a resident discuss tourism in a historic city.",lines:[
 ["gbM2","Tourism brings in nearly a third of the city's income. Without it, frankly, we couldn't afford to maintain half the monuments people come to see.","Mayor"],
 ["auF","Nobody's suggesting we get rid of tourism. The question is whether the city is still a place to live or just a place to visit. My street has eleven flats and only two of them still have permanent residents.","Resident"],
 ["gbM2","Which is exactly why we've introduced the new licensing rules.","Mayor"],
 ["auF","With respect, the rules only apply to new licences. The existing ones are untouched, so in practice nothing changes for at least a decade.","Resident"],
 ["gbM2","We had to respect the rights of current owners. Retroactive changes would have been challenged in court within a week.","Mayor"],
 ["auF","I understand the legal argument. But by the time those licences expire, there won't be a neighbourhood left to protect.","Resident"]],
 qs:[{q:"What is the mayor's main argument for tourism?",ops:["It creates jobs for young people","It pays for the upkeep of the monuments","It improves the city's image","It reduces crime"],ok:1},
     {q:"What is the resident's criticism of the new rules?",ops:["They are too strict","They don't affect existing licences","They were introduced without consultation","They will be challenged in court"],ok:1},
     {q:"What does the resident's final remark imply?",ops:["The rules will work eventually","The rules will come too late to make a difference","The neighbourhood is already protected","She plans to move away"],ok:1}]},
{sec:"escritura",t:"write",tipo:"Producción",tarea:"Essay: 'The pursuit of happiness has made people less happy.' Discuss this paradox, referring to psychological, social and economic aspects.",palabras:"250-300",criterios:["Introducción que plantea la paradoja","Argumentación matizada en varios planos","Concesiones y salvedades","Conclusión con postura propia","Léxico preciso y estructuras variadas"],modelo:""},
{sec:"escritura",t:"write",tipo:"Coproducción",tarea:"A national newspaper has published an editorial arguing that learning foreign languages at school is becoming unnecessary because of instant translation technology. Write a letter to the editor responding to the editorial.",palabras:"200-250",criterios:["Registro formal de carta al director","Referencia clara al editorial","Contraargumentos sólidos","Reconozco lo que hay de cierto","Cierre contundente"],modelo:""},
{sec:"oral",t:"speak",tipo:"Monólogo",prep:90,habla:240,tarea:"'Nostalgia is a dangerous emotion in politics.' Discuss, considering different perspectives and examples.",ayuda:""},
{sec:"oral",t:"speak",tipo:"Debate (coproducción)",prep:90,habla:300,tarea:"You and a colleague sit on a committee deciding whether your city should bid to host a major international sporting event. Debate the economic, social and environmental arguments and reach a recommendation. (Claude will take the opposite position.)",ayuda:""},
{sec:"mediacion",t:"med",tarea:"An English-speaking journalist is writing about Spanish universities and has asked you to summarise and interpret this extract from a report. Write an email with the key points and what you think they imply.",palabras:"120-150",
 fuente:"El informe señala que el 30 % de los titulados universitarios ocupa puestos que no requieren su nivel de formación, una tasa muy superior a la media europea. Los autores lo atribuyen tanto a la estructura del tejido productivo, dominado por pequeñas empresas y sectores de bajo valor añadido, como a la escasa conexión entre la oferta de titulaciones y las necesidades del mercado laboral. Advierten, no obstante, de que reducir el número de plazas universitarias no resolvería el problema y podría agravar la desigualdad.",criterios:["Síntesis fiel y precisa","Interpretación e implicaciones","Matiz sobre la advertencia final","Registro adecuado"],modelo:""},
{sec:"mediacion",t:"speak",tipo:"Mediación oral",prep:90,habla:150,tarea:"Your English-speaking business partner missed a meeting with your bank. The key points were: the bank will approve the loan, but at a higher interest rate than expected; they require a personal guarantee from both partners; the first repayment can be delayed by six months; and the offer is valid until the end of the month. Summarise the meeting, point out the implications and discuss with your partner whether to accept. (Claude will be your partner.)",ayuda:""}
]});
