import { Router } from 'express';
import * as lessonController from '../controllers/lessonController';
import { optionalAuth, requireAuth } from '../middleware/auth';

const router = Router();

// Consultar materias y lecciones es público; si hay sesión se incluye el avance del usuario.
router.get('/subjects', optionalAuth, lessonController.getSubjects);
router.get('/lessons', optionalAuth, lessonController.getLessons);
// Debe ir antes de /lessons/:id para que "recommended" no se tome como un id.
router.get('/lessons/recommended', requireAuth, lessonController.getRecommended);
router.get('/lessons/:id', optionalAuth, lessonController.getLessonById);
router.post('/lessons/:id/complete', requireAuth, lessonController.completeLesson);

export default router;
