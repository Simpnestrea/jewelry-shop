import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FaCheckCircle, FaHome, FaPrint } from 'react-icons/fa';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);

  // Lấy dữ liệu đơn hàng được truyền từ trang Checkout
  const orderData = location.state?.orderData; 
  const orderId = location.state?.orderId;

  // Logic đếm ngược 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    // Sau 5s thì chuyển về trang chủ
    const redirect = setTimeout(() => {
      navigate('/');
    }, 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(redirect);
    };
  }, [navigate]);

  if (!orderData) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-800">Không tìm thấy đơn hàng!</h2>
        <Link to="/" className="text-blue-600 underline mt-4 block">Về trang chủ</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg border border-gray-200">
        
        {/* Header Cảm Ơn */}
        <div className="text-center mb-10">
          <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-wide">Đặt Hàng Thành Công!</h1>
          <p className="text-gray-600 mt-2">Cảm ơn bạn đã tin tưởng và mua sắm tại <span className="font-bold text-yellow-600">Jewelry Lux</span>.</p>
          <p className="text-sm text-gray-500 mt-1">Mã đơn hàng: <span className="font-mono font-bold text-black">#{orderId.substring(0, 10).toUpperCase()}</span></p>
        </div>

        {/* Hóa Đơn Chi Tiết */}
        <div className="border-t border-b border-gray-200 py-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase">Thông tin đơn hàng</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 text-sm">
            <div>
              <h3 className="font-bold text-gray-700 mb-2">Người nhận:</h3>
              <p>{orderData.shippingAddress.address}, {orderData.shippingAddress.city}</p>
              <p>SĐT: {orderData.shippingAddress.phone}</p>
            </div>
            <div className="md:text-right">
              <h3 className="font-bold text-gray-700 mb-2">Phương thức thanh toán:</h3>
              <p>{orderData.paymentMethod === 'COD' ? 'Thanh toán khi nhận hàng' : 'Chuyển khoản ngân hàng'}</p>
            </div>
          </div>

          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
              <tr>
                <th className="py-3 px-2">Sản phẩm</th>
                <th className="py-3 px-2 text-center">SL</th>
                <th className="py-3 px-2 text-right">Giá</th>
              </tr>
            </thead>
            <tbody>
              {orderData.orderItems.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="py-3 px-2 font-medium text-gray-900">{item.name}</td>
                  <td className="py-3 px-2 text-center">x{item.qty}</td>
                  <td className="py-3 px-2 text-right">{item.price.toLocaleString()}đ</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="2" className="py-4 text-right font-bold text-gray-900 text-lg">TỔNG CỘNG:</td>
                <td className="py-4 text-right font-bold text-red-600 text-lg">{orderData.totalPrice.toLocaleString()}đ</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Footer & Actions */}
        <div className="text-center space-y-4">
          <p className="text-gray-500 italic">
            Bạn sẽ được chuyển về trang chủ sau <span className="font-bold text-red-600">{countdown}</span> giây...
          </p>
          
          <div className="flex justify-center space-x-4">
            <Link 
              to="/" 
              className="inline-flex items-center bg-gray-900 text-white px-6 py-3 rounded hover:bg-yellow-600 transition duration-300"
            >
              <FaHome className="mr-2" /> Về trang chủ ngay
            </Link>
            
            <button 
              onClick={() => window.print()}
              className="inline-flex items-center border border-gray-300 text-gray-700 px-6 py-3 rounded hover:bg-gray-50 transition"
            >
              <FaPrint className="mr-2" /> In hóa đơn
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;