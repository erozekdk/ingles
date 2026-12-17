/* Simulacros de nivel A1–C2 del curso de español para extranjeros (propios; no son exámenes oficiales). */
MODULO_ES({
"id": "es_ex_a1",
"nivel": "A1",
"examen": true,
"destreza": "examen",
"orden": 90,
"titulo": "Level mock exam A1",
"tiempos": {
"lectura": 25,
"escucha": 20,
"escritura": 25,
"oral": 8
},
"intro": "<p>Complete mock exam for level A1 with four parts: reading, listening, writing and speaking. This is our own practice exam; it is <b>not</b> an official test and does not give an official certificate. Do it in one go if you can, or part by part on different days.</p>",
"items": [
{
"sec": "lectura",
"t": "read",
"titulo": "Un correo de Marta",
"ctx": "Read the text and answer the questions.",
"texto": "De: Marta\nPara: Paco\nAsunto: Mi fin de semana\n\nHola, Paco. El sábado voy a la playa con mis amigas. Salimos de casa a las diez de la mañana. Después comemos en un restaurante pequeño. El domingo estoy en casa porque tengo que estudiar para el examen del lunes. ¿Y tú? ¿Qué haces el fin de semana? Un beso, Marta",
"qs": [
{
"q": "¿Qué hace Marta el sábado?",
"ops": [
"Estudia",
"Va a la playa",
"Trabaja",
"Va al cine"
],
"ok": 1
},
{
"q": "¿A qué hora salen de casa?",
"ops": [
"A las nueve",
"A las diez",
"A las once",
"A las doce"
],
"ok": 1
},
{
"q": "¿Dónde comen?",
"ops": [
"En casa",
"En un restaurante pequeño",
"En la playa",
"En casa de Paco"
],
"ok": 1
},
{
"q": "¿Por qué se queda en casa el domingo?",
"ops": [
"Está enferma",
"Tiene que estudiar",
"No tiene dinero",
"Hace mal tiempo"
],
"ok": 1
}
]
},
{
"sec": "lectura",
"t": "read",
"titulo": "Cartel de una tienda",
"ctx": "Read the text and answer the questions.",
"texto": "TIENDA LA ESQUINA. Abierto de lunes a viernes, de 9:00 a 14:00 y de 17:00 a 20:30. Sábados, de 9:00 a 14:00. Domingos cerrado. Frutas y verduras frescas. Pan todos los días. Entrega gratis en casa a partir de 30 euros.",
"qs": [
{
"q": "¿Cuándo está cerrada la tienda?",
"ops": [
"Los sábados",
"Los domingos",
"Los viernes",
"Los lunes"
],
"ok": 1
},
{
"q": "¿Hasta qué hora abre el sábado?",
"ops": [
"Hasta las 14:00",
"Hasta las 17:00",
"Hasta las 20:30",
"Hasta las 9:00"
],
"ok": 0
},
{
"q": "¿Cuándo es gratis la entrega a casa?",
"ops": [
"Siempre",
"Desde 30 euros",
"Solo los lunes",
"Nunca"
],
"ok": 1
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_a1_l1",
"titulo": "En la estación",
"ctx": "Un viajero pregunta en la estación.",
"lines": [
[
"esF",
"Perdone, ¿a qué hora sale el tren para Sevilla?",
"Viajero"
],
[
"esM",
"Sale a las once y veinte, del andén tres.",
"Empleado"
],
[
"esF",
"¿Cuánto cuesta el billete?",
"Viajero"
],
[
"esM",
"Veinticinco euros, ida y vuelta.",
"Empleado"
]
],
"qs": [
{
"q": "¿A qué hora sale el tren?",
"ops": [
"A las 11:20",
"A las 11:02",
"A las 12:20",
"A las 10:20"
],
"ok": 0
},
{
"q": "¿De qué andén sale?",
"ops": [
"Del uno",
"Del dos",
"Del tres",
"Del cuatro"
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
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_a1_l2",
"titulo": "Mi familia",
"ctx": "Una chica habla de su familia.",
"lines": [
[
"esF",
"Me llamo Ana. Tengo veintidós años y vivo en Granada con mis padres y mi hermano pequeño. Mi padre es camionero y mi madre trabaja en un colegio. Mi hermano tiene doce años y le gusta el fútbol.",
"Ana"
]
],
"qs": [
{
"q": "¿Con quién vive Ana?",
"ops": [
"Sola",
"Con sus padres y su hermano",
"Con sus abuelos",
"Con su novio"
],
"ok": 1
},
{
"q": "¿En qué trabaja su padre?",
"ops": [
"En un colegio",
"Es camionero",
"Es médico",
"No trabaja"
],
"ok": 1
},
{
"q": "¿Cuántos años tiene su hermano?",
"ops": [
"Dos",
"Doce",
"Veintidós",
"Veinte"
],
"ok": 1
}
]
},
{
"sec": "escritura",
"t": "write",
"tipo": "Producción",
"tarea": "Write an email to a friend (in Spanish). Say who you are, where you live, what you do and what you like.",
"palabras": "40-60",
"criterios": [
"Todos los puntos",
"Frases simples correctas",
"Saludo y despedida",
"Extensión"
],
"modelo": ""
},
{
"sec": "escritura",
"t": "write",
"tipo": "Coproducción",
"tarea": "You have received an invitation to a birthday party on Saturday. Write a short reply: thank your friend, say if you can go and ask what time it starts.",
"palabras": "30-40",
"criterios": [
"Agradezco",
"Digo si puedo ir",
"Pregunto la hora"
],
"modelo": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Monólogo",
"prep": 60,
"habla": 60,
"tarea": "Introduce yourself: your name, where you are from, where you live, your family and what you do.",
"ayuda": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Diálogo",
"prep": 30,
"habla": 60,
"tarea": "You are in a café. Order a drink and something to eat and ask how much it costs. (Claude will be the waiter.)",
"ayuda": ""
}
]
});
MODULO_ES({
"id": "es_ex_a2",
"nivel": "A2",
"examen": true,
"destreza": "examen",
"orden": 91,
"titulo": "Level mock exam A2",
"tiempos": {
"lectura": 35,
"escucha": 25,
"escritura": 40,
"oral": 10
},
"intro": "<p>Complete mock exam for level A2 with four parts: reading, listening, writing and speaking. This is our own practice exam; it is <b>not</b> an official test and does not give an official certificate. Do it in one go if you can, or part by part on different days.</p>",
"items": [
{
"sec": "lectura",
"t": "read",
"titulo": "Anuncio de una academia",
"ctx": "Read the text and answer the questions.",
"texto": "ACADEMIA HORIZONTE. Clases de inglés y francés para adultos. Grupos pequeños de seis personas como máximo. Horarios de mañana (de 9:00 a 11:00) y de tarde (de 18:00 a 20:00). Primera clase gratis. Matrícula: 40 euros. Mensualidad: 65 euros. Los alumnos que se matriculen antes del 30 de septiembre no pagan la matrícula. Información: Calle Mayor, 12, o por teléfono.",
"qs": [
{
"q": "¿Cuántas personas hay como máximo en cada grupo?",
"ops": [
"Cuatro",
"Seis",
"Ocho",
"Diez"
],
"ok": 1
},
{
"q": "¿Cuánto cuesta la mensualidad?",
"ops": [
"40 euros",
"60 euros",
"65 euros",
"100 euros"
],
"ok": 2
},
{
"q": "¿Quién no paga la matrícula?",
"ops": [
"Todos los alumnos",
"Quien se matricula antes del 30 de septiembre",
"Quien viene por la tarde",
"Los alumnos de francés"
],
"ok": 1
},
{
"q": "¿Qué es gratis?",
"ops": [
"La mensualidad",
"La primera clase",
"El libro",
"El examen"
],
"ok": 1
}
]
},
{
"sec": "lectura",
"t": "read",
"titulo": "Una excursión",
"ctx": "Read the text and answer the questions.",
"texto": "El domingo pasado fuimos de excursión a la sierra con unos compañeros del trabajo. Salimos temprano en autobús y llegamos a las diez. Caminamos durante tres horas por un camino muy bonito, entre pinos y arroyos. Hacía mucho calor, así que paramos a comer a la sombra y nos bañamos en un río. Volvimos cansados, pero muy contentos. Lo único malo fue que olvidé la cámara y no pude hacer fotos.",
"qs": [
{
"q": "¿Cómo viajaron?",
"ops": [
"En coche",
"En autobús",
"En tren",
"A pie"
],
"ok": 1
},
{
"q": "¿Cuánto tiempo caminaron?",
"ops": [
"Una hora",
"Dos horas",
"Tres horas",
"Cuatro horas"
],
"ok": 2
},
{
"q": "¿Qué hicieron en el río?",
"ops": [
"Pescaron",
"Se bañaron",
"Hicieron fotos",
"Durmieron"
],
"ok": 1
},
{
"q": "¿Qué fue lo malo del día?",
"ops": [
"El calor",
"El camino",
"Olvidó la cámara",
"El autobús"
],
"ok": 2
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_a2_l1",
"titulo": "Una llamada al médico",
"ctx": "Una mujer pide cita.",
"lines": [
[
"esF",
"Buenos días, quería pedir cita con el doctor Ruiz.",
"Paciente"
],
[
"esM",
"Lo siento, esta semana no tiene hueco. Puedo darle cita el martes de la semana que viene, a las cinco y cuarto.",
"Recepcionista"
],
[
"esF",
"¿No hay nada por la mañana? Es que por la tarde trabajo.",
"Paciente"
],
[
"esM",
"Por la mañana, el miércoles a las nueve y media.",
"Recepcionista"
],
[
"esF",
"Perfecto, el miércoles a las nueve y media. Gracias.",
"Paciente"
]
],
"qs": [
{
"q": "¿Qué día es la cita al final?",
"ops": [
"Martes",
"Miércoles",
"Jueves",
"Viernes"
],
"ok": 1
},
{
"q": "¿Por qué no quiere la cita de la tarde?",
"ops": [
"Está enferma",
"Trabaja por la tarde",
"Está de viaje",
"Vive lejos"
],
"ok": 1
},
{
"q": "¿A qué hora es?",
"ops": [
"5:15",
"9:00",
"9:30",
"10:30"
],
"ok": 2
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_a2_l2",
"titulo": "Mensaje en el contestador",
"ctx": "Un amigo deja un mensaje.",
"lines": [
[
"esM",
"Hola, soy Luis. Te llamo porque el sábado voy a hacer una paella en mi casa para celebrar mi cumpleaños. Viene Marta con su novio y también mis primos de Valencia. Empezamos a comer a las dos. Si puedes, trae algo de postre o de beber. Llámame para decirme si vienes. ¡Hasta pronto!",
"Luis"
]
],
"qs": [
{
"q": "¿Por qué hace la fiesta?",
"ops": [
"Por su boda",
"Por su cumpleaños",
"Por un trabajo nuevo",
"Por Navidad"
],
"ok": 1
},
{
"q": "¿A qué hora se empieza a comer?",
"ops": [
"A la una",
"A las dos",
"A las tres",
"A las ocho"
],
"ok": 1
},
{
"q": "¿Qué debe traer el amigo?",
"ops": [
"Pan",
"Postre o bebida",
"Una paella",
"Nada"
],
"ok": 1
}
]
},
{
"sec": "escritura",
"t": "write",
"tipo": "Producción",
"tarea": "Write an email to a friend (in Spanish) telling him/her about your last holiday: where you went, who with, what you did and if you liked it.",
"palabras": "80-100",
"criterios": [
"Todos los puntos",
"Pasado (indefinido/imperfecto)",
"Conectores sencillos",
"Extensión"
],
"modelo": ""
},
{
"sec": "escritura",
"t": "write",
"tipo": "Coproducción",
"tarea": "You receive a message from a friend: «¿Quieres venir al cine el viernes?» Reply: say you cannot go, explain why and suggest another day.",
"palabras": "50-60",
"criterios": [
"Digo que no puedo",
"Explico el motivo",
"Propongo otro día"
],
"modelo": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Monólogo",
"prep": 60,
"habla": 90,
"tarea": "Talk about your daily routine: what time you get up, what you do in the morning and in the afternoon and what you do in the evening.",
"ayuda": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Diálogo",
"prep": 60,
"habla": 120,
"tarea": "You are in a clothes shop. Ask for a size, ask the price of a jacket, say if you like it and decide whether to buy it. (Claude will be the shop assistant.)",
"ayuda": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Descripción",
"prep": 60,
"habla": 90,
"tarea": "Describe your home: the rooms, the furniture and what you like best.",
"ayuda": ""
}
]
});
MODULO_ES({
"id": "es_ex_b1",
"nivel": "B1",
"examen": true,
"destreza": "examen",
"orden": 92,
"titulo": "Level mock exam B1",
"tiempos": {
"lectura": 50,
"escucha": 35,
"escritura": 75,
"oral": 15
},
"intro": "<p>Complete mock exam for level B1 with four parts: reading, listening, writing and speaking. This is our own practice exam; it is <b>not</b> an official test and does not give an official certificate. Do it in one go if you can, or part by part on different days.</p>",
"items": [
{
"sec": "lectura",
"t": "read",
"titulo": "Un huerto comunitario",
"ctx": "Read the text and answer the questions.",
"texto": "Hace dos años, el solar vacío que hay detrás de la calle Victoria estaba lleno de basura. Hoy es un huerto comunitario donde más de cuarenta familias cultivan verduras, frutas y flores. La idea fue de Linda Prieto, una maestra jubilada que vive enfrente. «Estaba harta de ver ese desastre —cuenta—. Así que llamé a las puertas de mis vecinos y les pregunté si querían ayudarme. Para mi sorpresa, casi todos dijeron que sí.» El ayuntamiento cedió el terreno gratis a cambio de que los vecinos lo cuidaran, y una tienda de jardinería donó herramientas y semillas. Cada familia tiene una parcela propia y hay un espacio común donde los niños aprenden a plantar y regar. Para Linda, lo mejor no son las verduras: «Antes solo nos saludábamos en la calle. Ahora hacemos barbacoas juntos todos los veranos».",
"qs": [
{
"q": "¿Cómo estaba el solar hace dos años?",
"ops": [
"Era un parque",
"Estaba lleno de basura",
"Era un aparcamiento",
"Era un huerto escolar"
],
"ok": 1
},
{
"q": "¿Cómo empezó Linda el proyecto?",
"ops": [
"Escribió al ayuntamiento",
"Pidió ayuda a sus vecinos",
"Puso un anuncio",
"Compró el terreno"
],
"ok": 1
},
{
"q": "¿Qué pidió el ayuntamiento a los vecinos?",
"ops": [
"Pagar un alquiler",
"Cuidar el terreno",
"Cultivar solo flores",
"Abrirlo a turistas"
],
"ok": 1
},
{
"q": "¿Quién donó herramientas y semillas?",
"ops": [
"El ayuntamiento",
"Linda",
"Una tienda de jardinería",
"El colegio"
],
"ok": 2
},
{
"q": "Según Linda, ¿cuál es el mejor resultado?",
"ops": [
"Las verduras",
"El ahorro",
"La relación entre vecinos",
"La educación de los niños"
],
"ok": 2
}
]
},
{
"sec": "lectura",
"t": "read",
"titulo": "Normas de un hotel",
"ctx": "Read the text and answer the questions.",
"texto": "BIENVENIDO AL HOTEL MIRAMAR. El desayuno se sirve en el restaurante de la planta baja, de 7:00 a 10:00 los días laborables y de 8:00 a 11:00 los fines de semana. Si necesita salir antes, puede pedir una bolsa de desayuno en recepción la noche anterior. La piscina está abierta de 8:00 a 21:00; los niños menores de doce años deben ir acompañados. Se ruega no fumar en las habitaciones ni en los pasillos: hay una terraza para fumadores en la azotea. El día de salida, las habitaciones deben dejarse libres antes de las 12:00. Si desea una salida más tarde, consulte en recepción: puede tener un coste adicional.",
"qs": [
{
"q": "¿Cuándo se sirve el desayuno el domingo?",
"ops": [
"De 7:00 a 10:00",
"De 8:00 a 11:00",
"De 9:00 a 12:00",
"No se sirve"
],
"ok": 1
},
{
"q": "¿Qué hay que hacer para llevarse el desayuno?",
"ops": [
"Pedirlo la noche anterior",
"Pagarlo aparte",
"Venir antes de las 7:00",
"Es imposible"
],
"ok": 0
},
{
"q": "¿Quién necesita compañía en la piscina?",
"ops": [
"Los mayores de doce",
"Los menores de doce",
"Todos",
"Nadie"
],
"ok": 1
},
{
"q": "¿Dónde se puede fumar?",
"ops": [
"En los pasillos",
"En la azotea",
"En las habitaciones",
"En la piscina"
],
"ok": 1
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_b1_l1",
"titulo": "Inscribirse en un curso",
"ctx": "Una mujer llama a un polideportivo.",
"lines": [
[
"esM",
"Polideportivo Ribera, buenos días.",
"Recepcionista"
],
[
"esF",
"Hola, llamo por el curso de natación para adultos principiantes. ¿Quedan plazas?",
"Mujer"
],
[
"esM",
"Déjeme ver. El grupo del lunes por la tarde está completo, pero quedan dos plazas los miércoles, de siete a ocho.",
"Recepcionista"
],
[
"esF",
"Los miércoles me va bien. ¿Cuánto cuesta?",
"Mujer"
],
[
"esM",
"Sesenta euros por diez clases, o cuarenta y cinco si es socia del polideportivo.",
"Recepcionista"
],
[
"esF",
"No soy socia. ¿Tengo que llevar algo?",
"Mujer"
],
[
"esM",
"Solo un gorro de baño, que es obligatorio. Si no tiene, lo vendemos en recepción.",
"Recepcionista"
]
],
"qs": [
{
"q": "¿Qué día irá la mujer?",
"ops": [
"Lunes",
"Martes",
"Miércoles",
"Jueves"
],
"ok": 2
},
{
"q": "¿Cuánto pagará?",
"ops": [
"45 €",
"50 €",
"60 €",
"70 €"
],
"ok": 2
},
{
"q": "¿Qué es obligatorio llevar?",
"ops": [
"Gafas",
"Gorro de baño",
"Zapatillas especiales",
"Traje de neopreno"
],
"ok": 1
},
{
"q": "¿Por qué no puede ir el lunes?",
"ops": [
"Es muy caro",
"Es para avanzados",
"Está completo",
"Empieza muy tarde"
],
"ok": 2
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_b1_l2",
"titulo": "Un cambio de planes",
"ctx": "Un amigo deja un mensaje.",
"lines": [
[
"esM",
"Hola, soy Dani. Escucha, lo de mañana: no voy a poder pasar a recogerte a las nueve como habíamos dicho, porque el coche está en el taller. ¿Puedes ir en autobús a mi casa? El doce para justo en la puerta. Desde aquí vamos juntos en el coche de mi hermano. Ah, y según el pronóstico va a llover por la tarde, así que lleva paraguas o un chubasquero. Llámame si hay algún problema. ¡Hasta mañana!",
"Dani"
]
],
"qs": [
{
"q": "¿Por qué no puede recogerle?",
"ops": [
"Está enfermo",
"Su coche está en el taller",
"Tiene que trabajar",
"Ha perdido las llaves"
],
"ok": 1
},
{
"q": "¿Cómo debe ir el amigo a casa de Dani?",
"ops": [
"En taxi",
"En autobús",
"A pie",
"En tren"
],
"ok": 1
},
{
"q": "¿Qué le recomienda llevar?",
"ops": [
"Una chaqueta",
"Paraguas o chubasquero",
"Comida",
"Gafas de sol"
],
"ok": 1
}
]
},
{
"sec": "escritura",
"t": "write",
"tipo": "Producción",
"tarea": "You have recently moved to a new flat. Write an email to a Spanish-speaking friend: describe the flat and the neighbourhood, explain why you moved and invite your friend to visit.",
"palabras": "125-150",
"criterios": [
"Todos los puntos",
"Registro informal",
"Conectores",
"Extensión"
],
"modelo": ""
},
{
"sec": "escritura",
"t": "write",
"tipo": "Coproducción",
"tarea": "You receive this message from your Spanish teacher: «El mes que viene vamos a organizar una excursión con la clase. ¿Adónde os gustaría ir y qué actividades queréis hacer? ¿Alguna idea sobre las fechas?» Reply with your suggestions.",
"palabras": "100-125",
"criterios": [
"Respondo a las tres preguntas",
"Justifico mis propuestas",
"Registro adecuado (profesor)"
],
"modelo": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Monólogo",
"prep": 60,
"habla": 150,
"tarea": "Talk about your favourite way of spending free time: what you do, who with, how often and why you enjoy it.",
"ayuda": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Diálogo",
"prep": 60,
"habla": 180,
"tarea": "You and a friend want to celebrate a classmate's birthday. Decide together where to celebrate, what present to buy and how to share the cost. (Claude will be your friend.)",
"ayuda": ""
}
]
});
MODULO_ES({
"id": "es_ex_b2",
"nivel": "B2",
"examen": true,
"destreza": "examen",
"orden": 93,
"titulo": "Level mock exam B2",
"tiempos": {
"lectura": 60,
"escucha": 40,
"escritura": 90,
"oral": 20
},
"intro": "<p>Complete mock exam for level B2 with four parts: reading, listening, writing and speaking. This is our own practice exam; it is <b>not</b> an official test and does not give an official certificate. Do it in one go if you can, or part by part on different days.</p>",
"items": [
{
"sec": "lectura",
"t": "read",
"titulo": "El compañero de cuatro patas",
"ctx": "Read the text and answer the questions.",
"texto": "Cada vez más empresas permiten que los empleados lleven a sus perros a la oficina. Quienes defienden la medida sostienen que los animales reducen el estrés, animan a hacer pausas y hasta mejoran la comunicación entre compañeros, que a menudo empiezan conversaciones a raíz de los perros. En una empresa de software de Bristol que introdujo la norma hace tres años, una encuesta interna reveló que el 78 % de la plantilla se sentía más relajada, aunque un 12 % reconocía que le costaba concentrarse. Algunos empleados, además, sufren alergias o fobias, de modo que la compañía creó una zona sin animales y obliga a que los perros estén vacunados y adiestrados. Los expertos recomiendan introducir el sistema de forma gradual y evaluarlo cada seis meses, porque el entusiasmo inicial puede diluirse cuando aparecen los primeros conflictos.",
"qs": [
{
"q": "¿Qué ventaja destacan los defensores?",
"ops": [
"El aumento de salarios",
"Menos estrés y mejor comunicación",
"Menos horas de trabajo",
"Mayor seguridad"
],
"ok": 1
},
{
"q": "¿Qué indicó la encuesta de la empresa de Bristol?",
"ops": [
"La mayoría se sentía más relajada",
"La mayoría quería prohibirlos",
"Todos se concentraban mejor",
"Nadie notó cambios"
],
"ok": 0
},
{
"q": "¿Qué medida tomó la compañía para quienes tienen alergias?",
"ops": [
"Les dio vacaciones",
"Creó una zona sin animales",
"Prohibió los perros grandes",
"Les cambió de puesto"
],
"ok": 1
},
{
"q": "¿Qué recomiendan los expertos?",
"ops": [
"Aplicarlo de golpe",
"Introducirlo gradualmente y revisarlo",
"Hacerlo solo en verano",
"Evitarlo siempre"
],
"ok": 1
},
{
"q": "¿Por qué conviene evaluarlo?",
"ops": [
"Porque es caro",
"Porque el entusiasmo puede desaparecer con los conflictos",
"Porque hay una ley",
"Porque los perros crecen"
],
"ok": 1
}
]
},
{
"sec": "lectura",
"t": "read",
"titulo": "Una carta al director",
"ctx": "Read the text and answer the questions.",
"texto": "Muy señor mío: Le escribo en relación con el artículo publicado el pasado domingo sobre la peatonalización del centro. Si bien comparto la preocupación por la contaminación, considero que el planteamiento resulta excesivamente simplista. Los comerciantes de la zona hemos visto caer nuestras ventas un 20 % desde que se restringió el tráfico, y no se han ofrecido alternativas reales de acceso para personas mayores o con movilidad reducida. Sería deseable que el ayuntamiento escuchara a todas las partes antes de adoptar nuevas medidas, y que se estudiara, por ejemplo, habilitar aparcamientos disuasorios con transporte público frecuente. Atentamente, J. M. Ortega, comerciante.",
"qs": [
{
"q": "¿Cuál es el propósito de la carta?",
"ops": [
"Felicitar al periódico",
"Criticar el planteamiento de un artículo y la medida",
"Pedir un empleo",
"Anunciar una tienda"
],
"ok": 1
},
{
"q": "¿Qué efecto señala el autor?",
"ops": [
"Más contaminación",
"Una caída del 20 % en las ventas",
"Menos tráfico en todas las zonas",
"Mayor seguridad"
],
"ok": 1
},
{
"q": "¿Qué colectivo tiene problemas de acceso?",
"ops": [
"Los turistas",
"Las personas mayores o con movilidad reducida",
"Los ciclistas",
"Los jóvenes"
],
"ok": 1
},
{
"q": "¿Qué propone?",
"ops": [
"Eliminar la peatonalización",
"Aparcamientos disuasorios con transporte frecuente",
"Subir los impuestos",
"Cerrar el centro por la noche"
],
"ok": 1
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_b2_l1",
"titulo": "Teletrabajo",
"ctx": "Una entrevista en la radio.",
"lines": [
[
"esF",
"Muchas empresas han mantenido el teletrabajo después de la pandemia. ¿Qué ventajas tiene?",
"Periodista"
],
[
"esM",
"Sobre todo flexibilidad: se ahorra tiempo en desplazamientos y se concilia mejor la vida laboral y familiar. Pero hay riesgos: el aislamiento, y la dificultad para desconectar cuando termina la jornada.",
"Experto"
],
[
"esF",
"¿Qué modelo recomienda?",
"Periodista"
],
[
"esM",
"Uno híbrido: dos o tres días en la oficina para mantener el contacto con el equipo, y el resto en casa, con horarios claros y respeto al derecho a la desconexión digital.",
"Experto"
],
[
"esF",
"¿Y qué debe hacer un trabajador que se sienta aislado?",
"Periodista"
],
[
"esM",
"Pedir reuniones periódicas con el equipo y usar espacios de coworking si es posible.",
"Experto"
]
],
"qs": [
{
"q": "¿Qué ventaja principal menciona?",
"ops": [
"Salario más alto",
"Flexibilidad y ahorro de tiempo",
"Menos reuniones",
"Menos trabajo"
],
"ok": 1
},
{
"q": "¿Qué riesgos señala?",
"ops": [
"Ruido y distracciones",
"Aislamiento y falta de desconexión",
"Pérdida de empleo",
"Gastos de transporte"
],
"ok": 1
},
{
"q": "¿Qué modelo recomienda?",
"ops": [
"Teletrabajo total",
"Solo presencial",
"Híbrido",
"Sin horarios"
],
"ok": 2
},
{
"q": "¿Qué aconseja a quien se siente aislado?",
"ops": [
"Cambiar de trabajo",
"Reuniones periódicas y espacios de coworking",
"Trabajar más horas",
"Hablar menos"
],
"ok": 1
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_b2_l2",
"titulo": "Un viaje frustrado",
"ctx": "Dos amigos hablan de unas vacaciones.",
"lines": [
[
"esM",
"¿Qué tal el viaje a Croacia? Me dijiste que ibas a ir en julio.",
"Pablo"
],
[
"esF",
"Fue un desastre. Perdieron mi maleta en el aeropuerto y estuve cuatro días con la misma ropa.",
"Elena"
],
[
"esM",
"¡Qué horror! ¿Y la aerolínea no te dio nada?",
"Pablo"
],
[
"esF",
"Sí, cien euros para comprar ropa, pero con eso no llega ni para un par de camisetas. Además, el hotel tenía la piscina cerrada por obras. Al final, lo mejor fue un paseo en barco que hicimos el último día.",
"Elena"
]
],
"qs": [
{
"q": "¿Qué problema tuvo Elena con el equipaje?",
"ops": [
"Se lo robaron",
"Lo perdieron",
"Llegó roto",
"Pesaba demasiado"
],
"ok": 1
},
{
"q": "¿Qué compensación recibió?",
"ops": [
"Ninguna",
"Cien euros",
"Un billete gratis",
"Una maleta nueva"
],
"ok": 1
},
{
"q": "¿Qué fue lo mejor del viaje?",
"ops": [
"El hotel",
"El paseo en barco",
"La piscina",
"La comida"
],
"ok": 1
}
]
},
{
"sec": "escritura",
"t": "write",
"tipo": "Producción",
"tarea": "Some people say that social media does more harm than good to teenagers. Write an essay (in Spanish) giving your opinion, with arguments for and against and a conclusion.",
"palabras": "200-250",
"criterios": [
"Posición clara",
"Argumentos y ejemplos",
"Conectores variados",
"Subjuntivo y condicionales",
"Conclusión"
],
"modelo": ""
},
{
"sec": "escritura",
"t": "write",
"tipo": "Coproducción",
"tarea": "You work in a company and your manager has asked for proposals to improve the working environment. Write a report (in Spanish) with three concrete proposals and the reasons for each.",
"palabras": "150-180",
"criterios": [
"Estructura de informe",
"Tres propuestas justificadas",
"Registro formal"
],
"modelo": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Monólogo",
"prep": 90,
"habla": 180,
"tarea": "Talk about an experience that changed the way you see something (a trip, a job, a person). Describe what happened and what you learnt.",
"ayuda": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Debate",
"prep": 60,
"habla": 240,
"tarea": "You and a colleague discuss whether the city centre should be closed to cars. Give arguments, react to your colleague's opinions and try to reach an agreement. (Claude will be your colleague.)",
"ayuda": ""
}
]
});
MODULO_ES({
"id": "es_ex_c1",
"nivel": "C1",
"examen": true,
"destreza": "examen",
"orden": 94,
"titulo": "Level mock exam C1",
"tiempos": {
"lectura": 75,
"escucha": 45,
"escritura": 100,
"oral": 25
},
"intro": "<p>Complete mock exam for level C1 with four parts: reading, listening, writing and speaking. This is our own practice exam; it is <b>not</b> an official test and does not give an official certificate. Do it in one go if you can, or part by part on different days.</p>",
"items": [
{
"sec": "lectura",
"t": "read",
"titulo": "El valor del aburrimiento",
"ctx": "Read the text and answer the questions.",
"texto": "Durante años, el aburrimiento ha sido considerado una pérdida de tiempo que conviene evitar a toda costa. Sin embargo, investigaciones recientes en psicología cognitiva sugieren que esos momentos de inactividad aparente favorecen la creatividad y la capacidad de resolver problemas. Cuando la mente no está ocupada por estímulos externos, tiende a divagar y a establecer conexiones inesperadas entre ideas dispares. En un experimento, los participantes a quienes se encargó una tarea tediosa antes de proponer usos alternativos para un objeto cotidiano obtuvieron resultados notablemente más originales que quienes pasaron directamente a la prueba. No obstante, los autores advierten de que el aburrimiento solo resulta beneficioso cuando es transitorio: si se prolonga hasta convertirse en apatía, puede derivar en ansiedad o en conductas impulsivas.",
"qs": [
{
"q": "¿Qué idea tradicional cuestiona el texto?",
"ops": [
"Que el ocio es caro",
"Que el aburrimiento debe evitarse siempre",
"Que la creatividad es innata",
"Que la psicología no es una ciencia"
],
"ok": 1
},
{
"q": "Según el texto, ¿qué hace la mente cuando no tiene estímulos?",
"ops": [
"Se bloquea",
"Divaga y crea conexiones inesperadas",
"Se duerme",
"Se concentra más"
],
"ok": 1
},
{
"q": "¿Qué demostró el experimento?",
"ops": [
"Que la tarea tediosa mejoraba la originalidad",
"Que los participantes eran impacientes",
"Que no hay diferencias",
"Que la prueba era demasiado difícil"
],
"ok": 0
},
{
"q": "¿Cuál es la advertencia de los autores?",
"ops": [
"Que el aburrimiento es siempre dañino",
"Que solo es positivo si es pasajero",
"Que debe provocarse a diario",
"Que afecta solo a los jóvenes"
],
"ok": 1
},
{
"q": "¿Qué consecuencias puede tener un aburrimiento prolongado?",
"ops": [
"Mejora la memoria",
"Ansiedad o conductas impulsivas",
"Más creatividad",
"Mayor sociabilidad"
],
"ok": 1
}
]
},
{
"sec": "lectura",
"t": "read",
"titulo": "Sobre la lectura en la era digital",
"ctx": "Read the text and answer the questions.",
"texto": "Se lamenta con frecuencia que ya no se lee como antes. La afirmación, sin embargo, merece matices. Si bien es cierto que el tiempo dedicado a los libros ha disminuido en ciertos grupos de edad, nunca se había leído tanto texto en la historia: mensajes, noticias, artículos, subtítulos. Lo que ha cambiado no es tanto la cantidad como la modalidad. La lectura en pantalla tiende a ser fragmentaria, rápida y superficial, mientras que la lectura profunda —la que requiere paciencia, reflexión y continuidad— se ha vuelto un ejercicio minoritario. De ahí que algunos educadores aboguen por reservar espacios sin dispositivos en las aulas, no por nostalgia, sino por entender que ciertas habilidades, como la atención sostenida, solo se desarrollan practicándolas.",
"qs": [
{
"q": "¿Cuál es la postura del autor sobre la idea de que «ya no se lee»?",
"ops": [
"La comparte plenamente",
"La considera exagerada y matizable",
"La rechaza sin reservas",
"No tiene postura"
],
"ok": 1
},
{
"q": "¿Qué ha cambiado según el texto?",
"ops": [
"La cantidad de libros publicados",
"La modalidad de la lectura",
"La edad de los lectores",
"El precio de los libros"
],
"ok": 1
},
{
"q": "¿Qué caracteriza la lectura en pantalla?",
"ops": [
"Es profunda y continua",
"Es fragmentaria y superficial",
"Es más lenta",
"Es solo para jóvenes"
],
"ok": 1
},
{
"q": "¿Por qué algunos educadores piden espacios sin dispositivos?",
"ops": [
"Por nostalgia",
"Porque la atención sostenida se desarrolla practicándola",
"Por ahorrar energía",
"Por razones de seguridad"
],
"ok": 1
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_c1_l1",
"titulo": "Conferencia sobre el lenguaje",
"ctx": "Un lingüista habla en una universidad.",
"lines": [
[
"esM",
"Se suele afirmar que las lenguas evolucionan hacia la simplificación, pero la realidad es bastante más compleja. Algunas pierden casos o conjugaciones, sí, pero otras adquieren distinciones nuevas. Lo que ocurre, más bien, es que el cambio lingüístico responde a presiones del uso cotidiano, y estas no siempre apuntan en la misma dirección. Pensemos, por ejemplo, en el español de América: conserva rasgos que en España se perdieron, como la distinción entre ciertos tiempos del pasado, y a la vez ha innovado en otros ámbitos. Quien afirme que hay variedades mejores o peores desconoce cómo funcionan las lenguas: cada variedad es un sistema coherente y completo.",
"Conferenciante"
]
],
"qs": [
{
"q": "¿Qué opinión rechaza el conferenciante?",
"ops": [
"Que las lenguas desaparecen",
"Que siempre se simplifican",
"Que no cambian",
"Que tienen demasiados verbos"
],
"ok": 1
},
{
"q": "¿A qué responde el cambio lingüístico?",
"ops": [
"A decisiones políticas",
"A presiones del uso cotidiano",
"A la escritura",
"A los diccionarios"
],
"ok": 1
},
{
"q": "¿Qué ejemplo menciona?",
"ops": [
"El español de América",
"El inglés británico",
"El latín",
"El francés"
],
"ok": 0
},
{
"q": "¿Qué dice de las variedades de una lengua?",
"ops": [
"Algunas son inferiores",
"Cada una es un sistema coherente y completo",
"Todas son iguales de fáciles",
"No existen"
],
"ok": 1
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_c1_l2",
"titulo": "Una tertulia",
"ctx": "Tres personas hablan sobre el turismo masivo.",
"lines": [
[
"esF",
"Yo creo que el turismo masivo está desfigurando las ciudades: los barrios se vacían de vecinos y se llenan de apartamentos turísticos.",
"Marta"
],
[
"esM",
"No lo niego, pero tampoco hay que demonizarlo. Para muchas ciudades es la principal fuente de ingresos, y limitarlo sin alternativas podría destruir miles de empleos.",
"Javier"
],
[
"esF",
"Nadie propone prohibirlo, Javier. Se trata de regularlo: limitar los pisos turísticos, cobrar tasas y repartir mejor los flujos en el tiempo y en el espacio.",
"Marta"
],
[
"esM",
"Vale, si se hace con cabeza. El problema es que las medidas suelen llegar tarde, cuando el daño ya está hecho.",
"Javier"
]
],
"qs": [
{
"q": "¿Qué critica Marta?",
"ops": [
"El precio de los hoteles",
"Que los barrios se vacían de vecinos",
"La falta de turistas",
"El transporte"
],
"ok": 1
},
{
"q": "¿Qué teme Javier si se limita el turismo sin alternativas?",
"ops": [
"Más contaminación",
"Pérdida de empleos",
"Más impuestos",
"Menos transporte"
],
"ok": 1
},
{
"q": "¿Qué propone Marta?",
"ops": [
"Prohibir el turismo",
"Regularlo con límites, tasas y mejor reparto",
"No hacer nada",
"Cerrar las ciudades"
],
"ok": 1
},
{
"q": "¿Qué reproche final hace Javier?",
"ops": [
"Las medidas llegan tarde",
"Las medidas son excesivas",
"Nadie está de acuerdo",
"Los turistas no pagan"
],
"ok": 0
}
]
},
{
"sec": "escritura",
"t": "write",
"tipo": "Producción",
"tarea": "A local newspaper has asked readers for articles on the following topic: «Do cities need to limit the number of tourists?» Write an article (in Spanish) presenting different viewpoints and your own conclusion.",
"palabras": "250-300",
"criterios": [
"Estructura clara",
"Matizar y contrastar ideas",
"Léxico preciso y variado",
"Subjuntivo y conectores formales",
"Conclusión argumentada"
],
"modelo": ""
},
{
"sec": "escritura",
"t": "write",
"tipo": "Coproducción",
"tarea": "You are the coordinator of a volunteer group. Write a formal letter to the town council requesting permission and funding to renovate a public park. Include objectives, schedule and benefits for the community.",
"palabras": "200-250",
"criterios": [
"Registro formal",
"Petición clara",
"Justificación y beneficios",
"Cortesía y cierre"
],
"modelo": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Monólogo",
"prep": 120,
"habla": 240,
"tarea": "Present your opinion on whether technology makes us more or less free. Structure your talk with an introduction, two arguments and a conclusion.",
"ayuda": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Debate",
"prep": 90,
"habla": 300,
"tarea": "Discuss with a colleague how companies should balance productivity and employee well-being. Negotiate and reach a joint proposal. (Claude will be your colleague.)",
"ayuda": ""
}
]
});
MODULO_ES({
"id": "es_ex_c2",
"nivel": "C2",
"examen": true,
"destreza": "examen",
"orden": 95,
"titulo": "Level mock exam C2",
"tiempos": {
"lectura": 90,
"escucha": 50,
"escritura": 120,
"oral": 30
},
"intro": "<p>Complete mock exam for level C2 with four parts: reading, listening, writing and speaking. This is our own practice exam; it is <b>not</b> an official test and does not give an official certificate. Do it in one go if you can, or part by part on different days.</p>",
"items": [
{
"sec": "lectura",
"t": "read",
"titulo": "Sobre la paradoja de la elección",
"ctx": "Read the text and answer the questions.",
"texto": "Se ha convertido casi en axioma de la economía del comportamiento que una oferta abundante no solo no beneficia al consumidor, sino que lo paraliza. La célebre prueba de las mermeladas —en la que un puesto con veinticuatro variedades vendió menos que otro que ofrecía seis— se cita como si fuera una ley natural. Con todo, los intentos posteriores de replicar el experimento han arrojado resultados dispares, y un metaanálisis reciente sugiere que el efecto, de existir, depende de factores como la familiaridad del comprador con el producto o la claridad de sus preferencias. Lejos de desmentir la intuición de fondo, ello obliga a abandonar su formulación categórica: no es la cantidad de opciones lo que abruma, sino la ausencia de criterios para discriminarlas.",
"qs": [
{
"q": "¿Cómo describe el autor la idea de la «paradoja de la elección»?",
"ops": [
"Como una ley natural comprobada",
"Como un axioma citado casi sin cuestionar",
"Como una teoría desacreditada del todo",
"Como una moda reciente"
],
"ok": 1
},
{
"q": "¿Qué ha ocurrido al replicar el experimento?",
"ops": [
"Se ha confirmado siempre",
"Los resultados han sido desiguales",
"Ha dejado de ser posible",
"Se ha demostrado falso"
],
"ok": 1
},
{
"q": "Según el metaanálisis, ¿de qué depende el efecto?",
"ops": [
"Del precio",
"De la familiaridad con el producto y la claridad de preferencias",
"Del tamaño del puesto",
"De la edad del comprador"
],
"ok": 1
},
{
"q": "¿Cuál es la conclusión del autor?",
"ops": [
"Hay que reducir siempre las opciones",
"Lo que abruma es la falta de criterios, no el número de opciones",
"El experimento es falso",
"Los consumidores no deciden"
],
"ok": 1
}
]
},
{
"sec": "lectura",
"t": "read",
"titulo": "Elogio de la lentitud",
"ctx": "Read the text and answer the questions.",
"texto": "En una época que premia la inmediatez, defender la lentitud puede parecer una extravagancia o, peor aún, una coartada para la desidia. Nada más lejos de la realidad: lo que se reivindica no es la pereza, sino la deliberación, esa disposición a dar a cada cosa el tiempo que su naturaleza exige. El buen guiso, la buena conversación y la buena prosa comparten un rasgo: no admiten atajos sin pagar un precio. Cabe objetar, y no sin razón, que la lentitud es un privilegio de quien puede permitírsela; pero también lo es, cada vez más, la capacidad de desconectar, y a nadie se le ocurre por ello renunciar a pedirla. La cuestión, en el fondo, no es cuánto se tarda, sino si lo que se hace admite ser hecho de prisa sin quedar desvirtuado.",
"qs": [
{
"q": "¿Qué defiende realmente el autor con la «lentitud»?",
"ops": [
"La pereza",
"La deliberación y dar a cada cosa su tiempo",
"El rechazo de la tecnología",
"La nostalgia del pasado"
],
"ok": 1
},
{
"q": "¿Qué tienen en común el guiso, la conversación y la prosa?",
"ops": [
"Son caros",
"No admiten atajos sin coste",
"Son difíciles de aprender",
"Son actividades sociales"
],
"ok": 1
},
{
"q": "¿Qué objeción reconoce el autor?",
"ops": [
"Que es poco práctica",
"Que la lentitud es un privilegio",
"Que nadie la practica",
"Que es contraria a la ley"
],
"ok": 1
},
{
"q": "¿Cómo responde a esa objeción?",
"ops": [
"La niega",
"Compara con la desconexión, también un privilegio que se reivindica",
"La ignora",
"Pide perdón"
],
"ok": 1
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_c2_l1",
"titulo": "Una reseña literaria",
"ctx": "Un crítico comenta una novela en la radio.",
"lines": [
[
"esM",
"Esta novela, que se presentaba como una obra de ruptura, acaba siendo, paradójicamente, una muestra de continuidad: reproduce con admirable fidelidad los tics de la narrativa realista que pretendía impugnar. No se trata de una falla de oficio, que lo hay y mucho; es más bien un problema de concepción. El autor confunde la experimentación con la acumulación de artificios, y el resultado, aunque brillante en lo formal, resulta emocionalmente inerte. Con todo, merece la pena leerla, aunque solo sea para comprobar hasta qué punto la voluntad de originalidad puede convertirse en convención.",
"Crítico"
]
],
"qs": [
{
"q": "¿Qué contradicción señala el crítico?",
"ops": [
"La novela es corta pero densa",
"Presume de ruptura y acaba siendo continuista",
"El autor es famoso pero desconocido",
"La novela es antigua y moderna"
],
"ok": 1
},
{
"q": "¿Cómo describe el problema de la novela?",
"ops": [
"Un error de oficio",
"Un problema de concepción",
"Una falta de originalidad estilística",
"Un exceso de realismo"
],
"ok": 1
},
{
"q": "¿Qué confunde el autor, según el crítico?",
"ops": [
"Experimentación con acumulación de artificios",
"Realismo con fantasía",
"Forma con contenido",
"Crítica con elogio"
],
"ok": 0
},
{
"q": "¿Cuál es su valoración final?",
"ops": [
"La desaconseja",
"Merece la pena leerla pese a todo",
"Es una obra maestra",
"Es aburrida"
],
"ok": 1
}
]
},
{
"sec": "escucha",
"t": "listen",
"id": "es_ex_c2_l2",
"titulo": "Mesa redonda sobre educación",
"ctx": "Dos profesores debaten sobre los exámenes.",
"lines": [
[
"esF",
"Los exámenes tradicionales miden la capacidad de memorizar bajo presión, no la comprensión real. Si de verdad queremos formar pensamiento crítico, tendremos que evaluar de otro modo: proyectos, debates, portfolios.",
"Profesora"
],
[
"esM",
"Concedo la crítica, pero me preocupa la objetividad. Un portfolio depende en gran medida del criterio de quien lo corrige, y en sistemas masificados esa subjetividad puede traducirse en desigualdad. Quizá lo sensato sea combinar ambos instrumentos, sin renunciar a ninguno.",
"Profesor"
],
[
"esF",
"Tal vez, siempre que el examen deje de ser el fin y pase a ser un instrumento más.",
"Profesora"
]
],
"qs": [
{
"q": "¿Qué critica la profesora de los exámenes tradicionales?",
"ops": [
"Que son caros",
"Que miden la memoria bajo presión",
"Que son demasiado largos",
"Que son injustos con los profesores"
],
"ok": 1
},
{
"q": "¿Qué teme el profesor de los portfolios?",
"ops": [
"Que sean aburridos",
"Que dependan del criterio del corrector",
"Que cuesten dinero",
"Que los alumnos no los hagan"
],
"ok": 1
},
{
"q": "¿Cuál es la propuesta del profesor?",
"ops": [
"Eliminar los exámenes",
"Combinar ambos instrumentos",
"Aprobar a todos",
"Evaluar solo con proyectos"
],
"ok": 1
},
{
"q": "¿Qué condición pone la profesora?",
"ops": [
"Que el examen sea más largo",
"Que el examen sea un instrumento más y no el fin",
"Que desaparezcan los proyectos",
"Que haya más profesores"
],
"ok": 1
}
]
},
{
"sec": "escritura",
"t": "write",
"tipo": "Producción",
"tarea": "Write a reasoned essay (in Spanish) on the following statement: «La libertad de expresión debe tener límites». Present and weigh different positions, using precise language, and take a nuanced stance.",
"palabras": "300-350",
"criterios": [
"Tesis matizada",
"Contraargumentos tratados con rigor",
"Registro y léxico precisos",
"Cohesión y estructura",
"Variedad sintáctica"
],
"modelo": ""
},
{
"sec": "escritura",
"t": "write",
"tipo": "Coproducción",
"tarea": "You are a member of a professional association. Write a report (in Spanish) for the board summarising the results of a survey on remote working, evaluating the findings and recommending three measures.",
"palabras": "250-300",
"criterios": [
"Estructura de informe",
"Síntesis y evaluación",
"Recomendaciones fundamentadas",
"Registro formal"
],
"modelo": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Monólogo",
"prep": 120,
"habla": 300,
"tarea": "Give a short talk on the role of memory in personal identity. Develop your argument with examples and anticipate possible objections.",
"ayuda": ""
},
{
"sec": "oral",
"t": "speak",
"tipo": "Debate",
"prep": 90,
"habla": 360,
"tarea": "Discuss with a colleague the ethical limits of artificial intelligence in the workplace. Defend your position, concede points where appropriate and try to reach a nuanced conclusion. (Claude will be your colleague.)",
"ayuda": ""
}
]
});
