import { createSlice } from "@reduxjs/toolkit";
const accessToken = localStorage.getItem("accessToken");
const refreshToken = localStorage.getItem("refreshToken");
const storedUser = localStorage.getItem("currentUser");
const initialState = {
    user: storedUser ? JSON.parse(storedUser) : null,
    accessToken,
    refreshToken,
    isAuthenticated: Boolean(accessToken),
    isLoading: false,
    error: null,
};
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginStart: (state) => {
            state.isLoading = true;
            state.error = null;
        },
        loginSuccess: (state, action) => {
            state.user = action.payload.user;
            state.accessToken = action.payload.accessToken;
            state.refreshToken = action.payload.refreshToken;
            state.isAuthenticated = true;
            state.isLoading = false;
            localStorage.setItem("accessToken", action.payload.accessToken);
            localStorage.setItem("refreshToken", action.payload.refreshToken);
            localStorage.setItem("currentUser", JSON.stringify(action.payload.user));
        },
        loginFailure: (state, action) => {
            state.error = action.payload;
            state.isLoading = false;
        },
        authComplete: (state) => {
            state.isLoading = false;
            state.error = null;
        },
        setCurrentUser: (state, action) => {
            state.user = action.payload;
            if (action.payload) {
                localStorage.setItem("currentUser", JSON.stringify(action.payload));
            }
            else {
                localStorage.removeItem("currentUser");
            }
        },
        logout: (state) => {
            state.user = null;
            state.accessToken = null;
            state.refreshToken = null;
            state.isAuthenticated = false;
            state.isLoading = false;
            state.error = null;
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("currentUser");
        },
    },
});
export const { authComplete, loginFailure, loginStart, loginSuccess, logout, setCurrentUser } = authSlice.actions;
export default authSlice.reducer;
