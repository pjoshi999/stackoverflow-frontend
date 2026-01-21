import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "../../services/apiClient";
import { answerService } from "../../services/answerService";
import type { Answer, Question } from "../../types";
import { toast } from "sonner";
import { handleApiError } from "../../lib/apiHelpers";

export const useQuestion = (id: string) => {
  return useQuery({
    queryKey: ["question", id],
    queryFn: async () => {
      const response = await apiClient.get(`/api/v1/questions/${id}`);
      return response.data as Question;
    },
    enabled: !!id,
  });
};

export const useAnswers = (questionId: string) => {
  return useQuery({
    queryKey: ["answers", questionId],
    queryFn: async () => {
      const response = await apiClient.get(
        `/api/v1/questions/${questionId}/answers`,
      );
      return response.data as Answer[];
    },
    enabled: !!questionId,
  });
};

export const useVoteQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      type,
    }: {
      id: string;
      type: "upvote" | "downvote";
    }) => {
      await apiClient.post(`/api/v1/questions/${id}/vote`, { vote_type: type });
    },
    onSuccess: (_, { id }) => {
      // toast.success("Voted successfully"); // Too noisy for votes usually
      queryClient.invalidateQueries({ queryKey: ["question", id] });
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
    onError: (error) => handleApiError(error as any),
  });
};

export const useVoteAnswer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      type,
    }: {
      id: string;
      type: "upvote" | "downvote";
    }) => {
      await answerService.voteAnswer(id, type);
    },
    onSuccess: () => {
      // toast.success("Voted successfully");
      queryClient.invalidateQueries({ queryKey: ["question"] });
    },
    onError: (error) => handleApiError(error as any),
  });
};

export const usePostAnswer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      questionId,
      body,
    }: {
      questionId: string;
      body: string;
    }) => {
      await apiClient.post("/api/v1/answers", {
        question_id: Number(questionId),
        body,
      });
    },
    onSuccess: (_, { questionId }) => {
      toast.success("Answer posted successfully");
      queryClient.invalidateQueries({ queryKey: ["question", questionId] });
      queryClient.invalidateQueries({ queryKey: ["answers", questionId] });
    },
    onError: (error) => handleApiError(error as any),
  });
};

export const useCreateQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      title: string;
      body: string;
      tags: string[];
    }) => {
      await apiClient.post("/api/v1/questions", data);
    },
    onSuccess: () => {
      toast.success("Question created successfully");
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
    onError: (error) => handleApiError(error as any),
  });
};
