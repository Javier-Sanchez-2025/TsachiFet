import type { CompleteLessonResponse, LessonDetail, LessonSummary, Recommendation } from '../types';
import { apiRequest } from './api';

export const lessonService = {
  getLessons: (subjectId?: string) =>
    apiRequest<LessonSummary[]>(`/lessons${subjectId ? `?subject=${encodeURIComponent(subjectId)}` : ''}`),
  /** Lecciones que conviene repasar o continuar, según el progreso del estudiante. */
  getRecommended: () => apiRequest<Recommendation[]>('/lessons/recommended'),
  getLesson: (id: string) => apiRequest<LessonDetail>(`/lessons/${encodeURIComponent(id)}`),
  completeLesson: (id: string, answers: number[]) =>
    apiRequest<CompleteLessonResponse>(`/lessons/${encodeURIComponent(id)}/complete`, { method: 'POST', body: { answers } }),
};
