/* Gramática del curso de español para extranjeros (explicaciones en inglés). */
MODULO_ES({
"id": "es_a1_g1",
"nivel": "A1",
"destreza": "gramatica",
"orden": 10,
"titulo": "Grammar 1 · Nouns, articles, adjectives and the verb ser",
"intro": "<h2>The building blocks</h2>\n<ul>\n<li><b>Gender:</b> every noun is masculine or feminine. Most nouns ending in <b>-o</b> are masculine (<i>el libro</i>) and most ending in <b>-a</b> are feminine (<i>la casa</i>). Endings <b>-ción, -sión, -dad, -tud</b> are feminine (<i>la canción, la ciudad</i>). Common exceptions: <i>el día, el mapa, el problema, el idioma</i> (masculine) and <i>la mano, la foto, la moto</i> (feminine).</li>\n<li><b>Articles:</b> the = <i>el, la, los, las</i>; a/an = <i>un, una</i>; some = <i>unos, unas</i>. <i>El libro, la mesa, los libros, las mesas, un coche, una casa.</i></li>\n<li><b>Plural:</b> vowel + <b>-s</b> (<i>casa → casas</i>); consonant + <b>-es</b> (<i>ciudad → ciudades</i>); <b>z → ces</b> (<i>lápiz → lápices</i>).</li>\n<li><b>Adjectives</b> agree with the noun in gender and number and usually go <b>after</b> it: <i>una casa blanca, unos libros interesantes</i>. Adjectives ending in <b>-e</b> or a consonant have one form for both genders: <i>grande, azul, fácil</i>.</li>\n<li><b>Subject pronouns:</b> <i>yo, tú, él / ella / usted, nosotros, vosotros, ellos / ellas / ustedes</i>. Spanish usually <b>drops</b> them because the verb ending already tells you who: <i>Soy Ana</i> (not “Yo soy Ana”, unless you stress it).</li>\n<li><b>Ser</b> (to be): <i>yo soy · tú eres · él es · nosotros somos · vosotros sois · ellos son</i>. Use it for identity, origin, profession, nationality, time and permanent characteristics: <i>Soy profesor. Es de Madrid. Son las tres. Mi casa es grande.</i></li>\n<li><b>Questions and negatives:</b> a question keeps the same word order with ¿ ? around it (<i>¿Eres español?</i>). For “no”, put <b>no</b> before the verb (<i>No soy español</i>).</li>\n</ul>\n<div class=\"truco\"><b>Trap for English speakers:</b> after <i>ser</i>, professions take <b>no article</b>: <i>Soy médico</i> (not “Soy un médico”), unless you add an adjective: <i>Soy un buen médico.</i></div>",
"items": [
{
"t": "mc",
"q": "___ libro es rojo.",
"ops": [
"Las",
"Los",
"La",
"El"
],
"ok": 3,
"exp": "Libro is masculine singular: el libro."
},
{
"t": "mc",
"q": "___ casa es grande.",
"ops": [
"El",
"La",
"Las",
"Un"
],
"ok": 1,
"exp": "Casa is feminine: la casa."
},
{
"t": "mc",
"q": "Tengo ___ hermana.",
"ops": [
"unos",
"el",
"un",
"una"
],
"ok": 3,
"exp": "Hermana is feminine singular: una hermana."
},
{
"t": "mc",
"q": "___ problemas son difíciles.",
"ops": [
"Las",
"El",
"Los",
"La"
],
"ok": 2,
"exp": "Problema is masculine (a common exception), so: los problemas."
},
{
"t": "mc",
"q": "___ mano es pequeña.",
"ops": [
"Lo",
"Las",
"El",
"La"
],
"ok": 3,
"exp": "Mano is feminine, despite ending in -o: la mano."
},
{
"t": "mc",
"q": "___ ciudad es bonita.",
"ops": [
"Un",
"Los",
"El",
"La"
],
"ok": 3,
"exp": "Nouns ending in -dad are feminine: la ciudad."
},
{
"t": "mc",
"q": "___ día es largo.",
"ops": [
"Una",
"El",
"Las",
"La"
],
"ok": 1,
"exp": "Día is masculine (exception): el día."
},
{
"t": "mc",
"q": "Plural of «lápiz»:",
"ops": [
"lápices",
"lápizs",
"lápizes",
"lápiz"
],
"ok": 0,
"exp": "Words ending in -z change to -ces: lápices."
},
{
"t": "mc",
"q": "Plural of «ciudad»:",
"ops": [
"ciudades",
"ciudadas",
"ciudads",
"ciudadees"
],
"ok": 0,
"exp": "After a consonant add -es: ciudades."
},
{
"t": "mc",
"q": "Plural of «casa»:",
"ops": [
"casos",
"casas",
"casaes",
"cases"
],
"ok": 1,
"exp": "After a vowel add -s."
},
{
"t": "mc",
"q": "Una casa ___.",
"ops": [
"blancos",
"blanca",
"blancas",
"blanco"
],
"ok": 1,
"exp": "The adjective agrees with casa: feminine singular."
},
{
"t": "mc",
"q": "Unos libros ___.",
"ops": [
"interesantes",
"interesante",
"interesanta",
"interesantas"
],
"ok": 0,
"exp": "Plural of interesante: interesantes."
},
{
"t": "mc",
"q": "Mi coche es ___.",
"ops": [
"grande",
"grando",
"granda",
"grandes"
],
"ok": 0,
"exp": "Grande has one form for both genders."
},
{
"t": "mc",
"q": "Las flores son ___.",
"ops": [
"roja",
"rojo",
"rojas",
"rojos"
],
"ok": 2,
"exp": "Flores is feminine plural: rojas."
},
{
"t": "mc",
"q": "Choose the correct order:",
"ops": [
"Tengo negro un coche.",
"Tengo un coche negro.",
"Tengo coche un negro.",
"Tengo un negro coche."
],
"ok": 1,
"exp": "Colour adjectives usually go after the noun."
},
{
"t": "mc",
"q": "«I am a teacher»",
"ops": [
"Soy profesor.",
"Soy un profesor.",
"Estoy profesor.",
"Tengo profesor."
],
"ok": 0,
"exp": "Ser + profession, with no article."
},
{
"t": "mc",
"q": "«She is Spanish»",
"ops": [
"Ella está española.",
"Ella tiene española.",
"Ella es español.",
"Ella es española."
],
"ok": 3,
"exp": "Nationality takes ser and agrees: española."
},
{
"t": "mc",
"q": "«We are students»",
"ops": [
"Son estudiantes.",
"Sois estudiantes.",
"Somos estudiantes.",
"Soy estudiantes."
],
"ok": 2,
"exp": "Nosotros → somos."
},
{
"t": "mc",
"q": "«They are from Málaga»",
"ops": [
"Son de Málaga.",
"Es de Málaga.",
"Somos de Málaga.",
"Eres de Málaga."
],
"ok": 0,
"exp": "Ellos → son."
},
{
"t": "mc",
"q": "«You (informal) are my friend»",
"ops": [
"Sois mi amigo.",
"Es mi amigo.",
"Soy mi amigo.",
"Eres mi amigo."
],
"ok": 3,
"exp": "Tú → eres."
},
{
"t": "mc",
"q": "«Who are you?» (informal)",
"ops": [
"¿Dónde eres?",
"¿Qué eres?",
"¿Cómo eres?",
"¿Quién eres?"
],
"ok": 3,
"exp": "Quién = who."
},
{
"t": "mc",
"q": "Which sentence is correct?",
"ops": [
"No estoy alemán.",
"No soy alemán.",
"Yo no es alemán.",
"Soy no alemán."
],
"ok": 1,
"exp": "«No» goes before the verb."
},
{
"t": "mc",
"q": "«It is two o'clock»",
"ops": [
"Son las dos.",
"Es las dos.",
"Son dos.",
"Está las dos."
],
"ok": 0,
"exp": "Time uses ser: es la una, son las dos."
},
{
"t": "mc",
"q": "Which means «the pens»?",
"ops": [
"el bolígrafos",
"los bolígrafo",
"los bolígrafos",
"las bolígrafos"
],
"ok": 2,
"exp": "Bolígrafo is masculine."
},
{
"t": "mc",
"q": "«a chair»",
"ops": [
"una sillo",
"un silla",
"una silla",
"unas silla"
],
"ok": 2,
"exp": "Silla is feminine."
},
{
"t": "mc",
"q": "«some friends» (all women)",
"ops": [
"unas amigas",
"unos amigas",
"unos amigos",
"unas amigos"
],
"ok": 0,
"exp": "Feminine plural: unas amigas."
},
{
"t": "gap",
"q": "Yo ___ de Inglaterra. (ser)",
"a": [
"soy"
],
"exp": "Yo → soy."
},
{
"t": "gap",
"q": "Tú ___ muy simpático. (ser)",
"a": [
"eres"
],
"exp": "Tú → eres."
},
{
"t": "gap",
"q": "Ella ___ médica. (ser)",
"a": [
"es"
],
"exp": "Ella → es."
},
{
"t": "gap",
"q": "Nosotros ___ amigos. (ser)",
"a": [
"somos"
],
"exp": "Nosotros → somos."
},
{
"t": "gap",
"q": "Vosotros ___ de Francia. (ser)",
"a": [
"sois"
],
"exp": "Vosotros → sois."
},
{
"t": "gap",
"q": "Ellos ___ profesores. (ser)",
"a": [
"son"
],
"exp": "Ellos → son."
},
{
"t": "gap",
"q": "___ coche es nuevo. (the)",
"a": [
"el"
],
"exp": "Coche is masculine."
},
{
"t": "gap",
"q": "Las casas son ___. (blanco)",
"a": [
"blancas"
],
"exp": "Feminine plural agreement."
},
{
"t": "gap",
"q": "Tengo dos ___. (libro)",
"a": [
"libros"
],
"exp": "Plural: libros."
},
{
"t": "gap",
"q": "Hay tres ___. (lápiz)",
"a": [
"lápices"
],
"exp": "z → ces."
},
{
"t": "gap",
"q": "Mi madre ___ de Granada. (ser)",
"a": [
"es"
],
"exp": "Mi madre = ella → es."
},
{
"t": "gap",
"q": "Los coches ___ rápidos. (ser)",
"a": [
"son"
],
"exp": "Plural → son."
}
]
});
MODULO_ES({
"id": "es_a1_g2",
"nivel": "A1",
"destreza": "gramatica",
"orden": 20,
"titulo": "Grammar 2 · Present tense, tener, estar and hay",
"intro": "<h2>Talking about now</h2>\n<ul>\n<li><b>Regular verbs</b> have three families. Remove <b>-ar / -er / -ir</b> and add the endings:\n <ul><li><b>-ar</b> (hablar): <i>hablo, hablas, habla, hablamos, habláis, hablan</i></li>\n <li><b>-er</b> (comer): <i>como, comes, come, comemos, coméis, comen</i></li>\n <li><b>-ir</b> (vivir): <i>vivo, vives, vive, vivimos, vivís, viven</i></li></ul></li>\n<li><b>Tener</b> (to have): <i>tengo, tienes, tiene, tenemos, tenéis, tienen</i>. Age is expressed with tener: <i>Tengo 30 años</i>. Also hunger, thirst, cold, heat: <i>tengo hambre, sed, frío, calor</i>.</li>\n<li><b>Estar</b> (to be): <i>estoy, estás, está, estamos, estáis, están</i>. Use it for <b>location</b> and <b>temporary states</b>: <i>Estoy en casa. Estoy cansado. ¿Cómo estás?</i></li>\n<li><b>Ser vs estar:</b> <i>Es aburrido</i> = he is a boring person; <i>Está aburrido</i> = he is bored right now.</li>\n<li><b>Hay</b> = there is / there are, for both singular and plural: <i>Hay un banco. Hay dos bancos.</i> Use <b>estar</b> when you already know which one: <i>El banco está allí.</i></li>\n<li><b>Gustar:</b> the thing you like is the subject. <i>Me gusta el café</i> (I like coffee). <i>Me gustan los gatos</i> (I like cats). Use <i>me, te, le, nos, os, les</i>.</li>\n<li><b>Questions words:</b> <i>qué, quién, dónde, cuándo, cómo, cuánto, por qué</i> — always with an accent. <i>¿Dónde vives? ¿Cuántos años tienes?</i></li>\n</ul>\n<div class=\"truco\"><b>Trap:</b> Spanish uses <b>tener</b> for age, not “ser”: <i>Tengo 58 años</i> (never “Soy 58”). And it says “I have hunger”, not “I am hungry”: <i>Tengo hambre.</i></div>",
"items": [
{
"t": "mc",
"q": "Yo ___ español. (hablar)",
"ops": [
"hablo",
"hablamos",
"hablas",
"habla"
],
"ok": 0,
"exp": "Yo → hablo."
},
{
"t": "mc",
"q": "Tú ___ pan. (comer)",
"ops": [
"como",
"come",
"comen",
"comes"
],
"ok": 3,
"exp": "Tú → comes."
},
{
"t": "mc",
"q": "Ella ___ en Sevilla. (vivir)",
"ops": [
"viven",
"vive",
"vivo",
"vives"
],
"ok": 1,
"exp": "Ella → vive."
},
{
"t": "mc",
"q": "Nosotros ___ en una oficina. (trabajar)",
"ops": [
"trabajamos",
"trabajáis",
"trabajan",
"trabajo"
],
"ok": 0,
"exp": "Nosotros → -amos."
},
{
"t": "mc",
"q": "Ellos ___ la tele. (ver)",
"ops": [
"vés",
"veen",
"ven",
"vemos"
],
"ok": 2,
"exp": "Ver: ellos ven."
},
{
"t": "mc",
"q": "Vosotros ___ mucho. (beber)",
"ops": [
"bebéis",
"bebes",
"beben",
"bebemos"
],
"ok": 0,
"exp": "Vosotros → -éis."
},
{
"t": "mc",
"q": "«I am 20 years old»",
"ops": [
"Soy veinte años.",
"Tengo veinte.",
"Tengo veinte años.",
"Estoy veinte años."
],
"ok": 2,
"exp": "Age uses tener + años."
},
{
"t": "mc",
"q": "«I am hungry»",
"ops": [
"Tengo hambre.",
"Estoy hambre.",
"Soy hambriento.",
"Soy hambre."
],
"ok": 0,
"exp": "Hunger uses tener."
},
{
"t": "mc",
"q": "«I am cold»",
"ops": [
"Estoy frío.",
"Tengo frío.",
"Hago frío.",
"Soy frío."
],
"ok": 1,
"exp": "Tener frío."
},
{
"t": "mc",
"q": "¿Cuántos años ___ tú?",
"ops": [
"eres",
"tienes",
"tiene",
"estás"
],
"ok": 1,
"exp": "Tú → tienes."
},
{
"t": "mc",
"q": "Mi hermano ___ un perro.",
"ops": [
"tiene",
"tienen",
"tengo",
"tienes"
],
"ok": 0,
"exp": "Él → tiene."
},
{
"t": "mc",
"q": "Las llaves ___ en la mesa.",
"ops": [
"hay",
"tienen",
"están",
"son"
],
"ok": 2,
"exp": "Location → estar."
},
{
"t": "mc",
"q": "Madrid ___ en España.",
"ops": [
"tiene",
"es",
"está",
"hay"
],
"ok": 2,
"exp": "Location of a place → estar."
},
{
"t": "mc",
"q": "Hoy ___ muy cansado.",
"ops": [
"estoy",
"hay",
"soy",
"tengo"
],
"ok": 0,
"exp": "Temporary state → estar."
},
{
"t": "mc",
"q": "Mi padre ___ alto.",
"ops": [
"tiene",
"está",
"hay",
"es"
],
"ok": 3,
"exp": "Physical characteristic → ser."
},
{
"t": "mc",
"q": "___ un hotel cerca de aquí.",
"ops": [
"Es",
"Está",
"Tiene",
"Hay"
],
"ok": 3,
"exp": "Introducing something new → hay."
},
{
"t": "mc",
"q": "¿Dónde ___ el hotel?",
"ops": [
"hay",
"es",
"tiene",
"está"
],
"ok": 3,
"exp": "Asking for a known place → estar."
},
{
"t": "mc",
"q": "«There are three cats»",
"ops": [
"Son tres gatos.",
"Hay tres gatos.",
"Tienen tres gatos.",
"Están tres gatos."
],
"ok": 1,
"exp": "Hay for both singular and plural."
},
{
"t": "mc",
"q": "Me ___ el chocolate.",
"ops": [
"gustas",
"gusto",
"gustan",
"gusta"
],
"ok": 3,
"exp": "Singular thing → gusta."
},
{
"t": "mc",
"q": "Me ___ las naranjas.",
"ops": [
"gusta",
"gusto",
"gustan",
"gustas"
],
"ok": 2,
"exp": "Plural thing → gustan."
},
{
"t": "mc",
"q": "A ella ___ gusta bailar.",
"ops": [
"me",
"te",
"le",
"nos"
],
"ok": 2,
"exp": "A ella → le."
},
{
"t": "mc",
"q": "«I don't speak French»",
"ops": [
"No hablo francés.",
"Hablo no francés.",
"No hablo el francés no.",
"No hablar francés."
],
"ok": 0,
"exp": "No before the verb."
},
{
"t": "mc",
"q": "«Where do you live?» (informal)",
"ops": [
"¿Dónde vives?",
"¿Dónde vive?",
"¿Dónde viven?",
"¿Dónde vivo?"
],
"ok": 0,
"exp": "Tú → vives."
},
{
"t": "mc",
"q": "«What is your name?» (informal)",
"ops": [
"¿Cuál es tú nombre?",
"¿Qué te llamas?",
"¿Cómo llamas?",
"¿Cómo te llamas?"
],
"ok": 3,
"exp": "Llamarse needs te: ¿Cómo te llamas?"
},
{
"t": "mc",
"q": "«Who is she?»",
"ops": [
"¿Qué es ella?",
"¿Quién es ella?",
"¿Cuál es ella?",
"¿Dónde es ella?"
],
"ok": 1,
"exp": "Quién = who."
},
{
"t": "mc",
"q": "Which is correct?",
"ops": [
"Ella trabaja en un banco.",
"Ella trabajo en un banco.",
"Ella trabajan en un banco.",
"Ella trabajas en un banco."
],
"ok": 0,
"exp": "Ella → trabaja."
},
{
"t": "mc",
"q": "Which is correct?",
"ops": [
"Nosotros comemos a las dos.",
"Nosotros comen a las dos.",
"Nosotros comemos las dos.",
"Nosotros como a las dos."
],
"ok": 0,
"exp": "Comemos + a las dos."
},
{
"t": "gap",
"q": "Yo ___ café por la mañana. (beber)",
"a": [
"bebo"
],
"exp": "Yo → bebo."
},
{
"t": "gap",
"q": "Ella ___ por teléfono. (hablar)",
"a": [
"habla"
],
"exp": "Ella → habla."
},
{
"t": "gap",
"q": "Nosotros ___ en el centro. (vivir)",
"a": [
"vivimos"
],
"exp": "Nosotros → vivimos."
},
{
"t": "gap",
"q": "Ellos ___ mucho. (comer)",
"a": [
"comen"
],
"exp": "Ellos → comen."
},
{
"t": "gap",
"q": "Tú ___ dos hermanos. (tener)",
"a": [
"tienes"
],
"exp": "Tú → tienes."
},
{
"t": "gap",
"q": "Yo ___ en la cocina. (estar)",
"a": [
"estoy"
],
"exp": "Yo → estoy."
},
{
"t": "gap",
"q": "Nosotros ___ contentos. (estar)",
"a": [
"estamos"
],
"exp": "Nosotros → estamos."
},
{
"t": "gap",
"q": "___ muchos coches en la calle. (haber)",
"a": [
"hay"
],
"exp": "Hay, always singular."
},
{
"t": "gap",
"q": "Me ___ los libros. (gustar)",
"a": [
"gustan"
],
"exp": "Plural → gustan."
},
{
"t": "gap",
"q": "¿___ vives? — En Málaga. (where)",
"a": [
"dónde"
],
"exp": "Dónde."
},
{
"t": "gap",
"q": "¿___ años tienes? (how many)",
"a": [
"cuántos"
],
"exp": "Cuántos años."
},
{
"t": "gap",
"q": "Ellos no ___ inglés. (hablar)",
"a": [
"hablan"
],
"exp": "Negative + hablan."
}
]
});
MODULO_ES({
"id": "es_a1_g3",
"nivel": "A1",
"destreza": "gramatica",
"orden": 30,
"titulo": "Grammar 3 · Irregular verbs, routines and possessives",
"intro": "<h2>Everyday life</h2>\n<ul>\n<li><b>Irregular “yo” forms:</b> <i>hacer → hago, salir → salgo, poner → pongo, saber → sé, ver → veo, conocer → conozco, dar → doy.</i> The other forms are regular.</li>\n<li><b>Ir</b> (to go): <i>voy, vas, va, vamos, vais, van</i>. <i>Voy al trabajo. Vamos a la playa.</i> (a + el = <b>al</b>; de + el = <b>del</b>)</li>\n<li><b>Stem-changing verbs</b> change the vowel in the stressed forms (not nosotros/vosotros): <b>e → ie</b> (<i>querer: quiero, quieres, quiere, queremos, queréis, quieren</i>), <b>o → ue</b> (<i>poder: puedo, puedes, puede, podemos, podéis, pueden</i>), <b>e → i</b> (<i>pedir: pido, pides, pide…</i>).</li>\n<li><b>Reflexive verbs</b> use <i>me, te, se, nos, os, se</i>: <i>Me levanto a las siete. Se ducha por la noche.</i></li>\n<li><b>Possessives:</b> <i>mi, tu, su, nuestro, vuestro, su</i>. They agree with the thing owned, not the owner: <i>mi casa, mis casas, nuestro coche, nuestras amigas</i>.</li>\n<li><b>Demonstratives:</b> <i>este / esta</i> (this, near), <i>ese / esa</i> (that, a bit far), <i>aquel / aquella</i> (that over there); plurals <i>estos, esas, aquellos…</i></li>\n<li><b>Prepositions of place:</b> <i>en</i> (in/on/at), <i>a</i> (to), <i>de</i> (from/of), <i>con</i> (with), <i>sin</i> (without), <i>cerca de</i> (near), <i>al lado de</i> (next to), <i>encima de</i> (on top of), <i>debajo de</i> (under).</li>\n<li><b>Frequency:</b> <i>siempre, a menudo, a veces, nunca, todos los días</i>. With <i>nunca</i> after the verb, add <b>no</b>: <i>No fumo nunca</i> = <i>Nunca fumo.</i></li>\n</ul>\n<div class=\"truco\"><b>Careful:</b> Spanish has no “my/his” confusion with the body: say <i>Me lavo las manos</i> (I wash the hands), not “mis manos”. And <i>a</i> is needed before a person who is the object: <i>Veo a Ana.</i></div>",
"items": [
{
"t": "mc",
"q": "Yo ___ la cena. (hacer)",
"ops": [
"hago",
"hace",
"hazo",
"hacemos"
],
"ok": 0,
"exp": "Hacer is irregular in yo: hago."
},
{
"t": "mc",
"q": "Yo ___ a las ocho. (salir)",
"ops": [
"salgas",
"salgo",
"salo",
"sale"
],
"ok": 1,
"exp": "Salir → salgo."
},
{
"t": "mc",
"q": "Yo ___ la mesa. (poner)",
"ops": [
"pone",
"pongo",
"pongas",
"pono"
],
"ok": 1,
"exp": "Poner → pongo."
},
{
"t": "mc",
"q": "Yo no ___ la respuesta. (saber)",
"ops": [
"sabe",
"sé",
"sepo",
"sabo"
],
"ok": 1,
"exp": "Saber → sé."
},
{
"t": "mc",
"q": "Yo ___ a la escuela. (ir)",
"ops": [
"voyo",
"iré",
"voy",
"va"
],
"ok": 2,
"exp": "Ir → voy."
},
{
"t": "mc",
"q": "Ellos ___ al cine. (ir)",
"ops": [
"vais",
"voy",
"van",
"va"
],
"ok": 2,
"exp": "Ellos → van."
},
{
"t": "mc",
"q": "Vamos ___ playa.",
"ops": [
"a la",
"en la",
"al",
"de la"
],
"ok": 0,
"exp": "a + la."
},
{
"t": "mc",
"q": "Voy ___ banco.",
"ops": [
"a el",
"al",
"a la",
"del"
],
"ok": 1,
"exp": "a + el = al."
},
{
"t": "mc",
"q": "Vengo ___ mercado.",
"ops": [
"del",
"a el",
"de el",
"al"
],
"ok": 0,
"exp": "de + el = del."
},
{
"t": "mc",
"q": "Yo ___ comer una pizza. (querer)",
"ops": [
"quero",
"queres",
"queio",
"quiero"
],
"ok": 3,
"exp": "e → ie: quiero."
},
{
"t": "mc",
"q": "Nosotros ___ comer una pizza. (querer)",
"ops": [
"quieremos",
"quieromos",
"quéremos",
"queremos"
],
"ok": 3,
"exp": "Nosotros keeps the root: queremos."
},
{
"t": "mc",
"q": "Ella ___ hablar inglés. (poder)",
"ops": [
"poda",
"pueda",
"puede",
"pode"
],
"ok": 2,
"exp": "o → ue: puede."
},
{
"t": "mc",
"q": "Yo ___ una cerveza. (pedir)",
"ops": [
"pedo",
"pide",
"pedio",
"pido"
],
"ok": 3,
"exp": "e → i: pido."
},
{
"t": "mc",
"q": "Ella ___ a las siete. (levantarse)",
"ops": [
"le levanta",
"te levanta",
"levanta se",
"se levanta"
],
"ok": 3,
"exp": "Reflexive pronoun se."
},
{
"t": "mc",
"q": "Yo ___ por la noche. (ducharse)",
"ops": [
"me ducho",
"ducho me",
"te ducho",
"se ducho"
],
"ok": 0,
"exp": "Yo → me."
},
{
"t": "mc",
"q": "Tú ___ a las ocho. (despertarse)",
"ops": [
"se despierta",
"te despertas",
"me despiertas",
"te despiertas"
],
"ok": 3,
"exp": "e → ie plus te."
},
{
"t": "mc",
"q": "«our house»",
"ops": [
"nuestras casa",
"nuestra casa",
"nuestro casa",
"nuestro casas"
],
"ok": 1,
"exp": "Nuestra agrees with casa."
},
{
"t": "mc",
"q": "«his / her books»",
"ops": [
"sus libro",
"su libros",
"suyos libros",
"sus libros"
],
"ok": 3,
"exp": "Su(s) agrees with the thing owned: libros → sus."
},
{
"t": "mc",
"q": "«my sisters»",
"ops": [
"mías hermanas",
"mis hermana",
"mi hermanas",
"mis hermanas"
],
"ok": 3,
"exp": "Plural: mis."
},
{
"t": "mc",
"q": "«this book» (near me)",
"ops": [
"este libro",
"estos libro",
"ese libro",
"esta libro"
],
"ok": 0,
"exp": "Este is masculine singular."
},
{
"t": "mc",
"q": "«those houses» (far away)",
"ops": [
"aquellos casas",
"aquellas casas",
"aquel casas",
"esas casa"
],
"ok": 1,
"exp": "Aquellas = feminine plural, far."
},
{
"t": "mc",
"q": "«The cat is under the table.»",
"ops": [
"El gato es debajo de la mesa.",
"El gato está debajo la mesa.",
"El gato está debajo de la mesa.",
"El gato hay debajo de la mesa."
],
"ok": 2,
"exp": "Debajo de + location."
},
{
"t": "mc",
"q": "«The bank is next to the pharmacy.»",
"ops": [
"El banco es al lado de la farmacia.",
"El banco hay al lado de la farmacia.",
"El banco está al lado la farmacia.",
"El banco está al lado de la farmacia."
],
"ok": 3,
"exp": "Al lado de."
},
{
"t": "mc",
"q": "«I never smoke»",
"ops": [
"Fumo no nunca.",
"No nunca fumo.",
"Nunca no fumo.",
"Nunca fumo."
],
"ok": 3,
"exp": "Nunca before the verb needs no «no»."
},
{
"t": "mc",
"q": "«I don't smoke ever»",
"ops": [
"No fumo nunca.",
"Nunca no fumo.",
"No nunca fumo.",
"Fumo nunca."
],
"ok": 0,
"exp": "After the verb, nunca requires no."
},
{
"t": "mc",
"q": "«I see Ana»",
"ops": [
"Veo a Ana.",
"Veo Ana.",
"Veo de Ana.",
"Veo en Ana."
],
"ok": 0,
"exp": "Personal «a»."
},
{
"t": "mc",
"q": "«I wash my hands»",
"ops": [
"Me lavo las manos.",
"Lavo las manos me.",
"Lavo mis manos.",
"Me lavo mis manos."
],
"ok": 0,
"exp": "Body parts take the article, not the possessive."
},
{
"t": "mc",
"q": "«I know Madrid»",
"ops": [
"Conozco Madrid.",
"Sé Madrid.",
"Conoce Madrid.",
"Conozco a Madrid."
],
"ok": 0,
"exp": "Conocer = be familiar with; yo → conozco."
},
{
"t": "mc",
"q": "«She always goes to bed late»",
"ops": [
"Siempre le acuesta tarde.",
"Siempre se acuestas tarde.",
"Siempre acuesta se tarde.",
"Siempre se acuesta tarde."
],
"ok": 3,
"exp": "Siempre + se acuesta."
},
{
"t": "gap",
"q": "Yo ___ deporte los sábados. (hacer)",
"a": [
"hago"
],
"exp": "hacer → hago."
},
{
"t": "gap",
"q": "Nosotros ___ al supermercado. (ir)",
"a": [
"vamos"
],
"exp": "Ir → vamos."
},
{
"t": "gap",
"q": "Tú ___ ir con nosotros. (poder)",
"a": [
"puedes"
],
"exp": "o → ue."
},
{
"t": "gap",
"q": "Ellos ___ ir al cine. (querer)",
"a": [
"quieren"
],
"exp": "e → ie."
},
{
"t": "gap",
"q": "Ella ___ el desayuno. (preparar)",
"a": [
"prepara"
],
"exp": "Regular -ar."
},
{
"t": "gap",
"q": "Yo ___ a las siete. (levantarse)",
"a": [
"me levanto"
],
"exp": "Reflexive."
},
{
"t": "gap",
"q": "Ellos ___ en el sofá. (sentarse)",
"a": [
"se sientan"
],
"exp": "e → ie + se."
},
{
"t": "gap",
"q": "Es ___ casa. (our)",
"a": [
"nuestra"
],
"exp": "Agrees with casa."
},
{
"t": "gap",
"q": "Son ___ amigos. (my)",
"a": [
"mis"
],
"exp": "Plural."
},
{
"t": "gap",
"q": "___ coche es rojo. (this)",
"a": [
"este"
],
"exp": "Masculine singular."
},
{
"t": "gap",
"q": "___ flores son bonitas. (those, near you)",
"a": [
"esas"
],
"exp": "Feminine plural."
},
{
"t": "gap",
"q": "Veo ___ mi madre. (personal a)",
"a": [
"a"
],
"exp": "Personal a."
}
]
});
