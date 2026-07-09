import { useState } from 'react';
import { optimizeTrip } from '../api/tripService';

const TripPlannerForm = ({ onOptimizeSuccess, onCancel }) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    source: '',
    destination: '',
    visitingPlace: '',
    startDate: '',
    endDate: '',
    travelersCount: 1,
    totalBudget: '',
    preferredTransport: 'Train (IRCTC Sleeper/AC)',
    hotelPreference: 'Dharamshala/Hostel',
    foodPreference: 'Veg',
    travelPace: 'Balanced',
    interests: [],
  });

  const travelPaces = ['Relaxed', 'Balanced', 'Fast-Paced'];
  const interestOptions = ['Nature/Beaches', 'Historical/Temples', 'Adventure', 'Shopping/Markets'];

  // Input Change Handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInterestToggle = (option) => {
    setFormData((prev) => {
      const interests = prev.interests.includes(option)
        ? prev.interests.filter((i) => i !== option)
        : [...prev.interests, option];
      return { ...prev, interests };
    });
  };

  // Step validation triggers
  const validateStep = () => {
    setError('');
    
    if (step === 1) {
      if (!formData.source.trim()) {
        setError('Please enter a source city (e.g. Delhi).');
        return false;
      }
      if (!formData.destination.trim()) {
        setError('Please enter a destination city (e.g. Udaipur).');
        return false;
      }
      if (!formData.startDate) {
        setError('Please select a start date.');
        return false;
      }
      if (!formData.endDate) {
        setError('Please select an end date.');
        return false;
      }
      
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      
      if (start > end) {
        setError('The trip end date must be on or after the start date.');
        return false;
      }
      if (formData.travelersCount <= 0) {
        setError('Number of travelers must be 1 or more.');
        return false;
      }
    }

    if (step === 2) {
      const budget = Number(formData.totalBudget);
      if (isNaN(budget) || budget <= 0) {
        setError('Please enter a valid positive budget amount in INR.');
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setError('');
    setStep((prev) => prev - 1);
  };

  // Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setIsLoading(true);
    setError('');

    try {
      // Send parameters directly to Axios optimizer service
      const response = await optimizeTrip({
        source: formData.source.trim(),
        destination: formData.destination.trim(),
        visitingPlace: formData.visitingPlace.trim(),
        startDate: formData.startDate,
        endDate: formData.endDate,
        totalBudget: Number(formData.totalBudget),
        travelersCount: Number(formData.travelersCount),
        preferredTransport: formData.preferredTransport,
        hotelPreference: formData.hotelPreference,
        foodPreference: formData.foodPreference,
        travelPace: formData.travelPace,
        interests: formData.interests,
      });

      if (response?.success && onOptimizeSuccess) {
        onOptimizeSuccess(response.draft);
      }
    } catch (err) {
      setError(err.message || 'An error occurred during trip optimization.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative max-w-2xl w-full bg-white/90 backdrop-blur-md border border-amber-100/50 shadow-2xl rounded-3xl p-6 sm:p-10 transition-all duration-300">
      
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-white/95 z-50 rounded-3xl flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="relative flex items-center justify-center mb-6">
            {/* Spinning travel circle representing happy trip vibes */}
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-amber-200 border-t-amber-600"></div>
            <div className="absolute text-2xl">🌍</div>
          </div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight">
            AI & Optimization Engine running...
          </h3>
          <p className="text-slate-500 mt-2 text-sm max-w-sm">
            Crafting your Indian itinerary, allocating category budgets, and fetching local guides...
          </p>
        </div>
      )}

      {/* Progress Indicators Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center max-w-md mx-auto relative">
          <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-slate-100 -z-10"></div>
          <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500 -z-10 transition-all duration-500" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
          
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-500 shadow-md ${
                  step >= num
                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 border-transparent text-white scale-110'
                    : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                {num}
              </div>
              <span className="text-[10px] sm:text-xs font-semibold text-slate-500 mt-2">
                {num === 1 ? 'Logistics' : num === 2 ? 'Preferences' : 'Travel Style'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Error Banner */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 flex items-center space-x-2 animate-bounce">
          <span className="font-semibold">⚠️ Error:</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* STEP 1: LOGISTICS */}
        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-800 mb-2">Step 1: Destination & Logistics</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="source">Source City</label>
                <input
                  id="source"
                  name="source"
                  type="text"
                  placeholder="e.g. Delhi"
                  value={formData.source}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="destination">Destination City/State</label>
                <input
                  id="destination"
                  name="destination"
                  type="text"
                  placeholder="e.g. Kerala"
                  value={formData.destination}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 bg-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-700" htmlFor="visitingPlace">
                Specific Visiting Place <span className="text-slate-400 text-xs font-normal">(Optional)</span>
              </label>
              <input
                id="visitingPlace"
                name="visitingPlace"
                type="text"
                placeholder="e.g. Munnar"
                value={formData.visitingPlace}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="startDate">Start Date</label>
                <input
                  id="startDate"
                  name="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 bg-white text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="endDate">End Date</label>
                <input
                  id="endDate"
                  name="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 bg-white text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-700" htmlFor="travelersCount">Number of Travelers</label>
              <input
                id="travelersCount"
                name="travelersCount"
                type="number"
                min="1"
                value={formData.travelersCount}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 bg-white"
              />
            </div>
          </div>
        )}

        {/* STEP 2: PREFERENCES & BUDGET */}
        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-800 mb-2">Step 2: Budget & Preferences</h2>
            
            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-700" htmlFor="totalBudget">Total Budget (₹ INR)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">₹</span>
                <input
                  id="totalBudget"
                  name="totalBudget"
                  type="number"
                  placeholder="e.g. 15000"
                  value={formData.totalBudget}
                  onChange={handleChange}
                  className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 bg-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-700" htmlFor="preferredTransport">Preferred Transport</label>
              <select
                id="preferredTransport"
                name="preferredTransport"
                value={formData.preferredTransport}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 text-slate-800"
              >
                <option value="Train (IRCTC Sleeper/AC)">Train (IRCTC Sleeper/AC)</option>
                <option value="Bus (State Transport/Private Luxury)">Bus (State Transport/Private Luxury)</option>
                <option value="Flight">Flight</option>
                <option value="Cab">Cab</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-700" htmlFor="hotelPreference">Accommodation Type</label>
              <select
                id="hotelPreference"
                name="hotelPreference"
                value={formData.hotelPreference}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 text-slate-800"
              >
                <option value="Dharamshala/Hostel">Dharamshala/Hostel</option>
                <option value="Budget Guest House">Budget Guest House</option>
                <option value="3-Star Hotel">3-Star Hotel</option>
                <option value="Luxury Resort">Luxury Resort</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-700" htmlFor="foodPreference">Food Preference</label>
              <select
                id="foodPreference"
                name="foodPreference"
                value={formData.foodPreference}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 text-slate-800"
              >
                <option value="Veg">Veg</option>
                <option value="Non-Veg">Non-Veg</option>
                <option value="Jain">Jain</option>
                <option value="No Preference">No Preference</option>
              </select>
            </div>
          </div>
        )}

        {/* STEP 3: TRAVEL PACE & INTERESTS */}
        {step === 3 && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-800 mb-2">Step 3: Travel Style</h2>
            
            {/* Travel Pace */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Preferred Travel Pace</label>
              <div className="grid grid-cols-3 gap-3">
                {travelPaces.map((pace) => (
                  <button
                    key={pace}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, travelPace: pace }))}
                    className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold border-2 transition-all duration-300 ${
                      formData.travelPace === pace
                        ? 'border-amber-500 bg-amber-500/10 text-amber-800'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                    }`}
                  >
                    {pace}
                  </button>
                ))}
              </div>
            </div>

            {/* Travel Interests */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Primary Interests (Select multiple)</label>
              <div className="grid grid-cols-2 gap-3">
                {interestOptions.map((option) => {
                  const isSelected = formData.interests.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleInterestToggle(option)}
                      className={`py-3.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border-2 transition-all duration-300 text-left flex items-center justify-between ${
                        isSelected
                          ? 'border-amber-500 bg-amber-500/10 text-amber-800'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      <span>{option}</span>
                      {isSelected ? (
                        <span className="text-amber-600 text-base">✓</span>
                      ) : (
                        <span className="text-slate-300 text-base">+</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Form Footer Action Buttons */}
        <div className="flex justify-between items-center pt-6 border-t border-slate-100">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              disabled={isLoading}
              className="px-6 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-all duration-300 transform active:scale-95 disabled:opacity-50"
            >
              Back
            </button>
          ) : onCancel ? (
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="px-6 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-all duration-300 transform active:scale-95 disabled:opacity-50"
            >
              Back
            </button>
          ) : (
            <div /> // Spacer
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={isLoading}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold shadow-lg shadow-amber-500/20 transition-all duration-300 transform active:scale-95 disabled:opacity-50"
            >
              Next Step
            </button>
          ) : (
            <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold shadow-lg shadow-amber-500/20 transition-all duration-300 transform active:scale-95 disabled:opacity-50"
            >
              Optimize & Generate Trip
            </button>
          )}
        </div>

      </form>
    </div>
  );
};

export default TripPlannerForm;
