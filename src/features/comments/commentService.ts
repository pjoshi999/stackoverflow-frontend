import { apiClient } from "../../services/apiClient";
import type { Comment } from "../../types";

export interface CreateCommentPayload {
  commentable_type: "question" | "answer";
  commentable_id: string;
  body: string;
}

export const commentService = {
  getComments: async (
    commentable_type: "question" | "answer",
    commentable_id: string,
  ): Promise<Comment[]> => {
    const response = await apiClient.get<Comment[]>(
      `/api/v1/${commentable_type}s/${commentable_id}/comments`,
    );
    return response.data;
  },

  createComment: async (data: CreateCommentPayload): Promise<Comment> => {
    const response = await apiClient.post<Comment>("/api/v1/comments", data);
    return response.data;
  },
};
