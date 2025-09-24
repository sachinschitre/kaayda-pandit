import { Router, Request, Response } from 'express';
import { chatController } from '../controllers/chatController';

const router = Router();

// Chat endpoints
router.post('/chat/message', chatController.sendMessage);
router.post('/chat/voice', chatController.processVoiceMessage);
router.get('/chat/conversations', chatController.getConversations);
router.get('/chat/conversations/:id', chatController.getConversation);
router.post('/chat/conversations', chatController.createConversation);
router.post('/chat/tts', chatController.textToSpeech);

export { router as chatRoutes };
