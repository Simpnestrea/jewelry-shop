import express from 'express';
import {
  getProducts,
  getProductById,
  deleteProduct, 
  createProduct, 
  updateProduct, 
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js'; // <--- Import middleware bảo vệ

const router = express.Router();

// 1. Route gốc: /api/products
router.route('/')
  .get(getProducts)                     // Ai cũng xem được
  .post(protect, admin, createProduct); // Chỉ Admin mới được tạo mới

// 2. Route theo ID: /api/products/:id
router.route('/:id')
  .get(getProductById)                  // Ai cũng xem chi tiết được
  .delete(protect, admin, deleteProduct)// Chỉ Admin mới được xóa
  .put(protect, admin, updateProduct);  // Chỉ Admin mới được sửa

export default router;