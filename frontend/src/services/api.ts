// src/services/api.ts
import axios from 'axios';
import io from 'socket.io-client';

// REPLACE THIS with your actual computer IP
const API_URL = 'http://localhost:3000';

// 1. Setup Axios (For REST calls like Login)
export const api = axios.create({
    baseURL: `${API_URL}/api`,
    headers: {
        'Content-Type': 'application/json',
    },
});

// 2. Setup Socket (For Real-time Chat)
export const socket = io(API_URL, {
    autoConnect: false, // We will connect manually after login
});