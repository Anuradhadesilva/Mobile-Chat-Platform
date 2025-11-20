import { Server, Socket } from 'socket.io';
import pool from '../db/db';

export const setupSocket = (io: Server) => {
    io.on('connection', (socket: Socket) => {
        console.log('User connected:', socket.id);

        // 1. Join a Conversation Room
        socket.on('joinRoom', (conversationId) => {
            socket.join(conversationId);
            console.log(`Socket ${socket.id} joined room ${conversationId}`);
        });

        // 2. Handle Sending Messages
        socket.on('sendMessage', async (data) => {
            const { conversationId, senderId, content, username } = data;

            try {
                // Save to MySQL
                const [result]: any = await pool.query(
                    'INSERT INTO messages (conversation_id, sender_id, content) VALUES (?, ?, ?)',
                    [conversationId, senderId, content]
                );

                const newMessage = {
                    id: result.insertId,
                    conversation_id: conversationId,
                    sender_id: senderId,
                    username: username, // Send back username for display
                    content,
                    created_at: new Date()
                };

                // Emit to everyone in that specific room
                io.to(conversationId).emit('receiveMessage', newMessage);

            } catch (error) {
                console.error('Socket error:', error);
            }
        });

        socket.on('disconnect', () => {
            console.log('User disconnected');
        });
    });
};