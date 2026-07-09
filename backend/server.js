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
app.use(helmet.hidePoweredBy());

// 2. CORS Configuration
const allowedOrigins = [
  'http://localhost:5173', // Local frontend
  process.env.FRONTEND_URL, // Production frontend
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests from Postman or server-to-server requests
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// 3. Body Parser with strict size limits
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// 4. Sanitize user input to prevent NoSQL Injection
app.use(mongoSanitize());

// 5. Apply Rate Limiting
app.use('/api/auth', authLimiter);
app.use('/api', generalLimiter);

// Authentication Routes
app.use('/api/auth', authRoutes);

// Trip Routes
app.use('/api/trips', tripRoutes);

// Admin Routes
app.use('/api/admin', adminRoutes);

// Helper function to map mongoose readyState values
const getDBStatus = (stateNum) => {
  const states = {
    0: 'Disconnected',
    1: 'Connected',
    2: 'Connecting',
    3: 'Disconnecting',
  };
  return states[stateNum] || 'Unknown';
};

// Health Check Endpoint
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

// Root Route
app.get('/', (req, res) => {
  res.send('Welcome to BudgetTrail API. Use /api/health to check server status.');
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(`💥 Error: ${err.message}`);

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📡 Health check available at /api/health`);
});