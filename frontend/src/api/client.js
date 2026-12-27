import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

// Attach JWT token to every request if present
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('ssn_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 by clearing session and redirecting to admin login
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('ssn_admin_token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default client;
