/** Tipos del frontend. Reflejan las respuestas JSON del backend. */

export type Difficulty = 'Básico' | 'Intermedio' | 'Avanzado';
export type GameId = 'relampago' | 'matematico' | 'memoria' | 'quiz';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: Record<string, string>;
}

export interface Activity {
  id: string;
  type: 'lesson' | 'game' | 'mission' | 'reward' | 'badge' | 'level' | 'register';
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
  bio: string;
  xp: number;
  coins: number;
  streak: number;
  bestStreak: number;
  badges: string[];
  completedLessons: string[];
  redeemedRewards: string[];
  avatar: string;
  title: string;
  frame: string;
  correctAnswers: number;
  totalAnswers: number;
  createdAt: string;
  level: number;
  levelName: string;
  currentLevelXp: number;
  nextLevelXp: number | null;
  levelProgress: number;
  gamesPlayed: number;
  recentActivities: Activity[];
}

export interface AuthPayload {
  token: string;
  user: User;
}

export interface LessonSummary {
  id: string;
  subjectId: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  xpReward: number;
  coinReward: number;
  sectionCount: number;
  questionCount: number;
  completed: boolean;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  lessonCount: number;
  completedCount: number;
  progress: number;
  lessons: LessonSummary[];
}

export interface ReviewQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonDetail {
  id: string;
  subjectId: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  xpReward: number;
  coinReward: number;
  sections: { title: string; content: string }[];
  examples: string[];
  reviewQuestions: ReviewQuestion[];
  subject: { id: string; name: string; icon: string; color: string };
  completed: boolean;
  previousLessonId: string | null;
  nextLessonId: string | null;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  earned?: boolean;
}

export interface RewardOutcome {
  xpGained: number;
  coinsGained: number;
  leveledUp: boolean;
  newLevel: number;
  newLevelName: string;
  newBadges: Badge[];
  completedMissions: string[];
}

export interface CompleteLessonResponse {
  alreadyCompleted: boolean;
  correct: number;
  total: number;
  outcome: RewardOutcome | null;
}

export interface Game {
  id: GameId;
  name: string;
  description: string;
  icon: string;
  color: string;
  timeLimitSeconds: number | null;
  maxXp: number;
  howToPlay: string[];
  timesPlayed: number;
  bestScore: number | null;
}

export interface GameQuestion {
  id: string;
  subjectId?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MemoryCard {
  cardId: string;
  pairId: string;
  text: string;
  kind: 'concepto' | 'pareja';
}

export interface GameSessionData {
  sessionId: string;
  game: { id: GameId; name: string; timeLimitSeconds: number | null };
  subjectId: string | null;
  questions: GameQuestion[];
  cards: MemoryCard[];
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
  subjectId?: string;
  playedAt: string;
}

export interface SubmitGameResponse {
  result: GameResult;
  review: { questionId: string; selectedIndex: number; correctIndex: number; isCorrect: boolean }[];
  outcome: RewardOutcome;
}

export interface SubmitGamePayload {
  sessionId: string;
  answers?: number[];
  matchedPairIds?: string[];
  moves?: number;
  durationSeconds: number;
}

export interface Mission {
  id: string;
  name: string;
  description: string;
  period: 'diaria' | 'semanal';
  metric: string;
  goal: number;
  xpReward: number;
  coinReward: number;
  icon: string;
  progress: number;
  percent: number;
  status: 'pendiente' | 'completada' | 'reclamada';
  completedAt: string | null;
  claimedAt: string | null;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  type: 'avatar' | 'title' | 'frame';
  cost: number;
  requiredLevel: number;
  icon: string;
  value: string;
  redeemed: boolean;
  equipped: boolean;
  unlocked: boolean;
  affordable: boolean;
}

export interface Level {
  level: number;
  name: string;
  minXp: number;
}

export interface RewardsData {
  coins: number;
  level: number;
  levels: Level[];
  rewards: Reward[];
  badges: Badge[];
}

export interface LeaderboardEntry {
  position: number;
  id: string;
  fullName: string;
  username: string;
  avatar: string;
  frame: string;
  title: string;
  level: number;
  levelName: string;
  xp: number;
  badges: number;
  streak: number;
  isCurrentUser: boolean;
}

export interface Stats {
  totals: {
    xp: number;
    coins: number;
    lessonsCompleted: number;
    lessonsAvailable: number;
    gamesPlayed: number;
    missionsCompleted: number;
    badges: number;
    correctAnswers: number;
    totalAnswers: number;
    accuracy: number;
    streak: number;
    bestStreak: number;
    ranking: number | null;
    totalStudents: number;
  };
  xpByDay: { date: string; xp: number }[];
  bySubject: { subjectId: string; name: string; color: string; icon: string; completed: number; total: number; percent: number }[];
  byGame: { gameId: GameId; name: string; icon: string; color: string; played: number; bestScore: number; averageScore: number; totalXp: number }[];
  recentGames: GameResult[];
}

/** Lección recomendada con el motivo de la recomendación. */
export interface Recommendation {
  lesson: LessonSummary;
  kind: 'repaso' | 'refuerzo' | 'continuar' | 'nueva';
  reason: string;
}

/** Mensaje del tutor virtual. */
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface SuggestedLesson {
  id: string;
  title: string;
  subjectName: string;
  icon: string;
  color: string;
  completed: boolean;
}

export interface ChatResponse {
  reply: ChatMessage;
  suggestedLessons: SuggestedLesson[];
}
