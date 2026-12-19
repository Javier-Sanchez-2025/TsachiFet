import { Router } from 'express';
import * as chatController from '../controllers/chatController';
import { requireAuth } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

router.get('/status', requireAuth, chatController.getStatus);
router.post('/', requireAuth, asyncHandler(chatController.sendMessage));

export default router;
