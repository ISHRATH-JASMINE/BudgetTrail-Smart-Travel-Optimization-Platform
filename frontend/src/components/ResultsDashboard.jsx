import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { saveTripPlan } from '../api/tripService';
import { isLoggedIn } from '../api/authService';

const ResultsDashboard = ({ draftData, onReset }) => {
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState({ type: '', message: '' });
  const [hasBeenSaved, setHasBeenSaved] = useState(false);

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
    classification,
    allocatedBudget,
    itinerary,
    weatherForecast,
    localGuides,
    aiSuggestions,
    transportOptions = [],
    hotelOptions = [],
  } = draftData;

  // Format Dates for Visual Display
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // Compile Chart data structure in INR (₹)
  const chartData = [
    { name: 'Transport', value: allocatedBudget.transport || 0 },
    { name: 'Accommodation', value: allocatedBudget.accommodation || 0 },
    { name: 'Food', value: allocatedBudget.food || 0 },
    { name: 'Sightseeing', value: allocatedBudget.sightseeing || 0 },
    { name: 'Buffer', value: allocatedBudget.emergencyBuffer || 0 },
  ].filter(item => item.value > 0);

  const COLORS = ['#FF5E36', '#FFC300', '#00D2C4', '#9B5DE5', '#F15BB5'];

  // Lightweight custom markdown parser to render Gemini recommendations beautifully
  const renderMarkdown = (text) => {
    if (!text) return null;
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('###')) {
        return (
          <h4 key={idx} className="text-base font-bold text-slate-800 mt-4 mb-2 tracking-tight">
            {trimmed.replace('###', '').trim()}
          </h4>
        );
      }
      if (trimmed.startsWith('##')) {
        return (
          <h3 key={idx} className="text-lg font-bold text-slate-900 mt-5 mb-3 tracking-tight border-b border-slate-100 pb-1">
            {trimmed.replace('##', '').trim()}
          </h3>
        );
      }
      if (trimmed.startsWith('#')) {
        return (
          <h2 key={idx} className="text-xl font-bold text-slate-900 mt-6 mb-4 tracking-tight">
            {trimmed.replace('#', '').trim()}
          </h2>
        );
      }
      if (trimmed.startsWith('*') || trimmed.startsWith('-')) {
        return (
          <li key={idx} className="ml-4 list-disc text-sm text-slate-600 my-1 leading-relaxed">
            {trimmed.substring(1).trim()}
          </li>
        );
      }
      if (/^\d+\./.test(trimmed)) {
        return (
          <li key={idx} className="ml-4 list-decimal text-sm text-slate-600 my-1 leading-relaxed">
            {trimmed.replace(/^\d+\./, '').trim()}
          </li>
        );
      }
      if (trimmed === '') {
        return <div key={idx} className="h-2" />;
      }
      return (
        <p key={idx} className="text-sm text-slate-600 leading-relaxed my-1">
          {trimmed}
        </p>
      );
    });
  };

  // Handle saving the trip permanently to MongoDB
  const handleSaveTrip = async () => {
    if (!isLoggedIn()) {
      setSaveStatus({
        type: 'warning',
        message: 'Please Log In or Create an Account to save trip plans.',
      });
      return;
    }

    setIsSaving(true);
    setSaveStatus({ type: '', message: '' });

    try {
      const res = await saveTripPlan(draftData);
      if (res.success) {
        setSaveStatus({
          type: 'success',
          message: '🎉 Success! Your optimized trip has been saved to your profile dashboard.',
        });
        setHasBeenSaved(true);
      }
    } catch (err) {
      setSaveStatus({
        type: 'error',
        message: err.message || 'An error occurred while saving the trip plan.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Framer Motion variant mappings
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-6xl w-full mx-auto px-4 py-8 space-y-6"
    >
      
      {/* Back Button to Dashboard */}
      <div className="flex justify-start">
        <button
          onClick={onReset}
          className="flex items-center space-x-2 px-4 py-2.5 bg-slate-900/60 hover:bg-slate-900/80 border border-white/10 text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all duration-300 transform active:scale-95 shadow-md backdrop-blur-md cursor-pointer"
        >
          <span>←</span>
          <span>Back to Dashboard</span>
        </button>
      </div>

      {/* 1. TRIP SUMMARY BANNER */}
      <motion.div
        variants={cardVariants}
        className="relative overflow-hidden bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-amber-500/10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -z-10"></div>
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
            <span>🇮🇳 Indian Domestic Getaway</span>
            <span className="w-1.5 h-1.5 rounded-full bg-teal-300 animate-ping"></span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {source} ➔ {destination}{visitingPlace ? ` (${visitingPlace})` : ''}
          </h1>
          <p className="text-sm sm:text-base font-semibold text-amber-50">
            📅 {formatDate(startDate)} to {formatDate(endDate)} ({itinerary.length} Days) | 👥 {travelersCount} Traveler{travelersCount > 1 ? 's' : ''}
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-1">
          <span className="text-[10px] uppercase font-bold text-amber-100 tracking-wider">Plan Category</span>
          <span className="text-2xl font-black bg-white text-orange-600 px-5 py-2 rounded-2xl shadow-md uppercase tracking-wide">
            {classification}
          </span>
        </div>
      </motion.div>

      {/* Save Status Warning/Alert */}
      {saveStatus.message && (
        <motion.div
          variants={cardVariants}
          className={`p-4 rounded-2xl border text-sm flex items-center justify-between ${
            saveStatus.type === 'success'
              ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
              : saveStatus.type === 'warning'
              ? 'bg-amber-50 border-amber-100 text-amber-800'
              : 'bg-red-50 border-red-100 text-red-800'
          }`}
        >
          <div className="flex items-center space-x-2">
            <span className="text-base">📢</span>
            <span>{saveStatus.message}</span>
          </div>
          {saveStatus.type === 'warning' && (
            <Link
              to="/login"
              className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-bold text-xs shadow-md transition-all duration-300 transform active:scale-95"
            >
              Log In
            </Link>
          )}
        </motion.div>
      )}

      {/* 2. BUDGET ALLOCATION CARDS & CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Summary Card splits (lg:col-span-7) */}
        <motion.div variants={cardVariants} className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-md">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center space-x-2">
              <span>💳</span>
              <span>Budget Category Splits (in INR)</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              
              <div className="bg-[#FFF9EE] border border-amber-100/50 p-4 rounded-2xl shadow-sm space-y-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Total Budget</span>
                <span className="text-lg font-black text-slate-800">₹{totalBudget.toLocaleString('en-IN')}</span>
              </div>

              <div className="bg-orange-50/30 border border-orange-100/30 p-4 rounded-2xl shadow-sm space-y-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Transport</span>
                <span className="text-lg font-black text-orange-600">₹{allocatedBudget.transport.toLocaleString('en-IN')}</span>
              </div>

              <div className="bg-amber-50/30 border border-amber-100/30 p-4 rounded-2xl shadow-sm space-y-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Lodging</span>
                <span className="text-lg font-black text-amber-500">₹{allocatedBudget.accommodation.toLocaleString('en-IN')}</span>
              </div>

              <div className="bg-teal-50/30 border border-teal-100/30 p-4 rounded-2xl shadow-sm space-y-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Food</span>
                <span className="text-lg font-black text-teal-600">₹{allocatedBudget.food.toLocaleString('en-IN')}</span>
              </div>

              <div className="bg-purple-50/30 border border-purple-100/30 p-4 rounded-2xl shadow-sm space-y-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Sightseeing</span>
                <span className="text-lg font-black text-purple-600">₹{allocatedBudget.sightseeing.toLocaleString('en-IN')}</span>
              </div>

              <div className="bg-pink-50/30 border border-pink-100/30 p-4 rounded-2xl shadow-sm space-y-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Emergency</span>
                <span className="text-lg font-black text-pink-600">₹{allocatedBudget.emergencyBuffer.toLocaleString('en-IN')}</span>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Visual Charts Pie representation (lg:col-span-5) */}
        <motion.div variants={cardVariants} className="lg:col-span-5">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-md flex flex-col justify-between h-full min-h-[300px]">
            <h2 className="text-lg font-bold text-slate-800 mb-2 flex items-center space-x-2">
              <span>📊</span>
              <span>Allocation Breakdown</span>
            </h2>
            <div className="flex-1 w-full h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Allocation']} />
                  <Legend iconSize={10} iconType="circle" wrapperStyle={{ fontSize: '11px', marginTop: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

      </div>

      {/* 3. RECOMMENDATIONS & LOGISTICS COLUMN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Transit Options */}
        <motion.div variants={cardVariants} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-lg">
                🚂
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Live Transport Options</h3>
                <p className="text-xs text-slate-500">Aggregated Schedules & Baseline Fares</p>
              </div>
            </div>
            
            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              {transportOptions.length > 0 ? (
                transportOptions.map((opt, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="text-[14px]">
                          {opt.type.toLowerCase().includes('flight') ? '✈️' : opt.type.toLowerCase().includes('train') ? '🚂' : opt.type.toLowerCase().includes('bus') ? '🚌' : '🚗'}
                        </span>
                        <span className="text-xs font-black text-slate-800">{opt.operator}</span>
                        <span className="text-[10px] text-slate-400 font-semibold">({opt.number})</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
                        🕒 {opt.departureTime} ➔ {opt.arrivalTime} ({opt.duration})
                      </span>
                    </div>
                    <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md">
                      ₹{opt.fare.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500 leading-relaxed">
                  Based on your preferred transit level, we recommend choosing **{preferredTransport}**. Booking outstation slots early in the domestic Indian network secures cheaper reservations.
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Accommodation Options */}
        <motion.div variants={cardVariants} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center text-lg">
                🏨
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Live Hotel Recommendations</h3>
                <p className="text-xs text-slate-500">Tier selected: {hotelPreference}</p>
              </div>
            </div>
            
            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
              {hotelOptions.length > 0 ? (
                hotelOptions.map((hotel, idx) => (
                  <div key={idx} className="p-2.5 bg-slate-50 border border-slate-100 rounded-2xl flex items-center space-x-3 hover:bg-slate-100/50 transition-all duration-300 animate-fade-in">
                    <img
                      src={hotel.imageUrl}
                      alt={hotel.name}
                      className="w-16 h-16 object-cover rounded-xl shadow-sm border border-slate-100"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-black text-slate-800 block truncate">{hotel.name}</span>
                      <div className="flex items-center space-x-2 mt-0.5 text-[10px] text-slate-400 font-semibold">
                        <span>⭐ {hotel.rating} Stars</span>
                        <span>•</span>
                        <span>📍 {hotel.distance} km from center</span>
                      </div>
                      <a
                        href={hotel.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-[10px] font-bold text-amber-600 hover:text-amber-700 mt-1 cursor-pointer"
                      >
                        Book Stay ➔
                      </a>
                    </div>
                    <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md self-center">
                      ₹{hotel.price.toLocaleString('en-IN')}/N
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-600 leading-relaxed">
                  We allocated your lodging budget to target **{hotelPreference}** standards. This gives you comfortable stays matching your dietary options (**{foodPreference}**) throughout the itinerary duration.
                </p>
              )}
            </div>
          </div>
        </motion.div>

      </div>

      {/* 4. LIVE WEATHER & DESTINATION ATTRACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Weather card (lg:col-span-4) */}
        <motion.div variants={cardVariants} className="lg:col-span-4 bg-white border border-slate-100 rounded-3xl p-6 shadow-md flex flex-col justify-between h-full">
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-800 flex items-center space-x-2">
              <span>🌤️</span>
              <span>Live Weather: {destination}</span>
            </h2>
            <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-5 text-center relative overflow-hidden">
              <div className="text-4xl mb-2">
                {weatherForecast.condition.toLowerCase().includes('rain') ? '🌧️' : '☀️'}
              </div>
              <span className="text-3xl font-black text-slate-800 block">{weatherForecast.temperature}°C</span>
              <span className="text-sm font-semibold text-slate-600 capitalize block mt-1">{weatherForecast.condition}</span>
            </div>
            {weatherForecast.rainAlert && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-semibold animate-pulse text-center">
                🌧️ Monsoons: Rain predicted. Carry umbrellas!
              </div>
            )}
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase text-slate-400 block">Packing Guidelines</span>
              <p className="text-xs text-slate-600 leading-relaxed">{weatherForecast.packing}</p>
            </div>
          </div>
        </motion.div>

        {/* Attractions list (lg:col-span-8) */}
        <motion.div variants={cardVariants} className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center space-x-2">
              <span>🗺️</span>
              <span>Local Exploration Guides: {destination}</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Attractions Grid Column */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-orange-600 mb-3.5 flex items-center space-x-1.5">
                  <span>🏰</span>
                  <span>Top Regional Attractions</span>
                </h3>
                <div className="space-y-3.5 max-h-[280px] overflow-y-auto pr-1">
                  {localGuides.attractions && localGuides.attractions.length > 0 ? (
                    localGuides.attractions.map((attraction, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:scale-[1.02] transition-transform duration-300">
                        <div 
                          className="h-20 bg-cover bg-center relative"
                          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1596422846543-75c6fc18a523?q=80&w=600&auto=format&fit=crop&q=indian-tourism')` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                          <span className="absolute bottom-2 left-3 px-2 py-0.5 bg-orange-600 text-white font-extrabold text-[8px] uppercase rounded-md tracking-wider">
                            {attraction.type}
                          </span>
                        </div>
                        <div className="p-3">
                          <span className="text-xs font-black text-slate-800 block">{attraction.name}</span>
                          <span className="text-[10px] text-slate-400 font-semibold mt-0.5 block">📍 {attraction.location}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500">No local attractions registered.</p>
                  )}
                </div>
              </div>

              {/* Local Delicacies & Eateries Column */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-teal-600 mb-3.5 flex items-center space-x-1.5">
                  <span>🍲</span>
                  <span>Local Delicacies & Food Hubs</span>
                </h3>
                <div className="space-y-3.5 max-h-[280px] overflow-y-auto pr-1">
                  {localGuides.restaurants && localGuides.restaurants.length > 0 ? (
                    localGuides.restaurants.map((restaurant, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:scale-[1.02] transition-transform duration-300">
                        <div 
                          className="h-20 bg-cover bg-center relative"
                          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=600&auto=format&fit=crop&q=indian-food')` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                          <span className="absolute bottom-2 left-3 px-2 py-0.5 bg-teal-600 text-white font-extrabold text-[8px] uppercase rounded-md tracking-wider">
                            {restaurant.type}
                          </span>
                          <span className="absolute bottom-2 right-3 px-1.5 py-0.5 bg-slate-900/80 text-teal-400 font-extrabold text-[9px] rounded-md">
                            {restaurant.cost}
                          </span>
                        </div>
                        <div className="p-3">
                          <span className="text-xs font-black text-slate-800 block">{restaurant.name}</span>
                          <span className="text-[10px] text-slate-400 font-semibold mt-0.5 block">📍 {restaurant.location}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500">No eateries registered.</p>
                  )}
                </div>
              </div>

            </div>
          </div>
        </motion.div>

      </div>

      {/* 5. DAY-WISE ITINERARY & AI INSIGHT HACKS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Timeline (lg:col-span-6) */}
        <motion.div variants={cardVariants} className="lg:col-span-6 bg-white border border-slate-100 rounded-3xl p-6 shadow-md">
          <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center space-x-2">
            <span>📅</span>
            <span>Day-wise Itinerary Draft</span>
          </h2>
          <div className="space-y-6 max-h-[450px] overflow-y-auto pr-2 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
            {itinerary.map((dayPlan) => (
              <div key={dayPlan.day} className="relative pl-10">
                <div className="absolute left-2.5 top-1 h-3.5 w-3.5 rounded-full border-2 border-amber-500 bg-white shadow-md"></div>
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 bg-amber-500/10 text-amber-700 font-extrabold text-[10px] uppercase rounded-full tracking-wider">
                    Day {dayPlan.day}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold block">{formatDate(dayPlan.date)}</span>
                  <p className="text-sm text-slate-600 font-semibold leading-relaxed">
                    Explore key sights in {destination}. Allocate budget segments toward local admissions, meals, and e-rickshaw transit.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Gemini AI assistant insights (lg:col-span-6) */}
        <motion.div variants={cardVariants} className="lg:col-span-6">
          <div className="bg-gradient-to-br from-white to-amber-50/20 border border-amber-100/50 rounded-3xl p-6 shadow-lg h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center justify-center text-xl shadow-md">
                  ✨
                </div>
                <div>
                  <h3 className="font-black text-slate-800 leading-tight">Gemini Travel Assistant</h3>
                  <p className="text-xs text-slate-400 font-medium">Real-time AI Cost Optimization & Travel Hacks</p>
                </div>
              </div>
              <div className="max-h-[380px] overflow-y-auto pr-1 space-y-3">
                {renderMarkdown(aiSuggestions)}
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Action Footer Controls */}
      <motion.div variants={cardVariants} className="flex flex-col sm:flex-row gap-4 justify-between items-center pt-6 border-t border-slate-100">
        <button
          onClick={onReset}
          className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-all duration-300 transform active:scale-95"
        >
          Plan Another Getaway
        </button>

        {!hasBeenSaved && (
          <button
            onClick={handleSaveTrip}
            disabled={isSaving}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold shadow-lg shadow-amber-500/20 transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isSaving ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Saving plan...</span>
              </>
            ) : (
              <>
                <span>💾</span>
                <span>Save Trip Plan to Profile</span>
              </>
            )}
          </button>
        )}
      </motion.div>

    </motion.div>
  );
};

export default ResultsDashboard;
