import mongoose from 'mongoose';
import seedAdmin from './seedAdmin.js';

/**
 * Connects to MongoDB database using Mongoose.
 * Incorporates connection event listeners for robustness in production.
 */
const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    console.error('❌ Error: MONGO_URI environment variable is not defined in backend .env');
    process.exit(1);
  }

  // Setup connection event listeners
  mongoose.connection.on('connected', () => {
    console.log('💚 MongoDB successfully connected');
  });

  mongoose.connection.on('error', (err) => {
    console.error(`❌ MongoDB connection error: ${err.message}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('⚠️ MongoDB connection disconnected. Attempting to reconnect...');
  });

  const connectWithRetry = async () => {
    try {
      const conn = await mongoose.connect(mongoURI);
      console.log(`🚀 MongoDB Connected to host: ${conn.connection.host}`);
      // Seed default system admin user
      await seedAdmin();
    } catch (error) {
      console.error(`❌ Failed to establish initial MongoDB connection: ${error.message}`);
      console.log('⏳ Retrying MongoDB connection in 5 seconds...');
      setTimeout(connectWithRetry, 5000);
    }
  };

  // Attempt initial connection (non-blocking retry in background if it fails)
  connectWithRetry();
};

export default connectDB;
