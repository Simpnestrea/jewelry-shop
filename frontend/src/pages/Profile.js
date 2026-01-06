import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
// Thêm các icon cần thiết cho Modal và UI
import { 
    FaUser, FaBoxOpen, FaCircle, FaCamera, FaWallet, FaHourglassHalf, 
    FaCheckCircle, FaEye, FaTimes, FaMapMarkerAlt, FaPhoneAlt, FaCreditCard, FaCalendarAlt 
} from 'react-icons/fa';

const Profile = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  
  // State quản lý avatar
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const [avatar, setAvatar] = useState(userInfo?.avatar || null); 
  const fileInputRef = useRef(null); 

  // --- STATE QUẢN LÝ POPUP CHI TIẾT ---
  const [selectedOrder, setSelectedOrder] = useState(null);

  // --- STATE QUẢN LÝ THÔNG BÁO ---
  const [notification, setNotification] = useState(null);

  // --- TÍNH TOÁN THỐNG KÊ ---
  const totalSpent = orders
    .filter(order => order.isDelivered && !order.isCancelled)
    .reduce((acc, order) => acc + order.totalPrice, 0);

  const pendingPayment = orders
    .filter(order => !order.isDelivered && !order.isCancelled)
    .reduce((acc, order) => acc + order.totalPrice, 0);

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    } else {
      const fetchMyOrders = async () => {
        try {
          const config = {
            headers: { Authorization: `Bearer ${userInfo._id}` },
          };
          const { data } = await axios.get('/api/orders/myorders', config);
          setOrders(data);
        } catch (error) {
          console.error("Lỗi lấy đơn hàng:", error);
        }
      };
      fetchMyOrders();
    }
  }, [navigate, userInfo]);

  // --- HÀM XỬ LÝ UPLOAD AVATAR ---
  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
        const previewUrl = URL.createObjectURL(file);
        setAvatar(previewUrl);
        
        const updatedUser = { ...userInfo, avatar: previewUrl };
        localStorage.setItem('userInfo', JSON.stringify(updatedUser));
        
        setNotification("Cập nhật ảnh đại diện thành công!");
        
        setTimeout(() => {
            setNotification(null);
        }, 3000);

    } catch (error) {
        console.error("Lỗi upload ảnh:", error);
        alert("Không thể tải ảnh lên.");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 relative">
      
      {/* --- POPUP THÔNG BÁO (MÀU XANH) --- */}
      {notification && (
        <div className="fixed top-24 right-5 z-[70] px-6 py-4 rounded shadow-2xl flex items-start gap-3 animate-bounce-in bg-green-500 max-w-md transition-all duration-500 border border-green-600">
          <div className="text-white text-2xl mt-1">
            <FaCheckCircle />
          </div>
          <div className="text-white font-medium text-sm pt-1">
            {notification}
          </div>
          <button onClick={() => setNotification(null)} className="text-white/80 hover:text-white ml-2 font-bold">✕</button>
        </div>
      )}

      {/* --- POPUP CHI TIẾT ĐƠN HÀNG (MODAL MỚI) --- */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-[60] animate-fade-in backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl relative overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header Modal */}
                <div className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/10 p-2 rounded-full">
                            <FaBoxOpen className="text-yellow-400 text-xl" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">Chi tiết đơn hàng</h3>
                            <p className="text-xs text-gray-400 font-mono">#{selectedOrder._id.toUpperCase()}</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setSelectedOrder(null)}
                        className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-full transition"
                    >
                        <FaTimes size={20} />
                    </button>
                </div>

                {/* Body Modal - Chia 2 cột */}
                <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
                    
                    {/* Cột Trái: Thông tin nhận hàng */}
                    <div className="md:w-1/3 bg-gray-50 p-6 border-r border-gray-200 overflow-y-auto">
                        <h4 className="font-bold text-gray-800 uppercase text-xs tracking-wider mb-4 border-b pb-2">Thông tin giao nhận</h4>
                        
                        <div className="space-y-6">
                            <div className="flex gap-3">
                                <FaUser className="text-gray-400 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Người nhận</p>
                                    <p className="font-semibold text-gray-900">{selectedOrder.shippingAddress?.name || userInfo.name}</p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <FaPhoneAlt className="text-gray-400 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Số điện thoại</p>
                                    <p className="font-semibold text-gray-900">{selectedOrder.shippingAddress?.phone}</p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <FaMapMarkerAlt className="text-gray-400 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Địa chỉ giao hàng</p>
                                    <p className="font-semibold text-gray-900 leading-tight">
                                        {selectedOrder.shippingAddress?.address}, {selectedOrder.shippingAddress?.city}
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <FaCreditCard className="text-gray-400 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Thanh toán</p>
                                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded font-bold uppercase mt-1">
                                        {selectedOrder.paymentMethod}
                                    </span>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <FaCalendarAlt className="text-gray-400 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Ngày đặt hàng</p>
                                    <p className="font-semibold text-gray-900">
                                        {new Date(selectedOrder.createdAt).toLocaleDateString('vi-VN')}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Tổng tiền Mobile (nếu cần) hoặc highlight */}
                        <div className="mt-8 bg-white p-4 rounded border border-gray-200 shadow-sm">
                            <p className="text-xs text-gray-500 text-center uppercase mb-1">Tổng thanh toán</p>
                            <p className="text-2xl font-bold text-red-600 text-center">{selectedOrder.totalPrice.toLocaleString()}đ</p>
                        </div>
                    </div>

                    {/* Cột Phải: Danh sách sản phẩm */}
                    <div className="md:w-2/3 p-6 overflow-y-auto bg-white">
                        <h4 className="font-bold text-gray-800 uppercase text-xs tracking-wider mb-4 border-b pb-2 flex justify-between items-center">
                            <span>Sản phẩm ({selectedOrder.orderItems?.length})</span>
                            <span className="text-xs font-normal normal-case text-gray-500">Trạng thái: 
                                {selectedOrder.isCancelled ? <span className="text-red-600 font-bold ml-1">Đã hủy</span> 
                                : selectedOrder.isDelivered ? <span className="text-green-600 font-bold ml-1">Đã giao</span> 
                                : <span className="text-yellow-600 font-bold ml-1">Đang xử lý</span>}
                            </span>
                        </h4>

                        <div className="space-y-4">
                            {selectedOrder.orderItems.map((item, index) => (
                                <div key={index} className="flex items-center gap-4 py-2 border-b border-gray-100 last:border-0 hover:bg-gray-50 p-2 rounded transition">
                                    <div className="w-16 h-16 border border-gray-200 rounded-md overflow-hidden flex-shrink-0">
                                        <img 
                                            src={item.image} 
                                            alt={item.name} 
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-gray-800 text-sm truncate" title={item.name}>{item.name}</p>
                                        <p className="text-xs text-gray-500 mt-1">Phân loại: Tiêu chuẩn</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-gray-900 text-sm">{item.price.toLocaleString()}đ</p>
                                        <p className="text-xs text-gray-500">x{item.qty}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Modal */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 text-right">
                    <button 
                        onClick={() => setSelectedOrder(null)} 
                        className="bg-gray-800 text-white px-6 py-2 rounded shadow hover:bg-gray-700 transition font-medium text-sm"
                    >
                        Đóng
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* --- PHẦN CHÍNH (MAIN UI) --- */}
      <div className="container mx-auto px-4">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-8 uppercase text-center border-b-2 border-yellow-500 inline-block pb-2">
            Hồ Sơ Của Tôi
        </h1>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* CỘT TRÁI: THÔNG TIN CÁ NHÂN */}
          <div className="w-full md:w-1/4">
            <div className="bg-white p-6 rounded-lg shadow-md text-center border border-gray-100 relative sticky top-5">
              
              {/* --- AVATAR --- */}
              <div className="relative w-28 h-28 mx-auto mb-4 group">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-md bg-gray-200 flex items-center justify-center">
                    {avatar ? (
                        <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                        <FaUser className="text-4xl text-gray-400" />
                    )}
                </div>
                
                {/* Nút Sửa Avatar */}
                <button 
                    onClick={() => fileInputRef.current.click()}
                    className="absolute bottom-0 right-0 bg-yellow-500 text-white p-2 rounded-full hover:bg-yellow-600 transition shadow-sm border-2 border-white"
                    title="Đổi ảnh đại diện"
                >
                    <FaCamera size={14} />
                </button>
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleAvatarChange} 
                    className="hidden" 
                    accept="image/*"
                />
              </div>

              <h2 className="text-xl font-bold text-gray-800 mb-1">{userInfo?.name}</h2>
              <p className="text-gray-500 text-sm mb-6">{userInfo?.email}</p>
              
              {/* --- THỐNG KÊ TÀI CHÍNH --- */}
              <div className="border-t pt-4 text-left space-y-3">
                 <p className="text-sm text-gray-500 font-semibold uppercase tracking-wide mb-3">Thống kê mua sắm</p>
                 
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 flex items-center"><FaBoxOpen className="mr-2"/> Tổng đơn:</span>
                    <span className="font-bold text-gray-800">{orders.length}</span>
                 </div>

                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 flex items-center"><FaWallet className="mr-2 text-green-600"/> Đã thanh toán:</span>
                    <span className="font-bold text-green-600">{totalSpent.toLocaleString()}đ</span>
                 </div>

                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 flex items-center"><FaHourglassHalf className="mr-2 text-orange-500"/> Chưa thanh toán:</span>
                    <span className="font-bold text-orange-500">{pendingPayment.toLocaleString()}đ</span>
                 </div>
              </div>

            </div>
          </div>

          {/* CỘT PHẢI: LỊCH SỬ ĐƠN HÀNG */}
          <div className="w-full md:w-3/4">
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
              <div className="p-6 border-b bg-gray-50 flex justify-between items-center">
                <h2 className="font-bold text-gray-800 flex items-center text-lg">
                    <FaBoxOpen className="mr-2 text-yellow-600"/> Lịch sử đơn hàng
                </h2>
              </div>

              {orders.length === 0 ? (
                <div className="p-10 text-center text-gray-500 flex flex-col items-center">
                    <FaBoxOpen className="text-6xl text-gray-300 mb-4"/>
                    <p>Bạn chưa có đơn hàng nào.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-100 uppercase text-xs text-gray-600 font-semibold">
                      <tr>
                        <th className="px-6 py-4">Mã đơn</th>
                        <th className="px-6 py-4">Ngày đặt</th>
                        <th className="px-6 py-4">Tổng tiền</th>
                        <th className="px-6 py-4 text-center">Trạng thái</th>
                        <th className="px-6 py-4 text-center">Chi tiết</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {orders.map((order) => (
                        <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                          
                          <td className="px-6 py-4 font-mono text-blue-600 font-medium">
                            #{order._id.substring(0, 8).toUpperCase()}
                          </td>

                          <td className="px-6 py-4 text-gray-600">
                            {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                          </td>

                          <td className="px-6 py-4 font-bold text-gray-900">
                            {order.totalPrice.toLocaleString()}đ
                          </td>

                          <td className="px-6 py-4 text-center">
                            {order.isCancelled ? (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
                                    <FaCircle className="w-2 h-2 mr-1 text-red-500" /> Đã hủy
                                </span>
                            ) : order.isDelivered ? (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                                    <FaCircle className="w-2 h-2 mr-1 text-green-500" /> Đã giao
                                </span>
                            ) : (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">
                                    <FaCircle className="w-2 h-2 mr-1 text-yellow-500 animate-pulse" /> Đang xử lý
                                </span>
                            )}
                          </td>

                          <td className="px-6 py-4 text-center">
                            <button 
                                onClick={() => setSelectedOrder(order)}
                                className="text-gray-500 hover:text-blue-600 bg-gray-100 hover:bg-blue-50 p-2 rounded-full transition shadow-sm"
                                title="Xem chi tiết đơn hàng"
                            >
                                <FaEye size={16} />
                            </button>
                          </td>

                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;