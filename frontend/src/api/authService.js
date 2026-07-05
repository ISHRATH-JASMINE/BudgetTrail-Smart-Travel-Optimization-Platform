import axiosInstance from './axiosInstance';

/**
 * Registers a new user.
 * Automatically saves the returned JWT token to localStorage on success.
 * 
 * @param {object} userData - User registration parameters { name, email, password }
 * @returns {Promise<object>} The server response body
 */
export const registerUser = async (userData) => {
  try {
    const response = await axiosInstance.post('/auth/signup', userData);

    // Save token and role to local storage upon successful signup
    if (response.data?.token) {
      localStorage.setItem('authToken', response.data.token);
      if (response.data.user?.role) {
        localStorage.setItem('userRole', response.data.user.role);
      }
      if (response.data.user?.name) {
        localStorage.setItem('userName', response.data.user.name);
      }
      if (response.data.user?.email) {
        localStorage.setItem('userEmail', response.data.user.email);
      }
    }

    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Logins an existing user.
 * Automatically saves the returned JWT token to localStorage on success.
 * 
 * @param {object} credentials - User credentials { email, password }
 * @returns {Promise<object>} The server response body
 */
export const loginUser = async (credentials) => {
  try {
    const response = await axiosInstance.post('/auth/login', credentials);

    // Save token and role to local storage upon successful login
    if (response.data?.token) {
      localStorage.setItem('authToken', response.data.token);
      if (response.data.user?.role) {
        localStorage.setItem('userRole', response.data.user.role);
      }
      if (response.data.user?.name) {
        localStorage.setItem('userName', response.data.user.name);
      }
      if (response.data.user?.email) {
        localStorage.setItem('userEmail', response.data.user.email);
      }
    }

    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Logs out the current user by removing the auth token from local storage.
 */
export const logoutUser = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userName');
  localStorage.removeItem('userEmail');
};

/**
 * Utility to check if a user is currently logged in.
 * @returns {boolean} True if token exists, false otherwise.
 */
export const isLoggedIn = () => {
  return !!localStorage.getItem('authToken');
};
