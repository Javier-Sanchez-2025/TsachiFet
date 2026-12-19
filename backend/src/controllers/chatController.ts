import { Request, Response } from 'express';
import * as chatService from '../services/chatService';
import { sendSuccess } from '../utils/response';

export const getStatus = (_req: Request, res: Response) => {
  sendSuccess(res, chatService.getStatus());
};

export const sendMessage = async (req: Request, res: Response) => {
  const data = await chatService.sendMessage(req.user!, req.body ?? {});
  sendSuccess(res, data);
};
