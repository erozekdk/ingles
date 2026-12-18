/* Gramática B1 del curso de francés. */
MODULO_FR({
"id": "fr_b1_g1",
"nivel": "B1",
"destreza": "gramatica",
"orden": 10,
"titulo": "Gramática 1 · Condicional y frases con «si»",
"intro": "<h2>Lo que haría, lo que habría hecho</h2>\n<ul>\n<li><b>Conditionnel présent:</b> raíz del futuro + terminaciones del imparfait <b>-ais, -ais, -ait, -ions, -iez, -aient</b>: <i>je parlerais, tu finirais, il viendrait, nous serions</i>.</li>\n<li><b>Usos:</b> cortesía (<i>Je voudrais un café. Pourriez-vous m'aider ?</i>), consejo (<i>Tu devrais dormir</i>), deseo y hipótesis.</li>\n<li><b>Hipótesis:</b> <i>Si + imparfait → conditionnel</i>: <i>Si j'avais de l'argent, j'achèterais une maison.</i> Nunca «si + conditionnel».</li>\n<li><b>Hipótesis pasada:</b> <i>Si + plus-que-parfait → conditionnel passé</i>: <i>Si j'avais su, je serais venu.</i></li>\n<li><b>Conditionnel passé:</b> conditionnel de avoir/être + participio: <i>j'aurais mangé, elle serait partie</i>.</li>\n<li><b>Au cas où + condicional:</b> <i>Au cas où il pleuvrait, prends un parapluie.</i></li>\n<li><b>Información no confirmada:</b> <i>Selon la presse, il serait malade.</i> (se dice, al parecer)</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> como en español, tras «si» no va condicional: <i>Si tu venais</i> (no «si tu viendrais»).</div>",
"items": [
{
"t": "mc",
"q": "Je ___ un café, s'il vous plaît. (cortesía)",
"ops": [
"veux",
"voudrais",
"voulais",
"voudrai"
],
"ok": 1,
"exp": "Voudrais es más cortés."
},
{
"t": "mc",
"q": "Tu ___ dormir plus. (consejo)",
"ops": [
"dois",
"devrais",
"devras",
"devais"
],
"ok": 1,
"exp": "Devrais = deberías."
},
{
"t": "mc",
"q": "Si j'avais de l'argent, j'___ une maison.",
"ops": [
"achèterai",
"achèterais",
"achetais",
"achète"
],
"ok": 1,
"exp": "Si + imparfait → conditionnel."
},
{
"t": "mc",
"q": "Si elle ___ plus de temps, elle voyagerait.",
"ops": [
"a",
"aurait",
"avait",
"aura"
],
"ok": 2,
"exp": "Si + imparfait: avait."
},
{
"t": "mc",
"q": "S'il ___ beau, nous sortirions.",
"ops": [
"fait",
"ferait",
"faisait",
"fera"
],
"ok": 2,
"exp": "Faisait."
},
{
"t": "mc",
"q": "Si j'avais su, je ___ venu.",
"ops": [
"suis",
"serais",
"serai",
"étais"
],
"ok": 1,
"exp": "Conditionnel passé: serais venu."
},
{
"t": "mc",
"q": "Si nous avions étudié, nous ___ réussi.",
"ops": [
"avons",
"aurions",
"aurons",
"avions"
],
"ok": 1,
"exp": "Aurions réussi."
},
{
"t": "mc",
"q": "Au cas où il ___ , prends un parapluie.",
"ops": [
"pleut",
"pleuvrait",
"pleuvra",
"pleuvait"
],
"ok": 1,
"exp": "Au cas où + condicional."
},
{
"t": "mc",
"q": "Conditionnel de «être» (nous):",
"ops": [
"nous serons",
"nous serions",
"nous étions",
"nous soyons"
],
"ok": 1,
"exp": "Serions."
},
{
"t": "mc",
"q": "Conditionnel de «aller» (je):",
"ops": [
"j'irai",
"j'irais",
"j'allais",
"je vais"
],
"ok": 1,
"exp": "Irais."
},
{
"t": "mc",
"q": "Conditionnel de «avoir» (ils):",
"ops": [
"ils auront",
"ils auraient",
"ils avaient",
"ils ont"
],
"ok": 1,
"exp": "Auraient."
},
{
"t": "mc",
"q": "Conditionnel de «faire» (tu):",
"ops": [
"tu ferais",
"tu ferras",
"tu ferrais",
"tu faisais"
],
"ok": 0,
"exp": "Ferais."
},
{
"t": "mc",
"q": "Conditionnel de «pouvoir» (vous):",
"ops": [
"vous pourriez",
"vous pouvez",
"vous pourrez",
"vous pouviez"
],
"ok": 0,
"exp": "Pourriez."
},
{
"t": "mc",
"q": "Conditionnel de «venir» (il):",
"ops": [
"il viendrait",
"il viendra",
"il venait",
"il vienne"
],
"ok": 0,
"exp": "Viendrait."
},
{
"t": "mc",
"q": "Conditionnel de «voir» (je):",
"ops": [
"je verrais",
"je voirais",
"je voyais",
"je verrai"
],
"ok": 0,
"exp": "Verrais."
},
{
"t": "mc",
"q": "«Habría comido» se dice:",
"ops": [
"J'aurais mangé.",
"J'avais mangé.",
"Je mangerais.",
"J'ai mangé."
],
"ok": 0,
"exp": "Conditionnel passé."
},
{
"t": "mc",
"q": "«Habría ido» se dice:",
"ops": [
"Je serais allé.",
"J'aurais allé.",
"J'irais.",
"J'étais allé."
],
"ok": 0,
"exp": "Aller usa être."
},
{
"t": "mc",
"q": "«Al parecer, está enfermo» (información no confirmada):",
"ops": [
"Il serait malade.",
"Il est malade.",
"Il sera malade.",
"Il était malade."
],
"ok": 0,
"exp": "Condicional de rumor."
},
{
"t": "mc",
"q": "¿Cuál es correcta?",
"ops": [
"Si j'aurais de l'argent, je voyagerais.",
"Si j'avais de l'argent, je voyagerais.",
"Si j'avais de l'argent, je voyagerai.",
"Si j'ai de l'argent, je voyagerais."
],
"ok": 1,
"exp": "Si + imparfait / condicional."
},
{
"t": "mc",
"q": "«¿Podría ayudarme?» (cortés):",
"ops": [
"Pouvez-vous m'aider ?",
"Pourriez-vous m'aider ?",
"Pourrez-vous m'aider ?",
"Pouviez-vous m'aider ?"
],
"ok": 1,
"exp": "Pourriez-vous."
},
{
"t": "mc",
"q": "«Me gustaría» se dice:",
"ops": [
"J'aimais",
"J'aimerais",
"J'aimerai",
"J'aime"
],
"ok": 1,
"exp": "J'aimerais."
},
{
"t": "mc",
"q": "«Querría» (formal) =",
"ops": [
"Je voudrais",
"Je veux",
"Je voulais",
"Je voudrai"
],
"ok": 0,
"exp": "Je voudrais."
},
{
"t": "gap",
"q": "Je ___ (aimer) partir en vacances.",
"a": [
"aimerais"
],
"exp": "Condicional."
},
{
"t": "gap",
"q": "Tu ___ (devoir) te reposer.",
"a": [
"devrais"
],
"exp": "Condicional."
},
{
"t": "gap",
"q": "Si j'avais le temps, je ___ (lire) plus.",
"a": [
"lirais"
],
"exp": "Condicional."
},
{
"t": "gap",
"q": "Si nous avions de l'argent, nous ___ (voyager).",
"a": [
"voyagerions"
],
"exp": "Condicional."
},
{
"t": "gap",
"q": "Elle ___ (pouvoir) venir si elle voulait.",
"a": [
"pourrait"
],
"exp": "Condicional."
},
{
"t": "gap",
"q": "Si j'avais su, je ne ___ pas venu.",
"a": [
"serais"
],
"exp": "Conditionnel passé."
},
{
"t": "gap",
"q": "Ils ___ (aller) à Paris s'ils avaient du temps.",
"a": [
"iraient"
],
"exp": "Condicional."
},
{
"t": "gap",
"q": "Si tu m'avais appelé, je ___ (venir) te chercher.",
"a": [
"serais venu"
],
"exp": "Conditionnel passé."
},
{
"t": "gap",
"q": "Vous ___ (vouloir) du thé ?",
"a": [
"voudriez"
],
"exp": "Condicional."
},
{
"t": "gap",
"q": "Selon les journaux, il ___ (être) riche.",
"a": [
"serait"
],
"exp": "Condicional de rumor."
}
]
});

MODULO_FR({
"id": "fr_b1_g2",
"nivel": "B1",
"destreza": "gramatica",
"orden": 20,
"titulo": "Gramática 2 · Pronombres relativos y plus-que-parfait",
"intro": "<h2>Unir frases</h2>\n<ul>\n<li><b>Qui:</b> sujeto. <i>L'homme qui parle est mon père.</i></li>\n<li><b>Que / qu':</b> complemento directo. <i>Le livre que je lis est bon.</i></li>\n<li><b>Où:</b> lugar y tiempo. <i>La ville où j'habite. Le jour où je suis arrivé.</i></li>\n<li><b>Dont:</b> «de quien / del que / cuyo». <i>Le film dont je parle. L'homme dont la fille est médecin.</i></li>\n<li><b>Ce qui / ce que / ce dont:</b> «lo que». <i>Je sais ce qui se passe. Dis-moi ce que tu veux.</i></li>\n<li><b>Preposición + qui/quoi/lequel:</b> <i>L'ami avec qui je voyage. La chose à laquelle je pense.</i></li>\n<li><b>Plus-que-parfait</b> (pretérito pluscuamperfecto): imparfait de <i>avoir/être</i> + participio: <i>J'avais mangé. Elle était partie.</i> Acción anterior a otra pasada.</li>\n<li><b>Voz pasiva:</b> <i>être</i> + participio + <i>par</i>: <i>Le livre est écrit par Hugo.</i> Es poco usada: se prefiere <i>on</i> o la forma activa.</li>\n<li><b>Discurso indirecto:</b> <i>Il a dit qu'il viendrait.</i> (presente → imparfait; futuro → condicional).</li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> «el que» como complemento de «de» es <i>dont</i>, no «que de»: <i>Le livre dont j'ai besoin.</i></div>",
"items": [
{
"t": "mc",
"q": "L'homme ___ parle est mon voisin.",
"ops": [
"que",
"qui",
"dont",
"où"
],
"ok": 1,
"exp": "Sujeto: qui."
},
{
"t": "mc",
"q": "Le livre ___ je lis est passionnant.",
"ops": [
"qui",
"que",
"dont",
"où"
],
"ok": 1,
"exp": "COD: que."
},
{
"t": "mc",
"q": "La ville ___ j'habite est belle.",
"ops": [
"que",
"qui",
"où",
"dont"
],
"ok": 2,
"exp": "Lugar: où."
},
{
"t": "mc",
"q": "Le film ___ je parle est génial.",
"ops": [
"que",
"dont",
"qui",
"où"
],
"ok": 1,
"exp": "Parler de → dont."
},
{
"t": "mc",
"q": "C'est la femme ___ la fille est avocate.",
"ops": [
"que",
"qui",
"dont",
"où"
],
"ok": 2,
"exp": "Posesión: dont."
},
{
"t": "mc",
"q": "Le jour ___ je suis né était un lundi.",
"ops": [
"que",
"qui",
"où",
"dont"
],
"ok": 2,
"exp": "Tiempo: où."
},
{
"t": "mc",
"q": "Dis-moi ___ tu veux.",
"ops": [
"ce qui",
"ce que",
"ce dont",
"ce où"
],
"ok": 1,
"exp": "Ce que + sujeto."
},
{
"t": "mc",
"q": "Je sais ___ se passe.",
"ops": [
"ce que",
"ce qui",
"ce dont",
"ce à quoi"
],
"ok": 1,
"exp": "Ce qui + verbo."
},
{
"t": "mc",
"q": "Voilà ___ j'ai besoin.",
"ops": [
"ce que",
"ce qui",
"ce dont",
"ce où"
],
"ok": 2,
"exp": "Avoir besoin de → ce dont."
},
{
"t": "mc",
"q": "L'ami avec ___ je voyage est espagnol.",
"ops": [
"que",
"qui",
"dont",
"où"
],
"ok": 1,
"exp": "Preposición + qui (personas)."
},
{
"t": "mc",
"q": "La chose à ___ je pense est secrète.",
"ops": [
"laquelle",
"qui",
"dont",
"que"
],
"ok": 0,
"exp": "À + laquelle (cosas)."
},
{
"t": "mc",
"q": "Quand je suis arrivé, il ___ déjà parti.",
"ops": [
"est",
"était",
"sera",
"serait"
],
"ok": 1,
"exp": "Plus-que-parfait: était parti."
},
{
"t": "mc",
"q": "J'___ déjà mangé quand tu as appelé.",
"ops": [
"ai",
"avais",
"aurai",
"aurais"
],
"ok": 1,
"exp": "Avais mangé."
},
{
"t": "mc",
"q": "Nous ___ vu ce film avant.",
"ops": [
"avons",
"avions",
"aurions",
"avions eu"
],
"ok": 1,
"exp": "Avions vu."
},
{
"t": "mc",
"q": "Elles ___ arrivées à midi. (antes)",
"ops": [
"étaient",
"avaient",
"sont",
"ont"
],
"ok": 0,
"exp": "Étaient arrivées."
},
{
"t": "mc",
"q": "Le livre est écrit ___ Hugo.",
"ops": [
"de",
"par",
"à",
"avec"
],
"ok": 1,
"exp": "Par + agente."
},
{
"t": "mc",
"q": "Pasiva de «Tout le monde aime ce film»:",
"ops": [
"Ce film est aimé par tout le monde.",
"Ce film aime tout le monde.",
"Ce film est aimé de tout le monde par.",
"Ce film a été aimé."
],
"ok": 0,
"exp": "Est aimé par."
},
{
"t": "mc",
"q": "Il a dit: « Je viens. » →",
"ops": [
"Il a dit qu'il vient.",
"Il a dit qu'il venait.",
"Il a dit qu'il viendra.",
"Il a dit que je viens."
],
"ok": 1,
"exp": "Presente → imparfait."
},
{
"t": "mc",
"q": "Il a dit: « Je viendrai. » →",
"ops": [
"Il a dit qu'il viendrait.",
"Il a dit qu'il viendra.",
"Il a dit qu'il vient.",
"Il a dit qu'il venait."
],
"ok": 0,
"exp": "Futuro → condicional."
},
{
"t": "mc",
"q": "«Me preguntó dónde vivía»:",
"ops": [
"Il m'a demandé où j'habitais.",
"Il m'a demandé où j'habite.",
"Il m'a demandé où habiter.",
"Il m'a demandé où habitais-je."
],
"ok": 0,
"exp": "Imparfait."
},
{
"t": "mc",
"q": "«Me preguntó si venía»:",
"ops": [
"Il m'a demandé si je venais.",
"Il m'a demandé que je venais.",
"Il m'a demandé si venais-je.",
"Il m'a demandé est-ce que je viens."
],
"ok": 0,
"exp": "Demander si."
},
{
"t": "gap",
"q": "La maison ___ nous avons achetée est grande. (COD)",
"a": [
"que"
],
"exp": "Que."
},
{
"t": "gap",
"q": "La fille ___ chante est ma sœur. (sujeto)",
"a": [
"qui"
],
"exp": "Qui."
},
{
"t": "gap",
"q": "Le restaurant ___ nous avons dîné est cher. (en el que, lugar)",
"a": [
"où",
"dans lequel"
],
"exp": "Où."
},
{
"t": "gap",
"q": "L'ami ___ je t'ai parlé arrive demain. (de quien)",
"a": [
"dont"
],
"exp": "Dont."
},
{
"t": "gap",
"q": "Elle ne comprend pas ___ je dis. (lo que)",
"a": [
"ce que"
],
"exp": "Ce que."
},
{
"t": "gap",
"q": "J'___ fini quand il est arrivé. (avoir, pluscuamperfecto)",
"a": [
"avais"
],
"exp": "Avais."
},
{
"t": "gap",
"q": "Elle ___ partie avant nous. (être, pluscuamperfecto)",
"a": [
"était"
],
"exp": "Était."
},
{
"t": "gap",
"q": "Les clés ont été trouvées ___ la police. (por)",
"a": [
"par"
],
"exp": "Par."
},
{
"t": "gap",
"q": "Il a dit qu'il ___ le lendemain. (venir, condicional)",
"a": [
"viendrait"
],
"exp": "Viendrait."
},
{
"t": "gap",
"q": "Je ne sais pas ___ elle pense. (lo que)",
"a": [
"ce qu'"
],
"exp": "Ce qu'elle pense."
}
]
});

MODULO_FR({
"id": "fr_b1_g3",
"nivel": "B1",
"destreza": "gramatica",
"orden": 30,
"titulo": "Gramática 3 · Subjuntivo presente y conectores",
"intro": "<h2>Cuando el verbo expresa duda, deseo o emoción</h2>\n<ul>\n<li><b>Formación:</b> raíz de <i>ils</i> en presente + <b>-e, -es, -e, -ions, -iez, -ent</b>: <i>que je parle, que tu finisses, qu'il vende</i>.</li>\n<li><b>Irregulares:</b> <i>être → que je sois, avoir → que j'aie, aller → que j'aille, faire → que je fasse, pouvoir → que je puisse, vouloir → que je veuille, savoir → que je sache</i>.</li>\n<li><b>Se usa tras:</b> <i>il faut que, vouloir que, avoir peur que, être content que, douter que, bien que, pour que, avant que</i>.</li>\n<li><b>Mismo sujeto → infinitivo:</b> <i>Je veux partir</i> pero <i>Je veux que tu partes.</i></li>\n<li><b>No subjuntivo tras certeza:</b> <i>Je pense qu'il vient</i> / <i>Je ne pense pas qu'il vienne.</i></li>\n<li><b>Conectores de causa y consecuencia:</b> <i>parce que, car, puisque, donc, alors, c'est pourquoi, par conséquent</i>.</li>\n<li><b>Oposición:</b> <i>mais, pourtant, cependant, bien que + subj., malgré + nombre, même si + indic.</i></li>\n<li><b>Tiempo:</b> <i>quand, lorsque, pendant que, dès que, après que + indic., avant que + subj.</i></li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> «después de que» lleva indicativo (<i>après que je suis arrivé</i>), pero «antes de que» lleva subjuntivo (<i>avant que tu partes</i>).</div>",
"items": [
{
"t": "mc",
"q": "Il faut que tu ___ .",
"ops": [
"pars",
"partes",
"partais",
"partiras"
],
"ok": 1,
"exp": "Il faut que + subjuntivo: partes."
},
{
"t": "mc",
"q": "Je veux que tu ___ .",
"ops": [
"viens",
"viennes",
"venais",
"viendras"
],
"ok": 1,
"exp": "Vouloir que + subj."
},
{
"t": "mc",
"q": "Il faut que je ___ . (être)",
"ops": [
"suis",
"sois",
"serai",
"étais"
],
"ok": 1,
"exp": "Sois."
},
{
"t": "mc",
"q": "Il faut que nous ___ . (avoir)",
"ops": [
"avons",
"ayons",
"aurons",
"avions"
],
"ok": 1,
"exp": "Ayons."
},
{
"t": "mc",
"q": "Il faut qu'il ___ . (aller)",
"ops": [
"va",
"aille",
"ira",
"allait"
],
"ok": 1,
"exp": "Aille."
},
{
"t": "mc",
"q": "Il faut que vous ___ . (faire)",
"ops": [
"faites",
"fassiez",
"ferez",
"faisiez"
],
"ok": 1,
"exp": "Fassiez."
},
{
"t": "mc",
"q": "Je doute qu'il ___ . (pouvoir)",
"ops": [
"peut",
"puisse",
"pourra",
"pouvait"
],
"ok": 1,
"exp": "Puisse."
},
{
"t": "mc",
"q": "Je suis content que tu ___ ici.",
"ops": [
"es",
"sois",
"seras",
"étais"
],
"ok": 1,
"exp": "Émotion + subj."
},
{
"t": "mc",
"q": "J'ai peur qu'elle ne ___ pas. (venir)",
"ops": [
"vient",
"vienne",
"viendra",
"venait"
],
"ok": 1,
"exp": "Peur que + subj."
},
{
"t": "mc",
"q": "Bien qu'il ___ fatigué, il travaille.",
"ops": [
"est",
"soit",
"sera",
"était"
],
"ok": 1,
"exp": "Bien que + subj."
},
{
"t": "mc",
"q": "Je pense qu'il ___ .",
"ops": [
"vienne",
"vient",
"venir",
"vienne-t-il"
],
"ok": 1,
"exp": "Penser que (afirmativo) + indicativo."
},
{
"t": "mc",
"q": "Je ne pense pas qu'il ___ .",
"ops": [
"vient",
"vienne",
"viendra",
"venait"
],
"ok": 1,
"exp": "Negación de penser → subj."
},
{
"t": "mc",
"q": "Avant que tu ___ , appelle-moi.",
"ops": [
"pars",
"partes",
"partiras",
"partais"
],
"ok": 1,
"exp": "Avant que + subj."
},
{
"t": "mc",
"q": "Après que je ___ arrivé, nous avons mangé.",
"ops": [
"sois",
"suis",
"serai",
"étais"
],
"ok": 1,
"exp": "Après que + indicativo."
},
{
"t": "mc",
"q": "Je veux ___ . (mismo sujeto)",
"ops": [
"que je parte",
"partir",
"que partir",
"parte"
],
"ok": 1,
"exp": "Mismo sujeto → infinitivo."
},
{
"t": "mc",
"q": "Il travaille ___ il a besoin d'argent.",
"ops": [
"parce que",
"bien que",
"avant que",
"pour que"
],
"ok": 0,
"exp": "Causa: parce que."
},
{
"t": "mc",
"q": "Il pleut, ___ je reste à la maison.",
"ops": [
"car",
"donc",
"bien que",
"pourtant"
],
"ok": 1,
"exp": "Consecuencia: donc."
},
{
"t": "mc",
"q": "Il est malade, ___ il travaille.",
"ops": [
"donc",
"pourtant",
"parce que",
"car"
],
"ok": 1,
"exp": "Oposición: pourtant."
},
{
"t": "mc",
"q": "___ il pleuve, nous sortons.",
"ops": [
"Même si",
"Bien qu'",
"Parce qu'",
"Quoiqu'il"
],
"ok": 1,
"exp": "Bien qu'il pleuve."
},
{
"t": "mc",
"q": "Même si tu ___ , je viendrai.",
"ops": [
"veux",
"voudras",
"veuilles",
"voulais"
],
"ok": 0,
"exp": "Même si + indicativo."
},
{
"t": "mc",
"q": "Pour que tu ___ , je t'explique.",
"ops": [
"comprends",
"comprennes",
"compris",
"comprenais"
],
"ok": 1,
"exp": "Pour que + subj."
},
{
"t": "mc",
"q": "Quand tu ___ , téléphone-moi.",
"ops": [
"arrives",
"arrives-tu",
"arriveras",
"arrivais"
],
"ok": 0,
"exp": "Quand + presente (futuro implícito)."
},
{
"t": "gap",
"q": "Il faut que je ___ . (partir)",
"a": [
"parte"
],
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "Il faut que tu ___ ta chambre. (ranger)",
"a": [
"ranges"
],
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "Je veux que vous ___ heureux. (être)",
"a": [
"soyez"
],
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "Il faut qu'ils ___ . (faire)",
"a": [
"fassent"
],
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "Je ne crois pas qu'elle ___ . (savoir)",
"a": [
"sache"
],
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "Avant qu'il ___ , lave-toi. (venir)",
"a": [
"vienne"
],
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "J'ai peur que tu ___ en retard. (être)",
"a": [
"sois"
],
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "Bien qu'elle ___ jeune, elle sait beaucoup. (être)",
"a": [
"soit"
],
"exp": "Subjuntivo."
},
{
"t": "gap",
"q": "Il travaille ___ il est fatigué. (pese a que)",
"a": [
"bien qu'"
],
"exp": "Bien qu'."
},
{
"t": "gap",
"q": "Je reste ___ je suis malade. (porque)",
"a": [
"parce que"
],
"exp": "Parce que."
}
]
});

MODULO_FR({
"id": "fr_b1_g4",
"nivel": "B1",
"destreza": "gramatica",
"orden": 40,
"titulo": "Gramática 4 · Participio presente, gerundio y verbos con preposición",
"intro": "<h2>Detalles que dan naturalidad</h2>\n<ul>\n<li><b>Gérondif:</b> <i>en + participio presente</i>: <i>Il mange en regardant la télé.</i> Se forma con la raíz de <i>nous</i> + <b>-ant</b>: <i>parlons → en parlant</i>. Irregulares: <i>être → étant, avoir → ayant, savoir → sachant</i>.</li>\n<li><b>Valores del gérondif:</b> simultaneidad (<i>en marchant</i>), manera (<i>en souriant</i>), condición (<i>en travaillant, tu réussiras</i>).</li>\n<li><b>Verbos + à + infinitivo:</b> <i>apprendre à, commencer à, aider à, réussir à</i>.</li>\n<li><b>Verbos + de + infinitivo:</b> <i>décider de, essayer de, oublier de, finir de, arrêter de, avoir besoin de</i>.</li>\n<li><b>Verbos + infinitivo directo:</b> <i>vouloir, pouvoir, devoir, savoir, aimer, préférer, espérer</i>.</li>\n<li><b>Verbos con preposición diferente al español:</b> <i>penser à</i> (pensar en), <i>rêver de</i> (soñar con), <i>chercher</i> (buscar, sin preposición), <i>attendre</i> (esperar, sin preposición), <i>écouter</i> (escuchar), <i>regarder</i> (mirar).</li>\n<li><b>Venir de + infinitivo</b> = acabar de: <i>Je viens de manger.</i></li>\n<li><b>Être en train de</b> = estar + gerundio: <i>Je suis en train de lire.</i></li>\n</ul>\n<div class=\"truco\"><b>Trampa:</b> el francés no dice «je suis lisant». Para la acción en curso: <i>être en train de</i>.</div>",
"items": [
{
"t": "mc",
"q": "Il mange en ___ la télé.",
"ops": [
"regardé",
"regardant",
"regarder",
"regarde"
],
"ok": 1,
"exp": "En + participio presente."
},
{
"t": "mc",
"q": "Elle chante en ___ .",
"ops": [
"marchant",
"marcher",
"marché",
"marche"
],
"ok": 0,
"exp": "Marcher → marchant."
},
{
"t": "mc",
"q": "Participio presente de «finir»:",
"ops": [
"finissant",
"finisant",
"finant",
"finissons"
],
"ok": 0,
"exp": "Nous finissons → finissant."
},
{
"t": "mc",
"q": "Participio presente de «être»:",
"ops": [
"étant",
"étent",
"sant",
"être"
],
"ok": 0,
"exp": "Étant."
},
{
"t": "mc",
"q": "Participio presente de «avoir»:",
"ops": [
"ayant",
"avant",
"avoir",
"aiant"
],
"ok": 0,
"exp": "Ayant."
},
{
"t": "mc",
"q": "En ___ , tu réussiras. (travailler)",
"ops": [
"travaille",
"travaillant",
"travailler",
"travaillé"
],
"ok": 1,
"exp": "Condición con gérondif."
},
{
"t": "mc",
"q": "J'apprends ___ nager.",
"ops": [
"de",
"à",
"pour",
"—"
],
"ok": 1,
"exp": "Apprendre à."
},
{
"t": "mc",
"q": "Il commence ___ pleuvoir.",
"ops": [
"de",
"à",
"pour",
"—"
],
"ok": 1,
"exp": "Commencer à."
},
{
"t": "mc",
"q": "J'ai décidé ___ partir.",
"ops": [
"à",
"de",
"pour",
"—"
],
"ok": 1,
"exp": "Décider de."
},
{
"t": "mc",
"q": "N'oublie pas ___ fermer la porte.",
"ops": [
"à",
"de",
"pour",
"—"
],
"ok": 1,
"exp": "Oublier de."
},
{
"t": "mc",
"q": "J'essaie ___ comprendre.",
"ops": [
"de",
"à",
"pour",
"—"
],
"ok": 0,
"exp": "Essayer de."
},
{
"t": "mc",
"q": "Elle a fini ___ travailler.",
"ops": [
"à",
"de",
"pour",
"—"
],
"ok": 1,
"exp": "Finir de."
},
{
"t": "mc",
"q": "Je veux ___ partir.",
"ops": [
"de",
"à",
"pour",
"—"
],
"ok": 3,
"exp": "Vouloir + infinitivo."
},
{
"t": "mc",
"q": "Il aime ___ lire.",
"ops": [
"de",
"à",
"pour",
"—"
],
"ok": 3,
"exp": "Aimer + infinitivo."
},
{
"t": "mc",
"q": "Je pense ___ mes vacances.",
"ops": [
"à",
"de",
"pour",
"sur"
],
"ok": 0,
"exp": "Penser à."
},
{
"t": "mc",
"q": "Il rêve ___ voyager.",
"ops": [
"à",
"de",
"pour",
"—"
],
"ok": 1,
"exp": "Rêver de."
},
{
"t": "mc",
"q": "Je cherche ___ clés.",
"ops": [
"à mes",
"mes",
"pour mes",
"de mes"
],
"ok": 1,
"exp": "Chercher sin preposición."
},
{
"t": "mc",
"q": "J'attends ___ bus.",
"ops": [
"pour le",
"le",
"après le",
"à le"
],
"ok": 1,
"exp": "Attendre sin preposición."
},
{
"t": "mc",
"q": "«Acabo de comer»:",
"ops": [
"Je viens de manger.",
"Je finis de manger.",
"J'ai fini manger.",
"Je suis venu manger."
],
"ok": 0,
"exp": "Venir de."
},
{
"t": "mc",
"q": "«Estoy leyendo»:",
"ops": [
"Je suis lisant.",
"Je suis en train de lire.",
"Je lis en train.",
"Je suis lire."
],
"ok": 1,
"exp": "Être en train de."
},
{
"t": "gap",
"q": "Elle écoute de la musique en ___ . (cuisiner)",
"a": [
"cuisinant"
],
"exp": "Gérondif."
},
{
"t": "gap",
"q": "Il est tombé en ___ . (courir)",
"a": [
"courant"
],
"exp": "Gérondif."
},
{
"t": "gap",
"q": "Nous apprenons ___ danser.",
"a": [
"à"
],
"exp": "Apprendre à."
},
{
"t": "gap",
"q": "Il a arrêté ___ fumer.",
"a": [
"de"
],
"exp": "Arrêter de."
},
{
"t": "gap",
"q": "Je viens ___ arriver.",
"a": [
"d'"
],
"exp": "Venir de."
},
{
"t": "gap",
"q": "Elle est ___ train ___ dormir. (estar durmiendo)",
"a": [
"en train de"
],
"exp": "Être en train de."
},
{
"t": "gap",
"q": "Je ___ mon portable. (buscar)",
"a": [
"cherche"
],
"exp": "Chercher sin preposición."
},
{
"t": "gap",
"q": "Il ___ ses amis. (esperar)",
"a": [
"attend"
],
"exp": "Attendre sin preposición."
},
{
"t": "gap",
"q": "J'ai besoin ___ repos.",
"a": [
"de"
],
"exp": "Avoir besoin de."
},
{
"t": "gap",
"q": "Il continue ___ travailler.",
"a": [
"à"
],
"exp": "Continuer à."
}
]
});

