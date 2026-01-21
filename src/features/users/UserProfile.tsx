import React from "react";
import { useParams, Link } from "react-router-dom";
import { useUserProfile } from "./useUserProfile";
import { useTopUsers } from "./useUserProfile";

const UserProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: user, isLoading, error } = useUserProfile(id ?? "");
  const { data: topUsers } = useTopUsers();

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-slate-200 border-t-orange-500 rounded-full animate-spin"></div>
          <span className="text-sm text-slate-500">Loading profile...</span>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-8 rounded-lg text-center">
        Error loading user profile. Please try again.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* User Header Card */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center text-white text-3xl font-bold">
            {user.username[0].toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              {user.username}
            </h1>
            <p className="text-sm text-slate-600 mt-1">{user.email}</p>
            <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
              <span>Member since</span>
              <span className="font-medium text-slate-700">
                {user.created_at
                  ? new Date(user.created_at).toLocaleDateString()
                  : "N/A"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
          <div className="text-sm text-slate-600 mb-1">Reputation</div>
          <div className="text-3xl font-bold text-orange-600">
            {user.reputation}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
          <div className="text-sm text-slate-600 mb-1">Questions</div>
          <div className="text-3xl font-bold text-slate-900">
            {user.question_count}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
          <div className="text-sm text-slate-600 mb-1">Answers</div>
          <div className="text-3xl font-bold text-slate-900">
            {user.answer_count}
          </div>
        </div>
      </div>

      {/* Recent Questions */}
      {user.recent_questions && user.recent_questions.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">
            Recent Questions
          </h2>
          <div className="space-y-4">
            {user.recent_questions.map((question) => (
              <div
                key={question.id}
                className="pb-4 border-b border-slate-200 last:border-0 last:pb-0"
              >
                <Link
                  to={`/questions/${question.id}`}
                  className="text-blue-600 hover:text-blue-700 font-medium text-base leading-relaxed block mb-2"
                >
                  {question.title}
                </Link>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-4 h-4 text-orange-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 4l-8 8h5v8h6v-8h5z" />
                    </svg>
                    <span className="font-medium">{question.vote_count}</span>
                    <span className="text-slate-500">votes</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-4 h-4 text-slate-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                      />
                    </svg>
                    <span className="font-medium">{question.answer_count}</span>
                    <span className="text-slate-500">answers</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-slate-500">asked</span>
                    <span className="font-medium">
                      {question.created_at
                        ? new Date(question.created_at).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Answers */}
      {user.recent_answers && user.recent_answers.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">
            Recent Answers
          </h2>
          <div className="space-y-4">
            {user.recent_answers.map((answer) => (
              <div
                key={answer.id}
                className="pb-4 border-b border-slate-200 last:border-0 last:pb-0"
              >
                <Link
                  to={`/questions/${answer.question_id}`}
                  className="text-blue-600 hover:text-blue-700 font-medium text-base leading-relaxed block mb-2"
                >
                  {answer.question_title || "View Question"}
                </Link>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-4 h-4 text-orange-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 4l-8 8h5v8h6v-8h5z" />
                    </svg>
                    <span className="font-medium">{answer.vote_count}</span>
                    <span className="text-slate-500">votes</span>
                  </div>
                  {answer.is_accepted && (
                    <div className="flex items-center gap-1">
                      <svg
                        className="w-4 h-4 text-green-500"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                      <span className="font-medium text-green-600">
                        Accepted
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <span className="text-slate-500">answered</span>
                    <span className="font-medium">
                      {answer.created_at
                        ? new Date(answer.created_at).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {(!user.recent_questions || user.recent_questions.length === 0) &&
        (!user.recent_answers || user.recent_answers.length === 0) && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-8 text-center">
            <p className="text-slate-600">
              This user hasn't posted any questions or answers yet.
            </p>
          </div>
        )}

      {/* Top Users Sidebar */}
      {topUsers && topUsers.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <svg
              className="w-5 h-5 text-orange-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z" />
            </svg>
            Top Users
          </h2>
          <div className="space-y-3">
            {topUsers.map((topUser, index) => (
              <Link
                key={topUser.id}
                to={`/users/${topUser.id}`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
              >
                <div className="flex items-center gap-3">
                  <div className="text-sm font-bold text-slate-400 w-6">
                    #{index + 1}
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded flex items-center justify-center text-white text-sm font-bold">
                    {topUser.username[0].toUpperCase()}
                  </div>
                  <span className="font-medium text-slate-900">
                    {topUser.username}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-lg font-bold text-orange-600">
                    {topUser.reputation}
                  </span>
                  <span className="text-xs text-slate-500">rep</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
