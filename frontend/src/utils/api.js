import axios from 'axios';

export const BACKEND_URL = 'http://localhost:8000';

/**
 * Resolves any image_path returned from the Laravel API to a displayable URL.
 *
 * Handles three formats:
 *  1. /storage/...   → uploaded files served by Laravel  → prefix with BACKEND_URL
 *  2. /src/assets/.. → seeded Vite asset paths           → import dynamically is complex,
 *                       so we resolve them via the dev-server which also hosts Vite on 5174.
 *                       We just return the path as-is; the <img> tag will use the current origin.
 *  3. http(s)://...  → already absolute                  → return as-is
 */
export function getImageUrl(path) {
  if (!path) return null;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  if (path.startsWith('/storage/')) return `${BACKEND_URL}${path}`;
  // /src/assets/... paths - served by Vite dev server at the current origin
  return path;
}

const api = axios.create({
  baseURL: `${BACKEND_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
