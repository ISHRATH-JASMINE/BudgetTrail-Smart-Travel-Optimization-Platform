import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../api/authService';
import { fetchMyTrips, optimizeTrip } from '../api/tripService';
import TripPlannerForm from '../components/TripPlannerForm';
import ResultsDashboard from '../components/ResultsDashboard';

const Dashboard = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('welcome'); // 'welcome' | 'results'
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'plan' | 'saved'
  const [draftData, setDraftData] = useState(null);
  const [savedTrips, setSavedTrips] = useState([]);
  const [loadingTrips, setLoadingTrips] = useState(false);
  const [loadingActionId, setLoadingActionId] = useState(null);

  const userName = localStorage.getItem('userName') || 'Traveler';

  // Fetch previous saved trips on mount and when returning to dashboard
  useEffect(() => {
    const getTrips = async () => {
      setLoadingTrips(true);
      try {
        const res = await fetchMyTrips();
        if (res.success && res.trips) {
          setSavedTrips(res.trips);
        }
      } catch (err) {
        console.error('Error retrieving previous trips:', err);
      } finally {
        setLoadingTrips(false);
      }
    };

    getTrips();
  }, [view, activeTab]);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const handleOptimizeSuccess = (data) => {
    setDraftData(data);
    setView('results');
  };

  // Re-run the optimizer using stored trip inputs to fetch live weather & recommendations
  const loadSavedTripDetails = async (trip) => {
    setLoadingActionId(trip._id);
    try {
      // Split ISO date to retrieve YYYY-MM-DD format for date pickers
      const formattedStart = new Date(trip.startDate).toISOString().split('T')[0];
      const formattedEnd = new Date(trip.endDate).toISOString().split('T')[0];

      const response = await optimizeTrip({
        source: trip.source,
        destination: trip.destination,
        visitingPlace: trip.visitingPlace || '',
        startDate: formattedStart,
        endDate: formattedEnd,
        totalBudget: trip.totalBudget,
        travelersCount: trip.travelersCount,
        preferredTransport: trip.preferredTransport,
        hotelPreference: trip.hotelPreference,
        foodPreference: trip.foodPreference,
      });

      if (response?.success) {
        setDraftData(response.draft);
        setView('results');
      }
    } catch (err) {
      console.error('Error reloading saved trip details:', err);
    } finally {
      setLoadingActionId(null);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    });
  };

  return (
    <div
      className="min-h-screen p-4 sm:p-8 md:p-12 flex flex-col items-center justify-start w-full relative overflow-hidden bg-[#070e1d]"
      style={{
        backgroundImage: "linear-gradient(to bottom, rgba(7, 14, 29, 0.75) 0%, rgba(7, 14, 29, 0.85) 100%), url('/india_gate.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Decorative background glows */}
      <div className="absolute top-10 right-[-10%] w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-3xl -z-10"></div>
      <div className="absolute bottom-10 left-[-10%] w-[400px] h-[400px] rounded-full bg-[#FF5E36]/5 blur-3xl -z-10"></div>

      {/* Main header navbar */}
      <header className="w-full max-w-6xl flex justify-between items-center py-4 px-6 bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-2xl shadow-sm mb-8 z-10">
        <div className="flex items-center space-x-2.5">
          <span className="text-xl font-black tracking-tight text-white">
            Budget<span className="text-[#FF5E36]">Trail</span>
          </span>
          <span className="text-[9px] px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 font-extrabold tracking-wider uppercase">
            Welcome, {userName}! 👋
          </span>
        </div>
        <div className="flex items-center space-x-3">
          {localStorage.getItem('userRole') === 'admin' && (
            <button
              onClick={() => navigate('/admin')}
              className="px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-xs font-bold text-red-400 transition-all duration-300 transform active:scale-95 border border-red-500/20"
            >
              Admin Panel ➔
            </button>
          )}
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl text-xs font-bold transition-all duration-300 transform active:scale-95 shadow-sm"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Main content grid */}
      {view === 'results' && draftData ? (
        <main className="w-full max-w-6xl flex flex-col items-center justify-center z-10 animate-fade-in">
          <ResultsDashboard draftData={draftData} onReset={() => { setView('welcome'); setActiveTab('saved'); }} />
        </main>
      ) : (
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start z-10 animate-fade-in">
          
          {/* Left Sidebar Navigation Panel */}
          <aside className="lg:col-span-3 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 p-2 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
            <button
              onClick={() => { setView('welcome'); setActiveTab('overview'); }}
              className={`flex items-center justify-center lg:justify-start space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 w-full lg:text-left ${
                activeTab === 'overview' && view === 'welcome'
                  ? 'bg-[#FF5E36] text-white shadow-md shadow-[#FF5E36]/20'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white font-semibold'
              }`}
            >
              <span>🏠</span>
              <span>Overview</span>
            </button>

            <button
              onClick={() => { setView('welcome'); setActiveTab('plan'); }}
              className={`flex items-center justify-center lg:justify-start space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 w-full lg:text-left ${
                activeTab === 'plan' && view === 'welcome'
                  ? 'bg-[#FF5E36] text-white shadow-md shadow-[#FF5E36]/20'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white font-semibold'
              }`}
            >
              <span>✈️</span>
              <span>Plan New Trip</span>
            </button>

            <button
              onClick={() => { setView('welcome'); setActiveTab('saved'); }}
              className={`flex items-center justify-center lg:justify-start space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 w-full lg:text-left ${
                activeTab === 'saved' && view === 'welcome'
                  ? 'bg-[#FF5E36] text-white shadow-md shadow-[#FF5E36]/20'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white font-semibold'
              }`}
            >
              <span>📁</span>
              <span>Saved Trips</span>
            </button>
          </aside>

          {/* Right Main Content Area */}
          <main className="lg:col-span-9 w-full flex flex-col space-y-6">
            
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Greeting Card */}
                <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-left space-y-4 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl -z-10"></div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                    Namaste, Welcome back, <span className="text-[#FF5E36]">{userName}</span>! 👋
                  </h1>
                  <p className="text-slate-300 text-xs sm:text-sm max-w-xl font-medium leading-relaxed">
                    Unlock optimized travel budgets, customized itineraries, and live local guides for your next domestic Indian getaway. Let's make every rupee count!
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => setActiveTab('plan')}
                      className="px-5 py-2.5 rounded-xl bg-[#FF5E36] hover:bg-[#E04620] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#FF5E36]/20 transition-all duration-300 transform active:scale-95"
                    >
                      Start Planning a Trip ➔
                    </button>
                  </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-left shadow-md flex items-center space-x-4">
                    <span className="text-3xl">✈️</span>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Trips</span>
                      <h3 className="text-lg font-black text-white">{savedTrips.length} Plans</h3>
                    </div>
                  </div>
                  <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-left shadow-md flex items-center space-x-4">
                    <span className="text-3xl">🪙</span>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Budget</span>
                      <h3 className="text-lg font-black text-white">
                        ₹{savedTrips.reduce((acc, t) => acc + t.totalBudget, 0).toLocaleString('en-IN')}
                      </h3>
                    </div>
                  </div>
                  <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-left shadow-md flex items-center space-x-4">
                    <span className="text-3xl">👥</span>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Travelers</span>
                      <h3 className="text-lg font-black text-white">
                        {savedTrips.reduce((acc, t) => acc + t.travelersCount, 0)} Pax
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Popular Indian Destinations */}
                <div className="space-y-4">
                  <h2 className="text-xs font-bold text-white uppercase tracking-wider text-left pl-1">🔥 Popular Destinations</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-5 flex flex-col justify-between h-44 hover:border-amber-500/30 transition-all duration-300 text-left relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full blur-xl group-hover:bg-teal-500/10 transition-colors"></div>
                      <div>
                        <span className="text-[9px] px-2 py-0.5 rounded bg-teal-500/15 text-teal-400 border border-teal-500/20 font-bold uppercase tracking-wider">Nature & Lakes</span>
                        <h3 className="text-base font-bold text-white mt-2">Munnar, Kerala</h3>
                        <p className="text-[10px] text-slate-400 mt-1 max-w-[200px]">Scenic tea valleys, cool waterfalls, and beautiful houseboats.</p>
                      </div>
                      <button onClick={() => { setActiveTab('plan'); }} className="text-xs text-[#FF5E36] font-bold group-hover:translate-x-1 transition-transform self-start mt-4">Plan this trip ➔</button>
                    </div>

                    <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-5 flex flex-col justify-between h-44 hover:border-amber-500/30 transition-all duration-300 text-left relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition-colors"></div>
                      <div>
                        <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/20 font-bold uppercase tracking-wider">Heritage & Forts</span>
                        <h3 className="text-base font-bold text-white mt-2">Jaipur, Rajasthan</h3>
                        <p className="text-[10px] text-slate-400 mt-1 max-w-[200px]">Hawa Mahal, grand palaces, and authentic local street foods.</p>
                      </div>
                      <button onClick={() => { setActiveTab('plan'); }} className="text-xs text-[#FF5E36] font-bold group-hover:translate-x-1 transition-transform self-start mt-4">Plan this trip ➔</button>
                    </div>

                  </div>
                </div>

              </div>
            )}

            {activeTab === 'plan' && (
              <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col items-center">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider self-start mb-6 border-b border-white/5 pb-2 w-full text-left">✈️ Plan a New Domestic Getaway</h2>
                <TripPlannerForm onOptimizeSuccess={handleOptimizeSuccess} onCancel={() => setActiveTab('overview')} />
              </div>
            )}

            {activeTab === 'saved' && (
              <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col text-left">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-6 border-b border-white/5 pb-2 w-full">📁 Your Saved Itineraries</h2>
                
                {loadingTrips ? (
                  <div className="py-12 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-4 border-amber-200 border-t-amber-500"></div>
                  </div>
                ) : savedTrips.length === 0 ? (
                  <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                    <span className="text-4xl">✈️</span>
                    <p className="text-sm font-semibold text-slate-300">No saved trips found yet.</p>
                    <p className="text-xs text-slate-400 max-w-xs leading-relaxed">You haven't permanently saved any travel optimizations. Let's create your first dream itinerary today!</p>
                    <button
                      onClick={() => setActiveTab('plan')}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:from-amber-600 hover:to-orange-600 transition-all transform active:scale-95"
                    >
                      Start Planning Now
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {savedTrips.map((trip) => (
                      <div
                        key={trip._id}
                        className="p-5 bg-slate-950/40 border border-white/5 rounded-2xl hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between space-y-4 relative"
                      >
                        <div className="space-y-2">
                          <div className="flex justify-between items-start">
                            <h3 className="text-sm font-bold text-white font-sans">
                              {trip.source} ➔ {trip.destination}{trip.visitingPlace ? ` (${trip.visitingPlace})` : ''}
                            </h3>
                            <span className="text-[8px] px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 font-extrabold uppercase">
                              {trip.classification.split('/')[0]}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400 font-semibold">
                            📅 {formatDate(trip.startDate)} - {formatDate(trip.endDate)} | 👥 {trip.travelersCount} Pax
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-white/5 text-[10px] font-bold text-slate-300">
                          <span>Total Budget: ₹{trip.totalBudget.toLocaleString('en-IN')}</span>
                          <button
                            onClick={() => loadSavedTripDetails(trip)}
                            disabled={loadingActionId !== null}
                            className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl text-[9px] font-black tracking-wide uppercase transition-all duration-300 transform active:scale-[0.98] disabled:opacity-50 flex items-center justify-center space-x-1"
                          >
                            {loadingActionId === trip._id ? (
                              <span>Loading...</span>
                            ) : (
                              <span>View Full Plan ➔</span>
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </main>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
