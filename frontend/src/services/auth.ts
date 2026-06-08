import { AuthResponse, LoginRequest, RegisterRequest, User } from "../types/auth";

import { apiClient } from "./api";

export const authService = {
  login(credentials: LoginRequest): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>("/auth/login", credentials);
  },
  register(userData: RegisterRequest): Promise<User> {
    return apiClient.post<User>("/auth/register", userData);
  },
  getCurrentUser(): Promise<User> {
    return apiClient.get<User>("/auth/me");
  },
  refreshToken(refreshToken: string): Promise<{ access_token: string; token_type: string }> {
    return apiClient.post("/auth/refresh", { refresh_token: refreshToken });
  },
  logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("currentUser");
  },
};
