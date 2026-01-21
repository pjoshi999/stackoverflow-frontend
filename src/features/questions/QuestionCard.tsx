import React from "react";
import { Link } from "react-router-dom";
import type { Question } from "../../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { questionService } from "../../services/questionService";

interface QuestionCardProps {
  question: Question;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question }) => {
  const queryClient = useQueryClient();

  const voteMutation = useMutation({
    mutationFn: ({ id, type }: { id: string; type: "upvote" | "downvote" }) =>
      questionService.voteQuestion(id, type),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
  });

  const handleVote = (type: "upvote" | "downvote") => {
    voteMutation.mutate({ id: question.id, type });
  };

  const voteCount =
    typeof question.vote_count === "string"
      ? parseInt(question.vote_count)
      : question.vote_count ||
        (question.upvotes && question.downvotes
          ? question.upvotes - question.downvotes
          : 0);

  return (
    <div className="p-4 flex gap-4 bg-white hover:bg-slate-100 transition-colors border-b border-slate-300">
      {/* Stats Column */}
      <div className="flex flex-col items-center gap-2 text-xs text-slate-600 min-w-[50px]">
        <button
          onClick={() => handleVote("upvote")}
          className="p-2 rounded-full hover:bg-slate-300 text-slate-700 transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>

        <div
          className={`font-semibold text-lg ${
            voteCount > 0 ? "text-slate-900" : "text-slate-600"
          }`}
        >
          {voteCount}
        </div>

        <button
          onClick={() => handleVote("downvote")}
          className="p-2 rounded-full hover:bg-slate-300 text-slate-700 transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 space-y-2">
        <Link
          to={`/questions/${question.id}`}
          className="text-lg font-medium text-emerald-700 hover:text-emerald-800 block leading-tight"
        >
          {question.title}
        </Link>

        <p className="text-sm text-slate-700 line-clamp-2 leading-relaxed">
          {question.body}
        </p>

        <div className="flex items-center justify-between gap-2 pt-1">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {question.tags?.map((tag: any, i: number) => (
              <span
                key={i}
                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 
                           text-slate-700 text-xs rounded-md 
                           border border-slate-300 cursor-pointer transition-colors"
              >
                {typeof tag === "string" ? tag : tag.name}
              </span>
            ))}
          </div>

          {/* Author */}
          <div className="flex items-center gap-2 text-xs text-slate-600 flex-shrink-0">
            <Link to={`/users/${question.author?.id}`}>
              <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {(question.author?.username || "?")[0].toUpperCase()}
              </div>
            </Link>

            <Link to={`/users/${question.author?.id}`}>
              <span className="font-medium text-slate-800 hover:text-slate-900">
                {question.author?.username || "Unknown"}
              </span>
            </Link>

            <span className="text-slate-500">
              asked {new Date(question.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
