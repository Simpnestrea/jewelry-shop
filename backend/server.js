import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js'; 
import userRoutes from './routes/userRoutes.js';
import cors from 'cors';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
dotenv.config();
connectDB(); // Kết nối Database

const app = express();

app.use(cors());
app.use(express.json()); // Cho phép đọc JSON

//KHAI BÁO CÁC ĐƯỜNG DẪN (ROUTES)
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
  res.send('API Server đang chạy ngon lành...');
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy trên port ${PORT}`);
});