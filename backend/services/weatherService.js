import axios from 'axios';

// Local mock database covering primary Indian travel destinations
const mockWeatherData = {
  delhi: {
    temp: 34,
    condition: 'Hazy/Sunny',
    rainAlert: false,
    packing: 'Comfortable light cotton clothing, sunglasses, and sunscreen are recommended. Keep hydrated.',
  },
  jaipur: {
    temp: 32,
    condition: 'Sunny & Hot',
    rainAlert: false,
    packing: 'Pack light cotton clothes, a sun hat, sunglasses, and a water bottle to beat the desert heat.',
  },
  udaipur: {
    temp: 30,
    condition: 'Partly Cloudy',
    rainAlert: false,
    packing: 'Comfortable cotton wear and sturdy walking shoes for heritage walk exploration are recommended.',
  },
  goa: {
    temp: 29,
    condition: 'Tropical Rain',
    rainAlert: true,
    packing: 'Bring an umbrella/raincoat, waterproof sandals, and quick-dry breathable clothing.',
  },
  bengaluru: {
    temp: 24,
    condition: 'Pleasant & Windy',
    rainAlert: false,
    packing: 'Bring a light jacket or shrug. Extremely pleasant weather; light cotton layers are perfect.',
  },
  mumbai: {
    temp: 28,
    condition: 'Warm & Humid Drizzle',
    rainAlert: true,
    packing: 'Carry an umbrella, sandals, and light cotton clothes due to high coastal humidity.',
  },
};

/**
 * Fetches the weather forecast for a given Indian city.
 * Gracefully falls back to mock data if the API fails or is unconfigured.
 * 
 * @param {string} city - Indian city name
 * @param {number} days - Duration of the trip
 * @returns {Promise<object>} Cleaned weather summary and recommendations
 */
export const getWeatherForecast = async (city, days = 5) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const normalizedCity = city.trim().toLowerCase();

  // If API key is missing, immediately redirect to localized mock data
  if (!apiKey || apiKey === 'your_actual_api_key_here') {
    console.warn('⚠️ OPENWEATHER_API_KEY is not defined in backend .env. Loading fallback mock data.');
    return getFallbackWeather(normalizedCity);
  }

  try {
    // Call the 5-day / 3-hour forecast API (appended with ',IN' for Indian cities)
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(normalizedCity)},IN&units=metric&appid=${apiKey}`;
    const response = await axios.get(url, { timeout: 4000 }); // 4 seconds request timeout

    const forecastList = response.data.list;
    if (!forecastList || forecastList.length === 0) {
      throw new Error('Received empty forecast list from OpenWeather API');
    }

    // Aggregate temperatures and check for rain across the forecast duration
    let tempSum = 0;
    let rainAlert = false;
    const conditions = new Set();
    
    // Limit aggregation items based on number of days (each day has 8 items in 3-hour blocks)
    const maxItems = Math.min(forecastList.length, days * 8);

    for (let i = 0; i < maxItems; i++) {
      const item = forecastList[i];
      tempSum += item.main.temp;
      conditions.add(item.weather[0].main);

      // Check if rain or thunderstorm is expected
      const mainCondition = item.weather[0].main.toLowerCase();
      if (mainCondition.includes('rain') || mainCondition.includes('storm') || mainCondition.includes('drizzle')) {
        rainAlert = true;
      }
    }

    const averageTemp = Math.round(tempSum / maxItems);
    const mainCondition = Array.from(conditions)[0] || 'Clear';

    // Formulate packing recommendations based on temperature and weather conditions
    let packingRecommendation = 'Comfortable light cotton clothing is recommended.';
    if (rainAlert) {
      packingRecommendation = 'Rain is expected. Carry an umbrella or raincoat, and pack waterproof footwear.';
    } else if (averageTemp < 18) {
      packingRecommendation = 'Mild cold weather expected. Pack light woolens, sweaters, or jackets.';
    } else if (averageTemp > 30) {
      packingRecommendation = 'Warm weather expected. Pack light breathable cottons, sunglasses, and keep hydrated.';
    }

    return {
      success: true,
      source: 'live_api',
      city: response.data.city.name,
      temperature: averageTemp,
      condition: mainCondition,
      rainAlert,
      packing: packingRecommendation,
    };
  } catch (error) {
    console.error(`❌ Weather API fetch error: ${error.message}. Resolving fallback mock data.`);
    return getFallbackWeather(normalizedCity);
  }
};

/**
 * Returns mock weather data matching localized Indian cities or a standard default.
 */
const getFallbackWeather = (city) => {
  const fallback = mockWeatherData[city] || {
    temp: 28,
    condition: 'Pleasant/Partly Cloudy',
    rainAlert: false,
    packing: 'Standard travel attire. Check local weather before departure.',
  };

  return {
    success: true,
    source: 'mock_fallback',
    city: city.charAt(0).toUpperCase() + city.slice(1),
    temperature: fallback.temp,
    condition: fallback.condition,
    rainAlert: fallback.rainAlert,
    packing: fallback.packing,
  };
};
