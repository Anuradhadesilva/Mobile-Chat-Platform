
import { api } from "../../services/api"; // Ensure you point to your API file
import {
    LOGIN_FAILURE, LOGIN_REQUEST, LOGIN_SUCCESS,
    REGISTER_FAILURE, REGISTER_REQUEST, REGISTER_SUCCESS
} from "./actionType";

// Register Action
export const registerUser = (reqData: any) => async (dispatch: any) => {
    dispatch({ type: REGISTER_REQUEST });
    try {
        const response = await api.post(`/auth/register`, reqData);
        dispatch({ type: REGISTER_SUCCESS, payload: response.data });
    } catch (error: any) {
        dispatch({ type: REGISTER_FAILURE, payload: error.response?.data?.message || "Registration Failed" });
    }
};

// Login Action
export const loginUser = (reqData: any) => async (dispatch: any) => {
    dispatch({ type: LOGIN_REQUEST });
    try {
        const response = await api.post(`/auth/login`, reqData);
        // Backend returns: { token: "...", user: {...} }
        if (response.data.token) {
            dispatch({
                type: LOGIN_SUCCESS,
                payload: { jwt: response.data.token, user: response.data.user }
            });
        }
    } catch (error: any) {
        dispatch({ type: LOGIN_FAILURE, payload: error.response?.data?.message || "Login Failed" });
    }
};