import mongoose from 'mongoose';
import dotenv from 'dotenv';
import users from './data/users.js'; 
import products from './data/products.js';
import User from './models/userModel.js';
import Product from './models/productModel.js';
import Order from './models/orderModel.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    // 1. Xóa sạch dữ liệu cũ để tránh trùng lặp
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    // 2. Tạo Users (Admin & Khách)
    const createdUsers = await User.insertMany(users);
    const adminUser = createdUsers[0]._id; // Lấy ID của ông Admin vừa tạo

    // 3. Gán Admin là người tạo các sản phẩm này + thêm lượt mua ngẫu nhiên
    const sampleProducts = products.map((product) => {
      return { 
        ...product, 
        user: adminUser,
        purchaseCount: Math.floor(Math.random() * 500) // Random từ 0-500 lượt mua
      };
    });

    // 4. Lưu sản phẩm vào DB
    await Product.insertMany(sampleProducts);

    console.log('✅ Đã nạp dữ liệu mẫu thành công!');
    process.exit();
  } catch (error) {
    console.error(`❌ Lỗi: ${error.message}`);
    process.exit(1);
  }
};

importData();