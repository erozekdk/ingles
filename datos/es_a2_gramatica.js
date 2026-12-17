/* Gramática del curso de español para extranjeros (explicaciones en inglés). */
MODULO_ES({
"id": "es_a2_g1",
"nivel": "A2",
"destreza": "gramatica",
"orden": 10,
"titulo": "Grammar 1 · The past: pretérito indefinido and imperfecto",
"intro": "<h2>Two ways of talking about the past</h2>\n<ul>\n<li><b>Pretérito indefinido</b> (finished action at a specific time): <i>ayer, el lunes, la semana pasada, en 2020, hace dos años</i>.\n <ul><li><b>-ar</b>: <i>hablé, hablaste, habló, hablamos, hablasteis, hablaron</i></li>\n <li><b>-er / -ir</b>: <i>comí, comiste, comió, comimos, comisteis, comieron</i> (same for <i>vivir</i>)</li></ul></li>\n<li><b>Very irregular, no accents:</b> <i>ser / ir → fui, fuiste, fue, fuimos, fuisteis, fueron</i> · <i>hacer → hice, hiciste, hizo…</i> · <i>tener → tuve…</i> · <i>estar → estuve…</i> · <i>poder → pude…</i> · <i>decir → dije… dijeron</i> · <i>venir → vine…</i> · <i>dar → di, diste, dio…</i> · <i>ver → vi, viste, vio…</i></li>\n<li><b>Imperfecto</b> (habits, descriptions, background in the past): <b>-ar</b> <i>hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban</i>; <b>-er/-ir</b> <i>comía, comías, comía, comíamos, comíais, comían</i>. Only three irregulars: <b>ser</b> (<i>era, eras, era, éramos, erais, eran</i>), <b>ir</b> (<i>iba, ibas, iba, íbamos, ibais, iban</i>) and <b>ver</b> (<i>veía…</i>).</li>\n<li><b>Imperfecto markers:</b> <i>antes, de niño, siempre, todos los días, mientras, normalmente</i>.</li>\n<li><b>Together:</b> <i>Cuando era niño, vivía en Málaga. Un día, mi padre me llevó al puerto.</i> The imperfect sets the scene; the indefinido tells what happened.</li>\n</ul>\n<div class=\"truco\"><b>Trap:</b> <i>fui</i> is both “I was” and “I went”: context decides. Compare <i>Fui al cine</i> (I went) and <i>Fui feliz</i> (I was happy).</div>",
"items": [
{
"t": "mc",
"q": "Ayer yo ___ al mercado. (ir)",
"ops": [
"iré",
"voy",
"fui",
"iba"
],
"ok": 2,
"exp": "Finished action yesterday → indefinido: fui."
},
{
"t": "mc",
"q": "Ella ___ una carta ayer. (escribir)",
"ops": [
"escribía",
"escribirá",
"escribió",
"escribe"
],
"ok": 2,
"exp": "Ella → escribió."
},
{
"t": "mc",
"q": "Nosotros ___ en un hotel el verano pasado. (estar)",
"ops": [
"estamos",
"estábamos",
"estuvimos",
"estuviemos"
],
"ok": 2,
"exp": "Estar is irregular: estuvimos."
},
{
"t": "mc",
"q": "Ellos ___ muy tarde anoche. (llegar)",
"ops": [
"llegarón",
"llegaron",
"llegaban",
"llegado"
],
"ok": 1,
"exp": "Ellos, indefinido: llegaron."
},
{
"t": "mc",
"q": "Tú ___ la verdad. (decir, ayer)",
"ops": [
"dijiste",
"dices",
"dijistes",
"decías"
],
"ok": 0,
"exp": "Decir → dij- : dijiste."
},
{
"t": "mc",
"q": "Yo ___ mucho trabajo la semana pasada. (tener)",
"ops": [
"tenía",
"tené",
"tuve",
"tengo"
],
"ok": 2,
"exp": "Tuve."
},
{
"t": "mc",
"q": "Ellos no ___ venir. (poder, ayer)",
"ops": [
"podieron",
"podían",
"pueden",
"pudieron"
],
"ok": 3,
"exp": "Pudieron."
},
{
"t": "mc",
"q": "Ella ___ una película. (ver, anoche)",
"ops": [
"ve",
"vio",
"veía",
"vió"
],
"ok": 1,
"exp": "Vio: no accent in one-syllable forms."
},
{
"t": "mc",
"q": "Yo ___ en Madrid de niño. (vivir)",
"ops": [
"vivo",
"viví",
"viviré",
"vivía"
],
"ok": 3,
"exp": "De niño = habit/background → imperfecto."
},
{
"t": "mc",
"q": "De niño, nosotros ___ al pueblo todos los veranos. (ir)",
"ops": [
"íbamos",
"iremos",
"fuimos",
"vamos"
],
"ok": 0,
"exp": "Habit in the past → íbamos."
},
{
"t": "mc",
"q": "Cuando ___ joven, jugaba al fútbol. (ser)",
"ops": [
"soy",
"era",
"sería",
"fue"
],
"ok": 1,
"exp": "Description of a period → era."
},
{
"t": "mc",
"q": "Mientras yo ___, ella leía. (cocinar)",
"ops": [
"cociné",
"cocinaba",
"cocinaré",
"cocino"
],
"ok": 1,
"exp": "Two simultaneous background actions → imperfecto."
},
{
"t": "mc",
"q": "Mi abuela siempre ___ una canción. (cantar)",
"ops": [
"cantaría",
"canta",
"cantó",
"cantaba"
],
"ok": 3,
"exp": "Siempre → imperfecto."
},
{
"t": "mc",
"q": "Ayer ___ mucho frío. (hacer)",
"ops": [
"hacía",
"hace",
"hará",
"hizo"
],
"ok": 3,
"exp": "Hacer → hizo (z before o)."
},
{
"t": "mc",
"q": "Anoche, yo ___ a las once. (dormirse)",
"ops": [
"me dormí",
"me dormía",
"me duermo",
"me dormiré"
],
"ok": 0,
"exp": "Specific moment → indefinido."
},
{
"t": "mc",
"q": "Cuando llegué, ellos ___. (cenar)",
"ops": [
"cenaron",
"cenaban",
"cenan",
"cenarán"
],
"ok": 1,
"exp": "They were in the middle of dinner → imperfecto."
},
{
"t": "mc",
"q": "Un día, ___ a mi madre en el supermercado. (ver, yo)",
"ops": [
"veía",
"viste",
"veo",
"vi"
],
"ok": 3,
"exp": "Yo → vi."
},
{
"t": "mc",
"q": "Choose the correct form: ayer ___ el autobús.",
"ops": [
"pierdo",
"perdía",
"perdí",
"perdiere"
],
"ok": 2,
"exp": "Finished past action."
},
{
"t": "mc",
"q": "Choose the correct form: antes ___ mucho café.",
"ops": [
"tomaré",
"tomaba",
"tomo",
"tomé"
],
"ok": 1,
"exp": "Habit → imperfecto."
},
{
"t": "mc",
"q": "«I was born in 1990.»",
"ops": [
"Nacía en 1990.",
"Nacido en 1990.",
"Nazco en 1990.",
"Nací en 1990."
],
"ok": 3,
"exp": "Nacer: specific date → indefinido."
},
{
"t": "mc",
"q": "«She was tired.»",
"ops": [
"Es cansada.",
"Estuvo cansada.",
"Estaba cansada.",
"Estaría cansada."
],
"ok": 2,
"exp": "State in the past → imperfecto."
},
{
"t": "mc",
"q": "«Last year we travelled to Italy.»",
"ops": [
"El año pasado viajamos a Italia.",
"El año pasado viajábamos a Italia.",
"El año pasado viajaremos a Italia.",
"El año pasado viajemos a Italia."
],
"ok": 0,
"exp": "Specific past → indefinido."
},
{
"t": "mc",
"q": "Which verb form is wrong?",
"ops": [
"Nosotros hicimos los deberes.",
"Yo hací los deberes.",
"Ella hizo los deberes.",
"Yo hice los deberes."
],
"ok": 1,
"exp": "Hacer: hice, not «hací»."
},
{
"t": "gap",
"q": "Ayer (yo) ___ al cine. (ir)",
"a": [
"fui"
],
"exp": "Ir → fui."
},
{
"t": "gap",
"q": "Ella ___ a las ocho. (levantarse, ayer)",
"a": [
"se levantó"
],
"exp": "Indefinido reflexive."
},
{
"t": "gap",
"q": "Nosotros ___ pizza. (comer, anoche)",
"a": [
"comimos"
],
"exp": "Comimos."
},
{
"t": "gap",
"q": "Ellos ___ en la playa. (estar, ayer)",
"a": [
"estuvieron"
],
"exp": "Estar → estuvieron."
},
{
"t": "gap",
"q": "Tú ___ muy bien. (cantar, anoche)",
"a": [
"cantaste"
],
"exp": "Cantaste."
},
{
"t": "gap",
"q": "Cuando era niña, ___ en el campo. (jugar, yo)",
"a": [
"jugaba"
],
"exp": "Imperfecto."
},
{
"t": "gap",
"q": "Antes, nosotros ___ más. (viajar)",
"a": [
"viajábamos"
],
"exp": "Imperfecto."
},
{
"t": "gap",
"q": "Mi padre ___ médico. (ser, antes)",
"a": [
"era"
],
"exp": "Era."
},
{
"t": "gap",
"q": "Yo no ___ nada anoche. (oír)",
"a": [
"oí"
],
"exp": "Oír → oí."
},
{
"t": "gap",
"q": "Ellos ___ la puerta. (abrir, ayer)",
"a": [
"abrieron"
],
"exp": "Abrieron."
},
{
"t": "gap",
"q": "El año pasado, mi hermana ___ un coche. (comprar)",
"a": [
"compró"
],
"exp": "Compró."
},
{
"t": "gap",
"q": "Cuando ___ pequeño, no me gustaba el pescado. (ser, yo)",
"a": [
"era"
],
"exp": "Era."
}
]
});
MODULO_ES({
"id": "es_a2_g2",
"nivel": "A2",
"destreza": "gramatica",
"orden": 20,
"titulo": "Grammar 2 · Perfect, future with ir a, comparisons and gerund",
"intro": "<h2>Recent past, plans and comparisons</h2>\n<ul>\n<li><b>Pretérito perfecto</b> = <b>haber</b> (<i>he, has, ha, hemos, habéis, han</i>) + <b>past participle</b> (<i>-ado / -ido</i>): <i>He hablado, has comido, ha vivido</i>. Use it for actions in a period that is not finished (<i>hoy, esta semana, este año, ya, todavía no, alguna vez</i>) and for life experience: <i>¿Has estado en Perú?</i> In Spain, it also covers the recent past.</li>\n<li><b>Irregular participles:</b> <i>hecho (hacer), dicho (decir), visto (ver), escrito (escribir), puesto (poner), abierto (abrir), vuelto (volver), roto (romper), muerto (morir).</i></li>\n<li><b>Ir a + infinitive</b> for plans and near future: <i>Voy a estudiar mañana. ¿Qué vas a hacer?</i> <b>Present with a time marker</b> also works: <i>Mañana trabajo.</i></li>\n<li><b>Comparatives:</b> <i>más / menos + adj + que</i> (<i>más alto que yo</i>), <i>tan + adj + como</i> (<i>tan grande como</i>), <i>tanto/a/os/as + noun + como</i>. Irregular: <i>bueno → mejor, malo → peor, grande → mayor, pequeño → menor</i>.</li>\n<li><b>Superlative:</b> <i>el más alto de la clase, la mejor del mundo</i>. With <b>-ísimo</b>: <i>carísimo, muchísimo</i>.</li>\n<li><b>Gerund</b> (<i>-ando, -iendo</i>) with <b>estar</b> for an action in progress: <i>Estoy comiendo. Está lloviendo.</i></li>\n</ul>\n<div class=\"truco\"><b>Pronouns come before the verb</b>: <i>Me lo he comido</i>. With the gerund they can attach: <i>Estoy comiéndolo</i> (note the accent).</div>",
"items": [
{
"t": "mc",
"q": "Yo ___ mucho hoy. (trabajar)",
"ops": [
"trabajaba",
"trabajé",
"he trabajado",
"habré trabajado"
],
"ok": 2,
"exp": "Hoy (unfinished period) → perfecto."
},
{
"t": "mc",
"q": "¿___ (tú) estado en Italia alguna vez?",
"ops": [
"Ha",
"Has",
"Hemos",
"Habéis"
],
"ok": 1,
"exp": "Tú → has."
},
{
"t": "mc",
"q": "Ellos ya ___ la cena. (preparar)",
"ops": [
"han preparar",
"han preparado",
"has preparado",
"hemos preparado"
],
"ok": 1,
"exp": "Han + participle."
},
{
"t": "mc",
"q": "Nosotros ___ ya. (comer)",
"ops": [
"hemos comido",
"habemos comido",
"han comido",
"hemos comer"
],
"ok": 0,
"exp": "Hemos comido."
},
{
"t": "mc",
"q": "Participle of «hacer»:",
"ops": [
"hacedo",
"hecido",
"hacido",
"hecho"
],
"ok": 3,
"exp": "Hecho."
},
{
"t": "mc",
"q": "Participle of «escribir»:",
"ops": [
"escrito",
"escribido",
"escrido",
"escribado"
],
"ok": 0,
"exp": "Escrito."
},
{
"t": "mc",
"q": "Participle of «ver»:",
"ops": [
"veído",
"vió",
"vido",
"visto"
],
"ok": 3,
"exp": "Visto."
},
{
"t": "mc",
"q": "Participle of «abrir»:",
"ops": [
"abrado",
"abrido",
"abierado",
"abierto"
],
"ok": 3,
"exp": "Abierto."
},
{
"t": "mc",
"q": "Participle of «decir»:",
"ops": [
"dijo",
"dicido",
"dicho",
"decido"
],
"ok": 2,
"exp": "Dicho."
},
{
"t": "mc",
"q": "Esta semana ___ en casa. (estar, nosotros)",
"ops": [
"estábamos",
"estaremos",
"hemos estado",
"estuvimos"
],
"ok": 2,
"exp": "Esta semana → perfecto."
},
{
"t": "mc",
"q": "Mañana ___ a visitar a mi tía.",
"ops": [
"he ido",
"voy",
"iba",
"fui"
],
"ok": 1,
"exp": "Ir a + inf."
},
{
"t": "mc",
"q": "¿Qué ___ a hacer este fin de semana? (tú)",
"ops": [
"vayas",
"vas",
"va",
"vais"
],
"ok": 1,
"exp": "Tú → vas."
},
{
"t": "mc",
"q": "Ellos ___ a comprar una casa.",
"ops": [
"vamos",
"van",
"voy",
"va"
],
"ok": 1,
"exp": "Ellos → van."
},
{
"t": "mc",
"q": "«She is taller than me.»",
"ops": [
"Ella es más alta de yo.",
"Ella es más alta que yo.",
"Ella es más alta como yo.",
"Ella es tan alta que yo."
],
"ok": 1,
"exp": "Más + adj + que."
},
{
"t": "mc",
"q": "«He is as tall as his brother.»",
"ops": [
"Es más alto como su hermano.",
"Es tan alto como su hermano.",
"Es tan alto que su hermano.",
"Es tanto alto como su hermano."
],
"ok": 1,
"exp": "Tan + adj + como."
},
{
"t": "mc",
"q": "«I have as many books as you.»",
"ops": [
"Tengo tantos libros como tú.",
"Tengo tanto libros como tú.",
"Tengo tantos libros que tú.",
"Tengo tan libros como tú."
],
"ok": 0,
"exp": "Tantos + noun + como."
},
{
"t": "mc",
"q": "«This is the best restaurant.»",
"ops": [
"Este es el mejor restaurante.",
"Este es el buenísimo restaurante.",
"Este es mejor el restaurante.",
"Este es el más bueno restaurante."
],
"ok": 0,
"exp": "Bueno → mejor."
},
{
"t": "mc",
"q": "«My sister is older.»",
"ops": [
"Mi hermana es más vieja.",
"Mi hermana es más grande.",
"Mi hermana es más viejo.",
"Mi hermana es mayor."
],
"ok": 3,
"exp": "Mayor for age."
},
{
"t": "mc",
"q": "«It is very expensive.» (-ísimo)",
"ops": [
"Es carísimo.",
"Es muy carísimo.",
"Es carosísimo.",
"Es caro ísimo."
],
"ok": 0,
"exp": "-ísimo already means «very»: don't add muy."
},
{
"t": "mc",
"q": "Ahora ___ (yo) la tele. (ver)",
"ops": [
"estoy vido",
"estoy veyendo",
"estoy ver",
"estoy viendo"
],
"ok": 3,
"exp": "Ver → viendo."
},
{
"t": "mc",
"q": "Ella ___ un libro en este momento. (leer)",
"ops": [
"está lido",
"está leiendo",
"está leyendo",
"está leendo"
],
"ok": 2,
"exp": "Leer → leyendo."
},
{
"t": "mc",
"q": "Nosotros ___ en el parque. (pasear, ahora)",
"ops": [
"estamos paseando",
"estamos paseado",
"estamos paseamos",
"estemos paseando"
],
"ok": 0,
"exp": "Estamos + gerund."
},
{
"t": "mc",
"q": "«He has already eaten.»",
"ops": [
"Ya ha comer.",
"Ya ha comido.",
"Ya comió ha.",
"Ya has comido."
],
"ok": 1,
"exp": "Ya ha comido."
},
{
"t": "mc",
"q": "«I haven't finished yet.»",
"ops": [
"Aún no he terminar.",
"Todavía no terminé he.",
"Todavía no he terminas.",
"Todavía no he terminado."
],
"ok": 3,
"exp": "Todavía no + perfecto."
},
{
"t": "gap",
"q": "Hoy yo ___ una carta. (escribir)",
"a": [
"he escrito"
],
"exp": "He + escrito."
},
{
"t": "gap",
"q": "Ellos ___ al cine. (ir, ya)",
"a": [
"han ido"
],
"exp": "Han ido."
},
{
"t": "gap",
"q": "¿___ visto la película? (tú)",
"a": [
"has"
],
"exp": "Has visto."
},
{
"t": "gap",
"q": "Yo no ___ nada. (hacer, todavía)",
"a": [
"he hecho"
],
"exp": "He hecho."
},
{
"t": "gap",
"q": "Mi hermano ___ más alto que yo. (ser)",
"a": [
"es"
],
"exp": "Es más alto."
},
{
"t": "gap",
"q": "Esta casa es ___ que la tuya. (bueno)",
"a": [
"mejor"
],
"exp": "Mejor."
},
{
"t": "gap",
"q": "Este libro es ___ que aquel. (malo)",
"a": [
"peor"
],
"exp": "Peor."
},
{
"t": "gap",
"q": "Ella es la ___ de la clase. (inteligente)",
"a": [
"más inteligente"
],
"exp": "El/la más + adj."
},
{
"t": "gap",
"q": "Ahora yo ___ la comida. (preparar)",
"a": [
"estoy preparando"
],
"exp": "Gerund."
},
{
"t": "gap",
"q": "Ellos ___ jugando en la calle. (estar)",
"a": [
"están"
],
"exp": "Están jugando."
},
{
"t": "gap",
"q": "Mañana ___ a salir temprano. (nosotros, ir)",
"a": [
"vamos"
],
"exp": "Vamos a salir."
},
{
"t": "gap",
"q": "Esta semana yo ___ mucho. (estudiar)",
"a": [
"he estudiado"
],
"exp": "He estudiado."
}
]
});
MODULO_ES({
"id": "es_a2_g3",
"nivel": "A2",
"destreza": "gramatica",
"orden": 30,
"titulo": "Grammar 3 · Object pronouns, imperative, por/para",
"intro": "<h2>Pronouns, orders and prepositions</h2>\n<ul>\n<li><b>Direct object pronouns</b> (replace the thing/person): <i>me, te, lo, la, nos, os, los, las</i>. <i>¿Ves el libro? — Sí, lo veo.</i> They go <b>before</b> a conjugated verb or <b>attached</b> to an infinitive/gerund: <i>Lo quiero ver / Quiero verlo.</i></li>\n<li><b>Indirect object pronouns</b> (to/for someone): <i>me, te, le, nos, os, les</i>. <i>Le doy el libro a Ana. Les escribo a mis padres.</i> Spanish often repeats the person: <i>Le doy el libro a Ana.</i></li>\n<li><b>Le + lo → se lo</b>: <i>Se lo doy</i> (I give it to him/her/them). Two “l” pronouns together change the first to <b>se</b>.</li>\n<li><b>Imperative (tú), affirmative</b> = 3rd person present: <i>Habla, come, escribe.</i> Irregular: <i>haz, pon, di, ve, sal, ten, ven, sé</i>. Pronouns attach: <i>Dímelo. Ponlo ahí.</i></li>\n<li><b>Imperative (usted):</b> <i>Hable, coma, escriba</i>. Negative commands use the subjunctive: <i>No hables, no comas, no escribas.</i></li>\n<li><b>Por vs para (basics):</b> <b>para</b> = purpose, recipient, destination, deadline (<i>Es para ti. Estudio para aprender. Salgo para Madrid. Es para el lunes.</i>); <b>por</b> = cause, through, exchange, duration (<i>Gracias por todo. Paso por el parque. Pago 5 euros por el café. Estudio por la mañana.</i>).</li>\n<li><b>Saber vs conocer:</b> <i>Sé español</i> (I know/can) vs <i>Conozco Madrid / a Ana</i> (I am familiar with).</li>\n<li><b>Hace + time:</b> <i>Vivo aquí desde hace cinco años. Llegué hace dos horas.</i></li>\n</ul>\n<div class=\"truco\"><b>Trap:</b> in Spain, <i>le</i> can replace <i>lo</i> for a male person (leísmo): <i>Le veo</i>. Both are accepted; in the exercises we use the standard <i>lo</i>.</div>",
"items": [
{
"t": "mc",
"q": "¿Ves el libro? — Sí, ___ veo.",
"ops": [
"lo",
"la",
"le",
"los"
],
"ok": 0,
"exp": "Libro is masculine singular → lo."
},
{
"t": "mc",
"q": "¿Compras la casa? — Sí, ___ compro.",
"ops": [
"la",
"lo",
"le",
"las"
],
"ok": 0,
"exp": "Casa is feminine → la."
},
{
"t": "mc",
"q": "¿Tienes los billetes? — Sí, ___ tengo.",
"ops": [
"las",
"lo",
"les",
"los"
],
"ok": 3,
"exp": "Plural masculine → los."
},
{
"t": "mc",
"q": "¿Conoces a María? — Sí, ___ conozco.",
"ops": [
"le",
"lo",
"las",
"la"
],
"ok": 3,
"exp": "María → la."
},
{
"t": "mc",
"q": "Ella ___ llama todos los días. (a mí)",
"ops": [
"lo",
"te",
"le",
"me"
],
"ok": 3,
"exp": "Direct object «me»."
},
{
"t": "mc",
"q": "Mis padres ___ escriben una carta. (a mí)",
"ops": [
"nos",
"se",
"me",
"te"
],
"ok": 2,
"exp": "Indirect object «me»."
},
{
"t": "mc",
"q": "___ doy el regalo a Ana.",
"ops": [
"Le",
"Se",
"Lo",
"La"
],
"ok": 0,
"exp": "Indirect object (to Ana) → le."
},
{
"t": "mc",
"q": "___ cuento una historia a los niños.",
"ops": [
"Se",
"Los",
"Les",
"Le"
],
"ok": 2,
"exp": "To the children → les."
},
{
"t": "mc",
"q": "Doy el libro a Ana → «Se lo doy» because…",
"ops": [
"lo is plural",
"se is a reflexive",
"it is a mistake",
"le + lo becomes se lo"
],
"ok": 3,
"exp": "Two l-pronouns: le/les + lo → se lo."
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
"exp": "Indirect pronoun first: te lo doy."
},
{
"t": "mc",
"q": "Quiero comprar la casa. →",
"ops": [
"Quiero comprarla.",
"Quiero comprar la.",
"Quiero comprarlo.",
"Quiero la comprar."
],
"ok": 0,
"exp": "Attach to the infinitive."
},
{
"t": "mc",
"q": "Estoy leyendo el periódico. →",
"ops": [
"Estoy leyendolo.",
"Lo estoy leyendo. / Estoy leyéndolo.",
"Lo estoy leído.",
"Estoy lo leyendo."
],
"ok": 1,
"exp": "Before the verb or attached with an accent."
},
{
"t": "mc",
"q": "Imperative (tú) of «hablar»:",
"ops": [
"Habla.",
"Hablas.",
"Hable.",
"Hablar."
],
"ok": 0,
"exp": "Tú affirmative = él form."
},
{
"t": "mc",
"q": "Imperative (tú) of «hacer»:",
"ops": [
"Hace.",
"Hagas.",
"Hacer.",
"Haz."
],
"ok": 3,
"exp": "Irregular: haz."
},
{
"t": "mc",
"q": "Imperative (tú) of «venir»:",
"ops": [
"Venga.",
"Viene.",
"Vengas.",
"Ven."
],
"ok": 3,
"exp": "Irregular: ven."
},
{
"t": "mc",
"q": "Imperative (usted) of «comer»:",
"ops": [
"Coma.",
"Coméis.",
"Comas.",
"Come."
],
"ok": 0,
"exp": "Usted → coma."
},
{
"t": "mc",
"q": "Negative imperative (tú) of «hablar»:",
"ops": [
"No hable.",
"No habla.",
"No hablar.",
"No hables."
],
"ok": 3,
"exp": "No + subjunctive: no hables."
},
{
"t": "mc",
"q": "«Tell me!» (tú)",
"ops": [
"¡Dímelo!",
"¡Me dilo!",
"¡Dílome!",
"¡Dime lo!"
],
"ok": 0,
"exp": "Attached pronouns: dímelo."
},
{
"t": "mc",
"q": "Este regalo es ___ ti.",
"ops": [
"para",
"de",
"a",
"por"
],
"ok": 0,
"exp": "Recipient → para."
},
{
"t": "mc",
"q": "Gracias ___ tu ayuda.",
"ops": [
"a",
"de",
"por",
"para"
],
"ok": 2,
"exp": "Cause → por."
},
{
"t": "mc",
"q": "Salgo ___ Madrid mañana.",
"ops": [
"de",
"para",
"por",
"a"
],
"ok": 1,
"exp": "Destination → para."
},
{
"t": "mc",
"q": "Camino ___ el parque.",
"ops": [
"a",
"en",
"por",
"para"
],
"ok": 2,
"exp": "Through → por."
},
{
"t": "mc",
"q": "Estudio español ___ trabajar en España.",
"ops": [
"a",
"por",
"para",
"de"
],
"ok": 2,
"exp": "Purpose → para."
},
{
"t": "mc",
"q": "Pagué diez euros ___ la camisa.",
"ops": [
"en",
"de",
"para",
"por"
],
"ok": 3,
"exp": "Exchange → por."
},
{
"t": "mc",
"q": "Yo ___ hablar inglés. (saber)",
"ops": [
"conozco",
"sé",
"soy",
"tengo"
],
"ok": 1,
"exp": "Skill → saber."
},
{
"t": "mc",
"q": "Yo ___ a tu hermano. (conocer)",
"ops": [
"sé",
"conozco",
"soy",
"tengo"
],
"ok": 1,
"exp": "Person → conocer (+ personal a)."
},
{
"t": "mc",
"q": "«I have lived here for two years.»",
"ops": [
"Vivo aquí desde hace dos años.",
"Vivo aquí por dos años.",
"Vivo aquí desde dos años.",
"Vivo aquí hace dos años desde."
],
"ok": 0,
"exp": "Desde hace + period."
},
{
"t": "gap",
"q": "¿Tienes mi libro? — Sí, ___ tengo.",
"a": [
"lo"
],
"exp": "Lo (masculine)."
},
{
"t": "gap",
"q": "¿Ves a las chicas? — Sí, ___ veo.",
"a": [
"las"
],
"exp": "Las."
},
{
"t": "gap",
"q": "Ellos ___ dan el regalo. (a nosotros)",
"a": [
"nos"
],
"exp": "Nos."
},
{
"t": "gap",
"q": "Ella ___ lo da. (a ti)",
"a": [
"te"
],
"exp": "Te lo da."
},
{
"t": "gap",
"q": "___ lo doy. (a él)",
"a": [
"se"
],
"exp": "Se lo doy."
},
{
"t": "gap",
"q": "¡___ la verdad! (decir, tú)",
"a": [
"di"
],
"exp": "Di."
},
{
"t": "gap",
"q": "¡___ aquí! (venir, tú)",
"a": [
"ven"
],
"exp": "Ven."
},
{
"t": "gap",
"q": "¡___ la puerta, por favor! (cerrar, usted)",
"a": [
"cierre"
],
"exp": "Cierre."
},
{
"t": "gap",
"q": "Este café es ___ mi madre.",
"a": [
"para"
],
"exp": "Recipient."
},
{
"t": "gap",
"q": "Trabajo ___ la mañana.",
"a": [
"por"
],
"exp": "Por la mañana."
},
{
"t": "gap",
"q": "Gracias ___ todo.",
"a": [
"por"
],
"exp": "Por todo."
},
{
"t": "gap",
"q": "Voy ___ ver a mi amigo.",
"a": [
"para"
],
"exp": "Purpose."
}
]
});
