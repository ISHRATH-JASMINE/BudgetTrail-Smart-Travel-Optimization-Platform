import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import { generalLimiter, authLimiter } from './middleware/rateLimiter.js';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import tripRoutes from './routes/tripRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

// Load backend environment configurations
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Strict Security Headers using Helmet
app.use(helmet());
app.use(helmet.hidePoweredBy()); // Explicitly disable X-Powered-By header

// 2. CORS configuration with support for cookies/credentials and dynamic origins
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions));

// 3. Body parser with strict size limits to prevent payload-based Denial of Service (DoS)
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// 4. Sanitize user input to mitigate NoSQL Injection (stripping keys starting with $ or containing .)
app.use(mongoSanitize());

// 5. Apply Rate Limiting
// Strict auth limit to block Brute-Force attempts
app.use('/api/auth', authLimiter);
// General limit to protect APIs
app.use('/api', generalLimiter);

// Authentication Routes
app.use('/api/auth', authRoutes);

// Trip & Optimization Routes
app.use('/api/trips', tripRoutes);

// Admin Control Console Routes
app.use('/api/admin', adminRoutes);

// Helper function to map mongoose readyState connection status numbers to strings
const getDBStatus = (stateNum) => {
  const states = {
    0: 'Disconnected',
    1: 'Connected',
    2: 'Connecting',
    3: 'Disconnecting',
  };
  return states[stateNum] || 'Unknown';
};

// 5. API Health Check Endpoint (Includes Database Connectivity details)
app.get('/api/health', (req, res) => {
  const dbState = mongoose.connection.readyState;
  
  res.status(200).json({
    status: 'UP',
    message: 'BudgetTrail API is running smoothly',
    database: {
      status: getDBStatus(dbState),
      code: dbState,
    },
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Root fallback route
app.get('/', (req, res) => {
  res.send('Welcome to BudgetTrail API. Use /api/health to check server status.');
});

// 6. Global Error Handling Middleware (Catches and sanitizes unhandled exceptions)
app.use((err, req, res, next) => {
  console.error(`💥 Error: ${err.message}`);
  
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    // Hide details in production environment
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`Health check available at http://localhost:${PORT}/api/health`);
});
