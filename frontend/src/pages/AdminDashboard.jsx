import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { logoutUser } from '../api/authService';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);

  // Mock User Management state to allow interactive status/role changes
  const [users, setUsers] = useState([
    { id: '1', name: 'System Admin', email: 'admin@budgettrail.com', role: 'admin', status: 'Active' },
    { id: '2', name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', role: 'user', status: 'Active' },
    { id: '3', name: 'Priya Patel', email: 'priya.patel@yahoo.com', role: 'user', status: 'Active' },
    { id: '4', name: 'Amit Verma', email: 'verma.amit@outlook.com', role: 'user', status: 'Suspended' },
    { id: '5', name: 'Neha Gupta', email: 'neha.gupta@gmail.com', role: 'user', status: 'Active' },
  ]);

  // Simulated server logs feed state
  const [logs, setLogs] = useState([
    '⚡ [15:30:12] User registration successful for neha.gupta@gmail.com',
    '🔄 [15:32:45] Optimization engine executed successfully for BOM-UDZ (INR: 12,000)',
    '🔒 [15:35:01] JWT Token verified successfully for protected route saveTrip',
    '⚡ [15:38:19] User logged in: rahul.sharma@gmail.com',
    '🔄 [15:40:02] Optimization engine executed successfully for DEL-JAI (INR: 18,500)',
  ]);

  // Analytics graph dataset
  const analyticsData = [
    { month: 'Jan', trips: 450 },
    { month: 'Feb', trips: 980 },
    { month: 'Mar', trips: 1850 },
    { month: 'Apr', trips: 3400 },
    { month: 'May', trips: 5900 },
    { month: 'Jun', trips: 8421 },
  ];

  // Verify Role on Mount
  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role === 'admin') {
      setIsAdminUser(true);
    }
    setCheckingRole(false);
  }, []);

  // Simulate incoming real-time server logs
  useEffect(() => {
    if (!isAdminUser) return;
    const interval = setInterval(() => {
      const cities = ['CCU', 'MAA', 'BLR', 'GOI', 'COK', 'HYD'];
      const randomCity1 = cities[Math.floor(Math.random() * cities.length)];
      const randomCity2 = cities[Math.floor(Math.random() * cities.length)];
      const randomBudget = Math.floor(Math.random() * 20 + 5) * 1000;
      const timestamp = new Date().toLocaleTimeString();
      
      const newLog = `🔄 [${timestamp}] Optimization engine executed successfully for ${randomCity1}-${randomCity2} (INR: ${randomBudget.toLocaleString('en-IN')})`;
      
      setLogs((prev) => [newLog, ...prev.slice(0, 9)]); // Keep last 10 logs
    }, 8000);

    return () => clearInterval(interval);
  }, [isAdminUser]);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  // Interactive user role alteration handler
  const toggleRole = (userId) => {
    setUsers((prev) =>
      prev.map((user) => {
        if (user.id === userId) {
          const newRole = user.role === 'admin' ? 'user' : 'admin';
          // Avoid locks on the primary test admin account
          if (user.email === 'admin@budgettrail.com') return user;
          return { ...user, role: newRole };
        }
        return user;
      })
    );
  };

  // Interactive user block/unblock status toggle handler
  const toggleStatus = (userId) => {
    setUsers((prev) =>
      prev.map((user) => {
        if (user.id === userId) {
          const newStatus = user.status === 'Active' ? 'Suspended' : 'Active';
          if (user.email === 'admin@budgettrail.com') return user;
          return { ...user, status: newStatus };
        }
        return user;
      })
    );
  };

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90 } },
  };

  if (checkingRole) {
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
      className="min-h-screen bg-slate-50/50 p-4 sm:p-8 flex flex-col items-center"
    >
      
      {/* Header Admin Navbar */}
      <header className="w-full max-w-6xl flex justify-between items-center py-4 px-6 bg-white border border-slate-100 rounded-2xl shadow-sm mb-8">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
            BudgetTrail
          </span>
          <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-red-100 text-red-800 font-extrabold tracking-wider uppercase">
            Admin Console
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="hidden sm:inline text-xs font-bold text-slate-500">Welcome, System Admin</span>
          <button
            onClick={handleLogout}
            className="px-4.5 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all duration-300 transform active:scale-95 hover:text-slate-800"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="w-full max-w-6xl space-y-8">

        {/* 1. SYSTEM OVERVIEW STATS GRID */}
        <motion.div variants={cardVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Users</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-800">1,248</span>
              <span className="text-xs font-bold text-emerald-500">↑ 12%</span>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Trips Optimized</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-800">8,421</span>
              <span className="text-xs font-bold text-emerald-500">↑ 28%</span>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Active Sessions</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-800">142</span>
              <span className="text-xs font-bold text-amber-500">Live</span>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Platform Rating</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-800">4.8 / 5.0</span>
              <span className="text-xs font-bold text-amber-400">★ ★ ★ ★</span>
            </div>
          </div>

        </motion.div>

        {/* 2. ANALYTICS & LOGS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Recharts AreaChart (lg:col-span-8) */}
          <motion.div variants={cardVariants} className="lg:col-span-8 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between h-full min-h-[350px]">
            <div>
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">Trips Planned per Month</h2>
              <p className="text-xs text-slate-400 font-medium">Cumulative metrics for domestic searches optimized in INR</p>
            </div>
            <div className="flex-1 w-full h-[240px] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorTrips" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF5E36" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#FF5E36" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94A3B8' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94A3B8' }} />
                  <Tooltip formatter={(value) => [value, 'Trips']} />
                  <Area type="monotone" dataKey="trips" stroke="#FF5E36" strokeWidth={2.5} fillOpacity={1} fill="url(#colorTrips)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* System logs feed (lg:col-span-4) */}
          <motion.div variants={cardVariants} className="lg:col-span-4 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between h-full max-h-[350px]">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">Live System Logs</h2>
              <p className="text-xs text-slate-400 font-medium">Real-time backend event pipeline</p>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 font-mono text-[10px] sm:text-xs text-slate-500 leading-tight">
              {logs.map((log, idx) => (
                <div key={idx} className="p-2 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100/50 transition-all duration-300">
                  {log}
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* 3. USER MANAGEMENT TABLE */}
        <motion.div variants={cardVariants} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">User Management Controls</h2>
            <p className="text-xs text-slate-400 font-medium">List of registered accounts with RBAC privilege settings</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Email</th>
                  <th className="pb-3 pr-4">Role</th>
                  <th className="pb-3 pr-4 text-center">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-700 text-sm">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition-colors duration-200">
                    <td className="py-4 pr-4 font-semibold text-slate-800">{user.name}</td>
                    <td className="py-4 pr-4">{user.email}</td>
                    <td className="py-4 pr-4">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        user.role === 'admin' ? 'bg-red-50 text-red-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 pr-4 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        user.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 text-right space-x-2">
                      <button
                        onClick={() => toggleRole(user.id)}
                        disabled={user.email === 'admin@budgettrail.com'}
                        className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs transition-all duration-300 transform active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Change Role
                      </button>
                      <button
                        onClick={() => toggleStatus(user.id)}
                        disabled={user.email === 'admin@budgettrail.com'}
                        className={`px-3 py-1 rounded-lg text-xs font-bold text-white transition-all duration-300 transform active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed ${
                          user.status === 'Active'
                            ? 'bg-rose-500 hover:bg-rose-600 shadow-md shadow-rose-500/10'
                            : 'bg-emerald-500 hover:bg-emerald-600 shadow-md shadow-emerald-500/10'
                        }`}
                      >
                        {user.status === 'Active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

      </main>
    </motion.div>
  );
};

export default AdminDashboard;
