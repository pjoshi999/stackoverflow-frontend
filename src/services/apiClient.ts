import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  AxiosHeaders,
} from "axios";
import Cookies from "js-cookie";

/**
 * Strongly-typed config that extends AxiosRequestConfig
 * with retry and public endpoint flags.
 */
interface OriginalRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
  _publicEndpoint?: boolean;
}

/**
 * Response shape for token refresh
 */
interface TokenRefreshResponse {
  access: string;
  refresh?: string;
}

/**
 * Public API endpoints that do not require auth
 */
const PUBLIC_ENDPOINTS = [
  "/api/v1/auth/login",
  "/api/v1/auth/register",
  "/api/v1/questions",
  "/api/v1/users",
  "/api/users/top",
  "/health",
  "/comments",
];

/**
 * Utility: Redirect user to sign-in and clear tokens
 */
function handleAuthFailure(): void {
  Cookies.remove("token");
  Cookies.remove("refreshToken");
  if (typeof window !== "undefined") {
    window.location.replace("/signin");
  }
}

/**
 * Utility: Perform token refresh
 */
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const API_BASE_URL = `${API_URL}`;

async function performTokenRefresh(): Promise<string> {
  const refresh = Cookies.get("refreshToken");
  if (!refresh) {
    throw new Error("No refresh token available");
  }
  const response = await axios.post<TokenRefreshResponse>(
    `${API_BASE_URL}/api/v1/auth/refresh/`,
    { refresh },
  );
  const newAccess = response.data.access;
  Cookies.set("token", newAccess, { secure: true, sameSite: "lax" });
  if (response.data.refresh) {
    Cookies.set("refreshToken", response.data.refresh, {
      secure: true,
      sameSite: "lax",
    });
  }
  return newAccess;
}

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let refreshSubscribers: Array<(token: string) => void> = [];

/**
 * Add subscriber for token refresh
 */
function subscribeTokenRefresh(cb: (token: string) => void): void {
  refreshSubscribers.push(cb);
}

/**
 * Notify all subscribers when new token is available
 */
function onRefreshed(token: string): void {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
}

// Request interceptor: attach tokens or block
apiClient.interceptors.request.use(
  (config) => {
    const original = config as OriginalRequestConfig;
    const url = config.url ?? "";

    // Mark public endpoints
    if (PUBLIC_ENDPOINTS.some((ep) => url.includes(ep))) {
      original._publicEndpoint = true;
    }

    const accessToken = Cookies.get("token");
    // const refreshToken = Cookies.get("refreshToken");

    // Case 1 & 2: no tokens or expired access without refresh
    // if (!accessToken && !refreshToken) {
    //   handleAuthFailure();
    //   throw new axios.Cancel("No tokens");
    // }

    // Attach token (access or guest)
    const token = accessToken;
    if (token && config.headers) {
      (config.headers as AxiosHeaders).set("Authorization", `Bearer ${token}`);
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// Response interceptor: handle 401, refresh logic
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as OriginalRequestConfig;
    const status = error.response?.status;

    // Case 5: public endpoints return error directly
    if (originalRequest._publicEndpoint) {
      return Promise.reject(error);
    }

    // Only handle 401 once
    if (status === 401 && !originalRequest._retry) {
      // console.log("error", error);
      originalRequest._retry = true;

      if (
        (error.response?.data as { detail?: string })?.detail ===
        "User not found"
      ) {
        // Case 3: user not found
        handleAuthFailure();
        return Promise.reject(error);
      }

      // Attempt refresh if there is refresh token
      const refreshToken = Cookies.get("refreshToken");
      if (!refreshToken) {
        // Case 2: expired access, no refresh -> signin
        handleAuthFailure();
        return Promise.reject(error);
      }

      // If already refreshing, queue requests
      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh((newToken: string) => {
            if (originalRequest.headers) {
              (originalRequest.headers as AxiosHeaders).set(
                "Authorization",
                `Bearer ${newToken}`,
              );
            }
            resolve(apiClient(originalRequest));
          });
        });
      }

      isRefreshing = true;
      try {
        const newAccess = await performTokenRefresh();
        // Notify queue
        onRefreshed(newAccess);
        // Retry original
        if (originalRequest.headers) {
          (originalRequest.headers as AxiosHeaders).set(
            "Authorization",
            `Bearer ${newAccess}`,
          );
        }
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Refresh failed: redirect to signin
        handleAuthFailure();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);
