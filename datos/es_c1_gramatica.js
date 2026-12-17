/* Gramática del curso de español para extranjeros (explicaciones en inglés). */
MODULO_ES({
"id": "es_c1_g1",
"nivel": "C1",
"destreza": "gramatica",
"orden": 10,
"titulo": "Grammar 1 · Compound subjunctive, mixed conditionals and concession",
"intro": "<h2>Precision with hypotheses</h2>\n<ul>\n<li><b>Perfect subjunctive</b> (<i>haya + participle</i>): <i>Espero que hayas dormido bien. Dudo que lo hayan terminado.</i></li>\n<li><b>Pluperfect subjunctive</b> (<i>hubiera / hubiese + participle</i>): <i>Me habría gustado que hubieras venido. No creía que hubiera pasado.</i></li>\n<li><b>Conditional perfect</b> (<i>habría + participle</i>): <i>Habría comprado la casa, pero era cara.</i></li>\n<li><b>Mixed conditionals:</b> past condition → present result: <i>Si hubiera estudiado medicina, ahora sería médico.</i> Present condition → past result: <i>Si fuera más prudente, no habría tenido ese accidente.</i></li>\n<li><b>Conditions without “si”:</b> <b>de + infinitive</b>: <i>De haberlo sabido, no habría venido</i> (= si lo hubiera sabido). <i>De llover, suspenderían el partido.</i> <b>Como + subjunctive</b> (a warning): <i>Como llegues tarde, no entras.</i> <b>Con que / siempre que / a condición de que</b>.</li>\n<li><b>Concession with subjunctive:</b> <i>por mucho / más que + subj</i> (no matter how much): <i>Por mucho que insistas, no iré. Por muy cansado que esté, trabaja.</i> <i>Aunque</i> + subjunctive for hypothetical; <i>si bien</i> + indicative (formal: <i>Si bien es cierto…</i>).</li>\n<li><b>Indefinites with subjunctive:</b> <i>cualquiera que sea, dondequiera que vayas, quienquiera que llame, comoquiera que sea, lo que sea.</i></li>\n<li><b>Sequence of tenses:</b> main verb in present/future/imperative → present or perfect subjunctive; main verb in a past tense or conditional → imperfect or pluperfect subjunctive.</li>\n</ul>\n<div class=\"truco\"><b>Careful:</b> <i>Si hubiera sabido</i> and <i>De haber sabido</i> mean the same thing, but never combine them: <i>Si de haber sabido</i> is wrong.</div>",
"items": [
{
"t": "mc",
"q": "Espero que ___ bien. (dormir, tú; perfect)",
"ops": [
"hubieras dormido",
"habías dormido",
"hayas dormido",
"has dormido"
],
"ok": 2,
"exp": "Perfect subjunctive: haya + participle."
},
{
"t": "mc",
"q": "Dudo que lo ___ terminado. (ellos)",
"ops": [
"han",
"hayan",
"habían",
"hubieran"
],
"ok": 1,
"exp": "Dudo que + haya/hayan."
},
{
"t": "mc",
"q": "Me alegro de que ___ venido. (tú)",
"ops": [
"habías",
"hubieras",
"has",
"hayas"
],
"ok": 3,
"exp": "Present main verb → perfect subjunctive."
},
{
"t": "mc",
"q": "Me habría gustado que ___ venido. (tú)",
"ops": [
"hubieras",
"hayas",
"habías",
"has"
],
"ok": 0,
"exp": "Conditional perfect → pluperfect subjunctive."
},
{
"t": "mc",
"q": "No creía que ___ pasado. (ello)",
"ops": [
"había",
"hubiera",
"haya",
"ha"
],
"ok": 1,
"exp": "Past main verb → pluperfect subjunctive."
},
{
"t": "mc",
"q": "Si hubiera estudiado medicina, ahora ___ médico. (yo)",
"ops": [
"soy",
"fuera",
"sería",
"habría sido"
],
"ok": 2,
"exp": "Mixed conditional: past condition, present result."
},
{
"t": "mc",
"q": "Si fuera más prudente, no ___ ese accidente. (yo)",
"ops": [
"habría tenido",
"tendría",
"tuve",
"tuviera"
],
"ok": 0,
"exp": "Present condition, past result."
},
{
"t": "mc",
"q": "De ___ lo sabido, no habría venido.",
"ops": [
"lo haber",
"haber lo",
"haberlo",
"habiéndolo"
],
"ok": 2,
"exp": "De + haber + participle with attached pronoun."
},
{
"t": "mc",
"q": "De ___ , suspenderían el partido. (llover)",
"ops": [
"lloviera",
"llover",
"llueve",
"llueva"
],
"ok": 1,
"exp": "De + infinitive = if."
},
{
"t": "mc",
"q": "Como ___ tarde, no entras. (llegar, tú)",
"ops": [
"llegas",
"llegues",
"llegabas",
"llegarás"
],
"ok": 1,
"exp": "Como + subjunctive = warning."
},
{
"t": "mc",
"q": "Por mucho que ___ , no iré. (insistir, tú)",
"ops": [
"insistías",
"insistas",
"insistes",
"insistirás"
],
"ok": 1,
"exp": "Por mucho que + subjunctive."
},
{
"t": "mc",
"q": "Por muy cansado que ___ , trabaja. (estar, él)",
"ops": [
"estaba",
"esté",
"estará",
"está"
],
"ok": 1,
"exp": "Por muy … que + subjunctive."
},
{
"t": "mc",
"q": "Dondequiera que ___ , te encontraré. (ir, tú)",
"ops": [
"ibas",
"irás",
"vayas",
"vas"
],
"ok": 2,
"exp": "Dondequiera que + subjunctive."
},
{
"t": "mc",
"q": "Cualquiera que ___ la causa, hay que actuar. (ser)",
"ops": [
"es",
"sea",
"fue",
"será"
],
"ok": 1,
"exp": "Cualquiera que + subjunctive."
},
{
"t": "mc",
"q": "Si bien ___ cierto, hay excepciones. (ser)",
"ops": [
"sea",
"fuera",
"será",
"es"
],
"ok": 3,
"exp": "Si bien + indicative (formal concession)."
},
{
"t": "mc",
"q": "Habría comprado la casa, ___ era cara.",
"ops": [
"porque",
"aunque",
"si",
"pero"
],
"ok": 3,
"exp": "Contrast."
},
{
"t": "mc",
"q": "«If I had known, I would have told you.»",
"ops": [
"Si de haberlo sabido, te lo habría dicho.",
"Si lo habría sabido, te lo habría dicho.",
"De haberlo sabido, te lo habría dicho.",
"De lo haber sabido, te lo diría."
],
"ok": 2,
"exp": "De + haber + participle."
},
{
"t": "mc",
"q": "«Even if you begged, I wouldn't go.»",
"ops": [
"Aunque me lo rogarás, no iría.",
"Aunque me lo ruegues, no habría ido.",
"Aunque me lo ruegas, no iría.",
"Aunque me lo rogaras, no iría."
],
"ok": 3,
"exp": "Aunque + imperfect subjunctive + conditional."
},
{
"t": "mc",
"q": "«I wish you had told me.»",
"ops": [
"Ojalá me lo hubieras dicho.",
"Ojalá me lo dijiste.",
"Ojalá me lo has dicho.",
"Ojalá me lo habrías dicho."
],
"ok": 0,
"exp": "Unreal past wish."
},
{
"t": "mc",
"q": "«She acted as if she hadn't seen me.»",
"ops": [
"Actuó como si no me hubiera visto.",
"Actuó como si no me haya visto.",
"Actuó como si no me vio.",
"Actuó como si no me ve."
],
"ok": 0,
"exp": "Como si + pluperfect subjunctive."
},
{
"t": "mc",
"q": "«Whoever calls, I'm not in.»",
"ops": [
"Quien llama, no estoy.",
"Quienquiera que llame, no estoy.",
"Quienquiera llama, no estoy.",
"Quien que llame, no estoy."
],
"ok": 1,
"exp": "Quienquiera que + subjunctive."
},
{
"t": "mc",
"q": "Sequence of tenses: Quería que (tú) ___ conmigo.",
"ops": [
"vendrás",
"vengas",
"vinieras",
"hayas venido"
],
"ok": 2,
"exp": "Past main verb → imperfect subjunctive."
},
{
"t": "mc",
"q": "Sequence of tenses: Pide que (nosotros) ___ pronto.",
"ops": [
"llegamos",
"llegaremos",
"lleguemos",
"lleguáramos"
],
"ok": 2,
"exp": "Present main verb → present subjunctive."
},
{
"t": "gap",
"q": "Espero que ya ___ llegado. (ellos)",
"a": [
"hayan"
],
"exp": "Perfect subjunctive."
},
{
"t": "gap",
"q": "Si ___ más dinero, ahora sería feliz. (tener, yo; pasado irreal)",
"a": [
"hubiera tenido",
"hubiese tenido"
],
"exp": "Pluperfect subjunctive."
},
{
"t": "gap",
"q": "De ___ sabido, habría venido. (haber)",
"a": [
"haber"
],
"exp": "De haber + participle."
},
{
"t": "gap",
"q": "Por más que ___ , nunca aprenderá. (estudiar, él)",
"a": [
"estudie"
],
"exp": "Por más que + subj."
},
{
"t": "gap",
"q": "Habría sido mejor que ___ callado. (callarse, tú)",
"a": [
"te hubieras",
"te hubiese"
],
"exp": "Pluperfect subjunctive."
},
{
"t": "gap",
"q": "Dondequiera que ___ , llevo mi cámara. (ir, yo)",
"a": [
"vaya"
],
"exp": "Dondequiera que + subj."
},
{
"t": "gap",
"q": "Como ___ tarde otra vez, te despediré. (llegar, tú)",
"a": [
"llegues"
],
"exp": "Como + subj."
},
{
"t": "gap",
"q": "Cualquiera que ___ su decisión, la respetaremos. (ser)",
"a": [
"sea"
],
"exp": "Cualquiera que + subj."
}
]
});
MODULO_ES({
"id": "es_c1_g2",
"nivel": "C1",
"destreza": "gramatica",
"orden": 20,
"titulo": "Grammar 2 · Lo, se, pronouns, gerund and emphatic structures",
"intro": "<h2>Style and register</h2>\n<ul>\n<li><b>Lo + adjective / adverb / participle:</b> <i>lo bueno, lo mejor, lo importante, lo difícil que es, lo bien que cantas, lo dicho</i>. <i>Lo que me gusta es…</i></li>\n<li><b>Valores de “se”:</b> reflexive (<i>se lava</i>), reciprocal (<i>se quieren</i>), passive (<i>se venden</i>), impersonal (<i>se dice que</i>), accidental / unintentional (<i>Se me cayó el vaso</i>), intensifying (<i>se comió todo</i>), and <i>le/les → se</i> (<i>se lo di</i>).</li>\n<li><b>“Se me” constructions</b> show something happened to you: <i>Se me olvidó, se me ha roto, se nos acabó, se le perdieron las llaves.</i></li>\n<li><b>Leísmo, laísmo, loísmo:</b> <i>le</i> for a male person as direct object (<i>Le vi</i>) is accepted in Spain; <i>la</i> for “to her” (<i>La dije</i>) and <i>lo</i> for “to him” are considered mistakes. Say <i>Le dije</i>.</li>\n<li><b>Gerund:</b> manner and simultaneity (<i>Salió corriendo</i>), cause (<i>Sabiendo que era tarde, se fue</i>), condition (<i>Practicando, mejorarás</i>). Not as an adjective: <i>una caja que contiene…</i>, never “una caja conteniendo”.</li>\n<li><b>Infinitive clauses:</b> <i>al + inf</i> (when/on doing): <i>Al llegar, llamé.</i> <i>de + inf</i> (if), <i>con + inf</i> (even if/although): <i>Con ser tan listo, no lo vio.</i> <i>sin + inf</i>.</li>\n<li><b>Cleft sentences:</b> <i>Fue ayer cuando lo vi. Es aquí donde nací. Es por eso por lo que vine. Lo que pasa es que…</i> <i>Fue Juan quien lo dijo.</i></li>\n<li><b>Intensifiers:</b> <i>tan … que, tanto … que, de tal modo que, hasta el punto de que.</i></li>\n</ul>\n<div class=\"truco\"><b>Remember:</b> <i>Se me olvidó</i> (it slipped my mind) is more natural than <i>Olvidé</i> for accidents; it removes blame from the speaker.</div>",
"items": [
{
"t": "mc",
"q": "«The best thing is to wait.»",
"ops": [
"Lo más bueno es esperar.",
"Lo mejor es esperar.",
"El mejor es esperar.",
"La mejor es esperar."
],
"ok": 1,
"exp": "Lo + mejor."
},
{
"t": "mc",
"q": "«How difficult it is!»",
"ops": [
"¡Lo difícil que es!",
"¡Lo difícil es que!",
"¡Cuán difícil que es!",
"¡Qué difícil es lo!"
],
"ok": 0,
"exp": "Lo + adjective + que."
},
{
"t": "mc",
"q": "«I don't know how well she sings.»",
"ops": [
"No sé cuánto bien canta.",
"No sé lo que bien canta.",
"No sé lo bien que canta.",
"No sé lo bueno que canta."
],
"ok": 2,
"exp": "Lo + adverb + que."
},
{
"t": "mc",
"q": "«I forgot the keys.» (accident)",
"ops": [
"Me olvidó las llaves.",
"Se olvidaron las llaves me.",
"Se me olvidaron las llaves.",
"Olvidé las llaves me."
],
"ok": 2,
"exp": "Se me + verb agrees with the thing."
},
{
"t": "mc",
"q": "«The glass fell from his hand.»",
"ops": [
"El vaso cayó le.",
"Se cayó él el vaso.",
"Se le cayó el vaso.",
"Le cayó el vaso."
],
"ok": 2,
"exp": "Se le cayó."
},
{
"t": "mc",
"q": "«We ran out of bread.»",
"ops": [
"Se nos acabó el pan.",
"Se acabamos el pan.",
"Acabamos se el pan.",
"Nos acabó el pan."
],
"ok": 0,
"exp": "Se nos acabó."
},
{
"t": "mc",
"q": "«I told her.» (correct standard)",
"ops": [
"Se dije.",
"Lo dije.",
"Le dije.",
"La dije."
],
"ok": 2,
"exp": "Indirect object → le."
},
{
"t": "mc",
"q": "«He left running.»",
"ops": [
"Salió a correr.",
"Salió corriendo se.",
"Salió corriendo.",
"Salió corrió."
],
"ok": 2,
"exp": "Gerund of manner."
},
{
"t": "mc",
"q": "«A box containing books»",
"ops": [
"Una caja que conteniendo libros.",
"Una caja que contiene libros.",
"Una caja conteniendo libros.",
"Una caja contener libros."
],
"ok": 1,
"exp": "Gerund cannot modify a noun this way."
},
{
"t": "mc",
"q": "«On arriving, I called.»",
"ops": [
"En llegar, llamé.",
"Al llegar, llamé.",
"Al llegado, llamé.",
"Llegando al, llamé."
],
"ok": 1,
"exp": "Al + infinitive."
},
{
"t": "mc",
"q": "«Without saying goodbye, he left.»",
"ops": [
"Sin despidiéndose, se fue.",
"Sin despedirse él, fue.",
"Sin se despidió, se fue.",
"Sin despedirse, se fue."
],
"ok": 3,
"exp": "Sin + infinitive."
},
{
"t": "mc",
"q": "«It was yesterday when I saw him.»",
"ops": [
"Era ayer que lo vi.",
"Fue ayer que lo vi.",
"Ayer fue cuando lo vió.",
"Fue ayer cuando lo vi."
],
"ok": 3,
"exp": "Cleft with cuando."
},
{
"t": "mc",
"q": "«It's here where I was born.»",
"ops": [
"Es aquí lo que nací.",
"Es aquí que nací.",
"Aquí es donde nacía.",
"Es aquí donde nací."
],
"ok": 3,
"exp": "Cleft with donde."
},
{
"t": "mc",
"q": "«It was Juan who said it.»",
"ops": [
"Fue Juan lo que dijo.",
"Fue Juan quien lo dijo.",
"Fue Juan cual lo dijo.",
"Fue Juan que lo dijo."
],
"ok": 1,
"exp": "Quien in clefts about people."
},
{
"t": "mc",
"q": "«The thing is that I'm tired.»",
"ops": [
"Lo que pasa que estoy cansado.",
"El que pasa es que estoy cansado.",
"Lo que pasa es que estoy cansado.",
"Lo pasa es que estoy cansado."
],
"ok": 2,
"exp": "Lo que pasa es que."
},
{
"t": "mc",
"q": "Era tan tarde ___ nadie quedaba.",
"ops": [
"como",
"cual",
"si",
"que"
],
"ok": 3,
"exp": "Tan … que."
},
{
"t": "mc",
"q": "Estudió tanto ___ se puso enfermo.",
"ops": [
"por",
"que",
"como",
"cuanto"
],
"ok": 1,
"exp": "Tanto … que."
},
{
"t": "mc",
"q": "Con ___ tan listo, no lo vio. (ser)",
"ops": [
"es",
"sea",
"ser",
"siendo"
],
"ok": 2,
"exp": "Con + inf = although."
},
{
"t": "mc",
"q": "Practicando ___ mejorarás.",
"ops": [
"mucha",
"muchos",
"mucho",
"muy"
],
"ok": 2,
"exp": "Gerund of condition + adverb mucho."
},
{
"t": "mc",
"q": "Se ___ los libros. (vender; \"the books are sold\")",
"ops": [
"venden",
"vendió",
"vende",
"vendían"
],
"ok": 0,
"exp": "Passive se agrees with the books."
},
{
"t": "mc",
"q": "Se ___ que vendrá mañana. (decir)",
"ops": [
"diga",
"dijo",
"dicen",
"dice"
],
"ok": 3,
"exp": "Impersonal se + singular."
},
{
"t": "mc",
"q": "Se ___ comió toda la tarta.",
"ops": [
"le",
"me",
"se",
"lo"
],
"ok": 2,
"exp": "Intensifying se."
},
{
"t": "mc",
"q": "Los dos ___ quieren mucho.",
"ops": [
"le",
"les",
"se",
"los"
],
"ok": 2,
"exp": "Reciprocal se."
},
{
"t": "gap",
"q": "___ importante es que lo entiendas. (the)",
"a": [
"Lo"
],
"exp": "Lo + adjective."
},
{
"t": "gap",
"q": "Se me ___ el móvil. (romper)",
"a": [
"rompió"
],
"exp": "Se me rompió."
},
{
"t": "gap",
"q": "Se les ___ las llaves. (perder)",
"a": [
"perdieron"
],
"exp": "Plural subject."
},
{
"t": "gap",
"q": "___ llegar, te llamo. (when)",
"a": [
"Al"
],
"exp": "Al + infinitive."
},
{
"t": "gap",
"q": "Lo ___ pasa es que no tengo tiempo.",
"a": [
"que"
],
"exp": "Lo que pasa es que."
},
{
"t": "gap",
"q": "___ sabiendo la verdad, no dijo nada. (even though)",
"a": [
"Aun"
],
"exp": "Aun + gerund = even though."
}
]
});
MODULO_ES({
"id": "es_c1_g3",
"nivel": "C1",
"destreza": "gramatica",
"orden": 30,
"titulo": "Use of Spanish · Word formation, collocations and transformations",
"intro": "<h2>Cloze and transformation tasks</h2>\n<ul>\n<li><b>Prefixes:</b> <i>des-</i> (opposite: <i>hacer → deshacer</i>), <i>in- / im- / i-</i> (negation: <i>posible → imposible, legal → ilegal</i>), <i>re-</i> (again: <i>construir → reconstruir</i>), <i>sobre-</i> (over: <i>sobrevalorar</i>), <i>sub-</i> (under), <i>anti-</i>, <i>pre-</i>, <i>contra-</i>, <i>inter-</i>, <i>semi-</i>.</li>\n<li><b>Noun suffixes:</b> <i>-ción / -sión</i> (action: <i>educar → educación</i>), <i>-dad</i> (quality: <i>feliz → felicidad</i>), <i>-ismo</i> (<i>turismo</i>), <i>-ista</i> (<i>turista</i>), <i>-miento</i> (<i>crecer → crecimiento</i>), <i>-anza / -encia</i> (<i>enseñar → enseñanza, paciente → paciencia</i>), <i>-eza / -ura</i> (<i>bello → belleza, alto → altura</i>).</li>\n<li><b>Adjective suffixes:</b> <i>-oso</i> (<i>peligro → peligroso</i>), <i>-ble</i> (<i>posible, comprensible</i>), <i>-ero / -ora</i> (<i>mentira → mentiroso</i>), <i>-al</i> (<i>nación → nacional</i>), <i>-ivo</i> (<i>decisión → decisivo</i>).</li>\n<li><b>Adverbs:</b> adjective (feminine) + <b>-mente</b>: <i>rápida → rápidamente, fácil → fácilmente</i>; accent stays.</li>\n<li><b>Diminutives and augmentatives:</b> <i>-ito/-ita</i> (<i>casita, poquito</i>), <i>-illo</i>, <i>-ón / -azo / -ote</i> (<i>grande → grandote, perro → perrazo</i>), <i>-ísimo</i> (<i>muchísimo</i>).</li>\n<li><b>Collocations:</b> <i>tomar una decisión, hacer caso, dar las gracias, echar de menos, llevar a cabo, tener en cuenta, poner de manifiesto, hacer falta, correr el riesgo.</i></li>\n<li><b>Transformations:</b> rewrite the sentence with the given word without changing its meaning.</li>\n</ul>\n<div class=\"truco\"><b>Careful with false friends:</b> <i>actualmente</i> = currently (not “actually”); <i>realizar</i> = carry out; <i>asistir</i> = attend; <i>sensible</i> = sensitive; <i>embarazada</i> = pregnant; <i>constipado</i> = having a cold.</div>",
"items": [
{
"t": "mc",
"q": "Opposite of «hacer»:",
"ops": [
"deshacer",
"inhacer",
"antihacer",
"rehacer"
],
"ok": 0,
"exp": "Des- = opposite."
},
{
"t": "mc",
"q": "Opposite of «posible»:",
"ops": [
"desposible",
"imposible",
"aposible",
"inposible"
],
"ok": 1,
"exp": "Im- before p."
},
{
"t": "mc",
"q": "Opposite of «legal»:",
"ops": [
"deslegal",
"inlegal",
"imlegal",
"ilegal"
],
"ok": 3,
"exp": "Il- before l."
},
{
"t": "mc",
"q": "«To build again»:",
"ops": [
"desconstruir",
"preconstruir",
"reconstruir",
"subconstruir"
],
"ok": 2,
"exp": "Re- = again."
},
{
"t": "mc",
"q": "Noun from «educar»:",
"ops": [
"educismo",
"educación",
"educadad",
"educeza"
],
"ok": 1,
"exp": "-ción."
},
{
"t": "mc",
"q": "Noun from «feliz»:",
"ops": [
"felicción",
"felicismo",
"felismo",
"felicidad"
],
"ok": 3,
"exp": "-dad."
},
{
"t": "mc",
"q": "Noun from «crecer»:",
"ops": [
"crecimiento",
"crecimento",
"crecidad",
"crecición"
],
"ok": 0,
"exp": "-miento."
},
{
"t": "mc",
"q": "Noun from «bello»:",
"ops": [
"bellismo",
"bellancia",
"bellción",
"belleza"
],
"ok": 3,
"exp": "-eza."
},
{
"t": "mc",
"q": "Adjective from «peligro»:",
"ops": [
"peligrible",
"peligrero",
"peligrado",
"peligroso"
],
"ok": 3,
"exp": "-oso."
},
{
"t": "mc",
"q": "Adjective from «mentira»:",
"ops": [
"mentidad",
"mentible",
"mentivo",
"mentiroso"
],
"ok": 3,
"exp": "-oso."
},
{
"t": "mc",
"q": "Adjective from «nación»:",
"ops": [
"nacional",
"nacionable",
"nacionoso",
"nacionero"
],
"ok": 0,
"exp": "-al."
},
{
"t": "mc",
"q": "Adverb from «rápido»:",
"ops": [
"rápidomente",
"rápidamente",
"rápidoamente",
"rápidosamente"
],
"ok": 1,
"exp": "Feminine + -mente."
},
{
"t": "mc",
"q": "Adverb from «fácil»:",
"ops": [
"fáciltemente",
"fácilemente",
"fácilmente",
"facilmente"
],
"ok": 2,
"exp": "Keep the accent: fácilmente."
},
{
"t": "mc",
"q": "Diminutive of «casa»:",
"ops": [
"casilla",
"casito",
"casona",
"casita"
],
"ok": 3,
"exp": "-ita."
},
{
"t": "mc",
"q": "Augmentative of «perro» (big dog):",
"ops": [
"perrito",
"perrucho",
"perrillo",
"perrazo"
],
"ok": 3,
"exp": "-azo."
},
{
"t": "mc",
"q": "To miss someone:",
"ops": [
"echar de menos",
"echar menos de",
"perder menos",
"dar de menos"
],
"ok": 0,
"exp": "Collocation."
},
{
"t": "mc",
"q": "To take into account:",
"ops": [
"dar en cuenta",
"tomar en cuenta de",
"hacer cuenta",
"tener en cuenta"
],
"ok": 3,
"exp": "Collocation."
},
{
"t": "mc",
"q": "To carry out a plan:",
"ops": [
"llevar a cabo",
"llevar cabo",
"llevar al cabo",
"llevar en cabo"
],
"ok": 0,
"exp": "Collocation."
},
{
"t": "mc",
"q": "To make a decision:",
"ops": [
"dar una decisión",
"hacer una decisión",
"tener una decisión",
"tomar una decisión"
],
"ok": 3,
"exp": "Collocation."
},
{
"t": "mc",
"q": "To pay attention:",
"ops": [
"dar caso",
"hacer caso",
"poner caso",
"tener caso"
],
"ok": 1,
"exp": "Hacer caso."
},
{
"t": "mc",
"q": "«Currently»",
"ops": [
"actualmente",
"actuamente",
"verdaderamente",
"realmente"
],
"ok": 0,
"exp": "Actualmente = currently."
},
{
"t": "mc",
"q": "«He is attending the meeting.»",
"ops": [
"Asiste a la reunión.",
"Assiste a la reunión.",
"Asiste la reunión.",
"Atiende la reunión."
],
"ok": 0,
"exp": "Asistir a = attend."
},
{
"t": "mc",
"q": "Transformation: «Es probable que llueva.» ≈",
"ops": [
"Quizá llueva.",
"Probable llueve.",
"Tal vez llueve que.",
"Quizás lloverá."
],
"ok": 0,
"exp": "Quizá + subjunctive."
},
{
"t": "mc",
"q": "Transformation: «Me da igual.» ≈",
"ops": [
"Me importa mucho.",
"No me gusta.",
"No me importa.",
"No me da."
],
"ok": 2,
"exp": "Equivalent."
},
{
"t": "mc",
"q": "Transformation: «No tengo ganas de salir.» ≈",
"ops": [
"No apetece salir me.",
"No me apetece salir.",
"No apetezco salir.",
"No me apetezco salir."
],
"ok": 1,
"exp": "Apetecer works like gustar."
},
{
"t": "gap",
"q": "El contrario de «paciente» es ___ .",
"a": [
"impaciente"
],
"exp": "Im- before p."
},
{
"t": "gap",
"q": "El sustantivo de «triste» es ___ .",
"a": [
"tristeza"
],
"exp": "-eza."
},
{
"t": "gap",
"q": "El sustantivo de «enseñar» es ___ .",
"a": [
"enseñanza"
],
"exp": "-anza."
},
{
"t": "gap",
"q": "El adjetivo de «éxito» es ___ .",
"a": [
"exitoso"
],
"exp": "-oso."
},
{
"t": "gap",
"q": "Adverbio de «claro»: ___ .",
"a": [
"claramente"
],
"exp": "-mente."
},
{
"t": "gap",
"q": "Diminutivo de «pequeño»: ___ .",
"a": [
"pequeñito"
],
"exp": "-ito."
},
{
"t": "gap",
"q": "«Tomar en consideración»",
"a": [
"tener en ___ . = cuenta"
],
"exp": "Tener en cuenta."
},
{
"t": "gap",
"q": "Si no ___ de menos a tu familia, llámala. (echar)",
"a": [
"echas"
],
"exp": "Echar de menos."
},
{
"t": "gap",
"q": "No hace ___ que vengas. (it's not necessary)",
"a": [
"falta"
],
"exp": "Hacer falta."
},
{
"t": "gap",
"q": "Quiero ___ a cabo mi proyecto. (llevar)",
"a": [
"llevar"
],
"exp": "Llevar a cabo."
}
]
});
