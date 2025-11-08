import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../types";
import { v4 as uuidv4 } from "uuid";

type AuthState = {
    user: User | null;
};

const initialState: AuthState = {
    user:
        typeof window !== "undefined" && localStorage.getItem("user")
            ? JSON.parse(localStorage.getItem("user")!)
            : null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        signup: (
            state,
            action: PayloadAction<{ name: string; email: string; password: string }>
        ) => {
            const { name, email, password } = action.payload;
            const user: User = { id: uuidv4(), name, email, passwordHash: password };
            localStorage.setItem("user", JSON.stringify(user));
            state.user = user;
        },
        login: (state, action: PayloadAction<{ email: string; password: string }>) => {
            const { email, password } = action.payload;
            const stored = localStorage.getItem("users")
                ? (JSON.parse(localStorage.getItem("users")!) as User[])
                : [];
            const maybe = localStorage.getItem("user")
                ? (JSON.parse(localStorage.getItem("user")!) as User)
                : null;

            if (maybe && maybe.email === email && maybe.passwordHash === password) {
                state.user = maybe;
            } else {
                const found = stored.find(
                    (u) => u.email === email && u.passwordHash === password
                );
                if (found) {
                    state.user = found;
                    localStorage.setItem("user", JSON.stringify(found));
                } else {
                    throw new Error("Invalid credentials");
                }
            }
        },
        logout: (state) => {
            state.user = null;
            localStorage.removeItem("user");
        },
    },
});

export const { signup, login, logout } = authSlice.actions;
export default authSlice.reducer;
