import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';

// --- IMPORT CÁC TRANG (PAGES) ---
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Category from './pages/Category'; 
import NewsList from './pages/NewsList';
import NewsDetail from './pages/NewsDetail';
import OrderSuccess from './pages/OrderSuccess';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard'; 
import ProductEdit from './pages/ProductEdit';

// [QUAN TRỌNG] Import đúng tên file Collections.js
import Collection from './pages/Collections'; 

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-white">
          <Header />
          
          <main className="flex-grow">
            <Routes>
              {/* 1. Trang Khách Hàng */}
              <Route path="/" element={<Home />} />
              
              {/* Route cho Danh Mục (Category) */}
              <Route path="/category" element={<Category />} />
              <Route path="/category/:slug" element={<Category />} />

              {/* --- [SỬA LỖI QUAN TRỌNG] ROUTE CHO BỘ SƯU TẬP --- */}
              {/* Trường hợp 1: Có chữ 's' (Trang tổng quan) - Sửa lỗi màn hình vàng */}
              <Route path="/collections" element={<Collection />} />

              {/* Trường hợp 2: Không có chữ 's' (Dự phòng nếu link cũ dùng cái này) */}
              <Route path="/collection" element={<Collection />} />
              
              {/* Trường hợp 3: Trang chi tiết (Ví dụ: /collection/spring-2024) */}
              <Route path="/collection/:slug" element={<Collection />} />
              {/* ------------------------------------------------ */}

              <Route path="/product/:id" element={<ProductDetail />} />
              
              <Route path="/news" element={<NewsList />} />
              <Route path="/news/:id" element={<NewsDetail />} />

              {/* 2. Tài khoản & Giỏ hàng */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success" element={<OrderSuccess />} />

              {/* 3. Trang Admin (Quản trị) */}
              <Route path="/admin" element={<AdminDashboard />} /> 
              <Route path="/admin/product/create" element={<ProductEdit />} />
              <Route path="/admin/product/:id/edit" element={<ProductEdit />} />  
              
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;