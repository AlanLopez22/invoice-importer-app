import axios, { AxiosError } from 'axios';
import { authService } from './auth-service';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

let getAccessTokenSilently: (() => Promise<string>) | null = null;

export function setTokenGetter(getter: () => Promise<string>) {
  getAccessTokenSilently = getter;
}

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  async (config) => {
    if (getAccessTokenSilently) {
      const token = await getAccessTokenSilently();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

let onUnauthorized: (() => void) | null = null;

export function setUnauthorizedHandler(handler: () => void) {
  onUnauthorized = handler;
}

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      onUnauthorized?.();
      // Handle unauthorized - redirect to login
      authService.removeToken();
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;