/* Escucha, lectura, escritura y expresión oral A1–A2 del curso de francés. */
MODULO_FR({
"id": "fr_a1_e1",
"nivel": "A1",
"destreza": "escucha",
"orden": 100,
"titulo": "Escucha A1 · 7 tareas",
"intro": "<h2>Escucha A1</h2><p>Lee las preguntas <b>antes</b> de escuchar. Escucha una vez y responde lo que puedas; vuelve a escuchar para confirmar. Al comprobar verás la transcripción: escúchala frase a frase. Si va rápido, baja la velocidad a 0,8×.</p>",
"items": [
{
"t": "listen",
"id": "fr_a1_l01",
"titulo": "Présentations",
"ctx": "Dos personas se conocen en una escuela de idiomas.",
"lines": [
[
"frF",
"Bonjour, je m'appelle Emma. Je suis anglaise.",
"Emma"
],
[
"frM",
"Enchanté, Emma. Moi, c'est Carlos. Je suis mexicain.",
"Carlos"
],
[
"frF",
"Tu habites où ?",
"Emma"
],
[
"frM",
"J'habite à Paris, près de l'école. Et toi ?",
"Carlos"
],
[
"frF",
"Moi, j'habite à Lyon. Mon cours est le mardi et le jeudi.",
"Emma"
]
],
"qs": [
{
"q": "De quel pays est Carlos ?",
"ops": [
"Des États-Unis",
"De France",
"Du Mexique",
"D'Angleterre"
],
"ok": 2
},
{
"q": "Où habite Emma ?",
"ops": [
"À Paris",
"À Lyon",
"À Londres",
"À Madrid"
],
"ok": 1
},
{
"q": "Quand est le cours d'Emma ?",
"ops": [
"Le week-end",
"Lundi et mercredi",
"Tous les jours",
"Mardi et jeudi"
],
"ok": 3
}
]
},
{
"t": "listen",
"id": "fr_a1_l02",
"titulo": "Au café",
"ctx": "Un cliente pide en un café.",
"lines": [
[
"frM",
"Bonjour, Madame. Vous désirez ?",
"Serveur"
],
[
"frF",
"Un sandwich au fromage et un café, s'il vous plaît.",
"Cliente"
],
[
"frM",
"Voilà. Ça fait sept euros cinquante.",
"Serveur"
],
[
"frF",
"Je peux payer par carte ?",
"Cliente"
],
[
"frM",
"Oui, bien sûr.",
"Serveur"
]
],
"qs": [
{
"q": "Quel sandwich prend-elle ?",
"ops": [
"Au thon",
"Au jambon",
"Au fromage",
"Au poulet"
],
"ok": 2
},
{
"q": "Combien ça coûte ?",
"ops": [
"5,70 €",
"17,50 €",
"7,15 €",
"7,50 €"
],
"ok": 3
},
{
"q": "Comment paie-t-elle ?",
"ops": [
"En espèces",
"Par carte",
"Avec le téléphone",
"Elle ne paie pas"
],
"ok": 1
}
]
},
{
"t": "listen",
"id": "fr_a1_l03",
"titulo": "Une direction",
"ctx": "Una turista pregunta cómo llegar.",
"lines": [
[
"frF",
"Excusez-moi, monsieur, où est la pharmacie ?",
"Touriste"
],
[
"frM",
"Elle est tout près. Vous tournez à droite au feu.",
"Passant"
],
[
"frF",
"C'est loin ?",
"Touriste"
],
[
"frM",
"Non, c'est à cinq minutes à pied.",
"Passant"
],
[
"frF",
"Merci beaucoup !",
"Touriste"
]
],
"qs": [
{
"q": "Que cherche la touriste ?",
"ops": [
"Une banque",
"Un restaurant",
"Un hôtel",
"Une pharmacie"
],
"ok": 3
},
{
"q": "Où doit-elle tourner ?",
"ops": [
"À gauche",
"À la banque",
"À droite",
"Elle ne tourne pas"
],
"ok": 2
},
{
"q": "C'est à quelle distance ?",
"ops": [
"À cinquante minutes",
"Très loin",
"À quinze minutes",
"À cinq minutes"
],
"ok": 3
}
]
},
{
"t": "listen",
"id": "fr_a1_l04",
"titulo": "Un rendez-vous",
"ctx": "Dos amigos quedan para ir al cine.",
"lines": [
[
"frM",
"Salut Léa ! Tu es libre samedi ?",
"Paul"
],
[
"frF",
"Le matin, j'étudie. L'après-midi, je suis libre.",
"Léa"
],
[
"frM",
"On va au cinéma ? Le film commence à dix-huit heures.",
"Paul"
],
[
"frF",
"D'accord. On se retrouve à dix-sept heures trente devant le cinéma.",
"Léa"
],
[
"frM",
"Parfait. À samedi !",
"Paul"
]
],
"qs": [
{
"q": "Que fait Léa le matin ?",
"ops": [
"Elle va au cinéma",
"Elle étudie",
"Elle dort",
"Elle travaille"
],
"ok": 1
},
{
"q": "À quelle heure commence le film ?",
"ops": [
"À seize heures",
"À dix-sept heures",
"À dix-neuf heures",
"À dix-huit heures"
],
"ok": 3
},
{
"q": "Quand se retrouvent-ils ?",
"ops": [
"À dix-sept heures trente",
"À dix-huit heures trente",
"À dix-sept heures",
"À dix-neuf heures"
],
"ok": 0
}
]
},
{
"t": "dict",
"id": "fr_a1_d01",
"v": "frF",
"text": "Je m'appelle Laure et j'habite dans un petit appartement."
},
{
"t": "dict",
"id": "fr_a1_d02",
"v": "frM",
"text": "Quelle heure est-il ? Il est cinq heures et demie."
},
{
"t": "dict",
"id": "fr_a1_d03",
"v": "frF",
"text": "Nous mangeons du pain et du fromage le matin."
}
]
});

MODULO_FR({
"id": "fr_a1_r1",
"nivel": "A1",
"destreza": "lectura",
"orden": 101,
"titulo": "Lectura A1 · 3 textos",
"intro": "<h2>Lectura A1</h2><p>Lee el texto completo una vez para captar la idea general y luego responde. No hace falta entender cada palabra.</p>",
"items": [
{
"t": "read",
"titulo": "Ma famille",
"texto": "Salut ! Je m'appelle Julie et j'ai trente-quatre ans. Je suis anglaise, mais j'habite à Lyon, en France. Je suis professeure d'anglais dans une école.\n\nJ'habite dans un appartement avec mon mari, Marco, et notre chat, Oscar. Marco est italien et il travaille comme cuisinier dans un restaurant près du parc.\n\nLe week-end, j'aime nager et lire. Nous n'aimons pas les grandes villes : il y a trop de bruit !",
"qs": [
{
"q": "Où habite Julie maintenant ?",
"ops": [
"À Londres",
"À Lyon",
"À Rome",
"À Paris"
],
"ok": 1
},
{
"q": "Quelle est sa profession ?",
"ops": [
"Cuisinière",
"Médecin",
"Étudiante",
"Professeure"
],
"ok": 3
},
{
"q": "Que fait Marco ?",
"ops": [
"Il enseigne",
"Il est cuisinier",
"Il est étudiant",
"Il est médecin"
],
"ok": 1
},
{
"q": "Qu'est-ce que Julie n'aime pas ?",
"ops": [
"Nager",
"Lire",
"Les grandes villes",
"Les chats"
],
"ok": 2
}
]
},
{
"t": "read",
"titulo": "Mon emploi du temps",
"texto": "Je me lève à sept heures. Je prends un café et du pain. À huit heures, je prends le bus pour aller au travail. Je travaille de neuf heures à dix-sept heures. À midi, je mange à la cantine.\n\nLe soir, je rentre à la maison à dix-huit heures. Je prépare le dîner et je regarde la télévision. Je me couche à vingt-trois heures.",
"qs": [
{
"q": "À quelle heure se lève-t-il ?",
"ops": [
"À six heures",
"À sept heures",
"À huit heures",
"À neuf heures"
],
"ok": 1
},
{
"q": "Comment va-t-il au travail ?",
"ops": [
"En voiture",
"À pied",
"En bus",
"En métro"
],
"ok": 2
},
{
"q": "Où mange-t-il à midi ?",
"ops": [
"À la maison",
"Au restaurant",
"À la cantine",
"Au parc"
],
"ok": 2
},
{
"q": "Que fait-il le soir ?",
"ops": [
"Il travaille",
"Il prépare le dîner",
"Il étudie",
"Il va au cinéma"
],
"ok": 1
}
]
},
{
"t": "read",
"titulo": "Une invitation",
"texto": "Salut Anna,\n\nTu es libre samedi prochain ? C'est mon anniversaire ! Je fais une petite fête chez moi, au 12 rue des Fleurs. La fête commence à vingt heures. Il y aura de la musique et un gâteau au chocolat.\n\nApporte tes amis si tu veux. Réponds-moi vite !\n\nBises, Camille",
"qs": [
{
"q": "C'est quelle occasion ?",
"ops": [
"Un mariage",
"Un anniversaire",
"Noël",
"Un examen"
],
"ok": 1
},
{
"q": "Où est la fête ?",
"ops": [
"Au restaurant",
"Au parc",
"Chez Camille",
"Chez Anna"
],
"ok": 2
},
{
"q": "À quelle heure commence-t-elle ?",
"ops": [
"À dix-huit heures",
"À dix-neuf heures",
"À vingt heures",
"À vingt et une heures"
],
"ok": 2
},
{
"q": "Qu'est-ce qu'il y aura ?",
"ops": [
"Un gâteau au chocolat",
"Un repas complet",
"Un film",
"Rien de spécial"
],
"ok": 0
}
]
}
]
});

MODULO_FR({
"id": "fr_a1_w1",
"nivel": "A1",
"destreza": "escritura",
"orden": 102,
"titulo": "Escritura A1 · 3 tareas",
"intro": "<h2>Escritura A1</h2><p>Escribe con tus propias palabras. Después compara con el modelo y revisa la lista de criterios.</p>",
"items": [
{
"t": "write",
"tarea": "Escribe sobre ti para una web de intercambio de idiomas: tu nombre, edad, de dónde eres, dónde vives, tu trabajo, tu familia y qué te gusta hacer.",
"palabras": "30-50",
"criterios": [
"Nombre, edad y origen",
"Trabajo y familia",
"Algo que me gusta (j'aime + infinitivo)",
"Uso «et» / «mais»",
"Mayúscula inicial y punto"
],
"modelo": "Bonjour, je m'appelle Antonio et j'ai 58 ans. Je suis espagnol et j'habite à Malaga avec ma mère. Je suis informaticien. J'ai deux filles et un fils. J'aime les ordinateurs et la musique, mais je n'aime pas faire les courses. Je veux parler français avec vous !"
},
{
"t": "write",
"tarea": "Escribe un correo corto a un amigo para quedar el sábado: propón una actividad, la hora y el lugar.",
"palabras": "30-50",
"criterios": [
"Saludo y despedida",
"Propuesta de actividad",
"Hora y lugar",
"Pregunta final"
],
"modelo": "Salut Paul,\nTu es libre samedi ? On va au cinéma à dix-sept heures ? On se retrouve devant le cinéma Rex. Dis-moi si ça te va.\nÀ bientôt, Marie"
},
{
"t": "write",
"tarea": "Describe tu rutina de un día normal: a qué hora te levantas, trabajas, comes y te acuestas.",
"palabras": "30-50",
"criterios": [
"Horas",
"Verbos en presente",
"Conectores: puis, ensuite, après",
"Orden lógico"
],
"modelo": "Je me lève à sept heures. Je prends un café, puis je vais au travail en bus. Je mange à midi. Après le travail, je rentre à la maison et je prépare le dîner. Je me couche à onze heures."
}
]
});

MODULO_FR({
"id": "fr_a1_o1",
"nivel": "A1",
"destreza": "oral",
"orden": 103,
"titulo": "Expresión oral A1 · 3 tareas",
"intro": "<h2>Expresión oral A1</h2><p>Prepara tus ideas y habla en voz alta durante el tiempo indicado. Escúchate y compara con lo que querías decir.</p>",
"items": [
{
"t": "speak",
"tipo": "Présentation",
"prep": 60,
"habla": 60,
"tarea": "Preséntate: tu nombre, de dónde eres, dónde vives, tu familia y a qué te dedicas.",
"ayuda": "Je m'appelle… / Je viens de… / J'habite à… / J'ai… frère(s)…"
},
{
"t": "speak",
"tipo": "Dialogue",
"prep": 30,
"habla": 60,
"tarea": "Estás en un café. Pide una bebida y algo de comer y pregunta cuánto cuesta. (El interlocutor es el camarero.)",
"ayuda": "Je voudrais… / Combien ça coûte ? / L'addition, s'il vous plaît."
},
{
"t": "speak",
"tipo": "Description",
"prep": 45,
"habla": 60,
"tarea": "Describe tu casa o tu habitación: cuántas habitaciones hay y qué objetos hay en ella.",
"ayuda": "Il y a… / Dans ma chambre, il y a… / C'est grand / petit."
}
]
});

MODULO_FR({
"id": "fr_a2_e1",
"nivel": "A2",
"destreza": "escucha",
"orden": 100,
"titulo": "Escucha A2 · 7 tareas",
"intro": "<h2>Escucha A2</h2><p>Lee las preguntas <b>antes</b> de escuchar. Escucha una vez y responde lo que puedas; vuelve a escuchar para confirmar. Al comprobar verás la transcripción: escúchala frase a frase. Si va rápido, baja la velocidad a 0,8×.</p>",
"items": [
{
"t": "listen",
"id": "fr_a2_l01",
"titulo": "Réserver une table",
"ctx": "Una pareja reserva en un restaurante.",
"lines": [
[
"frF",
"Bonsoir, je voudrais réserver une table pour quatre personnes, vendredi soir.",
"Cliente"
],
[
"frM",
"Vendredi... À quelle heure, Madame ?",
"Serveur"
],
[
"frF",
"À vingt heures, si possible. Nous préférons une table en terrasse.",
"Cliente"
],
[
"frM",
"Désolé, la terrasse est complète. Je peux vous proposer une table près de la fenêtre.",
"Serveur"
],
[
"frF",
"D'accord, c'est parfait. Au nom de Martin.",
"Cliente"
]
],
"qs": [
{
"q": "Pour combien de personnes est la table ?",
"ops": [
"Deux",
"Trois",
"Quatre",
"Cinq"
],
"ok": 2
},
{
"q": "Pourquoi n'ont-ils pas la terrasse ?",
"ops": [
"Il pleut",
"Elle est complète",
"Elle est fermée",
"Elle est trop chère"
],
"ok": 1
},
{
"q": "Quel est le nom de la réservation ?",
"ops": [
"Martin",
"Mathieu",
"Moreau",
"Morel"
],
"ok": 0
}
]
},
{
"t": "listen",
"id": "fr_a2_l02",
"titulo": "Un week-end à la montagne",
"ctx": "Dos colegas hablan de su fin de semana.",
"lines": [
[
"frM",
"Alors, ton week-end à la montagne, c'était bien ?",
"Marc"
],
[
"frF",
"Super ! Samedi, nous avons fait une grande randonnée de quatre heures.",
"Sophie"
],
[
"frM",
"Et le temps ?",
"Marc"
],
[
"frF",
"Il a fait beau le matin, mais il a plu l'après-midi. Nous sommes rentrés fatigués mais contents.",
"Sophie"
],
[
"frM",
"J'aimerais bien y aller aussi un jour.",
"Marc"
]
],
"qs": [
{
"q": "Combien de temps a duré la randonnée ?",
"ops": [
"Deux heures",
"Trois heures",
"Quatre heures",
"Six heures"
],
"ok": 2
},
{
"q": "Quel temps a-t-il fait l'après-midi ?",
"ops": [
"Il a plu",
"Il a neigé",
"Il a fait beau",
"Il y a eu du vent"
],
"ok": 0
},
{
"q": "Comment étaient-ils en rentrant ?",
"ops": [
"Tristes",
"Fatigués mais contents",
"Malades",
"En colère"
],
"ok": 1
}
]
},
{
"t": "listen",
"id": "fr_a2_l03",
"titulo": "Chez le médecin",
"ctx": "Una paciente habla con el médico.",
"lines": [
[
"frM",
"Bonjour, qu'est-ce qui ne va pas ?",
"Médecin"
],
[
"frF",
"J'ai mal à la gorge depuis trois jours et je tousse beaucoup.",
"Patiente"
],
[
"frM",
"Vous avez de la fièvre ?",
"Médecin"
],
[
"frF",
"Oui, un peu, hier soir j'avais trente-huit.",
"Patiente"
],
[
"frM",
"Je vous prescris un sirop et des pastilles. Reposez-vous et buvez beaucoup d'eau.",
"Médecin"
]
],
"qs": [
{
"q": "Depuis quand a-t-elle mal à la gorge ?",
"ops": [
"Depuis hier",
"Depuis trois jours",
"Depuis une semaine",
"Depuis ce matin"
],
"ok": 1
},
{
"q": "Quelle température a-t-elle eue ?",
"ops": [
"37",
"38",
"39",
"40"
],
"ok": 1
},
{
"q": "Que recommande le médecin ?",
"ops": [
"De travailler",
"De faire du sport",
"De se reposer et boire de l'eau",
"De manger moins"
],
"ok": 2
}
]
},
{
"t": "listen",
"id": "fr_a2_l04",
"titulo": "Au téléphone",
"ctx": "Una llamada para cambiar una cita.",
"lines": [
[
"frF",
"Cabinet du docteur Roux, bonjour.",
"Secrétaire"
],
[
"frM",
"Bonjour, j'ai rendez-vous mardi à dix heures, mais je ne peux pas venir.",
"Patient"
],
[
"frF",
"Souhaitez-vous un autre jour ?",
"Secrétaire"
],
[
"frM",
"Jeudi matin, si c'est possible.",
"Patient"
],
[
"frF",
"Jeudi à neuf heures trente, ça vous va ?",
"Secrétaire"
],
[
"frM",
"Parfait, merci, au revoir.",
"Patient"
]
],
"qs": [
{
"q": "Quel jour avait-il rendez-vous ?",
"ops": [
"Lundi",
"Mardi",
"Jeudi",
"Vendredi"
],
"ok": 1
},
{
"q": "Quel jour demande-t-il ?",
"ops": [
"Mardi",
"Mercredi",
"Jeudi",
"Vendredi"
],
"ok": 2
},
{
"q": "À quelle heure est le nouveau rendez-vous ?",
"ops": [
"9 h",
"9 h 30",
"10 h",
"10 h 30"
],
"ok": 1
}
]
},
{
"t": "dict",
"id": "fr_a2_d01",
"v": "frF",
"text": "Hier, nous sommes allés au marché et nous avons acheté des fruits."
},
{
"t": "dict",
"id": "fr_a2_d02",
"v": "frM",
"text": "Quand j'étais petit, j'habitais dans un village près de la mer."
},
{
"t": "dict",
"id": "fr_a2_d03",
"v": "frF",
"text": "Demain, je vais prendre le train de huit heures pour aller à Paris."
}
]
});

MODULO_FR({
"id": "fr_a2_r1",
"nivel": "A2",
"destreza": "lectura",
"orden": 101,
"titulo": "Lectura A2 · 3 textos",
"intro": "<h2>Lectura A2</h2><p>Lee el texto completo una vez para captar la idea general y luego responde. No hace falta entender cada palabra.</p>",
"items": [
{
"t": "read",
"titulo": "Un voyage à Barcelone",
"texto": "L'été dernier, je suis parti à Barcelone avec mon frère. Nous avons pris l'avion vendredi matin et nous sommes arrivés à midi. L'hôtel était près de la plage et la chambre avait une belle vue.\n\nSamedi, nous avons visité la Sagrada Família et nous avons mangé des tapas dans un petit restaurant. Dimanche, il a plu, alors nous sommes restés à l'hôtel. Nous avons adoré la ville et nous voulons y retourner l'année prochaine.",
"qs": [
{
"q": "Avec qui est-il parti ?",
"ops": [
"Avec sa mère",
"Avec son frère",
"Avec des amis",
"Seul"
],
"ok": 1
},
{
"q": "Où était l'hôtel ?",
"ops": [
"Au centre-ville",
"Près de l'aéroport",
"Près de la plage",
"À la montagne"
],
"ok": 2
},
{
"q": "Qu'ont-ils fait dimanche ?",
"ops": [
"Ils ont visité un musée",
"Ils sont restés à l'hôtel",
"Ils ont nagé",
"Ils sont rentrés"
],
"ok": 1
},
{
"q": "Que veulent-ils faire l'année prochaine ?",
"ops": [
"Changer de ville",
"Retourner à Barcelone",
"Rester chez eux",
"Aller à la montagne"
],
"ok": 1
}
]
},
{
"t": "read",
"titulo": "Offre d'emploi",
"texto": "Le café « Chez Léon » recherche un serveur ou une serveuse pour travailler du mardi au samedi, de 8 h à 15 h. Nous offrons un contrat de six mois, un salaire de 1 400 euros par mois et un repas gratuit par jour.\n\nNous cherchons une personne souriante, rapide et ponctuelle. Une expérience dans la restauration est un plus, mais ce n'est pas obligatoire. Envoyez votre CV à jobs@chezleon.fr avant le 15 mars.",
"qs": [
{
"q": "Combien de jours par semaine faut-il travailler ?",
"ops": [
"Trois",
"Quatre",
"Cinq",
"Six"
],
"ok": 2
},
{
"q": "Quelle est la durée du contrat ?",
"ops": [
"Trois mois",
"Six mois",
"Un an",
"Illimitée"
],
"ok": 1
},
{
"q": "Est-ce que l'expérience est obligatoire ?",
"ops": [
"Oui, toujours",
"Non, c'est un plus",
"Il faut cinq ans",
"Il faut un diplôme"
],
"ok": 1
},
{
"q": "Avant quelle date faut-il envoyer le CV ?",
"ops": [
"1er mars",
"15 mars",
"15 avril",
"30 mars"
],
"ok": 1
}
]
},
{
"t": "read",
"titulo": "Mon quartier",
"texto": "J'habite dans un quartier calme au nord de la ville. Il y a une boulangerie, un petit supermarché et une école. Le matin, j'achète mon pain avant d'aller au travail. Le week-end, je vais au parc avec mon chien.\n\nCe qui me plaît dans mon quartier, c'est que tout est près. Ce qui me plaît moins, c'est qu'il n'y a pas de cinéma : pour voir un film, je dois prendre le bus.",
"qs": [
{
"q": "Comment est son quartier ?",
"ops": [
"Bruyant",
"Calme",
"Dangereux",
"Très grand"
],
"ok": 1
},
{
"q": "Où achète-t-il son pain ?",
"ops": [
"Au supermarché",
"À la boulangerie",
"Au marché",
"À l'école"
],
"ok": 1
},
{
"q": "Qu'est-ce qui lui plaît moins ?",
"ops": [
"Le bruit",
"Le parc",
"Il n'y a pas de cinéma",
"Le bus"
],
"ok": 2
},
{
"q": "Que fait-il le week-end ?",
"ops": [
"Il travaille",
"Il va au parc avec son chien",
"Il va au cinéma",
"Il reste chez lui"
],
"ok": 1
}
]
}
]
});

MODULO_FR({
"id": "fr_a2_w1",
"nivel": "A2",
"destreza": "escritura",
"orden": 102,
"titulo": "Escritura A2 · 3 tareas",
"intro": "<h2>Escritura A2</h2><p>Escribe con tus propias palabras. Después compara con el modelo y revisa la lista de criterios.</p>",
"items": [
{
"t": "write",
"tarea": "Cuenta lo que hiciste el fin de semana pasado (3-4 acciones) y qué tiempo hizo.",
"palabras": "60-80",
"criterios": [
"Passé composé correcto",
"Marcadores: samedi, ensuite, puis",
"Descripción del tiempo (il faisait…)",
"Una opinión final"
],
"modelo": "Le week-end dernier, je suis allé à la plage avec des amis. Nous avons mangé des sardines et nous avons joué au football. Il faisait très beau. Ensuite, dimanche, je suis resté à la maison et j'ai regardé un film. C'était un week-end super !"
},
{
"t": "write",
"tarea": "Escribe un correo a un hotel para reservar una habitación doble para tres noches e indica las fechas y una petición especial.",
"palabras": "60-80",
"criterios": [
"Fórmulas de cortesía",
"Fechas y tipo de habitación",
"Petición especial",
"Cierre formal"
],
"modelo": "Madame, Monsieur,\nJe voudrais réserver une chambre double du 12 au 15 août. Pourriez-vous me confirmer le prix ? Nous aimerions une chambre calme, avec vue sur la mer.\nJe vous remercie d'avance. Cordialement, Antonio Navas"
},
{
"t": "write",
"tarea": "Habla de tus planes para las próximas vacaciones: adónde irás, con quién y qué harás.",
"palabras": "60-80",
"criterios": [
"Futur proche y futur simple",
"Lugar y compañía",
"3 actividades",
"Conectores"
],
"modelo": "L'été prochain, je vais aller à Nice avec ma famille. Nous prendrons le train et nous resterons une semaine. Je vais nager, visiter la vieille ville et manger des glaces. Ensuite, nous visiterons Monaco. Ça va être génial !"
}
]
});

MODULO_FR({
"id": "fr_a2_o1",
"nivel": "A2",
"destreza": "oral",
"orden": 103,
"titulo": "Expresión oral A2 · 3 tareas",
"intro": "<h2>Expresión oral A2</h2><p>Prepara tus ideas y habla en voz alta durante el tiempo indicado. Escúchate y compara con lo que querías decir.</p>",
"items": [
{
"t": "speak",
"tipo": "Récit",
"prep": 45,
"habla": 90,
"tarea": "Cuenta qué hiciste el último fin de semana.",
"ayuda": "D'abord… / Ensuite… / Après… / C'était…"
},
{
"t": "speak",
"tipo": "Dialogue",
"prep": 30,
"habla": 90,
"tarea": "En una tienda de ropa: pide una talla, pregunta el precio y di si te lo llevas. (Interlocutor: dependiente.)",
"ayuda": "Je cherche… / Quelle taille ? / Je le prends."
},
{
"t": "speak",
"tipo": "Description",
"prep": 45,
"habla": 90,
"tarea": "Describe a una persona de tu familia: aspecto, carácter y qué hace en su tiempo libre.",
"ayuda": "Il / Elle est… / Il a les cheveux… / Il aime…"
}
]
});

