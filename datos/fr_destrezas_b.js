/* Escucha, lectura, escritura y expresión oral B1–C2 del curso de francés. */
MODULO_FR({
"id": "fr_b1_e1",
"nivel": "B1",
"destreza": "escucha",
"orden": 100,
"titulo": "Escucha B1 · 6 tareas",
"intro": "<h2>Escucha B1</h2><p>Lee las preguntas <b>antes</b> de escuchar. Escucha una vez y responde lo que puedas; vuelve a escuchar para confirmar. Al comprobar verás la transcripción: escúchala frase a frase. Si va rápido, baja la velocidad a 0,8×.</p>",
"items": [
{
"t": "listen",
"id": "fr_b1_l01",
"titulo": "Un problème de livraison",
"ctx": "Una clienta llama al servicio de atención.",
"lines": [
[
"frF",
"Bonjour, j'ai commandé un canapé il y a trois semaines et je n'ai toujours rien reçu.",
"Cliente"
],
[
"frM",
"Je suis désolé, Madame. Je vérifie votre commande... Il y a eu un retard au dépôt.",
"Conseiller"
],
[
"frF",
"On m'avait promis une livraison avant le dix, et nous sommes le vingt-cinq !",
"Cliente"
],
[
"frM",
"Je comprends. Je peux vous proposer une livraison jeudi prochain et un bon d'achat de cinquante euros.",
"Conseiller"
],
[
"frF",
"Très bien, mais si le canapé n'arrive pas jeudi, je demanderai un remboursement.",
"Cliente"
]
],
"qs": [
{
"q": "Depuis combien de temps a-t-elle commandé ?",
"ops": [
"Une semaine",
"Deux semaines",
"Trois semaines",
"Un mois"
],
"ok": 2
},
{
"q": "Quelle est la cause du retard ?",
"ops": [
"Une grève",
"Un retard au dépôt",
"Une erreur d'adresse",
"Un accident"
],
"ok": 1
},
{
"q": "Que fera-t-elle si le canapé n'arrive pas jeudi ?",
"ops": [
"Elle attendra",
"Elle demandera un remboursement",
"Elle changera de produit",
"Elle rappellera"
],
"ok": 1
}
]
},
{
"t": "listen",
"id": "fr_b1_l02",
"titulo": "Parler de ses projets",
"ctx": "Dos amigos hablan de un cambio de trabajo.",
"lines": [
[
"frM",
"Alors, tu as pris ta décision pour le poste à Toulouse ?",
"Hugo"
],
[
"frF",
"Oui, j'ai accepté. Si tout va bien, je déménagerai en septembre.",
"Inès"
],
[
"frM",
"Tu n'as pas peur de quitter tes amis ?",
"Hugo"
],
[
"frF",
"Un peu, mais le salaire est meilleur et j'aurai plus de responsabilités. Et Toulouse n'est qu'à quatre heures en train.",
"Inès"
],
[
"frM",
"Alors, je viendrai te voir dès que tu seras installée.",
"Hugo"
]
],
"qs": [
{
"q": "Quand déménagera-t-elle ?",
"ops": [
"En juin",
"En septembre",
"En décembre",
"L'an prochain"
],
"ok": 1
},
{
"q": "Qu'est-ce qui la motive ?",
"ops": [
"Le climat",
"Sa famille",
"Un meilleur salaire et plus de responsabilités",
"Un diplôme"
],
"ok": 2
},
{
"q": "À quelle distance est Toulouse en train ?",
"ops": [
"Deux heures",
"Trois heures",
"Quatre heures",
"Cinq heures"
],
"ok": 2
}
]
},
{
"t": "listen",
"id": "fr_b1_l03",
"titulo": "Un reportage radio",
"ctx": "Un breve reportaje sobre el reciclaje.",
"lines": [
[
"frM",
"Dans notre ville, le tri des déchets a fortement augmenté depuis l'installation de nouveaux bacs dans les rues.",
"Journaliste"
],
[
"frF",
"Avant, nous ne triions presque rien. Maintenant, je sépare le verre, le papier et le plastique à la maison.",
"Habitante"
],
[
"frM",
"La mairie annonce que 60 % des déchets sont désormais recyclés, contre 35 % il y a deux ans.",
"Journaliste"
],
[
"frF",
"Le plus difficile, c'est de convaincre les voisins qui ne veulent pas changer leurs habitudes.",
"Habitante"
]
],
"qs": [
{
"q": "Quel changement a provoqué cette hausse ?",
"ops": [
"Une amende",
"De nouveaux bacs dans les rues",
"Une campagne télévisée",
"Un nouveau camion"
],
"ok": 1
},
{
"q": "Quel pourcentage de déchets est recyclé aujourd'hui ?",
"ops": [
"35 %",
"45 %",
"60 %",
"90 %"
],
"ok": 2
},
{
"q": "Quelle est la difficulté selon l'habitante ?",
"ops": [
"Le coût",
"Le manque de place",
"Convaincre les voisins",
"Le tri du verre"
],
"ok": 2
}
]
},
{
"t": "dict",
"id": "fr_b1_d01",
"v": "frF",
"text": "Si j'avais plus de temps libre, je m'inscrirais à un cours de peinture."
},
{
"t": "dict",
"id": "fr_b1_d02",
"v": "frM",
"text": "Il faut que nous réservions les billets avant la fin de la semaine."
},
{
"t": "dict",
"id": "fr_b1_d03",
"v": "frF",
"text": "Je ne pensais pas que ce film serait aussi long, mais il m'a beaucoup plu."
}
]
});

MODULO_FR({
"id": "fr_b1_r1",
"nivel": "B1",
"destreza": "lectura",
"orden": 101,
"titulo": "Lectura B1 · 3 textos",
"intro": "<h2>Lectura B1</h2><p>Lee el texto completo una vez para captar la idea general y luego responde. No hace falta entender cada palabra.</p>",
"items": [
{
"t": "read",
"titulo": "Le télétravail",
"texto": "Depuis quelques années, le télétravail s'est largement répandu. Pour beaucoup de salariés, il permet de gagner du temps de transport et de mieux organiser leur journée. Certains disent aussi qu'ils sont plus concentrés chez eux qu'au bureau.\n\nCependant, tout le monde n'est pas convaincu. Les managers craignent parfois de perdre le contact avec leurs équipes, et certains employés se sentent isolés. C'est pourquoi beaucoup d'entreprises proposent aujourd'hui un système mixte : deux ou trois jours à la maison, le reste au bureau.",
"qs": [
{
"q": "Quel avantage cite-t-on ?",
"ops": [
"Un salaire plus élevé",
"Moins de temps de transport",
"Plus de vacances",
"Moins de réunions"
],
"ok": 1
},
{
"q": "Que craignent certains managers ?",
"ops": [
"Perdre le contact avec les équipes",
"Perdre leur poste",
"Des coûts plus élevés",
"Des retards"
],
"ok": 0
},
{
"q": "Quelle solution propose-t-on ?",
"ops": [
"Tout le monde au bureau",
"Un système mixte",
"Tout à la maison",
"Moins d'heures"
],
"ok": 1
},
{
"q": "Quelle est l'idée générale ?",
"ops": [
"Le télétravail est interdit",
"Le télétravail a des avantages et des limites",
"Le télétravail est toujours mieux",
"Personne n'aime le télétravail"
],
"ok": 1
}
]
},
{
"t": "read",
"titulo": "Lettre de réclamation",
"texto": "Madame, Monsieur,\n\nLe 3 mai, j'ai réservé dans votre hôtel une chambre avec vue sur la mer pour le week-end du 14 au 16 juin. À mon arrivée, on m'a donné une chambre sur la cour, très bruyante, et le climatiseur ne fonctionnait pas.\n\nJ'ai signalé le problème à la réception, mais on m'a répondu qu'il n'y avait plus d'autre chambre disponible. Je vous demande donc de bien vouloir me rembourser la moitié du séjour. Dans l'attente de votre réponse, je vous prie d'agréer mes salutations distinguées.\n\nPaul Girard",
"qs": [
{
"q": "Pourquoi écrit-il ?",
"ops": [
"Pour réserver",
"Pour se plaindre",
"Pour remercier",
"Pour annuler"
],
"ok": 1
},
{
"q": "Quel problème a-t-il eu ?",
"ops": [
"La chambre était sale",
"Il n'avait pas de réservation",
"La chambre était bruyante, sans vue et sans climatisation",
"Le petit-déjeuner manquait"
],
"ok": 2
},
{
"q": "Que demande-t-il ?",
"ops": [
"Un remboursement partiel",
"Une autre date",
"Un remboursement total",
"Rien"
],
"ok": 0
}
]
},
{
"t": "read",
"titulo": "Un sportif amateur",
"texto": "À quarante ans, Thomas a décidé de courir son premier marathon. Au début, il ne pouvait même pas courir dix minutes sans s'arrêter. Il s'est entraîné trois fois par semaine pendant huit mois, en suivant un plan trouvé sur internet.\n\nLe jour de la course, il a eu mal aux jambes à partir du trentième kilomètre, mais il a continué et il a terminé en cinq heures. « Le temps importait peu, dit-il. Ce qui comptait, c'était d'arriver au bout. »",
"qs": [
{
"q": "Quel âge a Thomas ?",
"ops": [
"Trente ans",
"Trente-cinq ans",
"Quarante ans",
"Cinquante ans"
],
"ok": 2
},
{
"q": "Combien de temps s'est-il entraîné ?",
"ops": [
"Trois mois",
"Huit mois",
"Un an",
"Deux ans"
],
"ok": 1
},
{
"q": "Quel est son objectif principal ?",
"ops": [
"Gagner",
"Battre un record",
"Arriver au bout",
"Perdre du poids"
],
"ok": 2
}
]
}
]
});

MODULO_FR({
"id": "fr_b1_w1",
"nivel": "B1",
"destreza": "escritura",
"orden": 102,
"titulo": "Escritura B1 · 3 tareas",
"intro": "<h2>Escritura B1</h2><p>Escribe con tus propias palabras. Después compara con el modelo y revisa la lista de criterios.</p>",
"items": [
{
"t": "write",
"tarea": "Escribe una carta de queja a una empresa de transporte por un retraso importante: explica los hechos y pide una compensación.",
"palabras": "120-150",
"criterios": [
"Fórmulas formales",
"Exposición clara de los hechos",
"Petición concreta",
"Tono cortés pero firme",
"Connecteurs: cependant, c'est pourquoi"
],
"modelo": "Madame, Monsieur,\nLe 12 mars, mon train pour Lyon avait deux heures de retard et je n'ai pas pu assister à une réunion importante. Personne ne nous a informés. Je vous demande donc de me rembourser mon billet. Dans l'attente de votre réponse, je vous prie d'agréer mes salutations distinguées.\nA. Navas"
},
{
"t": "write",
"tarea": "Da tu opinión sobre las redes sociales: ventajas, inconvenientes y tu conclusión.",
"palabras": "120-150",
"criterios": [
"Introducción",
"Dos argumentos a favor y dos en contra",
"Conectores (d'une part… d'autre part)",
"Conclusión personal"
],
"modelo": "Les réseaux sociaux ont changé notre façon de communiquer. D'une part, ils permettent de rester en contact avec des amis éloignés. D'autre part, ils prennent beaucoup de temps et peuvent isoler. À mon avis, il faut les utiliser avec modération."
},
{
"t": "write",
"tarea": "Cuenta una experiencia que te marcó (un viaje, un cambio, un encuentro) usando passé composé e imparfait.",
"palabras": "120-150",
"criterios": [
"Passé composé / imparfait",
"Contexto y acción",
"Sentimientos",
"Cierre"
],
"modelo": "L'année dernière, j'ai fait un voyage en Bretagne. Il pleuvait, mais le paysage était magnifique. J'ai rencontré un vieux pêcheur qui m'a raconté sa vie. Ce voyage m'a beaucoup marqué."
}
]
});

MODULO_FR({
"id": "fr_b1_o1",
"nivel": "B1",
"destreza": "oral",
"orden": 103,
"titulo": "Expresión oral B1 · 3 tareas",
"intro": "<h2>Expresión oral B1</h2><p>Prepara tus ideas y habla en voz alta durante el tiempo indicado. Escúchate y compara con lo que querías decir.</p>",
"items": [
{
"t": "speak",
"tipo": "Opinion",
"prep": 60,
"habla": 120,
"tarea": "¿Crees que los jóvenes pasan demasiado tiempo con el móvil? Da tu opinión con argumentos.",
"ayuda": "À mon avis… / Il me semble que… / D'une part…"
},
{
"t": "speak",
"tipo": "Dialogue",
"prep": 45,
"habla": 120,
"tarea": "Quieres devolver un producto defectuoso. Explica el problema y pide una solución. (Interlocutor: dependiente.)",
"ayuda": "Je voudrais me faire rembourser… / Il ne fonctionne pas."
},
{
"t": "speak",
"tipo": "Récit",
"prep": 45,
"habla": 120,
"tarea": "Cuenta una anécdota divertida que te haya pasado.",
"ayuda": "Un jour… / Soudain… / Finalement…"
}
]
});

MODULO_FR({
"id": "fr_b2_e1",
"nivel": "B2",
"destreza": "escucha",
"orden": 100,
"titulo": "Escucha B2 · 6 tareas",
"intro": "<h2>Escucha B2</h2><p>Lee las preguntas <b>antes</b> de escuchar. Escucha una vez y responde lo que puedas; vuelve a escuchar para confirmar. Al comprobar verás la transcripción: escúchala frase a frase. Si va rápido, baja la velocidad a 0,8×.</p>",
"items": [
{
"t": "listen",
"id": "fr_b2_l01",
"titulo": "Débat sur la voiture en ville",
"ctx": "Un debate radiofónico.",
"lines": [
[
"frM",
"Je suis convaincu qu'il faut interdire les voitures dans le centre-ville : la pollution y est devenue insupportable.",
"Invité 1"
],
[
"frF",
"Je ne suis pas d'accord. Pour les commerçants, ce serait une catastrophe, et tout le monde ne peut pas se déplacer à vélo.",
"Invitée 2"
],
[
"frM",
"Les études montrent pourtant que les ventes augmentent dans les rues piétonnes.",
"Invité 1"
],
[
"frF",
"Peut-être, mais encore faudrait-il garantir de bons transports en commun, ce qui n'est pas le cas aujourd'hui.",
"Invitée 2"
]
],
"qs": [
{
"q": "Quel est l'argument principal du premier invité ?",
"ops": [
"Le bruit",
"La pollution",
"Le prix des parkings",
"Les accidents"
],
"ok": 1
},
{
"q": "Que craint la deuxième invitée pour les commerçants ?",
"ops": [
"Une catastrophe",
"Une hausse des ventes",
"Un gain de clients",
"Rien"
],
"ok": 0
},
{
"q": "Quelle condition pose-t-elle ?",
"ops": [
"Plus de parkings",
"De bons transports en commun",
"Des routes plus larges",
"Des taxes plus élevées"
],
"ok": 1
}
]
},
{
"t": "listen",
"id": "fr_b2_l02",
"titulo": "Entretien d'embauche",
"ctx": "Una entrevista de trabajo.",
"lines": [
[
"frF",
"Pourquoi souhaitez-vous quitter votre poste actuel ?",
"Recruteuse"
],
[
"frM",
"Je ne remets pas en cause l'entreprise, mais j'ai le sentiment d'avoir fait le tour de mes missions. J'aimerais relever de nouveaux défis.",
"Candidat"
],
[
"frF",
"Quelle est, selon vous, votre principale qualité ?",
"Recruteuse"
],
[
"frM",
"Sans hésiter, la rigueur. En revanche, j'ai parfois tendance à vouloir tout contrôler, et je m'efforce de mieux déléguer.",
"Candidat"
]
],
"qs": [
{
"q": "Pourquoi veut-il partir ?",
"ops": [
"Il n'aime pas ses collègues",
"Il a fait le tour de ses missions",
"Il veut gagner plus",
"L'entreprise ferme"
],
"ok": 1
},
{
"q": "Quelle qualité met-il en avant ?",
"ops": [
"La créativité",
"La rigueur",
"La rapidité",
"L'humour"
],
"ok": 1
},
{
"q": "Quel défaut reconnaît-il ?",
"ops": [
"Il est lent",
"Il arrive en retard",
"Il veut tout contrôler",
"Il parle trop"
],
"ok": 2
}
]
},
{
"t": "listen",
"id": "fr_b2_l03",
"titulo": "Une conférence",
"ctx": "Fragmento de una conferencia sobre el sueño.",
"lines": [
[
"frF",
"Contrairement à ce que l'on pense, dormir moins ne permet pas de gagner du temps : la fatigue réduit la concentration et la mémoire.",
"Conférencière"
],
[
"frF",
"Des chercheurs ont suivi trois cents étudiants pendant un an. Ceux qui dormaient moins de six heures par nuit obtenaient en moyenne de moins bons résultats.",
"Conférencière"
],
[
"frF",
"Cela dit, la quantité n'est pas tout : la régularité des horaires compte autant que la durée.",
"Conférencière"
]
],
"qs": [
{
"q": "Que conclut la conférencière sur dormir moins ?",
"ops": [
"Ça fait gagner du temps",
"Ça ne fait pas gagner de temps",
"Ça améliore la mémoire",
"Ça n'a aucun effet"
],
"ok": 1
},
{
"q": "Combien d'étudiants ont été suivis ?",
"ops": [
"Cent",
"Deux cents",
"Trois cents",
"Mille"
],
"ok": 2
},
{
"q": "Qu'est-ce qui compte autant que la durée ?",
"ops": [
"Le lieu",
"Le matelas",
"La régularité des horaires",
"L'alimentation"
],
"ok": 2
}
]
},
{
"t": "dict",
"id": "fr_b2_d01",
"v": "frF",
"text": "Bien qu'il ait beaucoup travaillé, il n'a pas obtenu le poste qu'il espérait."
},
{
"t": "dict",
"id": "fr_b2_d02",
"v": "frM",
"text": "Si j'avais su que la route était fermée, j'aurais pris le train."
},
{
"t": "dict",
"id": "fr_b2_d03",
"v": "frF",
"text": "Les mesures que le gouvernement a annoncées ont suscité de vives réactions."
}
]
});

MODULO_FR({
"id": "fr_b2_r1",
"nivel": "B2",
"destreza": "lectura",
"orden": 101,
"titulo": "Lectura B2 · 3 textos",
"intro": "<h2>Lectura B2</h2><p>Lee el texto completo una vez para captar la idea general y luego responde. No hace falta entender cada palabra.</p>",
"items": [
{
"t": "read",
"titulo": "L'intelligence artificielle au travail",
"texto": "L'arrivée de l'intelligence artificielle dans les entreprises suscite à la fois enthousiasme et inquiétude. Si certains y voient un outil capable de supprimer les tâches répétitives, d'autres redoutent des suppressions d'emplois à grande échelle.\n\nLes économistes sont partagés. Selon une étude récente, un emploi sur quatre pourrait être profondément transformé, sans pour autant disparaître. Reste à savoir si la formation suivra : sans un effort massif de requalification, les écarts entre salariés risquent de se creuser.",
"qs": [
{
"q": "Quelle est l'attitude face à l'IA ?",
"ops": [
"Uniquement enthousiaste",
"Uniquement inquiète",
"Mêlée d'enthousiasme et d'inquiétude",
"Indifférente"
],
"ok": 2
},
{
"q": "Que suggère l'étude ?",
"ops": [
"Tous les emplois disparaîtront",
"Un emploi sur quatre pourrait être transformé",
"Rien ne changera",
"Les salaires doubleront"
],
"ok": 1
},
{
"q": "Quel risque est évoqué ?",
"ops": [
"Moins de chômage",
"Un creusement des écarts entre salariés",
"Plus de formation",
"Un coût plus faible"
],
"ok": 1
},
{
"q": "Quelle condition est posée ?",
"ops": [
"Interdire l'IA",
"Un effort massif de requalification",
"Payer plus d'impôts",
"Réduire le temps de travail"
],
"ok": 1
}
]
},
{
"t": "read",
"titulo": "Critique de film",
"texto": "Dès la première scène, le réalisateur installe une atmosphère pesante qui ne nous quitte plus. Le scénario, pourtant simple, gagne en intensité grâce à un jeu d'acteurs remarquable, notamment celui de la jeune interprète principale.\n\nOn regrettera toutefois un dernier tiers un peu précipité, où plusieurs intrigues sont résolues trop vite. Malgré ce défaut, le film reste une réussite et mérite largement d'être vu.",
"qs": [
{
"q": "Comment est l'atmosphère ?",
"ops": [
"Joyeuse",
"Pesante",
"Comique",
"Légère"
],
"ok": 1
},
{
"q": "Qu'est-ce qui renforce le film ?",
"ops": [
"Les effets spéciaux",
"Le jeu d'acteurs",
"La musique",
"La durée"
],
"ok": 1
},
{
"q": "Quel défaut est signalé ?",
"ops": [
"Un début trop lent",
"Un dernier tiers précipité",
"Un scénario trop complexe",
"Des acteurs faibles"
],
"ok": 1
}
]
},
{
"t": "read",
"titulo": "Le logement des jeunes",
"texto": "Se loger est devenu un véritable casse-tête pour les jeunes. Les loyers ont augmenté deux fois plus vite que les salaires et les propriétaires exigent souvent des garanties que peu d'étudiants peuvent fournir.\n\nRésultat : de plus en plus de jeunes restent chez leurs parents jusqu'à près de trente ans. Pour y remédier, la ville annonce la construction de mille logements étudiants d'ici cinq ans, une mesure que les associations jugent nécessaire mais insuffisante.",
"qs": [
{
"q": "Quel est le problème principal ?",
"ops": [
"Les études",
"Le coût et l'accès au logement",
"Le chômage",
"Les transports"
],
"ok": 1
},
{
"q": "Que font de plus en plus de jeunes ?",
"ops": [
"Ils partent à l'étranger",
"Ils restent chez leurs parents",
"Ils achètent",
"Ils vivent en colocation"
],
"ok": 1
},
{
"q": "Comment jugent les associations la mesure ?",
"ops": [
"Inutile",
"Suffisante",
"Nécessaire mais insuffisante",
"Excessive"
],
"ok": 2
}
]
}
]
});

MODULO_FR({
"id": "fr_b2_w1",
"nivel": "B2",
"destreza": "escritura",
"orden": 102,
"titulo": "Escritura B2 · 2 tareas",
"intro": "<h2>Escritura B2</h2><p>Escribe con tus propias palabras. Después compara con el modelo y revisa la lista de criterios.</p>",
"items": [
{
"t": "write",
"tarea": "Escribe un artículo de opinión: ¿debería ser obligatorio aprender un segundo idioma en la escuela?",
"palabras": "200-250",
"criterios": [
"Tesis clara",
"Dos argumentos + un contraargumento refutado",
"Conectores variados (certes… mais, en revanche)",
"Subjuntivo cuando toca",
"Conclusión"
],
"modelo": "Faut-il rendre obligatoire l'apprentissage d'une langue étrangère ? Je le crois. Certes, certains élèves y voient une contrainte, mais maîtriser une deuxième langue ouvre des portes professionnelles et culturelles. En outre, cela développe la mémoire. Il est donc souhaitable que l'école le garantisse à tous."
},
{
"t": "write",
"tarea": "Escribe un correo formal para solicitar un puesto de trabajo, destacando tu experiencia y motivación.",
"palabras": "200-250",
"criterios": [
"Fórmulas de cortesía",
"Experiencia relevante",
"Motivación",
"Disponibilidad",
"Cierre"
],
"modelo": "Madame, Monsieur,\nJe me permets de vous adresser ma candidature au poste de responsable de projet. Fort de dix ans d'expérience dans le secteur, je souhaite mettre mes compétences à votre service. Je reste à votre disposition pour un entretien. Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées."
}
]
});

MODULO_FR({
"id": "fr_b2_o1",
"nivel": "B2",
"destreza": "oral",
"orden": 103,
"titulo": "Expresión oral B2 · 3 tareas",
"intro": "<h2>Expresión oral B2</h2><p>Prepara tus ideas y habla en voz alta durante el tiempo indicado. Escúchate y compara con lo que querías decir.</p>",
"items": [
{
"t": "speak",
"tipo": "Débat",
"prep": 60,
"habla": 150,
"tarea": "Defiende o rebate esta idea: «El teletrabajo debería ser un derecho para todos».",
"ayuda": "Je suis convaincu que… / Certes… mais… / En revanche…"
},
{
"t": "speak",
"tipo": "Présentation",
"prep": 60,
"habla": 150,
"tarea": "Presenta un tema que domines (tu profesión, una afición…) durante dos minutos, con introducción, desarrollo y conclusión.",
"ayuda": "Tout d'abord… / Ensuite… / Pour conclure…"
},
{
"t": "speak",
"tipo": "Hypothèse",
"prep": 45,
"habla": 120,
"tarea": "¿Qué harías si ganaras la lotería? Usa el condicional.",
"ayuda": "Si j'avais… / Je ferais…"
}
]
});

MODULO_FR({
"id": "fr_c1_e1",
"nivel": "C1",
"destreza": "escucha",
"orden": 100,
"titulo": "Escucha C1 · 6 tareas",
"intro": "<h2>Escucha C1</h2><p>Lee las preguntas <b>antes</b> de escuchar. Escucha una vez y responde lo que puedas; vuelve a escuchar para confirmar. Al comprobar verás la transcripción: escúchala frase a frase. Si va rápido, baja la velocidad a 0,8×.</p>",
"items": [
{
"t": "listen",
"id": "fr_c1_l01",
"titulo": "Table ronde sur l'éducation",
"ctx": "Una mesa redonda sobre la reforma educativa.",
"lines": [
[
"frF",
"Quoi qu'on en dise, la réforme n'a pas tenu ses promesses : les inégalités entre établissements se sont même accentuées.",
"Intervenante 1"
],
[
"frM",
"Je nuancerais : les résultats ne sont mesurables qu'à long terme, et il serait hâtif de conclure à l'échec.",
"Intervenant 2"
],
[
"frF",
"Soit. Mais cinq ans après, on aurait dû observer au moins un début d'amélioration.",
"Intervenante 1"
],
[
"frM",
"À condition d'avoir doté les écoles des moyens annoncés, ce qui est loin d'être acquis.",
"Intervenant 2"
]
],
"qs": [
{
"q": "Que reproche la première intervenante à la réforme ?",
"ops": [
"Son coût",
"Qu'elle ait accentué les inégalités",
"Sa complexité",
"Sa durée"
],
"ok": 1
},
{
"q": "Quelle est la position du second intervenant ?",
"ops": [
"Il constate un échec",
"Il demande de nuancer",
"Il soutient sans réserve",
"Il refuse de parler"
],
"ok": 1
},
{
"q": "De quoi doute-t-il ?",
"ops": [
"Du calendrier",
"Que les moyens annoncés aient été fournis",
"Des enseignants",
"Des élèves"
],
"ok": 1
}
]
},
{
"t": "listen",
"id": "fr_c1_l02",
"titulo": "Interview d'un architecte",
"ctx": "Un arquitecto habla de su proyecto.",
"lines": [
[
"frF",
"Votre projet a suscité la controverse. Comment l'expliquez-vous ?",
"Journaliste"
],
[
"frM",
"Les gens s'attachent à leur paysage urbain, et toute transformation est vécue comme une atteinte à leur identité. C'est parfaitement légitime.",
"Architecte"
],
[
"frF",
"N'avez-vous pas sous-estimé cette réaction ?",
"Journaliste"
],
[
"frM",
"Sans doute. J'aurais dû associer plus tôt les habitants. Cela étant, je ne crois pas qu'on bâtisse une ville en cherchant l'unanimité.",
"Architecte"
]
],
"qs": [
{
"q": "Comment explique-t-il la controverse ?",
"ops": [
"Par le prix",
"Par l'attachement au paysage urbain",
"Par la presse",
"Par la pollution"
],
"ok": 1
},
{
"q": "Que reconnaît-il ?",
"ops": [
"Il aurait dû associer plus tôt les habitants",
"Il n'a rien à se reprocher",
"Il abandonne le projet",
"Il a changé de plan"
],
"ok": 0
},
{
"q": "Quelle est sa conviction finale ?",
"ops": [
"Il faut chercher l'unanimité",
"On ne bâtit pas une ville en cherchant l'unanimité",
"Les habitants ont toujours tort",
"Il faut moins construire"
],
"ok": 1
}
]
},
{
"t": "listen",
"id": "fr_c1_l03",
"titulo": "Chronique économique",
"ctx": "Una crónica sobre la inflación.",
"lines": [
[
"frM",
"Si la hausse des prix ralentit, elle n'en pèse pas moins sur les ménages modestes, qui consacrent une part plus importante de leur budget à l'alimentation.",
"Chroniqueur"
],
[
"frM",
"Les économistes se divisent : les uns plaident pour un relèvement des salaires, les autres redoutent qu'il n'alimente la spirale inflationniste.",
"Chroniqueur"
],
[
"frM",
"Quoi qu'il en soit, la question du pouvoir d'achat s'annonce centrale dans les mois qui viennent.",
"Chroniqueur"
]
],
"qs": [
{
"q": "Qui est le plus touché ?",
"ops": [
"Les entreprises",
"Les ménages modestes",
"Les retraités aisés",
"L'État"
],
"ok": 1
},
{
"q": "Quelle crainte exprime-t-on sur la hausse des salaires ?",
"ops": [
"Qu'elle alimente l'inflation",
"Qu'elle soit trop faible",
"Qu'elle soit illégale",
"Qu'elle réduise l'emploi à zéro"
],
"ok": 0
},
{
"q": "Quel thème sera central ?",
"ops": [
"Le logement",
"Le pouvoir d'achat",
"La santé",
"L'éducation"
],
"ok": 1
}
]
},
{
"t": "dict",
"id": "fr_c1_d01",
"v": "frF",
"text": "Quelles que soient les difficultés, il convient de ne pas renoncer à ses engagements."
},
{
"t": "dict",
"id": "fr_c1_d02",
"v": "frM",
"text": "Il n'en demeure pas moins que cette décision aurait mérité un débat plus large."
},
{
"t": "dict",
"id": "fr_c1_d03",
"v": "frF",
"text": "À peine avait-il ouvert la porte que le téléphone s'est mis à sonner."
}
]
});

MODULO_FR({
"id": "fr_c1_r1",
"nivel": "C1",
"destreza": "lectura",
"orden": 101,
"titulo": "Lectura C1 · 3 textos",
"intro": "<h2>Lectura C1</h2><p>Lee el texto completo una vez para captar la idea general y luego responde. No hace falta entender cada palabra.</p>",
"items": [
{
"t": "read",
"titulo": "La mémoire collective",
"texto": "Les historiens distinguent depuis longtemps l'histoire, qui cherche à établir les faits, de la mémoire, qui les reconstruit en fonction des besoins du présent. Loin d'être un simple reflet du passé, la mémoire collective est donc un enjeu : ce qu'une société choisit de commémorer, ou d'oublier, en dit autant sur elle-même que sur l'événement.\n\nC'est ce qui explique que les débats sur les statues, les noms de rues ou les programmes scolaires soient si vifs : ils touchent à la définition même de ce que nous sommes.",
"qs": [
{
"q": "Quelle différence est faite entre histoire et mémoire ?",
"ops": [
"Aucune",
"L'histoire établit les faits, la mémoire les reconstruit",
"La mémoire est plus fiable",
"L'histoire est une opinion"
],
"ok": 1
},
{
"q": "Pourquoi les débats sont-ils vifs ?",
"ops": [
"Pour des raisons de budget",
"Parce qu'ils touchent à notre identité",
"Par manque d'information",
"Par habitude"
],
"ok": 1
},
{
"q": "Que révèle le choix de commémorer ?",
"ops": [
"Peu de choses",
"Autant sur la société que sur l'événement",
"Seulement l'événement",
"Les erreurs des historiens"
],
"ok": 1
},
{
"q": "Quel ton a le texte ?",
"ops": [
"Humoristique",
"Analytique",
"Publicitaire",
"Polémique violent"
],
"ok": 1
}
]
},
{
"t": "read",
"titulo": "Éditorial : le droit à la déconnexion",
"texto": "Reconnu par la loi depuis plusieurs années, le droit à la déconnexion reste, dans bien des entreprises, lettre morte. Rien n'interdit formellement d'envoyer un courriel à vingt-deux heures ; ce qui compte, c'est l'attente implicite d'une réponse immédiate.\n\nOn aurait tort d'y voir un simple problème d'organisation : c'est une question de culture. Tant que la disponibilité permanente sera perçue comme un signe d'engagement, aucun texte ne suffira.",
"qs": [
{
"q": "Quelle est la situation du droit à la déconnexion ?",
"ops": [
"Il est inconnu",
"Reconnu mais peu appliqué",
"Supprimé",
"Très respecté"
],
"ok": 1
},
{
"q": "Selon l'auteur, qu'est-ce qui compte ?",
"ops": [
"L'heure d'envoi",
"L'attente implicite d'une réponse immédiate",
"La longueur du message",
"Le salaire"
],
"ok": 1
},
{
"q": "Quelle est sa conclusion ?",
"ops": [
"Une loi suffit",
"C'est une question de culture",
"Il faut interdire les courriels",
"Le problème n'existe pas"
],
"ok": 1
}
]
},
{
"t": "read",
"titulo": "Un roman contemporain",
"texto": "Sans céder à la facilité du pathos, l'autrice raconte l'effacement progressif d'une mère atteinte de la maladie d'Alzheimer. La narration, volontairement fragmentée, épouse le rythme de la mémoire qui s'effrite, au risque de dérouter le lecteur.\n\nC'est là, sans doute, la force de ce livre : il ne cherche pas à émouvoir, il fait sentir. On en sort ébranlé, et curieusement apaisé.",
"qs": [
{
"q": "De quoi parle le roman ?",
"ops": [
"D'un voyage",
"De l'effacement d'une mère malade",
"D'une enquête",
"D'une histoire d'amour"
],
"ok": 1
},
{
"q": "Comment est la narration ?",
"ops": [
"Linéaire",
"Fragmentée",
"Humoristique",
"Épistolaire"
],
"ok": 1
},
{
"q": "Quel effet produit le livre ?",
"ops": [
"Il ennuie",
"Il ébranle et apaise",
"Il fait rire",
"Il indigne"
],
"ok": 1
}
]
}
]
});

MODULO_FR({
"id": "fr_c1_w1",
"nivel": "C1",
"destreza": "escritura",
"orden": 102,
"titulo": "Escritura C1 · 2 tareas",
"intro": "<h2>Escritura C1</h2><p>Escribe con tus propias palabras. Después compara con el modelo y revisa la lista de criterios.</p>",
"items": [
{
"t": "write",
"tarea": "Escribe un ensayo argumentativo: ¿la tecnología nos hace más libres o más dependientes?",
"palabras": "250-300",
"criterios": [
"Problemática y tesis",
"Plan en tres partes",
"Conectores sofisticados (certes, néanmoins, en définitive)",
"Subjuntivo y concesión (bien que, quoique)",
"Conclusión abierta"
],
"modelo": "La technologie nous a-t-elle libérés ou rendus dépendants ? Certes, elle nous épargne bien des tâches ; néanmoins, notre attention se fragmente. En définitive, tout dépend de l'usage que nous en faisons."
},
{
"t": "write",
"tarea": "Redacta un informe breve para tu dirección: problema detectado, causas y tres recomendaciones.",
"palabras": "250-300",
"criterios": [
"Estructura clara",
"Registro formal",
"Recomendaciones concretas",
"Nominalización"
],
"modelo": "Objet : Baisse de la satisfaction client\nLe présent rapport analyse… Les causes principales sont… Il est recommandé de : 1) …"
}
]
});

MODULO_FR({
"id": "fr_c1_o1",
"nivel": "C1",
"destreza": "oral",
"orden": 103,
"titulo": "Expresión oral C1 · 3 tareas",
"intro": "<h2>Expresión oral C1</h2><p>Prepara tus ideas y habla en voz alta durante el tiempo indicado. Escúchate y compara con lo que querías decir.</p>",
"items": [
{
"t": "speak",
"tipo": "Exposé",
"prep": 90,
"habla": 180,
"tarea": "Presenta y defiende una postura sobre «¿Debe limitarse el turismo masivo?».",
"ayuda": "Il convient de souligner que… / Cela dit… / En définitive…"
},
{
"t": "speak",
"tipo": "Débat",
"prep": 60,
"habla": 150,
"tarea": "Responde a un contraargumento sin perder el hilo: «Los idiomas ya no se necesitan por la traducción automática».",
"ayuda": "Certes… mais… / Loin de… / Il n'en demeure pas moins…"
},
{
"t": "speak",
"tipo": "Reformulation",
"prep": 45,
"habla": 120,
"tarea": "Explica con otras palabras, a una persona mayor, qué es la inflación.",
"ayuda": "Autrement dit… / En d'autres termes…"
}
]
});

MODULO_FR({
"id": "fr_c2_e1",
"nivel": "C2",
"destreza": "escucha",
"orden": 100,
"titulo": "Escucha C2 · 6 tareas",
"intro": "<h2>Escucha C2</h2><p>Lee las preguntas <b>antes</b> de escuchar. Escucha una vez y responde lo que puedas; vuelve a escuchar para confirmar. Al comprobar verás la transcripción: escúchala frase a frase. Si va rápido, baja la velocidad a 0,8×.</p>",
"items": [
{
"t": "listen",
"id": "fr_c2_l01",
"titulo": "Conférence : la langue et le pouvoir",
"ctx": "Fragmento de conferencia académica.",
"lines": [
[
"frF",
"On a coutume de dire que la langue est un instrument neutre ; or, qui contrôle les mots contrôle en partie ce qui peut être pensé.",
"Conférencière"
],
[
"frF",
"Il ne s'agit pas de céder à un déterminisme linguistique naïf, mais de reconnaître que le vocabulaire disponible oriente, sans les dicter, nos représentations.",
"Conférencière"
],
[
"frF",
"D'où l'importance, pour toute politique, de la bataille des mots : nommer, c'est déjà prendre position.",
"Conférencière"
]
],
"qs": [
{
"q": "Que conteste la conférencière ?",
"ops": [
"Que la langue soit un instrument neutre",
"Que la langue existe",
"Que les mots comptent peu",
"Que l'on pense sans mots"
],
"ok": 0
},
{
"q": "Quelle nuance apporte-t-elle ?",
"ops": [
"Le vocabulaire dicte la pensée",
"Le vocabulaire oriente sans dicter",
"La langue n'a aucun effet",
"La langue est inutile"
],
"ok": 1
},
{
"q": "Que signifie « nommer, c'est prendre position » ?",
"ops": [
"Choisir un mot n'est jamais neutre",
"Il faut éviter de parler",
"Les noms sont fixes",
"Seuls les poètes nomment"
],
"ok": 0
}
]
},
{
"t": "listen",
"id": "fr_c2_l02",
"titulo": "Débat parlementaire",
"ctx": "Dos intervenciones.",
"lines": [
[
"frM",
"Monsieur le Président, mes chers collègues, ce texte, loin de remédier au mal, ne fait que le déplacer.",
"Député"
],
[
"frF",
"L'opposition ne cesse de dénoncer ce qu'elle se garde bien de proposer. Où sont ses solutions, sinon dans l'inaction ?",
"Ministre"
],
[
"frM",
"Que la ministre me permette de lui rappeler que gouverner, c'est aussi savoir renoncer à un mauvais projet.",
"Député"
]
],
"qs": [
{
"q": "Que reproche le député au texte ?",
"ops": [
"Qu'il soit trop long",
"Qu'il déplace le problème au lieu de le résoudre",
"Qu'il soit illégal",
"Qu'il coûte trop peu"
],
"ok": 1
},
{
"q": "Que répond la ministre ?",
"ops": [
"Elle approuve",
"Elle accuse l'opposition de ne rien proposer",
"Elle retire le texte",
"Elle s'excuse"
],
"ok": 1
},
{
"q": "Que rappelle le député à la fin ?",
"ops": [
"Qu'il faut voter vite",
"Qu'il faut savoir renoncer à un mauvais projet",
"Qu'il est absent",
"Que le temps manque"
],
"ok": 1
}
]
},
{
"t": "listen",
"id": "fr_c2_l03",
"titulo": "Hommage littéraire",
"ctx": "Un homenaje a un escritor.",
"lines": [
[
"frF",
"Il aura fallu à cet écrivain près de trente ans pour que la critique reconnaisse enfin ce que ses lecteurs savaient déjà : l'ampleur de son œuvre.",
"Présentatrice"
],
[
"frF",
"Son style, d'une sobriété trompeuse, dissimule une architecture d'une rare complexité, où chaque détail annonce ce qui n'adviendra que cent pages plus loin.",
"Présentatrice"
],
[
"frF",
"Rares sont ceux qui, comme lui, auront su faire du silence un procédé d'écriture.",
"Présentatrice"
]
],
"qs": [
{
"q": "Quand la critique a-t-elle reconnu l'écrivain ?",
"ops": [
"Tout de suite",
"Après près de trente ans",
"Jamais",
"Avant les lecteurs"
],
"ok": 1
},
{
"q": "Comment est son style ?",
"ops": [
"Chargé",
"D'une sobriété trompeuse",
"Familier",
"Incohérent"
],
"ok": 1
},
{
"q": "Qu'a-t-il su faire du silence ?",
"ops": [
"Un défaut",
"Un procédé d'écriture",
"Une règle de vie",
"Un sujet"
],
"ok": 1
}
]
},
{
"t": "dict",
"id": "fr_c2_d01",
"v": "frF",
"text": "Fût-ce au prix de quelques concessions, il importait de préserver l'essentiel."
},
{
"t": "dict",
"id": "fr_c2_d02",
"v": "frM",
"text": "N'eût été son obstination, le projet n'aurait jamais vu le jour."
},
{
"t": "dict",
"id": "fr_c2_d03",
"v": "frF",
"text": "Ce n'est pas tant la durée du conflit qui inquiète que l'indifférence qu'il suscite."
}
]
});

MODULO_FR({
"id": "fr_c2_r1",
"nivel": "C2",
"destreza": "lectura",
"orden": 101,
"titulo": "Lectura C2 · 3 textos",
"intro": "<h2>Lectura C2</h2><p>Lee el texto completo una vez para captar la idea general y luego responde. No hace falta entender cada palabra.</p>",
"items": [
{
"t": "read",
"titulo": "Éloge de la lenteur",
"texto": "À l'heure où l'on mesure toute chose à l'aune de la rapidité, plaider pour la lenteur a quelque chose de subversif. Il ne s'agit pas de célébrer la paresse, mais de revendiquer un temps qui ne soit pas immédiatement converti en productivité : celui de la lecture, de la conversation, de l'attente même.\n\nCar c'est souvent dans ces interstices, que l'efficacité tient pour du temps perdu, que se forment les idées les plus durables.",
"qs": [
{
"q": "Que défend l'auteur ?",
"ops": [
"La paresse",
"Un temps non converti en productivité",
"La vitesse",
"Le travail de nuit"
],
"ok": 1
},
{
"q": "Pourquoi le propos est-il subversif ?",
"ops": [
"Il est illégal",
"Il va à contre-courant de la valeur accordée à la rapidité",
"Il est violent",
"Il est technique"
],
"ok": 1
},
{
"q": "Où se forment les idées durables ?",
"ops": [
"Dans l'urgence",
"Dans les interstices jugés improductifs",
"Dans les réunions",
"Dans la publicité"
],
"ok": 1
},
{
"q": "Quel est le registre ?",
"ops": [
"Familier",
"Soutenu et argumentatif",
"Technique",
"Narratif"
],
"ok": 1
}
]
},
{
"t": "read",
"titulo": "La traduction : une trahison ?",
"texto": "L'adage italien qui assimile le traducteur à un traître a la vie dure. Il suppose pourtant qu'il existe un original que l'on pourrait restituer tel quel, ce que démentent les traducteurs eux-mêmes : toute version est un choix, et ce choix engage une interprétation.\n\nPlutôt que de déplorer ce qui se perd, mieux vaudrait donc se demander ce que la traduction fait advenir : une seconde vie du texte, qui n'est ni la copie ni la trahison de la première.",
"qs": [
{
"q": "Que présuppose l'adage ?",
"ops": [
"Qu'il existe une version restituable telle quelle",
"Que traduire est facile",
"Que l'original est mauvais",
"Que l'italien est supérieur"
],
"ok": 0
},
{
"q": "Selon les traducteurs, que suppose toute traduction ?",
"ops": [
"Un calque",
"Un choix et une interprétation",
"Un dictionnaire",
"Une copie"
],
"ok": 1
},
{
"q": "Quelle est la conclusion ?",
"ops": [
"La traduction est une copie",
"La traduction donne une seconde vie au texte",
"La traduction trahit toujours",
"Il ne faut pas traduire"
],
"ok": 1
}
]
},
{
"t": "read",
"titulo": "Sur l'ironie",
"texto": "L'ironie suppose une complicité : pour qu'elle opère, il faut que l'auditeur perçoive l'écart entre ce qui est dit et ce qui est pensé. C'est ce qui la rend à la fois si précieuse et si risquée, car elle peut tout aussi bien souder une connivence que blesser celui qui ne la perçoit pas.\n\nAussi les plus grands ironistes ont-ils toujours su doser : trop appuyée, elle devient sarcasme ; trop discrète, elle passe inaperçue.",
"qs": [
{
"q": "Que suppose l'ironie ?",
"ops": [
"Un écart perçu entre dit et pensé",
"Un rire obligatoire",
"Une réponse immédiate",
"Un ton agressif"
],
"ok": 0
},
{
"q": "Pourquoi est-elle risquée ?",
"ops": [
"Elle est interdite",
"Elle peut blesser qui ne la perçoit pas",
"Elle coûte cher",
"Elle est ennuyeuse"
],
"ok": 1
},
{
"q": "Que devient une ironie trop appuyée ?",
"ops": [
"Du sarcasme",
"De l'humour",
"Un compliment",
"Du silence"
],
"ok": 0
}
]
}
]
});

MODULO_FR({
"id": "fr_c2_w1",
"nivel": "C2",
"destreza": "escritura",
"orden": 102,
"titulo": "Escritura C2 · 2 tareas",
"intro": "<h2>Escritura C2</h2><p>Escribe con tus propias palabras. Después compara con el modelo y revisa la lista de criterios.</p>",
"items": [
{
"t": "write",
"tarea": "Redacta un ensayo crítico: «La libertad de expresión tiene límites». Matiza, ejemplifica y concluye.",
"palabras": "300-350",
"criterios": [
"Problematización",
"Argumentación matizada y ejemplos",
"Registro soutenu",
"Conectores de concesión y oposición",
"Conclusión que abre perspectiva"
],
"modelo": "La liberté d'expression est-elle absolue ? Si l'on est tenté de répondre par l'affirmative, l'histoire invite à plus de prudence. Certes… néanmoins… En définitive…"
},
{
"t": "write",
"tarea": "Escribe una reseña crítica de un libro o película que conozcas, valorando forma y fondo.",
"palabras": "300-350",
"criterios": [
"Resumen sin spoilers",
"Análisis de forma y fondo",
"Juicio argumentado",
"Estilo cuidado"
],
"modelo": "Dès les premières pages, l'auteur installe… Si l'on peut regretter… on ne peut que saluer…"
}
]
});

MODULO_FR({
"id": "fr_c2_o1",
"nivel": "C2",
"destreza": "oral",
"orden": 103,
"titulo": "Expresión oral C2 · 3 tareas",
"intro": "<h2>Expresión oral C2</h2><p>Prepara tus ideas y habla en voz alta durante el tiempo indicado. Escúchate y compara con lo que querías decir.</p>",
"items": [
{
"t": "speak",
"tipo": "Plaidoyer",
"prep": 90,
"habla": 180,
"tarea": "Defiende, con elocuencia, que debe protegerse una lengua minoritaria.",
"ayuda": "Il y va de… / Force est de constater… / Qu'on le veuille ou non…"
},
{
"t": "speak",
"tipo": "Synthèse orale",
"prep": 90,
"habla": 180,
"tarea": "Resume y comenta oralmente un artículo que hayas leído sobre un tema de actualidad.",
"ayuda": "L'auteur soutient que… / À mes yeux… / On peut toutefois objecter que…"
},
{
"t": "speak",
"tipo": "Improvisation",
"prep": 30,
"habla": 120,
"tarea": "Habla sin preparación sobre «¿Qué significa hablar bien una lengua?».",
"ayuda": "À proprement parler… / Autrement dit…"
}
]
});

