import { Router } from 'express';
import { getAllUsers, startConversation, getMessages } from '../controllers/chatController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Apply middleware to all routes in this file
router.use(authenticateToken);

// GET http://localhost:3000/api/chat/users - Get list of people to chat with
router.get('/users', getAllUsers);

// POST http://localhost:3000/api/chat/conversation - Start/Get a conversation
router.post('/conversation', startConversation);

// GET http://localhost:3000/api/chat/messages/:conversationId - Get history
router.get('/messages/:conversationId', getMessages);

export default router;