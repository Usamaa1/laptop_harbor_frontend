// src/api/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5230/api', // Use your .NET port
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Automatic Refresh Token Logic
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response && err.response.status === 401) { // Added check for err.response
      // FIX: Ensure this URL matches your baseURL port (5230)
      const refreshRes = await axios.post('http://localhost:5230/api/User/refresh-token', {}, { withCredentials: true });
      localStorage.setItem('accessToken', refreshRes.data.token);
      return api(err.config);
    }
    return Promise.reject(err);
  }
);

export default api;