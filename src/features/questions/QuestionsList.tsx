import React, { useState } from "react";
import { useQuestions } from "./useQuestions";
import QuestionCard from "./QuestionCard";
import { Button } from "../../components/ui/form-elements";
import { Link, useSearchParams } from "react-router-dom";
import type { Question } from "../../types";

const QuestionsList: React.FC = () => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const [page, setPage] = useState(1);
  const [prevQ, setPrevQ] = useState(q);

  if (q !== prevQ) {
    setPrevQ(q);
    setPage(1);
  }

  const { data, isLoading, error } = useQuestions(page, q);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {q ? `Search Results` : "All Questions"}
          </h1>
          {q && (
            <p className="text-sm text-slate-600 mt-1">Results for "{q}"</p>
          )}
        </div>
        <Link to="/questions/ask">
          <Button className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-sm">
            Ask Question
          </Button>
        </Link>
      </div>

      {/* Stats Bar */}
      <div className="flex items-center justify-between py-3 border-b border-slate-200">
        <div className="text-sm text-slate-600">
          {data?.data ? (
            <span className="font-medium text-slate-900">
              {data.data.length}
            </span>
          ) : (
            "..."
          )}{" "}
          questions
        </div>
      </div>

      {/* Questions List */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-3 border-slate-200 border-t-orange-500 rounded-full animate-spin"></div>
            <span className="text-sm text-slate-500">Loading questions..</span>
          </div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-lg text-center">
          <svg
            className="w-12 h-12 mx-auto mb-3 text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="font-medium">Failed to load questions</p>
          <p className="text-sm mt-1">Please try again later</p>
        </div>
      ) : (
        <>
          <div className="divide-y divide-slate-200 border-t border-slate-200">
            {data?.data?.map((question: Question) => (
              <QuestionCard key={question.id} question={question} />
            ))}
            {data?.data?.length === 0 && (
              <div className="py-16 text-center">
                <svg
                  className="w-16 h-16 mx-auto mb-4 text-slate-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">
                  No questions found
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  Be the first to ask a question!
                </p>
                <Link to="/questions/ask">
                  <Button className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700">
                    Ask Question
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Pagination */}
          {data?.data && data.data.length > 0 && (
            <div className="flex justify-between items-center pt-6 pb-2">
              <Button
                variant="outline"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="disabled:opacity-50"
              >
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Prev
              </Button>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">Page</span>
                <span className="px-3 py-1 bg-orange-50 text-orange-600 font-medium text-sm rounded border border-orange-200">
                  {page}
                </span>
              </div>
              <Button
                variant="outline"
                onClick={() => setPage((p) => p + 1)}
                disabled={!data || data.data.length < 20}
                className="disabled:opacity-50"
              >
                Next
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default QuestionsList;
