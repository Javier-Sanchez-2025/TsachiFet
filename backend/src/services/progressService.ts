import { badges, levels, missions } from '../data/gamification';
import { games } from '../data/games';
import { Activity, ActivityType, Badge, Mission, MissionMetric, MissionProgress, PublicUser, RewardOutcome, User } from '../types';
import { dateKey, daysBetween, generateId, weekKey } from '../utils/helpers';

/**
 * Servicio central de gamificación: niveles, XP, monedas, rachas,
 * progreso de misiones e insignias. Todas las actividades pasan por aquí.
 */

/** Calcula el nivel y el avance hacia el siguiente a partir del XP total. */
export const getLevelInfo = (xp: number) => {
  let current = levels[0];
  for (const level of levels) {
    if (xp >= level.minXp) current = level;
  }
  const next = levels.find((l) => l.level === current.level + 1) ?? null;
  const currentLevelXp = xp - current.minXp;
  const span = next ? next.minXp - current.minXp : 1;
  const levelProgress = next ? Math.min(100, Math.round((currentLevelXp / span) * 100)) : 100;
  return {
    level: current.level,
    levelName: current.name,
    currentLevelXp,
    nextLevelXp: next ? next.minXp : null,
    levelProgress,
  };
};

/** Clave del periodo actual de una misión (día o semana). */
export const missionPeriodKey = (mission: Mission) => (mission.period === 'diaria' ? dateKey() : weekKey());

/** Devuelve el progreso de una misión en el periodo actual (sin crearlo). */
export const getMissionProgress = (user: User, mission: Mission): MissionProgress => {
  const key = `${mission.id}:${missionPeriodKey(mission)}`;
  return user.missionProgress[key] ?? { progress: 0, completedAt: null, claimedAt: null };
};

/** Cuenta cuántas misiones ha reclamado el usuario en total (todos los periodos). */
export const countClaimedMissions = (user: User) =>
  Object.values(user.missionProgress).filter((p) => p.claimedAt !== null).length;

/** Convierte un usuario interno en un objeto seguro para enviar al cliente. */
export const toPublicUser = (user: User): PublicUser => {
  const { passwordHash, missionProgress, activities, gameResults, lessonScores, ...rest } = user;
  void passwordHash;
  void missionProgress;
  void lessonScores;
  return {
    ...rest,
    ...getLevelInfo(user.xp),
    gamesPlayed: gameResults.length,
    recentActivities: activities.slice(-8).reverse(),
  };
};

/** Registra una actividad en el historial del usuario. */
export const addActivity = (user: User, type: ActivityType, description: string, xp = 0, coins = 0): Activity => {
  const entry: Activity = { id: generateId('act'), type, description, xp, coins, createdAt: new Date().toISOString() };
  user.activities.push(entry);
  // Limitamos el historial para que la memoria no crezca indefinidamente.
  if (user.activities.length > 200) user.activities.shift();
  return entry;
};

/**
 * Actualiza la racha de aprendizaje.
 * - Si ya hubo actividad hoy, no cambia.
 * - Si la última actividad fue ayer, suma un día.
 * - Si pasó más tiempo, la racha vuelve a 1.
 */
export const touchStreak = (user: User) => {
  const today = dateKey();
  if (user.lastActiveDate === today) return;
  const gap = user.lastActiveDate ? daysBetween(user.lastActiveDate, today) : Infinity;
  user.streak = gap === 1 ? user.streak + 1 : 1;
  user.bestStreak = Math.max(user.bestStreak, user.streak);
  user.lastActiveDate = today;
};

/** Reglas para desbloquear cada insignia. */
const badgeRules: Record<string, (user: User) => boolean> = {
  'first-lesson': (u) => u.completedLessons.length >= 1,
  'first-game': (u) => u.gameResults.length >= 1,
  'xp-100': (u) => u.xp >= 100,
  'five-missions': (u) => countClaimedMissions(u) >= 5,
  'perfect-score': (u) => u.gameResults.some((r) => r.gameId !== 'memoria' && r.total > 0 && r.correct === r.total),
  'five-lessons': (u) => u.completedLessons.length >= 5,
  'streak-3': (u) => u.bestStreak >= 3,
  'all-games': (u) => games.every((g) => u.gameResults.some((r) => r.gameId === g.id)),
};

/** Revisa y otorga las insignias que el usuario acaba de desbloquear. */
export const checkBadges = (user: User): Badge[] => {
  const unlocked: Badge[] = [];
  for (const badge of badges) {
    if (!user.badges.includes(badge.id) && badgeRules[badge.id]?.(user)) {
      user.badges.push(badge.id);
      unlocked.push(badge);
      addActivity(user, 'badge', `Obtuvo la insignia "${badge.name}"`);
    }
  }
  return unlocked;
};

/** Suma progreso a todas las misiones del periodo actual que usan una métrica. */
const advanceMissions = (user: User, metrics: Partial<Record<MissionMetric, number>>): string[] => {
  const completedNow: string[] = [];
  for (const mission of missions) {
    const amount = metrics[mission.metric];
    if (!amount || amount <= 0) continue;
    const key = `${mission.id}:${missionPeriodKey(mission)}`;
    const entry = user.missionProgress[key] ?? { progress: 0, completedAt: null, claimedAt: null };
    if (entry.completedAt) continue; // ya completada en este periodo
    entry.progress = Math.min(mission.goal, entry.progress + amount);
    if (entry.progress >= mission.goal) {
      entry.completedAt = new Date().toISOString();
      completedNow.push(mission.id);
    }
    user.missionProgress[key] = entry;
  }
  return completedNow;
};

interface GainInput {
  xp: number;
  coins: number;
  activityType: ActivityType;
  description: string;
  metrics?: Partial<Record<MissionMetric, number>>;
  /** Si es false, el XP no cuenta para la misión "Conseguir 100 XP" (evita bucles con misiones). */
  countsForXpMission?: boolean;
}

/**
 * Aplica una ganancia al usuario y devuelve un resumen de lo que ocurrió
 * (XP, monedas, subida de nivel, insignias nuevas y misiones completadas).
 * Esta función MODIFICA el estado en memoria: no es una simulación.
 */
export const applyGain = (user: User, input: GainInput): RewardOutcome => {
  const levelBefore = getLevelInfo(user.xp).level;

  user.xp += input.xp;
  user.coins += input.coins;
  touchStreak(user);
  addActivity(user, input.activityType, input.description, input.xp, input.coins);

  const metrics = { ...(input.metrics ?? {}) };
  if (input.countsForXpMission !== false && input.xp > 0) {
    metrics.xp_earned = (metrics.xp_earned ?? 0) + input.xp;
  }
  const completedMissions = advanceMissions(user, metrics);

  const levelInfo = getLevelInfo(user.xp);
  const leveledUp = levelInfo.level > levelBefore;
  if (leveledUp) {
    addActivity(user, 'level', `¡Subió al nivel ${levelInfo.level}: ${levelInfo.levelName}!`);
  }

  const newBadges = checkBadges(user);

  return {
    xpGained: input.xp,
    coinsGained: input.coins,
    leveledUp,
    newLevel: levelInfo.level,
    newLevelName: levelInfo.levelName,
    newBadges,
    completedMissions,
  };
};
