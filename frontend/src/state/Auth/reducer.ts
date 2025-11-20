import {
    LOGIN_FAILURE, LOGIN_REQUEST, LOGIN_SUCCESS,
    REGISTER_FAILURE, REGISTER_REQUEST, REGISTER_SUCCESS,
    LOGOUT
} from "./actionType";

const initialState = {
    user: null,
    jwt: null,
    isLoading: false,
    error: null,
    success: null
};

export const authReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case REGISTER_REQUEST:
        case LOGIN_REQUEST:
            return { ...state, isLoading: true, error: null };

        case REGISTER_SUCCESS:
            return { ...state, isLoading: false, success: "Registered Successfully" };

        case LOGIN_SUCCESS:
            return {
                ...state,
                isLoading: false,
                jwt: action.payload.jwt,
                user: action.payload.user,
                success: "Login Success"
            };

        case REGISTER_FAILURE:
        case LOGIN_FAILURE:
            return { ...state, isLoading: false, error: action.payload };

        case LOGOUT:
            return initialState;

        default:
            return state;
    }
};