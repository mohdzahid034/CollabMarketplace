import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

import { tokenStorage } from "../utils/tokenStorage";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// REQUEST INTERCEPTOR
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = tokenStorage.getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error: AxiosError<{ message?: string; code?: string }>) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url ?? "";

    // Identify authentication endpoints
    const isAuthRequest =
      /\/(login|signup)(\/|$)/i.test(requestUrl);

    // Handle unauthorized requests
    if (status === 401 && !isAuthRequest) {
      tokenStorage.removeToken();

      const currentPath = window.location.pathname;

      if (!["/login", "/signup"].includes(currentPath)) {
        window.location.href = "/login";
      }
    }

    // Preserve the original Axios error
    return Promise.reject(error);
  }
);

export default api;