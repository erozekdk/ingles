/* Prueba de nivel del curso de francés. */
MODULO_FR({
"id": "fr_prueba",
"nivel": "TEST",
"destreza": "prueba",
"prueba": true,
"orden": 0,
"titulo": "Prueba de nivel por destrezas",
"intro": "<h2>Prueba de nivel</h2><p>Mide cada destreza por separado: gramática, vocabulario, lectura, escucha y, con una autoevaluación, expresión oral. Dura unos <b>50-60 minutos</b>.</p><ul><li>Las preguntas van de fácil (A1) a muy difícil (C2). Es normal no saber muchas al final: no respondas al azar, porque distorsiona el resultado.</li><li>En escucha y dictado puedes repetir el audio, pero intenta escucharlo como máximo dos veces, como en un examen real.</li><li>Al final verás tu nivel estimado en cada destreza. Puedes repetir la prueba cuando quieras para medir tu progreso.</li></ul>",
"items": [
{
"t": "mc",
"q": "Je ___ espagnol.",
"ops": [
"ai",
"suis",
"es",
"a"
],
"ok": 1,
"exp": "Origen/nacionalidad → être.",
"des": "gramatica",
"lvl": "A1"
},
{
"t": "mc",
"q": "___ café est très bon.",
"ops": [
"La",
"Le",
"Les",
"Une"
],
"ok": 1,
"exp": "café es masculino: le café.",
"des": "gramatica",
"lvl": "A1"
},
{
"t": "mc",
"q": "Nous ___ à Paris.",
"ops": [
"habite",
"habites",
"habitons",
"habitent"
],
"ok": 2,
"exp": "Nous → -ons: nous habitons.",
"des": "gramatica",
"lvl": "A1"
},
{
"t": "mc",
"q": "Elle n'___ pas de frère.",
"ops": [
"a",
"as",
"ont",
"est"
],
"ok": 0,
"exp": "Avoir con elle: elle a; negación: n'a pas.",
"des": "gramatica",
"lvl": "A1"
},
{
"t": "mc",
"q": "Ce sont ___ amis.",
"ops": [
"mon",
"ma",
"mes",
"ton"
],
"ok": 2,
"exp": "amis es plural → mes.",
"des": "gramatica",
"lvl": "A1"
},
{
"t": "mc",
"q": "___ -vous français ?",
"ops": [
"Parle",
"Parlez",
"Parles",
"Parlons"
],
"ok": 1,
"exp": "Vous → parlez.",
"des": "gramatica",
"lvl": "A1"
},
{
"t": "mc",
"q": "¿Qué significa «bras»?",
"ops": [
"peligroso",
"cama",
"estudiante",
"brazo"
],
"ok": 3,
"exp": "bras = brazo.",
"des": "vocab",
"lvl": "A1"
},
{
"t": "mc",
"q": "¿Qué significa «danser»?",
"ops": [
"aprender",
"carne de ternera",
"bailar",
"autobús"
],
"ok": 2,
"exp": "danser = bailar.",
"des": "vocab",
"lvl": "A1"
},
{
"t": "mc",
"q": "¿Qué significa «grand-mère»?",
"ops": [
"largo",
"estudiar",
"maleta",
"abuela"
],
"ok": 3,
"exp": "grand-mère = abuela.",
"des": "vocab",
"lvl": "A1"
},
{
"t": "mc",
"q": "¿Qué significa «chauffage»?",
"ops": [
"necesitar",
"empezar",
"calefacción",
"resfriado"
],
"ok": 2,
"exp": "chauffage = calefacción.",
"des": "vocab",
"lvl": "A1"
},
{
"t": "read",
"titulo": "Un mot d'une amie",
"texto": "Salut Tom ! Je suis au supermarché. J'arrive à la maison à six heures. Il y a une pizza dans le frigo pour le dîner. Tu peux sortir le chien, s'il te plaît ? Merci ! Anna",
"qs": [
{
"q": "¿Dónde está Anna ahora?",
"ops": [
"En casa",
"En el supermercado",
"En el trabajo",
"En el parque"
],
"ok": 1
},
{
"q": "¿A qué hora llega a casa?",
"ops": [
"A las cuatro",
"A las cinco",
"A las seis",
"A las siete"
],
"ok": 2
}
],
"des": "lectura",
"lvl": "A1"
},
{
"t": "listen",
"id": "pf_l1",
"titulo": "Au café",
"ctx": "Una mujer pide en un café.",
"lines": [
[
"frM",
"Bonjour. Vous désirez ?",
"Serveur"
],
[
"frF",
"Un café au lait et un sandwich au fromage, s'il vous plaît.",
"Cliente"
],
[
"frM",
"Autre chose ?",
"Serveur"
],
[
"frF",
"Non, merci. C'est combien ?",
"Cliente"
],
[
"frM",
"Ça fait six euros cinquante.",
"Serveur"
]
],
"qs": [
{
"q": "¿Qué pide?",
"ops": [
"Té y tostada",
"Café con leche y bocadillo de queso",
"Zumo y tarta",
"Solo agua"
],
"ok": 1
},
{
"q": "¿Cuánto paga?",
"ops": [
"6,15 €",
"5,60 €",
"6,50 €",
"7,50 €"
],
"ok": 2
}
],
"des": "escucha",
"lvl": "A1"
},
{
"t": "dict",
"id": "pf_d1",
"v": "frF",
"text": "Je m'appelle Laure et j'habite dans un petit appartement.",
"des": "escucha",
"lvl": "A1"
},
{
"t": "dict",
"id": "pf_d2",
"v": "frM",
"text": "Il est huit heures et demie, je prends mon café.",
"des": "escucha",
"lvl": "A1"
},
{
"t": "mc",
"q": "Hier, j'___ au cinéma.",
"ops": [
"suis allé",
"ai allé",
"vais",
"allais"
],
"ok": 0,
"exp": "Aller usa être en passé composé.",
"des": "gramatica",
"lvl": "A2"
},
{
"t": "mc",
"q": "Quand j'étais petit, je ___ au football.",
"ops": [
"jouais",
"joue",
"ai joué",
"jouerai"
],
"ok": 0,
"exp": "Hábito en el pasado → imparfait.",
"des": "gramatica",
"lvl": "A2"
},
{
"t": "mc",
"q": "Je ___ lui téléphoner demain.",
"ops": [
"vais",
"vas",
"va",
"allez"
],
"ok": 0,
"exp": "Futur proche: je vais + infinitivo.",
"des": "gramatica",
"lvl": "A2"
},
{
"t": "mc",
"q": "Tu as vu Marie ? Oui, je ___ ai vue.",
"ops": [
"lui",
"la",
"l'",
"le"
],
"ok": 2,
"exp": "COD femenino: je l'ai vue.",
"des": "gramatica",
"lvl": "A2"
},
{
"t": "mc",
"q": "Il faut ___ beaucoup d'eau.",
"ops": [
"boire",
"bu",
"buvant",
"bois"
],
"ok": 0,
"exp": "Il faut + infinitivo.",
"des": "gramatica",
"lvl": "A2"
},
{
"t": "mc",
"q": "Je suis plus grand ___ mon frère.",
"ops": [
"que",
"de",
"à",
"comme"
],
"ok": 0,
"exp": "Comparativo: plus … que.",
"des": "gramatica",
"lvl": "A2"
},
{
"t": "mc",
"q": "¿Qué significa «reposant»?",
"ops": [
"comparar",
"atún",
"relajante",
"descargar"
],
"ok": 2,
"exp": "reposant = relajante.",
"des": "vocab",
"lvl": "A2"
},
{
"t": "mc",
"q": "¿Qué significa «désert»?",
"ops": [
"horrible",
"desierto",
"multa",
"lluvioso"
],
"ok": 1,
"exp": "désert = desierto.",
"des": "vocab",
"lvl": "A2"
},
{
"t": "mc",
"q": "¿Qué significa «normal»?",
"ops": [
"personalidad",
"normal",
"hervidor de agua",
"paso de peatones"
],
"ok": 1,
"exp": "normal = normal.",
"des": "vocab",
"lvl": "A2"
},
{
"t": "mc",
"q": "¿Qué significa «papillon»?",
"ops": [
"añadir",
"cueva",
"oler",
"mariposa"
],
"ok": 3,
"exp": "papillon = mariposa.",
"des": "vocab",
"lvl": "A2"
},
{
"t": "read",
"titulo": "Une annonce",
"texto": "Appartement à louer : deux chambres, cuisine équipée, balcon. Proche du métro et des commerces. Loyer : 750 euros par mois, charges comprises. Disponible à partir du 1er septembre. Animaux non acceptés.",
"qs": [
{
"q": "¿Cuánto cuesta el alquiler?",
"ops": [
"750 € sin gastos",
"750 € con gastos",
"570 € al mes",
"1 500 € al mes"
],
"ok": 1
},
{
"q": "¿Qué no se acepta?",
"ops": [
"Niños",
"Animales",
"Fumadores",
"Estudiantes"
],
"ok": 1
}
],
"des": "lectura",
"lvl": "A2"
},
{
"t": "listen",
"id": "pf_l2",
"titulo": "Un voyage",
"ctx": "Dos amigos hablan de sus vacaciones.",
"lines": [
[
"frF",
"Alors, tes vacances en Italie ?",
"Julie"
],
[
"frM",
"Super ! Nous avons visité Rome et Florence, et il a fait très beau.",
"Paul"
],
[
"frF",
"Vous avez pris le train ?",
"Julie"
],
[
"frM",
"Oui, c'était rapide et pas cher.",
"Paul"
]
],
"qs": [
{
"q": "¿Qué ciudades visitaron?",
"ops": [
"Roma y Venecia",
"Roma y Florencia",
"Milán y Roma",
"Florencia y Pisa"
],
"ok": 1
},
{
"q": "¿Cómo viajaron?",
"ops": [
"En avión",
"En tren",
"En coche",
"En barco"
],
"ok": 1
}
],
"des": "escucha",
"lvl": "A2"
},
{
"t": "dict",
"id": "pf_d3",
"v": "frF",
"text": "Hier, nous sommes allés au marché pour acheter des fruits.",
"des": "escucha",
"lvl": "A2"
},
{
"t": "dict",
"id": "pf_d4",
"v": "frM",
"text": "Je vais prendre le train de neuf heures demain matin.",
"des": "escucha",
"lvl": "A2"
},
{
"t": "mc",
"q": "Si j'avais de l'argent, je ___ une maison.",
"ops": [
"achèterais",
"achète",
"achèterai",
"achetais"
],
"ok": 0,
"exp": "Si + imparfait → conditionnel.",
"des": "gramatica",
"lvl": "B1"
},
{
"t": "mc",
"q": "Il faut que tu ___ à l'heure.",
"ops": [
"arrives",
"arrivais",
"arriveras",
"arriver"
],
"ok": 0,
"exp": "Il faut que + subjuntivo.",
"des": "gramatica",
"lvl": "B1"
},
{
"t": "mc",
"q": "Le livre ___ je t'ai parlé est sur la table.",
"ops": [
"que",
"dont",
"où",
"qui"
],
"ok": 1,
"exp": "parler de → dont.",
"des": "gramatica",
"lvl": "B1"
},
{
"t": "mc",
"q": "Elle m'a dit qu'elle ___ fatiguée.",
"ops": [
"est",
"était",
"sera",
"serait"
],
"ok": 1,
"exp": "Estilo indirecto en pasado: concordancia de tiempos (était).",
"des": "gramatica",
"lvl": "B1"
},
{
"t": "mc",
"q": "Je ne ___ rien compris.",
"ops": [
"ai",
"suis",
"pas",
"aucun"
],
"ok": 0,
"exp": "Passé composé con negación: je n'ai rien compris.",
"des": "gramatica",
"lvl": "B1"
},
{
"t": "mc",
"q": "Les fleurs ___ il a achetées sont belles.",
"ops": [
"que",
"qui",
"dont",
"où"
],
"ok": 0,
"exp": "COD → que; concuerda achetées.",
"des": "gramatica",
"lvl": "B1"
},
{
"t": "mc",
"q": "¿Qué significa «plinthe»?",
"ops": [
"rueda pinchada",
"imagen",
"exagerar",
"rodapié"
],
"ok": 3,
"exp": "plinthe = rodapié.",
"des": "vocab",
"lvl": "B1"
},
{
"t": "mc",
"q": "¿Qué significa «champion»?",
"ops": [
"centro comercial",
"timbre",
"campeón",
"al aire libre"
],
"ok": 2,
"exp": "champion = campeón.",
"des": "vocab",
"lvl": "B1"
},
{
"t": "mc",
"q": "¿Qué significa «critique (personne)»?",
"ops": [
"comunicarse",
"bloque de pisos",
"crítico",
"cesta"
],
"ok": 2,
"exp": "critique (personne) = crítico.",
"des": "vocab",
"lvl": "B1"
},
{
"t": "mc",
"q": "¿Qué significa «santé mentale»?",
"ops": [
"salud mental",
"hacer cola",
"bostezar",
"proteína"
],
"ok": 0,
"exp": "santé mentale = salud mental.",
"des": "vocab",
"lvl": "B1"
},
{
"t": "read",
"titulo": "Le vélo en ville",
"texto": "De plus en plus de villes encouragent l'usage du vélo : pistes cyclables, parkings sécurisés, aides à l'achat. Les habitants y trouvent un moyen de se déplacer vite, sans polluer. Mais certains conducteurs se plaignent de perdre des places de stationnement.",
"qs": [
{
"q": "¿Qué ventaja se menciona?",
"ops": [
"Es más barato que el tren",
"Es rápido y no contamina",
"Es más seguro",
"Es más cómodo con lluvia"
],
"ok": 1
},
{
"q": "¿De qué se quejan algunos conductores?",
"ops": [
"Del ruido",
"De perder plazas de aparcamiento",
"De las multas",
"De los semáforos"
],
"ok": 1
}
],
"des": "lectura",
"lvl": "B1"
},
{
"t": "listen",
"id": "pf_l3",
"titulo": "Un changement",
"ctx": "Una conversación sobre cambiar de piso.",
"lines": [
[
"frM",
"Tu as finalement trouvé un nouvel appartement ?",
"Marc"
],
[
"frF",
"Oui, mais je déménagerai seulement en octobre, quand l'ancien locataire sera parti.",
"Sara"
],
[
"frM",
"Et le loyer ?",
"Marc"
],
[
"frF",
"Un peu plus cher, mais il y a un balcon et il est près de mon travail.",
"Sara"
]
],
"qs": [
{
"q": "¿Cuándo se mudará?",
"ops": [
"En septiembre",
"En octubre",
"En noviembre",
"Mañana"
],
"ok": 1
},
{
"q": "¿Qué ventajas tiene el piso?",
"ops": [
"Barato y grande",
"Balcón y cerca del trabajo",
"Piscina",
"Garaje"
],
"ok": 1
}
],
"des": "escucha",
"lvl": "B1"
},
{
"t": "dict",
"id": "pf_d5",
"v": "frF",
"text": "Si j'avais plus de temps, je ferais du sport tous les jours.",
"des": "escucha",
"lvl": "B1"
},
{
"t": "dict",
"id": "pf_d6",
"v": "frM",
"text": "Il faut que nous réservions les billets cette semaine.",
"des": "escucha",
"lvl": "B1"
},
{
"t": "mc",
"q": "Bien qu'il ___ fatigué, il a continué.",
"ops": [
"est",
"soit",
"sera",
"était"
],
"ok": 1,
"exp": "Bien que + subjuntivo.",
"des": "gramatica",
"lvl": "B2"
},
{
"t": "mc",
"q": "Si j'avais su, je ne ___ pas venu.",
"ops": [
"serais",
"suis",
"serai",
"étais"
],
"ok": 0,
"exp": "Irreal del pasado: si + plus-que-parfait → conditionnel passé.",
"des": "gramatica",
"lvl": "B2"
},
{
"t": "mc",
"q": "Il a fini ___ travail avant de partir.",
"ops": [
"ses",
"son",
"sa",
"leur"
],
"ok": 1,
"exp": "travail masculino singular: son.",
"des": "gramatica",
"lvl": "B2"
},
{
"t": "mc",
"q": "C'est la raison pour ___ je suis venu.",
"ops": [
"laquelle",
"lequel",
"lesquels",
"quoi"
],
"ok": 0,
"exp": "pour + relativo femenino: pour laquelle.",
"des": "gramatica",
"lvl": "B2"
},
{
"t": "mc",
"q": "Je doute qu'il ___ la vérité.",
"ops": [
"dit",
"dise",
"dira",
"disait"
],
"ok": 1,
"exp": "Douter que → subjuntivo.",
"des": "gramatica",
"lvl": "B2"
},
{
"t": "mc",
"q": "Après ___ mangé, il est parti.",
"ops": [
"avoir",
"a",
"ayant",
"avait"
],
"ok": 0,
"exp": "Après + infinitivo pasado.",
"des": "gramatica",
"lvl": "B2"
},
{
"t": "mc",
"q": "¿Qué significa «grossesse»?",
"ops": [
"embarazo",
"falsificado",
"despido",
"indiferencia"
],
"ok": 0,
"exp": "grossesse = embarazo.",
"des": "vocab",
"lvl": "B2"
},
{
"t": "mc",
"q": "¿Qué significa «date de péremption»?",
"ops": [
"fecha de caducidad",
"analgésicos",
"datos personales",
"patente"
],
"ok": 0,
"exp": "date de péremption = fecha de caducidad.",
"des": "vocab",
"lvl": "B2"
},
{
"t": "mc",
"q": "¿Qué significa «réseau»?",
"ops": [
"red",
"aislamiento",
"nave espacial",
"empresa; iniciativa"
],
"ok": 0,
"exp": "réseau = red.",
"des": "vocab",
"lvl": "B2"
},
{
"t": "mc",
"q": "¿Qué significa «exposer ; dévoiler»?",
"ops": [
"trasplante",
"margen",
"exponer; destapar",
"arnés de seguridad"
],
"ok": 2,
"exp": "exposer ; dévoiler = exponer; destapar.",
"des": "vocab",
"lvl": "B2"
},
{
"t": "read",
"titulo": "Le travail à distance",
"texto": "Si le télétravail séduit une majorité de salariés, il n'est pas sans inconvénients : isolement, difficulté à séparer vie privée et vie professionnelle, risque de moindre visibilité pour les promotions. Les entreprises cherchent donc un équilibre entre présence au bureau et liberté d'organisation.",
"qs": [
{
"q": "¿Qué inconveniente se señala?",
"ops": [
"Salario menor",
"Aislamiento y dificultad de separar vida privada y laboral",
"Más reuniones",
"Horarios más rígidos"
],
"ok": 1
},
{
"q": "¿Qué buscan las empresas?",
"ops": [
"Eliminar el teletrabajo",
"Un equilibrio entre oficina y libertad",
"Más control",
"Menos empleados"
],
"ok": 1
}
],
"des": "lectura",
"lvl": "B2"
},
{
"t": "listen",
"id": "pf_l4",
"titulo": "Une proposition",
"ctx": "Dos compañeros discuten una propuesta.",
"lines": [
[
"frF",
"Je comprends votre point de vue, mais je ne suis pas convaincue qu'il faille changer toute l'organisation.",
"Cheffe"
],
[
"frM",
"Pourtant, les retards se multiplient depuis six mois, et personne ne semble s'en soucier.",
"Employé"
],
[
"frF",
"Soit. Faisons un essai de trois mois, puis nous ferons le point.",
"Cheffe"
]
],
"qs": [
{
"q": "¿Qué teme la jefa?",
"ops": [
"Perder dinero",
"Cambiar toda la organización",
"Perder clientes",
"Los retrasos"
],
"ok": 1
},
{
"q": "¿Qué acuerdan?",
"ops": [
"Un cambio inmediato",
"Una prueba de tres meses",
"No hacer nada",
"Despedir a alguien"
],
"ok": 1
}
],
"des": "escucha",
"lvl": "B2"
},
{
"t": "dict",
"id": "pf_d7",
"v": "frF",
"text": "Bien qu'il ait beaucoup travaillé, il n'a pas obtenu le poste.",
"des": "escucha",
"lvl": "B2"
},
{
"t": "dict",
"id": "pf_d8",
"v": "frM",
"text": "Les mesures que le gouvernement a annoncées ont provoqué des réactions.",
"des": "escucha",
"lvl": "B2"
},
{
"t": "mc",
"q": "Quoi qu'il ___, je ne changerai pas d'avis.",
"ops": [
"dit",
"dise",
"dira",
"disait"
],
"ok": 1,
"exp": "Quoi que + subjuntivo.",
"des": "gramatica",
"lvl": "C1"
},
{
"t": "mc",
"q": "Il se peut qu'elle ___ déjà partie.",
"ops": [
"est",
"soit",
"sera",
"était"
],
"ok": 1,
"exp": "Il se peut que + subjuntivo.",
"des": "gramatica",
"lvl": "C1"
},
{
"t": "mc",
"q": "Les décisions ___ il s'agit sont importantes.",
"ops": [
"dont",
"que",
"dans lesquelles",
"dont lesquelles"
],
"ok": 0,
"exp": "Il s'agit de → dont.",
"des": "gramatica",
"lvl": "C1"
},
{
"t": "mc",
"q": "Aussitôt qu'il ___ arrivé, nous commencerons.",
"ops": [
"sera",
"soit",
"serait",
"était"
],
"ok": 0,
"exp": "Aussitôt que + futuro anterior: il sera arrivé.",
"des": "gramatica",
"lvl": "C1"
},
{
"t": "mc",
"q": "Il n'en demeure pas moins ___ la situation est grave.",
"ops": [
"que",
"dont",
"qui",
"où"
],
"ok": 0,
"exp": "Il n'en demeure pas moins que + indicativo.",
"des": "gramatica",
"lvl": "C1"
},
{
"t": "mc",
"q": "Elle parle comme si elle ___ tout.",
"ops": [
"sait",
"savait",
"saura",
"sache"
],
"ok": 1,
"exp": "Comme si + imparfait.",
"des": "gramatica",
"lvl": "C1"
},
{
"t": "mc",
"q": "¿Qué significa «censurer»?",
"ops": [
"hipocondríaco",
"anemia",
"implícito",
"censurar"
],
"ok": 3,
"exp": "censurer = censurar.",
"des": "vocab",
"lvl": "C1"
},
{
"t": "mc",
"q": "¿Qué significa «intraveineux»?",
"ops": [
"asfixiar; cubrir",
"fingir",
"intravenoso",
"reprochar"
],
"ok": 2,
"exp": "intraveineux = intravenoso.",
"des": "vocab",
"lvl": "C1"
},
{
"t": "mc",
"q": "¿Qué significa «dictature»?",
"ops": [
"dictadura",
"perfeccionista",
"ser más listo que",
"incurable"
],
"ok": 0,
"exp": "dictature = dictadura.",
"des": "vocab",
"lvl": "C1"
},
{
"t": "mc",
"q": "¿Qué significa «déshydratation»?",
"ops": [
"habitante",
"deshidratación",
"conciso y sustancioso",
"retórica"
],
"ok": 1,
"exp": "déshydratation = deshidratación.",
"des": "vocab",
"lvl": "C1"
},
{
"t": "read",
"titulo": "La mémoire des villes",
"texto": "Une ville n'est pas seulement un ensemble de bâtiments : elle est le lieu où se superposent les souvenirs de ceux qui l'ont habitée. C'est pourquoi les projets de rénovation suscitent souvent des résistances qui dépassent la simple question esthétique : ils touchent à l'attachement des habitants à leur histoire.",
"qs": [
{
"q": "¿Qué es una ciudad según el texto?",
"ops": [
"Solo edificios",
"Un lugar donde se superponen recuerdos",
"Un negocio",
"Una frontera"
],
"ok": 1
},
{
"q": "¿Por qué hay resistencia a la renovación?",
"ops": [
"Por el precio",
"Porque toca el apego a la historia",
"Por el ruido",
"Por la política"
],
"ok": 1
}
],
"des": "lectura",
"lvl": "C1"
},
{
"t": "listen",
"id": "pf_l5",
"titulo": "Un colloque",
"ctx": "Fragmento de un coloquio.",
"lines": [
[
"frF",
"On a tort de croire que la technologie est neutre : chaque outil porte en lui une certaine vision du monde.",
"Intervenante"
],
[
"frF",
"Il ne s'agit pas de la rejeter, mais de rester lucide sur ce qu'elle nous fait faire sans que nous nous en rendions compte.",
"Intervenante"
]
],
"qs": [
{
"q": "¿Qué idea cuestiona?",
"ops": [
"Que la tecnología sea neutral",
"Que la tecnología sea útil",
"Que sea cara",
"Que sea nueva"
],
"ok": 0
},
{
"q": "¿Qué propone?",
"ops": [
"Rechazarla",
"Ser lúcidos sobre sus efectos",
"Usarla más",
"Prohibirla"
],
"ok": 1
}
],
"des": "escucha",
"lvl": "C1"
},
{
"t": "dict",
"id": "pf_d9",
"v": "frF",
"text": "Quelles que soient les difficultés, il convient de ne pas renoncer.",
"des": "escucha",
"lvl": "C1"
},
{
"t": "mc",
"q": "Fût-il riche, il ne serait pas ___ pour autant.",
"ops": [
"heureux",
"heureuse",
"heureuses",
"heureusement"
],
"ok": 0,
"exp": "Subjuntivo imperfecto literario (fût-il) + adjetivo masculino.",
"des": "gramatica",
"lvl": "C2"
},
{
"t": "mc",
"q": "N'eût été son aide, nous ___ échoué.",
"ops": [
"avons",
"aurions",
"aurons",
"avions"
],
"ok": 1,
"exp": "N'eût été → condicional pasado.",
"des": "gramatica",
"lvl": "C2"
},
{
"t": "mc",
"q": "Ce n'est pas tant la durée ___ la qualité qui compte.",
"ops": [
"que",
"dont",
"ou",
"et"
],
"ok": 0,
"exp": "Ce n'est pas tant A que B.",
"des": "gramatica",
"lvl": "C2"
},
{
"t": "mc",
"q": "Je ne crois pas qu'il ___ jamais pu le faire.",
"ops": [
"a",
"ait",
"avait",
"eut"
],
"ok": 1,
"exp": "Croire (negativo) + que → subjuntivo pasado.",
"des": "gramatica",
"lvl": "C2"
},
{
"t": "mc",
"q": "___ riche qu'il soit, il reste modeste.",
"ops": [
"Si",
"Tant",
"Très",
"Plus"
],
"ok": 0,
"exp": "Concesión literaria: si + adjetivo + que + subjuntivo.",
"des": "gramatica",
"lvl": "C2"
},
{
"t": "mc",
"q": "Il s'est ___ de la tâche avec brio.",
"ops": [
"acquitté",
"acquittée",
"acquittés",
"acquitter"
],
"ok": 0,
"exp": "S'acquitter de: participio concordado con il → acquitté.",
"des": "gramatica",
"lvl": "C2"
},
{
"t": "mc",
"q": "¿Qué significa «bureaucratique»?",
"ops": [
"enemistad",
"adoctrinar",
"hollín",
"burocrático"
],
"ok": 3,
"exp": "bureaucratique = burocrático.",
"des": "vocab",
"lvl": "C2"
},
{
"t": "mc",
"q": "¿Qué significa «démarcation»?",
"ops": [
"ratificación",
"fruncir el ceño",
"demarcación",
"antecedente"
],
"ok": 2,
"exp": "démarcation = demarcación.",
"des": "vocab",
"lvl": "C2"
},
{
"t": "mc",
"q": "¿Qué significa «mordant»?",
"ops": [
"ráfaga",
"ambiguo",
"presagiar",
"mordaz"
],
"ok": 3,
"exp": "mordant = mordaz.",
"des": "vocab",
"lvl": "C2"
},
{
"t": "mc",
"q": "¿Qué significa «éphémère»?",
"ops": [
"golpe de gracia",
"conciliador",
"seudónimo",
"efímero"
],
"ok": 3,
"exp": "éphémère = efímero.",
"des": "vocab",
"lvl": "C2"
},
{
"t": "read",
"titulo": "Éloge du doute",
"texto": "Contrairement à ce que l'on croit, le doute n'est pas l'ennemi de la connaissance mais sa condition la plus exigeante : c'est lui qui interdit de s'en tenir aux évidences. Celui qui ne doute jamais s'expose à confondre la certitude, qui est un sentiment, avec la vérité, qui est une exigence.",
"qs": [
{
"q": "¿Qué es la duda según el autor?",
"ops": [
"Enemigo del conocimiento",
"Condición exigente del conocimiento",
"Un defecto",
"Una debilidad"
],
"ok": 1
},
{
"q": "¿Con qué se confunde la certeza?",
"ops": [
"Con la verdad",
"Con la duda",
"Con la opinión",
"Con la fe"
],
"ok": 0
}
],
"des": "lectura",
"lvl": "C2"
},
{
"t": "dict",
"id": "pf_d10",
"v": "frM",
"text": "N'eût été son obstination, le projet n'aurait jamais vu le jour.",
"des": "escucha",
"lvl": "C2"
},
{
"t": "cando",
"titulo": "Autoevaluación oral",
"ctx": "Marca SOLO lo que sabes hacer hoy al hablar francés, sin preparar. Sé sincero: así la app te manda a trabajar donde lo necesitas.",
"items": [
[
"A1",
"Puedo decir mi nombre, de dónde soy, dónde vivo y a qué me dedico."
],
[
"A1",
"Puedo preguntar y responder cosas muy simples si la otra persona habla despacio y me ayuda."
],
[
"A2",
"Puedo presentarme y hablar de mi familia, mi casa y mi rutina con frases sencillas."
],
[
"A2",
"Puedo contar qué hice el fin de semana y quedar con alguien por teléfono."
],
[
"B1",
"Puedo mantener una conversación sobre temas conocidos y dar mi opinión con razones."
],
[
"B1",
"Puedo contar una experiencia o una película y explicar mis planes."
],
[
"B2",
"Puedo participar en un debate y defender un punto de vista con argumentos."
],
[
"B2",
"Puedo hablar con fluidez sin buscar demasiado las palabras."
],
[
"C1",
"Puedo expresarme de forma espontánea sobre temas complejos con precisión."
],
[
"C1",
"Puedo adaptar mi registro a la situación (formal o informal)."
],
[
"C2",
"Puedo defender matices con elocuencia y ironía, como un nativo cultivado."
]
]
}
]
});

