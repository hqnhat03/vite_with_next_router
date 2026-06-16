import { ROUTERS } from '@/constants';
import { getStoredLanguage } from '@/lib/language';
import { useUserStore } from '@/store/useUserStore';
import { getAccessToken } from '@/utils/storage';
import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';

export interface ApiResponse<T = unknown> {
  status: 'success' | 'error';
  message?: string;
  errors?: unknown; // For validation errors
  code?: string | number;
  data?: T;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface PaginatedData<T> {
  current_page: number;
  data: T[];
  first_page_url: string;
  from: number | null;
  last_page: number;
  last_page_url: string;
  links: PaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number | null;
  total: number;
}

const baseURL = import.meta.env.VITE_URL || 'http://localhost:8000/api';

type RefreshTokenResponse = {
  access_token: string;
};

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
  _skipAuthRefresh?: boolean;
};

type PendingRequest = {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
};

const defaultHeaders = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

const isUnauthorizedPayload = (data?: ApiResponse) => {
  return data?.status === 'error' && Number(data.code) === 401;
};

const hasAuthenticatedContext = (config?: InternalAxiosRequestConfig) => {
  if (getAccessToken()) {
    return true;
  }

  const authorizationHeader = config?.headers?.Authorization;
  return typeof authorizationHeader === 'string' && authorizationHeader.length > 0;
};

const applyRequestHeaders = (config: InternalAxiosRequestConfig) => {
  config.headers = config.headers ?? {};
  config.headers['Accept-Language'] = getStoredLanguage();

  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
};

const axiosInstance = axios.create({
  baseURL,
  timeout: 10000,
  headers: defaultHeaders,
});

const refreshClient = axios.create({
  baseURL,
  timeout: 10000,
  headers: defaultHeaders,
});

let isRefreshing = false;
let pendingRequests: PendingRequest[] = [];

const resolvePendingRequests = (error: unknown, token?: string) => {
  pendingRequests.forEach(({ resolve, reject }) => {
    if (token) {
      resolve(token);
      return;
    }

    reject(error);
  });

  pendingRequests = [];
};

const handleAuthFailure = () => {
  useUserStore.getState().clearUser();

  if (typeof window !== 'undefined' && window.location.pathname !== ROUTERS.LOGIN) {
    window.location.href = ROUTERS.LOGIN;
  }
};

const refreshAccessToken = async () => {
  const currentToken = getAccessToken();

  if (!currentToken) {
    throw new Error('Missing access token');
  }

  const response = await refreshClient.get<ApiResponse<RefreshTokenResponse>>('/student/refresh', {
    headers: {
      Authorization: `Bearer ${currentToken}`,
    },
  });

  const newToken = response.data?.data?.access_token;

  if (!newToken) {
    throw new Error('Refresh token response is missing access_token');
  }

  useUserStore.getState().setAccessToken(newToken);

  return newToken;
};

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    return applyRequestHeaders(config);
  },
  (error) => {
    return Promise.reject(error);
  }
);

refreshClient.interceptors.request.use(
  (config) => {
    return applyRequestHeaders(config);
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    const data = response.data as ApiResponse;

    if (isUnauthorizedPayload(data) && hasAuthenticatedContext(response.config)) {
      handleAuthFailure();
      return Promise.reject(data);
    }

    // Some APIs return 200 OK but with an error status in the payload
    if (data && data.status === 'error') {
      return Promise.reject(data);
    }

    return data as never;
  },
  async (error: AxiosError<ApiResponse>) => {
    const status = error.response?.status;
    const data = error.response?.data as ApiResponse | undefined;
    const originalRequest = error.config as RetryableRequestConfig | undefined;

    if (isUnauthorizedPayload(data) && hasAuthenticatedContext(originalRequest)) {
      handleAuthFailure();
      return Promise.reject(data);
    }

    if (status === 401 && originalRequest && !originalRequest._retry && !originalRequest._skipAuthRefresh) {
      const currentToken = getAccessToken();

      if (!currentToken) {
        handleAuthFailure();
        return Promise.reject(data ?? error);
      }

      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          pendingRequests.push({
            resolve: (token) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }

              resolve(axiosInstance(originalRequest));
            },
            reject,
          });
        });
      }

      isRefreshing = true;

      try {
        const newToken = await refreshAccessToken();

        resolvePendingRequests(null, newToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
        }

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        resolvePendingRequests(refreshError);
        handleAuthFailure();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    if (status === 401) {
      console.error('Unauthorized access. Redirecting to login...');
    } else if (status === 403) {
      console.error('Forbidden access.');
    } else if (status === 404) {
      console.error('Resource not found.');
    } else if (status && status >= 500) {
      console.error('Server error.');
    } else if (!status) {
      console.error('Network error or server is down.');
    }

    if (data && data.status === 'error') {
      return Promise.reject(data);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
