/* Gramática B2 del curso de francés. */
MODULO_FR({
"id": "fr_b2_g1",
"nivel": "B2",
"destreza": "gramatica",
"orden": 10,
"titulo": "Gramática 1 · Subjuntivo pasado, concesión y finalidad",
"intro": "<h2>Subjuntivo con matices</h2>\n<ul>\n<li><b>Subjonctif passé:</b> <i>que + (avoir/être en subj.) + participio</i>: <i>Je suis content que tu sois venu. Il faut que tu aies fini avant midi.</i> Acción terminada respecto a la principal.</li>\n<li><b>Concesión con subjuntivo:</b> <i>bien que, quoique, encore que, quel que soit, si … que, sans que, à moins que (… ne)</i>.</li>\n<li><b>Finalidad:</b> <i>pour que, afin que, de peur que (… ne)</i> + subj.; con mismo sujeto: <i>pour, afin de, de peur de</i> + infinitivo.</li>\n<li><b>Condición:</b> <i>à condition que, pourvu que, à supposer que</i> + subj.; <i>si</i> + indicativo.</li>\n<li><b>Opinión:</b> <i>Je pense / je crois / il me semble que</i> + indicativo; interrogativa o negativa → subjuntivo posible: <i>Penses-tu qu'il vienne ?</i></li>\n<li><b>Superlativos con subjuntivo:</b> <i>C'est le meilleur film que j'aie vu.</i> También con <i>le seul, le premier, le dernier</i>.</li>\n<li><b>«Ne» expletivo (literario):</b> <i>Je crains qu'il ne vienne.</i> no es negación.</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> «aunque» en francés: <i>bien que + subj.</i> (hecho real) o <i>même si + indic.</i> (hipotético). <i>Même si tu viens, je partirai.</i></div>",
"items": [
{
"t": "mc",
"q": "Je suis content que tu ___ venu.",
"ops": [
"es",
"sois",
"seras",
"étais"
],
"ok": 1,
"exp": "Subjuntivo pasado: sois venu."
},
{
"t": "mc",
"q": "Il faut que tu ___ fini avant midi.",
"ops": [
"as",
"aies",
"auras",
"avais"
],
"ok": 1,
"exp": "Aies fini."
},
{
"t": "mc",
"q": "Je regrette qu'il ne ___ pas venu.",
"ops": [
"est",
"soit",
"sera",
"serait"
],
"ok": 1,
"exp": "Soit venu."
},
{
"t": "mc",
"q": "Bien qu'il ___ travaillé, il a échoué.",
"ops": [
"a",
"ait",
"aura",
"avait"
],
"ok": 1,
"exp": "Ait travaillé."
},
{
"t": "mc",
"q": "___ le temps, nous irons. (cualquiera que sea)",
"ops": [
"Quel que soit",
"Quoi que",
"Quelque",
"Qui que"
],
"ok": 0,
"exp": "Quel que soit."
},
{
"t": "mc",
"q": "Il part sans que nous le ___ . (savoir)",
"ops": [
"savons",
"sachions",
"saurons",
"savions"
],
"ok": 1,
"exp": "Sans que + subj."
},
{
"t": "mc",
"q": "Je viendrai à moins qu'il ne ___ .",
"ops": [
"pleut",
"pleuve",
"pleuvra",
"pleuvait"
],
"ok": 1,
"exp": "À moins que + subj."
},
{
"t": "mc",
"q": "Elle étudie ___ elle réussisse. (finalidad)",
"ops": [
"parce qu'",
"pour qu'",
"si bien qu'",
"comme"
],
"ok": 1,
"exp": "Pour que."
},
{
"t": "mc",
"q": "Je téléphone ___ prévenir.",
"ops": [
"pour",
"pour que",
"afin que",
"de peur que"
],
"ok": 0,
"exp": "Mismo sujeto: pour + infinitivo."
},
{
"t": "mc",
"q": "Il parle fort ___ on ne l'entende pas. (por miedo)",
"ops": [
"de peur qu'",
"pour qu'",
"bien qu'",
"sans qu'"
],
"ok": 0,
"exp": "De peur que."
},
{
"t": "mc",
"q": "Je viendrai ___ tu me préviennes. (con tal de)",
"ops": [
"à condition que",
"parce que",
"bien que",
"comme"
],
"ok": 0,
"exp": "À condition que + subj."
},
{
"t": "mc",
"q": "«Pourvu que» significa:",
"ops": [
"con tal de que / ojalá",
"aunque",
"porque",
"antes de que"
],
"ok": 0,
"exp": "Pourvu que."
},
{
"t": "mc",
"q": "C'est le meilleur film que j'___ vu.",
"ops": [
"ai",
"aie",
"aurai",
"avais"
],
"ok": 1,
"exp": "Superlativo + subj."
},
{
"t": "mc",
"q": "C'est le seul qui ___ comprendre. (pouvoir)",
"ops": [
"peut",
"puisse",
"pourra",
"pouvait"
],
"ok": 1,
"exp": "Le seul que/qui + subj."
},
{
"t": "mc",
"q": "Penses-tu qu'il ___ ?",
"ops": [
"vient",
"vienne",
"viendra",
"venait"
],
"ok": 1,
"exp": "Interrogativa → subj."
},
{
"t": "mc",
"q": "Il me semble qu'il ___ raison.",
"ops": [
"a",
"ait",
"aura",
"avait"
],
"ok": 0,
"exp": "Il me semble que + indicativo."
},
{
"t": "mc",
"q": "Je crains qu'il ne ___ . (ne expletivo)",
"ops": [
"vienne",
"vient",
"viendra",
"venait"
],
"ok": 0,
"exp": "Subjuntivo."
},
{
"t": "mc",
"q": "«Aunque» (hecho real):",
"ops": [
"Bien que",
"Si",
"Parce que",
"Dès que"
],
"ok": 0,
"exp": "Bien que."
},
{
"t": "mc",
"q": "«Aunque» (hipotético) =",
"ops": [
"Même si",
"Bien que",
"Quoique",
"Encore que"
],
"ok": 0,
"exp": "Même si + indicativo."
},
{
"t": "mc",
"q": "Afin ___ tu comprennes.",
"ops": [
"que",
"de",
"qu'",
"pour"
],
"ok": 0,
"exp": "Afin que."
},
{
"t": "gap",
"q": "Je suis ravi que vous ___ venu. (être, subj. pasado)",
"a": [
"soyez"
],
"exp": "Soyez venu."
},
{
"t": "gap",
"q": "Il faut que j'___ terminé. (avoir)",
"a": [
"aie"
],
"exp": "Aie terminé."
},
{
"t": "gap",
"q": "Quoiqu'elle ___ malade, elle est venue. (être)",
"a": [
"soit"
],
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "Je sors sans qu'il le ___ . (savoir)",
"a": [
"sache"
],
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "Il travaille ___ qu'il réussisse. (para que)",
"a": [
"pour"
],
"exp": "Pour qu'."
},
{
"t": "gap",
"q": "Ils partent ___ qu'il pleuve. (por miedo de que)",
"a": [
"de peur"
],
"exp": "De peur qu'."
},
{
"t": "gap",
"q": "À condition ___ tu viennes.",
"a": [
"que",
"qu'"
],
"exp": "À condition que."
},
{
"t": "gap",
"q": "C'est la plus belle ville que j'___ visitée. (avoir)",
"a": [
"aie"
],
"exp": "Aie."
},
{
"t": "gap",
"q": "Bien qu'il ___ tard, il travaille. (être)",
"a": [
"soit"
],
"exp": "Soit."
},
{
"t": "gap",
"q": "Même ___ tu viens, je pars. (aunque)",
"a": [
"si"
],
"exp": "Même si."
}
]
});

MODULO_FR({
"id": "fr_b2_g2",
"nivel": "B2",
"destreza": "gramatica",
"orden": 20,
"titulo": "Gramática 2 · Pronombres dobles, lequel y mise en relief",
"intro": "<h2>Pronombres que ordenan la frase</h2>\n<ul>\n<li><b>Orden de pronombres:</b> <i>me/te/se/nous/vous → le/la/les → lui/leur → y → en</i>. <i>Je le lui donne. Je lui en parle.</i></li>\n<li><b>Imperativo afirmativo:</b> pronombres <b>detrás</b> con guion: <i>Donne-le-moi ! Parlez-en !</i> Con <i>moi/toi</i>: <i>Donne-moi ça.</i> Negativo: <i>Ne me le donne pas !</i></li>\n<li><b>Lequel, laquelle, lesquels, lesquelles:</b> «el cual». <i>La raison pour laquelle je viens. Parmi ces livres, lequel préfères-tu ?</i> Con preposición: <i>auquel, duquel, auxquels</i> (<i>à + lequel = auquel</i>).</li>\n<li><b>Mise en relief (énfasis):</b> <i>C'est … qui / que</i>: <i>C'est Pierre qui a appelé. C'est ce livre que je veux.</i></li>\n<li><b>Ce qui / ce que … c'est:</b> <i>Ce que j'aime, c'est la mer.</i></li>\n<li><b>Pronombres tónicos:</b> <i>moi, toi, lui, elle, nous, vous, eux, elles</i>: tras preposición (<i>avec toi</i>), con <i>c'est</i> (<i>c'est moi</i>) y para énfasis (<i>Moi, je viens</i>).</li>\n<li><b>Y y en con personas:</b> para personas se usa preposición + tónico: <i>Je pense à lui</i> (no «j'y pense» si es una persona).</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> «Piénsalo» = <i>Pense-y</i> (se añade «s» ante y/en en tú-imperativo de verbos en -er: <i>Vas-y ! Parles-en !</i>).</div>",
"items": [
{
"t": "mc",
"q": "Je donne le livre à Marie. → Je ___ donne.",
"ops": [
"le lui",
"lui le",
"la lui",
"les lui"
],
"ok": 0,
"exp": "COD antes que COI: le lui."
},
{
"t": "mc",
"q": "Je parle de ce projet à Paul. → Je ___ parle.",
"ops": [
"lui en",
"en lui",
"y lui",
"le lui"
],
"ok": 0,
"exp": "Lui en."
},
{
"t": "mc",
"q": "Il me donne le cadeau. → Il me ___ donne.",
"ops": [
"le",
"lui",
"y",
"en"
],
"ok": 0,
"exp": "Me le donne."
},
{
"t": "mc",
"q": "Elle vous envoie les photos. → Elle vous ___ envoie.",
"ops": [
"les",
"leur",
"en",
"y"
],
"ok": 0,
"exp": "Vous les envoie."
},
{
"t": "mc",
"q": "Donne-___-moi ! (le livre)",
"ops": [
"le",
"lui",
"en",
"y"
],
"ok": 0,
"exp": "Donne-le-moi."
},
{
"t": "mc",
"q": "Imperativo de «Parle de ça»:",
"ops": [
"Parles-en !",
"Parle-en !",
"En parle !",
"Parle-y !"
],
"ok": 0,
"exp": "Parles-en (con s ante en)."
},
{
"t": "mc",
"q": "«¡Vete!» (tu):",
"ops": [
"Va-t'en !",
"Vas-t'en !",
"Pars-y !",
"Allez-y !"
],
"ok": 0,
"exp": "Va-t'en."
},
{
"t": "mc",
"q": "«¡No me lo des!»",
"ops": [
"Ne me le donne pas !",
"Ne donne-moi-le pas !",
"Ne le me donne pas !",
"Donne-ne-le-moi !"
],
"ok": 0,
"exp": "Me le."
},
{
"t": "mc",
"q": "La raison pour ___ je viens est simple.",
"ops": [
"laquelle",
"que",
"dont",
"lequel"
],
"ok": 0,
"exp": "Pour laquelle."
},
{
"t": "mc",
"q": "Parmi ces livres, ___ préfères-tu ?",
"ops": [
"lequel",
"laquelle",
"lesquels",
"quoi"
],
"ok": 0,
"exp": "Lequel."
},
{
"t": "mc",
"q": "Le projet ___ je travaille est important. (en el que)",
"ops": [
"sur lequel",
"dont",
"que",
"auquel"
],
"ok": 0,
"exp": "Sur lequel."
},
{
"t": "mc",
"q": "Voici le monsieur ___ j'ai parlé. (al cual)",
"ops": [
"auquel",
"à qui il",
"duquel",
"dont"
],
"ok": 0,
"exp": "À + lequel = auquel."
},
{
"t": "mc",
"q": "«Fue Pedro quien llamó»:",
"ops": [
"C'est Pierre qui a appelé.",
"Pierre c'est qui appelle.",
"C'est Pierre que appelle.",
"Qui est Pierre ?"
],
"ok": 0,
"exp": "C'est … qui."
},
{
"t": "mc",
"q": "«Es este libro el que quiero»:",
"ops": [
"C'est ce livre que je veux.",
"C'est ce livre qui je veux.",
"Ce livre c'est veux.",
"Je veux c'est ce livre."
],
"ok": 0,
"exp": "C'est … que."
},
{
"t": "mc",
"q": "«Lo que me gusta es el mar»:",
"ops": [
"Ce que j'aime, c'est la mer.",
"Ce qui j'aime, c'est la mer.",
"Qu'est-ce j'aime la mer.",
"J'aime ce c'est la mer."
],
"ok": 0,
"exp": "Ce que … c'est."
},
{
"t": "mc",
"q": "Je viens avec ___ . (tú)",
"ops": [
"tu",
"toi",
"te",
"ton"
],
"ok": 1,
"exp": "Pronombre tónico tras preposición."
},
{
"t": "mc",
"q": "C'est ___ . (yo)",
"ops": [
"je",
"moi",
"me",
"mon"
],
"ok": 1,
"exp": "C'est moi."
},
{
"t": "mc",
"q": "Ils sont partis sans ___ . (ellos)",
"ops": [
"eux",
"eux-mêmes",
"ils",
"leur"
],
"ok": 0,
"exp": "Eux."
},
{
"t": "mc",
"q": "«Pienso en él» (persona):",
"ops": [
"Je pense à lui.",
"J'y pense.",
"Je pense en lui.",
"Je lui pense."
],
"ok": 0,
"exp": "Penser à + tónico."
},
{
"t": "mc",
"q": "«Pienso en eso» (cosa):",
"ops": [
"J'y pense.",
"Je pense à lui.",
"Je pense en ça.",
"J'en pense."
],
"ok": 0,
"exp": "Y sustituye à + cosa."
},
{
"t": "gap",
"q": "Je ___ donne. (se lo, a él, el libro)",
"a": [
"le lui"
],
"exp": "Le lui."
},
{
"t": "gap",
"q": "Elle ___ en parle. (a nosotros)",
"a": [
"nous"
],
"exp": "Nous en parle."
},
{
"t": "gap",
"q": "Montre-___-moi ! (la)",
"a": [
"la"
],
"exp": "Montre-la-moi."
},
{
"t": "gap",
"q": "___ ! (¡Ve allí!, tú)",
"a": [
"vas-y",
"vas y"
],
"exp": "Vas-y: con s ante y."
},
{
"t": "gap",
"q": "La maison ___ nous vivons est ancienne. (en la cual)",
"a": [
"dans laquelle"
],
"exp": "Dans laquelle."
},
{
"t": "gap",
"q": "Les amis ___ j'ai parlé sont là. (a los cuales)",
"a": [
"auxquels"
],
"exp": "Auxquels."
},
{
"t": "gap",
"q": "___ moi qui l'ai dit. (fui yo)",
"a": [
"c'est"
],
"exp": "C'est moi qui."
},
{
"t": "gap",
"q": "Ce ___ je cherche, c'est un livre. (lo que)",
"a": [
"que"
],
"exp": "Ce que."
},
{
"t": "gap",
"q": "Je rentre avec ___ . (ellos)",
"a": [
"eux"
],
"exp": "Eux."
},
{
"t": "gap",
"q": "Il ne ___ ___ dit pas. (me lo)",
"a": [
"me le"
],
"exp": "Ne me le dit pas."
}
]
});

MODULO_FR({
"id": "fr_b2_g3",
"nivel": "B2",
"destreza": "gramatica",
"orden": 30,
"titulo": "Gramática 3 · Argumentar: conectores, nominalización y pasiva",
"intro": "<h2>Estructurar un texto</h2>\n<ul>\n<li><b>Introducir:</b> <i>d'abord, tout d'abord, en premier lieu, pour commencer</i>. <b>Añadir:</b> <i>de plus, en outre, par ailleurs, également</i>. <b>Concluir:</b> <i>en conclusion, bref, en somme, pour finir</i>.</li>\n<li><b>Contraste:</b> <i>en revanche, par contre, alors que, tandis que, au contraire, néanmoins, toutefois</i>.</li>\n<li><b>Causa:</b> <i>en raison de, à cause de</i> (negativo), <i>grâce à</i> (positivo), <i>étant donné que, puisque, comme</i>.</li>\n<li><b>Consecuencia:</b> <i>par conséquent, c'est pourquoi, de sorte que, si bien que, tellement … que, si … que</i>.</li>\n<li><b>Opinión:</b> <i>à mon avis, selon moi, il me semble que, je suis convaincu que, force est de constater que</i>.</li>\n<li><b>Nominalización:</b> <i>Il est arrivé → son arrivée. Elle a décidé → sa décision. On a augmenté les prix → l'augmentation des prix.</i> Estilo escrito.</li>\n<li><b>Pasiva y estructuras para evitarla:</b> <i>Le livre a été publié en 2020. On a publié le livre. Il s'est vendu 100 000 exemplaires.</i></li>\n<li><b>Causativo:</b> <i>faire + infinitivo</i>: <i>Il fait réparer sa voiture.</i> (se la hace reparar)</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> «gracias a» solo con algo positivo: <i>Grâce à toi, j'ai réussi.</i> Con algo negativo: <i>À cause de la pluie, le match est annulé.</i></div>",
"items": [
{
"t": "mc",
"q": "___ , il faut penser au prix. (en primer lugar)",
"ops": [
"En premier lieu",
"Néanmoins",
"En conclusion",
"Par conséquent"
],
"ok": 0,
"exp": "En premier lieu."
},
{
"t": "mc",
"q": "Il est riche ; ___ , il est généreux. (además)",
"ops": [
"en outre",
"néanmoins",
"donc",
"alors que"
],
"ok": 0,
"exp": "En outre."
},
{
"t": "mc",
"q": "Il est riche, ___ elle est pauvre. (mientras que)",
"ops": [
"alors que",
"puisque",
"donc",
"afin que"
],
"ok": 0,
"exp": "Alors que."
},
{
"t": "mc",
"q": "Le match est annulé ___ la pluie. (por culpa)",
"ops": [
"grâce à",
"à cause de",
"pour",
"à"
],
"ok": 1,
"exp": "À cause de (negativo)."
},
{
"t": "mc",
"q": "J'ai réussi ___ ton aide.",
"ops": [
"à cause de",
"grâce à",
"faute de",
"malgré"
],
"ok": 1,
"exp": "Grâce à (positivo)."
},
{
"t": "mc",
"q": "Il était fatigué ; ___ , il est resté.",
"ops": [
"par conséquent",
"pourtant",
"toutefois",
"alors que"
],
"ok": 0,
"exp": "Consecuencia."
},
{
"t": "mc",
"q": "Il est ___ fatigué qu'il ne peut pas parler.",
"ops": [
"si",
"aussi",
"tant",
"plus"
],
"ok": 0,
"exp": "Si + adjetivo + que."
},
{
"t": "mc",
"q": "Il a ___ travaillé qu'il est épuisé.",
"ops": [
"tellement",
"si",
"aussi",
"plus"
],
"ok": 0,
"exp": "Tellement + verbo."
},
{
"t": "mc",
"q": "___ moi, c'est une mauvaise idée.",
"ops": [
"Selon",
"Après",
"Pendant",
"Sans"
],
"ok": 0,
"exp": "Selon moi."
},
{
"t": "mc",
"q": "«Es evidente que» (formal):",
"ops": [
"Force est de constater que",
"Si bien que",
"À moins que",
"Pourvu que"
],
"ok": 0,
"exp": "Force est de constater que."
},
{
"t": "mc",
"q": "Nominalización de «Il est arrivé»:",
"ops": [
"son arrivée",
"son arrivage",
"il arrive",
"son arrivé"
],
"ok": 0,
"exp": "Arrivée."
},
{
"t": "mc",
"q": "Nominalización de «décider»:",
"ops": [
"la décision",
"le décidé",
"le décider",
"la décidance"
],
"ok": 0,
"exp": "Décision."
},
{
"t": "mc",
"q": "Nominalización de «augmenter»:",
"ops": [
"l'augmentation",
"l'augmenter",
"l'augmentement",
"l'augment"
],
"ok": 0,
"exp": "Augmentation."
},
{
"t": "mc",
"q": "«Se publicó en 2020» (con «on»):",
"ops": [
"On l'a publié en 2020.",
"On a publié en 2020 lui.",
"Il a publié en 2020.",
"On publié en 2020."
],
"ok": 0,
"exp": "On a publié."
},
{
"t": "mc",
"q": "«Se hizo reparar el coche»:",
"ops": [
"Il a fait réparer sa voiture.",
"Il a réparé faire sa voiture.",
"Il a fait réparé la voiture.",
"Il fait la voiture réparer."
],
"ok": 0,
"exp": "Faire + infinitivo."
},
{
"t": "mc",
"q": "«Me hice cortar el pelo»:",
"ops": [
"Je me suis fait couper les cheveux.",
"J'ai coupé me les cheveux.",
"Je me fais coupé les cheveux.",
"J'ai fait me couper les cheveux."
],
"ok": 0,
"exp": "Se faire + infinitivo."
},
{
"t": "mc",
"q": "«Étant donné que» introduce:",
"ops": [
"una causa",
"una concesión",
"una finalidad",
"una condición"
],
"ok": 0,
"exp": "Causa."
},
{
"t": "mc",
"q": "«Toutefois» equivale a:",
"ops": [
"sin embargo",
"por eso",
"además",
"porque"
],
"ok": 0,
"exp": "Sin embargo."
},
{
"t": "mc",
"q": "«En revanche» marca:",
"ops": [
"contraste",
"causa",
"tiempo",
"adición"
],
"ok": 0,
"exp": "Contraste."
},
{
"t": "mc",
"q": "«Pour finir» marca:",
"ops": [
"conclusión",
"inicio",
"contraste",
"causa"
],
"ok": 0,
"exp": "Conclusión."
},
{
"t": "gap",
"q": "Il est en retard ___ conséquent, il manque le train. (por)",
"a": [
"par"
],
"exp": "Par conséquent."
},
{
"t": "gap",
"q": "___ à toi, j'ai fini. (gracias)",
"a": [
"grâce"
],
"exp": "Grâce à."
},
{
"t": "gap",
"q": "Elle a ___ ses amis. (hacer venir: faire venir)",
"a": [
"fait venir"
],
"exp": "Faire venir."
},
{
"t": "gap",
"q": "L'___ des prix est inquiétante. (augmenter)",
"a": [
"augmentation"
],
"exp": "Nominalización."
},
{
"t": "gap",
"q": "La ___ du gouvernement est claire. (décider)",
"a": [
"décision"
],
"exp": "Nominalización."
},
{
"t": "gap",
"q": "Il a ___ des travaux. (hacer hacer: faire faire)",
"a": [
"fait faire"
],
"exp": "Faire faire."
},
{
"t": "gap",
"q": "Ce livre ___ vend bien. (se)",
"a": [
"se"
],
"exp": "Se vend bien."
},
{
"t": "gap",
"q": "Tout ___ , il faut agir. (en primer lugar: d'abord)",
"a": [
"d'abord"
],
"exp": "Tout d'abord."
},
{
"t": "gap",
"q": "Il est pauvre, ___ il est heureux. (sin embargo)",
"a": [
"pourtant"
],
"exp": "Pourtant."
},
{
"t": "gap",
"q": "Je suis ___ que c'est vrai. (convencido)",
"a": [
"convaincu"
],
"exp": "Convaincu."
}
]
});

