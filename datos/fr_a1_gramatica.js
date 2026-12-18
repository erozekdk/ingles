/* Gramática A1 del curso de francés (explicaciones en español). */
MODULO_FR({
"id": "fr_a1_g1",
"nivel": "A1",
"destreza": "gramatica",
"orden": 10,
"titulo": "Gramática 1 · Género, artículos, adjetivos y el verbo être",
"intro": "<h2>Los ladrillos del francés</h2>\n<ul>\n<li><b>Género:</b> todo nombre es masculino o femenino, y no siempre coincide con el español: <i>le lait</i> (la leche, masc.), <i>la voiture</i> (el coche, fem.). Aprende cada nombre <b>con su artículo</b>.</li>\n<li><b>Artículos definidos:</b> <i>le, la, l', les</i>. <i>L'</i> se usa ante vocal o h muda: <i>l'ami, l'école, l'homme</i>.</li>\n<li><b>Artículos indefinidos:</b> <i>un, une, des</i>. <i>Un livre, une table, des amis.</i></li>\n<li><b>Plural:</b> normalmente se añade <b>-s</b> que <b>no se pronuncia</b>: <i>un livre → des livres</i>. Solo se oye el cambio en el artículo: <i>le / les</i>.</li>\n<li><b>Adjetivos:</b> concuerdan en género y número. El femenino suele añadir <b>-e</b>: <i>petit → petite, grand → grande</i>. Muchos van <b>detrás</b> del nombre (<i>une voiture rouge</i>), pero algunos muy frecuentes van delante: <i>petit, grand, beau, bon, jeune, vieux</i>.</li>\n<li><b>Pronombres sujeto:</b> <i>je, tu, il / elle / on, nous, vous, ils / elles</i>. En francés el sujeto es <b>obligatorio</b>: no se puede decir «Suis Ana», sino <i>Je suis Ana</i>.</li>\n<li><b>Être</b> (ser/estar): <i>je suis · tu es · il est · nous sommes · vous êtes · ils sont</i>. <i>Je suis espagnol. Elle est médecin. Nous sommes à Paris.</i></li>\n<li><b>Negación:</b> se rodea el verbo con <b>ne … pas</b>: <i>Je ne suis pas français.</i> Ante vocal: <i>Il n'est pas là.</i></li>\n<li><b>Preguntas:</b> la más natural es subir la voz (<i>Tu es espagnol ?</i>) o usar <i>Est-ce que</i>: <i>Est-ce que tu es espagnol ?</i></li>\n</ul>\n<div class=\"truco\"><b>Trampa para hispanohablantes:</b> las profesiones y nacionalidades <b>no llevan artículo</b> tras <i>être</i>: <i>Il est professeur</i> (no «Il est un professeur»), salvo con adjetivo: <i>C'est un bon professeur.</i></div>",
"items": [
{
"t": "mc",
"q": "___ livre est rouge.",
"ops": [
"La",
"Le",
"Les",
"Une"
],
"ok": 1,
"exp": "Livre es masculino singular: le livre."
},
{
"t": "mc",
"q": "___ table est grande.",
"ops": [
"Le",
"La",
"Les",
"Un"
],
"ok": 1,
"exp": "Table es femenino: la table."
},
{
"t": "mc",
"q": "J'aime ___ école de ma ville.",
"ops": [
"le",
"la",
"l'",
"les"
],
"ok": 2,
"exp": "Ante vocal, le/la se convierten en l': l'école."
},
{
"t": "mc",
"q": "Ce sont ___ amis de Paul.",
"ops": [
"les",
"le",
"la",
"l'"
],
"ok": 0,
"exp": "Plural: les amis."
},
{
"t": "mc",
"q": "Elle a ___ voiture rouge.",
"ops": [
"un",
"une",
"des",
"le"
],
"ok": 1,
"exp": "Voiture es femenino: une voiture."
},
{
"t": "mc",
"q": "J'ai ___ frère et une sœur.",
"ops": [
"une",
"des",
"un",
"les"
],
"ok": 2,
"exp": "Frère es masculino: un frère."
},
{
"t": "mc",
"q": "Il y a ___ enfants dans le parc.",
"ops": [
"un",
"une",
"des",
"le"
],
"ok": 2,
"exp": "Plural indefinido: des enfants."
},
{
"t": "mc",
"q": "Une maison ___.",
"ops": [
"petit",
"petite",
"petits",
"petites"
],
"ok": 1,
"exp": "Maison es femenino singular: petite."
},
{
"t": "mc",
"q": "Des livres ___.",
"ops": [
"intéressant",
"intéressante",
"intéressants",
"intéressantes"
],
"ok": 2,
"exp": "Livres es masculino plural: intéressants."
},
{
"t": "mc",
"q": "Il est ___ .",
"ops": [
"espagnole",
"espagnol",
"espagnols",
"espagnoles"
],
"ok": 1,
"exp": "Masculino singular: espagnol."
},
{
"t": "mc",
"q": "Elle est ___ .",
"ops": [
"français",
"française",
"françaises",
"francais"
],
"ok": 1,
"exp": "Femenino singular: française."
},
{
"t": "mc",
"q": "Nous ___ étudiants.",
"ops": [
"suis",
"es",
"sommes",
"êtes"
],
"ok": 2,
"exp": "Nous sommes."
},
{
"t": "mc",
"q": "Vous ___ de Madrid ?",
"ops": [
"sont",
"êtes",
"sommes",
"es"
],
"ok": 1,
"exp": "Vous êtes."
},
{
"t": "mc",
"q": "Ils ___ au cinéma.",
"ops": [
"est",
"sont",
"êtes",
"suis"
],
"ok": 1,
"exp": "Ils sont."
},
{
"t": "mc",
"q": "¿Cómo se dice «No soy francés»?",
"ops": [
"Je suis pas français.",
"Je ne suis pas français.",
"Ne je suis français pas.",
"Je pas suis français."
],
"ok": 1,
"exp": "Ne … pas rodea al verbo."
},
{
"t": "mc",
"q": "¿Cuál es correcta?",
"ops": [
"Il est un médecin.",
"Il est médecin.",
"Il est le médecin.",
"Il médecin est."
],
"ok": 1,
"exp": "Sin artículo ante profesión."
},
{
"t": "mc",
"q": "Ante un nombre que empieza por vocal, «ne» se convierte en:",
"ops": [
"n'",
"ni",
"nu",
"no"
],
"ok": 0,
"exp": "Il n'est pas là."
},
{
"t": "mc",
"q": "Pregunta natural con «Est-ce que»:",
"ops": [
"Est-ce que tu es fatigué ?",
"Est-ce tu que es fatigué ?",
"Tu est-ce que fatigué ?",
"Que est-ce tu es fatigué ?"
],
"ok": 0,
"exp": "Est-ce que + frase afirmativa."
},
{
"t": "mc",
"q": "¿Qué pronombre sustituye a «Marie et Julie»?",
"ops": [
"ils",
"elles",
"elle",
"nous"
],
"ok": 1,
"exp": "Dos mujeres: elles."
},
{
"t": "mc",
"q": "¿Qué pronombre sustituye a «Pierre et Marie»?",
"ops": [
"elles",
"ils",
"elle",
"vous"
],
"ok": 1,
"exp": "Mixto: masculino plural, ils."
},
{
"t": "mc",
"q": "El plural de «un cheval» es:",
"ops": [
"des chevals",
"des chevaux",
"des chevales",
"des chevaus"
],
"ok": 1,
"exp": "Los nombres en -al hacen -aux: chevaux."
},
{
"t": "mc",
"q": "El plural de «un bureau» es:",
"ops": [
"des bureaus",
"des bureaux",
"des bureau",
"des bureaues"
],
"ok": 1,
"exp": "Los nombres en -eau hacen -eaux."
},
{
"t": "mc",
"q": "El femenino de «un ami» es:",
"ops": [
"une amie",
"une ami",
"un amie",
"une amis"
],
"ok": 0,
"exp": "Añade -e: une amie (misma pronunciación)."
},
{
"t": "mc",
"q": "Delante del nombre se coloca el adjetivo:",
"ops": [
"rouge",
"bleu",
"grand",
"français"
],
"ok": 2,
"exp": "Grand, petit, beau, bon, jeune, vieux van delante."
},
{
"t": "gap",
"q": "Je ___ espagnol. (être)",
"a": [
"suis"
],
"exp": "Je → suis."
},
{
"t": "gap",
"q": "Tu ___ très gentil. (être)",
"a": [
"es"
],
"exp": "Tu → es."
},
{
"t": "gap",
"q": "Elle ___ professeur. (être)",
"a": [
"est"
],
"exp": "Elle → est."
},
{
"t": "gap",
"q": "Nous ___ amis. (être)",
"a": [
"sommes"
],
"exp": "Nous → sommes."
},
{
"t": "gap",
"q": "Vous ___ de Lyon ? (être)",
"a": [
"êtes"
],
"exp": "Vous → êtes."
},
{
"t": "gap",
"q": "Elles ___ à la maison. (être)",
"a": [
"sont"
],
"exp": "Elles → sont."
},
{
"t": "gap",
"q": "Une fille ___ (grand, femenino)",
"a": [
"grande"
],
"exp": "Femenino: grande."
},
{
"t": "gap",
"q": "Des garçons ___ (petit, plural)",
"a": [
"petits"
],
"exp": "Masculino plural: petits."
},
{
"t": "gap",
"q": "___ ami de Paul est là. (el, ante vocal)",
"a": [
"l'",
"L'"
],
"exp": "L'ami."
},
{
"t": "gap",
"q": "Elle est ___ . (français, femenino)",
"a": [
"française"
],
"exp": "Femenino: française."
}
]
});

MODULO_FR({
"id": "fr_a1_g2",
"nivel": "A1",
"destreza": "gramatica",
"orden": 20,
"titulo": "Gramática 2 · Presente de los verbos en -er, avoir, aller y il y a",
"intro": "<h2>El presente de indicativo</h2>\n<ul>\n<li><b>Verbos en -er</b> (los más numerosos): se quita <i>-er</i> y se añade <b>-e, -es, -e, -ons, -ez, -ent</b>. <i>Parler: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent.</i> Las terminaciones <i>-e, -es, -ent</i> <b>no se pronuncian</b>: <i>parle, parles, parlent</i> suenan igual.</li>\n<li><b>Avoir</b> (tener): <i>j'ai · tu as · il a · nous avons · vous avez · ils ont</i>. <i>J'ai vingt ans</i> (la edad se dice con avoir, como en español).</li>\n<li><b>Aller</b> (ir): <i>je vais · tu vas · il va · nous allons · vous allez · ils vont</i>. <i>Je vais à Paris.</i></li>\n<li><b>Il y a</b> = hay: <i>Il y a un livre sur la table. Il n'y a pas de lait.</i> Tras una negación, <i>un/une/des → de</i>.</li>\n<li><b>Contracciones:</b> <i>à + le = au</i>, <i>à + les = aux</i>; <i>de + le = du</i>, <i>de + les = des</i>. <i>Je vais au marché. Je viens du bureau.</i></li>\n<li><b>Preposiciones de lugar:</b> <i>à Paris</i> (ciudad), <i>en France / en Espagne</i> (país femenino), <i>au Portugal</i> (país masculino).</li>\n<li><b>Liaison y elisión:</b> <i>Nous avons</i> se pronuncia «nous-z-avons». Con h muda se hace igual: <i>les-z-hommes</i>.</li>\n<li><b>Interrogativos:</b> <i>Où ? Quand ? Comment ? Pourquoi ? Combien ? Qui ? Que / Qu'est-ce que ?</i></li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> «hay» NO es <i>il a</i>. «Hay un problema» = <i>Il y a un problème</i>. Y «estoy bien» = <i>Je vais bien</i> (con aller), no «je suis bien».</div>",
"items": [
{
"t": "mc",
"q": "Je ___ français.",
"ops": [
"parles",
"parle",
"parlons",
"parlent"
],
"ok": 1,
"exp": "Je → parle."
},
{
"t": "mc",
"q": "Tu ___ le piano.",
"ops": [
"joue",
"joues",
"jouons",
"jouez"
],
"ok": 1,
"exp": "Tu → joues."
},
{
"t": "mc",
"q": "Nous ___ à la maison.",
"ops": [
"restez",
"restons",
"restent",
"reste"
],
"ok": 1,
"exp": "Nous → restons."
},
{
"t": "mc",
"q": "Vous ___ beaucoup.",
"ops": [
"travaillons",
"travaille",
"travaillez",
"travaillent"
],
"ok": 2,
"exp": "Vous → travaillez."
},
{
"t": "mc",
"q": "Elles ___ au restaurant.",
"ops": [
"mange",
"manges",
"mangent",
"mangeons"
],
"ok": 2,
"exp": "Elles → mangent (-ent no se pronuncia)."
},
{
"t": "mc",
"q": "J'___ vingt ans.",
"ops": [
"suis",
"ai",
"ait",
"as"
],
"ok": 1,
"exp": "La edad se dice con avoir: j'ai."
},
{
"t": "mc",
"q": "Il ___ un chat.",
"ops": [
"a",
"as",
"ont",
"avez"
],
"ok": 0,
"exp": "Il → a."
},
{
"t": "mc",
"q": "Nous ___ une voiture.",
"ops": [
"avons",
"avez",
"ont",
"ai"
],
"ok": 0,
"exp": "Nous → avons."
},
{
"t": "mc",
"q": "Ils ___ faim.",
"ops": [
"a",
"avez",
"ont",
"ons"
],
"ok": 2,
"exp": "Ils → ont."
},
{
"t": "mc",
"q": "Je ___ au travail.",
"ops": [
"vas",
"va",
"vais",
"allez"
],
"ok": 2,
"exp": "Je → vais."
},
{
"t": "mc",
"q": "Nous ___ à Paris.",
"ops": [
"allons",
"allez",
"vont",
"vais"
],
"ok": 0,
"exp": "Nous → allons."
},
{
"t": "mc",
"q": "Ils ___ au cinéma.",
"ops": [
"va",
"vas",
"vont",
"allons"
],
"ok": 2,
"exp": "Ils → vont."
},
{
"t": "mc",
"q": "«Hay un libro» se dice:",
"ops": [
"Il a un livre.",
"Il y a un livre.",
"Y a il livre.",
"Il est un livre."
],
"ok": 1,
"exp": "Hay = il y a."
},
{
"t": "mc",
"q": "Il n'y a pas ___ lait.",
"ops": [
"du",
"de",
"des",
"le"
],
"ok": 1,
"exp": "Tras negación: de."
},
{
"t": "mc",
"q": "Je vais ___ marché.",
"ops": [
"à le",
"au",
"aux",
"du"
],
"ok": 1,
"exp": "à + le = au."
},
{
"t": "mc",
"q": "Je viens ___ bureau.",
"ops": [
"de le",
"du",
"des",
"au"
],
"ok": 1,
"exp": "de + le = du."
},
{
"t": "mc",
"q": "Il habite ___ Espagne.",
"ops": [
"à",
"au",
"en",
"aux"
],
"ok": 2,
"exp": "País femenino: en Espagne."
},
{
"t": "mc",
"q": "Ils vont ___ Portugal.",
"ops": [
"en",
"à",
"au",
"aux"
],
"ok": 2,
"exp": "País masculino: au Portugal."
},
{
"t": "mc",
"q": "¿Cómo se dice «¿Dónde vives?»",
"ops": [
"Où tu habites ?",
"Quand tu habites ?",
"Comment tu habites ?",
"Qui tu habites ?"
],
"ok": 0,
"exp": "Où = dónde."
},
{
"t": "mc",
"q": "«Pourquoi» significa:",
"ops": [
"cuándo",
"por qué",
"cómo",
"cuánto"
],
"ok": 1,
"exp": "Pourquoi = por qué."
},
{
"t": "mc",
"q": "Pronunciación: «ils parlent» suena igual que:",
"ops": [
"il parle",
"nous parlons",
"vous parlez",
"j'ai parlé"
],
"ok": 0,
"exp": "-ent final no se pronuncia."
},
{
"t": "mc",
"q": "«Estoy bien» se dice:",
"ops": [
"Je suis bien.",
"Je vais bien.",
"J'ai bien.",
"Je fais bien."
],
"ok": 1,
"exp": "Je vais bien."
},
{
"t": "gap",
"q": "Tu ___ à la maison. (rester)",
"a": [
"restes"
],
"exp": "Tu → restes."
},
{
"t": "gap",
"q": "Elle ___ le français. (étudier)",
"a": [
"étudie"
],
"exp": "Elle → étudie."
},
{
"t": "gap",
"q": "Nous ___ le café. (aimer)",
"a": [
"aimons"
],
"exp": "Nous → aimons."
},
{
"t": "gap",
"q": "Vous ___ un frère ? (avoir)",
"a": [
"avez"
],
"exp": "Vous → avez."
},
{
"t": "gap",
"q": "Tu ___ soif. (avoir)",
"a": [
"as"
],
"exp": "Tu → as."
},
{
"t": "gap",
"q": "Je ___ à l'école. (aller)",
"a": [
"vais"
],
"exp": "Je → vais."
},
{
"t": "gap",
"q": "Vous ___ à Lyon. (aller)",
"a": [
"allez"
],
"exp": "Vous → allez."
},
{
"t": "gap",
"q": "Il ___ ___ de problème. (hay, negativo)",
"a": [
"n'y a pas"
],
"exp": "Il n'y a pas de problème."
},
{
"t": "gap",
"q": "Je vais ___ États-Unis. (a los)",
"a": [
"aux"
],
"exp": "à + les = aux."
},
{
"t": "gap",
"q": "Elle revient ___ cinéma. (del)",
"a": [
"du"
],
"exp": "de + le = du."
}
]
});

MODULO_FR({
"id": "fr_a1_g3",
"nivel": "A1",
"destreza": "gramatica",
"orden": 30,
"titulo": "Gramática 3 · Verbos irregulares, posesivos y rutinas",
"intro": "<h2>Más verbos y palabras clave</h2>\n<ul>\n<li><b>Faire</b> (hacer): <i>je fais · tu fais · il fait · nous faisons · vous faites · ils font</i>. <i>Il fait beau</i> (hace buen tiempo).</li>\n<li><b>Prendre</b> (tomar/coger): <i>je prends · tu prends · il prend · nous prenons · vous prenez · ils prennent</i>.</li>\n<li><b>Vouloir / pouvoir / devoir:</b> <i>je veux, je peux, je dois</i>. Van con infinitivo: <i>Je veux manger. Tu peux venir ?</i></li>\n<li><b>Venir</b> (venir): <i>je viens · tu viens · il vient · nous venons · vous venez · ils viennent</i>.</li>\n<li><b>Verbos pronominales:</b> <i>se lever, se laver, s'appeler</i>: <i>Je me lève à sept heures. Je m'appelle Ana.</i></li>\n<li><b>Posesivos</b> (concuerdan con lo poseído, no con el poseedor): <i>mon / ma / mes · ton / ta / tes · son / sa / ses · notre / nos · votre / vos · leur / leurs</i>. <i>Son père</i> = su padre (de él o de ella). Ante vocal, femenino usa <i>mon</i>: <i>mon amie</i>.</li>\n<li><b>Demostrativos:</b> <i>ce / cet / cette / ces</i>: <i>ce livre, cet homme, cette maison, ces enfants</i>.</li>\n<li><b>La hora:</b> <i>Il est trois heures. Il est midi et demi. À huit heures et quart.</i></li>\n<li><b>Momentos del día:</b> <i>le matin, l'après-midi, le soir</i>; días: <i>lundi, mardi, mercredi…</i> (sin mayúscula).</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> el posesivo concuerda con la cosa poseída: «su madre» = <i>sa mère</i> (tanto si es de él como de ella).</div>",
"items": [
{
"t": "mc",
"q": "Je ___ mes devoirs.",
"ops": [
"fais",
"fait",
"faites",
"font"
],
"ok": 0,
"exp": "Je → fais."
},
{
"t": "mc",
"q": "Nous ___ du sport.",
"ops": [
"faisons",
"faites",
"font",
"fais"
],
"ok": 0,
"exp": "Nous → faisons."
},
{
"t": "mc",
"q": "Ils ___ le petit-déjeuner.",
"ops": [
"fait",
"faisons",
"font",
"faites"
],
"ok": 2,
"exp": "Ils → font."
},
{
"t": "mc",
"q": "Tu ___ le bus ?",
"ops": [
"prend",
"prends",
"prenez",
"prennent"
],
"ok": 1,
"exp": "Tu → prends."
},
{
"t": "mc",
"q": "Ils ___ un taxi.",
"ops": [
"prend",
"prenons",
"prennent",
"prenez"
],
"ok": 2,
"exp": "Ils → prennent."
},
{
"t": "mc",
"q": "Je ___ boire de l'eau.",
"ops": [
"veut",
"veux",
"voulons",
"veulent"
],
"ok": 1,
"exp": "Je → veux."
},
{
"t": "mc",
"q": "Tu ___ venir ?",
"ops": [
"peut",
"peux",
"pouvez",
"peuvent"
],
"ok": 1,
"exp": "Tu → peux."
},
{
"t": "mc",
"q": "Nous ___ partir.",
"ops": [
"dois",
"doit",
"devons",
"doivent"
],
"ok": 2,
"exp": "Nous → devons."
},
{
"t": "mc",
"q": "Il ___ de Madrid.",
"ops": [
"vient",
"viens",
"venez",
"viennent"
],
"ok": 0,
"exp": "Il → vient."
},
{
"t": "mc",
"q": "Je ___ à sept heures.",
"ops": [
"me lève",
"se lève",
"te lèves",
"nous levons"
],
"ok": 0,
"exp": "Je me lève."
},
{
"t": "mc",
"q": "Elle ___ Marie.",
"ops": [
"m'appelle",
"t'appelles",
"s'appelle",
"nous appelons"
],
"ok": 2,
"exp": "Elle s'appelle."
},
{
"t": "mc",
"q": "C'est ___ ami. (mi, amiga)",
"ops": [
"ma",
"mon",
"mes",
"mien"
],
"ok": 1,
"exp": "Ante vocal: mon amie."
},
{
"t": "mc",
"q": "Voici ___ mère. (su, de él)",
"ops": [
"son",
"sa",
"ses",
"leur"
],
"ok": 1,
"exp": "Mère es femenino: sa mère."
},
{
"t": "mc",
"q": "Ce sont ___ frères. (nuestros)",
"ops": [
"notre",
"nos",
"nous",
"leur"
],
"ok": 1,
"exp": "Plural: nos frères."
},
{
"t": "mc",
"q": "Ils aiment ___ maison. (su, de ellos)",
"ops": [
"leur",
"leurs",
"sa",
"ses"
],
"ok": 0,
"exp": "Singular: leur maison."
},
{
"t": "mc",
"q": "___ homme est grand.",
"ops": [
"Ce",
"Cet",
"Cette",
"Ces"
],
"ok": 1,
"exp": "Masculino ante vocal: cet homme."
},
{
"t": "mc",
"q": "___ maison est belle.",
"ops": [
"Ce",
"Cet",
"Cette",
"Ces"
],
"ok": 2,
"exp": "Femenino: cette maison."
},
{
"t": "mc",
"q": "«Son las tres» se dice:",
"ops": [
"Il est trois heures.",
"Il a trois heures.",
"C'est trois heures.",
"Ils sont trois heures."
],
"ok": 0,
"exp": "Il est trois heures."
},
{
"t": "mc",
"q": "«A las ocho y cuarto»:",
"ops": [
"À huit heures et quart.",
"À huit heures quart.",
"Huit et quart heures.",
"À huit et heures quart."
],
"ok": 0,
"exp": "À huit heures et quart."
},
{
"t": "mc",
"q": "«Lunes» en francés:",
"ops": [
"Lundi",
"lundi",
"Lunes",
"lundí"
],
"ok": 1,
"exp": "Los días van en minúscula: lundi."
},
{
"t": "mc",
"q": "Il ___ beau aujourd'hui.",
"ops": [
"est",
"fait",
"a",
"va"
],
"ok": 1,
"exp": "Il fait beau."
},
{
"t": "mc",
"q": "«Quiero» se dice:",
"ops": [
"Je peux",
"Je veux",
"Je dois",
"Je vais"
],
"ok": 1,
"exp": "Vouloir = querer."
},
{
"t": "mc",
"q": "«Debo trabajar» se dice:",
"ops": [
"Je veux travailler.",
"Je peux travailler.",
"Je dois travailler.",
"Je vais travailler."
],
"ok": 2,
"exp": "Devoir = deber."
},
{
"t": "gap",
"q": "Nous ___ la cuisine. (faire)",
"a": [
"faisons"
],
"exp": "Nous → faisons."
},
{
"t": "gap",
"q": "Vous ___ du café ? (prendre)",
"a": [
"prenez"
],
"exp": "Vous → prenez."
},
{
"t": "gap",
"q": "Je ___ aller au cinéma. (vouloir)",
"a": [
"veux"
],
"exp": "Je → veux."
},
{
"t": "gap",
"q": "On ___ partir. (pouvoir)",
"a": [
"peut"
],
"exp": "On → peut."
},
{
"t": "gap",
"q": "Tu ___ de Barcelone ? (venir)",
"a": [
"viens"
],
"exp": "Tu → viens."
},
{
"t": "gap",
"q": "Elle ___ à huit heures. (se lever)",
"a": [
"se lève"
],
"exp": "Elle → se lève."
},
{
"t": "gap",
"q": "Je ___ Pablo. (s'appeler)",
"a": [
"m'appelle"
],
"exp": "Je → m'appelle."
},
{
"t": "gap",
"q": "___ père est médecin. (tu)",
"a": [
"Ton",
"ton"
],
"exp": "Père masculino: ton père."
},
{
"t": "gap",
"q": "___ amie est ici. (mi)",
"a": [
"Mon",
"mon"
],
"exp": "Ante vocal: mon amie."
},
{
"t": "gap",
"q": "___ enfants sont là. (estos)",
"a": [
"Ces",
"ces"
],
"exp": "Plural: ces enfants."
}
]
});

