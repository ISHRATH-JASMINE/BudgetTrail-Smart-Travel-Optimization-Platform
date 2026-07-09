import axios from 'axios';

// Create a centralized Axios client targeting our backend Express server API
const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Automatically inject localStorage JWT into the Authorization header
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Catch globally returned error payloads to format them cleanly
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong with the API connection';

    console.error(`💥 API Client Error: ${message}`);

    return Promise.reject({
      status: error.response?.status,
      message,
    });
  }
);

export default axiosInstance;