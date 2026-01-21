import { apiClient } from "./apiClient";
import type { Question } from "../types";

export interface QuestionsParams {
  page?: number;
  limit?: number;
  q?: string;
  tags?: string;
}

export interface CreateQuestionPayload {
  title: string;
  body: string;
  tags: string[];
}

// Response shape wrapper for list
interface QuestionsResponse {
  questions: Question[];
  total: number;
  page: number;
  totalPages: number;
}

export const questionService = {
  getQuestions: async (
    params: QuestionsParams = {},
  ): Promise<QuestionsResponse> => {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.append("page", params.page.toString());
    if (params.limit) searchParams.append("limit", params.limit.toString());
    if (params.q) searchParams.append("q", params.q);
    if (params.tags) searchParams.append("tags", params.tags);

    const response = await apiClient.get<QuestionsResponse>(
      `/api/v1/questions?${searchParams.toString()}`,
    );
    return response.data;
  },

  getQuestion: async (id: string): Promise<Question> => {
    const response = await apiClient.get<Question>(`/api/v1/questions/${id}`);
    return response.data;
  },

  createQuestion: async (data: CreateQuestionPayload): Promise<Question> => {
    const response = await apiClient.post<Question>("/api/v1/questions", data);
    return response.data;
  },

  voteQuestion: async (
    id: string,
    type: "upvote" | "downvote",
  ): Promise<{ message: string }> => {
    const response = await apiClient.post(`/api/v1/questions/${id}/vote`, {
      vote_type: type,
    });
    return response.data;
  },
};
