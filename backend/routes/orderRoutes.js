import express from 'express';
const router = express.Router();
import {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  updateOrderToCancelled, // <--- Import hàm hủy đơn
  getMyOrders,
  getOrders,
} from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

// 1. Route gốc: /api/orders
router.route('/')
  .post(protect, addOrderItems) // Tạo đơn hàng
  .get(protect, admin, getOrders); // Lấy tất cả đơn hàng (Admin)

// 2. Route lấy đơn hàng của tôi: /api/orders/myorders
router.route('/myorders').get(protect, getMyOrders);

// 3. Route xử lý theo ID đơn hàng: /api/orders/:id
router.route('/:id').get(protect, getOrderById);

// 4. Route thanh toán: /api/orders/:id/pay
router.route('/:id/pay').put(protect, updateOrderToPaid);

// 5. Route giao hàng (Admin): /api/orders/:id/deliver
router.route('/:id/deliver').put(protect, admin, updateOrderToDelivered);

// 6. Route HỦY ĐƠN (Admin): /api/orders/:id/cancel
// --- [QUAN TRỌNG: ĐÂY LÀ ROUTE GIÚP NÚT HỦY HOẠT ĐỘNG] ---
router.route('/:id/cancel').put(protect, admin, updateOrderToCancelled);

export default router;