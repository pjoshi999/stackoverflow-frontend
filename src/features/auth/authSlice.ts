import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { handleApiError } from "../../lib/apiHelpers";
import { authService } from "../../services/authService";
import type { User } from "../../types";

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

interface AuthResponse {
  user?: User;
  token: string;
  refreshToken: string;
}

// Async thunk for login
export const loginUser = createAsyncThunk<
  AuthResponse,
  any,
  { rejectValue: string }
>("auth/loginUser", async (credentials, { rejectWithValue }) => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/v1/auth/login`,
      credentials,
    );
    toast.success("Login successful");
    return response.data;
  } catch (error: any) {
    handleApiError(error);
    return rejectWithValue(error.response?.data?.message || "Login failed");
  }
});

// Async thunk for registration
export const registerUser = createAsyncThunk<
  AuthResponse,
  any,
  { rejectValue: string }
>("auth/registerUser", async (userData, { rejectWithValue }) => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/v1/auth/register`,
      userData,
    );
    toast.success("Registration successful");
    return response.data;
  } catch (error: any) {
    handleApiError(error);
    return rejectWithValue(
      error.response?.data?.message || "Registration failed",
    );
  }
});

const initialState: AuthState = {
  user: null,
  token: Cookies.get("token") || null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      Cookies.remove("token");
      Cookies.remove("refreshToken");
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user || null;
        state.token = action.payload.token;
        if (action.payload.token) {
          Cookies.set("token", action.payload.token, {
            expires: 7,
            secure: true,
          });
          Cookies.set("refreshToken", action.payload.refreshToken, {
            expires: 30,
            secure: true,
          });
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.token) {
          state.token = action.payload.token;
          Cookies.set("token", action.payload.token, {
            expires: 7,
            secure: true,
          });
          Cookies.set("refreshToken", action.payload.refreshToken, {
            expires: 30,
            secure: true,
          });
        }
        if (action.payload.user) {
          state.user = action.payload.user;
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch Current User
      .addCase(fetchCurrentUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.loading = false;
        // If fetching user fails, we might want to clear the session or just leave user as null
        state.user = null;
      });
  },
});

export const fetchCurrentUser = createAsyncThunk<
  User,
  void,
  { rejectValue: string }
>("auth/fetchCurrentUser", async (_, { rejectWithValue }) => {
  try {
    const user = await authService.me();
    return user;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Failed to fetch user",
    );
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
