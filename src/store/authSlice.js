import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    token: localStorage.getItem("token") || null,
    isAuthenticated: !!localStorage.getItem("token"),
    user: JSON.parse(localStorage.getItem("user")) || null,
};

const authSlice = createSlice({
    name: "auth",

    initialState,

    reducers: {
        login: (state, action) => {
            const { username, token } = action.payload;

            state.token = token;
            state.isAuthenticated = true;
            state.user = {
                username,
            };

            localStorage.setItem("token", token);
            localStorage.setItem(
                "user",
                JSON.stringify({
                    username,
                })
            );
        },

        logout: (state) => {
            state.token = null;
            state.isAuthenticated = false;
            localStorage.removeItem("token");
        },
    },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;