import { Lesson, ReviewQuestion } from '../types';

/** Ayudante para escribir preguntas de repaso de forma compacta. */
const rq = (id: string, question: string, options: string[], correctIndex: number, explanation: string): ReviewQuestion => ({
  id,
  question,
  options,
  correctIndex,
  explanation,
});

/** Lecciones adicionales: dos más por materia. */
export const extraLessons: Lesson[] = [
  // ───────────────────────── MATEMÁTICAS ─────────────────────────
  {
    id: 'mat-4',
    subjectId: 'matematicas',
    title: 'Porcentajes en la vida diaria',
    summary: 'Calcula descuentos, aumentos y proporciones con porcentajes.',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    xpReward: 40,
    coinReward: 10,
    sections: [
      { title: '¿Qué es un porcentaje?', content: 'Un porcentaje es una fracción con denominador 100. El símbolo % significa "de cada cien". Por ejemplo, 25% equivale a 25/100, es decir, 0,25 o un cuarto.' },
      { title: 'Calcular el porcentaje de una cantidad', content: 'Para calcular el p% de una cantidad, multiplica la cantidad por p y divide entre 100. Otra forma es convertir el porcentaje a decimal (p ÷ 100) y multiplicar.' },
      { title: 'Descuentos y aumentos', content: 'En un descuento restas el porcentaje calculado al precio original. En un aumento lo sumas. Truco rápido: un descuento del 20% equivale a pagar el 80% del precio (precio × 0,8).' },
    ],
    examples: [
      '20% de 150 = 150 × 20 ÷ 100 = 30.',
      'Unos zapatos de $40 con 25% de descuento: 40 × 0,25 = 10 → pagas $30.',
      'Si un precio de $50 sube un 10%: 50 × 0,10 = 5 → nuevo precio $55.',
    ],
    reviewQuestions: [
      rq('mat-4-q1', '¿Cuánto es el 10% de 80?', ['8', '10', '0,8', '18'], 0, 'El 10% es dividir entre 10: 80 ÷ 10 = 8.'),
      rq('mat-4-q2', 'Una camiseta de $20 tiene 50% de descuento. ¿Cuánto pagas?', ['$15', '$10', '$5', '$12'], 1, 'El 50% de 20 es 10. Se resta: 20 − 10 = $10.'),
      rq('mat-4-q3', '¿A qué fracción equivale el 75%?', ['1/4', '3/4', '7/5', '1/75'], 1, '75% = 75/100, que simplificado (÷25) es 3/4.'),
    ],
  },
  {
    id: 'mat-5',
    subjectId: 'matematicas',
    title: 'Números enteros y operaciones con signos',
    summary: 'Suma, resta y multiplica números positivos y negativos.',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'Los números enteros', content: 'Los números enteros incluyen los positivos (1, 2, 3...), los negativos (−1, −2, −3...) y el cero. Se usan para representar temperaturas bajo cero, deudas o pisos bajo tierra.' },
      { title: 'Suma y resta', content: 'Si los signos son iguales, se suman los valores y se conserva el signo: (−3) + (−4) = −7. Si los signos son distintos, se restan los valores y se pone el signo del número con mayor valor absoluto: (−8) + 5 = −3. Restar un número es sumar su opuesto: 4 − (−2) = 4 + 2 = 6.' },
      { title: 'Ley de los signos', content: 'Al multiplicar o dividir: signos iguales dan resultado positivo (+ × + = +, − × − = +) y signos distintos dan resultado negativo (+ × − = −).' },
    ],
    examples: [
      'La temperatura es −2 °C y sube 5 grados: −2 + 5 = 3 °C.',
      '(−6) × (−3) = 18, porque signos iguales dan positivo.',
      '(−20) ÷ 4 = −5, porque signos distintos dan negativo.',
    ],
    reviewQuestions: [
      rq('mat-5-q1', '¿Cuánto es (−5) + (−3)?', ['−8', '8', '−2', '2'], 0, 'Signos iguales: se suman 5 + 3 = 8 y se conserva el signo negativo.'),
      rq('mat-5-q2', '¿Cuánto es (−4) × 6?', ['24', '−24', '−10', '2'], 1, 'Signos distintos dan negativo: 4 × 6 = 24 → −24.'),
      rq('mat-5-q3', '¿Cuánto es 7 − (−3)?', ['4', '−10', '10', '−4'], 2, 'Restar un negativo es sumar: 7 + 3 = 10.'),
    ],
  },

  // ───────────────────────── CIENCIAS NATURALES ─────────────────────────
  {
    id: 'cie-4',
    subjectId: 'ciencias',
    title: 'El sistema solar',
    summary: 'El Sol, los ocho planetas y otros cuerpos que nos rodean.',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    xpReward: 40,
    coinReward: 10,
    sections: [
      { title: 'El Sol', content: 'El Sol es una estrella situada en el centro del sistema solar. Su gravedad mantiene a los planetas en órbita y su energía hace posible la vida en la Tierra.' },
      { title: 'Planetas interiores y exteriores', content: 'Los planetas interiores son rocosos: Mercurio, Venus, Tierra y Marte. Los exteriores son gigantes gaseosos o helados: Júpiter, Saturno, Urano y Neptuno. Entre Marte y Júpiter está el cinturón de asteroides.' },
      { title: 'Movimientos de la Tierra', content: 'La rotación es el giro de la Tierra sobre su eje y dura unas 24 horas: produce el día y la noche. La traslación es el recorrido alrededor del Sol, dura unos 365 días y, junto con la inclinación del eje, produce las estaciones.' },
    ],
    examples: [
      'Júpiter es el planeta más grande; en él cabrían más de mil Tierras.',
      'Venus es el planeta más caliente por su atmósfera densa que atrapa el calor.',
      'Un año bisiesto tiene 366 días para compensar las horas extra de la traslación.',
    ],
    reviewQuestions: [
      rq('cie-4-q1', '¿Qué movimiento de la Tierra produce el día y la noche?', ['Traslación', 'Rotación', 'Órbita lunar', 'Precesión'], 1, 'La rotación es el giro sobre su eje y dura unas 24 horas.'),
      rq('cie-4-q2', '¿Cuál de estos es un planeta rocoso?', ['Júpiter', 'Saturno', 'Marte', 'Neptuno'], 2, 'Marte es uno de los cuatro planetas interiores, que son rocosos.'),
      rq('cie-4-q3', '¿Qué hay entre Marte y Júpiter?', ['El cinturón de asteroides', 'La Luna', 'Otro sol', 'Nada'], 0, 'Allí se encuentra el cinturón principal de asteroides.'),
    ],
  },
  {
    id: 'cie-5',
    subjectId: 'ciencias',
    title: 'El cuerpo humano: sistemas principales',
    summary: 'Cómo trabajan juntos el sistema digestivo, respiratorio y circulatorio.',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'Sistema digestivo', content: 'Transforma los alimentos en nutrientes. El recorrido es: boca, esófago, estómago, intestino delgado (donde se absorben la mayoría de nutrientes) e intestino grueso (donde se absorbe agua).' },
      { title: 'Sistema respiratorio', content: 'Lleva oxígeno a la sangre y elimina dióxido de carbono. El aire entra por la nariz, pasa por la tráquea y los bronquios hasta los alvéolos de los pulmones, donde ocurre el intercambio de gases.' },
      { title: 'Sistema circulatorio', content: 'El corazón bombea la sangre a través de arterias, venas y capilares. La sangre transporta oxígeno y nutrientes a todas las células y recoge los desechos.' },
    ],
    examples: [
      'Al hacer ejercicio respiras más rápido y tu corazón late más fuerte para llevar más oxígeno a los músculos.',
      'El intestino delgado de un adulto mide alrededor de 6 metros.',
    ],
    reviewQuestions: [
      rq('cie-5-q1', '¿Dónde se absorben la mayoría de los nutrientes?', ['Estómago', 'Intestino delgado', 'Esófago', 'Intestino grueso'], 1, 'Las paredes del intestino delgado absorben los nutrientes y los pasan a la sangre.'),
      rq('cie-5-q2', '¿En qué parte de los pulmones ocurre el intercambio de gases?', ['Tráquea', 'Bronquios', 'Alvéolos', 'Laringe'], 2, 'Los alvéolos son pequeños sacos rodeados de capilares donde pasa el oxígeno a la sangre.'),
      rq('cie-5-q3', '¿Qué órgano bombea la sangre?', ['Pulmón', 'Corazón', 'Hígado', 'Riñón'], 1, 'El corazón es un músculo que impulsa la sangre por todo el cuerpo.'),
    ],
  },

  // ───────────────────────── LENGUA Y LITERATURA ─────────────────────────
  {
    id: 'len-4',
    subjectId: 'lengua',
    title: 'Signos de puntuación',
    summary: 'Usa correctamente la coma, el punto y los signos de interrogación.',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    xpReward: 40,
    coinReward: 10,
    sections: [
      { title: 'La coma y el punto', content: 'La coma (,) indica una pausa breve: separa elementos de una lista, encierra aclaraciones y va después de un vocativo ("Ana, ven"). El punto (.) marca el final de una oración. El punto y aparte cierra un párrafo.' },
      { title: 'Interrogación y exclamación', content: 'En español, las preguntas y exclamaciones llevan signo de apertura y de cierre: ¿Cómo estás? ¡Qué alegría! Olvidar el signo de apertura es un error muy común por influencia del inglés.' },
      { title: 'Los dos puntos', content: 'Los dos puntos (:) anuncian lo que sigue: una enumeración, una cita o una explicación. Ejemplo: "Necesito tres cosas: lápiz, cuaderno y borrador".' },
    ],
    examples: [
      'Compré manzanas, peras, uvas y fresas.',
      'Mi hermano, que vive en Quito, llega mañana.',
      '¿Vienes a la fiesta? ¡Claro que sí!',
    ],
    reviewQuestions: [
      rq('len-4-q1', '¿Cuál oración está bien puntuada?', ['Como te llamas?', '¿Como te llamas', '¿Cómo te llamas?', 'Cómo te llamas?'], 2, 'Lleva signo de apertura y cierre, y "cómo" lleva tilde por ser interrogativo.'),
      rq('len-4-q2', '¿Para qué sirve la coma en "Luis, cierra la puerta"?', ['Separa una lista', 'Separa el vocativo', 'Termina la oración', 'Anuncia una cita'], 1, '"Luis" es a quien se habla (vocativo) y se separa con coma.'),
      rq('len-4-q3', '¿Qué signo anuncia una enumeración?', ['Punto', 'Dos puntos', 'Coma', 'Comillas'], 1, 'Los dos puntos introducen lo que viene a continuación, como una lista.'),
    ],
  },
  {
    id: 'len-5',
    subjectId: 'lengua',
    title: 'Tipos de textos',
    summary: 'Distingue textos narrativos, descriptivos, expositivos y argumentativos.',
    difficulty: 'Intermedio',
    estimatedMinutes: 13,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'Narrativo y descriptivo', content: 'El texto narrativo cuenta hechos reales o imaginarios que les ocurren a personajes en un tiempo y lugar (cuentos, novelas, noticias). El descriptivo explica cómo es algo o alguien usando muchos adjetivos (una guía turística, un retrato).' },
      { title: 'Expositivo y argumentativo', content: 'El texto expositivo informa o explica un tema de forma objetiva (un libro de ciencias, una enciclopedia). El argumentativo defiende una opinión con razones para convencer al lector (un artículo de opinión, un debate).' },
    ],
    examples: [
      'Narrativo: "Había una vez un dragón que temía al fuego...".',
      'Expositivo: "Las abejas polinizan las flores al transportar polen...".',
      'Argumentativo: "Deberíamos reciclar porque reduce la contaminación y ahorra recursos".',
    ],
    reviewQuestions: [
      rq('len-5-q1', 'Un artículo que intenta convencerte de usar bicicleta es…', ['Narrativo', 'Descriptivo', 'Argumentativo', 'Instructivo'], 2, 'Defiende una opinión con razones: es argumentativo.'),
      rq('len-5-q2', 'Una enciclopedia contiene principalmente textos…', ['Expositivos', 'Narrativos', 'Poéticos', 'Argumentativos'], 0, 'Informa de forma objetiva sobre temas: es expositiva.'),
      rq('len-5-q3', '¿Qué tipo de texto usa muchos adjetivos para mostrar cómo es algo?', ['Argumentativo', 'Descriptivo', 'Expositivo', 'Narrativo'], 1, 'El texto descriptivo pinta con palabras las características de algo o alguien.'),
    ],
  },

  // ───────────────────────── HISTORIA ─────────────────────────
  {
    id: 'his-4',
    subjectId: 'historia',
    title: 'Grecia y Roma antiguas',
    summary: 'Democracia, filosofía, derecho y el legado de dos grandes civilizaciones.',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'La antigua Grecia', content: 'Grecia estaba formada por ciudades-estado (polis) como Atenas y Esparta. En Atenas nació la democracia, donde los ciudadanos votaban las leyes. Filósofos como Sócrates, Platón y Aristóteles sentaron las bases del pensamiento occidental, y allí nacieron los Juegos Olímpicos.' },
      { title: 'Roma: de república a imperio', content: 'Roma comenzó como una monarquía, luego fue república (gobernada por el Senado y cónsules) y finalmente un imperio que dominó todo el Mediterráneo. Su legado incluye el derecho romano, el latín (origen del español) y obras como acueductos y calzadas.' },
    ],
    examples: [
      'La palabra "democracia" viene del griego: demos (pueblo) y kratos (poder).',
      'El español, el italiano y el francés derivan del latín, la lengua de Roma.',
    ],
    reviewQuestions: [
      rq('his-4-q1', '¿En qué ciudad griega nació la democracia?', ['Esparta', 'Atenas', 'Roma', 'Troya'], 1, 'Atenas desarrolló un sistema en el que los ciudadanos votaban las leyes.'),
      rq('his-4-q2', '¿De qué lengua deriva el español?', ['Griego', 'Latín', 'Árabe', 'Inglés'], 1, 'El español es una lengua romance: viene del latín que hablaban los romanos.'),
      rq('his-4-q3', '¿Qué construían los romanos para llevar agua a las ciudades?', ['Pirámides', 'Acueductos', 'Castillos', 'Molinos'], 1, 'Los acueductos transportaban agua desde manantiales lejanos.'),
    ],
  },
  {
    id: 'his-5',
    subjectId: 'historia',
    title: 'Historia del Ecuador: de la colonia a la república',
    summary: 'Los grandes momentos que formaron el Ecuador actual.',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'La Real Audiencia de Quito', content: 'Durante la colonia española, el territorio del actual Ecuador fue la Real Audiencia de Quito. En esa época se desarrolló la Escuela Quiteña de arte, famosa por sus esculturas y pinturas religiosas.' },
      { title: 'Independencia', content: 'El 10 de agosto de 1809 se produjo el Primer Grito de Independencia en Quito. Guayaquil se independizó el 9 de octubre de 1820 y la Batalla de Pichincha, el 24 de mayo de 1822, selló la independencia. Luego el territorio formó parte de la Gran Colombia.' },
      { title: 'Nace la república', content: 'En 1830 Ecuador se separó de la Gran Colombia y se convirtió en un estado independiente. Su primer presidente fue Juan José Flores.' },
    ],
    examples: [
      'Bernardo de Legarda y Caspicara fueron artistas destacados de la Escuela Quiteña.',
      'El 24 de mayo se conmemora la Batalla de Pichincha.',
    ],
    reviewQuestions: [
      rq('his-5-q1', '¿En qué año se separó Ecuador de la Gran Colombia?', ['1809', '1822', '1830', '1900'], 2, 'En 1830 Ecuador se constituyó como estado independiente.'),
      rq('his-5-q2', '¿Qué ocurrió el 10 de agosto de 1809?', ['La Batalla de Pichincha', 'El Primer Grito de Independencia', 'La llegada de Colón', 'La fundación de Guayaquil'], 1, 'En Quito se formó una junta de gobierno: el Primer Grito de Independencia.'),
      rq('his-5-q3', '¿Cómo se llamaba el territorio durante la colonia?', ['Virreinato de México', 'Real Audiencia de Quito', 'Tahuantinsuyo', 'Gran Colombia'], 1, 'Era la Real Audiencia de Quito, dependiente de la Corona española.'),
    ],
  },

  // ───────────────────────── INGLÉS ─────────────────────────
  {
    id: 'ing-4',
    subjectId: 'ingles',
    title: 'Present Continuous',
    summary: 'Habla de lo que está pasando en este momento.',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    xpReward: 40,
    coinReward: 10,
    sections: [
      { title: 'Uso', content: 'El presente continuo describe acciones que ocurren ahora mismo o en un periodo actual: "I am reading" (Estoy leyendo), "She is studying for an exam" (Está estudiando para un examen).' },
      { title: 'Forma', content: 'Sujeto + am/is/are + verbo con -ing. I am, he/she/it is, you/we/they are. Negativa: añade "not" (I am not playing). Pregunta: invierte el orden (Are you listening?).' },
      { title: 'Reglas del -ing', content: 'La mayoría solo añade -ing (play → playing). Si termina en -e, se quita la e (write → writing). Si es corto y termina en consonante-vocal-consonante, se duplica la última letra (run → running, swim → swimming).' },
    ],
    examples: ['They are playing soccer right now.', 'He isn’t watching TV.', 'What are you doing?'],
    reviewQuestions: [
      rq('ing-4-q1', 'Completa: She ___ a book now.', ['read', 'is reading', 'are reading', 'reading'], 1, 'Con she se usa "is" + verbo con -ing.'),
      rq('ing-4-q2', '¿Cuál es la forma -ing de "swim"?', ['swiming', 'swimming', 'swimeing', 'swims'], 1, 'Termina en consonante-vocal-consonante: se duplica la m.'),
      rq('ing-4-q3', 'Pregunta correcta:', ['Are they cooking?', 'They are cooking?', 'Is they cooking?', 'Do they cooking?'], 0, 'En preguntas se coloca primero el verbo "to be": Are they...?'),
    ],
  },
  {
    id: 'ing-5',
    subjectId: 'ingles',
    title: 'Expresiones útiles para conversar',
    summary: 'Saludos, presentaciones y frases para pedir ayuda en inglés.',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    xpReward: 35,
    coinReward: 8,
    sections: [
      { title: 'Saludos y presentaciones', content: 'Hello / Hi (Hola). Good morning (Buenos días). Nice to meet you (Mucho gusto). My name is... (Me llamo...). How are you? — I’m fine, thanks (¿Cómo estás? — Bien, gracias).' },
      { title: 'Pedir ayuda y aclarar', content: 'Excuse me (Disculpe). Can you help me, please? (¿Puede ayudarme, por favor?). Could you repeat that? (¿Podría repetirlo?). How do you say ... in English? (¿Cómo se dice ... en inglés?). I don’t understand (No entiendo).' },
    ],
    examples: ['— Hi! My name is Carla. Nice to meet you.', '— Excuse me, where is the library?', '— How do you say "lápiz" in English? — Pencil.'],
    reviewQuestions: [
      rq('ing-5-q1', '¿Qué significa "Nice to meet you"?', ['Hasta luego', 'Mucho gusto', 'Buenas noches', 'Lo siento'], 1, 'Se dice al conocer a alguien por primera vez.'),
      rq('ing-5-q2', '¿Cómo pides que repitan algo?', ['Could you repeat that?', 'Good morning', 'See you later', 'I’m fine'], 0, '"Could you repeat that?" es una forma educada de pedir que lo digan otra vez.'),
      rq('ing-5-q3', '"I don’t understand" significa…', ['No sé nadar', 'No entiendo', 'No quiero', 'No tengo'], 1, 'Sirve para avisar que algo no quedó claro.'),
    ],
  },

  // ───────────────────────── INFORMÁTICA ─────────────────────────
  {
    id: 'inf-4',
    subjectId: 'informatica',
    title: 'Internet y cómo funciona la web',
    summary: 'Redes, direcciones web, navegadores y servidores.',
    difficulty: 'Intermedio',
    estimatedMinutes: 13,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'Internet y la web no son lo mismo', content: 'Internet es la red mundial que conecta millones de computadoras. La World Wide Web (web) es uno de los servicios que funcionan sobre internet: el conjunto de páginas que visitas con un navegador. El correo y las videollamadas también usan internet.' },
      { title: 'Cliente y servidor', content: 'Cuando escribes una dirección (URL), tu navegador, que es el cliente, le pide la página a un servidor. El servidor responde enviando archivos HTML, CSS e imágenes, y el navegador los muestra. Así funciona también EduQuest: el frontend pide datos al backend.' },
      { title: 'Direcciones IP y dominios', content: 'Cada dispositivo conectado tiene una dirección IP (por ejemplo 192.168.1.10). Como los números son difíciles de recordar, usamos nombres de dominio (como ejemplo.com) que el sistema DNS traduce a direcciones IP.' },
    ],
    examples: ['https://www.ejemplo.com/inicio → protocolo (https), dominio (ejemplo.com) y ruta (/inicio).', 'El candado junto a la dirección indica que la conexión usa HTTPS y está cifrada.'],
    reviewQuestions: [
      rq('inf-4-q1', '¿Qué hace el DNS?', ['Cifra contraseñas', 'Traduce dominios a direcciones IP', 'Crea páginas web', 'Elimina virus'], 1, 'El DNS es como una agenda: convierte nombres en direcciones IP.'),
      rq('inf-4-q2', 'En la web, el navegador actúa como…', ['Servidor', 'Cliente', 'Router', 'Base de datos'], 1, 'El navegador pide las páginas (cliente) y el servidor las entrega.'),
      rq('inf-4-q3', '¿Qué indica HTTPS?', ['Conexión cifrada', 'Página sin imágenes', 'Internet lento', 'Sitio sin dominio'], 0, 'La "S" significa seguro: los datos viajan cifrados.'),
    ],
  },
  {
    id: 'inf-5',
    subjectId: 'informatica',
    title: 'Introducción a la programación',
    summary: 'Variables, condiciones y ciclos con ejemplos en pseudocódigo.',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    xpReward: 50,
    coinReward: 12,
    sections: [
      { title: 'Variables', content: 'Una variable es un espacio con nombre donde un programa guarda un dato que puede cambiar. Por ejemplo: puntos = 0. Luego puntos = puntos + 10 actualiza su valor a 10. Los datos pueden ser números, textos o valores verdadero/falso.' },
      { title: 'Condiciones', content: 'Las condiciones permiten que el programa tome decisiones. SI puntos >= 100 ENTONCES mostrar "¡Subiste de nivel!". Se usan operadores de comparación como >, <, == (igual) y != (distinto).' },
      { title: 'Ciclos', content: 'Un ciclo repite instrucciones. PARA i DESDE 1 HASTA 5: mostrar i imprime 1, 2, 3, 4, 5. MIENTRAS vidas > 0: seguir jugando. Hay que cuidar que el ciclo termine, o el programa se quedará repitiendo para siempre.' },
    ],
    examples: ['nombre = "Ana"; mostrar "Hola, " + nombre → Hola, Ana', 'SI nota >= 7 ENTONCES "Aprobado" SI NO "Repasa la lección"', 'total = 0; PARA cada precio EN lista: total = total + precio'],
    reviewQuestions: [
      rq('inf-5-q1', 'Si x = 5 y luego x = x + 3, ¿cuánto vale x?', ['5', '3', '8', '53'], 2, 'Se toma el valor actual (5) y se le suma 3: x pasa a valer 8.'),
      rq('inf-5-q2', '¿Qué estructura permite tomar decisiones?', ['Variable', 'Condición', 'Ciclo', 'Comentario'], 1, 'Las condiciones (SI... ENTONCES...) eligen qué camino seguir.'),
      rq('inf-5-q3', '¿Cuántas veces se repite "PARA i DESDE 1 HASTA 4"?', ['3', '4', '5', '1'], 1, 'i toma los valores 1, 2, 3 y 4: son cuatro repeticiones.'),
    ],
  },
];
