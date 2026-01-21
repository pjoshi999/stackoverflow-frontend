import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  useQuestion,
  useVoteQuestion,
  usePostAnswer,
  useVoteAnswer,
} from "./hooks";
import { Button } from "../../components/ui/form-elements";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Answer, Question, Tag } from "../../types";
import type { RootState } from "../../store/store";
import CommentSection from "../comments/CommentSection";

const answerSchema = z.object({
  body: z.string().min(30, "Answer must be at least 30 characters long"),
});

type AnswerFormInputs = z.infer<typeof answerSchema>;

const QuestionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: question, isLoading, error } = useQuestion(id!);
  const { mutate: voteQuestion } = useVoteQuestion();
  const { mutate: voteAnswer } = useVoteAnswer();
  const { mutate: postAnswer, isPending: isPosting } = usePostAnswer();
  const { user } = useSelector((state: RootState) => state.auth);

  const q = question as Question | undefined;

  const voteCount = q
    ? typeof q.vote_count === "string"
      ? parseInt(q.vote_count)
      : q.vote_count || (q.upvotes && q.downvotes ? q.upvotes - q.downvotes : 0)
    : 0;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AnswerFormInputs>({
    resolver: zodResolver(answerSchema),
  });

  const onSubmit = (data: AnswerFormInputs) => {
    if (!id) return;
    postAnswer(
      { questionId: id, body: data.body },
      {
        onSuccess: () => reset(),
      },
    );
  };

  if (isLoading)
    return (
      <div className="flex justify-center py-16">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-slate-200 border-t-orange-500 rounded-full animate-spin"></div>
          <span className="text-sm text-slate-500">Loading question...</span>
        </div>
      </div>
    );
  if (error || !q)
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-8 rounded-lg text-center">
        Error loading question
      </div>
    );

  return (
    <div className="space-y-4">
      {/* Question Header */}
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-xl md:text-2xl font-semibold text-slate-900 mb-3 break-words">
          {q.title}
        </h1>
        <div className="flex flex-wrap gap-3 md:gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-1">
            <span className="text-slate-500">Asked</span>
            <span className="font-medium">
              {new Date(q.created_at).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-slate-500">Viewed</span>
            <span className="font-medium">{q.views} times</span>
          </div>
        </div>
      </div>

      {/* Question Body */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-6">
        {/* Vote Column */}
        <div className="flex md:flex-col items-center gap-3 md:gap-2 md:pt-1 order-2 md:order-1">
          <button
            onClick={() => voteQuestion({ id: q.id, type: "upvote" })}
            disabled={!user}
            className="p-1 md:p-2 hover:bg-orange-100 rounded disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <svg
              className="w-7 h-7 md:w-9 md:h-9 text-slate-400 group-hover:text-orange-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 4l-8 8h5v8h6v-8h5z" />
            </svg>
          </button>
          <span className="text-xl md:text-2xl font-semibold text-slate-700">
            {voteCount}
          </span>
          <button
            onClick={() => voteQuestion({ id: q.id, type: "downvote" })}
            disabled={!user}
            className="p-1 md:p-2 hover:bg-orange-100 rounded disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <svg
              className="w-7 h-7 md:w-9 md:h-9 text-slate-400 group-hover:text-orange-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 20l8-8h-5V4H9v8H4z" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-4 order-1 md:order-2">
          <div className="prose max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap break-words text-sm md:text-base">
            {q.body}
          </div>

          <div className="flex flex-wrap gap-2">
            {q.tags?.map((tag: string | Tag, i: number) => (
              <span
                key={i}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs rounded border border-slate-200 cursor-pointer transition-colors"
              >
                {typeof tag === "string" ? tag : tag.name}
              </span>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <div className="bg-blue-50 border border-blue-200 p-3 rounded text-xs w-full md:max-w-xs">
              <div className="text-slate-600 mb-2">
                asked {new Date(q.created_at).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-2">
                <Link to={`/users/${q.user_id}`}>
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded flex items-center justify-center text-white text-sm font-bold">
                    {(q.username || q.author?.username || "?")[0].toUpperCase()}
                  </div>
                </Link>
                <Link
                  to={`/users/${q.user_id}`}
                  className="hover:text-blue-600"
                >
                  <div className="font-semibold text-slate-900">
                    {q.username || q.author?.username || "Unknown"}
                  </div>
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <CommentSection commentable_type="question" commentable_id={q.id} />
          </div>
        </div>
      </div>

      {/* Answers Section */}
      <div className="pt-6 border-t-2 border-slate-200">
        <h2 className="text-lg md:text-xl font-semibold text-slate-900 mb-4">
          {q.answers?.length || 0}{" "}
          {q.answers?.length === 1 ? "Answer" : "Answers"}
        </h2>
        <div className="space-y-6">
          {q.answers?.map((answer: Answer) => {
            const answerVoteCount =
              typeof answer.vote_count === "string"
                ? parseInt(answer.vote_count)
                : answer.vote_count ||
                  (answer.upvotes && answer.downvotes
                    ? answer.upvotes - answer.downvotes
                    : 0);

            return (
              <div
                key={answer.id}
                className="flex flex-col md:flex-row gap-4 md:gap-6 pb-6 border-b border-slate-200 last:border-0"
              >
                {/* Vote Column */}
                <div className="flex md:flex-col items-center gap-3 md:gap-2 md:pt-1 order-2 md:order-1">
                  <button
                    onClick={() =>
                      voteAnswer({ id: answer.id, type: "upvote" })
                    }
                    disabled={!user}
                    className="p-1 md:p-2 hover:bg-orange-100 rounded disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    <svg
                      className="w-7 h-7 md:w-9 md:h-9 text-slate-400 group-hover:text-orange-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 4l-8 8h5v8h6v-8h5z" />
                    </svg>
                  </button>
                  <span className="text-lg md:text-xl font-semibold text-slate-700">
                    {answerVoteCount}
                  </span>
                  <button
                    onClick={() =>
                      voteAnswer({ id: answer.id, type: "downvote" })
                    }
                    disabled={!user}
                    className="p-1 md:p-2 hover:bg-orange-100 rounded disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    <svg
                      className="w-7 h-7 md:w-9 md:h-9 text-slate-400 group-hover:text-orange-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 20l8-8h-5V4H9v8H4z" />
                    </svg>
                  </button>
                  {answer.is_accepted && (
                    <svg
                      className="w-7 h-7 md:w-9 md:h-9 text-green-500 mt-0 md:mt-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  )}
                </div>

                {/* Answer Content */}
                <div className="flex-1 space-y-3 order-1 md:order-2">
                  <div className="prose max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap wrap-break-word text-sm md:text-base">
                    {answer.body}
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-slate-50 border border-slate-200 p-3 rounded text-xs w-full md:max-w-xs">
                      <div className="text-slate-600 mb-2">
                        answered{" "}
                        {new Date(answer.created_at).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2">
                        <Link to={`/users/${answer.user_id}`}>
                          <div className="w-7 h-7 bg-linear-to-br from-slate-400 to-slate-600 rounded flex items-center justify-center text-white text-xs font-bold">
                            {(answer.username ||
                              answer.author?.username ||
                              "?")[0].toUpperCase()}
                          </div>
                        </Link>
                        <Link
                          to={`/users/${answer.user_id}`}
                          className="hover:text-blue-600"
                        >
                          <div className="font-semibold text-slate-900">
                            {answer.username ||
                              answer.author?.username ||
                              "Unknown"}
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Post Answer Form */}
      <div className="pt-6 border-t-2 border-slate-200">
        <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-4">
          Your Answer
        </h3>
        {!user ? (
          <div className="bg-yellow-50 border border-yellow-200 p-4 md:p-6 rounded-lg text-center">
            <p className="text-slate-700 mb-4 text-sm md:text-base">
              You must be logged in to post an answer
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/login">
                <Button variant="outline" className="w-full sm:w-auto">
                  Log in
                </Button>
              </Link>
              <Link to="/register">
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 w-full sm:w-auto">
                  Sign up
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <textarea
                className="w-full min-h-[150px] p-3 md:p-4 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Write your answer here. Be clear and concise..."
                {...register("body")}
              />
              {errors.body && (
                <p className="text-red-600 text-xs mt-2">
                  {errors.body.message}
                </p>
              )}
            </div>
            <Button
              type="submit"
              disabled={isPosting}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 w-full sm:w-auto"
            >
              {isPosting ? "Posting..." : "Post Your Answer"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default QuestionDetail;
