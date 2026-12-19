import type { ChatMessage, ChatResponse } from '../types';
import { apiRequest } from './api';

/** Tutor virtual: el backend reenvía la conversación a la API de NVIDIA. */
export const chatService = {
  getStatus: () => apiRequest<{ enabled: boolean; model: string }>('/chat/status'),
  sendMessage: (messages: ChatMessage[]) => apiRequest<ChatResponse>('/chat', { method: 'POST', body: { messages } }),
};
