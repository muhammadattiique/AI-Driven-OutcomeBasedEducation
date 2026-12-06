import axios from 'axios';

/**
 * Backend-Ready Configuration
 * ---------------------------
 * Controlled via environment variables in .env:
 * - VITE_API_BASE_URL: Spring Boot Core REST API (default http://localhost:8080/api)
 * - VITE_AI_API_BASE_URL: Python FastAPI / LangChain AI API (default http://localhost:8000/api)
 * - VITE_USE_MOCK_DATA: When 'true', service modules resolve against the local
 *   dataset. Set to 'false' when connecting to live Spring Boot & FastAPI backends.
 */
export const API_CONFIG = {
  CORE_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  AI_BASE_URL: import.meta.env.VITE_AI_API_BASE_URL || 'http://localhost:8000/api',
  USE_MOCK_DATA: import.meta.env.VITE_USE_MOCK_DATA !== 'false',
  TIMEOUT_MS: 15000,
};

function attachInterceptors(instance) {
  instance.interceptors.request.use(
    (config) => {
      // Session token is issued by the authentication service and kept in session storage
      const sessionToken = sessionStorage.getItem('obe_token');
      if (sessionToken) {
        config.headers.Authorization = `Bearer ${sessionToken}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  instance.interceptors.response.use(
    (response) => response.data,
    (error) => {
      const status = error?.response?.status;
      const message =
        error?.response?.data?.message ||
        error?.message ||
 'Network error communicating with backend API.';

      // Hook for future 401 session expiry handling
      if (status === 401 && !API_CONFIG.USE_MOCK_DATA) {
        window.dispatchEvent(new CustomEvent('obe:session-expired'));
      }

      return Promise.reject({ status, message, raw: error });
    }
  );
  return instance;
}

export const coreApiClient = attachInterceptors(
  axios.create({
    baseURL: API_CONFIG.CORE_BASE_URL,
    timeout: API_CONFIG.TIMEOUT_MS,
    headers: {
 'Content-Type': 'application/json',
    },
  })
);

export const aiApiClient = attachInterceptors(
  axios.create({
    baseURL: API_CONFIG.AI_BASE_URL,
    timeout: 30000,
    headers: {
 'Content-Type': 'application/json',
    },
  })
);
