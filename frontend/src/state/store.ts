import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./Auth/reducer"; // Ensure filename matches (case-sensitive)
import { chatReducer } from "./Chat/reducer";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        chat: chatReducer
    },
    // middleware: (getDefaultMiddleware) => getDefaultMiddleware(), // Optional: strictly unnecessary as it's default
});

// 1. Get the RootState type (used for useSelector)
export type RootState = ReturnType<typeof store.getState>;

// 2. Get the AppDispatch type (used for useDispatch, especially with Thunks)
export type AppDispatch = typeof store.dispatch;

// --- CUSTOM HOOKS (Best Practice) ---
// Use these throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
