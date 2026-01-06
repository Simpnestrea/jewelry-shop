import express from 'express';
import { registerUser, authUser } from '../controllers/userController.js';

const router = express.Router();

router.post('/', registerUser);       // Dành cho Guest đăng ký
router.post('/login', authUser);      // Dành cho Đăng nhập

export default router;