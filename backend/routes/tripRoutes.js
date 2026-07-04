import express from 'express';
import {
  createTripDraft,
  saveTrip,
  getUserTrips,
} from '../controllers/tripController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateTripOptimization } from '../middleware/validateInput.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public route to generate budget draft splits (calculator tool)
router.post('/optimize', validateTripOptimization, createTripDraft);

// Protected routes to store and retrieve personal trips in database
router.post('/save', protect, saveTrip);
router.get('/', protect, getUserTrips);

export default router;
