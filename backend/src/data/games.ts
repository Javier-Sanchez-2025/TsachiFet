import { Game, MemoryPair } from '../types';

/** Catálogo de los cuatro videojuegos educativos. */
export const games: Game[] = [
  {
    id: 'relampago',
    name: 'Desafío relámpago',
    description: 'Diez preguntas mezcladas de todas las materias. Avanzas a tu propio ritmo.',
    icon: 'bi-lightning-charge-fill',
    color: '#d9822b',
    timeLimitSeconds: null,
    maxXp: 120,
    howToPlay: [
      'Sin límite de tiempo: tú decides cuándo pasar a la siguiente pregunta.',
      'Si te equivocas verás la respuesta correcta y una explicación.',
      'Cada respuesta correcta suma 10 XP y si respondes todo bien obtienes 20 XP extra.',
    ],
  },
  {
    id: 'matematico',
    name: 'Reto matemático',
    description: 'Resuelve diez operaciones aleatorias paso a paso, sin prisa.',
    icon: 'bi-plus-slash-minus',
    color: '#2a7fb8',
    timeLimitSeconds: null,
    maxXp: 100,
    howToPlay: [
      'Resuelve 10 operaciones sin límite de tiempo.',
      'Si fallas, verás cómo se resuelve la operación paso a paso.',
      'Cada acierto suma 8 XP y una ronda perfecta da 20 XP extra.',
    ],
  },
  {
    id: 'memoria',
    name: 'Memoria educativa',
    description: 'Encuentra las parejas de conceptos y sus definiciones con pocos movimientos.',
    icon: 'bi-grid-3x3-gap-fill',
    color: '#8a5a9e',
    timeLimitSeconds: null,
    maxXp: 60,
    howToPlay: [
      'Voltea dos tarjetas por turno.',
      'Une cada concepto con su pareja correcta.',
      'Mientras menos movimientos uses, más XP ganas (máximo 60).',
    ],
  },
  {
    id: 'quiz',
    name: 'Quiz educativo',
    description: 'Elige una materia y pon a prueba lo aprendido con explicaciones en cada respuesta.',
    icon: 'bi-patch-question-fill',
    color: '#1f7a4d',
    timeLimitSeconds: null,
    maxXp: 105,
    howToPlay: [
      'Selecciona una materia.',
      'Responde ocho preguntas y lee la explicación de cada una.',
      'Cada acierto suma 10 XP y una puntuación perfecta da 25 XP extra.',
    ],
  },
];

/** Parejas para el juego de memoria: concepto ↔ definición o equivalente. */
export const memoryPairs: MemoryPair[] = [
  { id: 'p1', concept: 'Fotosíntesis', match: 'Las plantas producen su alimento con luz', subjectId: 'ciencias' },
  { id: 'p2', concept: 'H₂O', match: 'Agua', subjectId: 'ciencias' },
  { id: 'p3', concept: 'Mitocondria', match: 'Produce energía en la célula', subjectId: 'ciencias' },
  { id: 'p4', concept: 'π (pi)', match: '≈ 3,1416', subjectId: 'matematicas' },
  { id: 'p5', concept: 'Triángulo', match: 'Polígono de 3 lados', subjectId: 'matematicas' },
  { id: 'p6', concept: '7 × 8', match: '56', subjectId: 'matematicas' },
  { id: 'p7', concept: 'Sustantivo', match: 'Nombra personas, animales o cosas', subjectId: 'lengua' },
  { id: 'p8', concept: 'Metáfora', match: 'Comparación sin usar “como”', subjectId: 'lengua' },
  { id: 'p9', concept: '1492', match: 'Llegada de Colón a América', subjectId: 'historia' },
  { id: 'p10', concept: 'Imperio Inca', match: 'Capital en Cusco', subjectId: 'historia' },
  { id: 'p11', concept: 'Apple', match: 'Manzana', subjectId: 'ingles' },
  { id: 'p12', concept: 'Thank you', match: 'Gracias', subjectId: 'ingles' },
  { id: 'p13', concept: 'CPU', match: 'Cerebro de la computadora', subjectId: 'informatica' },
  { id: 'p14', concept: 'Algoritmo', match: 'Pasos ordenados para resolver un problema', subjectId: 'informatica' },
  { id: 'p15', concept: 'RAM', match: 'Memoria temporal de trabajo', subjectId: 'informatica' },
  { id: 'p16', concept: 'Ecuador', match: 'Divide la Tierra en dos hemisferios', subjectId: 'ciencias' },
];
