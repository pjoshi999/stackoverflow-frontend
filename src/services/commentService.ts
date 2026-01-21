import { apiClient } from "./apiClient";

export interface CreateCommentPayload {
  commentable_type: "question" | "answer";
  commentable_id: string;
  body: string;
}

export const commentService = {
  createComment: async (payload: CreateCommentPayload): Promise<any> => {
    const response = await apiClient.post("/api/v1/comments", payload);
    return response.data;
  },
};
