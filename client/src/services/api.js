import axios from 'axios';

export const api = axios.create({
  // vite proxy forwards /api to http://localhost:4000
  baseURL: '/api',
  timeout: 15000,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      // token invalid/expired — let caller handle
    }
    return Promise.reject(err);
  },
);
