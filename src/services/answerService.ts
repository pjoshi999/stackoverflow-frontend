import { apiClient } from "./apiClient";

export const answerService = {
  voteAnswer: async (
    id: string,
    type: "upvote" | "downvote",
  ): Promise<{ message: string }> => {
    const response = await apiClient.post(`/api/v1/answers/${id}/vote`, {
      vote_type: type,
    });
    return response.data;
  },
};