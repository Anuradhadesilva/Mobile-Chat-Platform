// models/index.ts

export interface User {
    id: number;
    username: string;
    email: string;
    password_hash: string;
    avatar_url?: string;
    bio?: string;
}

export interface Conversation {
    id: number;
    created_at: Date;
    // Optional: helper to store the "other person" details for the UI
    other_user?: {
        id: number;
        username: string;
        avatar_url: string
    };
}

export interface Message {
    id: number;
    conversation_id: number;
    sender_id: number;
    content: string;
    created_at: Date;
}