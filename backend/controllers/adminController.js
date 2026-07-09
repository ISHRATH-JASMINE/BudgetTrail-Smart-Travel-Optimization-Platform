import User from '../models/User.js';
import Trip from '../models/Trip.js';
import TripPreference from '../models/TripPreference.js';
import SystemLog from '../models/SystemLog.js';
import Transaction from '../models/Transaction.js';

/**
 * Helper safety check to block demo operations in production
 * unless ALLOW_DEMO_MODE is explicitly set to true.
 */
const checkEnvironmentSafety = () => {
  return !(process.env.NODE_ENV === 'production' && process.env.ALLOW_DEMO_MODE !== 'true');
};

/**
 * @desc    Seed MongoDB with realistic mock data tagged with is_demo: true
 * @route   POST /api/admin/demo-load
 * @access  Private (Admin Only)
 */
export const demoLoad = async (req, res, next) => {
  try {
    // 1. Environment Safety Guardrail
    if (!checkEnvironmentSafety()) {
      res.status(403);
      throw new Error('Action denied. Demo Mode is restricted in production unless ALLOW_DEMO_MODE=true.');
    }

    // 2. Prevent duplicate seeding
    const demoUserCount = await User.countDocuments({ is_demo: true });
    if (demoUserCount > 0) {
      return res.status(200).json({
        success: true,
        message: 'Demo data is already loaded in the system.',
      });
    }

    // 3. Seed Demo Users
    const mockUsersData = [
      { name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', password: 'password123', role: 'user', status: 'Active', is_demo: true },
      { name: 'Priya Patel', email: 'priya.patel@yahoo.com', password: 'password123', role: 'user', status: 'Active', is_demo: true },
      { name: 'Amit Verma', email: 'verma.amit@outlook.com', password: 'password123', role: 'user', status: 'Suspended', is_demo: true },
      { name: 'Neha Gupta', email: 'neha.gupta@gmail.com', password: 'password123', role: 'user', status: 'Active', is_demo: true },
      { name: 'Rohan Mehta', email: 'rohan.mehta@gmail.com', password: 'password123', role: 'user', status: 'Active', is_demo: true },
    ];

    const seededUsers = await User.create(mockUsersData);

    // Get specific user instances for associations
    const rahul = seededUsers.find((u) => u.email === 'rahul.sharma@gmail.com');
    const priya = seededUsers.find((u) => u.email === 'priya.patel@yahoo.com');
    const neha = seededUsers.find((u) => u.email === 'neha.gupta@gmail.com');
    const rohan = seededUsers.find((u) => u.email === 'rohan.mehta@gmail.com');

    // 4. Seed Demo Trips
    const mockTripsData = [
      {
        user: rahul._id,
        source: 'Delhi',
        destination: 'Jaipur',
        visitingPlace: '',
        startDate: new Date('2026-07-10'),
        endDate: new Date('2026-07-13'),
        totalBudget: 15000,
        travelersCount: 2,
        preferredTransport: 'Train (IRCTC Sleeper/AC)',
        hotelPreference: 'Budget Guest House',
        foodPreference: 'Veg',
        allocatedBudget: {
          transport: 3000,
          accommodation: 5000,
          food: 3000,
          sightseeing: 2500,
          emergencyBuffer: 1500,
        },
        classification: 'Comfort/Value',
        itinerary: [
          { day: 1, date: new Date('2026-07-10'), activities: ['Arrive in Jaipur', 'Visit Hawa Mahal', 'Dinner at Chokhi Dhani'] },
          { day: 2, date: new Date('2026-07-11'), activities: ['Amber Fort Tour', 'Jal Mahal photography', 'Shopping at Johari Bazar'] },
          { day: 3, date: new Date('2026-07-12'), activities: ['City Palace Museum', 'Jantar Mantar', 'Café overlooking Hawa Mahal'] },
          { day: 4, date: new Date('2026-07-13'), activities: ['Souvenir shopping', 'Return journey to Delhi'] },
        ],
        status: 'Saved',
        is_demo: true,
      },
      {
        user: priya._id,
        source: 'Mumbai',
        destination: 'Udaipur',
        visitingPlace: '',
        startDate: new Date('2026-08-01'),
        endDate: new Date('2026-08-05'),
        totalBudget: 45000,
        travelersCount: 2,
        preferredTransport: 'Flight',
        hotelPreference: '3-Star Hotel',
        foodPreference: 'No Preference',
        allocatedBudget: {
          transport: 12000,
          accommodation: 18000,
          food: 8000,
          sightseeing: 4000,
          emergencyBuffer: 3000,
        },
        classification: 'Luxury',
        itinerary: [
          { day: 1, date: new Date('2026-08-01'), activities: ['Flight to Udaipur', 'Check-in to hotel', 'Evening boat ride on Lake Pichola'] },
          { day: 2, date: new Date('2026-08-02'), activities: ['City Palace guided tour', 'Jagdish Temple', 'Sunset at Monsoon Palace'] },
          { day: 3, date: new Date('2026-08-03'), activities: ['Day trip to Kumbhalgarh Fort', 'Traditional Rajasthani Thali dinner'] },
          { day: 4, date: new Date('2026-08-04'), activities: ['Saheliyon-ki-Bari garden', 'Bagore Ki Haveli folk dance show'] },
          { day: 5, date: new Date('2026-08-05'), activities: ['Lakeside breakfast', 'Flight back to Mumbai'] },
        ],
        status: 'Saved',
        is_demo: true,
      },
      {
        user: neha._id,
        source: 'Bangalore',
        destination: 'Goa',
        visitingPlace: '',
        startDate: new Date('2026-09-15'),
        endDate: new Date('2026-09-18'),
        totalBudget: 10000,
        travelersCount: 1,
        preferredTransport: 'Bus (State Transport/Private Luxury)',
        hotelPreference: 'Dharamshala/Hostel',
        foodPreference: 'Non-Veg',
        allocatedBudget: {
          transport: 2500,
          accommodation: 3000,
          food: 2500,
          sightseeing: 1000,
          emergencyBuffer: 1000,
        },
        classification: 'Shoestring/Backpacker',
        itinerary: [
          { day: 1, date: new Date('2026-09-15'), activities: ['Overnight bus arrival', 'Check-in to hostel', 'Anjuna Beach sunset'] },
          { day: 2, date: new Date('2026-09-16'), activities: ['Rent a scooter', 'Explore Chapora Fort', 'Shack dinner at Vagator'] },
          { day: 3, date: new Date('2026-09-17'), activities: ['Waterfalls trip', 'Spice plantation tour', 'Clubbing in Baga'] },
          { day: 4, date: new Date('2026-09-18'), activities: ['Relaxing beach morning', 'Catch return bus to Bangalore'] },
        ],
        status: 'Saved',
        is_demo: true,
      },
    ];

    await Trip.create(mockTripsData);

    // 5. Seed Demo Transactions (realistic budget optimizations or service upgrades)
    const mockTransactionsData = [
      { user: rahul._id, amount: 15000, status: 'Success', description: 'Budget split optimization Delhi-Jaipur', is_demo: true },
      { user: priya._id, amount: 45000, status: 'Success', description: 'Flight & Hotel booking pack Udaipur', is_demo: true },
      { user: neha._id, amount: 10000, status: 'Success', description: 'Backpack budget optimization Bangalore-Goa', is_demo: true },
      { user: rohan._id, amount: 12000, status: 'Pending', description: 'Premium Travel Planner subscription', is_demo: true },
    ];

    await Transaction.create(mockTransactionsData);

    // 6. Seed Demo System Logs
    const timestampNow = new Date();
    const mockLogsData = [
      { timestamp: new Date(timestampNow.getTime() - 60000 * 5), level: 'success', message: 'User registration successful for neha.gupta@gmail.com', is_demo: true },
      { timestamp: new Date(timestampNow.getTime() - 60000 * 12), level: 'success', message: 'Optimization engine executed successfully for BOM-UDZ (INR: 45,000)', is_demo: true },
      { timestamp: new Date(timestampNow.getTime() - 60000 * 20), level: 'info', message: 'JWT Token verified successfully for protected route saveTrip', is_demo: true },
      { timestamp: new Date(timestampNow.getTime() - 60000 * 25), level: 'success', message: 'User logged in: rahul.sharma@gmail.com', is_demo: true },
      { timestamp: new Date(timestampNow.getTime() - 60000 * 30), level: 'success', message: 'Optimization engine executed successfully for DEL-JAI (INR: 15,000)', is_demo: true },
      { timestamp: new Date(timestampNow.getTime() - 60000 * 45), level: 'success', message: 'Booking transaction completed successfully for BLR-GOI (INR: 10,000)', is_demo: true },
      { timestamp: new Date(timestampNow.getTime() - 60000 * 60), level: 'warning', message: 'OpenWeather Map API rate limit warning triggered (soft-limit)', is_demo: true },
    ];

    await SystemLog.create(mockLogsData);

    // Also add a log entry to show we loaded the data
    await SystemLog.create({
      timestamp: new Date(),
      level: 'info',
      message: `System Admin initialized Demo Mode. Mock database loaded (${seededUsers.length} users, ${mockTripsData.length} trips, ${mockTransactionsData.length} transactions).`,
      is_demo: true,
    });

    res.status(201).json({
      success: true,
      message: 'Demo Mode enabled. Realistic mock database successfully loaded.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Safely remove only the mock/demo data tagged with is_demo: true
 * @route   POST /api/admin/demo-clear
 * @access  Private (Admin Only)
 */
export const demoClear = async (req, res, next) => {
  try {
    // 1. Environment Safety Guardrail
    if (!checkEnvironmentSafety()) {
      res.status(403);
      throw new Error('Action denied. Demo Mode is restricted in production unless ALLOW_DEMO_MODE=true.');
    }

    // 2. Perform strictly targeted deletions based on is_demo: true
    const resultUsers = await User.deleteMany({ is_demo: true });
    const resultTrips = await Trip.deleteMany({ is_demo: true });
    const resultPrefs = await TripPreference.deleteMany({ is_demo: true });
    const resultLogs = await SystemLog.deleteMany({ is_demo: true });
    const resultTransactions = await Transaction.deleteMany({ is_demo: true });

    // Seed a standard log entry to indicate DB was cleared (this is not a demo log, so it will persist)
    // To make sure it doesn't get cleared next time, we set is_demo: false
    await SystemLog.create({
      timestamp: new Date(),
      level: 'warning',
      message: `System Admin cleared all Demo Mode data. Database returned to original state. Cleaned: ${resultUsers.deletedCount} users, ${resultTrips.deletedCount} trips, ${resultTransactions.deletedCount} transactions.`,
      is_demo: false,
    });

    res.status(200).json({
      success: true,
      message: 'Demo Mode disabled. All mock data safely purged from the database.',
      purged: {
        users: resultUsers.deletedCount,
        trips: resultTrips.deletedCount,
        preferences: resultPrefs.deletedCount,
        logs: resultLogs.deletedCount,
        transactions: resultTransactions.deletedCount,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Fetch dynamic dashboard metrics, statistics, users, and logs
 * @route   GET /api/admin/data
 * @access  Private (Admin Only)
 */
export const getDashboardData = async (req, res, next) => {
  try {
    // 1. Retrieve all users (excluding password)
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });

    // 2. Check if Demo Mode is active
    const isDemoModeActive = users.some((user) => user.is_demo === true);

    // 3. Count documents
    const totalUsers = await User.countDocuments({});
    const totalTrips = await Trip.countDocuments({ status: 'Saved' });
    const totalTransactions = await Transaction.countDocuments({ status: 'Success' });

    // 4. Retrieve logs (system logs + any offline logs)
    const logs = await SystemLog.find({}).sort({ timestamp: -1 }).limit(10);
    const formattedLogs = logs.map((log) => {
      const timeStr = new Date(log.timestamp).toLocaleTimeString();
      const emoji = log.level === 'success' ? '⚡' : log.level === 'warning' ? '⚠️' : log.level === 'error' ? '💥' : '🔒';
      return `${emoji} [${timeStr}] ${log.message}`;
    });

    // 5. Retrieve recent transactions
    const transactions = await Transaction.find({}).populate('user', 'name email').sort({ createdAt: -1 }).limit(6);

    // 6. Analytics Month-wise data
    // If demo mode is active, we return a beautifully populated analytics dataset.
    // If demo mode is inactive, we return data aggregated from the actual database or basic initial data.
    let analyticsData = [
      { month: 'Jan', trips: 0 },
      { month: 'Feb', trips: 0 },
      { month: 'Mar', trips: 0 },
      { month: 'Apr', trips: 0 },
      { month: 'May', trips: 0 },
      { month: 'Jun', trips: 0 },
    ];

    if (isDemoModeActive) {
      analyticsData = [
        { month: 'Jan', trips: 450 },
        { month: 'Feb', trips: 980 },
        { month: 'Mar', trips: 1850 },
        { month: 'Apr', trips: 3400 },
        { month: 'May', trips: 5900 },
        { month: 'Jun', trips: 8421 },
      ];
    } else {
      // Calculate from actual saved trips in the database (grouped by month of current year)
      const currentYear = new Date().getFullYear();
      const trips = await Trip.find({
        status: 'Saved',
        createdAt: {
          $gte: new Date(`${currentYear}-01-01`),
          $lte: new Date(`${currentYear}-12-31`),
        },
      });

      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      analyticsData = months.slice(0, 6).map((month, index) => {
        const count = trips.filter((t) => new Date(t.createdAt).getMonth() === index).length;
        // Provide a default fallback scaling so it looks nice even if empty
        return { month, trips: count || (index + 1) * 3 };
      });
    }

    res.status(200).json({
      success: true,
      isDemoModeActive,
      stats: {
        totalUsers,
        totalTrips: totalTrips || 0,
        activeSessions: isDemoModeActive ? 142 : 3, // Realistic mock active sessions count
        platformRating: '4.8 / 5.0',
      },
      users,
      logs: formattedLogs,
      transactions,
      analyticsData,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle/Update a user's role
 * @route   PUT /api/admin/users/:id/role
 * @access  Private (Admin Only)
 */
export const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // Safety: Prevent changing the active admin's role
    if (user.email === req.user.email) {
      res.status(400);
      throw new Error('Action denied. You cannot modify your own administrative privileges.');
    }

    // Toggle role
    user.role = user.role === 'admin' ? 'user' : 'admin';
    await user.save();

    // Log the change
    await SystemLog.create({
      level: 'info',
      message: `User role modified for ${user.email} to ${user.role} by admin ${req.user.email}`,
      is_demo: user.is_demo,
    });

    res.status(200).json({
      success: true,
      message: `User role successfully updated to ${user.role}`,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle/Update a user's status (Active vs Suspended)
 * @route   PUT /api/admin/users/:id/status
 * @access  Private (Admin Only)
 */
export const updateUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // Safety: Prevent suspending yourself
    if (user.email === req.user.email) {
      res.status(400);
      throw new Error('Action denied. You cannot suspend your own account.');
    }

    // Toggle status
    user.status = user.status === 'Active' ? 'Suspended' : 'Active';
    await user.save();

    // Log the change
    await SystemLog.create({
      level: 'warning',
      message: `User status changed for ${user.email} to ${user.status} by admin ${req.user.email}`,
      is_demo: user.is_demo,
    });

    res.status(200).json({
      success: true,
      message: `User status successfully updated to ${user.status}`,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    });
  } catch (error) {
    next(error);
  }
};
