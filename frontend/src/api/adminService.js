import axiosInstance from './axiosInstance';

/**
 * Fetch all dynamic dashboard metrics, statistics, users, and logs.
 * (This endpoint is protected; axiosInstance request interceptor attaches the Bearer token).
 * 
 * @returns {Promise<object>} The dashboard data payload
 */
export const fetchAdminDashboardData = async () => {
  try {
    const response = await axiosInstance.get('/admin/data');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Trigger backend to seed the database with realistic mock data.
 * 
 * @returns {Promise<object>} Success confirmation message
 */
export const loadDemoData = async () => {
  try {
    const response = await axiosInstance.post('/admin/demo-load');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Trigger backend to safely clear mock/demo data.
 * 
 * @returns {Promise<object>} Purged items summary
 */
export const clearDemoData = async () => {
  try {
    const response = await axiosInstance.post('/admin/demo-clear');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle a user's role between admin and user.
 * 
 * @param {string} userId - Target user database ID
 * @returns {Promise<object>} Updated user details
 */
export const updateUserRole = async (userId) => {
  try {
    const response = await axiosInstance.put(`/admin/users/${userId}/role`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle a user's status between Active and Suspended.
 * 
 * @param {string} userId - Target user database ID
 * @returns {Promise<object>} Updated user details
 */
export const updateUserStatus = async (userId) => {
  try {
    const response = await axiosInstance.put(`/admin/users/${userId}/status`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
