import { apiClient } from "./apiClient";
import type { User } from "../types";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  message?: string;
  token?: string;
  accessToken?: string;
  refreshToken?: string;
  user?: User;
}

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      "/api/v1/auth/login",
      credentials,
    );
    return response.data;
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      "/api/v1/auth/register",
      data,
    );
    return response.data;
  },

  me: async (): Promise<User> => {
    const response = await apiClient.get<User>("/api/v1/users/me");
    return response.data;
  },

  // Added based on Postman "Refresh" endpoint
  // Note: apiClient already handles refresh logic internally,
  // but this is exposed if manual refresh is needed.
  refreshToken: async (
    token: string,
  ): Promise<{ access: string; refresh?: string }> => {
    const response = await apiClient.post("/api/v1/auth/refresh", {
      refreshToken: token,
    });
    return response.data;
  },
};
