// File: src/pages/Checkout.js

import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import axios from 'axios';
import { FaTimesCircle, FaChevronDown } from 'react-icons/fa';

// --- DANH SÁCH 63 TỈNH THÀNH VIỆT NAM ---
const VIETNAM_PROVINCES = [
  "Hà Nội", "Hồ Chí Minh", "Đà Nẵng", "Hải Phòng", "Cần Thơ",
  "An Giang", "Bà Rịa - Vũng Tàu", "Bắc Giang", "Bắc Kạn", "Bạc Liêu",
  "Bắc Ninh", "Bến Tre", "Bình Định", "Bình Dương", "Bình Phước",
  "Bình Thuận", "Cà Mau", "Cao Bằng", "Đắk Lắk", "Đắk Nông",
  "Điện Biên", "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Giang",
  "Hà Nam", "Hà Tĩnh", "Hải Dương", "Hậu Giang", "Hòa Bình",
  "Hưng Yên", "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu",
  "Lâm Đồng", "Lạng Sơn", "Lào Cai", "Long An", "Nam Định",
  "Nghệ An", "Ninh Bình", "Ninh Thuận", "Phú Thọ", "Phú Yên",
  "Quảng Bình", "Quảng Nam", "Quảng Ngãi", "Quảng Ninh", "Quảng Trị",
  "Sóc Trăng", "Sơn La", "Tây Ninh", "Thái Bình", "Thái Nguyên",
  "Thanh Hóa", "Thừa Thiên Huế", "Tiền Giang", "Trà Vinh", "Tuyên Quang",
  "Vĩnh Long", "Vĩnh Phúc", "Yên Bái"
];

// --- HÀM XÓA DẤU ĐỂ TÌM KIẾM ---
function removeVietnameseTones(str) {
    if (!str) return "";
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
    str = str.replace(/đ/g, "d");
    str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, "A");
    str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, "E");
    str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, "I");
    str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, "O");
    str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|ự|ử|ữ/g, "U");
    str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, "Y");
    str = str.replace(/Đ/g, "D");
    str = str.replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, ""); 
    return str;
}

const Checkout = () => {
  const { cartItems, totalAmount, removeFromCart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  // State cho form
  const [recipientName, setRecipientName] = useState(userInfo ? userInfo.name : '');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');

  // --- STATE & LOGIC CHO DROPDOWN TỈNH THÀNH ---
  const [city, setCity] = useState(''); 
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  
  const filteredProvinces = VIETNAM_PROVINCES.filter(province => 
    removeVietnameseTones(province).toLowerCase().includes(removeVietnameseTones(city).toLowerCase())
  );

  const [notification, setNotification] = useState(null);

  // Xử lý khi chọn tỉnh từ dropdown
  const selectCityHandler = (provinceName) => {
    setCity(provinceName);
    setShowCityDropdown(false);
  };

  // Hàm xử lý nhập số điện thoại
  const handlePhoneChange = (e) => {
    const value = e.target.value;
    const numericValue = value.replace(/[^0-9]/g, '');
    setPhone(numericValue);
  };

  // --- HÀM XỬ LÝ ĐẶT HÀNG ---
  const placeOrderHandler = async (e) => {
    e.preventDefault();

    if (!userInfo) {
      alert('Vui lòng đăng nhập để đặt hàng!');
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      setNotification('Giỏ hàng trống! Vui lòng thêm sản phẩm.');
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    if (!VIETNAM_PROVINCES.includes(city)) {
        setNotification('Vui lòng chọn Tỉnh / Thành phố từ danh sách gợi ý!');
        setTimeout(() => setNotification(null), 3000);
        return;
    }

    // BƯỚC 1: PRE-CHECK
    let removedItems = [];
    for (const item of cartItems) {
      try {
        const { data } = await axios.get(`/api/products/${item._id}`);
        if (data.countInStock === 0 || data.isStopSelling) {
          removeFromCart(item._id);
          removedItems.push(item.name);
        }
      } catch (error) {
        if (error.response && error.response.status === 404) {
          removeFromCart(item._id);
          removedItems.push(item.name);
        }
      }
    }

    if (removedItems.length > 0) {
      setNotification(
        `Đơn hàng không thành công. Các sản phẩm sau đã hết hàng hoặc ngừng kinh doanh và được xóa khỏi giỏ hàng: ${removedItems.join(', ')}`
      );
      setTimeout(() => setNotification(null), 8000);
      return;
    }

    // BƯỚC 2: TẠO ĐƠN HÀNG
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo._id}`,
        },
      };

      const orderData = {
        orderItems: cartItems.map(item => ({
          product: item._id,
          name: item.name,
          image: item.image,
          price: item.price,
          qty: item.qty || 1, 
        })),
        shippingAddress: { 
            address, 
            city, 
            phone,
            name: recipientName 
        },
        paymentMethod,
        totalPrice: totalAmount,
      };

      const { data } = await axios.post('/api/orders', orderData, config);

      // --- [XÓA GIỎ HÀNG SAU KHI ĐẶT THÀNH CÔNG] ---
      clearCart();
      localStorage.removeItem('cartItems');
      
      // Chuyển hướng sang trang Success
      navigate('/order-success', { 
        state: { 
          orderData: orderData, 
          orderId: data._id 
        } 
      });

    } catch (error) {
      console.error(error);
      setNotification('Đặt hàng thất bại. Vui lòng thử lại sau giây lát.');
      setTimeout(() => setNotification(null), 5000);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen relative">
      
      {/* POPUP THÔNG BÁO */}
      {notification && (
        <div className="fixed top-24 right-5 z-50 px-6 py-4 rounded shadow-2xl flex items-start gap-3 animate-bounce-in bg-red-500 max-w-md transition-all duration-500">
          <div className="text-white text-2xl mt-1 min-w-[24px]">
            <FaTimesCircle />
          </div>
          <div className="text-white font-medium text-sm text-left leading-relaxed">
            {notification}
          </div>
          <button onClick={() => setNotification(null)} className="text-white/80 hover:text-white ml-2 font-bold">✕</button>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-10 uppercase tracking-wide">Thanh Toán</h1>

        <form onSubmit={placeOrderHandler} className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* CỘT TRÁI: THÔNG TIN GIAO HÀNG */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-bold mb-6 text-gray-800 border-b pb-2">Thông tin giao hàng</h2>
            
            <div className="space-y-4">
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Họ tên người nhận *</label>
                <input 
                  type="text" 
                  required
                  value={recipientName} 
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Nhập họ tên người nhận..."
                  className="w-full border border-gray-300 p-2 rounded focus:ring-1 focus:ring-yellow-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại *</label>
                <input 
                  type="text" 
                  required 
                  value={phone}
                  onChange={handlePhoneChange} 
                  placeholder="Nhập số điện thoại..." 
                  className="w-full border border-gray-300 p-2 rounded focus:ring-1 focus:ring-yellow-500 outline-none"
                  pattern="[0-9]*" 
                  inputMode="numeric" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ nhận hàng (Số nhà, đường...) *</label>
                <input 
                  type="text" 
                  required 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, tên đường, phường/xã..." 
                  className="w-full border border-gray-300 p-2 rounded focus:ring-1 focus:ring-yellow-500 outline-none"
                />
              </div>

              {/* DROPDOWN TỈNH / THÀNH PHỐ */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">Tỉnh / Thành phố *</label>
                
                <div className="relative">
                    <input 
                    type="text" 
                    required 
                    value={city}
                    onChange={(e) => {
                        setCity(e.target.value);
                        setShowCityDropdown(true); 
                    }}
                    onFocus={() => setShowCityDropdown(true)}
                    onBlur={() => setTimeout(() => setShowCityDropdown(false), 200)}
                    placeholder="Chọn hoặc nhập tỉnh thành..." 
                    className="w-full border border-gray-300 p-2 rounded focus:ring-1 focus:ring-yellow-500 outline-none pr-10"
                    />
                    <FaChevronDown className="absolute right-3 top-3 text-gray-400 pointer-events-none" size={12}/>
                </div>

                {showCityDropdown && (
                    <div className="absolute z-10 w-full bg-white border border-gray-300 rounded mt-1 max-h-60 overflow-y-auto shadow-lg">
                        {filteredProvinces.length > 0 ? (
                            filteredProvinces.map((province, index) => (
                                <div 
                                    key={index}
                                    onClick={() => selectCityHandler(province)}
                                    className="p-2 hover:bg-yellow-100 cursor-pointer text-sm text-gray-700 transition-colors"
                                >
                                    {province}
                                </div>
                            ))
                        ) : (
                            <div className="p-2 text-gray-500 text-sm text-center">Không tìm thấy tỉnh thành phù hợp</div>
                        )}
                    </div>
                )}
              </div>

            </div>

            <h2 className="text-xl font-bold mt-8 mb-4 text-gray-800 border-b pb-2">Phương thức thanh toán</h2>
            <div className="space-y-3">
              <label className="flex items-center space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50 transition">
                <input 
                  type="radio" 
                  name="payment" 
                  value="COD" 
                  checked={paymentMethod === 'COD'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4 text-yellow-600 focus:ring-yellow-500"
                />
                <span className="font-medium text-gray-700">Thanh toán khi nhận hàng (COD)</span>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50 transition">
                <input 
                  type="radio" 
                  name="payment" 
                  value="Banking" 
                  checked={paymentMethod === 'Banking'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4 text-yellow-600 focus:ring-yellow-500"
                />
                <span className="font-medium text-gray-700">Chuyển khoản ngân hàng</span>
              </label>
            </div>
          </div>

          {/* CỘT PHẢI: ĐƠN HÀNG */}
          <div className="bg-white p-6 rounded-lg shadow-sm h-fit border border-gray-200">
            <h2 className="text-xl font-bold mb-6 text-gray-800 border-b pb-2">Đơn hàng của bạn</h2>
            
            <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
              {cartItems.map((item, index) => (
                <div key={index} className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded border" />
                    <div>
                      <h4 className="text-sm font-medium text-gray-800 line-clamp-1 w-40">{item.name}</h4>
                      <p className="text-xs text-gray-500">Số lượng: {item.qty || 1}</p> 
                    </div>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{item.price.toLocaleString()}đ</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm text-gray-600 border-t pt-4">
              <div className="flex justify-between">
                <span>Tạm tính:</span>
                <span>{totalAmount.toLocaleString()}đ</span>
              </div>
              <div className="flex justify-between">
                <span>Phí vận chuyển:</span>
                <span className="text-green-600 font-bold">Miễn phí</span>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-gray-200 mt-4 pt-4 mb-6">
              <span className="text-lg font-bold text-gray-900">Tổng cộng:</span>
              <span className="text-2xl font-bold text-red-600">{totalAmount.toLocaleString()}đ</span>
            </div>

            <button 
              type="submit" 
              className="w-full bg-black text-white py-4 rounded font-bold hover:bg-yellow-600 transition duration-300 uppercase tracking-wider shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Đặt Hàng Ngay
            </button>
            <p className="text-center text-xs text-gray-500 mt-4">
              🔒 Thông tin thanh toán được bảo mật an toàn tuyệt đối
            </p>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Checkout;