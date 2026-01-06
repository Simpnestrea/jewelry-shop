import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaSearch, FaShoppingCart, FaUser, FaCaretDown, FaTrash, FaSignOutAlt, FaTachometerAlt, FaMinus, FaPlus } from 'react-icons/fa';
import { CartContext } from '../context/CartContext';

// --- HÀM XÓA DẤU TIẾNG VIỆT ---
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

const Header = () => {
  const { cartItems, removeFromCart, totalAmount, updateQuantity } = useContext(CartContext);
  
  const [userInfo, setUserInfo] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    const updateUserInfo = () => {
        const userFromStorage = localStorage.getItem('userInfo');
        if (userFromStorage) {
            setUserInfo(JSON.parse(userFromStorage));
        } else {
            setUserInfo(null);
        }
    };
    updateUserInfo();
    window.addEventListener('storage', updateUserInfo);
    return () => {
        window.removeEventListener('storage', updateUserInfo);
    };
  }, []);

  // Xử lý tìm kiếm
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim().length > 0) {
        fetchSearchResults(searchQuery);
        setShowResults(true);
      } else {
        setSearchResults([]);
        setShowResults(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchSearchResults = async (query) => {
    try {
      const { data } = await axios.get('/api/products');
      
      // --- LOGIC TÌM KIẾM THÔNG MINH (KHÔNG DẤU) ---
      const normalizedQuery = removeVietnameseTones(query).toLowerCase().trim();

      const filtered = data.filter(product => {
        const productName = removeVietnameseTones(product.name).toLowerCase();
        const productCategory = removeVietnameseTones(product.category).toLowerCase();
        
        // Tìm cả có dấu (gốc) HOẶC không dấu (đã xóa dấu)
        return productName.includes(normalizedQuery) || 
               productCategory.includes(normalizedQuery);
      }).slice(0, 8);

      setSearchResults(filtered);
    } catch (error) {
      console.error('Lỗi tìm kiếm:', error);
    }
  };

  const handleSelectProduct = (productId) => {
    navigate(`/product/${productId}`);
    setSearchQuery('');
    setShowResults(false);
  };

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    window.dispatchEvent(new Event('storage')); 
    setUserInfo(null);
    navigate('/login');
  };

  const menuItems = [
    { name: "VỀ CHÚNG TÔI", path: "/#about-section" },
    { 
      name: "SẢN PHẨM", 
      path: "/category", 
      hasDropdown: true,
      subItems: [
        { name: "Nhẫn Kim Cương", path: "/category/nhan" },
        { name: "Dây Chuyền Vàng", path: "/category/day-chuyen" },
        { name: "Bông Tai Cao Cấp", path: "/category/bong-tai" },
        { name: "Lắc Tay / Vòng Tay", path: "/category/lac-tay" },
      ]
    },
    { 
      name: "BỘ SƯU TẬP", 
      path: null,
      hasDropdown: true,
      subItems: [
        { name: "BST Mùa Xuân 2026", path: "/collection/spring-collection-2026" },
        { name: "Mùa Cưới 2025", path: "/collection/wedding-season-2025" },
        { name: "Nhẫn Kim Cương", path: "/collection/diamond-ring" },
      ]
    },
    { name: "TIN TỨC", path: "/news" },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      
      <div className="container mx-auto px-4 py-5 flex justify-between items-center gap-4">
        
        {/* 1. Logo */}
        <Link to="/" className="text-3xl font-arial font-bold text-gray-900 tracking-wider flex-shrink-0">
          JEWELRY <span className="text-yellow-600">LUX</span>
        </Link>

        {/* 2. Search Bar */}
        <div className="flex-1 max-w-xl mx-auto w-auto relative">
          <div className="relative flex items-center w-full">
            <input 
              type="text" 
              placeholder="Tìm kiếm nhẫn, dây chuyền..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery && setShowResults(true)}
              className="w-full border border-gray-300 rounded-full py-2.5 pl-5 pr-12 focus:outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition-all"
            />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-yellow-600 text-white p-2 rounded-full hover:bg-yellow-700 transition-colors">
              <FaSearch size={16} />
            </button>
          </div>

          {/* Dropdown kết quả tìm kiếm */}
          {showResults && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-xl z-50 overflow-hidden">
              {searchResults.map((product) => (
                <button
                  key={product._id}
                  onClick={() => handleSelectProduct(product._id)}
                  className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 border-b border-gray-100 last:border-0 transition-colors text-left"
                >
                  <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 truncate">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.category}</p>
                    <p className="text-sm font-bold text-yellow-600">{product.price.toLocaleString()}đ</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 3. Actions */}
        <div className="flex items-center space-x-6 flex-shrink-0">
          
          {/* A. Nút Admin */}
          {userInfo && userInfo.isAdmin && (
            <Link to="/admin" className="flex flex-col items-center text-gray-600 hover:text-red-600 transition" title="Trang Quản Trị">
              <FaTachometerAlt size={20} />
              <span className="text-xs font-bold mt-1">Quản lý</span>
            </Link>
          )}

          {/* B. Phần Tài Khoản - CHỈ HIỂN THỊ CHO KHÁCH HÀNG, KO HIỂN THỊ PROFILE CHO ADMIN */}
          {userInfo && !userInfo.isAdmin ? (
            <div className="relative group cursor-pointer flex items-center space-x-2">
                <Link to="/profile" className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200 flex items-center justify-center bg-yellow-50">
                    {userInfo.avatar ? (
                        <img src={userInfo.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                        <FaUser size={20} className="text-yellow-700" />
                    )}
                  </div>
                  <div>
                    <span className="block text-xs text-gray-500">Xin chào,</span>
                    <span className="block text-sm font-bold text-gray-800 truncate max-w-[100px]">{userInfo.name}</span>
                  </div>
                </Link>
                
                <div className="absolute top-full right-0 mt-2 w-40 bg-white shadow-lg rounded-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <button onClick={logoutHandler} className="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg font-semibold">
                      <FaSignOutAlt className="mr-2" /> Đăng xuất
                    </button>
                </div>
            </div>
          ) : userInfo && userInfo.isAdmin ? (
            <div className="relative group cursor-pointer">
                <div className="flex flex-col items-center text-gray-600 hover:text-red-600 transition">
                  <FaUser size={20} />
                  <span className="text-xs font-bold mt-1">Admin</span>
                </div>
                
                <div className="absolute top-full right-0 mt-2 w-40 bg-white shadow-lg rounded-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <button onClick={logoutHandler} className="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg font-semibold">
                      <FaSignOutAlt className="mr-2" /> Đăng xuất
                    </button>
                </div>
            </div>
          ) : (
            <Link to="/login" className="flex items-center space-x-2 group cursor-pointer">
              <div className="p-2 bg-gray-100 rounded-full group-hover:bg-yellow-100 transition-colors">
                <FaUser size={20} className="text-gray-600 group-hover:text-yellow-700" />
              </div>
              <div>
                <span className="block text-xs text-gray-500">Xin chào!</span>
                <span className="block text-sm font-semibold text-gray-800 group-hover:text-yellow-700">Tài khoản</span>
              </div>
            </Link>
          )}

          {/* C. Phần Giỏ Hàng - CHỈ HIỂN THỊ CHO KHÁCH HÀNG, KO HIỂN THỊ CHO ADMIN */}
          {!userInfo || !userInfo.isAdmin ? (
            <div className="group relative z-50">
              <Link to="/cart" className="flex items-center space-x-2 cursor-pointer pb-2">
                <div className="p-2 bg-gray-100 rounded-full group-hover:bg-yellow-100 transition-colors relative">
                  <FaShoppingCart size={20} className="text-gray-600 group-hover:text-yellow-700" />
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-gray-500">Giỏ hàng</span>
                  <span className="block text-sm font-semibold text-gray-800 group-hover:text-yellow-700">
                    {totalAmount.toLocaleString()}đ
                </span>
              </div>
            </Link>

            {/* Popup Giỏ Hàng */}
            <div className="absolute right-0 top-full mt-0 w-80 bg-white shadow-2xl rounded-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <div className="p-4">
                <h4 className="font-bold text-gray-800 mb-3 border-b pb-2">Giỏ hàng của bạn</h4>
                
                {cartItems.length === 0 ? (
                  <p className="text-center text-gray-500 py-4">Giỏ hàng trống</p>
                ) : (
                  <div className="max-h-60 overflow-y-auto space-y-4">
                    {cartItems.map((item) => (
                      <div key={item._id} className="flex justify-between items-start">
                        <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded border border-gray-100" />
                        <div className="flex-1 ml-3">
                          <p className="text-sm font-medium text-gray-800 truncate w-40 mb-1">{item.name}</p>
                          <p className="text-xs font-bold text-yellow-600 mb-2">{item.price.toLocaleString()}đ</p>
                          <div className="flex items-center border border-gray-300 rounded w-max">
                            <button onClick={() => updateQuantity(item._id, -1)} className="w-6 h-6 flex items-center justify-center bg-gray-50 hover:bg-gray-200 text-gray-600 text-[10px]"><FaMinus /></button>
                            <span className="w-8 text-center text-xs font-semibold">{item.qty}</span>
                            <button onClick={() => updateQuantity(item._id, 1)} className="w-6 h-6 flex items-center justify-center bg-gray-50 hover:bg-gray-200 text-gray-600 text-[10px]"><FaPlus /></button>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item._id)} className="text-red-400 hover:text-red-600 ml-2 mt-1" title="Xóa"><FaTrash size={14} /></button>
                      </div>
                    ))}
                  </div>
                )}

                {cartItems.length > 0 && (
                  <div className="mt-4 border-t pt-3">
                    <div className="flex justify-between mb-3 font-bold text-gray-800 text-lg">
                      <span>Tổng tiền:</span>
                      <span className="text-yellow-600">{totalAmount.toLocaleString()}đ</span>
                    </div>
                    <Link to="/cart" className="block w-full bg-gray-900 text-white text-center py-2.5 rounded font-bold hover:bg-yellow-600 transition shadow-lg">
                      XEM GIỎ HÀNG
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
          ) : null}

        </div>
      </div>

      <div className="border-t border-gray-100 block">
        <div className="container mx-auto px-4">
          <nav className="flex justify-center space-x-8">
            {menuItems.map((item, index) => (
              <div key={index} className="group relative py-4">
                <Link to={item.path} className="flex items-center space-x-1 text-sm font-bold uppercase text-gray-700 hover:text-yellow-600 tracking-wide transition-colors">
                  <span>{item.name}</span>
                  {item.hasDropdown && <FaCaretDown size={12} />}
                </Link>
                {item.hasDropdown && (
                  <div className="absolute top-full left-0 mt-0 w-64 bg-white shadow-xl rounded-b-lg border-t-2 border-yellow-500 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div className="py-2">
                      {item.subItems.map((sub, subIndex) => (
                        <Link key={subIndex} to={sub.path} className="block px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-yellow-600 border-b border-gray-50 last:border-0 transition-colors">
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;