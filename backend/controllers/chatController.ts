import { Response } from 'express';
import pool from '../db/db';
import { AuthRequest } from '../middleware/auth';

// 1. Get All Users (So you can select someone to chat with)
export const getAllUsers = async (req: AuthRequest, res: Response) => {
    try {
        const currentUserId = req.user?.id;
        // Fetch everyone except myself
        const [users] = await pool.query('SELECT id, username, avatar_url FROM users WHERE id != ?', [currentUserId]);
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
};

// 2. Start or Get Conversation with a specific User
export const startConversation = async (req: AuthRequest, res: Response) => {
    const myId = req.user?.id;
    const { partnerId } = req.body;

    try {
        // Check if conversation already exists between these two
        // (This complex query checks if both users are in the same conversation_id)
        const [existing]: any = await pool.query(`
      SELECT c.id 
      FROM conversations c
      JOIN participants p1 ON c.id = p1.conversation_id
      JOIN participants p2 ON c.id = p2.conversation_id
      WHERE p1.user_id = ? AND p2.user_id = ?
      LIMIT 1
    `, [myId, partnerId]);

        if (existing.length > 0) {
            return res.json({ conversationId: existing[0].id });
        }

        // If not, create new conversation
        const [result]: any = await pool.query('INSERT INTO conversations () VALUES ()');
        const conversationId = result.insertId;

        // Add both participants
        await pool.query('INSERT INTO participants (conversation_id, user_id) VALUES ?', [
            [[conversationId, myId], [conversationId, partnerId]]
        ]);

        res.json({ conversationId });
    } catch (error) {
        res.status(500).json({ error });
    }
};

// 3. Get Messages for a specific Conversation
export const getMessages = async (req: AuthRequest, res: Response) => {
    const { conversationId } = req.params;
    try {
        const [messages] = await pool.query(
            `SELECT m.*, u.username 
             FROM messages m 
             JOIN users u ON m.sender_id = u.id 
             WHERE conversation_id = ? 
             ORDER BY m.created_at ASC`,
            [conversationId]
        );
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error });
    }
};