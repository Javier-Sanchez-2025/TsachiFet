import { Subject } from '../types';

/** Las seis materias de la biblioteca educativa. */
export const subjects: Subject[] = [
  {
    id: 'matematicas',
    name: 'Matemáticas',
    icon: 'bi-calculator',
    color: '#2a7fb8',
    description: 'Domina fracciones, ecuaciones y geometría resolviendo problemas paso a paso.',
    difficulty: 'Intermedio',
    estimatedMinutes: 45,
  },
  {
    id: 'ciencias',
    name: 'Ciencias Naturales',
    icon: 'bi-flower1',
    color: '#2f8f5b',
    description: 'Descubre cómo funcionan las células, los ecosistemas y la materia que nos rodea.',
    difficulty: 'Básico',
    estimatedMinutes: 40,
  },
  {
    id: 'lengua',
    name: 'Lengua y Literatura',
    icon: 'bi-book',
    color: '#d9822b',
    description: 'Mejora tu escritura, ortografía y comprensión de textos literarios.',
    difficulty: 'Básico',
    estimatedMinutes: 35,
  },
  {
    id: 'historia',
    name: 'Historia',
    icon: 'bi-hourglass-split',
    color: '#b5523b',
    description: 'Viaja por las civilizaciones antiguas, la independencia y el mundo moderno.',
    difficulty: 'Intermedio',
    estimatedMinutes: 40,
  },
  {
    id: 'ingles',
    name: 'Inglés',
    icon: 'bi-translate',
    color: '#8a5a9e',
    description: 'Practica vocabulario, gramática y frases útiles para comunicarte en inglés.',
    difficulty: 'Básico',
    estimatedMinutes: 35,
  },
  {
    id: 'informatica',
    name: 'Informática',
    icon: 'bi-cpu',
    color: '#2a8c8c',
    description: 'Aprende cómo funciona una computadora, los algoritmos y la seguridad digital.',
    difficulty: 'Avanzado',
    estimatedMinutes: 45,
  },
];
