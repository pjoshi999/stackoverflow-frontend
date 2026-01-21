import { apiClient } from "./apiClient";
import type { User } from "../types";

export const userService = {
  getTopUsers: async (): Promise<User[]> => {
    const response = await apiClient.get<User[]>("/api/v1/users/top");
    return response.data;
  },

  getUserProfile: async (id: string): Promise<User> => {
    const response = await apiClient.get<User>(`/api/v1/users/${id}`);
    return response.data;
  },
};
