import axiosInstance from './axiosInstance';

/**
 * Sends travel preferences to the backend optimization calculator.
 * (This endpoint is public and does not require headers).
 * 
 * @param {object} preferences - Trip parameters { source, destination, startDate, endDate, totalBudget, travelersCount, preferredTransport, hotelPreference, foodPreference }
 * @returns {Promise<object>} The server response containing the optimized draft allocations and suggestions
 */
export const optimizeTrip = async (preferences) => {
  try {
    const response = await axiosInstance.post('/trips/optimize', preferences);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Saves an optimized trip plan permanently under the logged-in user's profile.
 * (This endpoint is protected; axiosInstance request interceptor attaches the Bearer token).
 * 
 * @param {object} tripData - The optimized trip data payload to store
 * @returns {Promise<object>} The server response confirming storage
 */
export const saveTripPlan = async (tripData) => {
  try {
    const response = await axiosInstance.post('/trips/save', tripData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Fetches all saved trips for the authenticated user.
 * (This endpoint is protected; axiosInstance request interceptor attaches the Bearer token).
 * 
 * @returns {Promise<object>} List of saved trips
 */
export const fetchMyTrips = async () => {
  try {
    const response = await axiosInstance.get('/trips');
    return response.data;
  } catch (error) {
    throw error;
  }
};
