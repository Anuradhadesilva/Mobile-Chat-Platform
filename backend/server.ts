// server.ts
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

// 1. Import the routes we just created
import authRoutes from './routes/authRoutes';
import chatRoutes from './routes/chatRoutes';
import { setupSocket } from './socket/socketHandler';

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

// 2. Use the routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

const io = new Server(server, {
    cors: { origin: "*" } // Allow any origin (for mobile app testing)
});

// 3. Attach Socket Logic
setupSocket(io);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));