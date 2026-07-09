/**
 * Input validation and sanitization middleware for the trip optimization draft endpoint.
 * Mitigates Cross-Site Scripting (XSS), Parameter Pollution, and Date range violations.
 */
export const validateTripOptimization = (req, res, next) => {
  const {
    source,
    destination,
    visitingPlace,
    startDate,
    endDate,
    totalBudget,
    travelersCount,
    preferredTransport,
    hotelPreference,
    foodPreference,
  } = req.body;

  const errors = [];

  // 1. Basic fields presence validation
  const requiredFields = {
    source,
    destination,
    startDate,
    endDate,
    totalBudget,
    travelersCount,
    preferredTransport,
    hotelPreference,
    foodPreference,
  };

  for (const [key, value] of Object.entries(requiredFields)) {
    if (value === undefined || value === null || String(value).trim() === '') {
      errors.push({ field: key, message: `Field '${key}' is required and cannot be empty.` });
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Input validation failed', errors });
  }

  // 2. Strict type checks and positive numeric assertions
  const budgetNum = Number(totalBudget);
  if (isNaN(budgetNum) || budgetNum <= 0) {
    errors.push({ field: 'totalBudget', message: 'Total budget must be a positive number greater than 0.' });
  }

  const travelersNum = Number(travelersCount);
  if (isNaN(travelersNum) || travelersNum <= 0 || !Number.isInteger(travelersNum)) {
    errors.push({ field: 'travelersCount', message: 'Travelers count must be a positive integer greater than 0.' });
  }

  // 3. XSS and SQL/NoSQL Injection Sanitization for textual parameters
  // Restrict city names strictly to alphabetical letters and spaces
  const cityRegex = /^[a-zA-Z\s]+$/;

  if (!cityRegex.test(source.trim())) {
    errors.push({
      field: 'source',
      message: 'Source city must contain only alphabetical characters and spaces to prevent injection payloads.',
    });
  }

  if (!cityRegex.test(destination.trim())) {
    errors.push({
      field: 'destination',
      message: 'Destination city must contain only alphabetical characters and spaces to prevent injection payloads.',
    });
  }

  if (visitingPlace && visitingPlace.trim() !== '') {
    if (!cityRegex.test(visitingPlace.trim())) {
      errors.push({
        field: 'visitingPlace',
        message: 'Visiting place must contain only alphabetical characters and spaces to prevent injection payloads.',
      });
    }
  }

  // 4. Date validation logic
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime())) {
    errors.push({ field: 'startDate', message: 'Start date is not in a valid date format.' });
  }

  if (isNaN(end.getTime())) {
    errors.push({ field: 'endDate', message: 'End date is not in a valid date format.' });
  }

  if (start.getTime() > end.getTime()) {
    errors.push({ field: 'endDate', message: 'Trip end date must occur on or after the start date.' });
  }

  // 5. Enforce specific enum boundaries
  const transportEnums = [
    'Train (IRCTC Sleeper/AC)',
    'Bus (State Transport/Private Luxury)',
    'Flight',
    'Cab',
  ];
  if (!transportEnums.includes(preferredTransport)) {
    errors.push({ field: 'preferredTransport', message: `Invalid transport option. Select from: ${transportEnums.join(', ')}` });
  }

  const hotelEnums = [
    'Dharamshala/Hostel',
    'Budget Guest House',
    '3-Star Hotel',
    'Luxury Resort',
  ];
  if (!hotelEnums.includes(hotelPreference)) {
    errors.push({ field: 'hotelPreference', message: `Invalid hotel preference option. Select from: ${hotelEnums.join(', ')}` });
  }

  const foodEnums = ['Veg', 'Non-Veg', 'Jain', 'No Preference'];
  if (!foodEnums.includes(foodPreference)) {
    errors.push({ field: 'foodPreference', message: `Invalid food preference option. Select from: ${foodEnums.join(', ')}` });
  }

  // If validation errors accumulated, abort request processing and return 400 Bad Request
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Input validation failed',
      errors,
    });
  }

  req.body.source = source.trim();
  req.body.destination = destination.trim();
  req.body.visitingPlace = visitingPlace ? visitingPlace.trim() : '';
  req.body.totalBudget = budgetNum;
  req.body.travelersCount = travelersNum;

  next();
};
