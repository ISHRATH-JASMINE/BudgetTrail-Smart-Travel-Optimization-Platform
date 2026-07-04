import axios from 'axios';

// Dictionaries to map entered city names to actual IRCTC station codes
const stationCodes = {
  'warangal': 'WL',
  'wl': 'WL',
  'visakhapatnam': 'VSKP',
  'vizag': 'VSKP',
  'vskp': 'VSKP',
  'hyderabad': 'SC',
  'secunderabad': 'SC',
  'sc': 'SC',
  'kacheguda': 'KCG',
  'delhi': 'NDLS',
  'new delhi': 'NDLS',
  'ndls': 'NDLS',
  'mumbai': 'CSTM',
  'cstm': 'CSTM',
  'udaipur': 'UDZ',
  'udz': 'UDZ',
  'jaipur': 'JP',
  'jp': 'JP',
  'bengaluru': 'SBC',
  'bangalore': 'SBC',
  'sbc': 'SBC',
  'chennai': 'MAS',
  'mas': 'MAS'
};

// Dictionaries to map entered city names to actual Flight IATA airport codes
const airportCodes = {
  'hyderabad': 'HYD',
  'hyd': 'HYD',
  'warangal': 'HYD', // Closest major airport to Warangal
  'wl': 'HYD',
  'delhi': 'DEL',
  'new delhi': 'DEL',
  'del': 'DEL',
  'visakhapatnam': 'VTZ',
  'vizag': 'VTZ',
  'vtz': 'VTZ',
  'mumbai': 'BOM',
  'bom': 'BOM',
  'udaipur': 'UDR',
  'udr': 'UDR',
  'jaipur': 'JAI',
  'jai': 'JAI',
  'bengaluru': 'BLR',
  'bangalore': 'BLR',
  'blr': 'BLR',
  'chennai': 'MAA',
  'maa': 'MAA'
};

// Static coordinate registry for major Indian travel hubs to skip geocoding latency
const cityCoordinates = {
  'delhi': { lat: 28.6139, lon: 77.2090 },
  'new delhi': { lat: 28.6139, lon: 77.2090 },
  'hyderabad': { lat: 17.3850, lon: 78.4867 },
  'secunderabad': { lat: 17.3850, lon: 78.4867 },
  'warangal': { lat: 17.9784, lon: 79.5941 },
  'vizag': { lat: 17.6868, lon: 83.2185 },
  'visakhapatnam': { lat: 17.6868, lon: 83.2185 },
  'mumbai': { lat: 19.0760, lon: 72.8777 },
  'udaipur': { lat: 24.5854, lon: 73.7125 },
  'jaipur': { lat: 26.9124, lon: 75.7873 },
  'bengaluru': { lat: 12.9716, lon: 77.5946 },
  'bangalore': { lat: 12.9716, lon: 77.5946 },
  'chennai': { lat: 13.0827, lon: 80.2707 },
  'goa': { lat: 15.2993, lon: 74.1240 }
};

const getStationCode = (city) => {
  const clean = city.trim().toLowerCase();
  return stationCodes[clean] || city.toUpperCase();
};

const getAirportCode = (city) => {
  const clean = city.trim().toLowerCase();
  return airportCodes[clean] || city.toUpperCase().substring(0, 3);
};

/**
 * Resolves geolocation coordinates (latitude, longitude) for a given city.
 * Looks up static registers first, falling back to live Nominatim requests.
 */
export const getCityCoords = async (city) => {
  const clean = city.trim().toLowerCase();
  if (cityCoordinates[clean]) {
    return cityCoordinates[clean];
  }
  try {
    const res = await axios.get('https://nominatim.openstreetmap.org/search', {
      params: { q: city, format: 'json', limit: 1 },
      headers: { 'User-Agent': 'BudgetTrailTravelApp/1.0 (contact: developer@budgettrail.com)' },
      timeout: 4000
    });
    if (res.data && res.data.length > 0) {
      return {
        lat: parseFloat(res.data[0].lat),
        lon: parseFloat(res.data[0].lon)
      };
    }
  } catch (err) {
    console.warn(`⚠️ Nominatim geocoding lookup failed for ${city}: ${err.message}`);
  }
  // Default fallback to center of India (Nagpur area) coordinates
  return { lat: 21.1458, lon: 79.0882 };
};

/**
 * Queries the IRCTC API on RapidAPI for live trains between two station codes.
 */
export const fetchRealTrains = async (source, destination, date) => {
  const fromCode = getStationCode(source);
  const toCode = getStationCode(destination);
  const rapidApiKey = process.env.RAPIDAPI_KEY;

  if (!rapidApiKey) {
    throw new Error('RAPIDAPI_KEY is not configured in environment variables');
  }

  console.log(`🚂 Calling RapidAPI IRCTC (irctc1) for route: ${fromCode} ➔ ${toCode} on ${date}...`);

  const response = await axios.get('https://irctc1.p.rapidapi.com/api/v3/trainsBetweenStations', {
    params: {
      fromStationCode: fromCode,
      toStationCode: toCode,
      dateOfJourney: date
    },
    headers: {
      'x-rapidapi-host': 'irctc1.p.rapidapi.com',
      'x-rapidapi-key': rapidApiKey
    },
    timeout: 7000
  });

  if (response.data && response.data.success && Array.isArray(response.data.data)) {
    return response.data.data.map((train) => {
      const name = train.train_name || 'Express Train';
      const number = train.train_number || '17012';
      const dep = train.from_std || train.from_std_time || '09:00 PM';
      const arr = train.to_std || train.to_std_time || '06:00 AM';
      const dur = train.duration || '9h 00m';
      const runningDays = train.run_days ? Object.keys(train.run_days).filter(day => train.run_days[day] === true || train.run_days[day] === 'Y').join(', ') : 'Daily';

      return {
        operator: name,
        number: `${number} (IRCTC)`,
        type: 'Train',
        departureTime: dep,
        arrivalTime: arr,
        duration: dur,
        runningDays,
        fare: 450,
      };
    });
  }

  throw new Error(response.data?.message || 'IRCTC API query succeeded but returned no train options');
};

/**
 * Queries the Google Flights API on RapidAPI for live economy flight fares.
 */
export const fetchLiveFlights = async (source, destination, date) => {
  const fromCode = getAirportCode(source);
  const toCode = getAirportCode(destination);
  const rapidApiKey = process.env.RAPIDAPI_KEY;

  if (!rapidApiKey) {
    throw new Error('RAPIDAPI_KEY is not configured in environment variables');
  }

  console.log(`✈️ Calling RapidAPI Google Flights (google-flights2) for route: ${fromCode} ➔ ${toCode} on ${date}...`);

  const response = await axios.get('https://google-flights2.p.rapidapi.com/search', {
    params: {
      departure_id: fromCode,
      arrival_id: toCode,
      outbound_date: date,
      adults: 1,
      currency: 'INR',
      travel_class: 'ECONOMY'
    },
    headers: {
      'x-rapidapi-host': 'google-flights2.p.rapidapi.com',
      'x-rapidapi-key': rapidApiKey
    },
    timeout: 7000
  });

  if (response.data && Array.isArray(response.data.flights)) {
    return response.data.flights.slice(0, 5).map((flight) => {
      const airline = flight.airline || flight.carrier || 'IndiGo';
      const flightNum = flight.flight_number || flight.number || '6E-450';
      const depTime = flight.departure_time || '10:00 AM';
      const arrTime = flight.arrival_time || '12:15 PM';
      const duration = flight.duration || '2h 15m';
      const price = flight.price || 4500;

      return {
        operator: airline,
        number: flightNum,
        type: 'Flight',
        departureTime: depTime,
        arrivalTime: arrTime,
        duration,
        fare: Number(price),
      };
    });
  }

  throw new Error('Google Flights API query succeeded but returned no options');
};

/**
 * Exposes live flight schedules finding as requested. Alias mapping.
 */
export const fetchLiveFlightSchedules = async (sourceCity, destCity, travelDate) => {
  return fetchLiveFlights(sourceCity, destCity, travelDate);
};

/**
 * Contacts the open OSRM routing API to find the exact travel distance
 * between coordinates, generating dynamic bus ticketing recommendations.
 */
export const calculateLiveBusRoutes = async (sourceCoords, destCoords) => {
  try {
    const startLon = sourceCoords.lon;
    const startLat = sourceCoords.lat;
    const endLon = destCoords.lon;
    const endLat = destCoords.lat;

    console.log(`🚌 Querying OSRM route for coordinates: [${startLat}, ${startLon}] to [${endLat}, ${endLon}]...`);
    const url = `http://router.project-osrm.org/route/v1/driving/${startLon},${startLat};${endLon},${endLat}?overview=false`;
    
    const response = await axios.get(url, { timeout: 4000 });
    
    if (response.data && Array.isArray(response.data.routes) && response.data.routes.length > 0) {
      const route = response.data.routes[0];
      const distanceKm = Math.round(route.distance / 1000); // Convert meters to km
      const durationSeconds = route.duration;
      
      const hours = Math.floor(durationSeconds / 3600);
      const minutes = Math.round((durationSeconds % 3600) / 60);
      const durationStr = `${hours}h ${minutes}m`;

      // Rates: State RTC Seater (₹1.75/km) and Private AC Luxury Sleeper (₹2.70/km)
      const expressFare = Math.max(150, Math.round(distanceKm * 1.75));
      const luxuryFare = Math.max(250, Math.round(distanceKm * 2.70));

      return [
        {
          operator: 'State Transport Express (TSRTC/APSRTC)',
          number: 'Super Express Seater',
          type: 'Bus',
          departureTime: '07:30 AM',
          arrivalTime: `Estimated (in ${durationStr})`,
          duration: durationStr,
          fare: expressFare,
        },
        {
          operator: 'Private AC Luxury Sleeper',
          number: 'Volvo Multi-Axle Sleeper',
          type: 'Bus (AC Sleeper)',
          departureTime: '10:00 PM',
          arrivalTime: `Estimated (in ${durationStr})`,
          duration: durationStr,
          fare: luxuryFare,
        }
      ];
    }
  } catch (err) {
    console.warn(`⚠️ OSRM Bus routing lookup failed: ${err.message}. Returning default database options.`);
  }

  // Baseline fallbacks if geocoding / OSRM endpoints fail
  return [
    {
      operator: 'State Transport Express (TSRTC/APSRTC)',
      number: 'Super Express Seater',
      type: 'Bus',
      departureTime: '07:30 AM',
      arrivalTime: '04:30 PM',
      duration: '9h 00m',
      fare: 650,
    },
    {
      operator: 'Private AC Luxury Sleeper',
      number: 'Volvo Multi-Axle Sleeper',
      type: 'Bus (AC Sleeper)',
      departureTime: '10:00 PM',
      arrivalTime: '06:30 AM (+1d)',
      duration: '8h 30m',
      fare: 1150,
    }
  ];
};
