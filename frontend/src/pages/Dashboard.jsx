import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../api/authService';
import { fetchMyTrips, optimizeTrip } from '../api/tripService';
import TripPlannerForm from '../components/TripPlannerForm';
import ResultsDashboard from '../components/ResultsDashboard';

const Dashboard = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('welcome'); // 'welcome' | 'plan' | 'results'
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

    if (view === 'welcome') {
      getTrips();
    }
  }, [view]);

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
    <div className="min-h-screen p-4 sm:p-8 md:p-12 flex flex-col items-center justify-center w-full bg-[#070e1d] relative overflow-hidden">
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

      {/* Main welcome banner card / forms / results */}
      <main className="w-full max-w-6xl flex flex-col items-center justify-center z-10">
        {view === 'welcome' && (
          <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Column: Greeting and Action (macOS style window) */}
            <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl flex flex-col min-h-[380px] overflow-hidden text-left">
              {/* macOS Header bar */}
              <div className="flex justify-between items-center bg-[#18181b] px-6 py-4 border-b border-white/5">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5e57]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
                </div>
                <span className="text-[10px] font-bold text-white/50 tracking-wider uppercase">User Portal</span>
                <div className="w-3.5 h-3.5 rounded bg-white/10"></div>
              </div>

              {/* Body */}
              <div className="p-8 sm:p-10 flex flex-col justify-center items-center flex-1 text-center space-y-5">
                <div className="h-14 w-14 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-sm">
                  🌴
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                  Namaste, welcome to <span className="text-[#FF5E36]">BudgetTrail</span>!
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm max-w-md font-medium leading-relaxed">
                  Your secure session has been successfully established. Your upcoming trip planning dashboard is active.
                </p>

                <div className="pt-4 w-full max-w-xs">
                  <button
                    onClick={() => setView('plan')}
                    className="w-full px-6 py-3.5 rounded-xl bg-[#FF5E36] hover:bg-[#E04620] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#FF5E36]/20 transition-all duration-300 transform active:scale-95 text-center border border-transparent"
                  >
                    Start Planning a Trip
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Saved Trips list (macOS style window) */}
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl flex flex-col min-h-[380px] overflow-hidden text-left">
              {/* macOS Header bar */}
              <div className="flex justify-between items-center bg-[#18181b] px-6 py-4 border-b border-white/5">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5e57]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
                </div>
                <span className="text-[10px] font-bold text-white/50 tracking-wider uppercase">Saved Itineraries</span>
                <div className="w-3.5 h-3.5 rounded bg-white/10"></div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
                  <span>📁</span>
                  <span>Your Saved Trips</span>
                </h2>

                {loadingTrips ? (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-4 border-amber-200 border-t-amber-500"></div>
                  </div>
                ) : savedTrips.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-4 space-y-2">
                    <span className="text-2xl">✈️</span>
                    <p className="text-xs font-semibold text-slate-400">No saved trips found yet.</p>
                    <p className="text-[10px] text-slate-500 max-w-[180px]">Start by planning your first Indian getaway draft!</p>
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto max-h-[260px] space-y-3.5 pr-1 scrollbar-thin">
                    {savedTrips.map((trip) => (
                      <div
                        key={trip._id}
                        className="p-4 bg-slate-950/40 border border-white/5 rounded-2xl hover:border-amber-500/30 transition-all duration-300 space-y-2.5 relative"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs font-bold text-white block">
                              {trip.source} ➔ {trip.destination}
                            </span>
                            <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
                              📅 {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                            </span>
                          </div>
                          <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 font-bold uppercase">
                            {trip.classification.split('/')[0]}
                          </span>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-white/5 text-[10px] text-slate-400 font-semibold">
                          <span>Budget: ₹{trip.totalBudget.toLocaleString('en-IN')}</span>
                          <span>👥 {trip.travelersCount} Pax</span>
                        </div>

                        <button
                          onClick={() => loadSavedTripDetails(trip)}
                          disabled={loadingActionId !== null}
                          className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl text-[10px] font-black tracking-wide uppercase transition-all duration-300 transform active:scale-[0.98] disabled:opacity-50 flex items-center justify-center space-x-1"
                        >
                          {loadingActionId === trip._id ? (
                            <>
                              <svg className="animate-spin h-3 w-3 text-white" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                              <span>Loading live weather...</span>
                            </>
                          ) : (
                            <span>View Details ➔</span>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {view === 'plan' && (
          <div className="w-full flex justify-center">
            <TripPlannerForm onOptimizeSuccess={handleOptimizeSuccess} />
          </div>
        )}

        {view === 'results' && draftData && (
          <ResultsDashboard draftData={draftData} onReset={() => setView('plan')} />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
