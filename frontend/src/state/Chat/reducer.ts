import {
    CREATE_CHAT_SUCCESS, GET_MESSAGES_SUCCESS, GET_USERS_SUCCESS,
    RECEIVE_MESSAGE,
    GET_MESSAGES_REQUEST, GET_USERS_REQUEST, CREATE_CHAT_REQUEST
} from "./actionType";

const initialState = {
    users: [],            // List of people to chat with
    createdChat: null,    // Current Conversation ID
    messages: [],         // Message history
    isLoading: false,
    error: null
};

export const chatReducer = (state: any = initialState, action: any) => {
    switch (action.type) {
        case GET_USERS_REQUEST:
        case CREATE_CHAT_REQUEST:
        case GET_MESSAGES_REQUEST:
            return { ...state, isLoading: true, error: null };

        case GET_USERS_SUCCESS:
            return { ...state, isLoading: false, users: action.payload };

        case CREATE_CHAT_SUCCESS:
            return { ...state, isLoading: false, createdChat: action.payload };

        case GET_MESSAGES_SUCCESS:
            return { ...state, isLoading: false, messages: action.payload };

        case RECEIVE_MESSAGE:
            // Add new message to the existing list efficiently
            return {
                ...state,
                messages: [...state.messages, action.payload]
            };

        default:
            return state;
    }
};