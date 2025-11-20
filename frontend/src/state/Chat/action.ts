import axios from "axios";
import { api } from "../../services/api";
import {
    CREATE_CHAT_FAILURE, CREATE_CHAT_REQUEST, CREATE_CHAT_SUCCESS,
    GET_MESSAGES_FAILURE, GET_MESSAGES_REQUEST, GET_MESSAGES_SUCCESS,
    GET_USERS_FAILURE, GET_USERS_REQUEST, GET_USERS_SUCCESS
} from "./actionType";

// Helper to get token from Auth state (if needed, or pass it in)
const getConfig = (jwt: string) => ({
    headers: { Authorization: `Bearer ${jwt}` }
});

export const getAllUsers = (jwt: string) => async (dispatch: any) => {
    dispatch({ type: GET_USERS_REQUEST });
    try {
        const res = await api.get(`/chat/users`, getConfig(jwt));
        dispatch({ type: GET_USERS_SUCCESS, payload: res.data });
    } catch (error) {
        dispatch({ type: GET_USERS_FAILURE, payload: error });
    }
};

export const createChat = (jwt: string, partnerId: number) => async (dispatch: any) => {
    dispatch({ type: CREATE_CHAT_REQUEST });
    try {
        const res = await api.post(`/chat/conversation`, { partnerId }, getConfig(jwt));
        dispatch({ type: CREATE_CHAT_SUCCESS, payload: res.data });
    } catch (error) {
        dispatch({ type: CREATE_CHAT_FAILURE, payload: error });
    }
};

export const getMessages = (jwt: string, chatId: number) => async (dispatch: any) => {
    dispatch({ type: GET_MESSAGES_REQUEST });
    try {
        const res = await api.get(`/chat/messages/${chatId}`, getConfig(jwt));
        dispatch({ type: GET_MESSAGES_SUCCESS, payload: res.data });
    } catch (error) {
        dispatch({ type: GET_MESSAGES_FAILURE, payload: error });
    }
};