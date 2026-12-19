import { lessons } from '../data/lessons';
import { subjects } from '../data/subjects';
import { Lesson, SubjectId, User } from '../types';
import { badRequest, notFound } from '../utils/AppError';
import { applyGain } from './progressService';

/** XP extra por cada pregunta de repaso respondida correctamente al completar una lección. */
export const REVIEW_BONUS_XP = 5;

/** Versión resumida de una lección (para listados). */
const toLessonSummary = (lesson: Lesson, user?: User) => ({
  id: lesson.id,
  subjectId: lesson.subjectId,
  title: lesson.title,
  summary: lesson.summary,
  difficulty: lesson.difficulty,
  estimatedMinutes: lesson.estimatedMinutes,
  xpReward: lesson.xpReward,
  coinReward: lesson.coinReward,
  sectionCount: lesson.sections.length,
  questionCount: lesson.reviewQuestions.length,
  completed: user ? user.completedLessons.includes(lesson.id) : false,
});

/** Lista de materias con sus lecciones y el avance del usuario (si inició sesión). */
export const getSubjects = (user?: User) =>
  subjects.map((subject) => {
    const subjectLessons = lessons.filter((l) => l.subjectId === subject.id);
    const completedCount = user ? subjectLessons.filter((l) => user.completedLessons.includes(l.id)).length : 0;
    return {
      ...subject,
      // El tiempo total se calcula sumando las lecciones, así siempre está al día.
      estimatedMinutes: subjectLessons.reduce((sum, l) => sum + l.estimatedMinutes, 0),
      lessonCount: subjectLessons.length,
      completedCount,
      progress: subjectLessons.length ? Math.round((completedCount / subjectLessons.length) * 100) : 0,
      lessons: subjectLessons.map((l) => toLessonSummary(l, user)),
    };
  });

export const getLessons = (subjectId?: string, user?: User) => {
  if (subjectId && !subjects.some((s) => s.id === subjectId)) {
    throw notFound('La materia solicitada no existe.');
  }
  return lessons.filter((l) => !subjectId || l.subjectId === subjectId).map((l) => toLessonSummary(l, user));
};

export const getLessonById = (id: string, user?: User) => {
  const lesson = lessons.find((l) => l.id === id);
  if (!lesson) throw notFound('La lección solicitada no existe.');
  const subject = subjects.find((s) => s.id === lesson.subjectId)!;
  const subjectLessons = lessons.filter((l) => l.subjectId === lesson.subjectId);
  const index = subjectLessons.findIndex((l) => l.id === id);
  return {
    ...lesson,
    subject: { id: subject.id as SubjectId, name: subject.name, icon: subject.icon, color: subject.color },
    completed: user ? user.completedLessons.includes(lesson.id) : false,
    previousLessonId: index > 0 ? subjectLessons[index - 1].id : null,
    nextLessonId: index < subjectLessons.length - 1 ? subjectLessons[index + 1].id : null,
  };
};

/**
 * Marca una lección como completada y otorga XP.
 * Las respuestas de repaso se califican en el servidor.
 * Completar de nuevo una lección no vuelve a dar XP.
 */
export const completeLesson = (user: User, lessonId: string, body: Record<string, unknown>) => {
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) throw notFound('La lección solicitada no existe.');

  const rawAnswers = body.answers ?? [];
  if (!Array.isArray(rawAnswers) || rawAnswers.length > lesson.reviewQuestions.length) {
    throw badRequest('El formato de las respuestas no es válido.');
  }
  const answers = rawAnswers.map((a) => (typeof a === 'number' ? a : -1));
  const correct = lesson.reviewQuestions.filter((q, i) => answers[i] === q.correctIndex).length;

  // Guardamos el resultado de cada intento: se usa para recomendar lecciones que conviene repasar.
  const previous = user.lessonScores[lessonId];
  user.lessonScores[lessonId] = {
    correct,
    total: lesson.reviewQuestions.length,
    attempts: (previous?.attempts ?? 0) + 1,
    lastAttemptAt: new Date().toISOString(),
  };

  if (user.completedLessons.includes(lessonId)) {
    return {
      alreadyCompleted: true,
      correct,
      total: lesson.reviewQuestions.length,
      outcome: null,
    };
  }

  user.completedLessons.push(lessonId);
  user.correctAnswers += correct;
  user.totalAnswers += answers.filter((a) => a >= 0).length;

  const xp = lesson.xpReward + correct * REVIEW_BONUS_XP;
  const outcome = applyGain(user, {
    xp,
    coins: lesson.coinReward,
    activityType: 'lesson',
    description: `Completó la lección "${lesson.title}"`,
    metrics: { lessons_completed: 1, correct_answers: correct },
  });

  return { alreadyCompleted: false, correct, total: lesson.reviewQuestions.length, outcome };
};

export type RecommendationKind = 'repaso' | 'refuerzo' | 'continuar' | 'nueva';

/**
 * Lecciones recomendadas para el estudiante, con el motivo de cada recomendación:
 * 1. Lecciones donde falló preguntas de repaso.
 * 2. Materias donde le fue mal en el Quiz educativo.
 * 3. La siguiente lección de las materias que ya empezó.
 * 4. Lecciones nuevas de materias que aún no explora.
 */
export const getRecommendedLessons = (user: User, limit = 4) => {
  const picked = new Map<string, { lesson: ReturnType<typeof toLessonSummary>; kind: RecommendationKind; reason: string }>();
  const add = (lesson: Lesson, kind: RecommendationKind, reason: string) => {
    if (picked.size < limit && !picked.has(lesson.id)) picked.set(lesson.id, { lesson: toLessonSummary(lesson, user), kind, reason });
  };
  const subjectName = (id: string) => subjects.find((s) => s.id === id)?.name ?? id;
  const firstPendingIn = (subjectId: string) => lessons.find((l) => l.subjectId === subjectId && !user.completedLessons.includes(l.id));

  // 1. Repaso: lecciones con errores, de peor a mejor resultado.
  Object.entries(user.lessonScores)
    .filter(([, score]) => score.correct < score.total)
    .sort(([, a], [, b]) => a.correct / a.total - b.correct / b.total)
    .forEach(([lessonId, score]) => {
      const lesson = lessons.find((l) => l.id === lessonId);
      if (lesson) add(lesson, 'repaso', `Fallaste ${score.total - score.correct} de ${score.total} preguntas de repaso.`);
    });

  // 2. Refuerzo: materias con quizzes por debajo del 70 %.
  const weakSubjects = new Map<string, number>();
  user.gameResults
    .filter((r) => r.gameId === 'quiz' && r.subjectId && r.score < 70)
    .forEach((r) => weakSubjects.set(r.subjectId!, Math.min(weakSubjects.get(r.subjectId!) ?? 100, r.score)));
  weakSubjects.forEach((score, subjectId) => {
    const lesson = firstPendingIn(subjectId) ?? lessons.find((l) => l.subjectId === subjectId);
    if (lesson) add(lesson, 'refuerzo', `En el quiz de ${subjectName(subjectId)} obtuviste ${score}%.`);
  });

  // 3. Continuar: la siguiente lección de cada materia empezada.
  const started = new Set(user.completedLessons.map((id) => lessons.find((l) => l.id === id)?.subjectId).filter(Boolean) as string[]);
  started.forEach((subjectId) => {
    const lesson = firstPendingIn(subjectId);
    if (lesson) add(lesson, 'continuar', `Continúa con ${subjectName(subjectId)}.`);
  });

  // 4. Nuevas: primera lección de materias sin empezar.
  subjects.forEach((s) => {
    if (!started.has(s.id)) {
      const lesson = firstPendingIn(s.id);
      if (lesson) add(lesson, 'nueva', `Empieza a explorar ${s.name}.`);
    }
  });

  return [...picked.values()];
};
