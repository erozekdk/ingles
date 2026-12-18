/* Gramática C1 del curso de francés. */
MODULO_FR({
"id": "fr_c1_g1",
"nivel": "C1",
"destreza": "gramatica",
"orden": 10,
"titulo": "Gramática 1 · Passé simple, inversión y registros",
"intro": "<h2>La lengua escrita y la literaria</h2>\n<ul>\n<li><b>Passé simple:</b> tiempo del relato escrito (novela, historia). 3.ª persona: <i>il parla, ils parlèrent, il finit, il vendit, il eut, il fut, il alla, il fit, il vint, il vit</i>. Hablado casi no se usa: se sustituye por el passé composé.</li>\n<li><b>Terminaciones:</b> -er: <i>-ai, -as, -a, -âmes, -âtes, -èrent</i>; -ir/-re: <i>-is, -is, -it, -îmes, -îtes, -irent</i>.</li>\n<li><b>Inversión sujeto-verbo</b> en lengua escrita: tras <i>peut-être, sans doute, aussi, à peine, ainsi, ni, aux</i>. <i>Peut-être viendra-t-il. À peine était-il arrivé qu'il partit.</i></li>\n<li><b>Registros:</b> <i>voiture / bagnole / véhicule; manger / bouffer / se restaurer; travail / boulot / emploi</i>. Distingue lo formal, estándar y coloquial.</li>\n<li><b>Verlan y abreviaturas coloquiales:</b> <i>ouf</i> (fou), <i>meuf</i> (femme), <i>le prof, la fac, l'appart, le resto</i>.</li>\n<li><b>Fórmulas epistolares:</b> <i>Madame, Monsieur, … Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.</i></li>\n<li><b>Ne … que</b> (solo): <i>Il ne mange que du pain.</i> <b>Ne … ni … ni:</b> <i>Il n'a ni argent ni amis.</i></li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> el passé simple de «parler» en 1.ª persona es <i>je parlai</i>, no «je parla».</div>",
"items": [
{
"t": "mc",
"q": "Il ___ la porte et sortit. (ouvrir, passé simple)",
"ops": [
"ouvra",
"ouvrit",
"ouvrait",
"a ouvert"
],
"ok": 1,
"exp": "Ouvrir → ouvrit."
},
{
"t": "mc",
"q": "Ils ___ au village. (aller, passé simple)",
"ops": [
"allèrent",
"allaient",
"ont allé",
"iront"
],
"ok": 0,
"exp": "Allèrent."
},
{
"t": "mc",
"q": "Il ___ un grand homme. (être, passé simple)",
"ops": [
"fut",
"fût",
"fit",
"fût-il"
],
"ok": 0,
"exp": "Fut."
},
{
"t": "mc",
"q": "Elle ___ la lettre. (avoir, passé simple: tuvo)",
"ops": [
"eut",
"eût",
"avait",
"ait"
],
"ok": 0,
"exp": "Eut."
},
{
"t": "mc",
"q": "Je ___ le train. (prendre, passé simple)",
"ops": [
"pris",
"prit",
"prends",
"prendis"
],
"ok": 0,
"exp": "Je pris."
},
{
"t": "mc",
"q": "Nous ___ au restaurant. (aller, passé simple)",
"ops": [
"allâmes",
"allions",
"sommes allés",
"irons"
],
"ok": 0,
"exp": "Allâmes."
},
{
"t": "mc",
"q": "Ils ___ la nouvelle. (apprendre, passé simple)",
"ops": [
"apprirent",
"apprenaient",
"ont appris",
"apprendront"
],
"ok": 0,
"exp": "Apprirent."
},
{
"t": "mc",
"q": "Elle ___ une lettre. (écrire, passé simple)",
"ops": [
"écrit",
"écrivit",
"écrivait",
"écrira"
],
"ok": 1,
"exp": "Écrivit."
},
{
"t": "mc",
"q": "Forma literaria de «Quizá venga»:",
"ops": [
"Peut-être viendra-t-il.",
"Peut-être il viendra.",
"Peut-être il vient-il.",
"Peut-être viendra il-t."
],
"ok": 0,
"exp": "Inversión con peut-être."
},
{
"t": "mc",
"q": "«Apenas había llegado cuando…»",
"ops": [
"À peine était-il arrivé que…",
"À peine il est arrivé que…",
"Peine il était arrivé que…",
"À peine il arrivait que…"
],
"ok": 0,
"exp": "À peine + inversión."
},
{
"t": "mc",
"q": "«Así» al inicio de frase (formal) con inversión:",
"ops": [
"Ainsi, comprit-il.",
"Ainsi il comprit.",
"Ainsi comprendre il.",
"Ainsi il comprenait."
],
"ok": 0,
"exp": "Ainsi + inversión."
},
{
"t": "mc",
"q": "Registro coloquial de «voiture»:",
"ops": [
"véhicule",
"bagnole",
"automobile",
"engin motorisé"
],
"ok": 1,
"exp": "Bagnole."
},
{
"t": "mc",
"q": "Registro coloquial de «manger»:",
"ops": [
"se restaurer",
"bouffer",
"déjeuner",
"consommer"
],
"ok": 1,
"exp": "Bouffer."
},
{
"t": "mc",
"q": "Registro formal de «travail»:",
"ops": [
"boulot",
"emploi",
"taf",
"turbin"
],
"ok": 1,
"exp": "Emploi."
},
{
"t": "mc",
"q": "«Il n'a ___ argent ___ amis.»",
"ops": [
"ni … ni",
"ne … que",
"pas … pas",
"ou … ou"
],
"ok": 0,
"exp": "Ni … ni."
},
{
"t": "mc",
"q": "«Solo come pan»:",
"ops": [
"Il ne mange que du pain.",
"Il mange ne que du pain.",
"Il mange seulement que pain.",
"Il mange que du pain pas."
],
"ok": 0,
"exp": "Ne … que."
},
{
"t": "mc",
"q": "Cierre formal de una carta:",
"ops": [
"Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.",
"Bisous !",
"À plus !",
"Cordialement salut."
],
"ok": 0,
"exp": "Fórmula formal."
},
{
"t": "mc",
"q": "«La fac» significa:",
"ops": [
"la universidad",
"la fábrica",
"la factura",
"la facultad de cocina"
],
"ok": 0,
"exp": "Fac = faculté."
},
{
"t": "mc",
"q": "«Ouf» (verlan) significa:",
"ops": [
"loco",
"fuerte",
"feo",
"pequeño"
],
"ok": 0,
"exp": "Ouf = fou."
},
{
"t": "mc",
"q": "El passé simple en la conversación diaria:",
"ops": [
"se usa mucho",
"casi no se usa",
"es obligatorio",
"solo en negativo"
],
"ok": 1,
"exp": "Se sustituye por passé composé."
},
{
"t": "gap",
"q": "Il ___ un livre. (lire, passé simple)",
"a": [
"lut"
],
"exp": "Lire → lut."
},
{
"t": "gap",
"q": "Ils ___ la maison. (voir, passé simple)",
"a": [
"virent"
],
"exp": "Voir → virent."
},
{
"t": "gap",
"q": "Elle ___ la porte. (fermer, passé simple)",
"a": [
"ferma"
],
"exp": "Fermer → ferma."
},
{
"t": "gap",
"q": "Nous ___ ici. (venir, passé simple)",
"a": [
"vînmes"
],
"exp": "Venir → vînmes."
},
{
"t": "gap",
"q": "Il ne boit ___ de l'eau. (solo)",
"a": [
"que"
],
"exp": "Ne … que."
},
{
"t": "gap",
"q": "Il n'a ___ frère ___ sœur. (ni … ni)",
"a": [
"ni ni"
],
"exp": "Ni … ni."
},
{
"t": "gap",
"q": "Peut-être ___ -il demain. (venir, futuro)",
"a": [
"viendra"
],
"exp": "Inversión."
},
{
"t": "gap",
"q": "Je vais à la ___ . (universidad, coloquial)",
"a": [
"fac"
],
"exp": "La fac."
}
]
});

MODULO_FR({
"id": "fr_c1_g2",
"nivel": "C1",
"destreza": "gramatica",
"orden": 20,
"titulo": "Gramática 2 · Subjuntivo imperfecto, participio absoluto y construcciones nominales",
"intro": "<h2>Sintaxis de la lengua culta</h2>\n<ul>\n<li><b>Subjonctif imparfait:</b> literario. <i>Il fallait qu'il vînt. Je voulais qu'il fût là.</i> Hoy se sustituye por el presente: <i>Il fallait qu'il vienne.</i></li>\n<li><b>Participe passé absolu:</b> <i>Le travail terminé, il est parti. Arrivée à Paris, elle a téléphoné.</i> Sustituye a una subordinada temporal o causal.</li>\n<li><b>Proposición participial:</b> <i>Les enfants dormant, nous avons pu parler.</i></li>\n<li><b>Participe présent vs adjectif verbal:</b> <i>Une personne parlant français</i> (verbo, invariable) / <i>Une soirée charmante</i> (adjetivo, concuerda). Ortografía distinta: <i>fatiguant / fatigant, différant / différent</i>.</li>\n<li><b>Gerundio de causa:</b> <i>En arrivant en retard, il a raté le début.</i></li>\n<li><b>Verbos que rigen subjuntivo en lengua culta:</b> <i>s'attendre à ce que, veiller à ce que, tenir à ce que, il est regrettable que</i>.</li>\n<li><b>Subordinadas introducidas por «que» sustituibles:</b> <i>Je souhaite que vous veniez / Je souhaite votre venue.</i></li>\n<li><b>Dislocación:</b> <i>Ce livre, je l'ai lu. Moi, je pense que…</i> Muy frecuente en la lengua hablada.</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> el participe passé absoluto concuerda: <i>Les vacances terminées, nous sommes rentrés.</i> (terminées, femenino plural).</div>",
"items": [
{
"t": "mc",
"q": "Il fallait qu'il ___ . (venir, subj. imparfait literario)",
"ops": [
"vînt",
"vint",
"vienne",
"venait"
],
"ok": 0,
"exp": "Vînt."
},
{
"t": "mc",
"q": "Je voulais qu'elle ___ là. (être, subj. imparfait literario)",
"ops": [
"fût",
"fut",
"soit",
"était"
],
"ok": 0,
"exp": "Fût."
},
{
"t": "mc",
"q": "Forma hablada de «Il fallait qu'il vînt»:",
"ops": [
"Il fallait qu'il vienne.",
"Il fallait qu'il vient.",
"Il fallait qu'il viendra.",
"Il fallait qu'il venait."
],
"ok": 0,
"exp": "Subjuntivo presente."
},
{
"t": "mc",
"q": "Le travail ___ , il est parti.",
"ops": [
"terminé",
"terminant",
"terminer",
"terminée"
],
"ok": 0,
"exp": "Participio absoluto concuerda: terminé."
},
{
"t": "mc",
"q": "Les vacances ___ , nous sommes rentrés.",
"ops": [
"terminé",
"terminées",
"terminant",
"terminés"
],
"ok": 1,
"exp": "Femenino plural: terminées."
},
{
"t": "mc",
"q": "___ à Paris, elle a téléphoné.",
"ops": [
"Arrivé",
"Arrivée",
"Arrivant",
"Arriver"
],
"ok": 1,
"exp": "Arrivée."
},
{
"t": "mc",
"q": "Les enfants ___ , nous avons pu parler.",
"ops": [
"dorment",
"dormant",
"dormi",
"dormis"
],
"ok": 1,
"exp": "Proposición participial."
},
{
"t": "mc",
"q": "Une personne ___ français.",
"ops": [
"parlant",
"parlante",
"parlé",
"parler"
],
"ok": 0,
"exp": "Participio presente invariable."
},
{
"t": "mc",
"q": "Une soirée ___ .",
"ops": [
"charmant",
"charmante",
"charmants",
"charmer"
],
"ok": 1,
"exp": "Adjetivo verbal concuerda."
},
{
"t": "mc",
"q": "Ortografía correcta:",
"ops": [
"Une réponse fatiguante.",
"Une journée fatigante.",
"Une journée fatiguant.",
"Une journée fatiguante."
],
"ok": 1,
"exp": "Adjetivo: fatigante."
},
{
"t": "mc",
"q": "Participio presente de «fatiguer»:",
"ops": [
"fatigant",
"fatiguant",
"fatigeant",
"fatigué"
],
"ok": 1,
"exp": "Fatiguant."
},
{
"t": "mc",
"q": "En ___ en retard, il a raté le début.",
"ops": [
"arrivant",
"arrivé",
"arrive",
"arriver"
],
"ok": 0,
"exp": "Gérondif."
},
{
"t": "mc",
"q": "Je m'attends à ce que tu ___ .",
"ops": [
"viens",
"viennes",
"viendras",
"venais"
],
"ok": 1,
"exp": "S'attendre à ce que + subj."
},
{
"t": "mc",
"q": "Il veille à ce que tout ___ en ordre.",
"ops": [
"est",
"soit",
"sera",
"était"
],
"ok": 1,
"exp": "Veiller à ce que + subj."
},
{
"t": "mc",
"q": "«Ce livre, je l'ai lu.» es un caso de:",
"ops": [
"dislocación",
"pasiva",
"pluscuamperfecto",
"condicional"
],
"ok": 0,
"exp": "Dislocación."
},
{
"t": "mc",
"q": "«Moi, je pense que…» enfatiza:",
"ops": [
"el sujeto",
"el objeto",
"el verbo",
"el tiempo"
],
"ok": 0,
"exp": "Dislocación del sujeto."
},
{
"t": "mc",
"q": "Nominalización de «Je souhaite que vous veniez»:",
"ops": [
"Je souhaite votre venue.",
"Je souhaite que votre venue.",
"Je souhaite vous venir.",
"Je souhaite venir vous."
],
"ok": 0,
"exp": "Votre venue."
},
{
"t": "mc",
"q": "¿Cuál es adjetivo verbal?",
"ops": [
"différent",
"différant",
"différer",
"différé"
],
"ok": 0,
"exp": "Adjetivo: différent."
},
{
"t": "mc",
"q": "Participio presente de «différer»:",
"ops": [
"différent",
"différant",
"différé",
"différer"
],
"ok": 1,
"exp": "Différant."
},
{
"t": "mc",
"q": "«Il est regrettable que» exige:",
"ops": [
"subjuntivo",
"indicativo",
"condicional",
"infinitivo"
],
"ok": 0,
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "Les devoirs ___ , il est sorti. (terminer, absoluto)",
"a": [
"terminés"
],
"exp": "Terminés."
},
{
"t": "gap",
"q": "La porte ___ , elle est partie. (fermer, absoluto)",
"a": [
"fermée"
],
"exp": "Fermée."
},
{
"t": "gap",
"q": "Il fallait que nous ___ . (partir, imparfait literario)",
"a": [
"partissions"
],
"exp": "Partissions."
},
{
"t": "gap",
"q": "Je tiens à ce que vous ___ présent. (être)",
"a": [
"soyez"
],
"exp": "Soyez."
},
{
"t": "gap",
"q": "Elle s'attend à ce qu'il ___ . (répondre)",
"a": [
"réponde"
],
"exp": "Réponde."
},
{
"t": "gap",
"q": "Ce film, je l'___ vu hier. (avoir)",
"a": [
"ai"
],
"exp": "Dislocación."
},
{
"t": "gap",
"q": "Une personne ___ plusieurs langues. (parler)",
"a": [
"parlant"
],
"exp": "Participio presente."
},
{
"t": "gap",
"q": "Une histoire très ___ . (fatiguer, adjetivo)",
"a": [
"fatigante"
],
"exp": "Fatigante."
}
]
});

MODULO_FR({
"id": "fr_c1_g3",
"nivel": "C1",
"destreza": "gramatica",
"orden": 30,
"titulo": "Gramática 3 · Matices: expresiones, ortografía y puntuación",
"intro": "<h2>Precisión y estilo</h2>\n<ul>\n<li><b>Homófonos que hay que distinguir:</b> <i>a / à, ou / où, ce / se, ces / ses / c'est / s'est, on / ont, son / sont, la / là / l'a, quand / quant / qu'en, sans / sent / cent</i>.</li>\n<li><b>Plural y femenino especiales:</b> <i>un œil → des yeux, un travail → des travaux, un bijou → des bijoux, un festival → des festivals</i>.</li>\n<li><b>Tout:</b> adjetivo (<i>tous les jours</i>), pronombre (<i>tout est prêt</i>), adverbio (<i>tout petit; toute petite</i> — concuerda ante consonante en femenino).</li>\n<li><b>Même:</b> antes del nombre = «mismo» (<i>les mêmes problèmes</i>); después de pronombre = enfático (<i>lui-même</i>); adverbio = «incluso» (<i>même moi</i>).</li>\n<li><b>Quelque / quelques / quel que:</b> <i>quelques amis</i> (algunos), <i>quelque 50 personnes</i> (unas 50), <i>quel que soit le prix</i>.</li>\n<li><b>Puntuación:</b> los dos puntos y los signos de interrogación y exclamación llevan <b>espacio delante</b>: <i>Tu viens ?</i> <i>Voilà :</i> Las comillas son «guillemets» con espacios.</li>\n<li><b>Mayúsculas:</b> días, meses, lenguas y nacionalidades (adjetivo) van en minúscula; el gentilicio-sustantivo sí lleva mayúscula: <i>un Français</i> / <i>un livre français</i>.</li>\n<li><b>Expresiones idiomáticas:</b> <i>avoir le cafard, poser un lapin, coûter les yeux de la tête, se mettre sur son 31, tomber dans les pommes</i>.</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> «a» es verbo (<i>il a</i>), «à» preposición (<i>à Paris</i>). Prueba: cámbialo por «avait»: si funciona, es <i>a</i>.</div>",
"items": [
{
"t": "mc",
"q": "Il ___ un chat. (verbo)",
"ops": [
"a",
"à",
"as",
"ah"
],
"ok": 0,
"exp": "Il a."
},
{
"t": "mc",
"q": "Je vais ___ Paris.",
"ops": [
"a",
"à",
"as",
"ah"
],
"ok": 1,
"exp": "Preposición: à."
},
{
"t": "mc",
"q": "Thé ___ café ?",
"ops": [
"ou",
"où",
"u",
"oû"
],
"ok": 0,
"exp": "Ou = o."
},
{
"t": "mc",
"q": "___ habites-tu ?",
"ops": [
"Ou",
"Où",
"U",
"Hou"
],
"ok": 1,
"exp": "Où = dónde."
},
{
"t": "mc",
"q": "Il ___ lève tôt.",
"ops": [
"ce",
"se",
"ceux",
"ses"
],
"ok": 1,
"exp": "Se lever."
},
{
"t": "mc",
"q": "___ enfants sont grands.",
"ops": [
"Ces",
"Ses",
"C'est",
"S'est"
],
"ok": 0,
"exp": "Ces = estos."
},
{
"t": "mc",
"q": "Il ___ levé. (s'est lever)",
"ops": [
"s'est",
"c'est",
"ses",
"ces"
],
"ok": 0,
"exp": "S'est levé."
},
{
"t": "mc",
"q": "Ils ___ un chien. (verbo)",
"ops": [
"on",
"ont",
"son",
"sont"
],
"ok": 1,
"exp": "Ont."
},
{
"t": "mc",
"q": "Ils ___ contents.",
"ops": [
"sont",
"son",
"ont",
"on"
],
"ok": 0,
"exp": "Sont."
},
{
"t": "mc",
"q": "Plural de «un travail»:",
"ops": [
"des travails",
"des travaux",
"des travaus",
"des travail"
],
"ok": 1,
"exp": "Travaux."
},
{
"t": "mc",
"q": "Plural de «un œil»:",
"ops": [
"des œils",
"des yeux",
"des yeuxs",
"des œil"
],
"ok": 1,
"exp": "Yeux."
},
{
"t": "mc",
"q": "Plural de «un bijou»:",
"ops": [
"des bijous",
"des bijoux",
"des bijoues",
"des bijou"
],
"ok": 1,
"exp": "Bijoux."
},
{
"t": "mc",
"q": "Elle est ___ petite. (muy)",
"ops": [
"tout",
"toute",
"tous",
"toutes"
],
"ok": 1,
"exp": "Toute (adverbio ante consonante femenino)."
},
{
"t": "mc",
"q": "Ils sont ___ petits.",
"ops": [
"tout",
"toute",
"tous",
"toutes"
],
"ok": 0,
"exp": "Tout petits (adverbio masculino)."
},
{
"t": "mc",
"q": "«Los mismos problemas»:",
"ops": [
"les mêmes problèmes",
"les même problèmes",
"les mêmes problème",
"les mémes problèmes"
],
"ok": 0,
"exp": "Mêmes."
},
{
"t": "mc",
"q": "«Él mismo»:",
"ops": [
"lui-même",
"lui même",
"luimême",
"même lui"
],
"ok": 0,
"exp": "Lui-même."
},
{
"t": "mc",
"q": "«Algunos amigos»:",
"ops": [
"quelques amis",
"quelque amis",
"quel que amis",
"quels amis"
],
"ok": 0,
"exp": "Quelques."
},
{
"t": "mc",
"q": "«Sea cual sea el precio»:",
"ops": [
"Quel que soit le prix",
"Quelque soit le prix",
"Quels soit le prix",
"Quel que est le prix"
],
"ok": 0,
"exp": "Quel que soit."
},
{
"t": "mc",
"q": "Puntuación correcta:",
"ops": [
"Tu viens ?",
"Tu viens?",
"Tu viens ? ?",
"Tu viens !?"
],
"ok": 0,
"exp": "Espacio antes de ?."
},
{
"t": "mc",
"q": "¿Cuál es correcta?",
"ops": [
"un Français",
"un français livre",
"un Française",
"le Français livre"
],
"ok": 0,
"exp": "Gentilicio-sustantivo con mayúscula."
},
{
"t": "mc",
"q": "«Poser un lapin» significa:",
"ops": [
"dar plantón",
"poner un conejo",
"hacer una broma",
"cocinar"
],
"ok": 0,
"exp": "Plantón."
},
{
"t": "mc",
"q": "«Tomber dans les pommes» significa:",
"ops": [
"desmayarse",
"comer manzanas",
"caerse",
"enfadarse"
],
"ok": 0,
"exp": "Desmayarse."
},
{
"t": "mc",
"q": "«Coûter les yeux de la tête»:",
"ops": [
"costar un ojo de la cara",
"costar poco",
"ser barato",
"ser gratis"
],
"ok": 0,
"exp": "Costar un ojo de la cara."
},
{
"t": "gap",
"q": "___ êtes-vous ? (dónde)",
"a": [
"où"
],
"exp": "Où."
},
{
"t": "gap",
"q": "Il ___ faim. (avoir)",
"a": [
"a"
],
"exp": "A."
},
{
"t": "gap",
"q": "Je vais ___ la plage.",
"a": [
"à"
],
"exp": "À."
},
{
"t": "gap",
"q": "Elle ___ réveille tôt. (se)",
"a": [
"se"
],
"exp": "Se."
},
{
"t": "gap",
"q": "Les ___ (hôpital, plural)",
"a": [
"hôpitaux"
],
"exp": "Hôpitaux."
},
{
"t": "gap",
"q": "Des ___ (cheval, plural)",
"a": [
"chevaux"
],
"exp": "Chevaux."
},
{
"t": "gap",
"q": "___ les jours, je cours. (todos)",
"a": [
"tous"
],
"exp": "Tous."
},
{
"t": "gap",
"q": "Ces fleurs sont ___ belles. (muy, femenino plural)",
"a": [
"toutes"
],
"exp": "Toutes."
}
]
});

