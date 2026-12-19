import { Request, Response } from 'express';
import * as lessonService from '../services/lessonService';
import { sendSuccess } from '../utils/response';

export const getSubjects = (req: Request, res: Response) => {
  sendSuccess(res, lessonService.getSubjects(req.user));
};

export const getLessons = (req: Request, res: Response) => {
  const subjectId = typeof req.query.subject === 'string' ? req.query.subject : undefined;
  sendSuccess(res, lessonService.getLessons(subjectId, req.user));
};

export const getLessonById = (req: Request, res: Response) => {
  sendSuccess(res, lessonService.getLessonById(req.params.id, req.user));
};

export const completeLesson = (req: Request, res: Response) => {
  const data = lessonService.completeLesson(req.user!, req.params.id, req.body ?? {});
  const message = data.alreadyCompleted
    ? 'Ya habías completado esta lección. ¡Repasar siempre ayuda!'
    : `¡Lección completada! +${data.outcome?.xpGained} XP`;
  sendSuccess(res, data, message);
};

export const getRecommended = (req: Request, res: Response) => {
  sendSuccess(res, lessonService.getRecommendedLessons(req.user!));
};
