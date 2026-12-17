/* Gramática del curso de español para extranjeros (explicaciones en inglés). */
MODULO_ES({
"id": "es_b1_g1",
"nivel": "B1",
"destreza": "gramatica",
"orden": 10,
"titulo": "Grammar 1 · Future, conditional and present subjunctive",
"intro": "<h2>Plans, politeness and wishes</h2>\n<ul>\n<li><b>Future simple:</b> infinitive + <i>-é, -ás, -á, -emos, -éis, -án</i>: <i>hablaré, comerás, vivirá</i>. Irregular stems: <i>tendr-, podr-, sabr-, querr-, habr-, pondr-, saldr-, vendr-, dir-, har-</i>: <i>tendré, haré, diré</i>. It is also used for <b>probability</b>: <i>¿Dónde estará Ana? — Estará en casa.</i></li>\n<li><b>Conditional:</b> infinitive + <i>-ía, -ías, -ía, -íamos, -íais, -ían</i> (same irregular stems): <i>hablaría, tendría, haría</i>. For polite requests, advice and hypotheses: <i>¿Podrías ayudarme? Yo iría al médico. Me gustaría un café.</i></li>\n<li><b>Present subjunctive:</b> take the <i>yo</i> form of the present, drop -o, and swap the vowel: <b>-ar → -e</b>, <b>-er/-ir → -a</b>. <i>hablar → hable, hables, hable, hablemos, habléis, hablen; comer → coma, comas, coma, comamos, comáis, coman.</i> Irregular: <i>ser → sea, ir → vaya, estar → esté, saber → sepa, haber → haya, dar → dé</i>. Stem changes and “yo” irregularities carry over: <i>tengo → tenga, hago → haga, salgo → salga, pido → pida</i>.</li>\n<li><b>When to use it:</b> after expressions of <b>wish, influence, emotion, doubt</b>, when the subject changes: <i>Quiero que vengas. Espero que estés bien. Es importante que estudies. Dudo que sea verdad. Ojalá llueva.</i> If the subject is the same, use the infinitive: <i>Quiero venir.</i></li>\n<li><b>Indicative vs subjunctive:</b> certainty → indicative (<i>Creo que viene</i>); doubt/denial → subjunctive (<i>No creo que venga</i>).</li>\n</ul>\n<div class=\"truco\"><b>Quick test:</b> “I want him to come” has two subjects, so Spanish says <i>Quiero que él venga</i> — never “Quiero él venir”.</div>",
"items": [
{
"t": "mc",
"q": "Mañana ___ (yo) a Madrid. (ir)",
"ops": [
"iba",
"iré",
"fui",
"iría"
],
"ok": 1,
"exp": "Future simple: iré."
},
{
"t": "mc",
"q": "Ella ___ la verdad. (decir)",
"ops": [
"diga",
"dijo",
"dirá",
"decirá"
],
"ok": 2,
"exp": "Irregular stem: dir-."
},
{
"t": "mc",
"q": "Nosotros ___ una casa. (tener)",
"ops": [
"tendremos",
"tenemos",
"tendamos",
"teneremos"
],
"ok": 0,
"exp": "Irregular stem: tendr-."
},
{
"t": "mc",
"q": "¿Qué ___ (tú) mañana? (hacer)",
"ops": [
"hagas",
"harás",
"haceras",
"haces"
],
"ok": 1,
"exp": "Irregular stem: har-."
},
{
"t": "mc",
"q": "No ___ (ellos) venir. (poder)",
"ops": [
"podrán",
"poderán",
"podían",
"pueden"
],
"ok": 0,
"exp": "Irregular stem: podr-."
},
{
"t": "mc",
"q": "¿Dónde ___ Pedro? (probability) (estar)",
"ops": [
"estaría",
"estaba",
"estará",
"está"
],
"ok": 2,
"exp": "Future for present probability."
},
{
"t": "mc",
"q": "¿___ ayudarme? (tú, polite) (poder)",
"ops": [
"Puedes",
"Pudiste",
"Podrías",
"Puedas"
],
"ok": 2,
"exp": "Conditional for polite requests."
},
{
"t": "mc",
"q": "Me ___ un café, por favor. (gustar)",
"ops": [
"gusta",
"gustaba",
"gustará",
"gustaría"
],
"ok": 3,
"exp": "Me gustaría = I would like."
},
{
"t": "mc",
"q": "Yo en tu lugar ___ más. (estudiar)",
"ops": [
"estudie",
"estudiaré",
"estudiaba",
"estudiaría"
],
"ok": 3,
"exp": "Advice → conditional."
},
{
"t": "mc",
"q": "Subjunctive of «hablar» (que tú):",
"ops": [
"hablarás",
"hables",
"hablaras",
"hablas"
],
"ok": 1,
"exp": "-ar verbs take -e endings."
},
{
"t": "mc",
"q": "Subjunctive of «comer» (que yo):",
"ops": [
"como",
"comeré",
"coma",
"comiera"
],
"ok": 2,
"exp": "-er verbs take -a endings."
},
{
"t": "mc",
"q": "Subjunctive of «vivir» (que ellos):",
"ops": [
"vivieran",
"viven",
"vivirán",
"vivan"
],
"ok": 3,
"exp": "-ir → -an."
},
{
"t": "mc",
"q": "Subjunctive of «tener» (que tú):",
"ops": [
"tendrás",
"tienes",
"tengas",
"tuvieras"
],
"ok": 2,
"exp": "From tengo: tenga, tengas."
},
{
"t": "mc",
"q": "Subjunctive of «ser» (que él):",
"ops": [
"es",
"sea",
"será",
"fue"
],
"ok": 1,
"exp": "Irregular: sea."
},
{
"t": "mc",
"q": "Subjunctive of «ir» (que nosotros):",
"ops": [
"íbamos",
"iremos",
"vamos",
"vayamos"
],
"ok": 3,
"exp": "Irregular: vaya, vayamos."
},
{
"t": "mc",
"q": "Subjunctive of «estar» (que yo):",
"ops": [
"esté",
"estuviera",
"estoy",
"estaré"
],
"ok": 0,
"exp": "Irregular: esté."
},
{
"t": "mc",
"q": "Quiero que tú ___ conmigo. (venir)",
"ops": [
"vengas",
"vendrás",
"vinieras",
"vienes"
],
"ok": 0,
"exp": "Wish with a change of subject → subjunctive."
},
{
"t": "mc",
"q": "Espero que ___ bien. (tú, estar)",
"ops": [
"estés",
"estuvieras",
"estarás",
"estás"
],
"ok": 0,
"exp": "Hope + subjunctive."
},
{
"t": "mc",
"q": "Es importante que ellos ___. (estudiar)",
"ops": [
"estudiaran",
"estudien",
"estudian",
"estudiarán"
],
"ok": 1,
"exp": "Impersonal opinion + subjunctive."
},
{
"t": "mc",
"q": "Dudo que ella ___ la verdad. (saber)",
"ops": [
"sepa",
"supiera",
"sabe",
"sabrá"
],
"ok": 0,
"exp": "Doubt → subjunctive."
},
{
"t": "mc",
"q": "Creo que ella ___ la verdad. (saber)",
"ops": [
"sabe",
"supiera",
"sepa",
"sabría"
],
"ok": 0,
"exp": "Creer in affirmative → indicative."
},
{
"t": "mc",
"q": "No creo que ___ hoy. (llover)",
"ops": [
"llueve",
"llovía",
"llueva",
"lloverá"
],
"ok": 2,
"exp": "Negative opinion → subjunctive."
},
{
"t": "mc",
"q": "Quiero ___ a Madrid. (ir, mismo sujeto)",
"ops": [
"ir",
"yendo",
"que voy",
"que vaya"
],
"ok": 0,
"exp": "Same subject → infinitive."
},
{
"t": "mc",
"q": "Ojalá ___ buen tiempo mañana. (hacer)",
"ops": [
"hacía",
"hará",
"hace",
"haga"
],
"ok": 3,
"exp": "Ojalá + present subjunctive."
},
{
"t": "mc",
"q": "«I hope he comes.»",
"ops": [
"Espero que vendrá.",
"Espero que viene.",
"Espero que venga.",
"Espero venga."
],
"ok": 2,
"exp": "Esperar que + subjunctive."
},
{
"t": "mc",
"q": "«I want you to tell me.»",
"ops": [
"Quiero que me lo dices.",
"Quiero tú me digas.",
"Quiero que me lo digas.",
"Quiero decírtelo."
],
"ok": 2,
"exp": "Quiero que + subjunctive."
},
{
"t": "gap",
"q": "El próximo año ___ a España. (viajar, yo)",
"a": [
"viajaré"
],
"exp": "Future."
},
{
"t": "gap",
"q": "Ellos ___ la casa. (vender, futuro)",
"a": [
"venderán"
],
"exp": "Future."
},
{
"t": "gap",
"q": "Yo ___ salir ahora. (poder, condicional)",
"a": [
"podría"
],
"exp": "Conditional."
},
{
"t": "gap",
"q": "Nosotros ___ más dinero. (querer, condicional)",
"a": [
"querríamos"
],
"exp": "Querr-."
},
{
"t": "gap",
"q": "Quiero que tú ___ . (callarse)",
"a": [
"te calles"
],
"exp": "Subjunctive reflexive."
},
{
"t": "gap",
"q": "Es posible que ella ___ tarde. (llegar)",
"a": [
"llegue"
],
"exp": "-ar → -e with u."
},
{
"t": "gap",
"q": "Espero que vosotros ___ bien. (dormir)",
"a": [
"durmáis"
],
"exp": "o→ue + nosotros/vosotros: durmáis."
},
{
"t": "gap",
"q": "No quiero que ellos ___ solos. (ir)",
"a": [
"vayan"
],
"exp": "Vayan."
},
{
"t": "gap",
"q": "Ojalá ___ rico. (ser, yo)",
"a": [
"sea"
],
"exp": "Sea."
},
{
"t": "gap",
"q": "Dudo que él ___ aquí. (estar)",
"a": [
"esté"
],
"exp": "Esté."
}
]
});
MODULO_ES({
"id": "es_b1_g2",
"nivel": "B1",
"destreza": "gramatica",
"orden": 20,
"titulo": "Grammar 2 · More subjunctive, pluscuamperfecto, relatives and pronouns",
"intro": "<h2>Linking ideas</h2>\n<ul>\n<li><b>Subjunctive after emotions:</b> <i>Me alegra que vengas. Siento que no puedas. Me molesta que hagan ruido.</i></li>\n<li><b>Subjunctive after impersonal expressions of value:</b> <i>Es mejor que, es necesario que, es posible que, es raro que.</i> But certainty: <i>Es verdad que, es evidente que</i> + indicative.</li>\n<li><b>Subjunctive in time clauses about the future:</b> <i>cuando, en cuanto, hasta que, después de que, mientras</i> + present subjunctive when the action has not happened yet: <i>Cuando llegue, te llamo.</i> (Habit: <i>Cuando llego, te llamo.</i>)</li>\n<li><b>Pluscuamperfecto</b> = <i>había, habías, había, habíamos, habíais, habían</i> + participle: the past before another past. <i>Cuando llegué, ya habían salido.</i></li>\n<li><b>Pretérito perfecto vs indefinido:</b> unfinished time (<i>hoy, este año</i>) vs finished time (<i>ayer, el año pasado</i>). In Latin America, the indefinido is common for both.</li>\n<li><b>Relative pronouns:</b> <i>que</i> (the book that I read), <i>quien</i> (people), <i>donde</i> (the city where…), <i>lo que</i> (what), <i>el que / la que / los que / las que</i> (the one who). <i>La chica con la que hablé…</i></li>\n<li><b>Si-clauses (real):</b> <i>Si + present → present / future / imperative</i>: <i>Si llueve, me quedo en casa. Si tienes tiempo, llámame.</i></li>\n<li><b>Combined pronouns:</b> indirect + direct, order <b>le/les → se</b>: <i>Se lo dije. Me lo trajeron. ¿Te los envío?</i></li>\n</ul>\n<div class=\"truco\"><b>Remember:</b> never use the future or the conditional after <i>si</i> in a real condition: <i>Si tendré tiempo</i> is wrong; say <i>Si tengo tiempo</i>.</div>",
"items": [
{
"t": "mc",
"q": "Me alegra que ___ aquí. (estar, tú)",
"ops": [
"estés",
"estás",
"estabas",
"estarás"
],
"ok": 0,
"exp": "Emotion + subjunctive."
},
{
"t": "mc",
"q": "Siento que no ___ venir. (poder, ella)",
"ops": [
"podía",
"podrá",
"puede",
"pueda"
],
"ok": 3,
"exp": "Siento que + subjunctive."
},
{
"t": "mc",
"q": "Es mejor que nosotros ___ ahora. (salir)",
"ops": [
"salimos",
"salgamos",
"saldremos",
"salíamos"
],
"ok": 1,
"exp": "Es mejor que + subjunctive."
},
{
"t": "mc",
"q": "Es verdad que ellos ___ aquí. (vivir)",
"ops": [
"vivan",
"vivieron",
"viven",
"vivieran"
],
"ok": 2,
"exp": "Certainty → indicative."
},
{
"t": "mc",
"q": "Cuando ___ a casa, te llamo. (llegar, yo, futuro)",
"ops": [
"llegaré",
"llego",
"llegue",
"llegaba"
],
"ok": 2,
"exp": "Future time → subjunctive."
},
{
"t": "mc",
"q": "Siempre que ___ a casa, me ducho. (llegar, hábito)",
"ops": [
"llegaré",
"llego",
"llegara",
"llegue"
],
"ok": 1,
"exp": "Habit → indicative."
},
{
"t": "mc",
"q": "En cuanto ___ , avísame. (tú, saber)",
"ops": [
"sepas",
"sabrás",
"supieras",
"sabes"
],
"ok": 0,
"exp": "En cuanto + subjunctive."
},
{
"t": "mc",
"q": "Espera hasta que él ___ . (volver)",
"ops": [
"volvía",
"vuelva",
"volverá",
"vuelve"
],
"ok": 1,
"exp": "Hasta que + subjunctive."
},
{
"t": "mc",
"q": "Cuando llegué, ellos ya ___ . (salir)",
"ops": [
"habrán salido",
"habían salido",
"han salido",
"salieron"
],
"ok": 1,
"exp": "Past before past → pluscuamperfecto."
},
{
"t": "mc",
"q": "Yo no ___ nunca ese libro antes. (leer)",
"ops": [
"había leído",
"leí",
"leía",
"he leído"
],
"ok": 0,
"exp": "Habías leído."
},
{
"t": "mc",
"q": "Nosotros ya ___ cuando llamaste. (comer)",
"ops": [
"comimos",
"hemos comido",
"habíamos comido",
"comíamos"
],
"ok": 2,
"exp": "Past before a past."
},
{
"t": "mc",
"q": "Participle of «poner»:",
"ops": [
"poneído",
"puesto",
"ponido",
"pueso"
],
"ok": 1,
"exp": "Puesto."
},
{
"t": "mc",
"q": "El libro ___ te dije es bueno.",
"ops": [
"donde",
"cual",
"quien",
"que"
],
"ok": 3,
"exp": "Que for things."
},
{
"t": "mc",
"q": "La chica con ___ hablé es mi vecina.",
"ops": [
"lo que",
"que",
"donde",
"la que"
],
"ok": 3,
"exp": "Preposition + article + que."
},
{
"t": "mc",
"q": "La ciudad ___ nací es bonita.",
"ops": [
"quien",
"donde",
"lo que",
"que"
],
"ok": 1,
"exp": "Place → donde."
},
{
"t": "mc",
"q": "Eso es ___ necesito.",
"ops": [
"el que",
"lo que",
"donde",
"que"
],
"ok": 1,
"exp": "Lo que = what."
},
{
"t": "mc",
"q": "Si ___ , me quedo en casa. (llover)",
"ops": [
"lloviera",
"lloverá",
"lloviese",
"llueve"
],
"ok": 3,
"exp": "Si + present."
},
{
"t": "mc",
"q": "Si ___ tiempo, te ayudo. (tener, yo)",
"ops": [
"tengo",
"tendré",
"tuviera",
"tendría"
],
"ok": 0,
"exp": "Si + present."
},
{
"t": "mc",
"q": "Dile la verdad. →",
"ops": [
"Díselo.",
"Dile lo.",
"Dilelo.",
"Se lo di."
],
"ok": 0,
"exp": "Le + lo → se lo; attached to the imperative with an accent."
},
{
"t": "mc",
"q": "¿Me das el libro? — Sí, ___ doy.",
"ops": [
"se te",
"lo te",
"te lo",
"me lo"
],
"ok": 2,
"exp": "Indirect before direct: te lo."
},
{
"t": "mc",
"q": "Les di el regalo →",
"ops": [
"Les lo di.",
"Les se lo di.",
"Se lo di.",
"Lo les di."
],
"ok": 2,
"exp": "Les + lo → se lo."
},
{
"t": "mc",
"q": "«I told it to her.»",
"ops": [
"Se lo dije.",
"Dije se lo.",
"Le lo dije.",
"Lo le dije."
],
"ok": 0,
"exp": "Le + lo → se lo."
},
{
"t": "mc",
"q": "Es raro que ellos no ___ . (venir)",
"ops": [
"vinieron",
"vengan",
"vendrán",
"vienen"
],
"ok": 1,
"exp": "Value judgement → subjunctive."
},
{
"t": "mc",
"q": "Me molesta que ___ ruido. (hacer, ellos)",
"ops": [
"harán",
"hagan",
"hacen",
"hicieron"
],
"ok": 1,
"exp": "Emotion → subjunctive."
},
{
"t": "mc",
"q": "Es evidente que ella ___ razón. (tener)",
"ops": [
"tuviera",
"tiene",
"tendrá",
"tenga"
],
"ok": 1,
"exp": "Certainty → indicative."
},
{
"t": "gap",
"q": "Cuando ___ a Madrid, te llamo. (ir, yo, futuro)",
"a": [
"vaya"
],
"exp": "Subjunctive."
},
{
"t": "gap",
"q": "Me alegra que tú ___ aquí. (estar)",
"a": [
"estés"
],
"exp": "Emotion."
},
{
"t": "gap",
"q": "Ellos ya ___ cuando llegué. (cenar)",
"a": [
"habían cenado"
],
"exp": "Pluscuamperfecto."
},
{
"t": "gap",
"q": "Yo no lo ___ visto antes. (haber)",
"a": [
"había"
],
"exp": "Había visto."
},
{
"t": "gap",
"q": "Si ___ sol, vamos a la playa. (hacer)",
"a": [
"hace"
],
"exp": "Si + present."
},
{
"t": "gap",
"q": "Es el hombre con ___ trabajo. (relative, quien)",
"a": [
"quien"
],
"exp": "Con quien."
},
{
"t": "gap",
"q": "¿___ te dijo? — Nada importante. (lo que)",
"a": [
"lo que"
],
"exp": "Lo que."
},
{
"t": "gap",
"q": "Se ___ dije ayer. (a ella, lo)",
"a": [
"lo"
],
"exp": "Se lo."
},
{
"t": "gap",
"q": "Es necesario que tú ___ más. (leer)",
"a": [
"leas"
],
"exp": "Leer → leas."
},
{
"t": "gap",
"q": "En cuanto ella ___ , empezamos. (llegar)",
"a": [
"llegue"
],
"exp": "En cuanto + subj."
}
]
});
MODULO_ES({
"id": "es_b1_g3",
"nivel": "B1",
"destreza": "gramatica",
"orden": 30,
"titulo": "Grammar 3 · Passive, reported speech and verbal periphrases",
"intro": "<h2>Structure and nuance</h2>\n<ul>\n<li><b>Passive with ser:</b> <i>ser + participle (+ por)</i>: <i>El libro fue escrito por Cervantes. La casa fue construida en 1950.</i> The participle agrees with the subject. It is formal; Spanish prefers the active voice.</li>\n<li><b>Passive reflexive (se):</b> very common: <i>Se habla español aquí. Se venden coches. Se necesitan camareros.</i> The verb agrees with the thing: <i>se vende / se venden</i>.</li>\n<li><b>Impersonal se:</b> <i>En España se come tarde. Se vive bien aquí.</i></li>\n<li><b>Reported speech:</b> when the main verb is present, nothing changes: <i>Dice que viene.</i> When it is past, verbs move back: <i>Dijo que venía / que vendría / que había venido.</i> Questions: <i>Me preguntó si tenía hambre. Me preguntó dónde vivía.</i> Commands: <i>Me dijo que me callara / que no hablara.</i></li>\n<li><b>Perífrasis:</b>\n <ul><li><i>tener que + inf</i> (obligation): <i>Tengo que irme.</i> · <i>hay que + inf</i> (impersonal): <i>Hay que estudiar.</i></li>\n <li><i>acabar de + inf</i> (just did): <i>Acabo de llegar.</i> · <i>volver a + inf</i> (again): <i>Volví a llamar.</i></li>\n <li><i>seguir + gerund</i> (still): <i>Sigo trabajando.</i> · <i>llevar + gerund</i> (for a time): <i>Llevo dos años estudiando.</i></li>\n <li><i>ponerse a + inf</i> (start): <i>Se puso a llover.</i> · <i>dejar de + inf</i> (stop): <i>Dejé de fumar.</i></li></ul></li>\n</ul>\n<div class=\"truco\"><b>Careful:</b> <i>Se venden coches</i> (cars are sold), not “se vende coches”: the verb is plural because the cars are plural.</div>",
"items": [
{
"t": "mc",
"q": "«The book was written by Cervantes.»",
"ops": [
"El libro fue escribir por Cervantes.",
"El libro estaba escrito por Cervantes.",
"El libro fue escrito por Cervantes.",
"El libro es escribido por Cervantes."
],
"ok": 2,
"exp": "Ser + participle + por."
},
{
"t": "mc",
"q": "«The houses were built in 1950.»",
"ops": [
"Las casas fue construido en 1950.",
"Las casas son construyendo en 1950.",
"Las casas fueron construidas en 1950.",
"Las casas fueron construido en 1950."
],
"ok": 2,
"exp": "Participle agrees: construidas."
},
{
"t": "mc",
"q": "«Spanish is spoken here.»",
"ops": [
"Aquí se habla español.",
"Aquí es hablado español.",
"Aquí se hablan español.",
"Aquí hablamos se español."
],
"ok": 0,
"exp": "Se + singular verb."
},
{
"t": "mc",
"q": "«Cars for sale.»",
"ops": [
"Se venden coches.",
"Se vender coches.",
"Se vendemos coches.",
"Se vende coches."
],
"ok": 0,
"exp": "Plural thing → plural verb."
},
{
"t": "mc",
"q": "«Waiters wanted.»",
"ops": [
"Se necesito camareros.",
"Se necesita camareros.",
"Se necesitan camareros.",
"Se necesitar camareros."
],
"ok": 2,
"exp": "Plural."
},
{
"t": "mc",
"q": "«In Spain, people eat late.»",
"ops": [
"En España come se tarde.",
"En España es comido tarde.",
"En España se come tarde.",
"En España se comen tarde."
],
"ok": 2,
"exp": "Impersonal se."
},
{
"t": "mc",
"q": "Él dice: «Tengo hambre». → Él dijo que ___ hambre.",
"ops": [
"tiene",
"tendrá",
"tuvo",
"tenía"
],
"ok": 3,
"exp": "Reported speech in the past: presente → imperfecto."
},
{
"t": "mc",
"q": "Ella dijo: «Viviré aquí». → Dijo que ___ allí.",
"ops": [
"viviría",
"viviera",
"vivirá",
"vivía"
],
"ok": 0,
"exp": "Future → conditional."
},
{
"t": "mc",
"q": "Dijo: «He terminado». → Dijo que ___ terminado.",
"ops": [
"haya",
"ha",
"había",
"hubo"
],
"ok": 2,
"exp": "Perfecto → pluscuamperfecto."
},
{
"t": "mc",
"q": "Pregunté: «¿Dónde vives?» → Pregunté dónde ___ .",
"ops": [
"vivía",
"vivo",
"vivió",
"vivirá"
],
"ok": 0,
"exp": "Backshift."
},
{
"t": "mc",
"q": "Pregunté: «¿Tienes hambre?» → Pregunté ___ tenía hambre.",
"ops": [
"si",
"cuando",
"como",
"que"
],
"ok": 0,
"exp": "Yes/no question → si."
},
{
"t": "mc",
"q": "Me dijo: «Cállate». → Me dijo que ___ .",
"ops": [
"me callo",
"me callara",
"callarme",
"me callaré"
],
"ok": 1,
"exp": "Command → subjunctive."
},
{
"t": "mc",
"q": "«I have to leave.»",
"ops": [
"Tengo irme.",
"Hay que irme.",
"Tengo de irme.",
"Tengo que irme."
],
"ok": 3,
"exp": "Tener que."
},
{
"t": "mc",
"q": "«One must study.»",
"ops": [
"Hay estudiar.",
"Hay que estudiar.",
"Tiene que estudiar.",
"Es que estudiar."
],
"ok": 1,
"exp": "Impersonal obligation."
},
{
"t": "mc",
"q": "«I have just arrived.»",
"ops": [
"Acabo llegar.",
"Acabé de llegar.",
"Termino de llegar.",
"Acabo de llegar."
],
"ok": 3,
"exp": "Acabar de + inf."
},
{
"t": "mc",
"q": "«She called again.»",
"ops": [
"Otra vez llamó ella a.",
"Volvió a llamar.",
"Regresó a llamar.",
"Volvió llamar."
],
"ok": 1,
"exp": "Volver a + inf."
},
{
"t": "mc",
"q": "«I am still working.»",
"ops": [
"Todavía trabajar.",
"Sigo trabajar.",
"Continúo a trabajar.",
"Sigo trabajando."
],
"ok": 3,
"exp": "Seguir + gerund."
},
{
"t": "mc",
"q": "«I have been studying Spanish for two years.»",
"ops": [
"Llevo dos años estudiando español.",
"Llevo dos años estudiar español.",
"Tengo dos años estudiando español.",
"Hago dos años estudiando español."
],
"ok": 0,
"exp": "Llevar + time + gerund."
},
{
"t": "mc",
"q": "«It started to rain.»",
"ops": [
"Se puso llover.",
"Empezó de llover.",
"Puso a llover.",
"Se puso a llover."
],
"ok": 3,
"exp": "Ponerse a + inf."
},
{
"t": "mc",
"q": "«I stopped smoking.»",
"ops": [
"Paré fumar.",
"Dejé fumar.",
"Dejé a fumar.",
"Dejé de fumar."
],
"ok": 3,
"exp": "Dejar de + inf."
},
{
"t": "mc",
"q": "«This door is locked.» (result)",
"ops": [
"Esta puerta se cierra.",
"Esta puerta es cerrada.",
"Esta puerta fue cerrada.",
"Esta puerta está cerrada."
],
"ok": 3,
"exp": "Estar + participle = resulting state."
},
{
"t": "gap",
"q": "Esta casa fue ___ en 1900. (construir)",
"a": [
"construida"
],
"exp": "Agrees with casa."
},
{
"t": "gap",
"q": "Se ___ pisos. (alquilar, plural)",
"a": [
"alquilan"
],
"exp": "Plural."
},
{
"t": "gap",
"q": "Aquí no se ___ fumar. (poder)",
"a": [
"puede"
],
"exp": "Singular: se puede fumar."
},
{
"t": "gap",
"q": "Me dijo que ___ cansado. (estar)",
"a": [
"estaba"
],
"exp": "Backshift."
},
{
"t": "gap",
"q": "Ella dijo que ___ mañana. (venir, futuro)",
"a": [
"vendría"
],
"exp": "Conditional."
},
{
"t": "gap",
"q": "Me preguntó ___ quería café. (yes/no)",
"a": [
"si"
],
"exp": "Si."
},
{
"t": "gap",
"q": "___ que estudiar mucho. (hay / tengo)",
"a": [
"hay"
],
"exp": "Impersonal."
},
{
"t": "gap",
"q": "Acabo ___ llegar.",
"a": [
"de"
],
"exp": "Acabar de."
},
{
"t": "gap",
"q": "Sigo ___ en Madrid. (vivir)",
"a": [
"viviendo"
],
"exp": "Seguir + gerund."
},
{
"t": "gap",
"q": "Llevo tres meses ___ inglés. (estudiar)",
"a": [
"estudiando"
],
"exp": "Llevar + gerund."
},
{
"t": "gap",
"q": "Dejó ___ beber.",
"a": [
"de"
],
"exp": "Dejar de."
},
{
"t": "gap",
"q": "Ellos volvieron ___ casarse.",
"a": [
"a"
],
"exp": "Volver a."
}
]
});
