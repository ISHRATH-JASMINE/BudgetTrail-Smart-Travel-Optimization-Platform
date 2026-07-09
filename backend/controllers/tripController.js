import Trip from '../models/Trip.js';
import { allocateBudget } from '../utils/budgetEngine.js';
import { getWeatherForecast } from '../services/weatherService.js';
import { getNearbyAttractionsAndFood } from '../services/locationService.js';
import { generateTravelInsights } from '../services/aiService.js';
import { getTransportOptions } from '../services/realTimeTransportService.js';
import { fetchRealTrains, fetchLiveFlightSchedules, calculateLiveBusRoutes, getCityCoords } from '../services/rapidApiTransportService.js';
import { fetchLiveHotels } from '../services/realTimeHotelService.js';

/**
 * Helper to calculate total days between two dates inclusive
 */
const getDurationInDays = (start, end) => {
  const diffTime = Math.abs(new Date(end) - new Date(start));
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
};

/**
 * @desc    Generate optimized budget splits and itinerary draft (Calculator)
 * @route   POST /api/trips/optimize
 * @access  Public
 */
export const createTripDraft = async (req, res, next) => {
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

  try {
    // 1. Inputs presence validation
    if (
      !source ||
      !destination ||
      !startDate ||
      !endDate ||
      !totalBudget ||
      !travelersCount ||
      !preferredTransport ||
      !hotelPreference ||
      !foodPreference
    ) {
      res.status(400);
      throw new Error('Please fill in all required inputs for trip optimization');
    }

    // 2. Numeric logic validation
    const parsedBudget = Number(totalBudget);
    const parsedTravelers = Number(travelersCount);

    if (isNaN(parsedBudget) || parsedBudget <= 0) {
      res.status(400);
      throw new Error('Total budget must be a positive number greater than 0');
    }

    if (isNaN(parsedTravelers) || parsedTravelers <= 0 || !Number.isInteger(parsedTravelers)) {
      res.status(400);
      throw new Error('Travelers count must be a positive integer greater than 0');
    }

    // 3. Date sequence validation
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      res.status(400);
      throw new Error('Invalid start date or end date format');
    }

    if (start > end) {
      res.status(400);
      throw new Error('Trip end date must be on or after start date');
    }

    // 4. Calculate total duration in days
    const durationDays = getDurationInDays(start, end);

    // 5. Call budget engine to calculate category splits
    const budgetAllocation = allocateBudget(parsedBudget, {
      preferredTransport,
      hotelPreference,
    });

    // Concurrently fetch live weather, tourist attractions/restaurants guides, and hotel offers
    const [weatherData, locationData, hotelData] = await Promise.all([
      getWeatherForecast(destination, durationDays),
      getNearbyAttractionsAndFood(destination, visitingPlace),
      fetchLiveHotels(destination, budgetAllocation.allocatedAmounts.accommodation),
    ]);

    // Dynamically fetch transport recommendations using RapidAPI, OSRM, or offline fallbacks
    let transportData = [];
    const hasRapidApiKey = !!process.env.RAPIDAPI_KEY;

    try {
      const cleanTransport = preferredTransport.toLowerCase();
      const formattedDate = new Date(startDate).toISOString().split('T')[0];

      if (cleanTransport.includes('flight') && hasRapidApiKey) {
        transportData = await fetchLiveFlightSchedules(source, destination, formattedDate);
      } else if (cleanTransport.includes('train') && hasRapidApiKey) {
        transportData = await fetchRealTrains(source, destination, formattedDate);
      } else if (cleanTransport.includes('bus')) {
        // OSRM is free and public, query coordinates and calculate distance-based bus rates
        const [sourceCoords, destCoords] = await Promise.all([
          getCityCoords(source),
          getCityCoords(destination),
        ]);
        transportData = await calculateLiveBusRoutes(sourceCoords, destCoords);
      } else {
        // Fallback to offline schedule database if keys are missing or Cab is chosen
        transportData = await getTransportOptions(source, destination, startDate, preferredTransport);
      }
    } catch (err) {
      console.warn(`⚠️ Live transport lookup failed: ${err.message}. Invoking offline database fallback.`);
      try {
        transportData = await getTransportOptions(source, destination, startDate, preferredTransport);
      } catch (fallbackErr) {
        console.error('Critical fallback error:', fallbackErr);
      }
    }

    // 6. Generate skeleton day-wise itinerary
    const itinerarySkeleton = [];
    for (let i = 0; i < durationDays; i++) {
      const currentDate = new Date(start.getTime() + i * 24 * 60 * 60 * 1000);
      itinerarySkeleton.push({
        day: i + 1,
        date: currentDate,
        activities: [],
      });
    }

    // 6.5 Call Gemini AI Insights Service
    const aiInsights = await generateTravelInsights(
      {
        destination,
        visitingPlace,
        startDate: start,
        endDate: end,
        totalBudget: parsedBudget,
        travelersCount: parsedTravelers,
        preferredTransport,
        hotelPreference,
        foodPreference,
        classification: budgetAllocation.classification,
      },
      budgetAllocation.allocatedAmounts,
      weatherData
    );

    // 7. Return draft payload
    res.status(200).json({
      success: true,
      message: 'Trip budget optimized successfully',
      draft: {
        source,
        destination,
        visitingPlace,
        startDate: start,
        endDate: end,
        totalBudget: parsedBudget,
        travelersCount: parsedTravelers,
        preferredTransport,
        hotelPreference,
        foodPreference,
        classification: budgetAllocation.classification,
        allocatedBudget: budgetAllocation.allocatedAmounts,
        itinerary: itinerarySkeleton,
        weatherForecast: weatherData,
        localGuides: locationData,
        aiSuggestions: aiInsights,
        transportOptions: transportData,
        hotelOptions: hotelData,
        status: 'Draft',
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Save an optimized trip permanently to MongoDB
 * @route   POST /api/trips/save
 * @access  Private
 */
export const saveTrip = async (req, res, next) => {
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
    allocatedBudget,
    classification,
    itinerary,
  } = req.body;

  try {
    // 1. Basic validation check (visitingPlace is optional, so do not check its presence)
    if (
      !source ||
      !destination ||
      !startDate ||
      !endDate ||
      !totalBudget ||
      !travelersCount ||
      !preferredTransport ||
      !hotelPreference ||
      !foodPreference ||
      !allocatedBudget ||
      !classification ||
      !itinerary
    ) {
      res.status(400);
      throw new Error('Invalid trip payload: some required fields are missing');
    }

    // 2. Instantiate new Trip document under the authenticated user
    const newTrip = new Trip({
      user: req.user._id,
      source,
      destination,
      visitingPlace,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      totalBudget: Number(totalBudget),
      travelersCount: Number(travelersCount),
      preferredTransport,
      hotelPreference,
      foodPreference,
      allocatedBudget,
      classification,
      itinerary,
      status: 'Saved', // Permanently saved trip
    });

    // 3. Save to MongoDB
    const savedTrip = await newTrip.save();

    res.status(201).json({
      success: true,
      message: 'Trip optimized plan saved successfully',
      trip: savedTrip,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Fetch all saved trips for the authenticated user
 * @route   GET /api/trips
 * @access  Private
 */
export const getUserTrips = async (req, res, next) => {
  try {
    // Retrieve trips belonging to the user, sorted by newest first
    const trips = await Trip.find({ user: req.user._id, status: 'Saved' }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: trips.length,
      trips,
    });
  } catch (error) {
    next(error);
  }
};
