import express from 'express';
import { 
  getOrders, getOrderStats, deliverOrder, 
  getUsers, deleteUser, 
  getBestSellers
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Tất cả routes đều yêu cầu đăng nhập (protect) và phải là admin
router.route('/orders')
  .get(protect, admin, getOrders);

router.route('/orders/stats')
  .get(protect, admin, getOrderStats);

router.route('/orders/:id/deliver')
  .put(protect, admin, deliverOrder);

// User management routes
router.route('/users')
  .get(protect, admin, getUsers);

router.route('/users/:id')
  .delete(protect, admin, deleteUser);

// Public routes (không cần admin)
router.route('/best-sellers')
  .get(getBestSellers);

export default router;
