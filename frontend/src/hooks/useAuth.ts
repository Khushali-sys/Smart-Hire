import { useCallback } from "react";

import { authService } from "../services/auth";
import { authComplete, loginFailure, loginStart, loginSuccess, logout, setCurrentUser } from "../store/authSlice";
import { useAppDispatch, useAppSelector } from "../store/store";
import { LoginRequest, RegisterRequest } from "../types/auth";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);

  const loginUser = useCallback(
    async (credentials: LoginRequest) => {
      dispatch(loginStart());
      try {
        const response = await authService.login(credentials);
        dispatch(
          loginSuccess({
            user: response.user,
            accessToken: response.access_token,
            refreshToken: response.refresh_token,
          })
        );
        return response;
      } catch (error: any) {
        const message = error?.response?.data?.detail || "Login failed";
        dispatch(loginFailure(message));
        throw error;
      }
    },
    [dispatch]
  );

  const registerUser = useCallback(
    async (payload: RegisterRequest) => {
      dispatch(loginStart());
      try {
        const user = await authService.register(payload);
        dispatch(setCurrentUser(user));
        dispatch(authComplete());
        return user;
      } catch (error: any) {
        const message = error?.response?.data?.detail || "Registration failed";
        dispatch(loginFailure(message));
        throw error;
      }
    },
    [dispatch]
  );

  const logoutUser = useCallback(() => {
    authService.logout();
    dispatch(logout());
  }, [dispatch]);

  return {
    ...authState,
    login: loginUser,
    register: registerUser,
    logout: logoutUser,
  };
};
