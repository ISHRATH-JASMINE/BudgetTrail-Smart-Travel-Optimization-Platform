import { GoogleGenAI } from '@google/genai';

// Local pre-engineered markdown guides as robust fallback resources for top Indian cities
const fallbackAiInsights = {
  delhi: `### 💡 BudgetTrail AI Local Travel Insights - Delhi

**Budget Feasibility:** This Comfort/Value budget works well for Delhi because mid-range boutique hotels are widely available in central zones like Karol Bagh and Connaught Place. It allocates sufficient INR resources to cover air-conditioned Uber/Ola outstation cabs and allows dining in heritage eateries.

**Top 3 Local Savings Tips:**
1. **Delhi Metro:** Avoid cabs during peak hours and buy a **Delhi Metro Smart Card**. The metro is clean, air-conditioned, and connects Delhi Airport (via Express line), Old Delhi, and major markets for under ₹60 per ride.
2. **Street Food Hubs:** Dine at Old Delhis Chandni Chowk or Lajpat Nagar markets for legendary street food like Chole Bhature and Paranthas. These areas offer high hygiene and delicious meals at under ₹100–₹150 per person.
3. **Free Landmarks:** Many of Delhis finest attractions (India Gate, Lotus Temple, Lodhi Gardens) charge zero entry fees, freeing up your sightseeing budget for ticketed locations like Red Fort or Qutub Minar.

**Seasonal Packing Checklist:**
* Breathable light cotton shirts and trousers.
* A sturdy water bottle and comfortable walking shoes.
* A light jacket or sweater if traveling between November and January.`,

  jaipur: `### 💡 BudgetTrail AI Local Travel Insights - Jaipur

**Budget Feasibility:** The Comfort/Value budget is ideal for Jaipur since 3-Star heritage properties are reasonably priced outside the Walled City area, and outstation cabs are affordable when split between travelers. It provides a comfortable buffer for entry tickets to major forts and multi-cuisine dining.

**Top 3 Local Savings Tips:**
1. **Local Transit (E-Rickshaws):** Use local e-rickshaws or shared autos inside the narrow Walled City (Hawa Mahal to City Palace) instead of booking full-day cabs. They cost only ₹10–₹20 per seat and maneuver traffic easily.
2. **Jaipur Composite Ticket:** Purchase the **Jaipur Composite Entry Ticket** (₹300 for Indian citizens) which grants entry to Amber Fort, Albert Hall, Hawa Mahal, Jantar Mantar, and Nahargarh Fort, saving over 50% compared to buying individual tickets.
3. **Budget Dining:** Head to **MI Road** or **Johri Bazaar** for authentic Pyaz Kachoris at Rawat Mishthan Bhandar or traditional sweets at LMB. For budget-friendly thalis, explore local family dhabas like Sanjay Restaurant near Amer.

**Seasonal Packing Checklist:**
* Light cotton breathable clothes (Jaipur stays warm/hot).
* A wide-brimmed sun hat, sunglasses, and high-SPF sunscreen.
* A reusable water bottle to prevent dehydration.
* Comfortable walking shoes for exploring extensive forts and cobblestone lanes.`,

  udaipur: `### 💡 BudgetTrail AI Local Travel Insights - Udaipur

**Budget Feasibility:** This Comfort/Value budget works perfectly for Udaipur because rooftop lake-view dining is moderately priced, and mid-range accommodations are available near Lake Pichola. It allocates a balanced amount for scenic boat rides and local cabs.

**Top 3 Local Savings Tips:**
1. **Shared Boats:** Instead of booking private motorboats at Lake Pichola, opt for the **Government-run boat rides** from Municipal Jetty. They are highly secure and cost only ₹150–₹250 compared to private charters costing over ₹1,500.
2. **Walled City Walking:** Most of Udaipurs tourist landmarks (City Palace, Jagdish Temple, Bagore-ki-Haveli) are concentrated within walking distance. Avoid hiring auto-rickshaws for short alley navigations as walking is faster and free.
3. **Traditional Thali Dinners:** Skip expensive lake-side tourist restaurants for dinner and head to **Natraj Dining Hall** or **Krishna Dal Bati Restro** for legendary Rajasthani thalis at under ₹200–₹300.

**Seasonal Packing Checklist:**
* Light cotton clothing and comfortable walking shoes.
* Sun hat, sunglasses, and sun block.
* A camera for scenic lakes and a light shawl or shrug for cool evening lake breezes.`,

  goa: `### 💡 BudgetTrail AI Local Travel Insights - Goa

**Budget Feasibility:** This Comfort/Value budget is highly effective for Goa, allocating sufficient resources to rent outstation vehicles and book comfortable beach guesthouses. It provides a robust dining buffer for beach shacks and local fish thali spots.

**Top 3 Local Savings Tips:**
1. **Self-Drive Scooters:** Rent a self-drive scooter (typically ₹350–₹500 per day) instead of booking expensive local tourist taxis, which do not run on standard meters. It saves thousands on local transport.
2. **Local Beach Shacks:** Dine at local beach shacks like Britto's or Curlies during off-peak hours for happy-hour pricing, or enjoy authentic Goan fish thalis in local towns like Panaji or Margao at under ₹150–₹200.
3. **Heritage Church Visits:** Visit UNESCO world heritage churches in Old Goa (Basilica of Bom Jesus and Se Cathedral) which require no entry tickets and offer magnificent architecture.

**Seasonal Packing Checklist:**
* Lightweight, quick-dry shorts, t-shirts, and beachwear.
* Sunglasses, high-SPF sunscreen, and flip-flops.
* A light raincoat or umbrella if traveling during the June-September monsoon season.`,

  bengaluru: `### 💡 BudgetTrail AI Local Travel Insights - Bengaluru

**Budget Feasibility:** The Comfort/Value budget is highly suitable for Bengaluru because mid-range business hotels are widely distributed across commercial hubs, and rideshare options are highly accessible. It provides ample room to explore the local microbrewery culture and heritage sites.

**Top 3 Local Savings Tips:**
1. **Metro Transit:** Avoid Bengalurus notorious road traffic by taking the **Namma Metro (Purple/Green Lines)**. It connects eastern and western zones quickly for under ₹40.
2. **Heritage Breakfasts:** Skip hotel breakfast buffets and head to heritage eateries like **MTR (Mavalli Tiffin Room)** or **Vidyarthi Bhavan** for world-class Masala Dosas and Filter Coffee at under ₹100 per person.
3. **Cubbon Park & Gardens:** Spend a relaxing afternoon in Cubbon Park or Lalbagh Botanical Garden. Entry fees are minimal (₹10–₹25) and offer a green retreat.

**Seasonal Packing Checklist:**
* Casual cotton layers and comfortable walking shoes.
* A light jacket, shrug, or sweater (Bengaluru mornings/evenings can be pleasantly cool year-round).
* An umbrella, as sudden afternoon showers are common.`,

  mumbai: `### 💡 BudgetTrail AI Local Travel Insights - Mumbai

**Budget Feasibility:** The Comfort/Value budget works well in Mumbai, allowing you to book clean business hotels in central districts like Dadar or Bandra. It allocates sufficient funds for local train/taxi transit and street food exploration.

**Top 3 Local Savings Tips:**
1. **Local Trains & Kaali-Peeli Taxis:** Travel between South Mumbai (Colaba/CST) and the suburbs via **Mumbai Local Trains** (Fast/Slow lines) for under ₹15, or flag down metered Kaali-Peeli (Black-and-Yellow) non-AC taxis which charge strictly by the government meter rate.
2. **Khau Galli Street Dining:** Visit local "Khau Gallis" (food lanes) in Ghatkopar, Carter Road, or near CST for iconic Vada Pav, Pav Bhaji, and Sandwich street food stalls costing only ₹20–₹100.
3. **Promenade Sightseeing:** Explore Mumbai's most iconic spots—Marine Drive, Bandra Stand, and Gateway of India—for free. Take a stroll at sunset without spending a rupee.

**Seasonal Packing Checklist:**
* Extremely lightweight, breathable cotton clothes.
* Waterproof footwear, sandals, and a heavy-duty umbrella if traveling between June and September.
* Wet wipes and a hand fan due to high year-round humidity.`
};

/**
 * Generates tailored travel insights and packing lists using Google Gemini API.
 * Gracefully falls back to mock markdown advice if the API key is missing or fails.
 * 
 * @param {object} tripData - Basic trip inputs (destination, dates, preferences)
 * @param {object} budgetAllocations - Category budget splits calculated in INR
 * @param {object} weatherData - Current weather conditions and recommendations
 * @returns {Promise<string>} Markdown formatted insights and tips
 */


export const generateTravelInsights = async (tripData, budgetAllocations, weatherData) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const destination = tripData.destination.trim().toLowerCase();

  // If no API key is set, immediately load fallback mock suggestions
  if (!apiKey || apiKey === 'your_gemini_api_key') {
    console.warn('⚠️ GEMINI_API_KEY is not defined in backend .env. Loading fallback mock AI suggestions.');
    return getFallbackAiInsights(destination, tripData.destination, tripData.visitingPlace);
  }

  try {
    // 1. Initialize the GoogleGenAI client
    const ai = new GoogleGenAI({ apiKey });

    // 2. Formulate the prompt passing all structured parameters
    const prompt = `
      You are a local Indian travel expert. Do NOT recalculate or modify the numbers provided below. Instead, analyze the budget splits, destination, and specific visiting place/town (if provided) to provide:
      1) A 2-sentence explanation of why this budget works for this tier.
      2) Three highly specific local budget-saving tips (e.g., using local auto-rickshaws, state transport buses, composite ticket options, or specific street food zones).
      3) A concise seasonal packing list tailored to the current regional weather forecast.
      ${tripData.visitingPlace ? `4) A dedicated section with very clear recommendations for sightseeing spots, activities, and dining options (local restaurants/food joints) specifically in and around ${tripData.visitingPlace}.` : ''}

      --- TRIP PARAMETERS ---
      Destination City/State: ${tripData.destination}
      ${tripData.visitingPlace ? `Specific Visiting Place/Town: ${tripData.visitingPlace}` : ''}
      Travelers: ${tripData.travelersCount}
      Duration: ${getDurationInDays(tripData.startDate, tripData.endDate)} Days
      Preferred Transport: ${tripData.preferredTransport}
      Accommodation Level: ${tripData.hotelPreference}
      Food Preference: ${tripData.foodPreference}
      Overall Budget Category Tier: ${tripData.classification}

      --- CALCULATED BUDGET SPLITS (in Indian Rupees - INR) ---
      Intercity Transport: ₹${budgetAllocations.transport.toLocaleString('en-IN')}
      Accommodation: ₹${budgetAllocations.accommodation.toLocaleString('en-IN')}
      Food & Dining: ₹${budgetAllocations.food.toLocaleString('en-IN')}
      Sightseeing & Local Transit: ₹${budgetAllocations.sightseeing.toLocaleString('en-IN')}
      Emergency Buffer: ₹${budgetAllocations.emergencyBuffer.toLocaleString('en-IN')}

      --- LOCAL WEATHER OUTLOOK ---
      Condition: ${weatherData.condition}
      Average Temperature: ${weatherData.temperature}°C
      Rain Expected: ${weatherData.rainAlert ? 'Yes' : 'No'}
      Default Packing Recommendation: ${weatherData.packing}

      Please format your response in clean Markdown with clear headings. Keep the advice tailored specifically to the Indian domestic traveler context.
    `;

    // 3. Request content generation from Gemini 2.5 Flash
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    if (!response || !response.text) {
      throw new Error('Gemini API returned an empty text response');
    }

    return response.text;
  } catch (error) {
    console.error(`❌ Gemini AI API error: ${error.message}. Returning fallback guides.`);
    return getFallbackAiInsights(destination, tripData.destination, tripData.visitingPlace);
  }
};

/**
 * Returns mock AI insights for primary Indian cities or a standard default.
 */
const getFallbackAiInsights = (cityKey, originalCityName, visitingPlace) => {
  const guide = fallbackAiInsights[cityKey];
  if (guide) {
    return guide;
  }

  const placeText = visitingPlace ? ` and specifically in/around **${visitingPlace}**` : '';
  const placeTip = visitingPlace 
    ? `\n4. **Explore ${visitingPlace} locally:** Walk around scenic viewpoints or hire a local guide/cab to take you through the tea gardens, valleys, and local eateries nearby.` 
    : '';

  // General default fallback guide for other Indian cities
  return `### 💡 BudgetTrail AI Local Travel Insights - ${originalCityName}

**Budget Feasibility:** The budget splits allocate resources effectively across intercity transit and lodging segments. It provides a balanced category structure that allows a comfortable trip${visitingPlace ? ` to ${visitingPlace} in ${originalCityName}` : ''}.

**Top 3 Local Savings Tips:**
1. **Local Transport:** Use local auto-rickshaws, e-rickshaws, or state transport buses instead of private cabs to save up to 70% on inner-city travel.
2. **Dhaba Dining:** Dine at popular local vegetarian dhabas and sweet stalls rather than tourist restaurants for authentic, clean food at budget prices.
3. **Composite Admissions:** Search for combined heritage tickets when visiting historic landmarks or temples to avoid duplicate entry fees.${placeTip}

**Seasonal Packing Checklist:**
* Comfortable light cotton clothing.
* Sturdy, comfortable walking shoes.
* A reusable water bottle and sun protection (hat, sunglasses).`;
};

/**
 * Helper to calculate total days between two dates inclusive
 */
const getDurationInDays = (start, end) => {
  const diffTime = Math.abs(new Date(end) - new Date(start));
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
};
