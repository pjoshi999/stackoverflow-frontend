import { apiClient } from "../../services/apiClient";
import type { User } from "../../types";

export const userService = {
  getProfile: async (id: string): Promise<User> => {
    const response = await apiClient.get<User>(`/api/v1/users/${id}`);
    return response.data;
  },

  getTopUsers: async (): Promise<User[]> => {
    const response = await apiClient.get<User[]>("/api/v1/users/top");
    return response.data;
  },
};
