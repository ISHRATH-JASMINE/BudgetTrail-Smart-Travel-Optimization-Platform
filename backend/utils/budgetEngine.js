/**
 * Dynamically allocates the total budget (in INR) into travel categories
 * based on the user's travel and accommodation preferences.
 * 
 * Ratios are optimized specifically for Indian domestic travel contexts.
 * 
 * @param {number} totalBudget - The total trip budget in Rupees
 * @param {object} preferences - User preferences { preferredTransport, hotelPreference }
 * @returns {object} Calculated allocations, ratios, and classification label
 */
export const allocateBudget = (totalBudget, preferences = {}) => {
  const { preferredTransport, hotelPreference } = preferences;

  // 1. Determine classification tier based on travel choices
  let classification = 'Shoestring/Backpacker';

  if (hotelPreference === 'Luxury Resort' || preferredTransport === 'Flight') {
    classification = 'Luxury';
  } else if (
    hotelPreference === '3-Star Hotel' ||
    preferredTransport === 'Cab' ||
    preferredTransport === 'Bus (State Transport/Private Luxury)'
  ) {
    classification = 'Comfort/Value';
  }

  // 2. Define ratios per category for each tier
  const ratioMap = {
    'Shoestring/Backpacker': {
      transport: 0.30,
      accommodation: 0.25,
      food: 0.20,
      sightseeing: 0.15,
      emergencyBuffer: 0.10,
    },
    'Comfort/Value': {
      transport: 0.32,
      accommodation: 0.28,
      food: 0.20,
      sightseeing: 0.13,
      emergencyBuffer: 0.07,
    },
    'Luxury': {
      transport: 0.35,
      accommodation: 0.30,
      food: 0.18,
      sightseeing: 0.10,
      emergencyBuffer: 0.07,
    },
  };

  const ratios = ratioMap[classification];

  // 3. Compute rounded integer allocations in INR
  const transport = Math.round(totalBudget * ratios.transport);
  const accommodation = Math.round(totalBudget * ratios.accommodation);
  const food = Math.round(totalBudget * ratios.food);
  const sightseeing = Math.round(totalBudget * ratios.sightseeing);

  // Calculate emergency buffer as the remainder to guarantee the components sum exactly to the totalBudget
  const emergencyBuffer = totalBudget - (transport + accommodation + food + sightseeing);

  return {
    classification,
    allocatedAmounts: {
      transport,
      accommodation,
      food,
      sightseeing,
      emergencyBuffer,
    },
    ratios: {
      transport: ratios.transport * 100,
      accommodation: ratios.accommodation * 100,
      food: ratios.food * 100,
      sightseeing: ratios.sightseeing * 100,
      emergencyBuffer: ratios.emergencyBuffer * 100,
    },
  };
};
