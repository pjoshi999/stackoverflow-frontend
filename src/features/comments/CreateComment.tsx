import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateComment } from "./useComments";
import { Button } from "../../components/ui/form-elements";

const commentSchema = z.object({
  body: z.string().min(5, "Comment must be at least 5 characters long"),
});

type CommentFormInputs = z.infer<typeof commentSchema>;

interface CreateCommentProps {
  commentable_type: "question" | "answer";
  commentable_id: string;
}

const CreateComment: React.FC<CreateCommentProps> = ({
  commentable_type,
  commentable_id,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentFormInputs>({
    resolver: zodResolver(commentSchema),
  });

  const { mutate: createComment, isPending } = useCreateComment();

  const onSubmit = (data: CommentFormInputs) => {
    createComment(
      { ...data, commentable_type, commentable_id },
      {
        onSuccess: () => reset(),
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
      <input
        type="text"
        placeholder="Add a comment..."
        className="flex-grow p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        {...register("body")}
      />
      <Button
        type="submit"
        disabled={isPending}
        className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500"
      >
        {isPending ? "Adding..." : "Add"}
      </Button>
      {errors.body && (
        <p className="text-red-500 text-xs mt-1">{errors.body.message}</p>
      )}
    </form>
  );
};

export default CreateComment;
