import { Lesson, ReviewQuestion } from '../types';
import { extraLessons } from './lessonsExtra';

/** Ayudante para escribir preguntas de repaso de forma compacta. */
const rq = (id: string, question: string, options: string[], correctIndex: number, explanation: string): ReviewQuestion => ({
  id,
  question,
  options,
  correctIndex,
  explanation,
});

/** Lecciones base: tres por materia. */
const baseLessons: Lesson[] = [
  // ───────────────────────── MATEMÁTICAS ─────────────────────────
  {
    id: 'mat-1',
    subjectId: 'matematicas',
    title: 'Fracciones: partes de un todo',
    summary: 'Aprende qué es una fracción, cómo simplificarla y cómo sumar fracciones.',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    xpReward: 40,
    coinReward: 10,
    sections: [
      { title: '¿Qué es una fracción?', content: 'Una fracción representa una o varias partes iguales de un todo. Se escribe a/b, donde el numerador (a) indica cuántas partes tomamos y el denominador (b) indica en cuántas partes iguales se dividió el todo.' },
      { title: 'Fracciones equivalentes y simplificación', content: 'Dos fracciones son equivalentes cuando representan la misma cantidad, por ejemplo 1/2 y 2/4. Para simplificar una fracción dividimos el numerador y el denominador entre su máximo común divisor.' },
      { title: 'Suma de fracciones', content: 'Si los denominadores son iguales, sumamos los numeradores y mantenemos el denominador. Si son distintos, primero buscamos un denominador común (normalmente el mínimo común múltiplo) y convertimos cada fracción.' },
    ],
    examples: [
      'Si una pizza tiene 8 porciones y comes 3, comiste 3/8 de la pizza.',
      '6/8 se simplifica dividiendo entre 2: 6 ÷ 2 = 3 y 8 ÷ 2 = 4, así que 6/8 = 3/4.',
      '1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2.',
    ],
    reviewQuestions: [
      rq('mat-1-q1', '¿Qué indica el denominador de una fracción?', ['Las partes que tomamos', 'Las partes iguales en que se divide el todo', 'El resultado de la división', 'El número mayor'], 1, 'El denominador (abajo) indica en cuántas partes iguales se divide el todo.'),
      rq('mat-1-q2', '¿Cuál es la forma simplificada de 10/15?', ['5/10', '2/3', '1/5', '3/2'], 1, 'El MCD de 10 y 15 es 5: 10 ÷ 5 = 2 y 15 ÷ 5 = 3.'),
      rq('mat-1-q3', '¿Cuánto es 1/4 + 2/4?', ['3/8', '3/4', '2/4', '1/2'], 1, 'Con igual denominador se suman los numeradores: 1 + 2 = 3, resultado 3/4.'),
    ],
  },
  {
    id: 'mat-2',
    subjectId: 'matematicas',
    title: 'Ecuaciones de primer grado',
    summary: 'Despeja la incógnita y resuelve ecuaciones lineales sencillas.',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    xpReward: 50,
    coinReward: 12,
    sections: [
      { title: '¿Qué es una ecuación?', content: 'Una ecuación es una igualdad que contiene al menos un valor desconocido llamado incógnita (normalmente x). Resolverla significa encontrar el valor que hace verdadera la igualdad.' },
      { title: 'Regla de oro: mantener el equilibrio', content: 'Una ecuación es como una balanza. Lo que hagas en un lado debes hacerlo en el otro: sumar, restar, multiplicar o dividir por el mismo número (distinto de cero) mantiene la igualdad.' },
      { title: 'Pasos para resolver', content: '1) Agrupa los términos con x en un lado y los números en el otro. 2) Simplifica cada lado. 3) Divide entre el coeficiente de x. 4) Comprueba sustituyendo el valor en la ecuación original.' },
    ],
    examples: [
      'x + 7 = 12 → restamos 7 en ambos lados → x = 5.',
      '3x = 21 → dividimos entre 3 → x = 7.',
      '2x + 4 = 10 → 2x = 6 → x = 3. Comprobación: 2(3) + 4 = 10 ✔.',
    ],
    reviewQuestions: [
      rq('mat-2-q1', 'Resuelve: x − 5 = 9', ['4', '14', '-4', '45'], 1, 'Sumamos 5 en ambos lados: x = 9 + 5 = 14.'),
      rq('mat-2-q2', 'Resuelve: 4x = 28', ['7', '24', '32', '112'], 0, 'Dividimos entre 4: x = 28 ÷ 4 = 7.'),
      rq('mat-2-q3', 'Resuelve: 2x + 3 = 11', ['7', '5', '4', '8'], 2, '2x = 11 − 3 = 8, entonces x = 8 ÷ 2 = 4.'),
    ],
  },
  {
    id: 'mat-3',
    subjectId: 'matematicas',
    title: 'Perímetro y área de figuras',
    summary: 'Calcula el contorno y la superficie de rectángulos, triángulos y círculos.',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'Perímetro', content: 'El perímetro es la longitud del contorno de una figura. Se obtiene sumando la medida de todos sus lados. En un círculo el perímetro se llama circunferencia y se calcula con 2πr.' },
      { title: 'Área', content: 'El área es la medida de la superficie que ocupa una figura y se expresa en unidades cuadradas. Rectángulo: base × altura. Triángulo: (base × altura) ÷ 2. Círculo: π × r².' },
    ],
    examples: [
      'Un rectángulo de 5 cm × 3 cm tiene perímetro 5 + 3 + 5 + 3 = 16 cm y área 15 cm².',
      'Un triángulo de base 6 m y altura 4 m tiene área (6 × 4) ÷ 2 = 12 m².',
      'Un círculo de radio 2 cm tiene área π × 2² ≈ 12,57 cm².',
    ],
    reviewQuestions: [
      rq('mat-3-q1', '¿Cuál es el área de un cuadrado de lado 6 cm?', ['24 cm²', '36 cm²', '12 cm²', '30 cm²'], 1, 'Área = lado × lado = 6 × 6 = 36 cm².'),
      rq('mat-3-q2', '¿Cuál es el perímetro de un rectángulo de 8 m × 2 m?', ['16 m', '10 m', '20 m', '18 m'], 2, 'Perímetro = 8 + 2 + 8 + 2 = 20 m.'),
      rq('mat-3-q3', 'Área de un triángulo de base 10 y altura 3:', ['30', '13', '15', '60'], 2, '(10 × 3) ÷ 2 = 15 unidades cuadradas.'),
    ],
  },

  // ───────────────────────── CIENCIAS NATURALES ─────────────────────────
  {
    id: 'cie-1',
    subjectId: 'ciencias',
    title: 'La célula: unidad de la vida',
    summary: 'Conoce las partes de la célula y la diferencia entre células animales y vegetales.',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    xpReward: 40,
    coinReward: 10,
    sections: [
      { title: 'Todo ser vivo está formado por células', content: 'La célula es la unidad estructural y funcional más pequeña de los seres vivos. Algunos organismos tienen una sola célula (unicelulares, como las bacterias) y otros tienen millones (pluricelulares, como los humanos).' },
      { title: 'Partes principales', content: 'Membrana celular: controla lo que entra y sale. Citoplasma: medio donde ocurren las reacciones. Núcleo: guarda el material genético (ADN). Mitocondrias: producen la energía que la célula necesita.' },
      { title: 'Célula animal vs. vegetal', content: 'La célula vegetal tiene pared celular (que le da rigidez) y cloroplastos (donde ocurre la fotosíntesis). La célula animal no tiene estas estructuras.' },
    ],
    examples: [
      'Una bacteria es un organismo unicelular.',
      'Las hojas son verdes por la clorofila que contienen los cloroplastos.',
      'Las células musculares tienen muchas mitocondrias porque necesitan mucha energía.',
    ],
    reviewQuestions: [
      rq('cie-1-q1', '¿Qué estructura guarda el ADN?', ['Membrana', 'Citoplasma', 'Núcleo', 'Pared celular'], 2, 'El núcleo contiene el material genético de la célula.'),
      rq('cie-1-q2', '¿Qué orgánulo tienen solo las células vegetales?', ['Mitocondria', 'Cloroplasto', 'Núcleo', 'Membrana'], 1, 'Los cloroplastos realizan la fotosíntesis y solo están en células vegetales.'),
      rq('cie-1-q3', '¿Qué orgánulo produce energía?', ['Mitocondria', 'Núcleo', 'Pared celular', 'Vacuola'], 0, 'Las mitocondrias transforman los nutrientes en energía utilizable.'),
    ],
  },
  {
    id: 'cie-2',
    subjectId: 'ciencias',
    title: 'Ecosistemas y cadenas alimenticias',
    summary: 'Descubre cómo se relacionan los seres vivos y cómo fluye la energía.',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    xpReward: 40,
    coinReward: 10,
    sections: [
      { title: '¿Qué es un ecosistema?', content: 'Un ecosistema es el conjunto de seres vivos (factores bióticos) y el medio físico en el que viven (factores abióticos como el agua, la luz, el suelo y la temperatura), junto con las relaciones entre ellos.' },
      { title: 'Niveles de una cadena alimenticia', content: 'Productores: plantas y algas que fabrican su alimento. Consumidores primarios: herbívoros. Consumidores secundarios y terciarios: carnívoros. Descomponedores: hongos y bacterias que reciclan la materia.' },
    ],
    examples: [
      'Pasto → conejo → zorro → águila.',
      'En el mar: fitoplancton → zooplancton → pez pequeño → atún.',
      'Los hongos descomponen hojas caídas y devuelven nutrientes al suelo.',
    ],
    reviewQuestions: [
      rq('cie-2-q1', '¿Cuál es un factor abiótico?', ['Un árbol', 'La luz solar', 'Un hongo', 'Un insecto'], 1, 'Los factores abióticos no tienen vida: luz, agua, suelo, temperatura.'),
      rq('cie-2-q2', 'En la cadena pasto → conejo → zorro, el conejo es:', ['Productor', 'Consumidor primario', 'Consumidor secundario', 'Descomponedor'], 1, 'El conejo es herbívoro: se alimenta directamente del productor.'),
      rq('cie-2-q3', '¿Qué función cumplen los descomponedores?', ['Producen oxígeno', 'Cazan herbívoros', 'Reciclan la materia orgánica', 'Fabrican azúcar con luz'], 2, 'Descomponen restos de seres vivos y devuelven nutrientes al suelo.'),
    ],
  },
  {
    id: 'cie-3',
    subjectId: 'ciencias',
    title: 'Estados de la materia',
    summary: 'Sólido, líquido y gas: propiedades y cambios de estado.',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    xpReward: 35,
    coinReward: 8,
    sections: [
      { title: 'Los tres estados más comunes', content: 'Sólido: forma y volumen definidos; sus partículas están muy unidas. Líquido: volumen definido pero adopta la forma del recipiente. Gas: no tiene forma ni volumen definidos; sus partículas se mueven libremente.' },
      { title: 'Cambios de estado', content: 'Fusión: sólido a líquido. Solidificación: líquido a sólido. Evaporación: líquido a gas. Condensación: gas a líquido. Sublimación: sólido a gas directamente.' },
    ],
    examples: [
      'El hielo se derrite (fusión) al sacarlo del congelador.',
      'El vapor del baño forma gotas en el espejo (condensación).',
      'El hielo seco pasa directamente a gas (sublimación).',
    ],
    reviewQuestions: [
      rq('cie-3-q1', '¿Cómo se llama el paso de líquido a gas?', ['Fusión', 'Evaporación', 'Condensación', 'Solidificación'], 1, 'La evaporación convierte un líquido en gas.'),
      rq('cie-3-q2', '¿Qué estado tiene volumen definido pero forma variable?', ['Sólido', 'Líquido', 'Gas', 'Plasma'], 1, 'Los líquidos conservan su volumen pero toman la forma del recipiente.'),
      rq('cie-3-q3', 'Las gotas en un vaso frío se forman por:', ['Sublimación', 'Fusión', 'Condensación', 'Evaporación'], 2, 'El vapor de agua del aire se enfría y se condensa sobre el vaso.'),
    ],
  },

  // ───────────────────────── LENGUA Y LITERATURA ─────────────────────────
  {
    id: 'len-1',
    subjectId: 'lengua',
    title: 'Categorías gramaticales',
    summary: 'Sustantivos, adjetivos, verbos y adverbios: identifica cada uno.',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    xpReward: 35,
    coinReward: 8,
    sections: [
      { title: 'Sustantivo y adjetivo', content: 'El sustantivo nombra personas, animales, lugares, objetos o ideas (perro, Quito, libertad). El adjetivo describe o califica al sustantivo (perro grande, ciudad antigua).' },
      { title: 'Verbo y adverbio', content: 'El verbo expresa acciones, estados o procesos (correr, ser, crecer). El adverbio modifica al verbo, a un adjetivo o a otro adverbio e indica modo, lugar, tiempo o cantidad (rápidamente, aquí, ayer, muy).' },
    ],
    examples: [
      '“El gato negro duerme tranquilamente”: gato (sustantivo), negro (adjetivo), duerme (verbo), tranquilamente (adverbio).',
      '“Mañana estudiaremos mucho”: mañana y mucho son adverbios.',
    ],
    reviewQuestions: [
      rq('len-1-q1', 'En “La montaña alta”, ¿qué palabra es adjetivo?', ['La', 'montaña', 'alta', 'Ninguna'], 2, '“Alta” describe a la montaña, por eso es adjetivo.'),
      rq('len-1-q2', '¿Cuál de estas palabras es un verbo?', ['Rápido', 'Cantar', 'Mesa', 'Feliz'], 1, '“Cantar” expresa una acción.'),
      rq('len-1-q3', '“Corre velozmente”: velozmente es un…', ['Sustantivo', 'Adjetivo', 'Verbo', 'Adverbio'], 3, 'Modifica al verbo indicando modo: es un adverbio.'),
    ],
  },
  {
    id: 'len-2',
    subjectId: 'lengua',
    title: 'Reglas de acentuación',
    summary: 'Palabras agudas, graves y esdrújulas: cuándo llevan tilde.',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'La sílaba tónica', content: 'Toda palabra tiene una sílaba que se pronuncia con más fuerza: la sílaba tónica. Según su posición, las palabras se clasifican en agudas, graves (llanas), esdrújulas y sobresdrújulas.' },
      { title: 'Reglas generales', content: 'Agudas (última sílaba): llevan tilde si terminan en n, s o vocal (canción, compás, café). Graves (penúltima): llevan tilde si NO terminan en n, s o vocal (árbol, lápiz). Esdrújulas y sobresdrújulas: siempre llevan tilde (música, rápidamente).' },
    ],
    examples: [
      'Agudas: reloj (sin tilde), jamás (con tilde).',
      'Graves: casa (sin tilde), azúcar (con tilde).',
      'Esdrújulas: pájaro, teléfono, matemáticas.',
    ],
    reviewQuestions: [
      rq('len-2-q1', '¿Qué tipo de palabra es “canción”?', ['Aguda', 'Grave', 'Esdrújula', 'Sobresdrújula'], 0, 'La fuerza está en la última sílaba (-ción) y termina en n, por eso lleva tilde.'),
      rq('len-2-q2', '¿Cuál está escrita correctamente?', ['Arbol', 'Árbol', 'Arból', 'Ârbol'], 1, 'Es grave terminada en l (no en n, s ni vocal), así que lleva tilde: árbol.'),
      rq('len-2-q3', 'Las palabras esdrújulas…', ['Nunca llevan tilde', 'Llevan tilde solo si terminan en vocal', 'Siempre llevan tilde', 'Llevan tilde si terminan en n'], 2, 'Todas las esdrújulas y sobresdrújulas se acentúan.'),
    ],
  },
  {
    id: 'len-3',
    subjectId: 'lengua',
    title: 'Figuras literarias',
    summary: 'Metáfora, símil, personificación e hipérbole en los textos.',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    xpReward: 40,
    coinReward: 10,
    sections: [
      { title: 'Comparaciones', content: 'El símil compara dos elementos usando un nexo como “como” o “parece” (“sus ojos brillan como estrellas”). La metáfora identifica directamente un elemento con otro sin nexo (“sus ojos son estrellas”).' },
      { title: 'Otras figuras', content: 'Personificación: atribuye cualidades humanas a objetos o animales (“el viento susurra”). Hipérbole: exagera para dar énfasis (“te lo he dicho un millón de veces”).' },
    ],
    examples: [
      'Símil: “Es fuerte como un roble”.',
      'Metáfora: “El tiempo es oro”.',
      'Personificación: “La luna nos sonríe”.',
    ],
    reviewQuestions: [
      rq('len-3-q1', '“Tus dientes son perlas” es un ejemplo de:', ['Símil', 'Metáfora', 'Hipérbole', 'Personificación'], 1, 'Identifica directamente dientes con perlas sin usar “como”.'),
      rq('len-3-q2', '“El reloj camina lento” es:', ['Personificación', 'Símil', 'Hipérbole', 'Metáfora'], 0, 'Atribuye una acción humana (caminar) a un objeto.'),
      rq('len-3-q3', '“Me muero de hambre” es una:', ['Metáfora', 'Hipérbole', 'Personificación', 'Comparación'], 1, 'Exagera el hambre para dar énfasis.'),
    ],
  },

  // ───────────────────────── HISTORIA ─────────────────────────
  {
    id: 'his-1',
    subjectId: 'historia',
    title: 'Civilizaciones antiguas de América',
    summary: 'Mayas, aztecas e incas: organización, aportes y legado.',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'Los mayas', content: 'Se desarrollaron en el sur de México y Centroamérica. Destacaron en astronomía, matemáticas (usaban el concepto de cero) y escritura jeroglífica. Construyeron ciudades como Tikal y Chichén Itzá.' },
      { title: 'Los aztecas (mexicas)', content: 'Fundaron Tenochtitlan sobre un lago en el valle de México. Su sociedad era guerrera y tributaria, y crearon chinampas: islas artificiales para cultivar.' },
      { title: 'Los incas', content: 'Su imperio, el Tahuantinsuyo, se extendió por los Andes desde el actual Ecuador hasta Chile, con capital en Cusco. Construyeron el Qhapaq Ñan (red de caminos) y usaban quipus para registrar información.' },
    ],
    examples: [
      'Machu Picchu es una ciudadela inca en Perú.',
      'El calendario maya combinaba ciclos de 260 y 365 días.',
      'Las chinampas aztecas permitían cultivar en zonas lacustres.',
    ],
    reviewQuestions: [
      rq('his-1-q1', '¿Cuál era la capital del Imperio inca?', ['Tenochtitlan', 'Cusco', 'Tikal', 'Quito'], 1, 'Cusco era el centro político y religioso del Tahuantinsuyo.'),
      rq('his-1-q2', '¿Qué civilización usó el concepto de cero?', ['Maya', 'Inca', 'Romana', 'Egipcia'], 0, 'Los mayas utilizaron el cero en su sistema numérico.'),
      rq('his-1-q3', '¿Qué eran los quipus?', ['Templos', 'Cuerdas con nudos para registrar datos', 'Armas', 'Barcos'], 1, 'Los incas registraban cantidades y datos con nudos en cuerdas.'),
    ],
  },
  {
    id: 'his-2',
    subjectId: 'historia',
    title: 'La independencia latinoamericana',
    summary: 'Causas y protagonistas de los procesos de independencia.',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'Causas', content: 'Entre las causas están el descontento de los criollos por no acceder a cargos importantes, la influencia de la Ilustración, la independencia de Estados Unidos (1776), la Revolución francesa (1789) y la invasión de Napoleón a España (1808).' },
      { title: 'Protagonistas', content: 'Simón Bolívar lideró la independencia de varios países del norte de Sudamérica. José de San Martín encabezó campañas en Argentina, Chile y Perú. Antonio José de Sucre ganó batallas decisivas como Pichincha (1822) y Ayacucho (1824).' },
    ],
    examples: [
      'El 10 de agosto de 1809 se dio en Quito el Primer Grito de Independencia.',
      'La Batalla de Pichincha (24 de mayo de 1822) selló la independencia de Quito.',
    ],
    reviewQuestions: [
      rq('his-2-q1', '¿Qué acontecimiento europeo de 1808 impulsó la independencia?', ['La Revolución industrial', 'La invasión de Napoleón a España', 'La caída de Roma', 'El Renacimiento'], 1, 'La invasión napoleónica debilitó el poder de la Corona española.'),
      rq('his-2-q2', '¿Quién ganó la Batalla de Pichincha?', ['San Martín', 'Antonio José de Sucre', 'Napoleón', 'Hidalgo'], 1, 'Sucre comandó el ejército patriota en Pichincha en 1822.'),
      rq('his-2-q3', 'Los criollos eran…', ['Indígenas', 'Hijos de españoles nacidos en América', 'Españoles nacidos en Europa', 'Comerciantes ingleses'], 1, 'Los criollos nacieron en América de padres europeos.'),
    ],
  },
  {
    id: 'his-3',
    subjectId: 'historia',
    title: 'La Revolución industrial',
    summary: 'Cómo las máquinas transformaron el trabajo y la sociedad.',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    xpReward: 50,
    coinReward: 12,
    sections: [
      { title: 'Origen', content: 'Comenzó en Gran Bretaña a mediados del siglo XVIII. Se pasó de la producción artesanal a la producción en fábricas con máquinas, impulsadas al inicio por la máquina de vapor perfeccionada por James Watt.' },
      { title: 'Consecuencias', content: 'Crecieron las ciudades (urbanización), aparecieron nuevas clases sociales como la obrera, mejoraron los transportes (ferrocarril y barco a vapor) y también surgieron problemas como largas jornadas laborales y contaminación.' },
    ],
    examples: [
      'La industria textil fue una de las primeras en mecanizarse.',
      'El ferrocarril redujo drásticamente el tiempo de los viajes.',
    ],
    reviewQuestions: [
      rq('his-3-q1', '¿En qué país comenzó la Revolución industrial?', ['Francia', 'Gran Bretaña', 'Estados Unidos', 'Alemania'], 1, 'Gran Bretaña tenía carbón, capital y colonias que favorecieron la industrialización.'),
      rq('his-3-q2', '¿Qué invento fue clave al inicio?', ['El internet', 'La máquina de vapor', 'El automóvil eléctrico', 'El teléfono móvil'], 1, 'La máquina de vapor permitió mover fábricas, trenes y barcos.'),
      rq('his-3-q3', 'Una consecuencia social fue:', ['Desaparición de las ciudades', 'Surgimiento de la clase obrera', 'Fin del comercio', 'Menos producción'], 1, 'Muchas personas pasaron a trabajar en fábricas como obreros.'),
    ],
  },

  // ───────────────────────── INGLÉS ─────────────────────────
  {
    id: 'ing-1',
    subjectId: 'ingles',
    title: 'Present Simple',
    summary: 'Habla de rutinas y hechos con el presente simple.',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    xpReward: 40,
    coinReward: 10,
    sections: [
      { title: 'Uso', content: 'El presente simple se usa para rutinas, hábitos y hechos generales: “I study every day” (Estudio todos los días), “Water boils at 100 °C” (El agua hierve a 100 °C).' },
      { title: 'Forma', content: 'Afirmativa: sujeto + verbo (con -s o -es en he/she/it). Negativa: do not / does not + verbo base. Pregunta: Do / Does + sujeto + verbo base.' },
    ],
    examples: [
      'She plays soccer on Saturdays.',
      'They don’t like spicy food.',
      'Does he speak Spanish?',
    ],
    reviewQuestions: [
      rq('ing-1-q1', 'Completa: He ___ to school by bus.', ['go', 'goes', 'going', 'gone'], 1, 'Con he/she/it se agrega -es a go: goes.'),
      rq('ing-1-q2', 'Forma negativa correcta:', ['She don’t like tea', 'She doesn’t likes tea', 'She doesn’t like tea', 'She not like tea'], 2, 'Con she se usa doesn’t + verbo base (like).'),
      rq('ing-1-q3', 'Pregunta correcta:', ['Do they play chess?', 'Does they play chess?', 'They play chess?', 'Do they plays chess?'], 0, 'Con they se usa Do + sujeto + verbo base.'),
    ],
  },
  {
    id: 'ing-2',
    subjectId: 'ingles',
    title: 'Vocabulary: school and classroom',
    summary: 'Aprende palabras clave para hablar de tu colegio en inglés.',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    xpReward: 35,
    coinReward: 8,
    sections: [
      { title: 'Objetos del aula', content: 'Notebook (cuaderno), pencil (lápiz), eraser (borrador), ruler (regla), backpack (mochila), desk (pupitre), board (pizarra).' },
      { title: 'Personas y lugares', content: 'Teacher (profesor/a), classmate (compañero/a), principal (rector/a), library (biblioteca), playground (patio), classroom (aula).' },
    ],
    examples: [
      'Can I borrow your eraser, please?',
      'My classmates are in the library.',
    ],
    reviewQuestions: [
      rq('ing-2-q1', '¿Cómo se dice “regla” en inglés?', ['Rule', 'Ruler', 'Eraser', 'Pencil'], 1, '“Ruler” es la regla para medir; “rule” significa norma.'),
      rq('ing-2-q2', '“Library” significa:', ['Librería', 'Biblioteca', 'Libro', 'Libreta'], 1, 'Es un falso amigo: library = biblioteca; librería = bookstore.'),
      rq('ing-2-q3', '“Classmate” significa:', ['Profesor', 'Aula', 'Compañero de clase', 'Materia'], 2, 'Classmate es la persona con quien compartes clase.'),
    ],
  },
  {
    id: 'ing-3',
    subjectId: 'ingles',
    title: 'Past Simple',
    summary: 'Cuenta lo que pasó usando verbos regulares e irregulares.',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    xpReward: 45,
    coinReward: 12,
    sections: [
      { title: 'Verbos regulares', content: 'Se forman agregando -ed al verbo: play → played, watch → watched, study → studied (la y cambia a i después de consonante).' },
      { title: 'Verbos irregulares y preguntas', content: 'Algunos verbos cambian por completo: go → went, eat → ate, see → saw. En negativas y preguntas se usa did + verbo base: “I didn’t go”, “Did you see it?”.' },
    ],
    examples: [
      'Yesterday I visited my grandmother.',
      'We went to the beach last summer.',
      'Did you finish your homework?',
    ],
    reviewQuestions: [
      rq('ing-3-q1', 'Pasado de “go”:', ['goed', 'went', 'gone', 'goes'], 1, '“Go” es irregular: su pasado simple es “went”.'),
      rq('ing-3-q2', 'Completa: I ___ (study) for the test.', ['studyed', 'studied', 'studing', 'studies'], 1, 'Consonante + y → ied: studied.'),
      rq('ing-3-q3', 'Pregunta correcta en pasado:', ['Did you saw the movie?', 'Did you see the movie?', 'You did see the movie?', 'Do you saw the movie?'], 1, 'Después de did el verbo va en forma base: see.'),
    ],
  },

  // ───────────────────────── INFORMÁTICA ─────────────────────────
  {
    id: 'inf-1',
    subjectId: 'informatica',
    title: 'Partes de una computadora',
    summary: 'Hardware, software y cómo trabajan juntos.',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    xpReward: 35,
    coinReward: 8,
    sections: [
      { title: 'Hardware y software', content: 'El hardware son las partes físicas (teclado, pantalla, procesador). El software son los programas e instrucciones (sistema operativo, navegador, juegos).' },
      { title: 'Componentes clave', content: 'CPU: procesa las instrucciones. Memoria RAM: guarda temporalmente los datos en uso y se borra al apagar. Almacenamiento (SSD/HDD): guarda los archivos de forma permanente. Dispositivos de entrada (teclado, ratón) y de salida (monitor, parlantes).' },
    ],
    examples: [
      'Más RAM permite tener más programas abiertos a la vez.',
      'Un SSD arranca el sistema más rápido que un disco duro tradicional.',
    ],
    reviewQuestions: [
      rq('inf-1-q1', '¿Cuál es un ejemplo de software?', ['Monitor', 'Navegador web', 'Teclado', 'Procesador'], 1, 'El navegador es un programa; los demás son hardware.'),
      rq('inf-1-q2', '¿Qué memoria se borra al apagar el equipo?', ['SSD', 'Disco duro', 'RAM', 'Memoria USB'], 2, 'La RAM es volátil: pierde sus datos sin energía.'),
      rq('inf-1-q3', 'El ratón es un dispositivo de…', ['Salida', 'Entrada', 'Almacenamiento', 'Procesamiento'], 1, 'Permite introducir información a la computadora.'),
    ],
  },
  {
    id: 'inf-2',
    subjectId: 'informatica',
    title: 'Algoritmos y pensamiento computacional',
    summary: 'Diseña pasos claros para resolver problemas, como un programador.',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    xpReward: 50,
    coinReward: 12,
    sections: [
      { title: '¿Qué es un algoritmo?', content: 'Un algoritmo es una secuencia finita y ordenada de pasos para resolver un problema. Debe ser preciso (sin ambigüedades), definido (mismo resultado con los mismos datos) y finito (debe terminar).' },
      { title: 'Estructuras básicas', content: 'Secuencia: pasos uno tras otro. Condición (si… entonces…): decide qué camino seguir. Repetición (mientras / para): repite pasos varias veces. Con estas tres estructuras se puede construir cualquier programa.' },
    ],
    examples: [
      'Receta de cocina: una secuencia de pasos ordenados.',
      'SI llueve ENTONCES llevo paraguas, SI NO llevo gorra.',
      'PARA cada estudiante de la lista: mostrar su nota.',
    ],
    reviewQuestions: [
      rq('inf-2-q1', 'Un algoritmo debe ser:', ['Infinito', 'Ambiguo', 'Finito y ordenado', 'Aleatorio'], 2, 'Un algoritmo siempre termina y sus pasos tienen un orden claro.'),
      rq('inf-2-q2', '“SI la nota ≥ 7 ENTONCES aprobado” es una estructura de…', ['Secuencia', 'Condición', 'Repetición', 'Variable'], 1, 'Evalúa una condición para decidir el camino.'),
      rq('inf-2-q3', '¿Qué estructura usarías para mostrar 100 nombres?', ['Condición', 'Repetición', 'Ninguna', 'Secuencia de 1 paso'], 1, 'Un ciclo repite la misma instrucción para cada elemento.'),
    ],
  },
  {
    id: 'inf-3',
    subjectId: 'informatica',
    title: 'Seguridad y ciudadanía digital',
    summary: 'Protege tus cuentas y actúa con responsabilidad en internet.',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    xpReward: 40,
    coinReward: 10,
    sections: [
      { title: 'Contraseñas seguras', content: 'Una buena contraseña es larga (12 caracteres o más), combina letras, números y símbolos, y no contiene datos personales. No la compartas y usa una distinta para cada servicio.' },
      { title: 'Riesgos comunes', content: 'Phishing: mensajes falsos que intentan robar tus datos. Desconfía de enlaces urgentes o premios inesperados. Piensa antes de publicar: lo que subes a internet puede quedarse para siempre.' },
    ],
    examples: [
      'Mala contraseña: 123456. Mejor: frase larga con símbolos como “Luna+Mango7!Rio”.',
      'Un correo que dice “tu cuenta será cerrada, haz clic aquí” puede ser phishing.',
    ],
    reviewQuestions: [
      rq('inf-3-q1', '¿Cuál es la contraseña más segura?', ['123456', 'MiNombre2010', 'Luna+Mango7!Rio', 'password'], 2, 'Es larga, mezcla tipos de caracteres y no usa datos personales.'),
      rq('inf-3-q2', 'El phishing es…', ['Un antivirus', 'Un engaño para robar datos', 'Un juego en línea', 'Un tipo de cable'], 1, 'Busca engañarte para que entregues información privada.'),
      rq('inf-3-q3', '¿Qué debes hacer con tus contraseñas?', ['Compartirlas con amigos', 'Usar la misma en todo', 'Usar una distinta para cada servicio', 'Publicarlas'], 2, 'Si una se filtra, las demás cuentas siguen protegidas.'),
    ],
  },
];

/** Todas las lecciones (base + adicionales): cinco por materia. */
export const lessons: Lesson[] = [...baseLessons, ...extraLessons];
