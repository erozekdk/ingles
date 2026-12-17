/* Gramática del curso de español para extranjeros (explicaciones en inglés). */
MODULO_ES({
"id": "es_b2_g1",
"nivel": "B2",
"destreza": "gramatica",
"orden": 10,
"titulo": "Grammar 1 · Imperfect subjunctive and unreal conditions",
"intro": "<h2>What if…? What might have been…</h2>\n<ul>\n<li><b>Imperfect subjunctive:</b> take the <i>ellos</i> form of the <b>pretérito indefinido</b>, drop <b>-ron</b>, add <b>-ra, -ras, -ra, -ramos, -rais, -ran</b> (or <b>-se</b> forms: <i>-se, -ses, -se, -semos, -seis, -sen</b>). <i>hablar → hablaron → hablara; comer → comieron → comiera; tener → tuvieron → tuviera; ser/ir → fueron → fuera; decir → dijeron → dijera; poder → pudieron → pudiera.</i> The nosotros form takes an accent: <i>habláramos, comiéramos</i>.</li>\n<li><b>Second conditional (unlikely or imaginary present/future):</b> <b>Si + imperfect subjunctive, conditional</b>: <i>Si tuviera dinero, viajaría. Si fuera tú, hablaría con él.</i></li>\n<li><b>Third conditional (impossible past):</b> <b>Si + pluperfect subjunctive (hubiera + participle), conditional perfect (habría + participle)</b>: <i>Si hubiera estudiado, habría aprobado.</i></li>\n<li><b>Wishes about the present or past:</b> <i>Ojalá tuviera más tiempo. Ojalá hubiera venido.</i> <b>Como si</b> always takes the imperfect or pluperfect subjunctive: <i>Habla como si fuera el jefe.</i></li>\n<li><b>Polite wishes:</b> <i>Quisiera un café. ¿Pudieras ayudarme? Debieras descansar.</i> (<i>quisiera</i> = I would like)</li>\n<li><b>Main verb in the past + change of subject:</b> <i>Quería que vinieras. Me alegró que me llamaras. No creía que fuera verdad.</i></li>\n</ul>\n<div class=\"truco\"><b>Never</b> put the conditional after <i>si</i>: <i>Si tendría dinero…</i> is wrong. The conditional belongs in the result clause only.</div>",
"items": [
{
"t": "mc",
"q": "Subjunctive imperfect of «hablar» (yo):",
"ops": [
"hablara",
"hablaré",
"hablaba",
"hablé"
],
"ok": 0,
"exp": "From hablaron: hablara."
},
{
"t": "mc",
"q": "Subjunctive imperfect of «comer» (tú):",
"ops": [
"comerás",
"comieras",
"comías",
"comes"
],
"ok": 1,
"exp": "Comieron → comieras."
},
{
"t": "mc",
"q": "Subjunctive imperfect of «tener» (yo):",
"ops": [
"tendría",
"tuve",
"tuviera",
"tenía"
],
"ok": 2,
"exp": "Tuvieron → tuviera."
},
{
"t": "mc",
"q": "Subjunctive imperfect of «ser» (él):",
"ops": [
"fue",
"sería",
"era",
"fuera"
],
"ok": 3,
"exp": "Fueron → fuera."
},
{
"t": "mc",
"q": "Subjunctive imperfect of «decir» (ellos):",
"ops": [
"dirían",
"dijeron",
"decían",
"dijeran"
],
"ok": 3,
"exp": "Dijeron → dijeran."
},
{
"t": "mc",
"q": "Subjunctive imperfect of «poder» (nosotros):",
"ops": [
"pudimos",
"podíamos",
"podríamos",
"pudiéramos"
],
"ok": 3,
"exp": "Accent on nosotros: pudiéramos."
},
{
"t": "mc",
"q": "Si ___ dinero, viajaría mucho. (tener, yo)",
"ops": [
"tuviera",
"tenía",
"tengo",
"tendría"
],
"ok": 0,
"exp": "Si + imperfect subjunctive."
},
{
"t": "mc",
"q": "Si yo ___ rico, compraría una casa. (ser)",
"ops": [
"sería",
"era",
"fue",
"fuera"
],
"ok": 3,
"exp": "Fuera."
},
{
"t": "mc",
"q": "Si ___ tiempo, iría contigo. (tener, yo)",
"ops": [
"tuviera",
"tenga",
"tendría",
"tendré"
],
"ok": 0,
"exp": "Imaginary condition."
},
{
"t": "mc",
"q": "Si yo ___ tú, no lo haría. (ser)",
"ops": [
"seré",
"sea",
"fuera",
"soy"
],
"ok": 2,
"exp": "Fuera (si yo fuera tú)."
},
{
"t": "mc",
"q": "Si tuviera dinero, ___ . (viajar)",
"ops": [
"viajé",
"viajaría",
"viajara",
"viajaba"
],
"ok": 1,
"exp": "Conditional in the result."
},
{
"t": "mc",
"q": "Si ___ estudiado, habría aprobado. (yo)",
"ops": [
"hubiera",
"haya",
"habría",
"había"
],
"ok": 0,
"exp": "Hubiera + participle."
},
{
"t": "mc",
"q": "Si hubiera estudiado, ___ aprobado.",
"ops": [
"hubiera",
"había",
"habría",
"habrá"
],
"ok": 2,
"exp": "Habría + participle."
},
{
"t": "mc",
"q": "Si no ___ llovido, habríamos ido a la playa.",
"ops": [
"había",
"haya",
"habría",
"hubiera"
],
"ok": 3,
"exp": "Third conditional."
},
{
"t": "mc",
"q": "Ojalá ___ más tiempo. (tener, yo; no lo tengo)",
"ops": [
"tengo",
"tenga",
"tuviera",
"tendría"
],
"ok": 2,
"exp": "Unreal present wish → imperfect subjunctive."
},
{
"t": "mc",
"q": "Ojalá ___ venido. (ella; no vino)",
"ops": [
"hubiera",
"haya",
"habría",
"había"
],
"ok": 0,
"exp": "Unreal past wish → hubiera + participle."
},
{
"t": "mc",
"q": "Habla como si ___ el jefe. (ser)",
"ops": [
"sea",
"será",
"fuera",
"es"
],
"ok": 2,
"exp": "Como si + subjunctive imperfect."
},
{
"t": "mc",
"q": "Me gustaría que ___ más. (tú, estudiar)",
"ops": [
"estudiabas",
"estudiarás",
"estudies",
"estudiaras"
],
"ok": 3,
"exp": "Conditional main verb → imperfect subjunctive."
},
{
"t": "mc",
"q": "Quería que ___ conmigo. (tú, venir)",
"ops": [
"vengas",
"vinieras",
"venías",
"vendrás"
],
"ok": 1,
"exp": "Past main verb → imperfect subjunctive."
},
{
"t": "mc",
"q": "No creía que ___ verdad. (ser)",
"ops": [
"sea",
"es",
"era",
"fuera"
],
"ok": 3,
"exp": "No creer que + subjunctive."
},
{
"t": "mc",
"q": "Me alegró que me ___ . (tú, llamar)",
"ops": [
"llamaras",
"llamarías",
"llamas",
"llames"
],
"ok": 0,
"exp": "Past emotion → imperfect subjunctive."
},
{
"t": "mc",
"q": "«I would like a coffee.» (polite)",
"ops": [
"Quiero un café.",
"Quisiera un café.",
"Querría que un café.",
"Quise un café."
],
"ok": 1,
"exp": "Quisiera = polite wish."
},
{
"t": "mc",
"q": "«If I were you, I would tell him.»",
"ops": [
"Si yo sería tú, se lo diría.",
"Si yo soy tú, se lo diría.",
"Si yo era tú, se lo diría.",
"Si yo fuera tú, se lo diría."
],
"ok": 3,
"exp": "Fuera + diría."
},
{
"t": "mc",
"q": "«If I had known, I would have come.»",
"ops": [
"Si lo supiera, habría venido.",
"Si lo sabía, vendría.",
"Si lo hubiera sabido, habría venido.",
"Si lo habría sabido, habría venido."
],
"ok": 2,
"exp": "Hubiera + habría."
},
{
"t": "mc",
"q": "«She wishes she lived by the sea.»",
"ops": [
"Ojalá vivirá junto al mar.",
"Ojalá viviera junto al mar.",
"Ojalá vive junto al mar.",
"Ojalá vivía junto al mar."
],
"ok": 1,
"exp": "Imperfect subjunctive."
},
{
"t": "gap",
"q": "Si ___ más tiempo, leería más. (tener, yo)",
"a": [
"tuviera",
"tuviese"
],
"exp": "Tuviera."
},
{
"t": "gap",
"q": "Si ellos ___ aquí, te ayudarían. (estar)",
"a": [
"estuvieran",
"estuviesen"
],
"exp": "Estuvieran."
},
{
"t": "gap",
"q": "Ojalá ___ más dinero. (tener, nosotros)",
"a": [
"tuviéramos",
"tuviésemos"
],
"exp": "With accent."
},
{
"t": "gap",
"q": "Si ___ estudiado más, habría aprobado. (yo)",
"a": [
"hubiera",
"hubiese"
],
"exp": "Hubiera."
},
{
"t": "gap",
"q": "Habría ido contigo si me lo ___ pedido. (haber)",
"a": [
"hubieras",
"hubieses"
],
"exp": "Hubieras pedido."
},
{
"t": "gap",
"q": "Me pidió que ___ la ventana. (cerrar, yo)",
"a": [
"cerrara",
"cerrase"
],
"exp": "Cerrara."
},
{
"t": "gap",
"q": "Si ellos ___ más, serían felices. (hablar)",
"a": [
"hablaran",
"hablasen"
],
"exp": "Hablaran."
},
{
"t": "gap",
"q": "Actúa como si no ___ nada. (saber)",
"a": [
"supiera",
"supiese"
],
"exp": "Supiera."
},
{
"t": "gap",
"q": "Si yo ___ rico, ayudaría a todos. (ser)",
"a": [
"fuera",
"fuese"
],
"exp": "Fuera."
},
{
"t": "gap",
"q": "Esperaba que ella ___ pronto. (volver)",
"a": [
"volviera",
"volviese"
],
"exp": "Volviera."
}
]
});
MODULO_ES({
"id": "es_b2_g2",
"nivel": "B2",
"destreza": "gramatica",
"orden": 20,
"titulo": "Grammar 2 · Subjunctive in adverbial and relative clauses; connectors",
"intro": "<h2>Subjunctive or indicative?</h2>\n<ul>\n<li><b>Purpose, condition, restriction — always subjunctive:</b> <i>para que, a fin de que, con tal de que, siempre que (=provided), a menos que, a no ser que, sin que, antes de que, en caso de que.</i> <i>Te llamo para que sepas la noticia. No salgo sin que me avisen. Llámame antes de que salgas.</i></li>\n<li><b>Aunque:</b> + indicative = a fact (<i>Aunque llueve, salgo</i> — it is raining); + subjunctive = hypothetical or unimportant (<i>Aunque llueva, saldré</i> — even if it rains).</li>\n<li><b>Time clauses:</b> <i>cuando, en cuanto, tan pronto como, hasta que, después de que, mientras</i> + subjunctive for future events, indicative for habits and past: <i>Cuando llegué, llovía.</i></li>\n<li><b>Relative clauses:</b> known/existing antecedent → indicative (<i>Busco el libro que tiene fotos</i>); unknown/non-existent → subjunctive (<i>Busco un libro que tenga fotos. No hay nadie que lo sepa.</i>).</li>\n<li><b>Manner and consequence:</b> <i>como + subjunctive</i> (however you like): <i>Hazlo como quieras.</i> <i>De modo que / así que</i> + indicative = result.</li>\n<li><b>Connectors:</b> contrast <i>sin embargo, no obstante, en cambio, aunque</i>; cause <i>porque, ya que, puesto que, debido a</i>; consequence <i>por eso, por lo tanto, así que, de ahí que</i> (+ subj); addition <i>además, asimismo, incluso</i>; concession <i>a pesar de (que)</i> (+ inf / noun / indicative), <i>pese a</i>.</li>\n</ul>\n<div class=\"truco\"><b>Careful:</b> <i>a pesar de que</i> + indicative for facts: <i>A pesar de que está cansado, trabaja.</i> But before the same subject use the infinitive: <i>A pesar de estar cansado, trabaja.</i></div>",
"items": [
{
"t": "mc",
"q": "Te llamo para que ___ la noticia. (saber, tú)",
"ops": [
"sabías",
"sepas",
"sabrás",
"sabes"
],
"ok": 1,
"exp": "Para que + subjunctive."
},
{
"t": "mc",
"q": "Llámame antes de que ___ . (salir, tú)",
"ops": [
"salías",
"sales",
"saldrás",
"salgas"
],
"ok": 3,
"exp": "Antes de que + subjunctive."
},
{
"t": "mc",
"q": "No salgo sin que me ___ . (avisar, ellos)",
"ops": [
"avisan",
"avisen",
"avisarán",
"avisaban"
],
"ok": 1,
"exp": "Sin que + subjunctive."
},
{
"t": "mc",
"q": "Iré a menos que ___ . (llover)",
"ops": [
"llovía",
"llueve",
"llueva",
"lloverá"
],
"ok": 2,
"exp": "A menos que + subjunctive."
},
{
"t": "mc",
"q": "Te lo digo con tal de que no se lo ___ a nadie. (decir, tú)",
"ops": [
"dices",
"decías",
"dirás",
"digas"
],
"ok": 3,
"exp": "Con tal de que."
},
{
"t": "mc",
"q": "Llevo paraguas en caso de que ___ . (llover)",
"ops": [
"lloverá",
"lloviendo",
"llueve",
"llueva"
],
"ok": 3,
"exp": "En caso de que."
},
{
"t": "mc",
"q": "Aunque ___ (it is raining now), salgo. (llover)",
"ops": [
"llueve",
"lloviera",
"lloverá",
"llueva"
],
"ok": 0,
"exp": "Fact → indicative."
},
{
"t": "mc",
"q": "Aunque ___ (even if it rains), saldré. (llover)",
"ops": [
"lloverá",
"llueva",
"llueve",
"lloviendo"
],
"ok": 1,
"exp": "Hypothetical → subjunctive."
},
{
"t": "mc",
"q": "Cuando ___ a casa, ceno. (llegar, hábito)",
"ops": [
"llegaré",
"llego",
"llegue",
"llegara"
],
"ok": 1,
"exp": "Habit → indicative."
},
{
"t": "mc",
"q": "Cuando ___ a casa, cenaré. (llegar, futuro)",
"ops": [
"llegaba",
"llegaré",
"llego",
"llegue"
],
"ok": 3,
"exp": "Future → subjunctive."
},
{
"t": "mc",
"q": "Cuando ___ en Madrid, vivía con mis padres. (estar, pasado)",
"ops": [
"estaba",
"estuviera",
"estaré",
"esté"
],
"ok": 0,
"exp": "Past habit → imperfect indicative."
},
{
"t": "mc",
"q": "En cuanto ___ , te llamo. (terminar, yo, futuro)",
"ops": [
"terminé",
"termino",
"termine",
"terminaré"
],
"ok": 2,
"exp": "En cuanto + subj."
},
{
"t": "mc",
"q": "Espera hasta que ___ el autobús. (llegar)",
"ops": [
"llegaba",
"llegará",
"llegue",
"llega"
],
"ok": 2,
"exp": "Hasta que + subj."
},
{
"t": "mc",
"q": "Busco un libro que ___ fotos. (tener; no sé si existe)",
"ops": [
"tenga",
"tendrá",
"tiene",
"tenía"
],
"ok": 0,
"exp": "Unknown antecedent → subjunctive."
},
{
"t": "mc",
"q": "Busco el libro que ___ fotos. (tener; lo conozco)",
"ops": [
"tuviera",
"tiene",
"tenga",
"tendrá"
],
"ok": 1,
"exp": "Known → indicative."
},
{
"t": "mc",
"q": "No hay nadie que ___ la respuesta. (saber)",
"ops": [
"sabía",
"sepa",
"sabe",
"sabrá"
],
"ok": 1,
"exp": "Non-existent → subjunctive."
},
{
"t": "mc",
"q": "Hazlo como ___ . (tú, querer)",
"ops": [
"quieres",
"querrás",
"querías",
"quieras"
],
"ok": 3,
"exp": "Como + subjunctive."
},
{
"t": "mc",
"q": "Tengo sed; ___ voy a beber agua.",
"ops": [
"sin que",
"así que",
"a menos que",
"aunque"
],
"ok": 1,
"exp": "Así que = so, + indicative."
},
{
"t": "mc",
"q": "Está cansado; ___ , sigue trabajando.",
"ops": [
"puesto que",
"por lo tanto",
"porque",
"sin embargo"
],
"ok": 3,
"exp": "Contrast."
},
{
"t": "mc",
"q": "No vino ___ estaba enfermo.",
"ops": [
"porque",
"por eso",
"sin embargo",
"aunque"
],
"ok": 0,
"exp": "Cause."
},
{
"t": "mc",
"q": "Estaba enfermo; ___ , no vino.",
"ops": [
"porque",
"aunque",
"por eso",
"para que"
],
"ok": 2,
"exp": "Consequence."
},
{
"t": "mc",
"q": "___ la lluvia, fuimos a la playa.",
"ops": [
"Sin embargo",
"Aunque",
"Porque",
"A pesar de"
],
"ok": 3,
"exp": "A pesar de + noun."
},
{
"t": "mc",
"q": "A pesar de que ___ cansado, trabaja. (estar)",
"ops": [
"estaría",
"estuviera",
"está",
"esté"
],
"ok": 2,
"exp": "A pesar de que + fact."
},
{
"t": "mc",
"q": "Es tarde, ___ me voy.",
"ops": [
"así que",
"aunque",
"a menos que",
"antes de que"
],
"ok": 0,
"exp": "Result."
},
{
"t": "mc",
"q": "Estudio ___ aprobar.",
"ops": [
"por",
"para",
"para que",
"sin que"
],
"ok": 1,
"exp": "Same subject → para + infinitive."
},
{
"t": "gap",
"q": "Te lo explico ___ que lo entiendas. (purpose)",
"a": [
"para"
],
"exp": "Para que."
},
{
"t": "gap",
"q": "Salimos antes de que ___ de noche. (hacerse)",
"a": [
"se haga"
],
"exp": "Antes de que + subj."
},
{
"t": "gap",
"q": "Te ayudaré siempre que lo ___ . (necesitar)",
"a": [
"necesites"
],
"exp": "Siempre que + subj."
},
{
"t": "gap",
"q": "Aunque ___ mucho, no engordo. (comer, yo, fact)",
"a": [
"como"
],
"exp": "Fact → indicative."
},
{
"t": "gap",
"q": "No creo que haya nadie que lo ___ . (hacer)",
"a": [
"haga"
],
"exp": "Subjunctive."
},
{
"t": "gap",
"q": "En cuanto ___ , te aviso. (saber, yo)",
"a": [
"sepa"
],
"exp": "En cuanto + subj."
},
{
"t": "gap",
"q": "Busco un piso que ___ barato. (ser)",
"a": [
"sea"
],
"exp": "Unknown."
},
{
"t": "gap",
"q": "Lo hizo sin que nadie lo ___ . (ver)",
"a": [
"viera",
"viese"
],
"exp": "Past → imperfect subjunctive."
},
{
"t": "gap",
"q": "Pese ___ la crisis, la empresa crece.",
"a": [
"a"
],
"exp": "Pese a."
},
{
"t": "gap",
"q": "Llegaré después de que ___ la reunión. (acabar)",
"a": [
"acabe"
],
"exp": "Después de que + subj."
}
]
});
MODULO_ES({
"id": "es_b2_g3",
"nivel": "B2",
"destreza": "gramatica",
"orden": 30,
"titulo": "Grammar 3 · Ser/estar nuances, por/para in depth, relatives and word order",
"intro": "<h2>Fine points</h2>\n<ul>\n<li><b>Adjectives that change meaning with ser / estar:</b>\n <ul><li><i>ser listo</i> (clever) / <i>estar listo</i> (ready) · <i>ser aburrido</i> (boring) / <i>estar aburrido</i> (bored)</li>\n <li><i>ser malo</i> (bad) / <i>estar malo</i> (ill) · <i>ser bueno</i> (good) / <i>estar bueno</i> (tasty, healthy)</li>\n <li><i>ser rico</i> (wealthy) / <i>estar rico</i> (delicious) · <i>ser verde</i> (green) / <i>estar verde</i> (unripe)</li>\n <li><i>ser callado</i> (quiet by nature) / <i>estar callado</i> (silent now) · <i>ser orgulloso</i> (proud, arrogant) / <i>estar orgulloso</i> (proud of something)</li></ul></li>\n<li><b>Ser</b> for events and time (<i>La fiesta es en mi casa. Son las cinco.</i>), <b>estar</b> for location of objects and results (<i>Está roto. Está cerrado.</i>).</li>\n<li><b>Por vs para (in depth):</b> <b>por</b> = reason (<i>Lo hice por ti</i>), means (<i>por teléfono</i>), approximate time/place (<i>por aquí, por la tarde</i>), per (<i>diez euros por persona</i>), agent of a passive; <b>para</b> = deadline (<i>para el viernes</i>), recipient, comparison (<i>Para ser tan joven, sabe mucho</i>), opinion (<i>Para mí, es fácil</i>), <i>estar para</i> = about to.</li>\n<li><b>Relatives:</b> <i>cuyo, cuya, cuyos, cuyas</i> (whose; agrees with the thing owned): <i>El hombre cuya casa vendimos.</i> <i>El cual / la cual / los cuales</i> after prepositions (formal): <i>La razón por la cual vine…</i></li>\n<li><b>Word order and emphasis:</b> topicalisation with pronoun: <i>A Juan lo vi ayer. El libro lo compré en Madrid.</i></li>\n<li><b>Verbs like gustar:</b> <i>encantar, interesar, molestar, parecer, doler, faltar, quedar, importar.</i> <i>Me duele la cabeza. Me falta tiempo. Te queda bien.</i></li>\n</ul>\n<div class=\"truco\"><b>Remember:</b> <i>Estoy aburrido</i> (I am bored) vs <i>Soy aburrido</i> (I am a boring person). Mixing them up changes the meaning!</div>",
"items": [
{
"t": "mc",
"q": "«He is clever.»",
"ops": [
"Tiene listo.",
"Es listo.",
"Hay listo.",
"Está listo."
],
"ok": 1,
"exp": "Ser listo = clever."
},
{
"t": "mc",
"q": "«Dinner is ready.»",
"ops": [
"La cena tiene lista.",
"La cena está lista.",
"La cena es lista.",
"La cena hay lista."
],
"ok": 1,
"exp": "Estar listo = ready."
},
{
"t": "mc",
"q": "«The film is boring.»",
"ops": [
"La película está aburrida.",
"La película tiene aburrida.",
"La película es aburrido.",
"La película es aburrida."
],
"ok": 3,
"exp": "Boring (characteristic) → ser."
},
{
"t": "mc",
"q": "«I am bored.»",
"ops": [
"Estoy aburriendo.",
"Tengo aburrido.",
"Estoy aburrido.",
"Soy aburrido."
],
"ok": 2,
"exp": "Bored → estar."
},
{
"t": "mc",
"q": "«He is ill.»",
"ops": [
"Tiene malo.",
"Es malo.",
"Hay malo.",
"Está malo."
],
"ok": 3,
"exp": "Estar malo = ill."
},
{
"t": "mc",
"q": "«She is a bad person.»",
"ops": [
"Hay mala.",
"Es mala.",
"Tiene mala.",
"Está mala."
],
"ok": 1,
"exp": "Ser malo = bad."
},
{
"t": "mc",
"q": "«This soup is delicious.»",
"ops": [
"Esta sopa hay rica.",
"Esta sopa tiene rica.",
"Esta sopa es rica.",
"Esta sopa está rica."
],
"ok": 3,
"exp": "Estar rico = delicious."
},
{
"t": "mc",
"q": "«He is rich.»",
"ops": [
"Tiene rico.",
"Es rico.",
"Hay rico.",
"Está rico."
],
"ok": 1,
"exp": "Ser rico = wealthy."
},
{
"t": "mc",
"q": "«The bananas are not ripe yet.»",
"ops": [
"Los plátanos hay verdes.",
"Los plátanos son verdes.",
"Los plátanos están verdes.",
"Los plátanos tienen verdes."
],
"ok": 2,
"exp": "Estar verde = unripe."
},
{
"t": "mc",
"q": "«The party is at my house.»",
"ops": [
"La fiesta tiene en mi casa.",
"La fiesta está en mi casa.",
"La fiesta hay en mi casa.",
"La fiesta es en mi casa."
],
"ok": 3,
"exp": "Events → ser."
},
{
"t": "mc",
"q": "«The door is closed.»",
"ops": [
"La puerta fue cerrada.",
"La puerta hay cerrada.",
"La puerta está cerrada.",
"La puerta es cerrada."
],
"ok": 2,
"exp": "Result → estar."
},
{
"t": "mc",
"q": "Lo hice ___ ti.",
"ops": [
"a",
"para",
"de",
"por"
],
"ok": 3,
"exp": "Reason → por."
},
{
"t": "mc",
"q": "Es un regalo ___ ti.",
"ops": [
"a",
"para",
"por",
"de"
],
"ok": 1,
"exp": "Recipient."
},
{
"t": "mc",
"q": "Necesito el informe ___ el viernes.",
"ops": [
"por",
"a",
"en",
"para"
],
"ok": 3,
"exp": "Deadline → para."
},
{
"t": "mc",
"q": "Hablamos ___ teléfono.",
"ops": [
"para",
"con",
"en",
"por"
],
"ok": 3,
"exp": "Means → por."
},
{
"t": "mc",
"q": "___ ser tan joven, sabe mucho.",
"ops": [
"Siendo",
"De",
"Para",
"Por"
],
"ok": 2,
"exp": "Comparison → para."
},
{
"t": "mc",
"q": "___ mí, es muy fácil.",
"ops": [
"En",
"Para",
"Por",
"De"
],
"ok": 1,
"exp": "Opinion → para."
},
{
"t": "mc",
"q": "Son diez euros ___ persona.",
"ops": [
"de",
"a",
"para",
"por"
],
"ok": 3,
"exp": "Per → por."
},
{
"t": "mc",
"q": "«The man whose house we sold…»",
"ops": [
"El hombre quien casa vendimos…",
"El hombre de que casa vendimos…",
"El hombre que su casa vendimos…",
"El hombre cuya casa vendimos…"
],
"ok": 3,
"exp": "Cuyo agrees with the thing owned."
},
{
"t": "mc",
"q": "La razón por ___ vine es importante.",
"ops": [
"lo cual",
"la cual",
"el cual",
"cual"
],
"ok": 1,
"exp": "La razón → la cual."
},
{
"t": "mc",
"q": "A Juan ___ vi ayer.",
"ops": [
"la",
"le",
"se",
"lo"
],
"ok": 3,
"exp": "Topicalisation with pronoun."
},
{
"t": "mc",
"q": "Me ___ la cabeza. (doler)",
"ops": [
"duelo",
"duelen",
"duele",
"dolo"
],
"ok": 2,
"exp": "Singular thing."
},
{
"t": "mc",
"q": "Me ___ los pies. (doler)",
"ops": [
"duelen",
"duele",
"dolen",
"duelo"
],
"ok": 0,
"exp": "Plural thing."
},
{
"t": "mc",
"q": "A ellos les ___ tiempo. (faltar)",
"ops": [
"falta",
"faltan",
"falto",
"faltamos"
],
"ok": 0,
"exp": "Singular subject."
},
{
"t": "mc",
"q": "Te ___ bien esa camisa. (quedar)",
"ops": [
"quedas",
"queda",
"quedo",
"quedan"
],
"ok": 1,
"exp": "Like gustar."
},
{
"t": "gap",
"q": "Mi hermano ___ muy callado hoy. (estar)",
"a": [
"está"
],
"exp": "Temporary."
},
{
"t": "gap",
"q": "Ella ___ muy callada; casi nunca habla. (ser)",
"a": [
"es"
],
"exp": "By nature."
},
{
"t": "gap",
"q": "Estos tomates ___ muy ricos. (estar)",
"a": [
"están"
],
"exp": "Delicious."
},
{
"t": "gap",
"q": "Lo compré ___ ti.",
"a": [
"para"
],
"exp": "For you."
},
{
"t": "gap",
"q": "Gracias ___ todo.",
"a": [
"por"
],
"exp": "Reason."
},
{
"t": "gap",
"q": "El libro ___ autor es famoso. (whose)",
"a": [
"cuyo"
],
"exp": "Cuyo."
},
{
"t": "gap",
"q": "Me ___ los libros de historia. (encantar)",
"a": [
"encantan"
],
"exp": "Plural."
},
{
"t": "gap",
"q": "A María le ___ las gafas. (quedar, bien)",
"a": [
"quedan"
],
"exp": "Plural."
},
{
"t": "gap",
"q": "La película ___ tan larga que nadie quiso verla. (ser)",
"a": [
"fue",
"era"
],
"exp": "Ser for the event."
}
]
});
