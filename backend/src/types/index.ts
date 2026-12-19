/**
 * Tipos compartidos del backend de EduQuest.
 * Todos los datos viven en memoria (arrays y objetos), no hay base de datos.
 */

export type Difficulty = 'Básico' | 'Intermedio' | 'Avanzado';

export type SubjectId =
  | 'matematicas'
  | 'ciencias'
  | 'lengua'
  | 'historia'
  | 'ingles'
  | 'informatica';

export interface Subject {
  id: SubjectId;
  name: string;
  icon: string; // Clase de Bootstrap Icons, por ejemplo "bi-calculator"
  color: string; // Color de acento en hexadecimal
  description: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
}

export interface LessonSection {
  title: string;
  content: string;
}

export interface ReviewQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  title: string;
  summary: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  xpReward: number;
  coinReward: number;
  sections: LessonSection[];
  examples: string[];
  reviewQuestions: ReviewQuestion[];
}

/** Pregunta del banco usado por "Desafío relámpago" y "Quiz educativo". */
export interface BankQuestion {
  id: string;
  subjectId: SubjectId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type GameId = 'relampago' | 'matematico' | 'memoria' | 'quiz';

export interface Game {
  id: GameId;
  name: string;
  description: string;
  icon: string;
  color: string;
  timeLimitSeconds: number | null;
  maxXp: number;
  howToPlay: string[];
}

export interface MemoryPair {
  id: string;
  concept: string;
  match: string;
  subjectId: SubjectId;
}

/** Pregunta tal como se envía a un juego (con la respuesta para dar retroalimentación inmediata). */
export interface GameQuestion {
  id: string;
  subjectId?: SubjectId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/** Sesión de juego en memoria: permite calificar en el servidor y evitar envíos duplicados. */
export interface GameSession {
  id: string;
  gameId: GameId;
  userId: string;
  subjectId?: SubjectId;
  questions: GameQuestion[];
  pairs: MemoryPair[];
  createdAt: number;
  submitted: boolean;
}

export interface GameResult {
  id: string;
  gameId: GameId;
  score: number;
  correct: number;
  total: number;
  xpEarned: number;
  coinsEarned: number;
  durationSeconds: number;
  moves?: number;
  subjectId?: SubjectId;
  playedAt: string;
}

export type MissionPeriod = 'diaria' | 'semanal';

/** Métrica que hace avanzar una misión. */
export type MissionMetric =
  | 'lessons_completed'
  | 'correct_answers'
  | 'games_played'
  | 'xp_earned'
  | 'perfect_games'
  | 'memory_completed';

export interface Mission {
  id: string;
  name: string;
  description: string;
  period: MissionPeriod;
  metric: MissionMetric;
  goal: number;
  xpReward: number;
  coinReward: number;
  icon: string;
}

export interface MissionProgress {
  progress: number;
  completedAt: string | null;
  claimedAt: string | null;
}

export type RewardType = 'avatar' | 'title' | 'frame';

export interface Reward {
  id: string;
  name: string;
  description: string;
  type: RewardType;
  cost: number;
  requiredLevel: number;
  icon: string;
  value: string; // Icono del avatar, texto del título o clase del marco
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface Level {
  level: number;
  name: string;
  minXp: number;
}

export type ActivityType = 'lesson' | 'game' | 'mission' | 'reward' | 'badge' | 'level' | 'register';

export interface Activity {
  id: string;
  type: ActivityType;
  description: string;
  xp: number;
  coins: number;
  createdAt: string;
}

export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  passwordHash: string;
  bio: string;
  xp: number;
  coins: number;
  streak: number;
  bestStreak: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  badges: string[];
  completedLessons: string[];
  /** Último resultado de las preguntas de repaso de cada lección (sirve para recomendar repasos). */
  lessonScores: Record<string, LessonScore>;
  gameResults: GameResult[];
  activities: Activity[];
  /** Clave: `${missionId}:${periodo}` (p. ej. "m-daily-lesson:2026-12-19"). */
  missionProgress: Record<string, MissionProgress>;
  redeemedRewards: string[];
  avatar: string;
  title: string;
  frame: string;
  correctAnswers: number;
  totalAnswers: number;
  createdAt: string;
  isDemo: boolean;
}

/** Usuario sin datos sensibles, listo para enviarse al cliente. */
export interface LessonScore {
  correct: number;
  total: number;
  attempts: number;
  lastAttemptAt: string;
}

/** Mensaje del tutor virtual. */
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export type PublicUser = Omit<User, 'passwordHash' | 'missionProgress' | 'activities' | 'gameResults' | 'lessonScores'> & {
  level: number;
  levelName: string;
  currentLevelXp: number;
  nextLevelXp: number | null;
  levelProgress: number;
  gamesPlayed: number;
  recentActivities: Activity[];
};

export interface Session {
  token: string;
  userId: string;
  expiresAt: number;
}

/** Resultado de otorgar recompensas tras una actividad. */
export interface RewardOutcome {
  xpGained: number;
  coinsGained: number;
  leveledUp: boolean;
  newLevel: number;
  newLevelName: string;
  newBadges: Badge[];
  completedMissions: string[];
}
