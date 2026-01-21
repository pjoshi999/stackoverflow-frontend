export interface ApiError {
  response?: {
    data: {
      detail?: string;
      message?: string;
      details?: Array<{ field: string; message: string }>;
      [key: string]: any;
    };
    status: number;
  };
  message: string;
}

export interface HandleApiErrorResponse {
  error: Record<string, string[]>;
  toastMessage: string;
}

export interface BaseResponse {
  access: string;
  refresh: string;
}

export interface AuthPayloads {
  signup: {
    phone_number: string;
    name: string;
    password: string;
  };
  login: {
    username: string;
    password: string;
    phone_number: string;
    otp: string;
  };
  otp: {
    otp: number;
  };
  updateUsername: {
    username: string;
    avatar: number;
  };
  forgotPassword: {
    phone_number: string;
  };
  resetPassword: {
    phone_number: string;
    otp: string;
    password: string;
  };
}

export interface AuthState {
  user: string | null;
  signUpToken: string | null;
  loading: boolean;
  error: Record<string, string[]> | null;
}
