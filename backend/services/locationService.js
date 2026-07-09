import axios from 'axios';

// Structured mock guides database for top Indian destinations containing location addresses
const mockLocationGuides = {
  delhi: {
    attractions: [
      { name: 'Red Fort (Lal Qila)', type: 'Historic Fort', location: 'Netaji Subhash Marg, Old Delhi', description: 'Stunning 17th-century Mughal empire fort built in red sandstone.' },
      { name: 'Qutub Minar', type: 'Heritage Monument', location: 'Mehrauli, South Delhi', description: 'Tallest brick minaret in the world, surrounded by ancient ruins.' },
      { name: 'India Gate', type: 'War Memorial', location: 'Rajpath, Central Delhi', description: 'Iconic stone arch memorial dedicated to the soldiers of the Indian Army.' },
      { name: 'Humayuns Tomb', type: 'Historic Mausoleum', location: 'Nizamuddin East', description: 'Magnificent Mughal architecture, pre-dating the Taj Mahal.' },
      { name: 'Lotus Temple', type: 'Architectural Temple', location: 'Kalkaji, South Delhi', description: 'Bahai House of Worship shaped like a blooming lotus.' },
    ],
    restaurants: [
      { name: 'Karims (Old Delhi)', type: 'Mughlai Cuisine', location: 'Gali Kababian, Jama Masjid', cost: '₹₹' },
      { name: 'Paranthe Wali Gali', type: 'Traditional Flatbreads', location: 'Chandni Chowk', cost: '₹' },
      { name: 'Saravana Bhavan', type: 'South Indian Vegetarian', location: 'Connaught Place', cost: '₹' },
      { name: 'Bukhara (ITC Maurya)', type: 'Premium North Indian', location: 'Chanakyapuri', cost: '₹₹₹₹' },
    ],
  },
  jaipur: {
    attractions: [
      { name: 'Amber Palace (Amer Fort)', type: 'Historic Palace', location: 'Amer Road, Jaipur', description: 'Majestic fort overlooking Maota Lake, famous for artistic style.' },
      { name: 'Hawa Mahal', type: 'Royal Heritage', location: 'Badi Choupad, Pink City', description: 'Iconic five-story pink sandstone palace with 953 small windows.' },
      { name: 'City Palace', type: 'Royal Residence', location: 'Tulsi Marg, Pink City', description: 'A grand complex of courtyards, gardens, and heritage museums.' },
      { name: 'Jantar Mantar', type: 'Astronomical Observatory', location: 'Kanwar Nagar, Pink City', description: 'UNESCO world heritage site containing the worlds largest stone sundial.' },
      { name: 'Jal Mahal', type: 'Scenic Water Palace', location: 'Man Sagar Lake', description: 'A beautiful palace standing in the center of Man Sagar Lake.' },
    ],
    restaurants: [
      { name: 'Rawat Mishthan Bhandar', type: 'Rajasthani Kachoris', location: 'Sindhi Camp', cost: '₹' },
      { name: 'Chokhi Dhani', type: 'Traditional Thali', location: 'Tonk Road', cost: '₹₹₹' },
      { name: 'Laxmi Mishthan Bhandar (LMB)', type: 'Vegetarian Delicacies', location: 'Johri Bazar', cost: '₹₹' },
      { name: '1135 AD (Amer Fort)', type: 'Royal Fine Dining', location: 'Amer Fort Complex', cost: '₹₹₹₹' },
    ],
  },
  udaipur: {
    attractions: [
      { name: 'City Palace Udaipur', type: 'Historic Palace', location: 'Lake Pichola Banks', description: 'Largest palace complex in Rajasthan, offering panoramic lake views.' },
      { name: 'Lake Pichola', type: 'Scenic Lake', location: 'Udaipur Center', description: 'Picturesque artificial freshwater lake featuring historic island palaces.' },
      { name: 'Jag Mandir', type: 'Lake Palace Monument', location: 'Island in Lake Pichola', description: 'Exquisite 17th-century palace built on an island in Lake Pichola.' },
      { name: 'Sajjangarh Palace (Monsoon Palace)', type: 'Hilltop Palace', location: 'Sajjan Garh Hill', description: 'Hilltop castle built to watch monsoon clouds over the city lakes.' },
    ],
    restaurants: [
      { name: 'Ambrai Restaurant', type: 'Lake-view Dining & Mewari food', location: 'Amet Haveli, Outside Chandpole', cost: '₹₹₹' },
      { name: 'Natraj Dining Hall', type: 'Authentic Rajasthani Thali', location: 'Bapubazar', cost: '₹' },
      { name: 'Upre by 1559 AD', type: 'Rooftop Dining', location: 'Hotel Lake Pichola, Lal Ghat', cost: '₹₹₹' },
    ],
  },
  goa: {
    attractions: [
      { name: 'Baga & Calangute Beaches', type: 'Beach & Watersports', location: 'North Goa Coast', description: 'Lively beaches famous for parasailing, beach shacks, and night life.' },
      { name: 'Basilica of Bom Jesus', type: 'UNESCO Baroque Church', location: 'Old Goa', description: 'Historic church containing the mortal remains of St. Francis Xavier.' },
      { name: 'Aguada Fort', type: 'Portuguese Fort', location: 'Candolim', description: 'Coastal fort and lighthouse offering expansive ocean views.' },
      { name: 'Dudhsagar Waterfalls', type: 'Four-tiered Waterfall', location: 'Sanguem Taluk', description: 'Spectacular waterfalls surrounded by forest.' },
    ],
    restaurants: [
      { name: 'Brittos (Baga Beach)', type: 'Goan Seafood', location: 'Baga Beach', cost: '₹₹' },
      { name: 'Mums Kitchen (Panaji)', type: 'Goan Catholic Cuisine', location: 'Panaji', cost: '₹₹₹' },
      { name: 'Gunpowder (Assagao)', type: 'Coastal South Indian', location: 'Assagao', cost: '₹₹' },
    ],
  },
  bengaluru: {
    attractions: [
      { name: 'Bangalore Palace', type: 'Royal Estate', location: 'Vasanth Nagar', description: 'A magnificent estate reminiscent of Windsors royal castle.' },
      { name: 'Lalbagh Botanical Garden', type: 'Botanical Park', location: 'Mavalli', description: 'Historic garden featuring a famous glass house and ancient trees.' },
      { name: 'Cubbon Park', type: 'Nature Park', location: 'Kasturba Road', description: 'Green lung area located at the heart of the city.' },
    ],
    restaurants: [
      { name: 'MTR (Mavalli Tiffin Room)', type: 'South Indian Breakfast', location: 'Lalbagh Road', cost: '₹' },
      { name: 'Vidyarthi Bhavan', type: 'Crispy Masala Dosa', location: 'Gandhi Bazaar, Basavanagudi', cost: '₹' },
      { name: 'Toit (Indiranagar)', type: 'Global Pub Food', location: 'Indiranagar', cost: '₹₹' },
    ],
  },
  mumbai: {
    attractions: [
      { name: 'Gateway of India', type: 'Arch Monument', location: 'Colaba, South Mumbai', description: 'Iconic stone arch facing the Mumbai harbor, built in 1924.' },
      { name: 'Marine Drive', type: 'Scenic Promenade', location: 'Netaji Subhash Chandra Bose Road', description: 'C-shaped boulevard along the coast, known as the Queens Necklace.' },
      { name: 'Elephanta Caves', type: 'Rock-cut Temple Ruins', location: 'Elephanta Island', description: 'Historic cave temples dedicated to Lord Shiva on Elephanta Island.' },
    ],
    restaurants: [
      { name: 'Leopold Cafe (Colaba)', type: 'Heritage Cafe', location: 'Colaba Causeway', cost: '₹₹' },
      { name: 'Britannia & Co. Cafe', type: 'Parsi Berry Pulav', location: 'Ballard Estate, Fort', cost: '₹₹' },
      { name: 'Gajalee (Vile Parle)', type: 'Coastal Malvani Seafood', location: 'Vile Parle East', cost: '₹₹₹' },
    ],
  },
  vizag: {
    attractions: [
      { name: 'Rishikonda Beach', type: 'Scenic Golden Beach', location: 'Beach Rd, Rishikonda', description: 'Lush golden sands with watersports and beach resorts.' },
      { name: 'Kailasagiri Hill', type: 'Hilltop Viewpoint', location: 'Kailasagiri gardens', description: 'Beautiful hilltop gardens featuring large Shiva Parvathi statues.' },
      { name: 'INS Kursura Submarine Museum', type: 'Naval Museum', location: 'RK Beach Rd', description: 'Actual decommissioned Russian submarine preserved on the shoreline.' }
    ],
    restaurants: [
      { name: 'Sea Inn (Raju Gari Dhaba)', type: 'Andhra Seafood', location: 'Rushikonda', cost: '₹₹' },
      { name: 'Dhaba City Center', type: 'North Indian Dhaba', location: 'Waltair Uplands', cost: '₹₹' },
      { name: 'The Eatery', type: 'Multi-cuisine Dining', location: 'Four Points by Sheraton', cost: '₹₹₹' }
    ]
  },
  visakhapatnam: {
    attractions: [
      { name: 'Rishikonda Beach', type: 'Scenic Golden Beach', location: 'Beach Rd, Rishikonda', description: 'Lush golden sands with watersports and beach resorts.' },
      { name: 'Kailasagiri Hill', type: 'Hilltop Viewpoint', location: 'Kailasagiri gardens', description: 'Beautiful hilltop gardens featuring large Shiva Parvathi statues.' },
      { name: 'INS Kursura Submarine Museum', type: 'Naval Museum', location: 'RK Beach Rd', description: 'Actual decommissioned Russian submarine preserved on the shoreline.' }
    ],
    restaurants: [
      { name: 'Sea Inn (Raju Gari Dhaba)', type: 'Andhra Seafood', location: 'Rushikonda', cost: '₹₹' },
      { name: 'Dhaba City Center', type: 'North Indian Dhaba', location: 'Waltair Uplands', cost: '₹₹' },
      { name: 'The Eatery', type: 'Multi-cuisine Dining', location: 'Four Points by Sheraton', cost: '₹₹₹' }
    ]
  }
};

/**
 * Fetches nearby attractions and food joints using the OpenStreetMap Overpass API.
 * Gracefully falls back to mock coordinates/guides in case of API failure.
 */
export const getNearbyAttractionsAndFood = async (city, visitingPlace) => {
  const queryLocation = visitingPlace && visitingPlace.trim() ? visitingPlace.trim() : city;
  const normalizedCity = queryLocation.toLowerCase();
  const capitalizedCity = queryLocation.charAt(0).toUpperCase() + queryLocation.slice(1).toLowerCase();

  try {
    // Enhanced Overpass QL query separating attractions, historic monuments, beaches, cafes, and restaurants
    const overpassQuery = `
      [out:json][timeout:15];
      area["name"="${capitalizedCity}"]->.searchArea;
      (
        node["tourism"="attraction"](area.searchArea);
        node["historic"](area.searchArea);
        node["natural"="beach"](area.searchArea);
        node["amenity"="restaurant"](area.searchArea);
        node["amenity"="cafe"](area.searchArea);
        node["amenity"="fast_food"](area.searchArea);
      );
      out body 15;
    `;

    const url = 'https://overpass-api.de/api/interpreter';
    const response = await axios.post(url, overpassQuery, {
      headers: { 
        'Content-Type': 'text/plain',
        'User-Agent': 'BudgetTrailTravelApp/1.0 (contact: developer@budgettrail.com)',
        'Accept': 'application/json'
      },
      timeout: 6000,
    });

    const elements = response.data.elements || [];
    if (elements.length === 0) {
      throw new Error('Overpass API returned no matching elements');
    }

    const attractions = [];
    const restaurants = [];

    elements.forEach((item) => {
      const name = item.tags.name;
      if (!name) return; // Skip unnamed nodes

      // Calculate a clean street/suburb location text string
      const street = item.tags["addr:street"] || "";
      const suburb = item.tags["addr:suburb"] || "";
      const locationText = [street, suburb].filter(Boolean).join(", ") || "Local Area";

      // Attractions vs Food classification
      const isFood = item.tags.amenity === 'restaurant' || item.tags.amenity === 'cafe' || item.tags.amenity === 'fast_food';
      const type = item.tags.tourism || item.tags.historic || item.tags.natural || item.tags.amenity || 'Point of Interest';
      const cleanType = type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' ');

      if (isFood) {
        // Estimate price tags
        const costTag = item.tags.cuisine ? `₹ (${cleanType})` : '₹';
        restaurants.push({
          name,
          type: cleanType,
          location: locationText,
          cost: costTag
        });
      } else {
        attractions.push({
          name,
          type: cleanType,
          location: locationText,
          description: `Enjoy sightseeing and local heritage points at ${name} in ${capitalizedCity}.`
        });
      }
    });

    if (attractions.length === 0 && restaurants.length === 0) {
      return getFallbackGuides(normalizedCity, capitalizedCity);
    }

    return {
      success: true,
      source: 'live_osm_api',
      attractions: attractions.slice(0, 5),
      restaurants: restaurants.slice(0, 4),
    };
  } catch (error) {
    console.warn(`⚠️ Overpass OSM API fetch failed: ${error.message}. Returning fallback guides.`);
    return getFallbackGuides(normalizedCity, capitalizedCity);
  }
};

const getFallbackGuides = (city, originalLocationName) => {
  const guide = mockLocationGuides[city] || {
    attractions: [
      { name: `${originalLocationName} Heritage Center`, type: 'Sightseeing', location: 'Local Area', description: `Museum detailing regional culture, history, and local arts in ${originalLocationName}.` },
      { name: `${originalLocationName} Public Garden & Lake`, type: 'Scenic Park', location: 'Lake Promenade', description: `Pleasant park popular with travelers visiting ${originalLocationName}.` },
      { name: `${originalLocationName} Main Bazaar`, type: 'Shopping District', location: 'Main Market Rd', description: `Market offering regional handicrafts and local specialties in ${originalLocationName}.` },
    ],
    restaurants: [
      { name: `Popular ${originalLocationName} Dhaba`, type: 'Traditional Indian', location: 'Highway Circle', cost: '₹' },
      { name: `Top-Rated ${originalLocationName} Sweet Stall`, type: 'Local Delicacies', location: 'Temple Rd', cost: '₹' },
      { name: `${originalLocationName} Family Restaurant`, type: 'Multi-cuisine Dining', location: 'Town Center', cost: '₹₹' },
    ],
  };

  return {
    success: true,
    source: 'mock_fallback',
    attractions: guide.attractions,
    restaurants: guide.restaurants,
  };
};
