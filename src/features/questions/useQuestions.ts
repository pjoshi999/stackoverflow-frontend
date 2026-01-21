import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { questionService } from "../../services/questionService";
import type { Question } from "../../types";

export const useQuestions = (page = 1, search = "") => {
  return useQuery({
    queryKey: ["questions", page, search],
    queryFn: async () => {
      const response = await questionService.getQuestions({
        page,
        limit: 20,
        q: search,
      });

      // Transform API response to match Frontend Domain Type
      const transformedQuestions: Question[] = response.questions.map(
        (q: any) => ({
          id: q.id.toString(),
          title: q.title,
          body: q.body,
          created_at: q.created_at,
          updated_at: q.updated_at,
          views: q.views || 0,
          upvotes: parseInt(q.vote_count) || 0,
          downvotes: 0, // API only gives net score/count
          tags: q.tags,
          author: {
            id: q.user_id?.toString() || "0", // Fallback if missing
            username: q.username,
          },
          answers: [], // List view doesn't return full answers
          answer_count: q.answer_count,
          vote_count: q.vote_count,
        }),
      );

      return {
        data: transformedQuestions,
        meta: {
          total: response.total,
          page: response.page,
          totalPages: response.totalPages,
        },
      };
    },
    placeholderData: keepPreviousData,
  });
};
