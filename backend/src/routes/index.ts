import { Router } from 'express';
import authRoutes from './authRoutes';
import userRoutes from './userRoutes';
import lessonRoutes from './lessonRoutes';
import gameRoutes from './gameRoutes';
import missionRoutes from './missionRoutes';
import rewardRoutes from './rewardRoutes';
import statsRoutes from './statsRoutes';
import chatRoutes from './chatRoutes';

/** Enrutador principal: agrupa todas las rutas bajo /api. */
const router = Router();

router.get('/health', (_req, res) => {
  res.json({ success: true, message: 'EduQuest API funcionando', data: { uptime: process.uptime() } });
});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/', lessonRoutes); // /subjects y /lessons
router.use('/games', gameRoutes);
router.use('/missions', missionRoutes);
router.use('/rewards', rewardRoutes);
router.use('/', statsRoutes); // /leaderboard y /stats
router.use('/chat', chatRoutes); // tutor virtual

export default router;
