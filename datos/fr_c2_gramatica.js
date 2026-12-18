/* Gramática C2 del curso de francés. */
MODULO_FR({
"id": "fr_c2_g1",
"nivel": "C2",
"destreza": "gramatica",
"orden": 10,
"titulo": "Gramática 1 · Concordancia del participio y casos difíciles",
"intro": "<h2>Las trampas de la ortografía gramatical</h2>\n<ul>\n<li><b>Con «avoir»</b>, el participio concuerda con el COD <b>solo si va antes del verbo</b>: <i>La lettre qu'il a écrite. Il a écrit la lettre.</i></li>\n<li><b>Con «en»:</b> el participio no concuerda: <i>Des pommes, j'en ai mangé.</i></li>\n<li><b>Verbos pronominales:</b> concuerda con el COD reflexivo: <i>Elle s'est lavée.</i> Pero si hay otro COD: <i>Elle s'est lavé les mains</i> (invariable, el COD va después). <i>Les mains qu'elle s'est lavées</i> (COD antes).</li>\n<li><b>Pronominales siempre invariables:</b> <i>se plaire, se rire, se sourire, se parler, se téléphoner, se nuire, se succéder</i>: <i>Elles se sont parlé.</i></li>\n<li><b>Verbos impersonales:</b> invariables: <i>Les pluies qu'il a fait. Les efforts qu'il a fallu.</i></li>\n<li><b>Cuantificadores:</b> <i>Le peu de</i>, <i>la plupart des</i> (plural): <i>La plupart sont venus.</i></li>\n<li><b>Accord del adjetivo con varios nombres:</b> <i>Un homme et une femme heureux</i> (masculino plural gana).</li>\n<li><b>Couleurs compuestos invariables:</b> <i>des yeux bleu clair, des chemises vert foncé</i>.</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> <i>Elle s'est cassé la jambe</i> (COD «la jambe» después, invariable) vs. <i>La jambe qu'elle s'est cassée</i> (COD antes: concuerda).</div>",
"items": [
{
"t": "mc",
"q": "La lettre qu'il a ___ est sur la table.",
"ops": [
"écrit",
"écrite",
"écrits",
"écrites"
],
"ok": 1,
"exp": "COD antes: écrite."
},
{
"t": "mc",
"q": "Il a ___ la lettre hier.",
"ops": [
"écrit",
"écrite",
"écrits",
"écrites"
],
"ok": 0,
"exp": "COD después: invariable."
},
{
"t": "mc",
"q": "Les pommes que j'ai ___ étaient bonnes.",
"ops": [
"mangé",
"mangée",
"mangés",
"mangées"
],
"ok": 3,
"exp": "Concuerda: mangées."
},
{
"t": "mc",
"q": "Des pommes ? J'en ai ___ trois.",
"ops": [
"mangé",
"mangée",
"mangés",
"mangées"
],
"ok": 0,
"exp": "Con en: invariable."
},
{
"t": "mc",
"q": "Elle s'est ___ .",
"ops": [
"lavé",
"lavée",
"lavés",
"lavées"
],
"ok": 1,
"exp": "Reflexivo COD: lavée."
},
{
"t": "mc",
"q": "Elle s'est ___ les mains.",
"ops": [
"lavé",
"lavée",
"lavés",
"lavées"
],
"ok": 0,
"exp": "COD después: lavé."
},
{
"t": "mc",
"q": "Les mains qu'elle s'est ___ .",
"ops": [
"lavé",
"lavée",
"lavés",
"lavées"
],
"ok": 3,
"exp": "COD antes: lavées."
},
{
"t": "mc",
"q": "Elles se sont ___ . (se parler)",
"ops": [
"parlé",
"parlée",
"parlés",
"parlées"
],
"ok": 0,
"exp": "Se parler: invariable (COI)."
},
{
"t": "mc",
"q": "Ils se sont ___ . (se téléphoner)",
"ops": [
"téléphoné",
"téléphonés",
"téléphonée",
"téléphonées"
],
"ok": 0,
"exp": "Invariable."
},
{
"t": "mc",
"q": "Les efforts qu'il a ___ . (falloir)",
"ops": [
"fallu",
"fallus",
"fallue",
"falluent"
],
"ok": 0,
"exp": "Impersonal: invariable."
},
{
"t": "mc",
"q": "La plupart ___ venus.",
"ops": [
"est",
"sont",
"a",
"ont"
],
"ok": 1,
"exp": "La plupart + plural."
},
{
"t": "mc",
"q": "Un homme et une femme ___ .",
"ops": [
"heureuse",
"heureux",
"heureuses",
"heureuxe"
],
"ok": 1,
"exp": "Masculino plural."
},
{
"t": "mc",
"q": "Des yeux ___ . (azul claro)",
"ops": [
"bleus clairs",
"bleu clair",
"bleu claires",
"bleus clair"
],
"ok": 1,
"exp": "Compuesto invariable."
},
{
"t": "mc",
"q": "Des chemises ___ . (verde oscuro)",
"ops": [
"vert foncé",
"verts foncés",
"vertes foncées",
"vert foncés"
],
"ok": 0,
"exp": "Invariable."
},
{
"t": "mc",
"q": "Elle s'est ___ la jambe.",
"ops": [
"cassé",
"cassée",
"cassés",
"cassées"
],
"ok": 0,
"exp": "COD después."
},
{
"t": "mc",
"q": "La jambe qu'elle s'est ___ .",
"ops": [
"cassé",
"cassée",
"cassés",
"cassées"
],
"ok": 1,
"exp": "COD antes."
},
{
"t": "mc",
"q": "Les fleurs qu'il m'a ___ .",
"ops": [
"offert",
"offerte",
"offerts",
"offertes"
],
"ok": 3,
"exp": "Concuerda con fleurs."
},
{
"t": "mc",
"q": "Elle est ___ à la maison. (arriver)",
"ops": [
"arrivé",
"arrivée",
"arrivés",
"arrivées"
],
"ok": 1,
"exp": "Concuerda con sujeto."
},
{
"t": "mc",
"q": "Nous nous sommes ___ . (se voir, dos mujeres)",
"ops": [
"vus",
"vues",
"vue",
"vu"
],
"ok": 1,
"exp": "Concuerda: vues."
},
{
"t": "mc",
"q": "Les années qu'il a ___ à Paris. (vivre)",
"ops": [
"vécu",
"vécus",
"vécue",
"vécues"
],
"ok": 0,
"exp": "Complemento de duración: invariable."
},
{
"t": "mc",
"q": "Les 20 euros que ça m'a ___ .",
"ops": [
"coûté",
"coûtés",
"coûtée",
"coûtées"
],
"ok": 0,
"exp": "Coûter (precio): invariable."
},
{
"t": "mc",
"q": "Les efforts que cela m'a ___ .",
"ops": [
"coûté",
"coûtés",
"coûtée",
"coûtées"
],
"ok": 1,
"exp": "Coûter (figurado): concuerda."
},
{
"t": "gap",
"q": "La robe qu'elle a ___ est belle. (acheter)",
"a": [
"achetée"
],
"exp": "COD antes."
},
{
"t": "gap",
"q": "Les livres que j'ai ___ sont bons. (lire)",
"a": [
"lus"
],
"exp": "COD antes."
},
{
"t": "gap",
"q": "Elle s'est ___ ses cheveux. (couper)",
"a": [
"coupé"
],
"exp": "COD después."
},
{
"t": "gap",
"q": "Elles se sont ___ . (téléphoner)",
"a": [
"téléphoné"
],
"exp": "Invariable."
},
{
"t": "gap",
"q": "Les photos qu'il a ___ . (prendre)",
"a": [
"prises"
],
"exp": "COD antes."
},
{
"t": "gap",
"q": "Des fleurs ? Il en a ___ . (acheter)",
"a": [
"acheté"
],
"exp": "Con en: invariable."
},
{
"t": "gap",
"q": "Les cheveux qu'elle s'est ___ . (couper)",
"a": [
"coupés"
],
"exp": "COD antes."
}
]
});

MODULO_FR({
"id": "fr_c2_g2",
"nivel": "C2",
"destreza": "gramatica",
"orden": 20,
"titulo": "Gramática 2 · Registro, matices y subordinación avanzada",
"intro": "<h2>Dominar el estilo</h2>\n<ul>\n<li><b>Connecteurs académicos:</b> <i>dès lors, partant, eu égard à, au demeurant, en l'occurrence, force est de, il convient de, il s'avère que</i>.</li>\n<li><b>Concesión matizada:</b> <i>quand bien même + condicional, quelque … que, tout … que, si peu que</i>. <i>Quand bien même il viendrait, je ne partirais pas.</i></li>\n<li><b>Comparación proporcional:</b> <i>plus … plus, moins … moins, d'autant plus que, d'autant moins que</i>.</li>\n<li><b>Restricción:</b> <i>à ceci près que, sauf que, hormis, excepté, à l'exception de</i>.</li>\n<li><b>Finalidad formal:</b> <i>aux fins de, en vue de, dans le but de, afin de</i>.</li>\n<li><b>Hipótesis:</b> <i>au cas où, dans l'hypothèse où, à supposer que, en admettant que</i>.</li>\n<li><b>Inversión en subordinadas:</b> <i>Aussi bien … que, tel … que, tant … que</i>.</li>\n<li><b>Fórmulas de cortesía en correspondencia:</b> <i>Nous vous saurions gré de, Je vous serais reconnaissant de, Dans l'attente de votre réponse</i>.</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> «d'autant plus que» necesita «que»: <i>Il est d'autant plus content qu'il a gagné.</i> Sin «que», no existe en este sentido.</div>",
"items": [
{
"t": "mc",
"q": "«Quand bien même il ___ , je ne partirais pas.»",
"ops": [
"vient",
"viendrait",
"viendra",
"vienne"
],
"ok": 1,
"exp": "Quand bien même + condicional."
},
{
"t": "mc",
"q": "«Plus on lit, ___ on apprend.»",
"ops": [
"plus",
"le plus",
"le mieux",
"davantage que"
],
"ok": 0,
"exp": "Plus … plus."
},
{
"t": "mc",
"q": "Il est ___ plus content qu'il a gagné.",
"ops": [
"d'autant",
"de tant",
"tant",
"autant"
],
"ok": 0,
"exp": "D'autant plus que."
},
{
"t": "mc",
"q": "«Salvo que» (restricción):",
"ops": [
"sauf que",
"bien que",
"parce que",
"pour que"
],
"ok": 0,
"exp": "Sauf que."
},
{
"t": "mc",
"q": "«Con la excepción de»:",
"ops": [
"à l'exception de",
"à cause de",
"au lieu de",
"afin de"
],
"ok": 0,
"exp": "À l'exception de."
},
{
"t": "mc",
"q": "«En el caso de que» (condicional):",
"ops": [
"dans l'hypothèse où",
"bien que",
"afin que",
"puisque"
],
"ok": 0,
"exp": "Dans l'hypothèse où."
},
{
"t": "mc",
"q": "«Suponiendo que» + subj.:",
"ops": [
"à supposer que",
"pour que",
"dès que",
"avant que"
],
"ok": 0,
"exp": "À supposer que."
},
{
"t": "mc",
"q": "«Te estaría agradecido si…» (formal):",
"ops": [
"Je vous serais reconnaissant de…",
"Je suis content que…",
"Merci de…",
"Tu m'aides."
],
"ok": 0,
"exp": "Fórmula formal."
},
{
"t": "mc",
"q": "«En espera de su respuesta»:",
"ops": [
"Dans l'attente de votre réponse",
"Après votre réponse",
"Avant votre réponse",
"Malgré votre réponse"
],
"ok": 0,
"exp": "Dans l'attente de."
},
{
"t": "mc",
"q": "«Convendría que» (formal):",
"ops": [
"Il conviendrait que",
"Il sera que",
"Il fait que",
"Il va que"
],
"ok": 0,
"exp": "Il conviendrait que."
},
{
"t": "mc",
"q": "«Resulta que» (formal):",
"ops": [
"Il s'avère que",
"Il se fait que",
"Il est que",
"Il y a que"
],
"ok": 0,
"exp": "Il s'avère que."
},
{
"t": "mc",
"q": "«En este caso concreto»:",
"ops": [
"en l'occurrence",
"en l'abstrait",
"en l'attente",
"en l'exception"
],
"ok": 0,
"exp": "En l'occurrence."
},
{
"t": "mc",
"q": "«Por lo demás»:",
"ops": [
"au demeurant",
"au début",
"au cas où",
"au point"
],
"ok": 0,
"exp": "Au demeurant."
},
{
"t": "mc",
"q": "«Puesto que» (causa formal):",
"ops": [
"étant donné que",
"bien que",
"sans que",
"pour que"
],
"ok": 0,
"exp": "Étant donné que."
},
{
"t": "mc",
"q": "«Por muy rico que sea»:",
"ops": [
"Quelque riche qu'il soit",
"Quelque riche qu'il est",
"Quel riche qu'il soit",
"Si riche il soit"
],
"ok": 0,
"exp": "Quelque … que + subj."
},
{
"t": "mc",
"q": "«Por poco que»:",
"ops": [
"si peu que",
"bien que",
"tant que",
"mieux que"
],
"ok": 0,
"exp": "Si peu que."
},
{
"t": "mc",
"q": "«Con el fin de»:",
"ops": [
"aux fins de",
"au lieu de",
"à propos de",
"au sujet de"
],
"ok": 0,
"exp": "Aux fins de."
},
{
"t": "mc",
"q": "«Sin embargo, no obstante»:",
"ops": [
"néanmoins",
"d'autant",
"tel que",
"quant à"
],
"ok": 0,
"exp": "Néanmoins."
},
{
"t": "mc",
"q": "«En cuanto a»:",
"ops": [
"quant à",
"tant que",
"tel que",
"bien que"
],
"ok": 0,
"exp": "Quant à."
},
{
"t": "mc",
"q": "«Tanto … como»:",
"ops": [
"aussi bien … que",
"plus … que",
"moins … que",
"autant … tel"
],
"ok": 0,
"exp": "Aussi bien … que."
},
{
"t": "gap",
"q": "___ bien même il pleuvrait, nous sortirions.",
"a": [
"quand"
],
"exp": "Quand bien même."
},
{
"t": "gap",
"q": "Plus je travaille, ___ je réussis.",
"a": [
"plus"
],
"exp": "Plus … plus."
},
{
"t": "gap",
"q": "Il est d'___ plus fatigué qu'il a veillé.",
"a": [
"autant"
],
"exp": "D'autant plus que."
},
{
"t": "gap",
"q": "Je viendrai, ___ tu sois d'accord ou non. (sea que)",
"a": [
"que"
],
"exp": "Que … ou non."
},
{
"t": "gap",
"q": "À ___ que tu aies raison, je reste.",
"a": [
"supposer"
],
"exp": "À supposer que."
},
{
"t": "gap",
"q": "Nous vous ___ gré de bien vouloir répondre. (saurions)",
"a": [
"saurions"
],
"exp": "Nous vous saurions gré."
},
{
"t": "gap",
"q": "___ l'occurrence, il a raison. (en)",
"a": [
"en"
],
"exp": "En l'occurrence."
},
{
"t": "gap",
"q": "Dans l'___ de votre réponse, recevez nos salutations.",
"a": [
"attente"
],
"exp": "Dans l'attente de."
},
{
"t": "gap",
"q": "Il s'___ que c'est faux. (resulta)",
"a": [
"avère"
],
"exp": "Il s'avère que."
}
]
});

MODULO_FR({
"id": "fr_c2_g3",
"nivel": "C2",
"destreza": "gramatica",
"orden": 30,
"titulo": "Gramática 3 · Estilo, figuras y expresiones cultas",
"intro": "<h2>La riqueza del francés</h2>\n<ul>\n<li><b>Figuras:</b> <i>métaphore, comparaison, antithèse, hyperbole, litote, métonymie, oxymore</i>. <i>Une litote: «Ce n'est pas mauvais» = c'est très bon.</i></li>\n<li><b>Proverbios y locuciones:</b> <i>Qui sème le vent récolte la tempête. L'habit ne fait pas le moine. Rira bien qui rira le dernier.</i></li>\n<li><b>Falsos amigos con el español:</b> <i>assister</i> (asistir a), <i>un cadre</i> (marco / ejecutivo), <i>le linge</i> (ropa), <i>la monnaie</i> (cambio), <i>actuel</i> (actual), <i>éventuel</i> (posible), <i>sensible</i> (sensible, pero también «perceptible»), <i>ignorer</i> (no saber).</li>\n<li><b>Cultismos latinos:</b> <i>a priori, a posteriori, ex aequo, grosso modo, in extremis, stricto sensu</i>.</li>\n<li><b>Subjuntivo imperfecto y fórmulas fijas:</b> <i>Vive la France ! Ainsi soit-il. Advienne que pourra. Soit dit en passant.</i></li>\n<li><b>Estructuras enfáticas:</b> <i>Ce n'est pas que … c'est que, non seulement … mais encore, d'une part … d'autre part</i>.</li>\n<li><b>Ortografía reformada:</b> <i>un nénuphar / nénufar, événement / évènement, oignon / ognon</i> (ambas formas aceptadas).</li>\n<li><b>Linguística del pueblo:</b> <i>en France / au Québec: courriel (e-mail), magasiner (ir de compras), char (coche), fin de semaine (week-end)</i>.</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> «Ça fait une différence» vs «Ça fait la différence»: lo segundo significa «esto es lo que marca la diferencia».</div>",
"items": [
{
"t": "mc",
"q": "La litote consiste en:",
"ops": [
"decir menos para sugerir más",
"exagerar",
"repetir",
"contradecir"
],
"ok": 0,
"exp": "Litote."
},
{
"t": "mc",
"q": "«Il pleut des cordes» es una:",
"ops": [
"hipérbole / locución",
"litote",
"antítesis",
"metonimia"
],
"ok": 0,
"exp": "Hipérbole."
},
{
"t": "mc",
"q": "«Un silence assourdissant» es un:",
"ops": [
"oxymore",
"pleonasmo",
"símil",
"tautología"
],
"ok": 0,
"exp": "Oxymore."
},
{
"t": "mc",
"q": "«Boire un verre» (el contenido por el continente) es una:",
"ops": [
"metonimia",
"metáfora",
"hipérbole",
"ironía"
],
"ok": 0,
"exp": "Metonimia."
},
{
"t": "mc",
"q": "«Assister à un concert» significa:",
"ops": [
"asistir",
"ayudar",
"asistir (médico)",
"asistente"
],
"ok": 0,
"exp": "Asistir a."
},
{
"t": "mc",
"q": "«Le linge» significa:",
"ops": [
"la ropa",
"el lino",
"el lienzo",
"la lengua"
],
"ok": 0,
"exp": "La ropa."
},
{
"t": "mc",
"q": "«La monnaie» significa:",
"ops": [
"el cambio / la moneda",
"el dinero grande",
"la mona",
"la moneda de oro"
],
"ok": 0,
"exp": "Cambio."
},
{
"t": "mc",
"q": "«Éventuel» significa:",
"ops": [
"posible",
"eventual (temporal)",
"final",
"seguro"
],
"ok": 0,
"exp": "Posible."
},
{
"t": "mc",
"q": "«Ignorer» significa:",
"ops": [
"no saber",
"ignorar a propósito",
"mirar",
"oír"
],
"ok": 0,
"exp": "No saber."
},
{
"t": "mc",
"q": "«Un cadre» puede ser:",
"ops": [
"un ejecutivo",
"un cuadro",
"un marco",
"los tres anteriores"
],
"ok": 3,
"exp": "Cadre."
},
{
"t": "mc",
"q": "«A priori» significa:",
"ops": [
"de antemano",
"después",
"ex aequo",
"grosso modo"
],
"ok": 0,
"exp": "De antemano."
},
{
"t": "mc",
"q": "«Grosso modo»:",
"ops": [
"aproximadamente",
"exactamente",
"después",
"antes"
],
"ok": 0,
"exp": "Aproximadamente."
},
{
"t": "mc",
"q": "«In extremis»:",
"ops": [
"en el último momento",
"al principio",
"con exceso",
"sin razón"
],
"ok": 0,
"exp": "En el último momento."
},
{
"t": "mc",
"q": "«Soit dit en passant»:",
"ops": [
"dicho sea de paso",
"sea dicho así",
"di en pasar",
"pasando dice"
],
"ok": 0,
"exp": "Dicho sea de paso."
},
{
"t": "mc",
"q": "«Vive la France !» usa:",
"ops": [
"subjuntivo exclamativo",
"imperativo",
"condicional",
"futuro"
],
"ok": 0,
"exp": "Subjuntivo fijo."
},
{
"t": "mc",
"q": "«Courriel» (Quebec) es:",
"ops": [
"correo electrónico",
"coche",
"fin de semana",
"tienda"
],
"ok": 0,
"exp": "Courriel."
},
{
"t": "mc",
"q": "«Magasiner» (Quebec):",
"ops": [
"ir de compras",
"guardar",
"manejar",
"charlar"
],
"ok": 0,
"exp": "Ir de compras."
},
{
"t": "mc",
"q": "«Le char» en Quebec es:",
"ops": [
"el coche",
"el carro de guerra",
"el charro",
"el pez"
],
"ok": 0,
"exp": "El coche."
},
{
"t": "mc",
"q": "«Rira bien qui rira le dernier» equivale a:",
"ops": [
"quien ríe el último ríe mejor",
"ríete tú",
"ríe bien",
"el último en reír"
],
"ok": 0,
"exp": "Proverbio."
},
{
"t": "mc",
"q": "«Qui sème le vent récolte la tempête» equivale a:",
"ops": [
"quien siembra vientos recoge tempestades",
"viento en popa",
"todo pasa",
"a buen entendedor"
],
"ok": 0,
"exp": "Proverbio."
},
{
"t": "mc",
"q": "«Ce n'est pas que … c'est que» es una:",
"ops": [
"estructura enfática",
"condicional",
"comparación",
"pasiva"
],
"ok": 0,
"exp": "Enfática."
},
{
"t": "gap",
"q": "Un silence ___ . (ensordecedor, adjetivo)",
"a": [
"assourdissant"
],
"exp": "Assourdissant."
},
{
"t": "gap",
"q": "Je ___ à la réunion. (asisto)",
"a": [
"assiste"
],
"exp": "Assister."
},
{
"t": "gap",
"q": "Elle ___ la réponse. (ignora = no sabe)",
"a": [
"ignore"
],
"exp": "Ignorer."
},
{
"t": "gap",
"q": "A ___ , c'est faux. (a priori)",
"a": [
"priori"
],
"exp": "A priori."
},
{
"t": "gap",
"q": "Vive la ___ ! (la France)",
"a": [
"France"
],
"exp": "Vive la France."
},
{
"t": "gap",
"q": "Ce prix, c'est ___ modo trop cher. (grosso)",
"a": [
"grosso"
],
"exp": "Grosso modo."
},
{
"t": "gap",
"q": "___ seulement … mais encore (no solo)",
"a": [
"non"
],
"exp": "Non seulement."
},
{
"t": "gap",
"q": "Il a été sauvé ___ extremis.",
"a": [
"in"
],
"exp": "In extremis."
}
]
});

