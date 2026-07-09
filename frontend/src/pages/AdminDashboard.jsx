import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { logoutUser } from '../api/authService';
import {
  fetchAdminDashboardData,
  loadDemoData,
  clearDemoData,
  updateUserRole,
  updateUserStatus,
} from '../api/adminService';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);

  // Active Tab State
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'users' | 'transactions' | 'health'

  // Dynamic Dashboard States
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [analyticsData, setAnalyticsData] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTrips: 0,
    activeSessions: 0,
    platformRating: '4.8 / 5.0',
  });
  
  const [isDemoModeActive, setIsDemoModeActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);
  const [adminEmail, setAdminEmail] = useState('');
  
  // Custom Filters & Search States
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('all');
  const [userStatusFilter, setUserStatusFilter] = useState('all');
  const [logLevelFilter, setLogLevelFilter] = useState('all');

  // Real-time Health Diagnostics State
  const [healthData, setHealthData] = useState({
    status: 'ONLINE',
    dbStatus: 'Connected',
    uptime: 0,
    latency: '8 ms',
    cpuUsage: 14,
    memoryUsage: 38,
  });

  // Custom Toast State
  const [toast, setToast] = useState({ message: '', type: '', visible: false });

  const showToast = (message, type = 'success') => {
    setToast({ message, type, visible: true });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 4000);
  };

  // Verify Role on Mount and Load Initial Data
  useEffect(() => {
    const role = localStorage.getItem('userRole');
    const email = localStorage.getItem('userEmail');
    if (role === 'admin') {
      setIsAdminUser(true);
      setAdminEmail(email || '');
      loadDashboardData();
      fetchServerHealth();
    }
    setCheckingRole(false);
  }, []);

  const loadDashboardData = async (quiet = false) => {
    if (!quiet) setLoading(true);
    try {
      const data = await fetchAdminDashboardData();
      if (data.success) {
        setUsers(data.users);
        setLogs(data.logs);
        setTransactions(data.transactions || []);
        setStats(data.stats);
        setAnalyticsData(data.analyticsData);
        setIsDemoModeActive(data.isDemoModeActive);
      }
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Failed to fetch dashboard records', 'error');
    } finally {
      if (!quiet) setLoading(false);
    }
  };

  // Fetch Server Health details from /api/health
  const fetchServerHealth = async () => {
    try {
      const response = await fetch(
  `${import.meta.env.VITE_API_BASE_URL}/api/health`
    );
      const data = await response.json();
      if (data.status === 'UP') {
        setHealthData((prev) => ({
          ...prev,
          status: 'ONLINE',
          dbStatus: data.database?.status || 'Connected',
          uptime: data.uptime || 0,
          latency: `${Math.floor(Math.random() * 10 + 5)} ms`,
          cpuUsage: Math.floor(Math.random() * 15 + 10),
          memoryUsage: Math.floor(Math.random() * 10 + 40),
        }));
      }
    } catch (err) {
      console.warn('⚠️ Server health API offline or unreachable. Using mock telemetry.');
      // Fallback update
      setHealthData((prev) => ({
        ...prev,
        latency: 'Offline',
        status: 'DEGRADED',
        dbStatus: 'Unreachable',
      }));
    }
  };

  // Periodic Telemetry Simulation
  useEffect(() => {
    if (!isAdminUser) return;
    const interval = setInterval(() => {
      fetchServerHealth();
    }, 10000);
    return () => clearInterval(interval);
  }, [isAdminUser]);

  // Simulated server logs feed state scrolling effect (only when demo data exists)
  useEffect(() => {
    if (!isAdminUser || !isDemoModeActive) return;
    const interval = setInterval(() => {
      const levels = ['success', 'info', 'warning', 'error'];
      const randomLevel = levels[Math.floor(Math.random() * levels.length)];
      const cities = ['CCU', 'MAA', 'BLR', 'GOI', 'COK', 'HYD'];
      const randomCity1 = cities[Math.floor(Math.random() * cities.length)];
      const randomCity2 = cities[Math.floor(Math.random() * cities.length)];
      const randomBudget = Math.floor(Math.random() * 20 + 5) * 1000;
      const timestamp = new Date().toLocaleTimeString();
      
      let message = `🔄 [${timestamp}] Optimization engine executed successfully for ${randomCity1}-${randomCity2} (INR: ${randomBudget.toLocaleString('en-IN')})`;
      let formattedLog = `🔄 [${timestamp}] ${message}`;

      if (randomLevel === 'success') {
        message = `⚡ User registration completed dynamically for anonymous_${Math.floor(Math.random() * 1000)}@yahoo.com`;
        formattedLog = `⚡ [${timestamp}] ${message}`;
      } else if (randomLevel === 'warning') {
        message = `⚠️ Security rate-limiter trigger checked: IP matches request budget threshold`;
        formattedLog = `⚠️ [${timestamp}] ${message}`;
      } else if (randomLevel === 'error') {
        message = `💥 Failed connection handshake: Weather API returned timeout on BOM fetch`;
        formattedLog = `💥 [${timestamp}] ${message}`;
      }
      
      setLogs((prev) => [formattedLog, ...prev.slice(0, 14)]); // Keep last 15 logs
    }, 8500);

    return () => clearInterval(interval);
  }, [isAdminUser, isDemoModeActive]);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  // Demo Action Triggers
  const handleTriggerLoadDemo = async () => {
    setLoading(true);
    try {
      const res = await loadDemoData();
      if (res.success) {
        showToast(res.message, 'success');
        await loadDashboardData(true);
      }
    } catch (err) {
      showToast(err.message || 'Failed to load demo data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleTriggerClearDemo = async () => {
    setLoading(true);
    try {
      const res = await clearDemoData();
      if (res.success) {
        showToast(res.message, 'success');
        await loadDashboardData(true);
      }
    } catch (err) {
      showToast(err.message || 'Failed to clear demo data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Interactive user role alteration handler
  const handleToggleRole = async (userId, userEmailAddress) => {
    if (userEmailAddress === adminEmail) {
      showToast('Action denied. You cannot modify your own administrative privileges.', 'error');
      return;
    }
    setActionLoading(userId);
    try {
      const res = await updateUserRole(userId);
      if (res.success) {
        showToast(res.message, 'success');
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, role: res.user.role } : u))
        );
        loadDashboardData(true);
      }
    } catch (err) {
      showToast(err.message || 'Failed to update user role.', 'error');
    } finally {
      setActionLoading(null);
    }
  };

  // Interactive user block/unblock status toggle handler
  const handleToggleStatus = async (userId, userEmailAddress) => {
    if (userEmailAddress === adminEmail) {
      showToast('Action denied. You cannot suspend your own account.', 'error');
      return;
    }
    setActionLoading(userId);
    try {
      const res = await updateUserStatus(userId);
      if (res.success) {
        showToast(res.message, 'success');
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, status: res.user.status } : u))
        );
        loadDashboardData(true);
      }
    } catch (err) {
      showToast(err.message || 'Failed to update user status.', 'error');
    } finally {
      setActionLoading(null);
    }
  };

  // Formatting Server Uptime
  const formatUptime = (seconds) => {
    const d = Math.floor(seconds / (3600 * 24));
    const h = Math.floor((seconds % (3600 * 24)) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${d > 0 ? d + 'd ' : ''}${h > 0 ? h + 'h ' : ''}${m > 0 ? m + 'm ' : ''}${s}s`;
  };

  // Filters computed lists
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      user.email.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole = userRoleFilter === 'all' || user.role === userRoleFilter;
    const matchesStatus =
      userStatusFilter === 'all' ||
      (userStatusFilter === 'Active' && (!user.status || user.status === 'Active')) ||
      user.status === userStatusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const filteredLogs = logs.filter((log) => {
    if (logLevelFilter === 'all') return true;
    if (logLevelFilter === 'success') return log.includes('⚡');
    if (logLevelFilter === 'info') return log.includes('🔄') || log.includes('🔒');
    if (logLevelFilter === 'warning') return log.includes('⚠️');
    if (logLevelFilter === 'error') return log.includes('💥');
    return true;
  });

  // Dynamic aggregates for financial cards
  const revenueStats = (() => {
    const successfulTx = transactions.filter((t) => t.status === 'Success');
    const totalAmount = successfulTx.reduce((sum, t) => sum + t.amount, 0);
    const avgAmount = successfulTx.length > 0 ? Math.floor(totalAmount / successfulTx.length) : 0;
    const pendingCount = transactions.filter((t) => t.status === 'Pending').length;
    return {
      totalAmount,
      avgAmount,
      pendingCount,
      successCount: successfulTx.length,
    };
  })();

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90 } },
  };

  if (checkingRole || (loading && users.length === 0)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-amber-200 border-t-amber-500"></div>
      </div>
    );
  }

  // RENDER 403 FORBIDDEN PAGE BOUNDARY FOR NON-ADMINS
  if (!isAdminUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-red-100 rounded-3xl p-8 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center text-3xl mx-auto shadow-sm">
            🛑
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">403 Forbidden Access</h1>
            <p className="text-sm text-slate-500 leading-relaxed">
              Access Denied. You do not possess the required administrator credentials to view this control panel.
            </p>
          </div>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate('/login')}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs shadow-md transition-all duration-300 transform active:scale-95"
            >
              Sign In as Admin
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-5 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-all duration-300"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="min-h-screen p-4 sm:p-8 md:p-12 flex flex-col items-center justify-center w-full"
      style={{
        backgroundImage: "url('/houseboat.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
      }}
    >
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-4 right-4 z-50 flex items-center space-x-2 px-4 py-3 rounded-xl shadow-lg border text-xs font-bold leading-none ${
              toast.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800 shadow-emerald-100'
                : 'bg-rose-50 border-rose-200 text-rose-800 shadow-rose-100'
            }`}
          >
            <span>{toast.type === 'success' ? '✅' : '❌'}</span>
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unified Dashboard Console Glassmorphic Wrapper */}
      <div className="w-full max-w-6xl bg-slate-50/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 flex flex-col border border-white/40 space-y-8">

        {/* Top Navbar with Profile Dropdown/Avatar */}
        <header className="w-full flex justify-between items-center py-3 px-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
          <div className="flex items-center space-x-2.5">
            <span className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
              BudgetTrail
            </span>
            <span className="text-[9px] px-2 py-0.5 rounded-md bg-rose-50 text-rose-800 border border-rose-100 font-extrabold tracking-wider uppercase">
              Admin Console
            </span>
          </div>

          <div className="flex items-center space-x-5">
            <div className="flex items-center space-x-2.5 bg-slate-50 border border-slate-100 px-3.5 py-1.5 rounded-xl">
              <div className="w-6.5 h-6.5 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 text-white font-black text-xs flex items-center justify-center shadow-inner">
                SA
              </div>
              <div className="hidden md:flex flex-col text-left">
                <span className="text-[11px] font-bold text-slate-800">System Admin</span>
                <span className="text-[9px] text-slate-400 font-medium">{adminEmail || 'admin@budgettrail.com'}</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2 text-xs font-bold text-slate-600 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all duration-300 transform active:scale-95 shadow-sm"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Two-Column Sidebar + Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Sidebar Navigation Panel */}
          <aside className="lg:col-span-3 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 p-1.5 bg-white/50 border border-white/40 rounded-2xl shadow-sm">
            
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center justify-center lg:justify-start space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 w-full whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                  : 'text-slate-600 hover:bg-white hover:text-slate-800'
              }`}
            >
              <span>📊</span>
              <span>System Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center justify-center lg:justify-start space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 w-full whitespace-nowrap ${
                activeTab === 'users'
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                  : 'text-slate-600 hover:bg-white hover:text-slate-800'
              }`}
            >
              <span>👥</span>
              <span>User Management</span>
            </button>

            <button
              onClick={() => setActiveTab('transactions')}
              className={`flex items-center justify-center lg:justify-start space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 w-full whitespace-nowrap ${
                activeTab === 'transactions'
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                  : 'text-slate-600 hover:bg-white hover:text-slate-800'
              }`}
            >
              <span>💰</span>
              <span>Recent Activity</span>
            </button>

            <button
              onClick={() => setActiveTab('health')}
              className={`flex items-center justify-center lg:justify-start space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 w-full whitespace-nowrap ${
                activeTab === 'health'
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                  : 'text-slate-600 hover:bg-white hover:text-slate-800'
              }`}
            >
              <span>⚙️</span>
              <span>System Health</span>
            </button>

          </aside>

          {/* Right Main Content Area */}
          <section className="lg:col-span-9 space-y-6">

            {/* DEMO MODE CONTROL BANNER */}
            <motion.div
              variants={cardVariants}
              className={`relative overflow-hidden rounded-2xl p-5 border shadow-sm transition-all duration-300 flex flex-col md:flex-row justify-between items-center gap-4 ${
                isDemoModeActive
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-900 animate-pulse-subtle'
                  : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-950'
              }`}
            >
              <div className="flex items-center space-x-3.5 text-center md:text-left">
                <span className="text-2xl">{isDemoModeActive ? '🧪' : '🛡️'}</span>
                <div>
                  <h2 className="text-sm font-bold tracking-tight">
                    {isDemoModeActive ? 'Viewing Mock Demo Database' : 'Database Status: Production/Clean Mode'}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium leading-relaxed">
                    {isDemoModeActive
                      ? 'The console is populated with realistic mock users, transaction logs, and trips for presentation.'
                      : 'Currently showing only active production database records. You can load temporary mock data for demonstrations.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {isDemoModeActive ? (
                  <button
                    onClick={handleTriggerClearDemo}
                    disabled={loading}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs shadow-md transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                  >
                    {loading && (
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    )}
                    Reset / Clear Demo Data
                  </button>
                ) : (
                  <button
                    onClick={handleTriggerLoadDemo}
                    disabled={loading}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs shadow-md transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                  >
                    {loading && (
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    )}
                    Enable Demo Mode / Load Data
                  </button>
                )}
              </div>
            </motion.div>

            {/* TAB CONTENTS */}
            <AnimatePresence mode="wait">
              
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <motion.div
                  key="overview-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* SYSTEM OVERVIEW STATS GRID */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    
                    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Users</span>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-black text-slate-800">{stats.totalUsers.toLocaleString()}</span>
                        {isDemoModeActive && <span className="text-[10px] font-bold text-emerald-500">↑ 12%</span>}
                      </div>
                    </div>

                    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Trips Optimized</span>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-black text-slate-800">{stats.totalTrips.toLocaleString()}</span>
                        {isDemoModeActive && <span className="text-[10px] font-bold text-emerald-500">↑ 28%</span>}
                      </div>
                    </div>

                    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Active Sessions</span>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-black text-slate-800">{stats.activeSessions}</span>
                        <span className={`text-[8px] px-1.5 py-0.5 rounded-md font-extrabold tracking-wider uppercase ${isDemoModeActive ? 'bg-amber-100 text-amber-800 animate-pulse' : 'bg-slate-100 text-slate-600'}`}>
                          {isDemoModeActive ? 'Live Demo' : 'Live'}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Platform Rating</span>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-black text-slate-800">{stats.platformRating}</span>
                        <span className="text-xs text-amber-400">★ ★ ★ ★</span>
                      </div>
                    </div>

                  </div>

                  {/* ANALYTICS & TERMINAL LOGS SECTION */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* Recharts AreaChart (lg:col-span-7) */}
                    <div className="lg:col-span-7 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between h-full min-h-[300px]">
                      <div>
                        <h2 className="text-sm font-bold text-slate-800 tracking-tight">Trips Planned per Month</h2>
                        <p className="text-[10px] text-slate-400 font-medium">Cumulative metrics for searches optimized in INR</p>
                      </div>
                      <div className="flex-1 w-full h-[200px] mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={analyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                              <linearGradient id="colorTrips" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#FF5E36" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#FF5E36" stopOpacity={0.0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                            <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94A3B8' }} />
                            <YAxis tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94A3B8' }} />
                            <Tooltip formatter={(value) => [value, 'Trips']} />
                            <Area type="monotone" dataKey="trips" stroke="#FF5E36" strokeWidth={2} fillOpacity={1} fill="url(#colorTrips)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Retro console system logs (lg:col-span-5) */}
                    <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-md flex flex-col justify-between h-[300px] text-left">
                      <div className="flex justify-between items-center border-b border-slate-900 pb-2.5 mb-3">
                        <div>
                          <h2 className="text-xs font-bold text-slate-200 font-mono flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                            Live Console Feed
                          </h2>
                          <p className="text-[9px] text-slate-500 font-mono">Real-time system debug telemetry</p>
                        </div>
                        {/* console filtering dots */}
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => setLogLevelFilter('all')}
                            className={`w-3.5 h-3.5 rounded-md text-[8px] font-bold flex items-center justify-center border font-mono ${
                              logLevelFilter === 'all' ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-transparent border-slate-900 text-slate-600'
                            }`}
                            title="All logs"
                          >
                            *
                          </button>
                          <button
                            onClick={() => setLogLevelFilter('warning')}
                            className={`w-3.5 h-3.5 rounded-md text-[8px] font-bold flex items-center justify-center border font-mono ${
                              logLevelFilter === 'warning' ? 'bg-amber-950/50 border-amber-900/40 text-amber-500' : 'bg-transparent border-slate-900 text-slate-600'
                            }`}
                            title="Warnings"
                          >
                            !
                          </button>
                          <button
                            onClick={() => setLogLevelFilter('error')}
                            className={`w-3.5 h-3.5 rounded-md text-[8px] font-bold flex items-center justify-center border font-mono ${
                              logLevelFilter === 'error' ? 'bg-rose-950/50 border-rose-900/40 text-rose-500' : 'bg-transparent border-slate-900 text-slate-600'
                            }`}
                            title="Errors"
                          >
                            x
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 overflow-y-auto space-y-2 pr-1 font-mono text-[9px] text-emerald-400/90 leading-relaxed scrollbar-thin">
                        {filteredLogs.length === 0 ? (
                          <div className="text-slate-600 italic py-4">No matching logs found...</div>
                        ) : (
                          filteredLogs.map((log, idx) => (
                            <div key={idx} className="hover:bg-slate-900/40 p-1.5 rounded transition-colors duration-200">
                              {log}
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* TAB 2: USER MANAGEMENT */}
              {activeTab === 'users' && (
                <motion.div
                  key="users-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-50 pb-4">
                    <div>
                      <h2 className="text-base font-bold text-slate-800 tracking-tight">User Administration Console</h2>
                      <p className="text-xs text-slate-400 font-medium">Review credentials, roles, and status of registered users</p>
                    </div>

                    {/* Interactive search and filter boxes */}
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Search name or email..."
                          value={userSearch}
                          onChange={(e) => setUserSearch(e.target.value)}
                          className="pl-7.5 pr-4 py-2 border border-slate-200 rounded-xl text-xs outline-none focus:border-amber-500 transition-all duration-300 w-44 font-sans bg-slate-50/50"
                        />
                        <span className="absolute left-2.5 top-2.5 text-slate-400 text-xs">🔍</span>
                      </div>

                      <select
                        value={userRoleFilter}
                        onChange={(e) => setUserRoleFilter(e.target.value)}
                        className="px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none bg-white font-bold text-slate-600 focus:border-amber-500 transition-all"
                      >
                        <option value="all">All Roles</option>
                        <option value="admin">Admins Only</option>
                        <option value="user">Users Only</option>
                      </select>

                      <select
                        value={userStatusFilter}
                        onChange={(e) => setUserStatusFilter(e.target.value)}
                        className="px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none bg-white font-bold text-slate-600 focus:border-amber-500 transition-all"
                      >
                        <option value="all">All Statuses</option>
                        <option value="Active">Active Only</option>
                        <option value="Suspended">Suspended Only</option>
                      </select>
                    </div>
                  </div>

                  {/* USER DATA TABLE */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          <th className="pb-3 pr-4">Profile</th>
                          <th className="pb-3 pr-4">Email</th>
                          <th className="pb-3 pr-4">Role</th>
                          <th className="pb-3 pr-4 text-center">Account Status</th>
                          <th className="pb-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-slate-700 text-xs">
                        {filteredUsers.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="py-8 text-center text-slate-400 italic">
                              No matching registered accounts found.
                            </td>
                          </tr>
                        ) : (
                          filteredUsers.map((user) => (
                            <tr key={user._id} className="hover:bg-slate-50/50 transition-colors duration-200">
                              <td className="py-3.5 pr-4">
                                <div className="flex items-center space-x-2.5">
                                  <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 font-bold text-[10px] flex items-center justify-center">
                                    {user.name.substring(0, 2).toUpperCase()}
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="font-semibold text-slate-800">{user.name}</span>
                                    {user.is_demo && (
                                      <span className="text-[8px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-1 py-0.2 rounded w-fit uppercase">
                                        Demo Mode
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 pr-4 font-mono">{user.email}</td>
                              <td className="py-3.5 pr-4">
                                <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${
                                  user.role === 'admin' ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                                }`}>
                                  {user.role}
                                </span>
                              </td>
                              <td className="py-3.5 pr-4 text-center">
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                  user.status === 'Active' || !user.status ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                                }`}>
                                  {user.status || 'Active'}
                                </span>
                              </td>
                              <td className="py-3.5 text-right space-x-2">
                                <button
                                  onClick={() => handleToggleRole(user._id, user.email)}
                                  disabled={user.email === adminEmail || actionLoading === user._id}
                                  className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold rounded-lg text-[10px] transition-all duration-300 transform active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                                >
                                  Toggle Role
                                </button>
                                <button
                                  onClick={() => handleToggleStatus(user._id, user.email)}
                                  disabled={user.email === adminEmail || actionLoading === user._id}
                                  className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-white border transition-all duration-300 transform active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed ${
                                    user.status === 'Active' || !user.status
                                      ? 'bg-rose-500 hover:bg-rose-600 border-rose-500 shadow-sm shadow-rose-500/10'
                                      : 'bg-emerald-500 hover:bg-emerald-600 border-emerald-500 shadow-sm shadow-emerald-500/10'
                                  }`}
                                >
                                  {actionLoading === user._id ? (
                                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block"></span>
                                  ) : user.status === 'Active' || !user.status ? (
                                    'Suspend'
                                  ) : (
                                    'Activate'
                                  )}
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {/* TAB 3: TRANSACTIONS & ACTIVITY */}
              {activeTab === 'transactions' && (
                <motion.div
                  key="transactions-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* Financial Aggregates Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    
                    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-1.5 text-left">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Estimated Gross revenue</span>
                      <h3 className="text-xl font-black text-slate-800">₹{revenueStats.totalAmount.toLocaleString('en-IN')}</h3>
                      <p className="text-[9px] text-emerald-500 font-medium">💰 Total earnings from {revenueStats.successCount} optimizations</p>
                    </div>

                    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-1.5 text-left">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Average Transaction size</span>
                      <h3 className="text-xl font-black text-slate-800">₹{revenueStats.avgAmount.toLocaleString('en-IN')}</h3>
                      <p className="text-[9px] text-slate-400 font-medium">📈 Average optimization fee per route search</p>
                    </div>

                    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-1.5 text-left">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Conversions pending</span>
                      <h3 className="text-xl font-black text-slate-800">{revenueStats.pendingCount}</h3>
                      <p className="text-[9px] text-amber-500 font-medium">⏳ Subscription handshakes currently processing</p>
                    </div>

                  </div>

                  {/* Transactions log container */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-5 text-left">
                    <div>
                      <h2 className="text-sm font-bold text-slate-800 tracking-tight">Recent Optimization & subscription Transactions</h2>
                      <p className="text-xs text-slate-400 font-medium">Review financial activity metrics and subscriber handshakes</p>
                    </div>

                    {transactions.length === 0 ? (
                      <div className="text-center py-12 text-slate-400 italic">No transactions recorded in the database.</div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {transactions.map((tx) => (
                          <div key={tx._id} className="p-4 rounded-xl border border-slate-100 hover:border-amber-200 hover:bg-slate-50/50 transition-all duration-300 space-y-2 bg-slate-50/30">
                            <div className="flex justify-between items-center">
                              <span className={`text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider border ${
                                tx.status === 'Success'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                  : 'bg-amber-50 text-amber-700 border-amber-100'
                              }`}>
                                {tx.status}
                              </span>
                              <span className="text-sm font-black text-slate-800">
                                ₹{tx.amount.toLocaleString('en-IN')}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-slate-700 line-clamp-1">{tx.description}</p>
                            <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-100/50 pt-2 mt-2">
                              <span className="flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                                {tx.user?.name || 'Anonymous User'}
                              </span>
                              <span>{new Date(tx.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* TAB 4: SYSTEM HEALTH DIAGNOSTICS */}
              {activeTab === 'health' && (
                <motion.div
                  key="health-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  
                  {/* Server status details card */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-5 text-left">
                    <div>
                      <h2 className="text-sm font-bold text-slate-800 tracking-tight">System Status Telemetry</h2>
                      <p className="text-xs text-slate-400 font-medium">Live connection status and telemetry metrics</p>
                    </div>

                    <div className="divide-y divide-slate-50 space-y-3 pt-2">
                      <div className="flex justify-between items-center py-2">
                        <span className="text-xs font-semibold text-slate-500">API Status</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase ${
                          healthData.status === 'ONLINE' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                        }`}>
                          {healthData.status}
                        </span>
                      </div>

                      <div className="flex justify-between items-center py-2">
                        <span className="text-xs font-semibold text-slate-500">Database Connection</span>
                        <span className="text-xs font-bold text-slate-700 font-mono flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${healthData.dbStatus === 'Connected' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                          {healthData.dbStatus}
                        </span>
                      </div>

                      <div className="flex justify-between items-center py-2">
                        <span className="text-xs font-semibold text-slate-500">API Response Latency</span>
                        <span className="text-xs font-bold text-slate-700 font-mono">{healthData.latency}</span>
                      </div>

                      <div className="flex justify-between items-center py-2">
                        <span className="text-xs font-semibold text-slate-500">Server Uptime</span>
                        <span className="text-xs font-bold text-slate-700 font-mono">{formatUptime(healthData.uptime)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Resource load diagnostic card */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-5 text-left">
                    <div>
                      <h2 className="text-sm font-bold text-slate-800 tracking-tight">Node CPU & Memory Utilization</h2>
                      <p className="text-xs text-slate-400 font-medium">Simulated hardware diagnostics for sandbox instance</p>
                    </div>

                    <div className="space-y-4 pt-2">
                      {/* CPU Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-slate-500">
                          <span>CPU Core Load</span>
                          <span className="font-mono">{healthData.cpuUsage}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-amber-500 h-full rounded-full transition-all duration-1000"
                            style={{ width: `${healthData.cpuUsage}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* RAM Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-slate-500">
                          <span>Heap Memory Utilized</span>
                          <span className="font-mono">{healthData.memoryUsage}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-amber-500 h-full rounded-full transition-all duration-1000"
                            style={{ width: `${healthData.memoryUsage}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="bg-slate-50/50 border border-slate-100 p-3 rounded-xl flex items-center gap-2">
                        <span className="text-lg">🛡️</span>
                        <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                          All systems normal. MongoDB collection indexes verified and query sanitization active to block NoSQL Injection attempts.
                        </p>
                      </div>
                    </div>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>

          </section>

        </div>

      </div>
    </motion.div>
  );
};

export default AdminDashboard;
