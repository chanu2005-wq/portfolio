/**
 * API service client for the portfolio backend.
 *
 * Reads the API base URL from Vite environment variables.
 * Falls back to a relative path so the frontend works when served
 * from the same origin as the backend in production.
 */
const API_BASE = import.meta.env.VITE_API_URL || '/api';

const request = async (endpoint, options = {}) => {
  const url = `${API_BASE}${endpoint}`;

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error || 'Request failed');
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};

export const api = {
  /**
   * GET /api/health
   */
  health: () => request('/health'),

  /**
   * GET /api/projects
   */
  getProjects: () => request('/projects'),

  /**
   * POST /api/contact
   */
  submitContact: (payload) =>
    request('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
