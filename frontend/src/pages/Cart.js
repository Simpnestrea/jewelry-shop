// File: src/pages/Cart.js

import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import { CartContext } from '../context/CartContext';
// Import thêm icon cho Popup
import { FaTrash, FaMinus, FaPlus, FaArrowLeft, FaLongArrowAltRight, FaTimesCircle } from 'react-icons/fa';
import axios from 'axios'; 

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, totalAmount } = useContext(CartContext);
  const navigate = useNavigate();

  // --- 1. STATE QUẢN LÝ POPUP THÔNG BÁO ---
  const [notification, setNotification] = useState(null);

  // Hàm hiển thị thông báo (Tự tắt sau 5s)
  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  // --- 2. HÀM XỬ LÝ KHI BẤM THANH TOÁN ---
  const checkoutHandler = async () => {
    // A. KIỂM TRA TỒN KHO & NGỪNG BÁN TRƯỚC
    let removedItems = [];

    // Duyệt qua từng sản phẩm trong giỏ để kiểm tra với Database
    for (const item of cartItems) {
        try {
            const { data } = await axios.get(`/api/products/${item._id}`);
            
            // Nếu Hết hàng HOẶC Ngừng bán
            if (data.countInStock === 0 || data.isStopSelling) {
                removeFromCart(item._id); // Xóa khỏi giỏ
                removedItems.push(item.name);
            }
        } catch (error) {
            // Nếu sản phẩm bị xóa khỏi DB (Lỗi 404)
            if (error.response && error.response.status === 404) {
                removeFromCart(item._id);
                removedItems.push(item.name);
            }
        }
    }

    // Nếu có sản phẩm bị xóa -> Hiện Popup đỏ và DỪNG LẠI (không chuyển trang)
    if (removedItems.length > 0) {
        showNotification(
            `Các sản phẩm sau đã hết hàng hoặc ngừng kinh doanh và đã được xóa khỏi giỏ hàng: ${removedItems.join(', ')}`
        );
        return; 
    }

    // B. NẾU TẤT CẢ ĐỀU ỔN -> TIẾN HÀNH KIỂM TRA ĐĂNG NHẬP
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    if (!userInfo) {
      alert("Vui lòng đăng nhập để tiến hành thanh toán!"); // Có thể thay bằng popup nếu muốn
      navigate('/login'); 
    } else {
      navigate('/checkout'); 
    }
  };

  // 1. Giao diện khi giỏ hàng trống
  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center relative">
        {/* Render Popup nếu có (Trường hợp vừa bị xóa hết sạch giỏ hàng) */}
        {notification && (
            <div className="fixed top-24 right-5 z-50 px-6 py-4 rounded shadow-2xl flex items-start gap-3 animate-bounce-in bg-red-500 max-w-md">
                <div className="text-white text-2xl mt-1"><FaTimesCircle /></div>
                <div className="text-white font-medium text-sm text-left">{notification}</div>
                <button onClick={() => setNotification(null)} className="text-white/80 hover:text-white ml-2 font-bold">✕</button>
            </div>
        )}

        <div className="mb-6">
          <span className="text-6xl">🛒</span>
        </div>
        <h2 className="text-3xl font-arial font-bold mb-4 text-gray-800">Giỏ hàng của bạn đang trống</h2>
        <p className="text-gray-500 mb-8">Hãy chọn những món trang sức tuyệt vời để thêm vào đây nhé.</p>
        <Link to="/" className="inline-flex items-center bg-gray-900 text-white px-8 py-3 rounded hover:bg-yellow-600 transition duration-300">
          <FaArrowLeft className="mr-2" /> Quay lại mua sắm
        </Link>
      </div>
    );
  }

  // 2. Giao diện khi có sản phẩm
  return (
    <div className="container mx-auto px-4 py-10 relative">
      
      {/* --- UI POPUP THÔNG BÁO (MÀU ĐỎ) --- */}
      {notification && (
        <div className="fixed top-24 right-5 z-50 px-6 py-4 rounded shadow-2xl flex items-start gap-3 animate-bounce-in bg-red-500 max-w-md transition-all duration-500">
          <div className="text-white text-2xl mt-1">
            <FaTimesCircle />
          </div>
          <div className="text-white font-medium text-sm">
            {notification}
          </div>
          <button onClick={() => setNotification(null)} className="text-white/80 hover:text-white ml-2 font-bold">✕</button>
        </div>
      )}
      {/* ----------------------------------- */}

      <h1 className="text-3xl font-Arial font-bold mb-8 text-gray-800 border-l-4 border-yellow-600 pl-4 uppercase">
        Giỏ hàng ({cartItems.length} sản phẩm)
      </h1>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* --- CỘT TRÁI: DANH SÁCH SẢN PHẨM --- */}
        <div className="w-full md:w-3/4">
          <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
            {/* Header Bảng */}
            <div className="grid grid-cols-12 gap-4 bg-gray-50 p-4 font-bold text-gray-700 text-sm uppercase tracking-wider border-b hidden md:grid">
              <div className="col-span-6">Sản phẩm</div>
              <div className="col-span-2 text-center">Đơn giá</div>
              <div className="col-span-2 text-center">Số lượng</div>
              <div className="col-span-2 text-right">Thành tiền</div>
            </div>

            {/* Danh sách Items */}
            <div className="divide-y divide-gray-100">
              {cartItems.map((item) => (
                <div key={item._id} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-gray-50 transition-colors">
                  
                  {/* Hình ảnh & Tên */}
                  <div className="col-span-1 md:col-span-6 flex items-center">
                    <div className="w-20 h-20 flex-shrink-0 border rounded overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-semibold text-gray-800 text-lg line-clamp-2">{item.name}</h3>
                      <p className="text-sm text-gray-500 mb-2">Mã SP: {item._id.substring(0, 8).toUpperCase()}</p>
                      <button 
                        onClick={() => removeFromCart(item._id)}
                        className="text-red-500 text-sm flex items-center hover:text-red-700 transition"
                      >
                        <FaTrash className="mr-1" /> Xóa bỏ
                      </button>
                    </div>
                  </div>

                  {/* Giá gốc */}
                  <div className="col-span-1 md:col-span-2 text-left md:text-center font-medium text-gray-600 flex md:block items-center justify-between">
                    <span className="md:hidden text-sm text-gray-500">Đơn giá:</span>
                    {item.price.toLocaleString()}đ
                  </div>

                  {/* Bộ chỉnh số lượng */}
                  <div className="col-span-1 md:col-span-2 flex justify-start md:justify-center">
                    <div className="flex items-center border border-gray-300 rounded">
                      <button onClick={() => updateQuantity(item._id, -1)} className="px-3 py-1 hover:bg-gray-200 text-gray-600 transition">
                        <FaMinus size={10} />
                      </button>
                      <span className="px-3 font-semibold text-gray-800 min-w-[30px] text-center">{item.qty}</span>
                      <button onClick={() => updateQuantity(item._id, 1)} className="px-3 py-1 hover:bg-gray-200 text-gray-600 transition">
                        <FaPlus size={10} />
                      </button>
                    </div>
                  </div>

                  {/* Tổng tiền item */}
                  <div className="col-span-1 md:col-span-2 text-right font-bold text-yellow-600 text-lg flex md:block items-center justify-between">
                    <span className="md:hidden text-sm text-gray-500">Thành tiền:</span>
                    {(item.price * item.qty).toLocaleString()}đ
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Nút quay lại */}
          <div className="mt-6">
            <Link to="/" className="text-gray-600 hover:text-yellow-600 font-medium flex items-center inline-block">
              <FaArrowLeft className="mr-2" /> Tiếp tục xem sản phẩm
            </Link>
          </div>
        </div>

        {/* --- CỘT PHẢI: THANH TOÁN & GHI CHÚ --- */}
        <div className="w-full md:w-1/4 space-y-6">
          
          {/* Box Ghi chú */}
          <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-3 text-sm uppercase">Ghi chú đơn hàng</h3>
            <textarea 
              className="w-full border border-gray-300 rounded p-3 text-sm focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 resize-none"
              rows="4"
              placeholder="VD: Gói quà giúp tôi, giao hàng vào giờ hành chính..."
            ></textarea>
          </div>

          {/* Box Tổng tiền */}
          <div className="bg-white p-5 rounded-lg shadow border border-gray-200 sticky top-24">
            <h3 className="font-bold text-gray-800 mb-4 border-b pb-3 text-sm uppercase">Thông tin thanh toán</h3>
            
            <div className="flex justify-between mb-3 text-gray-600">
              <span>Tạm tính:</span>
              <span>{totalAmount.toLocaleString()}đ</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-600">
              <span>Phí vận chuyển:</span>
              <span className="text-green-600 font-medium">Miễn phí</span>
            </div>
            
            <div className="border-t border-dashed border-gray-300 my-4"></div>
            
            <div className="flex justify-between mb-6 text-xl font-bold text-gray-900">
              <span>Tổng cộng:</span>
              <span className="text-red-600">{totalAmount.toLocaleString()}đ</span>
            </div>
            
            {/* Nút thanh toán gọi hàm checkoutHandler */}
            <button 
              onClick={checkoutHandler} 
              className="w-full bg-gray-900 text-white py-4 rounded font-bold hover:bg-yellow-600 transition duration-300 uppercase tracking-wider flex justify-center items-center group"
            >
              Thanh toán ngay <FaLongArrowAltRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <p className="text-xs text-gray-500 text-center mt-4">
              🔒 Bảo mật thanh toán 100%
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;