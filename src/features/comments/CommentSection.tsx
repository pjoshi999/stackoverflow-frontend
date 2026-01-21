import React from "react";
import { useComments } from "./useComments";
import CreateComment from "./CreateComment";
import { Link } from "react-router-dom";
import type { Comment } from "../../types";

interface CommentSectionProps {
  commentable_type: "question";
  commentable_id: string;
}

const CommentSection: React.FC<CommentSectionProps> = ({
  commentable_type,
  commentable_id,
}) => {
  const {
    data: comments,
    isLoading,
    error,
  } = useComments(commentable_type, commentable_id);

  return (
    <div className="pt-4 border-t border-slate-800">
      <h3 className="text-lg font-semibold text-slate-200 mb-2">Comments</h3>
      {isLoading ? (
        <div className="text-slate-400">Loading comments...</div>
      ) : error ? (
        <div className="text-red-400">Error loading comments.</div>
      ) : (
        <div className="space-y-4">
          {comments?.map((comment: Comment) => (
            <div
              key={comment.id}
              className="text-sm text-slate-400 border-b border-slate-800 pb-2 last:border-0"
            >
              <p className="mb-1">{comment.body}</p>
              <div className="flex items-center gap-2 text-xs">
                <Link
                  to={`/users/${comment.user_id || comment.author?.id}`}
                  className="text-emerald-400 hover:underline"
                >
                  {comment.username || comment.author?.username}
                </Link>
                <span className="text-slate-500">
                  {new Date(comment.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
          <CreateComment
            commentable_id={commentable_id}
            commentable_type={commentable_type}
          />
        </div>
      )}
    </div>
  );
};

export default CommentSection;
