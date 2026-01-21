import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { commentService } from "./commentService";
import { toast } from "sonner";
import { handleApiError } from "../../lib/apiHelpers";

export const useComments = (
  commentable_type: "question",
  commentable_id: string,
) => {
  return useQuery({
    queryKey: ["comments", commentable_type, commentable_id],
    queryFn: () => commentService.getComments(commentable_type, commentable_id),
    enabled: !!commentable_id,
  });
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => commentService.createComment(data),
    onSuccess: (_, variables) => {
      toast.success("Comment created successfully");
      queryClient.invalidateQueries({
        queryKey: [
          "comments",
          variables.commentable_type,
          variables.commentable_id,
        ],
      });
    },
    onError: (error) => handleApiError(error as any),
  });
};
