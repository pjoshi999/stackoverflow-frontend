export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

export interface APIError {
  message: string;
  field?: string;
}

export interface User {
  id: string;
  username: string;
  email?: string;
  reputation?: number;
  created_at?: string;
  question_count?: number;
  answer_count?: number;
  recent_questions?: Question[];
  recent_answers?: Answer[];
}

export interface Tag {
  id: string;
  name: string;
  description?: string;
}

export interface Answer {
  id: string;
  body: string;
  created_at: string;
  updated_at?: string;
  upvotes: number;
  downvotes: number;
  is_accepted: boolean;
  question_id: string;
  author?: User; // Made optional as API might return flat structure
  user_id?: number;
  username?: string;
  vote_count?: string;
  question_title?: string;
}

export interface Comment {
  id: string;
  body: string;
  created_at: string;
  updated_at?: string;
  author?: User; // Made optional
  user_id?: number;
  username?: string;
  vote_count: number;
}

export interface Question {
  id: string;
  title: string;
  body: string;
  created_at: string;
  updated_at?: string;
  views: number;
  upvotes: number;
  downvotes: number;
  tags: Tag[] | string[];
  author?: User; // Made optional as API might return flat structure
  user_id?: number; // Based on user JSON
  username?: string;
  answers: Answer[];
  accepted_answer_id?: string | null;
  // Fields from API raw response might need normalization
  vote_count?: string;
  answer_count?: string;
}
