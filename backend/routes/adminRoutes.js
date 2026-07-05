import express from 'express';
import {
  demoLoad,
  demoClear,
  getDashboardData,
  updateUserRole,
  updateUserStatus,
} from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Apply auth protection & admin restriction to all administrative routes
router.use(protect);
router.use(isAdmin);

// Endpoints
router.post('/demo-load', demoLoad);
router.post('/demo-clear', demoClear);
router.get('/data', getDashboardData);
router.put('/users/:id/role', updateUserRole);
router.put('/users/:id/status', updateUserStatus);

export default router;
