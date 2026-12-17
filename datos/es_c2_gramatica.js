/* Gramática del curso de español para extranjeros (explicaciones en inglés). */
MODULO_ES({
"id": "es_c2_g1",
"nivel": "C2",
"destreza": "gramatica",
"orden": 10,
"titulo": "Grammar 1 · Mood, tense and probability: fine distinctions",
"intro": "<h2>Nuance at near-native level</h2>\n<ul>\n<li><b>Quizá(s), tal vez, acaso, posiblemente:</b> + subjunctive = doubt (<i>Quizá venga</i>); + indicative = more probable (<i>Quizá viene</i>). <b>A lo mejor</b> and <b>seguramente</b> take the indicative: <i>A lo mejor llueve.</i></li>\n<li><b>Probability with future and conditional:</b> <i>Serán las diez</i> (it is probably ten); <i>Serían las diez cuando llegó</i> (it was probably ten); future perfect: <i>Habrá llegado ya</i> (he has probably arrived); conditional perfect: <i>Habría salido antes</i>.</li>\n<li><b>Que yo sepa / que yo recuerde / que se sepa:</b> subjunctive, as far as I know: <i>Que yo sepa, no ha llamado.</i></li>\n<li><b>No es que + subjunctive</b> (not that…): <i>No es que no quiera, es que no puedo.</i> <b>No porque + subjunctive</b>: <i>No porque sea caro, es bueno.</i></li>\n<li><b>Todo lo que / cuanto + subjunctive:</b> <i>Haz cuanto puedas.</i> <b>Lo que sea, sea lo que sea, pase lo que pase, digan lo que digan, dé lo que dé.</b></li>\n<li><b>Imperfect subjunctive in -ra as indicative archaism:</b> <i>Fue el único que lo supiera</i> (old/literary). In modern Spanish <i>-ra</i> can replace conditional with <i>deber, poder, querer</i>: <i>Quisiera, debiera, pudiera</i>.</li>\n<li><b>Literary / formal tenses:</b> <b>pretérito anterior</b> (<i>hube + participle</i>): <i>Apenas hube llegado, sonó el teléfono.</i> <b>Future subjunctive</b> (<i>hablare, comiere</i>) survives in legal texts: <i>Si alguien incumpliere…</i></li>\n<li><b>Imperative of vosotros / nosotros:</b> <i>Hablad, comed</i> (not <i>hablaros</i>); <i>Vayamos, hablemos.</i> Negative: <i>No habléis.</i> <b>Voseo</b> (Latin America): <i>vos hablás, vos tenés</i>.</li>\n<li><b>Obligation and necessity:</b> <i>deber de + inf</i> (probability: <i>Debe de estar en casa</i>) vs <i>deber + inf</i> (duty: <i>Debes estudiar</i>).</li>\n</ul>\n<div class=\"truco\"><b>Subtle:</b> <i>Debe de estar enfermo</i> means “he must be ill (probably)”; <i>Debe estar enfermo</i> is also heard, but formally <i>deber</i> alone expresses obligation.</div>",
"items": [
{
"t": "mc",
"q": "«Maybe he'll come (I doubt it).»",
"ops": [
"Quizá viene.",
"Quizá vino.",
"Quizá vendrá.",
"Quizá venga."
],
"ok": 3,
"exp": "Quizá + subjunctive = doubt."
},
{
"t": "mc",
"q": "«Maybe he's coming (probably).»",
"ops": [
"Quizá vino.",
"Quizá vendría.",
"Quizá venga.",
"Quizá viene."
],
"ok": 3,
"exp": "Quizá + indicative = more probable."
},
{
"t": "mc",
"q": "«Perhaps it rains tomorrow.» (a lo mejor)",
"ops": [
"A lo mejor lloviera mañana.",
"A lo mejor lloverá que.",
"A lo mejor llueve mañana.",
"A lo mejor llueva mañana."
],
"ok": 2,
"exp": "A lo mejor + indicative."
},
{
"t": "mc",
"q": "«It must be ten o'clock.» (probability now)",
"ops": [
"Son las diez probablemente que.",
"Serán las diez.",
"Serían las diez.",
"Fueron las diez."
],
"ok": 1,
"exp": "Future of probability."
},
{
"t": "mc",
"q": "«It must have been ten when he arrived.»",
"ops": [
"Serán las diez cuando llegó.",
"Habrían sido las diez cuando llegó.",
"Serían las diez cuando llegó.",
"Fueron las diez cuando llegó."
],
"ok": 2,
"exp": "Conditional of probability in the past."
},
{
"t": "mc",
"q": "«He has probably arrived already.»",
"ops": [
"Ya habría llegado.",
"Ya habrá llegado.",
"Ya ha llegado probablemente.",
"Ya hubiera llegado."
],
"ok": 1,
"exp": "Future perfect of probability."
},
{
"t": "mc",
"q": "«As far as I know, he hasn't called.»",
"ops": [
"Que yo sabía, no ha llamado.",
"Que yo sabré, no ha llamado.",
"Que yo sé, no ha llamado.",
"Que yo sepa, no ha llamado."
],
"ok": 3,
"exp": "Que yo sepa + subjunctive."
},
{
"t": "mc",
"q": "«It's not that I don't want to.»",
"ops": [
"No es que no quiera.",
"No es que no quiero.",
"No es que no quería.",
"No es que no querré."
],
"ok": 0,
"exp": "No es que + subjunctive."
},
{
"t": "mc",
"q": "«Not because it's expensive is it good.»",
"ops": [
"No porque fue caro es bueno.",
"No porque será caro es bueno.",
"No porque es caro es bueno.",
"No porque sea caro es bueno."
],
"ok": 3,
"exp": "No porque + subjunctive."
},
{
"t": "mc",
"q": "«Do whatever you can.»",
"ops": [
"Haz cuanto pudiste.",
"Haz cuanto puedas.",
"Haz cuanto puedes.",
"Haz cuanto podrás."
],
"ok": 1,
"exp": "Cuanto + subjunctive."
},
{
"t": "mc",
"q": "«Whatever happens.»",
"ops": [
"Pasará lo que pasará.",
"Pasó lo que pasó.",
"Pase lo que pase.",
"Pasa lo que pasa."
],
"ok": 2,
"exp": "Fixed subjunctive repetition."
},
{
"t": "mc",
"q": "«Whatever they say.»",
"ops": [
"Dijeron lo que dijeron.",
"Digan lo que digan.",
"Dirán lo que dirán.",
"Dicen lo que dicen."
],
"ok": 1,
"exp": "Fixed subjunctive repetition."
},
{
"t": "mc",
"q": "«No sooner had she arrived than…» (literary)",
"ops": [
"Apenas hubo llegado, …",
"Apenas llegó, … ha.",
"Apenas haya llegado, …",
"Apenas había llegado, …"
],
"ok": 0,
"exp": "Pretérito anterior: hubo + participle."
},
{
"t": "mc",
"q": "«He must be at home.» (probably)",
"ops": [
"Debe de estar en casa.",
"Deba de estar en casa.",
"Debe estar en casa.",
"Debe estando en casa."
],
"ok": 0,
"exp": "Deber de + inf = probability."
},
{
"t": "mc",
"q": "«You must study.» (duty)",
"ops": [
"Debes a estudiar.",
"Debes de estudiar.",
"Debes que estudiar.",
"Debes estudiar."
],
"ok": 3,
"exp": "Deber + inf = obligation."
},
{
"t": "mc",
"q": "Imperative of «hablar» (vosotros, affirmative):",
"ops": [
"Habláis.",
"Hablaros.",
"Hablad.",
"Hablar."
],
"ok": 2,
"exp": "Vosotros imperative: infinitive minus r + d."
},
{
"t": "mc",
"q": "Imperative of «hablar» (vosotros, negative):",
"ops": [
"No habléis.",
"No habláis.",
"No hablad.",
"No hablar."
],
"ok": 0,
"exp": "Negative uses subjunctive."
},
{
"t": "mc",
"q": "Imperative of «ir» (nosotros, formal alternative to «vamos»):",
"ops": [
"Iremos.",
"Íbamos.",
"Vayamos.",
"Vais."
],
"ok": 2,
"exp": "Vayamos (affirmative alternative «vamos»)."
},
{
"t": "mc",
"q": "Voseo: «vos ___ mucho» (hablar)",
"ops": [
"habláis",
"hablas",
"hablais",
"hablás"
],
"ok": 3,
"exp": "Voseo present: hablás."
},
{
"t": "mc",
"q": "«He would like to talk to you.» (polite)",
"ops": [
"Quería que hablar contigo.",
"Querrá hablar contigo.",
"Quisiera hablar contigo.",
"Quiso hablar contigo."
],
"ok": 2,
"exp": "Quisiera."
},
{
"t": "mc",
"q": "«If anyone fails to comply…» (legal)",
"ops": [
"Si alguien incumpliere…",
"Si alguien incumpla…,",
"Si alguien incumplirá…",
"Si alguien incumple…,"
],
"ok": 0,
"exp": "Future subjunctive survives in legal texts."
},
{
"t": "mc",
"q": "Sequence of tenses: No creo que ___ en casa. (estar, ahora)",
"ops": [
"estuviera",
"esté",
"estaría",
"estuviese"
],
"ok": 1,
"exp": "Present subjunctive."
},
{
"t": "mc",
"q": "Sequence of tenses: No creía que ___ en casa. (estar, entonces)",
"ops": [
"estará",
"estuviera",
"estaría",
"esté"
],
"ok": 1,
"exp": "Imperfect subjunctive."
},
{
"t": "gap",
"q": "Quizá ___ más tarde. (venir, duda)",
"a": [
"venga"
],
"exp": "Quizá + subj."
},
{
"t": "gap",
"q": "A lo mejor ___ mañana. (llover)",
"a": [
"llueve"
],
"exp": "A lo mejor + indicative."
},
{
"t": "gap",
"q": "___ las ocho ya. (ser, probabilidad)",
"a": [
"Serán"
],
"exp": "Future of probability."
},
{
"t": "gap",
"q": "No es que no ___ ayudarte. (querer, yo)",
"a": [
"quiera"
],
"exp": "No es que + subj."
},
{
"t": "gap",
"q": "Sea ___ que sea, lo haré. (lo)",
"a": [
"lo"
],
"exp": "Sea lo que sea."
},
{
"t": "gap",
"q": "Apenas ___ llegado, sonó el teléfono. (haber, pretérito anterior, yo)",
"a": [
"hube"
],
"exp": "Hube llegado."
},
{
"t": "gap",
"q": "Debe ___ estar en casa. (probability)",
"a": [
"de"
],
"exp": "Deber de."
},
{
"t": "gap",
"q": "Que yo ___ , no ha dicho nada. (saber)",
"a": [
"sepa"
],
"exp": "Que yo sepa."
},
{
"t": "gap",
"q": "___ aquí. (venir, vosotros, imperativo)",
"a": [
"Venid"
],
"exp": "Venid."
},
{
"t": "gap",
"q": "Pase lo que ___ , cuenta conmigo. (pasar)",
"a": [
"pase"
],
"exp": "Pase lo que pase."
}
]
});
MODULO_ES({
"id": "es_c2_g2",
"nivel": "C2",
"destreza": "gramatica",
"orden": 20,
"titulo": "Grammar 2 · Concession, participles, ellipsis and periphrasis",
"intro": "<h2>Advanced structures</h2>\n<ul>\n<li><b>Absolute participle:</b> <i>Terminada la reunión, salimos. Hecho esto, nos fuimos. Una vez publicado el informe…</i> The participle agrees with the noun.</li>\n<li><b>Concession (formal):</b> <i>si bien, aun cuando, por más que, a pesar de que, pese a que, con todo y</i>: <i>Aun cuando lo supiera, no lo diría.</i> <i>Aun así, sigue adelante.</i></li>\n<li><b>“Por si acaso / no sea que / no vaya a ser que”:</b> + subjunctive: <i>Llévate un paraguas, no sea que llueva.</i> <b>De ahí que</b> + subjunctive: <i>Es muy caro; de ahí que casi nadie lo compre.</i></li>\n<li><b>Relative with preposition (formal):</b> <i>el cual, la cual, los cuales, las cuales, cuyo.</i> <i>El motivo por el cual dimitió… La empresa, cuyos directivos…</i></li>\n<li><b>Verbal periphrases (advanced):</b> <i>dar por + participle</i> (<i>Lo doy por hecho</i>), <i>venir + gerund</i> (<i>Viene diciendo eso hace años</i>), <i>andar + gerund</i> (<i>Anda buscando trabajo</i>), <i>ir + gerund</i> (progressive: <i>Va mejorando</i>), <i>echar a + inf</i> and <i>romper a + inf</i> (<i>Echó a correr. Rompió a llorar.</i>), <i>llegar a + inf</i> (<i>Llegó a creerlo</i>), <i>no dejar de + inf</i> (<i>No dejo de pensar en ello</i>), <i>quedar en + inf</i> (agree), <i>soler + inf</i> (usually: <i>Suelo madrugar</i>), <i>acabar + gerund</i> (end up: <i>Acabó aceptando</i>), <i>terminar por + inf</i>.</li>\n<li><b>Ellipsis:</b> <i>Yo prefiero el té; él, el café.</i> (omitted verb after comma) <i>Si puedes, ven. — Ya lo creo.</i></li>\n<li><b>Stylistic inversion:</b> <i>Más vale tarde que nunca. Dijo que no iría ella.</i> <b>Adverb first:</b> <i>Apenas habló.</i> <i>Nunca había visto tal cosa.</i> <i>Ni siquiera lo intentó.</i></li>\n</ul>\n<div class=\"truco\"><b>Careful:</b> <i>Con todo y eso</i> = nevertheless; <i>con todo</i> = taking everything into account. Both are common in written Spanish.</div>",
"items": [
{
"t": "mc",
"q": "«Once the meeting was over, we left.»",
"ops": [
"Terminado la reunión, salimos.",
"Terminando la reunión, salimos.",
"Terminar la reunión, salimos.",
"Terminada la reunión, salimos."
],
"ok": 3,
"exp": "Absolute participle agrees with reunión."
},
{
"t": "mc",
"q": "«The report having been published, …»",
"ops": [
"Publicando el informe, …",
"Publicada el informe, …",
"Publicado el informe, …",
"Publicar el informe, …"
],
"ok": 2,
"exp": "Masculine singular."
},
{
"t": "mc",
"q": "«Even if he knew, he wouldn't say.»",
"ops": [
"Aun cuando lo sabía, no lo dirá.",
"Aun cuando lo sabe, no lo diría.",
"Aun cuando lo sepa, no lo dijera.",
"Aun cuando lo supiera, no lo diría."
],
"ok": 3,
"exp": "Aun cuando + imperfect subjunctive."
},
{
"t": "mc",
"q": "«Take an umbrella in case it rains.»",
"ops": [
"Llévate un paraguas, por si acaso lloverá.",
"Llévate un paraguas, no sea que lloverá.",
"Llévate un paraguas, no es que llueve.",
"Llévate un paraguas, no sea que llueva."
],
"ok": 3,
"exp": "No sea que + subjunctive."
},
{
"t": "mc",
"q": "«It is very expensive; hence nobody buys it.»",
"ops": [
"Es muy caro; de ahí que nadie lo compre.",
"Es muy caro; de ahí nadie lo compre.",
"Es muy caro; de ahí que nadie lo comprará.",
"Es muy caro; de ahí que nadie lo compra."
],
"ok": 0,
"exp": "De ahí que + subjunctive."
},
{
"t": "mc",
"q": "«The reason for which he resigned…»",
"ops": [
"El motivo por lo cual dimitió…",
"El motivo por que dimitió…",
"El motivo por el cual dimitió…",
"El motivo por cual dimitió…"
],
"ok": 2,
"exp": "Prep + el cual."
},
{
"t": "mc",
"q": "«The company, whose directors…»",
"ops": [
"La empresa, cuyas directivos…",
"La empresa, que sus directivos…",
"La empresa, quien directivos…",
"La empresa, cuyos directivos…"
],
"ok": 3,
"exp": "Cuyos agrees with directivos."
},
{
"t": "mc",
"q": "«I take it for granted.»",
"ops": [
"Lo doy por hecho.",
"Lo doy a hecho.",
"Lo doy para hecho.",
"Lo doy por hacer."
],
"ok": 0,
"exp": "Dar por + participle."
},
{
"t": "mc",
"q": "«He's been saying that for years.»",
"ops": [
"Viene diciendo eso hace años.",
"Viene a decir eso hace años.",
"Viene decir eso hace años.",
"Viene dicho eso hace años."
],
"ok": 0,
"exp": "Venir + gerund."
},
{
"t": "mc",
"q": "«She is looking for work.» (ongoing)",
"ops": [
"Anda buscado trabajo.",
"Anda a buscar trabajo.",
"Anda buscando trabajo.",
"Anda buscar trabajo."
],
"ok": 2,
"exp": "Andar + gerund."
},
{
"t": "mc",
"q": "«He broke into a run.»",
"ops": [
"Echó correr.",
"Echó de correr.",
"Echó corriendo.",
"Echó a correr."
],
"ok": 3,
"exp": "Echar a + inf."
},
{
"t": "mc",
"q": "«She burst into tears.»",
"ops": [
"Rompió llorando.",
"Rompió de llorar.",
"Rompió llorar.",
"Rompió a llorar."
],
"ok": 3,
"exp": "Romper a + inf."
},
{
"t": "mc",
"q": "«I keep thinking about it.»",
"ops": [
"No dejo pensar en ello.",
"No dejo de pensar en ello.",
"No dejo pensando en ello.",
"No dejo a pensar en ello."
],
"ok": 1,
"exp": "No dejar de + inf."
},
{
"t": "mc",
"q": "«I usually get up early.»",
"ops": [
"Suelo madrugar.",
"Suelo a madrugar.",
"Suelo madrugando.",
"Suelo de madrugar."
],
"ok": 0,
"exp": "Soler + inf."
},
{
"t": "mc",
"q": "«He ended up accepting.»",
"ops": [
"Acabó aceptando.",
"Acabó a aceptar.",
"Acabó aceptar.",
"Acabó por aceptando."
],
"ok": 0,
"exp": "Acabar + gerund."
},
{
"t": "mc",
"q": "«They agreed to meet at six.»",
"ops": [
"Quedaron de verse a las seis.",
"Quedaron verse a las seis.",
"Quedaron en verse a las seis.",
"Quedaron a verse a las seis."
],
"ok": 2,
"exp": "Quedar en + inf."
},
{
"t": "mc",
"q": "«I like tea; he, coffee.»",
"ops": [
"Yo prefiero el té y él el café prefiere.",
"Yo prefiero el té; él prefiero el café.",
"Yo prefiero el té; él prefiere, el café.",
"Yo prefiero el té; él, el café."
],
"ok": 3,
"exp": "Verb ellipsis after comma."
},
{
"t": "mc",
"q": "«Better late than never.»",
"ops": [
"Más vale tarde que nunca.",
"Más bueno tarde que nunca.",
"Más vale tarde como nunca.",
"Mejor vale tarde que nunca."
],
"ok": 0,
"exp": "Fixed saying."
},
{
"t": "mc",
"q": "«He never even tried.»",
"ops": [
"Ni siquiera no lo intentó.",
"No ni siquiera lo intentó.",
"Ni siquiera lo intentó no.",
"Ni siquiera lo intentó."
],
"ok": 3,
"exp": "Ni siquiera."
},
{
"t": "mc",
"q": "«Despite everything, she carried on.»",
"ops": [
"Con todo, siguió adelante.",
"Con todo y, siguió adelante.",
"Con todos, siguió adelante.",
"A todo, siguió adelante."
],
"ok": 0,
"exp": "Con todo = all things considered."
},
{
"t": "gap",
"q": "___ la reunión, nos fuimos. (terminar)",
"a": [
"Terminada"
],
"exp": "Participle agrees with reunión."
},
{
"t": "gap",
"q": "___ cuando lo supiera, no lo diría. (even)",
"a": [
"Aun"
],
"exp": "Aun cuando."
},
{
"t": "gap",
"q": "Es caro; de ahí ___ nadie lo compre.",
"a": [
"que"
],
"exp": "De ahí que."
},
{
"t": "gap",
"q": "El motivo por el ___ dimitió es privado.",
"a": [
"cual"
],
"exp": "Por el cual."
},
{
"t": "gap",
"q": "Se echó a ___ . (llorar)",
"a": [
"llorar"
],
"exp": "Echar a + inf."
},
{
"t": "gap",
"q": "Anda ___ trabajo. (buscar)",
"a": [
"buscando"
],
"exp": "Andar + gerund."
},
{
"t": "gap",
"q": "Suelo ___ temprano. (levantarse)",
"a": [
"levantarme"
],
"exp": "Soler + inf."
},
{
"t": "gap",
"q": "Lo doy ___ hecho.",
"a": [
"por"
],
"exp": "Dar por hecho."
},
{
"t": "gap",
"q": "Rompió ___ reír.",
"a": [
"a"
],
"exp": "Romper a."
},
{
"t": "gap",
"q": "Quedaron ___ llamarse.",
"a": [
"en"
],
"exp": "Quedar en."
}
]
});
MODULO_ES({
"id": "es_c2_g3",
"nivel": "C2",
"destreza": "gramatica",
"orden": 30,
"titulo": "Use of Spanish C2 · Collocations, idioms, register and transformations",
"intro": "<h2>Naturalness and register</h2>\n<ul>\n<li><b>Collocations (C2):</b> <i>sacar conclusiones, hacer hincapié en, poner en tela de juicio, caer en la cuenta, dar pie a, tomar cartas en el asunto, hacerse eco de, dar fe de, tener lugar, ponerse manos a la obra.</i></li>\n<li><b>Idioms:</b> <i>estar en las nubes</i> (daydreaming), <i>costar un ojo de la cara</i> (cost a fortune), <i>meter la pata</i> (put your foot in it), <i>ser pan comido</i> (a piece of cake), <i>tomar el pelo</i> (pull someone's leg), <i>dar en el clavo</i> (hit the nail on the head), <i>no pegar ojo</i> (not sleep a wink), <i>estar hecho polvo</i> (shattered), <i>ponerse las pilas</i> (get your act together).</li>\n<li><b>Register — formal vs informal:</b> <i>fallecer / morir / palmarla</i>; <i>adquirir / comprar / pillar</i>; <i>iniciar / empezar / arrancar</i>; <i>poseer / tener</i>; <i>no obstante / pero</i>; <i>no cabe duda de que / seguro que</i>.</li>\n<li><b>Derivation:</b> <i>-ancia / -encia, -aje (aprendizaje), -ería (librería), -ero (panadero), -ística, -ificar (simplificar), -izar (modernizar), -oso, -able / -ible, -ivo, -ante.</i> Learn families: <i>juzgar → juez, juicio, juzgado, prejuicio</i>.</li>\n<li><b>Transformations:</b> change the structure without changing the meaning: <i>Aunque está cansado, trabaja → A pesar de estar cansado, trabaja. “Es probable que venga” → Es probable su llegada / Quizá venga.</i></li>\n<li><b>Nominalisation:</b> verbs into nouns for formal style: <i>Se decidió posponer la reunión → Se decidió el aplazamiento de la reunión.</i></li>\n<li><b>Prepositional verbs:</b> <i>depender de, consistir en, carecer de, insistir en, soñar con, enterarse de, fijarse en, acordarse de, atreverse a, empeñarse en, oponerse a, renunciar a.</i></li>\n</ul>\n<div class=\"truco\"><b>Careful:</b> <i>Me acuerdo de eso</i> (reflexive + de) vs <i>Recuerdo eso</i> (no preposition). Learn the construction with the verb.</div>",
"items": [
{
"t": "mc",
"q": "«To emphasise»",
"ops": [
"hacer hincapié a",
"hacer hincapié por",
"hacer hincapié en",
"hacer hincapié de"
],
"ok": 2,
"exp": "Hacer hincapié en."
},
{
"t": "mc",
"q": "«To draw conclusions»",
"ops": [
"dar conclusiones",
"hacer conclusiones",
"sacar conclusiones",
"tomar conclusiones"
],
"ok": 2,
"exp": "Sacar conclusiones."
},
{
"t": "mc",
"q": "«To call into question»",
"ops": [
"poner a juicio",
"poner en tela de duda",
"poner en tela de juicio",
"meter en tela de juicio"
],
"ok": 2,
"exp": "Poner en tela de juicio."
},
{
"t": "mc",
"q": "«To realise» (suddenly)",
"ops": [
"caer en la cuenta",
"caer en cuenta de",
"tomar cuenta",
"caerse en cuenta"
],
"ok": 0,
"exp": "Caer en la cuenta."
},
{
"t": "mc",
"q": "«To echo» (an opinion)",
"ops": [
"darse eco de",
"hacer eco de",
"tomar eco de",
"hacerse eco de"
],
"ok": 3,
"exp": "Hacerse eco de."
},
{
"t": "mc",
"q": "«To take place» (event)",
"ops": [
"estar lugar",
"dar lugar",
"hacer lugar",
"tener lugar"
],
"ok": 3,
"exp": "Tener lugar."
},
{
"t": "mc",
"q": "«He's daydreaming.»",
"ops": [
"Está en el aire.",
"Está en el cielo.",
"Está en las nubes.",
"Está sobre las nubes."
],
"ok": 2,
"exp": "Estar en las nubes."
},
{
"t": "mc",
"q": "«It cost a fortune.»",
"ops": [
"Costó una mano de la cara.",
"Costó un dedo de la cara.",
"Costó un brazo de la cara.",
"Costó un ojo de la cara."
],
"ok": 3,
"exp": "Idiom."
},
{
"t": "mc",
"q": "«I put my foot in it.»",
"ops": [
"Metí el pie.",
"Metí la pata.",
"Metí la mano.",
"Puse la pata."
],
"ok": 1,
"exp": "Meter la pata."
},
{
"t": "mc",
"q": "«It's a piece of cake.»",
"ops": [
"Es pan cocido.",
"Es pastel comido.",
"Es pan comido.",
"Es pan hecho."
],
"ok": 2,
"exp": "Ser pan comido."
},
{
"t": "mc",
"q": "«You hit the nail on the head.»",
"ops": [
"Diste en el clavo.",
"Pegaste en el clavo.",
"Pusiste el clavo.",
"Diste el clavo."
],
"ok": 0,
"exp": "Dar en el clavo."
},
{
"t": "mc",
"q": "«I haven't slept a wink.»",
"ops": [
"No he puesto ojo.",
"No he pegado ojo.",
"No he dormido el ojo.",
"No he cerrado ojo de."
],
"ok": 1,
"exp": "No pegar ojo."
},
{
"t": "mc",
"q": "Formal equivalent of «comprar»:",
"ops": [
"pescar",
"pillar",
"adquirir",
"currar"
],
"ok": 2,
"exp": "Register."
},
{
"t": "mc",
"q": "Formal equivalent of «empezar»:",
"ops": [
"liarse",
"iniciar",
"arrancar",
"lanzar"
],
"ok": 1,
"exp": "Register."
},
{
"t": "mc",
"q": "Formal equivalent of «morir»:",
"ops": [
"espicharla",
"fallecer",
"estirar la pata",
"palmarla"
],
"ok": 1,
"exp": "Register."
},
{
"t": "mc",
"q": "Noun of «aprender»:",
"ops": [
"aprendizaje",
"aprendencia",
"aprendición",
"aprendedad"
],
"ok": 0,
"exp": "-aje."
},
{
"t": "mc",
"q": "Verb meaning «make modern»:",
"ops": [
"modernear",
"modernizar",
"modernificar",
"modernar"
],
"ok": 1,
"exp": "-izar."
},
{
"t": "mc",
"q": "Verb meaning «make simple»:",
"ops": [
"simpleficar",
"simplar",
"simplizar",
"simplificar"
],
"ok": 3,
"exp": "-ificar."
},
{
"t": "mc",
"q": "Nominalisation: «Se decidió posponer la reunión.»",
"ops": [
"Se decidió el aplazamiento de la reunión.",
"Se decidió la reunión aplazar.",
"Se decidió el pospone de la reunión.",
"Se decidió aplazante la reunión."
],
"ok": 0,
"exp": "Verb → noun."
},
{
"t": "mc",
"q": "«It depends on the weather.»",
"ops": [
"Depende de tiempo.",
"Depende del tiempo.",
"Depende en el tiempo.",
"Depende al tiempo."
],
"ok": 1,
"exp": "Depender de."
},
{
"t": "mc",
"q": "«The project consists of three phases.»",
"ops": [
"El proyecto consiste tres fases.",
"El proyecto consiste a tres fases.",
"El proyecto consiste en tres fases.",
"El proyecto consiste de tres fases."
],
"ok": 2,
"exp": "Consistir en."
},
{
"t": "mc",
"q": "«He lacks experience.»",
"ops": [
"Carece con experiencia.",
"Carece de experiencia.",
"Carece experiencia.",
"Carece en experiencia."
],
"ok": 1,
"exp": "Carecer de."
},
{
"t": "mc",
"q": "«I dream of travelling.»",
"ops": [
"Sueño con viajar.",
"Sueño de viajar.",
"Sueño viajar.",
"Sueño a viajar."
],
"ok": 0,
"exp": "Soñar con."
},
{
"t": "mc",
"q": "«I remember it.»",
"ops": [
"Acuerdo de eso.",
"Me acuerdo en eso.",
"Me acuerdo eso.",
"Me acuerdo de eso."
],
"ok": 3,
"exp": "Acordarse de."
},
{
"t": "mc",
"q": "«She insisted on going.»",
"ops": [
"Insistió de ir.",
"Insistió ir.",
"Insistió en ir.",
"Insistió a ir."
],
"ok": 2,
"exp": "Insistir en."
},
{
"t": "mc",
"q": "«We opposed the plan.»",
"ops": [
"Nos opusimos el plan.",
"Nos opusimos al plan.",
"Nos opusimos del plan.",
"Opusimos al plan."
],
"ok": 1,
"exp": "Oponerse a."
},
{
"t": "gap",
"q": "Es pan ___ . (comer, participle)",
"a": [
"comido"
],
"exp": "Idiom."
},
{
"t": "gap",
"q": "Costó un ojo de la ___ .",
"a": [
"cara"
],
"exp": "Idiom."
},
{
"t": "gap",
"q": "Meter la ___ .",
"a": [
"pata"
],
"exp": "Idiom."
},
{
"t": "gap",
"q": "Tomar el ___ . (to pull someone's leg)",
"a": [
"pelo"
],
"exp": "Idiom."
},
{
"t": "gap",
"q": "Estar ___ polvo. (shattered)",
"a": [
"hecho"
],
"exp": "Idiom."
},
{
"t": "gap",
"q": "___ hincapié en la seguridad. (hacer, infinitive)",
"a": [
"Hacer"
],
"exp": "Hacer hincapié."
},
{
"t": "gap",
"q": "Se enteró ___ la noticia por la radio.",
"a": [
"de"
],
"exp": "Enterarse de."
},
{
"t": "gap",
"q": "No me atrevo ___ hablarle.",
"a": [
"a"
],
"exp": "Atreverse a."
},
{
"t": "gap",
"q": "Renunció ___ su cargo.",
"a": [
"a"
],
"exp": "Renunciar a."
},
{
"t": "gap",
"q": "La noticia carece ___ fundamento.",
"a": [
"de"
],
"exp": "Carecer de."
},
{
"t": "gap",
"q": "Se empeña ___ ganar.",
"a": [
"en"
],
"exp": "Empeñarse en."
},
{
"t": "gap",
"q": "Fíjate ___ los detalles.",
"a": [
"en"
],
"exp": "Fijarse en."
}
]
});
