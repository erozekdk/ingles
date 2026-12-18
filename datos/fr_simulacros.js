/* Simulacros de nivel A1–C2 del curso de francés (propios; no son exámenes oficiales). */
MODULO_FR({
"id": "fr_ex_a1",
"nivel": "A1",
"examen": true,
"destreza": "examen",
"orden": 90,
"titulo": "Simulacro de nivel A1",
"tiempos": {
"lectura": 25,
"escucha": 20,
"escritura": 25,
"oral": 8
},
"intro": "<p>Simulacro completo de nivel A1 con cuatro partes: lectura, escucha, escritura y expresión oral. Es un examen de práctica propio; <b>no</b> es una prueba oficial ni da un certificado oficial. Hazlo de una vez si puedes, o por partes en días distintos.</p>",
"items": [
{
"t": "read",
"titulo": "Un message de Marie",
"texto": "De : Marie\nÀ : Paul\nObjet : Mon week-end\n\nSalut Paul ! Samedi, je vais à la plage avec mes amies. Nous partons de la maison à dix heures du matin. Ensuite, nous mangeons dans un petit restaurant. Dimanche, je reste à la maison parce que j'étudie pour l'examen de lundi. Et toi, que fais-tu ce week-end ? Bises, Marie",
"qs": [
{
"q": "¿Qué hace Marie el sábado?",
"ops": [
"Estudia",
"Va a la playa",
"Trabaja",
"Va al cine"
],
"ok": 1
},
{
"q": "¿Por qué se queda en casa el domingo?",
"ops": [
"Está enferma",
"Tiene que estudiar",
"Llueve",
"Está cansada"
],
"ok": 1
},
{
"q": "¿A qué hora salen?",
"ops": [
"A las nueve",
"A las diez",
"A las once",
"A las doce"
],
"ok": 1
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "read",
"titulo": "Une affiche",
"texto": "BOULANGERIE DU COIN. Ouvert du lundi au samedi, de 7 h à 13 h et de 16 h à 19 h 30. Dimanche : fermé. Pain frais tous les jours. Livraison gratuite à partir de 30 euros.",
"qs": [
{
"q": "¿Cuándo está cerrada?",
"ops": [
"Los sábados",
"Los domingos",
"Los viernes",
"Los lunes"
],
"ok": 1
},
{
"q": "¿A partir de cuánto es gratis la entrega?",
"ops": [
"10 €",
"20 €",
"30 €",
"40 €"
],
"ok": 2
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "listen",
"id": "fr_ex_a1_l1",
"titulo": "À la gare",
"ctx": "Un viajero pregunta en la estación.",
"lines": [
[
"frF",
"Excusez-moi, à quelle heure part le train pour Lyon ?",
"Voyageur"
],
[
"frM",
"Il part à onze heures vingt, quai trois.",
"Employé"
],
[
"frF",
"Et combien coûte le billet ?",
"Voyageur"
],
[
"frM",
"Vingt-cinq euros, aller-retour.",
"Employé"
]
],
"qs": [
{
"q": "¿A qué hora sale el tren?",
"ops": [
"10:20",
"11:02",
"11:20",
"12:20"
],
"ok": 2
},
{
"q": "¿De qué andén?",
"ops": [
"Uno",
"Dos",
"Tres",
"Cuatro"
],
"ok": 2
},
{
"q": "¿Cuánto cuesta el billete?",
"ops": [
"15 €",
"25 €",
"35 €",
"52 €"
],
"ok": 1
}
],
"sec": "escucha"
},
{
"t": "listen",
"id": "fr_ex_a1_l2",
"titulo": "Ma famille",
"ctx": "Una chica habla de su familia.",
"lines": [
[
"frF",
"Je m'appelle Ana. J'ai vingt-deux ans et j'habite à Grenoble avec mes parents. J'ai un frère et une sœur. Mon frère s'appelle Louis et il est étudiant. Ma sœur est plus jeune, elle a quinze ans.",
"Ana"
]
],
"qs": [
{
"q": "¿Cuántos años tiene Ana?",
"ops": [
"15",
"20",
"22",
"32"
],
"ok": 2
},
{
"q": "¿Qué es Louis?",
"ops": [
"Estudiante",
"Médico",
"Profesor",
"Cocinero"
],
"ok": 0
},
{
"q": "¿Cuántos años tiene su hermana?",
"ops": [
"12",
"15",
"17",
"22"
],
"ok": 1
}
],
"sec": "escucha"
},
{
"t": "write",
"tarea": "Escribe un correo a un amigo (en francés). Di quién eres, dónde vives, a qué te dedicas y qué te gusta.",
"palabras": "40-60",
"criterios": [
"Todos los puntos",
"Frases simples correctas",
"Saludo y despedida",
"Extensión"
],
"modelo": "",
"tipo": "Producción",
"sec": "escritura"
},
{
"t": "write",
"tarea": "Has recibido una invitación a una fiesta de cumpleaños el sábado. Escribe una respuesta corta: da las gracias, di si puedes ir y pregunta a qué hora empieza.",
"palabras": "30-40",
"criterios": [
"Doy las gracias",
"Digo si puedo ir",
"Pregunto la hora"
],
"modelo": "",
"tipo": "Coproducción",
"sec": "escritura"
},
{
"t": "speak",
"tipo": "Monólogo",
"prep": 60,
"habla": 60,
"tarea": "Preséntate: tu nombre, de dónde eres, dónde vives, tu familia y a qué te dedicas.",
"ayuda": "",
"sec": "oral"
},
{
"t": "speak",
"tipo": "Diálogo",
"prep": 30,
"habla": 60,
"tarea": "Estás en un café. Pide una bebida y algo de comer y pregunta cuánto cuesta. (Claude será el camarero.)",
"ayuda": "",
"sec": "oral"
}
]
});

MODULO_FR({
"id": "fr_ex_a2",
"nivel": "A2",
"examen": true,
"destreza": "examen",
"orden": 91,
"titulo": "Simulacro de nivel A2",
"tiempos": {
"lectura": 35,
"escucha": 25,
"escritura": 40,
"oral": 10
},
"intro": "<p>Simulacro completo de nivel A2 con cuatro partes: lectura, escucha, escritura y expresión oral. Es un examen de práctica propio; <b>no</b> es una prueba oficial ni da un certificado oficial. Hazlo de una vez si puedes, o por partes en días distintos.</p>",
"items": [
{
"t": "read",
"titulo": "Une réservation",
"texto": "Bonjour,\n\nJe voudrais réserver une chambre double pour trois nuits, du 12 au 15 août. Nous sommes deux adultes et un enfant de cinq ans. Pourriez-vous me confirmer le prix et si le petit-déjeuner est compris ? Nous aimerions une chambre calme, si possible avec vue sur la mer.\n\nMerci d'avance.\nAntoine Girard",
"qs": [
{
"q": "¿Cuántas noches?",
"ops": [
"Dos",
"Tres",
"Cuatro",
"Cinco"
],
"ok": 1
},
{
"q": "¿Quiénes viajan?",
"ops": [
"Dos adultos y un niño",
"Tres adultos",
"Una familia de cuatro",
"Una persona"
],
"ok": 0
},
{
"q": "¿Qué pide confirmar?",
"ops": [
"Solo la fecha",
"El precio y si incluye desayuno",
"El aparcamiento",
"El transporte"
],
"ok": 1
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "read",
"titulo": "Offre de cours",
"texto": "L'école Lingua propose des cours de français du lundi au jeudi, de 18 h à 20 h. Les groupes sont de dix personnes maximum. Le premier cours est gratuit. Pour vous inscrire, passez à l'école ou remplissez le formulaire sur notre site avant le 5 octobre.",
"qs": [
{
"q": "¿Cuántas personas hay como máximo por grupo?",
"ops": [
"Cinco",
"Ocho",
"Diez",
"Quince"
],
"ok": 2
},
{
"q": "¿Qué cuesta cero euros?",
"ops": [
"La matrícula",
"La primera clase",
"El libro",
"El examen"
],
"ok": 1
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "listen",
"id": "fr_ex_a2_l1",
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
"J'ai mal à la gorge depuis trois jours et je tousse.",
"Patiente"
],
[
"frM",
"Vous avez de la fièvre ?",
"Médecin"
],
[
"frF",
"Un peu, hier soir j'avais trente-huit.",
"Patiente"
],
[
"frM",
"Reposez-vous et buvez beaucoup d'eau.",
"Médecin"
]
],
"qs": [
{
"q": "¿Desde cuándo le duele la garganta?",
"ops": [
"Desde ayer",
"Desde hace tres días",
"Desde hace una semana",
"Desde esta mañana"
],
"ok": 1
},
{
"q": "¿Qué consejo da el médico?",
"ops": [
"Hacer deporte",
"Descansar y beber agua",
"Trabajar menos",
"Comer más"
],
"ok": 1
}
],
"sec": "escucha"
},
{
"t": "listen",
"id": "fr_ex_a2_l2",
"titulo": "Un week-end à la montagne",
"ctx": "Dos colegas hablan del fin de semana.",
"lines": [
[
"frM",
"Alors, ton week-end à la montagne ?",
"Marc"
],
[
"frF",
"Super ! Samedi, nous avons fait une randonnée de quatre heures.",
"Sophie"
],
[
"frM",
"Et le temps ?",
"Marc"
],
[
"frF",
"Beau le matin, mais il a plu l'après-midi.",
"Sophie"
]
],
"qs": [
{
"q": "¿Cuánto duró la excursión?",
"ops": [
"Dos horas",
"Tres horas",
"Cuatro horas",
"Seis horas"
],
"ok": 2
},
{
"q": "¿Qué tiempo hizo por la tarde?",
"ops": [
"Llovió",
"Nevó",
"Hizo sol",
"Hubo viento"
],
"ok": 0
}
],
"sec": "escucha"
},
{
"t": "write",
"tarea": "Cuenta lo que hiciste el último fin de semana (3-4 acciones) y qué tiempo hizo.",
"palabras": "60-80",
"criterios": [
"Passé composé",
"Marcadores de tiempo",
"Descripción del tiempo",
"Opinión final"
],
"modelo": "",
"tipo": "Producción",
"sec": "escritura"
},
{
"t": "write",
"tarea": "Escribe un correo a un hotel para pedir información sobre precios y un servicio especial (cuna, parking…).",
"palabras": "60-80",
"criterios": [
"Fórmulas de cortesía",
"Petición clara",
"Fechas",
"Cierre"
],
"modelo": "",
"tipo": "Coproducción",
"sec": "escritura"
},
{
"t": "speak",
"tipo": "Relato",
"prep": 45,
"habla": 90,
"tarea": "Cuenta qué hiciste el último fin de semana.",
"ayuda": "",
"sec": "oral"
},
{
"t": "speak",
"tipo": "Diálogo",
"prep": 30,
"habla": 90,
"tarea": "En una tienda de ropa: pide una talla, pregunta el precio y di si te lo llevas. (Claude será el dependiente.)",
"ayuda": "",
"sec": "oral"
},
{
"t": "speak",
"tipo": "Descripción",
"prep": 45,
"habla": 90,
"tarea": "Describe a una persona de tu familia: aspecto, carácter y qué hace en su tiempo libre.",
"ayuda": "",
"sec": "oral"
}
]
});

MODULO_FR({
"id": "fr_ex_b1",
"nivel": "B1",
"examen": true,
"destreza": "examen",
"orden": 92,
"titulo": "Simulacro de nivel B1",
"tiempos": {
"lectura": 50,
"escucha": 35,
"escritura": 75,
"oral": 15
},
"intro": "<p>Simulacro completo de nivel B1 con cuatro partes: lectura, escucha, escritura y expresión oral. Es un examen de práctica propio; <b>no</b> es una prueba oficial ni da un certificado oficial. Hazlo de una vez si puedes, o por partes en días distintos.</p>",
"items": [
{
"t": "read",
"titulo": "Un courriel de réclamation",
"texto": "Madame, Monsieur,\n\nLe 3 mai, j'ai commandé un canapé sur votre site. On m'avait promis une livraison avant le 10, mais je n'ai toujours rien reçu et personne ne répond à mes messages. Je vous demande donc de m'indiquer une date de livraison ferme. À défaut, je demanderai l'annulation de ma commande et le remboursement.\n\nVeuillez agréer mes salutations distinguées.\nCécile Moreau",
"qs": [
{
"q": "¿Qué reclama?",
"ops": [
"Un producto defectuoso",
"Un retraso de entrega",
"Un cobro doble",
"Una factura"
],
"ok": 1
},
{
"q": "¿Qué hará si no hay fecha firme?",
"ops": [
"Esperar",
"Pedir la anulación y el reembolso",
"Cambiar el producto",
"Llamar a un abogado"
],
"ok": 1
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "read",
"titulo": "Étudier à l'étranger",
"texto": "Chaque année, des milliers d'étudiants partent étudier à l'étranger grâce aux programmes d'échange. Ils y gagnent en autonomie, améliorent leur niveau de langue et découvrent d'autres façons de travailler. Mais l'expérience n'est pas toujours facile : logement cher, solitude, démarches administratives. C'est pourquoi les universités proposent un accompagnement avant le départ.",
"qs": [
{
"q": "¿Qué ventajas se mencionan?",
"ops": [
"Autonomía, idioma y nuevas formas de trabajar",
"Solo dinero",
"Solo vacaciones",
"Menos estudios"
],
"ok": 0
},
{
"q": "¿Qué ofrecen las universidades?",
"ops": [
"Becas ilimitadas",
"Acompañamiento antes de la salida",
"Pisos gratis",
"Exámenes más fáciles"
],
"ok": 1
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "listen",
"id": "fr_ex_b1_l1",
"titulo": "Un problème de livraison",
"ctx": "Una clienta llama a atención al cliente.",
"lines": [
[
"frF",
"Bonjour, j'ai commandé un canapé il y a trois semaines et je n'ai toujours rien reçu.",
"Cliente"
],
[
"frM",
"Je suis désolé, il y a eu un retard au dépôt.",
"Conseiller"
],
[
"frF",
"On m'avait promis une livraison avant le dix.",
"Cliente"
],
[
"frM",
"Je peux vous proposer une livraison jeudi et un bon d'achat de cinquante euros.",
"Conseiller"
]
],
"qs": [
{
"q": "¿Hace cuánto compró el sofá?",
"ops": [
"Una semana",
"Dos semanas",
"Tres semanas",
"Un mes"
],
"ok": 2
},
{
"q": "¿Qué le ofrece el asesor?",
"ops": [
"Reembolso total",
"Entrega el jueves y un vale de 50 €",
"Un descuento del 50 %",
"Nada"
],
"ok": 1
}
],
"sec": "escucha"
},
{
"t": "listen",
"id": "fr_ex_b1_l2",
"titulo": "Un projet",
"ctx": "Dos amigos hablan de un cambio de trabajo.",
"lines": [
[
"frM",
"Alors, tu as pris ta décision pour le poste à Toulouse ?",
"Hugo"
],
[
"frF",
"Oui. Si tout va bien, je déménagerai en septembre.",
"Inès"
],
[
"frM",
"Tu n'as pas peur de quitter tes amis ?",
"Hugo"
],
[
"frF",
"Un peu, mais le salaire est meilleur et Toulouse n'est qu'à quatre heures en train.",
"Inès"
]
],
"qs": [
{
"q": "¿Cuándo se mudará?",
"ops": [
"En junio",
"En septiembre",
"En diciembre",
"El año próximo"
],
"ok": 1
},
{
"q": "¿Qué la motiva?",
"ops": [
"El clima",
"Mejor sueldo",
"Su familia",
"Un máster"
],
"ok": 1
}
],
"sec": "escucha"
},
{
"t": "write",
"tarea": "Escribe una carta de queja a una empresa de transportes por un retraso importante: explica los hechos y pide una compensación.",
"palabras": "120-150",
"criterios": [
"Fórmulas formales",
"Hechos claros",
"Petición concreta",
"Tono cortés pero firme"
],
"modelo": "",
"tipo": "Carta formal",
"sec": "escritura"
},
{
"t": "write",
"tarea": "¿Los jóvenes pasan demasiado tiempo con el móvil? Da tu opinión con ventajas e inconvenientes.",
"palabras": "120-150",
"criterios": [
"Introducción",
"Argumentos a favor y en contra",
"Conectores",
"Conclusión"
],
"modelo": "",
"tipo": "Opinión",
"sec": "escritura"
},
{
"t": "speak",
"tipo": "Opinión",
"prep": 60,
"habla": 120,
"tarea": "¿Crees que las redes sociales hacen más bien que mal? Da tu opinión con argumentos.",
"ayuda": "",
"sec": "oral"
},
{
"t": "speak",
"tipo": "Diálogo",
"prep": 45,
"habla": 120,
"tarea": "Quieres devolver un producto defectuoso. Explica el problema y pide una solución. (Claude será el dependiente.)",
"ayuda": "",
"sec": "oral"
}
]
});

MODULO_FR({
"id": "fr_ex_b2",
"nivel": "B2",
"examen": true,
"destreza": "examen",
"orden": 93,
"titulo": "Simulacro de nivel B2",
"tiempos": {
"lectura": 60,
"escucha": 40,
"escritura": 90,
"oral": 20
},
"intro": "<p>Simulacro completo de nivel B2 con cuatro partes: lectura, escucha, escritura y expresión oral. Es un examen de práctica propio; <b>no</b> es una prueba oficial ni da un certificado oficial. Hazlo de una vez si puedes, o por partes en días distintos.</p>",
"items": [
{
"t": "read",
"titulo": "L'IA au travail",
"texto": "L'arrivée de l'intelligence artificielle dans les entreprises suscite à la fois enthousiasme et inquiétude. Si certains y voient un moyen de supprimer les tâches répétitives, d'autres redoutent des suppressions d'emplois. Les économistes sont partagés : selon une étude récente, un emploi sur quatre pourrait être profondément transformé sans disparaître. Reste à savoir si la formation suivra.",
"qs": [
{
"q": "¿Qué actitud genera la IA?",
"ops": [
"Solo entusiasmo",
"Solo miedo",
"Entusiasmo e inquietud",
"Indiferencia"
],
"ok": 2
},
{
"q": "¿Qué sugiere el estudio?",
"ops": [
"Todos los empleos desaparecerán",
"Uno de cada cuatro podría transformarse",
"Nada cambiará",
"Subirán los sueldos"
],
"ok": 1
},
{
"q": "¿Qué duda queda?",
"ops": [
"Si la formación acompañará",
"Si habrá más IA",
"Si bajarán los precios",
"Si habrá menos jornadas"
],
"ok": 0
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "read",
"titulo": "Critique de film",
"texto": "Dès la première scène, le réalisateur installe une atmosphère pesante. Le scénario, pourtant simple, gagne en intensité grâce à un jeu d'acteurs remarquable. On regrettera toutefois un dernier tiers un peu précipité, où plusieurs intrigues sont résolues trop vite. Malgré ce défaut, le film reste une réussite.",
"qs": [
{
"q": "¿Cómo es la atmósfera?",
"ops": [
"Alegre",
"Pesada",
"Cómica",
"Ligera"
],
"ok": 1
},
{
"q": "¿Qué defecto se señala?",
"ops": [
"Un inicio lento",
"Un último tercio precipitado",
"Actores flojos",
"Mala música"
],
"ok": 1
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "listen",
"id": "fr_ex_b2_l1",
"titulo": "Débat sur la voiture",
"ctx": "Un debate radiofónico.",
"lines": [
[
"frM",
"Je suis convaincu qu'il faut interdire les voitures dans le centre-ville : la pollution y est insupportable.",
"Invité 1"
],
[
"frF",
"Je ne suis pas d'accord. Pour les commerçants, ce serait une catastrophe.",
"Invitée 2"
],
[
"frM",
"Les études montrent pourtant que les ventes augmentent dans les rues piétonnes.",
"Invité 1"
],
[
"frF",
"Encore faudrait-il de bons transports en commun, ce qui n'est pas le cas.",
"Invitée 2"
]
],
"qs": [
{
"q": "¿Qué argumento da el primer invitado?",
"ops": [
"El ruido",
"La contaminación",
"Los accidentes",
"El precio"
],
"ok": 1
},
{
"q": "¿Qué condición pone la segunda?",
"ops": [
"Más aparcamientos",
"Buen transporte público",
"Calles más anchas",
"Más impuestos"
],
"ok": 1
}
],
"sec": "escucha"
},
{
"t": "listen",
"id": "fr_ex_b2_l2",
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
"J'ai le sentiment d'avoir fait le tour de mes missions et j'aimerais relever de nouveaux défis.",
"Candidat"
],
[
"frF",
"Quelle est votre principale qualité ?",
"Recruteuse"
],
[
"frM",
"La rigueur. En revanche, j'ai tendance à vouloir tout contrôler.",
"Candidat"
]
],
"qs": [
{
"q": "¿Por qué quiere irse?",
"ops": [
"Mal ambiente",
"Ha agotado sus tareas",
"Quiere más vacaciones",
"La empresa cierra"
],
"ok": 1
},
{
"q": "¿Qué defecto reconoce?",
"ops": [
"Es lento",
"Llega tarde",
"Quiere controlarlo todo",
"Habla demasiado"
],
"ok": 2
}
],
"sec": "escucha"
},
{
"t": "write",
"tarea": "¿Debería ser obligatorio aprender un segundo idioma en la escuela? Defiende tu postura.",
"palabras": "200-250",
"criterios": [
"Tesis clara",
"Argumentos y contraargumento",
"Conectores variados",
"Conclusión"
],
"modelo": "",
"tipo": "Artículo de opinión",
"sec": "escritura"
},
{
"t": "write",
"tarea": "Escribe un correo formal para solicitar un puesto de trabajo destacando tu experiencia y motivación.",
"palabras": "200-250",
"criterios": [
"Fórmulas de cortesía",
"Experiencia",
"Motivación",
"Cierre"
],
"modelo": "",
"tipo": "Correo formal",
"sec": "escritura"
},
{
"t": "speak",
"tipo": "Debate",
"prep": 60,
"habla": 150,
"tarea": "Defiende o rebate: «El teletrabajo debería ser un derecho para todos».",
"ayuda": "",
"sec": "oral"
},
{
"t": "speak",
"tipo": "Hipótesis",
"prep": 45,
"habla": 120,
"tarea": "¿Qué harías si ganaras la lotería? Usa el condicional.",
"ayuda": "",
"sec": "oral"
}
]
});

MODULO_FR({
"id": "fr_ex_c1",
"nivel": "C1",
"examen": true,
"destreza": "examen",
"orden": 94,
"titulo": "Simulacro de nivel C1",
"tiempos": {
"lectura": 75,
"escucha": 45,
"escritura": 100,
"oral": 25
},
"intro": "<p>Simulacro completo de nivel C1 con cuatro partes: lectura, escucha, escritura y expresión oral. Es un examen de práctica propio; <b>no</b> es una prueba oficial ni da un certificado oficial. Hazlo de una vez si puedes, o por partes en días distintos.</p>",
"items": [
{
"t": "read",
"titulo": "La mémoire collective",
"texto": "Les historiens distinguent depuis longtemps l'histoire, qui cherche à établir les faits, de la mémoire, qui les reconstruit en fonction des besoins du présent. Loin d'être un simple reflet du passé, la mémoire collective est donc un enjeu : ce qu'une société choisit de commémorer, ou d'oublier, en dit autant sur elle-même que sur l'événement.",
"qs": [
{
"q": "¿Qué diferencia hay entre historia y memoria?",
"ops": [
"Ninguna",
"La historia establece hechos; la memoria los reconstruye",
"La memoria es más fiable",
"La historia es opinión"
],
"ok": 1
},
{
"q": "¿Qué revela lo que se conmemora?",
"ops": [
"Poco",
"Tanto de la sociedad como del hecho",
"Solo el hecho",
"Errores de los historiadores"
],
"ok": 1
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "read",
"titulo": "Le droit à la déconnexion",
"texto": "Reconnu par la loi, le droit à la déconnexion reste, dans bien des entreprises, lettre morte. Rien n'interdit d'envoyer un courriel à vingt-deux heures ; ce qui compte, c'est l'attente implicite d'une réponse immédiate. On aurait tort d'y voir un simple problème d'organisation : c'est une question de culture.",
"qs": [
{
"q": "¿Cómo está el derecho a la desconexión?",
"ops": [
"Desconocido",
"Reconocido pero poco aplicado",
"Suprimido",
"Muy respetado"
],
"ok": 1
},
{
"q": "¿Qué cuenta según el autor?",
"ops": [
"La hora de envío",
"La expectativa implícita de respuesta inmediata",
"La longitud",
"El sueldo"
],
"ok": 1
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "listen",
"id": "fr_ex_c1_l1",
"titulo": "Table ronde",
"ctx": "Mesa redonda sobre la reforma educativa.",
"lines": [
[
"frF",
"Quoi qu'on en dise, la réforme n'a pas tenu ses promesses : les inégalités entre établissements se sont accentuées.",
"Intervenante 1"
],
[
"frM",
"Je nuancerais : les résultats ne sont mesurables qu'à long terme.",
"Intervenant 2"
],
[
"frF",
"Soit. Mais cinq ans après, on aurait dû observer un début d'amélioration.",
"Intervenante 1"
],
[
"frM",
"À condition d'avoir doté les écoles des moyens annoncés.",
"Intervenant 2"
]
],
"qs": [
{
"q": "¿Qué reprocha la primera a la reforma?",
"ops": [
"Su coste",
"Que aumentó las desigualdades",
"Su complejidad",
"Su duración"
],
"ok": 1
},
{
"q": "¿De qué duda el segundo?",
"ops": [
"Del calendario",
"De que se dieran los medios anunciados",
"De los alumnos",
"De los profesores"
],
"ok": 1
}
],
"sec": "escucha"
},
{
"t": "listen",
"id": "fr_ex_c1_l2",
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
"Les gens s'attachent à leur paysage urbain, et toute transformation est vécue comme une atteinte à leur identité.",
"Architecte"
],
[
"frF",
"N'avez-vous pas sous-estimé cette réaction ?",
"Journaliste"
],
[
"frM",
"Sans doute. J'aurais dû associer plus tôt les habitants.",
"Architecte"
]
],
"qs": [
{
"q": "¿Cómo explica la polémica?",
"ops": [
"Por el precio",
"Por el apego al paisaje urbano",
"Por la prensa",
"Por la contaminación"
],
"ok": 1
},
{
"q": "¿Qué reconoce?",
"ops": [
"Que debió implicar antes a los vecinos",
"Que no hizo nada mal",
"Que abandona",
"Que cambió el plan"
],
"ok": 0
}
],
"sec": "escucha"
},
{
"t": "write",
"tarea": "¿La tecnología nos hace más libres o más dependientes? Redacta un ensayo argumentativo.",
"palabras": "250-300",
"criterios": [
"Problemática y tesis",
"Plan en tres partes",
"Conectores sofisticados",
"Concesión",
"Conclusión"
],
"modelo": "",
"tipo": "Ensayo",
"sec": "escritura"
},
{
"t": "write",
"tarea": "Redacta un informe breve para tu dirección: problema detectado, causas y tres recomendaciones.",
"palabras": "250-300",
"criterios": [
"Estructura clara",
"Registro formal",
"Recomendaciones concretas"
],
"modelo": "",
"tipo": "Informe",
"sec": "escritura"
},
{
"t": "speak",
"tipo": "Exposición",
"prep": 90,
"habla": 180,
"tarea": "Presenta y defiende una postura sobre «¿Debe limitarse el turismo masivo?».",
"ayuda": "",
"sec": "oral"
},
{
"t": "speak",
"tipo": "Debate",
"prep": 60,
"habla": 150,
"tarea": "Responde a un contraargumento: «Los idiomas ya no se necesitan por la traducción automática».",
"ayuda": "",
"sec": "oral"
}
]
});

MODULO_FR({
"id": "fr_ex_c2",
"nivel": "C2",
"examen": true,
"destreza": "examen",
"orden": 95,
"titulo": "Simulacro de nivel C2",
"tiempos": {
"lectura": 90,
"escucha": 50,
"escritura": 120,
"oral": 30
},
"intro": "<p>Simulacro completo de nivel C2 con cuatro partes: lectura, escucha, escritura y expresión oral. Es un examen de práctica propio; <b>no</b> es una prueba oficial ni da un certificado oficial. Hazlo de una vez si puedes, o por partes en días distintos.</p>",
"items": [
{
"t": "read",
"titulo": "Éloge de la lenteur",
"texto": "À l'heure où l'on mesure toute chose à l'aune de la rapidité, plaider pour la lenteur a quelque chose de subversif. Il ne s'agit pas de célébrer la paresse, mais de revendiquer un temps qui ne soit pas immédiatement converti en productivité : celui de la lecture, de la conversation, de l'attente même. Car c'est souvent dans ces interstices que se forment les idées les plus durables.",
"qs": [
{
"q": "¿Qué defiende el autor?",
"ops": [
"La pereza",
"Un tiempo no convertido en productividad",
"La velocidad",
"El trabajo nocturno"
],
"ok": 1
},
{
"q": "¿Dónde se forman las ideas más duraderas?",
"ops": [
"En la urgencia",
"En los intersticios improductivos",
"En las reuniones",
"En la publicidad"
],
"ok": 1
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "read",
"titulo": "Sur l'ironie",
"texto": "L'ironie suppose une complicité : pour qu'elle opère, il faut que l'auditeur perçoive l'écart entre ce qui est dit et ce qui est pensé. C'est ce qui la rend à la fois si précieuse et si risquée, car elle peut tout aussi bien souder une connivence que blesser celui qui ne la perçoit pas. Trop appuyée, elle devient sarcasme ; trop discrète, elle passe inaperçue.",
"qs": [
{
"q": "¿Qué supone la ironía?",
"ops": [
"Un desfase percibido entre lo dicho y lo pensado",
"Una risa obligatoria",
"Una respuesta inmediata",
"Un tono agresivo"
],
"ok": 0
},
{
"q": "¿Qué es una ironía demasiado marcada?",
"ops": [
"Sarcasmo",
"Humor",
"Un cumplido",
"Silencio"
],
"ok": 0
}
],
"ctx": "Lee el texto y responde a las preguntas.",
"sec": "lectura"
},
{
"t": "listen",
"id": "fr_ex_c2_l1",
"titulo": "Conférence",
"ctx": "Fragmento de conferencia académica.",
"lines": [
[
"frF",
"On a coutume de dire que la langue est un instrument neutre ; or, qui contrôle les mots contrôle en partie ce qui peut être pensé.",
"Conférencière"
],
[
"frF",
"Il ne s'agit pas de céder à un déterminisme naïf, mais de reconnaître que le vocabulaire disponible oriente, sans les dicter, nos représentations.",
"Conférencière"
],
[
"frF",
"D'où l'importance de la bataille des mots : nommer, c'est déjà prendre position.",
"Conférencière"
]
],
"qs": [
{
"q": "¿Qué discute?",
"ops": [
"Que la lengua sea un instrumento neutro",
"Que existan las palabras",
"Que se piense sin lengua",
"Que la lengua cambie"
],
"ok": 0
},
{
"q": "¿Qué matiz añade?",
"ops": [
"El vocabulario dicta el pensamiento",
"El vocabulario orienta sin dictar",
"La lengua no influye",
"La lengua es inútil"
],
"ok": 1
}
],
"sec": "escucha"
},
{
"t": "listen",
"id": "fr_ex_c2_l2",
"titulo": "Débat parlementaire",
"ctx": "Dos intervenciones.",
"lines": [
[
"frM",
"Monsieur le Président, ce texte, loin de remédier au mal, ne fait que le déplacer.",
"Député"
],
[
"frF",
"L'opposition ne cesse de dénoncer ce qu'elle se garde bien de proposer. Où sont ses solutions, sinon dans l'inaction ?",
"Ministre"
],
[
"frM",
"Gouverner, c'est aussi savoir renoncer à un mauvais projet.",
"Député"
]
],
"qs": [
{
"q": "¿Qué reprocha el diputado al texto?",
"ops": [
"Que sea largo",
"Que desplaza el problema",
"Que sea ilegal",
"Que cueste poco"
],
"ok": 1
},
{
"q": "¿Qué responde la ministra?",
"ops": [
"Lo aprueba",
"Acusa a la oposición de no proponer nada",
"Retira el texto",
"Se disculpa"
],
"ok": 1
}
],
"sec": "escucha"
},
{
"t": "write",
"tarea": "«La libertad de expresión tiene límites». Redacta un ensayo crítico matizado, con ejemplos.",
"palabras": "300-350",
"criterios": [
"Problematización",
"Argumentación matizada",
"Registro soutenu",
"Conectores de concesión",
"Conclusión abierta"
],
"modelo": "",
"tipo": "Ensayo crítico",
"sec": "escritura"
},
{
"t": "write",
"tarea": "Escribe una reseña crítica de un libro o una película, valorando forma y fondo.",
"palabras": "300-350",
"criterios": [
"Resumen sin spoilers",
"Análisis de forma y fondo",
"Juicio argumentado",
"Estilo cuidado"
],
"modelo": "",
"tipo": "Reseña crítica",
"sec": "escritura"
},
{
"t": "speak",
"tipo": "Alegato",
"prep": 90,
"habla": 180,
"tarea": "Defiende con elocuencia que debe protegerse una lengua minoritaria.",
"ayuda": "",
"sec": "oral"
},
{
"t": "speak",
"tipo": "Síntesis oral",
"prep": 90,
"habla": 180,
"tarea": "Resume y comenta oralmente un artículo que hayas leído sobre un tema de actualidad.",
"ayuda": "",
"sec": "oral"
}
]
});

