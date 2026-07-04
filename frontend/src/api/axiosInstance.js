import axios from 'axios';

// Create a centralized Axios client targeting our backend Express server API
const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000/api',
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
    // Return formatted error messages rather than raw axios exceptions
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong with the API connection';
    
    console.error(`💥 API Client Error: ${message}`);
    
    // Reject with a clean custom error structure
    return Promise.reject({
      status: error.response?.status,
      message,
    });
  }
);

export default axiosInstance;
