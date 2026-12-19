import bcrypt from 'bcryptjs';
import { Activity, GameResult, GameSession, Session, User } from '../types';
import { dateKey } from '../utils/helpers';

/**
 * "Base de datos" en memoria.
 * Todo se pierde al reiniciar el servidor, tal como pide el proyecto.
 */
export const db = {
  users: [] as User[],
  sessions: new Map<string, Session>(),
  gameSessions: new Map<string, GameSession>(),
};

export const DEMO_PASSWORD = 'Demo1234';

const daysAgo = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
};

const activity = (id: string, type: Activity['type'], description: string, xp: number, coins: number, days: number): Activity => ({
  id,
  type,
  description,
  xp,
  coins,
  createdAt: daysAgo(days).toISOString(),
});

const gameResult = (id: string, gameId: GameResult['gameId'], correct: number, total: number, xp: number, days: number): GameResult => ({
  id,
  gameId,
  score: Math.round((correct / total) * 100),
  correct,
  total,
  xpEarned: xp,
  coinsEarned: correct * 2,
  durationSeconds: 90,
  playedAt: daysAgo(days).toISOString(),
});

/** Crea un usuario con valores por defecto, útil para datos demo y registros nuevos. */
export const createUserRecord = (data: Pick<User, 'id' | 'fullName' | 'username' | 'email' | 'passwordHash'> & Partial<User>): User => ({
  bio: '',
  xp: 0,
  coins: 0,
  streak: 0,
  bestStreak: 0,
  lastActiveDate: null,
  badges: [],
  completedLessons: [],
  lessonScores: {},
  gameResults: [],
  activities: [],
  missionProgress: {},
  redeemedRewards: [],
  avatar: 'bi-person-fill',
  title: 'Estudiante',
  frame: '',
  correctAnswers: 0,
  totalAnswers: 0,
  createdAt: new Date().toISOString(),
  isDemo: false,
  ...data,
});

/** Carga los usuarios de demostración. Se ejecuta una vez al iniciar el servidor. */
export const seedDemoUsers = () => {
  const hash = bcrypt.hashSync(DEMO_PASSWORD, 10);

  // Usuario principal de demostración: tiene algo de progreso para mostrar el dashboard.
  db.users.push(
    createUserRecord({
      id: 'u-demo',
      fullName: 'Estudiante Demo',
      username: 'demo',
      email: 'demo@eduquest.com',
      passwordHash: hash,
      bio: 'Me encantan las ciencias y los retos de matemáticas.',
      xp: 180,
      coins: 120,
      streak: 2,
      bestStreak: 2,
      lastActiveDate: dateKey(daysAgo(1)), // ayer: al entrar hoy la racha sube a 3
      badges: ['first-lesson', 'first-game', 'xp-100'],
      completedLessons: ['mat-1', 'cie-1'],
      // Resultados de repaso: falló una pregunta en Fracciones, así que se le recomienda repasarla.
      lessonScores: {
        'mat-1': { correct: 2, total: 3, attempts: 1, lastAttemptAt: daysAgo(2).toISOString() },
        'cie-1': { correct: 3, total: 3, attempts: 1, lastAttemptAt: daysAgo(1).toISOString() },
      },
      gameResults: [gameResult('gr-demo-1', 'quiz', 6, 8, 60, 1), gameResult('gr-demo-2', 'relampago', 5, 10, 50, 2)],
      activities: [
        activity('a-demo-1', 'register', 'Se unió a EduQuest', 0, 0, 3),
        activity('a-demo-2', 'lesson', 'Completó la lección "Fracciones: partes de un todo"', 40, 10, 2),
        activity('a-demo-3', 'game', 'Jugó Desafío relámpago (5/10)', 50, 10, 2),
        activity('a-demo-4', 'lesson', 'Completó la lección "La célula: unidad de la vida"', 40, 10, 1),
        activity('a-demo-5', 'game', 'Jugó Quiz educativo (6/8)', 60, 12, 1),
      ],
      correctAnswers: 17,
      totalAnswers: 24,
      createdAt: daysAgo(3).toISOString(),
      isDemo: true,
    }),
  );

  // Compañeros ficticios para la tabla de clasificación.
  const classmates: Array<[string, string, number, number, string[], string]> = [
    ['Valentina Ríos', 'vale_rios', 1120, 6, ['first-lesson', 'first-game', 'xp-100', 'five-missions', 'perfect-score', 'five-lessons', 'streak-3'], 'bi-rocket-takeoff'],
    ['Mateo Andrade', 'mateo.a', 760, 4, ['first-lesson', 'first-game', 'xp-100', 'five-missions', 'five-lessons'], 'bi-robot'],
    ['Camila Torres', 'cami_t', 540, 5, ['first-lesson', 'first-game', 'xp-100', 'perfect-score'], 'bi-globe-americas'],
    ['Sebastián Vera', 'sebas_v', 320, 2, ['first-lesson', 'first-game', 'xp-100'], 'bi-person-fill'],
    ['Isabella Mora', 'isa.mora', 150, 1, ['first-lesson', 'xp-100'], 'bi-person-fill'],
    ['Diego Paredes', 'diego_p', 60, 1, ['first-lesson'], 'bi-person-fill'],
  ];

  classmates.forEach(([fullName, username, xp, streak, badgeIds, avatar], index) => {
    db.users.push(
      createUserRecord({
        id: `u-seed-${index + 1}`,
        fullName,
        username,
        email: `${username.replace('.', '_')}@eduquest.demo`,
        passwordHash: hash,
        xp,
        coins: Math.round(xp / 3),
        streak,
        bestStreak: streak,
        lastActiveDate: dateKey(),
        badges: badgeIds,
        avatar,
        isDemo: true,
        createdAt: daysAgo(10).toISOString(),
      }),
    );
  });
};
