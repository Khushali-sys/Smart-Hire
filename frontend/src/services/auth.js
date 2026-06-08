import { apiClient } from "./api";
export const authService = {
    login(credentials) {
        return apiClient.post("/auth/login", credentials);
    },
    register(userData) {
        return apiClient.post("/auth/register", userData);
    },
    getCurrentUser() {
        return apiClient.get("/auth/me");
    },
    refreshToken(refreshToken) {
        return apiClient.post("/auth/refresh", { refresh_token: refreshToken });
    },
    logout() {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("currentUser");
    },
};
