/* Gramática A2 del curso de francés. */
MODULO_FR({
"id": "fr_a2_g1",
"nivel": "A2",
"destreza": "gramatica",
"orden": 10,
"titulo": "Gramática 1 · Passé composé",
"intro": "<h2>El pasado con «avoir» o «être»</h2>\n<ul>\n<li><b>Formación:</b> auxiliar (<i>avoir</i> o <i>être</i>) en presente + <b>participio pasado</b>. <i>J'ai mangé. Elle est partie.</i></li>\n<li><b>Participios regulares:</b> -er → <b>-é</b> (<i>parlé</i>), -ir → <b>-i</b> (<i>fini</i>), -re → <b>-u</b> (<i>vendu</i>).</li>\n<li><b>Irregulares frecuentes:</b> <i>avoir → eu, être → été, faire → fait, prendre → pris, voir → vu, boire → bu, pouvoir → pu, vouloir → voulu, dire → dit, écrire → écrit, mettre → mis, venir → venu</i>.</li>\n<li><b>Con «être»</b> van los verbos de movimiento y cambio (<i>aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, devenir</i>) y <b>todos los pronominales</b> (<i>se lever → je me suis levé</i>). El participio <b>concuerda con el sujeto</b>: <i>Elle est allée. Ils sont partis.</i></li>\n<li><b>Con «avoir»</b>, el participio no concuerda con el sujeto, pero sí con un <b>COD que va delante</b>: <i>Les clés que j'ai perdues.</i></li>\n<li><b>Negación:</b> <i>ne … pas</i> rodea al auxiliar: <i>Je n'ai pas mangé. Elle n'est pas venue.</i></li>\n<li><b>Marcadores:</b> <i>hier, la semaine dernière, il y a deux jours, ce matin, en 2020</i>.</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> «Ayer fui» = <i>Hier, je suis allé(e)</i> (con être). Y el pasado francés conversacional se usa para casi todo lo ya terminado: no existe un equivalente directo al «pretérito indefinido» hablado.</div>",
"items": [
{
"t": "mc",
"q": "Hier, j'___ un film.",
"ops": [
"ai regardé",
"suis regardé",
"a regardé",
"ai regardée"
],
"ok": 0,
"exp": "Regarder usa avoir: j'ai regardé."
},
{
"t": "mc",
"q": "Elle ___ à Paris la semaine dernière.",
"ops": [
"a allé",
"est allée",
"est allé",
"a allée"
],
"ok": 1,
"exp": "Aller usa être y concuerda: est allée."
},
{
"t": "mc",
"q": "Nous ___ au cinéma hier soir.",
"ops": [
"avons allés",
"sommes allés",
"sommes allé",
"avons allé"
],
"ok": 1,
"exp": "Nous sommes allés."
},
{
"t": "mc",
"q": "Ils ___ à la fête.",
"ops": [
"ont venu",
"sont venus",
"sont venu",
"ont venus"
],
"ok": 1,
"exp": "Venir usa être: sont venus."
},
{
"t": "mc",
"q": "Participio de «faire»:",
"ops": [
"fais",
"fait",
"faisé",
"faite"
],
"ok": 1,
"exp": "Faire → fait."
},
{
"t": "mc",
"q": "Participio de «prendre»:",
"ops": [
"pris",
"prendu",
"prené",
"prit"
],
"ok": 0,
"exp": "Prendre → pris."
},
{
"t": "mc",
"q": "Participio de «être»:",
"ops": [
"été",
"étu",
"eté",
"étais"
],
"ok": 0,
"exp": "Être → été."
},
{
"t": "mc",
"q": "Participio de «avoir»:",
"ops": [
"avu",
"eu",
"ayé",
"avé"
],
"ok": 1,
"exp": "Avoir → eu."
},
{
"t": "mc",
"q": "Participio de «voir»:",
"ops": [
"voyé",
"vu",
"voit",
"vi"
],
"ok": 1,
"exp": "Voir → vu."
},
{
"t": "mc",
"q": "Participio de «finir»:",
"ops": [
"finé",
"fini",
"finu",
"finit"
],
"ok": 1,
"exp": "Verbos en -ir: -i."
},
{
"t": "mc",
"q": "Participio de «vendre»:",
"ops": [
"vendé",
"vendi",
"vendu",
"vend"
],
"ok": 2,
"exp": "Verbos en -re: -u."
},
{
"t": "mc",
"q": "Je me ___ à sept heures. (se lever)",
"ops": [
"suis levé",
"ai levé",
"es levé",
"me ai levé"
],
"ok": 0,
"exp": "Pronominales: être."
},
{
"t": "mc",
"q": "Elle s'est ___ tôt.",
"ops": [
"levé",
"levée",
"levés",
"lever"
],
"ok": 1,
"exp": "Concuerda con el sujeto femenino: levée."
},
{
"t": "mc",
"q": "Elles sont ___ à midi. (partir)",
"ops": [
"parti",
"partie",
"partis",
"parties"
],
"ok": 3,
"exp": "Femenino plural: parties."
},
{
"t": "mc",
"q": "Je ___ pas mangé.",
"ops": [
"n'ai",
"ne ai",
"ai ne",
"n'est"
],
"ok": 0,
"exp": "Je n'ai pas mangé."
},
{
"t": "mc",
"q": "Il ___ pas venu.",
"ops": [
"n'a",
"n'est",
"ne est",
"n'ai"
],
"ok": 1,
"exp": "Il n'est pas venu."
},
{
"t": "mc",
"q": "Les clés que j'ai ___ sont sur la table. (perdre)",
"ops": [
"perdu",
"perdue",
"perdus",
"perdues"
],
"ok": 3,
"exp": "El COD «les clés» va delante: perdues."
},
{
"t": "mc",
"q": "«Ayer comí con Pierre» se dice:",
"ops": [
"Hier, j'ai mangé avec Pierre.",
"Hier, je suis mangé avec Pierre.",
"Hier, je mange avec Pierre.",
"Hier, j'avais mangé Pierre."
],
"ok": 0,
"exp": "Avoir + mangé."
},
{
"t": "mc",
"q": "«Nació en 1990» se dice:",
"ops": [
"Il a né en 1990.",
"Il est né en 1990.",
"Il naît en 1990.",
"Il est naître en 1990."
],
"ok": 1,
"exp": "Naître usa être: il est né."
},
{
"t": "mc",
"q": "«Se cayó» se dice:",
"ops": [
"Il est tombé.",
"Il a tombé.",
"Il s'est tombé.",
"Il tombe."
],
"ok": 0,
"exp": "Tomber usa être."
},
{
"t": "mc",
"q": "«Il y a» en pasado significa:",
"ops": [
"hay",
"hace (tiempo)",
"habrá",
"había"
],
"ok": 1,
"exp": "Il y a deux jours = hace dos días."
},
{
"t": "mc",
"q": "«Hace tres años que vivo aquí» se dice:",
"ops": [
"J'habite ici depuis trois ans.",
"J'habite ici il y a trois ans.",
"J'ai habité ici depuis trois ans.",
"J'habitais ici trois ans."
],
"ok": 0,
"exp": "Depuis + presente para algo que continúa."
},
{
"t": "mc",
"q": "Con «sortir», si lleva COD («sortir le chien») se usa:",
"ops": [
"être",
"avoir",
"los dos igual",
"ninguno"
],
"ok": 1,
"exp": "J'ai sorti le chien; je suis sorti de la maison."
},
{
"t": "gap",
"q": "Hier, nous ___ au restaurant. (aller)",
"a": [
"sommes allés"
],
"exp": "Nous sommes allés."
},
{
"t": "gap",
"q": "Elle ___ un livre. (lire)",
"a": [
"a lu"
],
"exp": "Lire → lu."
},
{
"t": "gap",
"q": "J'___ un café. (boire)",
"a": [
"ai bu"
],
"exp": "Boire → bu."
},
{
"t": "gap",
"q": "Tu ___ mon message ? (recevoir)",
"a": [
"as reçu"
],
"exp": "Recevoir → reçu."
},
{
"t": "gap",
"q": "Il ___ le film. (voir)",
"a": [
"a vu"
],
"exp": "Voir → vu."
},
{
"t": "gap",
"q": "Ils ___ tard. (arriver)",
"a": [
"sont arrivés"
],
"exp": "Arriver usa être."
},
{
"t": "gap",
"q": "Elle ___ à Madrid. (naître)",
"a": [
"est née"
],
"exp": "Naître usa être, femenino: née."
},
{
"t": "gap",
"q": "Hier, je n'___ pas dormi. (avoir)",
"a": [
"ai"
],
"exp": "Je n'ai pas dormi."
},
{
"t": "gap",
"q": "Nous nous ___ à huit heures. (se réveiller)",
"a": [
"sommes réveillés"
],
"exp": "Pronominal: sommes réveillés."
},
{
"t": "gap",
"q": "Elle ___ la porte. (ouvrir)",
"a": [
"a ouvert"
],
"exp": "Ouvrir → ouvert."
},
{
"t": "gap",
"q": "Vous ___ mon livre ? (prendre)",
"a": [
"avez pris"
],
"exp": "Prendre → pris."
}
]
});

MODULO_FR({
"id": "fr_a2_g2",
"nivel": "A2",
"destreza": "gramatica",
"orden": 20,
"titulo": "Gramática 2 · Imparfait, futur proche y futur simple",
"intro": "<h2>Tres tiempos para hablar del tiempo</h2>\n<ul>\n<li><b>Imparfait</b> (pretérito imperfecto): descripciones, hábitos y acciones en curso en el pasado. Raíz de <i>nous</i> en presente sin -ons + <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. <i>Nous parlons → je parlais.</i> Excepción: <i>être → j'étais</i>.</li>\n<li><b>Imparfait vs passé composé:</b> el imparfait es el fondo («llovía, estaba cansado») y el passé composé es la acción puntual («llamó, entré»). <i>Il pleuvait quand je suis sorti.</i></li>\n<li><b>Futur proche:</b> <i>aller</i> + infinitivo: <i>Je vais partir. Il va pleuvoir.</i></li>\n<li><b>Futur simple:</b> infinitivo + <b>-ai, -as, -a, -ons, -ez, -ont</b>: <i>je parlerai, tu finiras, il vendra</i>. Los verbos en -re pierden la e: <i>vendre → je vendrai</i>.</li>\n<li><b>Irregulares del futuro:</b> <i>être → serai, avoir → aurai, aller → irai, faire → ferai, venir → viendrai, pouvoir → pourrai, vouloir → voudrai, voir → verrai, devoir → devrai</i>.</li>\n<li><b>Con «si»:</b> <i>Si + presente → futuro</i>: <i>S'il pleut, je resterai.</i></li>\n<li><b>Depuis / pendant / il y a:</b> <i>depuis</i> (desde, sigue), <i>pendant</i> (durante), <i>il y a</i> (hace).</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> el francés NO usa el presente de subjuntivo tras «si»: <i>Si tu viens</i> (no «si tu viennes»).</div>",
"items": [
{
"t": "mc",
"q": "Quand j'étais petit, je ___ au foot.",
"ops": [
"jouais",
"joue",
"ai joué",
"jouerai"
],
"ok": 0,
"exp": "Hábito en el pasado: imparfait."
},
{
"t": "mc",
"q": "Nous ___ à la plage tous les étés. (aller)",
"ops": [
"allons",
"sommes allés",
"allions",
"irons"
],
"ok": 2,
"exp": "Hábito pasado: allions."
},
{
"t": "mc",
"q": "Il ___ beau hier. (faire)",
"ops": [
"a fait",
"faisait",
"fait",
"fera"
],
"ok": 1,
"exp": "Descripción del tiempo: faisait."
},
{
"t": "mc",
"q": "Tu ___ fatigué ce matin. (être)",
"ops": [
"étais",
"as été",
"es",
"seras"
],
"ok": 0,
"exp": "Estado en el pasado: étais."
},
{
"t": "mc",
"q": "Ils ___ quand tu es arrivé. (manger)",
"ops": [
"ont mangé",
"mangent",
"mangeaient",
"mangeront"
],
"ok": 2,
"exp": "Acción en curso: mangeaient."
},
{
"t": "mc",
"q": "Il pleuvait quand je ___ .",
"ops": [
"suis sorti",
"sortais",
"sortirai",
"sors"
],
"ok": 0,
"exp": "Acción puntual: suis sorti."
},
{
"t": "mc",
"q": "Je ___ voir un film ce soir.",
"ops": [
"vais",
"vas",
"va",
"allons"
],
"ok": 0,
"exp": "Futur proche: je vais voir."
},
{
"t": "mc",
"q": "Il ___ pleuvoir.",
"ops": [
"vas",
"va",
"vont",
"vais"
],
"ok": 1,
"exp": "Il va pleuvoir."
},
{
"t": "mc",
"q": "Demain, je ___ au travail. (aller)",
"ops": [
"vais",
"irai",
"allais",
"suis allé"
],
"ok": 1,
"exp": "Futuro simple de aller: irai."
},
{
"t": "mc",
"q": "Nous ___ à Paris l'année prochaine. (être)",
"ops": [
"sommes",
"étions",
"serons",
"avons été"
],
"ok": 2,
"exp": "Futuro de être: serons."
},
{
"t": "mc",
"q": "Tu ___ ton cadeau demain. (avoir)",
"ops": [
"as",
"auras",
"avais",
"a eu"
],
"ok": 1,
"exp": "Futuro de avoir: auras."
},
{
"t": "mc",
"q": "Elle ___ un gâteau. (faire, futuro)",
"ops": [
"fera",
"fait",
"faisait",
"fairera"
],
"ok": 0,
"exp": "Faire → ferai/fera."
},
{
"t": "mc",
"q": "Ils ___ nous voir. (venir, futuro)",
"ops": [
"viendront",
"viennent",
"venaient",
"venaront"
],
"ok": 0,
"exp": "Venir → viendront."
},
{
"t": "mc",
"q": "Je ne ___ pas venir. (pouvoir, futuro)",
"ops": [
"peux",
"pourrai",
"pouvais",
"puisse"
],
"ok": 1,
"exp": "Pouvoir → pourrai."
},
{
"t": "mc",
"q": "S'il ___ , je resterai à la maison.",
"ops": [
"pleut",
"pleuvra",
"pleuvrait",
"pleuvait"
],
"ok": 0,
"exp": "Si + presente."
},
{
"t": "mc",
"q": "Si tu ___ , nous irons au cinéma.",
"ops": [
"viendras",
"viens",
"viendrais",
"viennes"
],
"ok": 1,
"exp": "Si + presente: viens."
},
{
"t": "mc",
"q": "«Vivo aquí desde hace tres años»:",
"ops": [
"J'habite ici depuis trois ans.",
"J'habite ici pendant trois ans.",
"J'habite ici il y a trois ans.",
"J'habitais ici dans trois ans."
],
"ok": 0,
"exp": "Depuis."
},
{
"t": "mc",
"q": "«Estudié durante dos horas»:",
"ops": [
"J'ai étudié pendant deux heures.",
"J'ai étudié depuis deux heures.",
"J'ai étudié il y a deux heures.",
"J'étudiais deux heures."
],
"ok": 0,
"exp": "Pendant."
},
{
"t": "mc",
"q": "«Llamó hace una hora»:",
"ops": [
"Il a appelé il y a une heure.",
"Il a appelé depuis une heure.",
"Il a appelé pendant une heure.",
"Il appelle une heure."
],
"ok": 0,
"exp": "Il y a."
},
{
"t": "mc",
"q": "Imparfait de «nous finissons» (je):",
"ops": [
"je finissais",
"je finis",
"je finirai",
"je finissai"
],
"ok": 0,
"exp": "Nous finissons → je finissais."
},
{
"t": "mc",
"q": "Imparfait de «être» (nous):",
"ops": [
"nous étions",
"nous soyons",
"nous serons",
"nous avons été"
],
"ok": 0,
"exp": "Étions."
},
{
"t": "mc",
"q": "Futuro de «vendre» (tu):",
"ops": [
"tu vendras",
"tu vendres",
"tu vendreras",
"tu vendais"
],
"ok": 0,
"exp": "-re pierde la e: vendras."
},
{
"t": "gap",
"q": "Quand j'étais enfant, je ___ beaucoup. (lire)",
"a": [
"lisais"
],
"exp": "Imparfait."
},
{
"t": "gap",
"q": "Nous ___ au parc le dimanche. (aller)",
"a": [
"allions"
],
"exp": "Imparfait."
},
{
"t": "gap",
"q": "Il ___ très chaud. (faire, pasado)",
"a": [
"faisait"
],
"exp": "Faisait."
},
{
"t": "gap",
"q": "Je ___ appeler demain. (futur proche)",
"a": [
"vais"
],
"exp": "Je vais appeler."
},
{
"t": "gap",
"q": "Elle ___ à l'heure. (arriver, futuro)",
"a": [
"arrivera"
],
"exp": "Arrivera."
},
{
"t": "gap",
"q": "Nous ___ une maison. (acheter, futuro)",
"a": [
"achèterons"
],
"exp": "Acheter → j'achèterai."
},
{
"t": "gap",
"q": "Tu ___ ton frère. (voir, futuro)",
"a": [
"verras"
],
"exp": "Voir → verr-."
},
{
"t": "gap",
"q": "Je ___ faire mes devoirs. (devoir, futuro)",
"a": [
"devrai"
],
"exp": "Devoir → devr-."
},
{
"t": "gap",
"q": "Si tu ___ , je viendrai. (vouloir, presente)",
"a": [
"veux"
],
"exp": "Si + presente."
},
{
"t": "gap",
"q": "Elle habite ici ___ cinq ans. (desde hace)",
"a": [
"depuis"
],
"exp": "Depuis."
},
{
"t": "gap",
"q": "Je suis parti ___ trois jours. (hace)",
"a": [
"il y a"
],
"exp": "Il y a."
}
]
});

MODULO_FR({
"id": "fr_a2_g3",
"nivel": "A2",
"destreza": "gramatica",
"orden": 30,
"titulo": "Gramática 3 · Partitivos, comparativos, pronombres y cantidades",
"intro": "<h2>Cosas incontables, comparar y pronombres</h2>\n<ul>\n<li><b>Partitivo:</b> <i>du / de la / de l' / des</i> para cantidades no contables: <i>Je mange du pain. Je bois de l'eau.</i> Tras negación y cantidad: <b>de</b>: <i>Je ne mange pas de pain. Beaucoup de gens.</i></li>\n<li><b>Cantidades:</b> <i>un peu de, beaucoup de, trop de, assez de, un kilo de, une bouteille de</i>.</li>\n<li><b>Comparativos:</b> <i>plus … que, moins … que, aussi … que</i>. <i>Il est plus grand que moi.</i> Irregulares: <i>bon → meilleur, bien → mieux</i>.</li>\n<li><b>Superlativos:</b> <i>le plus, la plus, les plus</i>: <i>C'est le plus grand.</i></li>\n<li><b>Pronombres COD:</b> <i>me, te, le/la, nous, vous, les</i> van <b>delante del verbo</b>: <i>Je le vois. Je ne la connais pas.</i></li>\n<li><b>Pronombres COI:</b> <i>me, te, lui, nous, vous, leur</i>: <i>Je lui parle. Je leur téléphone.</i></li>\n<li><b>Y</b> sustituye a «à + lugar/cosa»: <i>J'y vais.</i> <b>En</b> sustituye a «de + cosa» o una cantidad: <i>J'en veux. J'en ai trois.</i></li>\n<li><b>Imperativo:</b> como el presente sin sujeto: <i>Parle ! Parlons ! Parlez !</i> (<i>tu parles → parle</i>). Negativo: <i>Ne parle pas !</i></li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> no se dice «Je mange le pain» para «como pan» en general. Para cosas no contables: <i>du pain</i>. Y «mejor» es <i>meilleur</i> (adjetivo) o <i>mieux</i> (adverbio): <i>C'est meilleur. Il chante mieux.</i></div>",
"items": [
{
"t": "mc",
"q": "Je mange ___ pain.",
"ops": [
"le",
"du",
"de",
"des"
],
"ok": 1,
"exp": "Partitivo masculino: du."
},
{
"t": "mc",
"q": "Elle boit ___ eau.",
"ops": [
"du",
"de la",
"de l'",
"des"
],
"ok": 2,
"exp": "Ante vocal: de l'eau."
},
{
"t": "mc",
"q": "Il mange ___ viande.",
"ops": [
"du",
"de la",
"de l'",
"des"
],
"ok": 1,
"exp": "Femenino: de la."
},
{
"t": "mc",
"q": "Je ne mange pas ___ pain.",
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
"q": "Il y a beaucoup ___ gens.",
"ops": [
"des",
"de",
"du",
"les"
],
"ok": 1,
"exp": "Cantidad + de."
},
{
"t": "mc",
"q": "Un kilo ___ pommes.",
"ops": [
"des",
"de",
"du",
"les"
],
"ok": 1,
"exp": "Medida + de."
},
{
"t": "mc",
"q": "Il est ___ grand que moi.",
"ops": [
"plus",
"aussi",
"le plus",
"trop"
],
"ok": 0,
"exp": "Plus … que."
},
{
"t": "mc",
"q": "Elle est ___ grande que lui. (igual)",
"ops": [
"plus",
"moins",
"aussi",
"trop"
],
"ok": 2,
"exp": "Aussi … que."
},
{
"t": "mc",
"q": "C'est ___ livre. (el mejor)",
"ops": [
"le plus bon",
"le meilleur",
"le mieux",
"le bonne"
],
"ok": 1,
"exp": "Bon → meilleur."
},
{
"t": "mc",
"q": "Il chante ___ que toi. (mejor)",
"ops": [
"meilleur",
"mieux",
"plus bien",
"plus bon"
],
"ok": 1,
"exp": "Bien → mieux."
},
{
"t": "mc",
"q": "Je ___ vois. (a él)",
"ops": [
"le",
"lui",
"l'y",
"en"
],
"ok": 0,
"exp": "COD: le."
},
{
"t": "mc",
"q": "Je ___ connais. (a ella)",
"ops": [
"lui",
"la",
"en",
"y"
],
"ok": 1,
"exp": "COD: la."
},
{
"t": "mc",
"q": "Je ___ parle. (a él)",
"ops": [
"le",
"lui",
"leur",
"en"
],
"ok": 1,
"exp": "COI: lui."
},
{
"t": "mc",
"q": "Je ___ téléphone. (a ellos)",
"ops": [
"les",
"leur",
"lui",
"y"
],
"ok": 1,
"exp": "COI: leur."
},
{
"t": "mc",
"q": "Tu vas à Paris ? Oui, j'___ vais.",
"ops": [
"y",
"en",
"le",
"lui"
],
"ok": 0,
"exp": "Y sustituye a «à Paris»."
},
{
"t": "mc",
"q": "Tu veux du café ? Oui, j'___ veux.",
"ops": [
"y",
"en",
"le",
"lui"
],
"ok": 1,
"exp": "En sustituye a «du café»."
},
{
"t": "mc",
"q": "¿Tienes hermanos? — Sí, tengo dos.",
"ops": [
"Oui, j'en ai deux.",
"Oui, j'y ai deux.",
"Oui, je les ai deux.",
"Oui, j'ai deux."
],
"ok": 0,
"exp": "En + cantidad."
},
{
"t": "mc",
"q": "Imperativo de «parler» (tu):",
"ops": [
"Parle !",
"Parles !",
"Parlez !",
"Parlons !"
],
"ok": 0,
"exp": "Tu: parle (sin s)."
},
{
"t": "mc",
"q": "«No hables» se dice:",
"ops": [
"Ne parle pas !",
"Ne parles pas !",
"Parle ne pas !",
"Pas parle !"
],
"ok": 0,
"exp": "Ne + imperativo + pas."
},
{
"t": "mc",
"q": "«Vamos» (imperativo de aller):",
"ops": [
"Allons !",
"Allez !",
"Va !",
"Vais !"
],
"ok": 0,
"exp": "Allons."
},
{
"t": "mc",
"q": "«Sé amable» (tu):",
"ops": [
"Sois gentil !",
"Es gentil !",
"Sois gentille !",
"Soyez gentil !"
],
"ok": 0,
"exp": "Être → sois."
},
{
"t": "mc",
"q": "¿Cuál es correcta?",
"ops": [
"Je mange le riz tous les jours.",
"Je mange du riz tous les jours.",
"Je mange riz tous les jours.",
"Je mange de riz tous les jours."
],
"ok": 1,
"exp": "Partitivo para hábitos con incontables."
},
{
"t": "gap",
"q": "Elle boit ___ lait. (partitivo masculino)",
"a": [
"du"
],
"exp": "Du."
},
{
"t": "gap",
"q": "Nous mangeons ___ soupe. (partitivo femenino)",
"a": [
"de la"
],
"exp": "De la."
},
{
"t": "gap",
"q": "Je veux ___ eau. (partitivo, vocal)",
"a": [
"de l'"
],
"exp": "De l'."
},
{
"t": "gap",
"q": "Il ne boit pas ___ café. (negación)",
"a": [
"de"
],
"exp": "De."
},
{
"t": "gap",
"q": "Elle est ___ intelligente que moi. (más)",
"a": [
"plus"
],
"exp": "Plus."
},
{
"t": "gap",
"q": "Ce film est ___ que l'autre. (mejor)",
"a": [
"meilleur"
],
"exp": "Meilleur."
},
{
"t": "gap",
"q": "Il parle ___ que moi. (mejor, adverbio)",
"a": [
"mieux"
],
"exp": "Mieux."
},
{
"t": "gap",
"q": "Je ___ vois tous les jours. (a ellos)",
"a": [
"les"
],
"exp": "Les."
},
{
"t": "gap",
"q": "Je ___ donne un cadeau. (a ella)",
"a": [
"lui"
],
"exp": "Lui."
},
{
"t": "gap",
"q": "Tu vas au marché ? Oui, j'___ vais.",
"a": [
"y"
],
"exp": "Y."
},
{
"t": "gap",
"q": "Des pommes ? J'___ ai trois.",
"a": [
"en"
],
"exp": "En."
},
{
"t": "gap",
"q": "___ attention ! (tu, imperativo de faire)",
"a": [
"fais"
],
"exp": "Fais."
},
{
"t": "gap",
"q": "___ ! (vous, imperativo de venir)",
"a": [
"venez"
],
"exp": "Venez."
}
]
});

