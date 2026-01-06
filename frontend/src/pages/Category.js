// File: src/pages/Category.js

import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
// Import các icon
import { FaShoppingCart, FaAngleDoubleLeft, FaAngleLeft, FaAngleRight, FaAngleDoubleRight, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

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

const Category = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const { slug } = useParams();

  // --- 1. STATE QUẢN LÝ POPUP THÔNG BÁO ---
  const [notification, setNotification] = useState(null);

  // --- STATE QUẢN LÝ BỘ LỌC ---
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Định nghĩa khoảng giá (triệu đồng)
  const priceRanges = {
    'all': [0, Infinity],
    '0-1': [0, 1000000],
    '1-5': [1000000, 5000000],
    '5-10': [5000000, 10000000],
    '10-20': [10000000, 20000000]
  };

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  // --- CẤU HÌNH PHÂN TRANG ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20; 

  useEffect(() => {
    setCurrentPage(1);
  }, [slug]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/api/products');
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi khi tải sản phẩm:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // --- LOGIC LỌC SẢN PHẨM ---
  let filteredProducts = slug
    ? products.filter((product) => {
        const cleanSlug = slug.replace(/-/g, ' ').toLowerCase();
        const cleanCategory = removeVietnameseTones(product.category || "").toLowerCase();
        const cleanName = removeVietnameseTones(product.name || "").toLowerCase();
        const cleanCollection = removeVietnameseTones(product.productCollection || "").toLowerCase();

        return cleanCategory.includes(cleanSlug) || 
               cleanName.includes(cleanSlug) ||
               cleanCollection.includes(cleanSlug); 
      })
    : products;

  // Áp dụng bộ lọc
  filteredProducts = filteredProducts.filter(product => {
    // Lọc theo khoảng giá
    const [minPrice, maxPrice] = priceRanges[priceRange];
    if (product.price < minPrice || product.price > maxPrice) return false;

    return true;
  });

  // Sắp xếp
  if (sortBy === 'newest') {
    filteredProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // --- 2. XỬ LÝ SỰ KIỆN THÊM GIỎ HÀNG (SỬ DỤNG POPUP) ---
  const handleAddToCart = (product) => {
    // Kiểm tra Ngừng bán
    if (product.isStopSelling) {
        showNotification(`Sản phẩm "${product.name}" đã ngừng kinh doanh!`, 'error');
        return; 
    }

    // Kiểm tra Hết hàng
    if (product.countInStock === 0) {
        showNotification(`Sản phẩm "${product.name}" đã hết hàng!`, 'error');
        return; 
    }

    // Thành công -> Thêm vào giỏ
    addToCart(product);
    showNotification('Đã thêm sản phẩm vào giỏ hàng thành công!', 'success');
  };

  // --- TÍNH TOÁN PHÂN TRANG ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;
    let pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages = [1, 2, 3, '...', totalPages];
      } else if (currentPage >= totalPages - 2) {
        pages = [1, '...', totalPages - 2, totalPages - 1, totalPages];
      } else {
        pages = [1, '...', currentPage, '...', totalPages];
      }
    }

    return (
      <div className="flex justify-center items-center space-x-2 mt-12">
        <button onClick={() => paginate(1)} disabled={currentPage === 1} className={`p-2 rounded border ${currentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-yellow-500 hover:text-white'}`}><FaAngleDoubleLeft /></button>
        <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1} className={`p-2 rounded border ${currentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-yellow-500 hover:text-white'}`}><FaAngleLeft /></button>
        {pages.map((page, index) => (
            <button key={index} onClick={() => typeof page === 'number' && paginate(page)} className={`w-10 h-10 rounded border font-bold flex items-center justify-center transition-colors ${page === currentPage ? 'bg-yellow-500 text-white border-yellow-500' : page === '...' ? 'bg-transparent border-none cursor-default text-gray-500' : 'bg-white hover:bg-yellow-100 text-gray-700'}`}>{page}</button>
        ))}
        <button onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages} className={`p-2 rounded border ${currentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-yellow-500 hover:text-white'}`}><FaAngleRight /></button>
        <button onClick={() => paginate(totalPages)} disabled={currentPage === totalPages} className={`p-2 rounded border ${currentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-yellow-500 hover:text-white'}`}><FaAngleDoubleRight /></button>
      </div>
    );
  };

  const getPageTitle = () => {
    if (!slug) return "Tất Cả Sản Phẩm";
    if (slug.includes('nhan')) return "Bộ Sưu Tập Nhẫn";
    if (slug.includes('day-chuyen')) return "Dây Chuyền Cao Cấp";
    if (slug.includes('bong-tai')) return "Bông Tai Thời Trang";
    if (slug.includes('lac-tay')) return "Lắc Tay & Vòng Tay";
    return slug.replace(/-/g, ' ').toUpperCase();
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 relative">
      
      {/* --- 3. UI POPUP THÔNG BÁO (HIỂN THỊ KHI CÓ STATE) --- */}
      {notification && (
        <div className={`fixed top-24 right-5 z-50 px-6 py-4 rounded shadow-2xl flex items-center gap-3 animate-bounce-in transition-all duration-500 ${
          notification.type === 'error' ? 'bg-red-500' : 'bg-green-500'
        }`}>
          <div className="text-white text-2xl">
            {notification.type === 'error' ? <FaTimesCircle /> : <FaCheckCircle />}
          </div>
          <div className="text-white font-medium">
            {notification.message}
          </div>
          {/* Nút tắt nhanh */}
          <button onClick={() => setNotification(null)} className="text-white/80 hover:text-white ml-4 font-bold">✕</button>
        </div>
      )}
      {/* -------------------------------------------------- */}

      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 uppercase border-b-2 border-yellow-500 inline-block pb-2">
            {getPageTitle()}
          </h1>
        </div>

        {loading ? (
          <div className="text-center text-gray-500 text-xl py-20">Đang tải dữ liệu sản phẩm...</div>
        ) : (
          <div>
            {/* --- PHẦN BỘ LỌC VÀ SẮP XẾP --- */}
            <div className="mb-6 bg-white p-4 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                {/* PHẦN BỘ LỌC GIÁ */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">Khoảng giá</label>
                  <div className="space-y-1">
                    {[
                      { key: 'all', label: 'Tất cả' },
                      { key: '0-1', label: '0-1 triệu' },
                      { key: '1-5', label: '1-5 triệu' },
                      { key: '5-10', label: '5-10 triệu' },
                      { key: '10-20', label: '10-20 triệu' }
                    ].map(range => (
                      <label key={range.key} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded text-xs">
                        <input 
                          type="radio" 
                          name="priceRange"
                          value={range.key}
                          checked={priceRange === range.key}
                          onChange={(e) => setPriceRange(e.target.value)}
                          className="w-3 h-3 text-yellow-600"
                        />
                        <span className="ml-2 text-gray-700">{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* PHẦN SẮP XẾP */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">Sắp xếp</label>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-yellow-500"
                  >
                    <option value="newest">Mới nhất</option>
                    <option value="price-asc">Giá thấp → cao</option>
                    <option value="price-desc">Giá cao → thấp</option>
                  </select>
                </div>

                {/* NÚT RESET & THỐNG KÊ */}
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      setPriceRange('all');
                      setSortBy('newest');
                    }}
                    className="px-3 py-1.5 bg-gray-300 text-gray-800 rounded text-xs font-bold hover:bg-gray-400 transition whitespace-nowrap"
                  >
                    Xóa lọc
                  </button>
                  <span className="text-xs text-gray-600 py-1.5 px-2">
                    {filteredProducts.length} sản phẩm
                  </span>
                </div>
              </div>
            </div>

            {/* --- PHẦN HIỂN THỊ SẢN PHẨM --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 min-h-[500px]">
              
              {currentProducts.length > 0 ? (
                currentProducts.map((product) => {
                  const isUnavailable = product.isStopSelling || product.countInStock === 0;

                  return (
                  <div key={product._id} className={`bg-white rounded-lg shadow hover:shadow-2xl transition-all duration-300 border border-gray-100 group overflow-hidden ${isUnavailable ? 'opacity-80' : ''}`}>
                    
                    <Link to={`/product/${product._id}`} className="block relative pt-[100%] overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className={`absolute top-0 left-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ${isUnavailable ? 'grayscale' : ''}`}
                      />
                      
                      {/* Nhãn trạng thái */}
                      {product.isStopSelling ? (
                         <span className="absolute top-2 right-2 bg-gray-600 text-white text-xs font-bold px-2 py-1 rounded">NGỪNG BÁN</span>
                      ) : product.countInStock === 0 ? (
                         <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">HẾT HÀNG</span>
                      ) : (
                         <span className="absolute top-2 right-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">MỚI</span>
                      )}

                      <span className="absolute bottom-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
                        {product.purchaseCount || 0} lượt bán
                      </span>
                    </Link>

                    <div className="p-4">
                      <Link to={`/product/${product._id}`}>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate hover:text-yellow-600 transition-colors cursor-pointer">
                          {product.name}
                        </h3>
                      </Link>
                      
                      <div className="flex justify-between items-end mt-2">
                        <span className="text-red-600 font-bold text-xl">
                          {product.price.toLocaleString()}đ
                        </span>
                        
                        <button 
                          onClick={() => handleAddToCart(product)}
                          className={`
                            w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors
                            ${isUnavailable 
                                ? 'bg-gray-400 text-white cursor-not-allowed'
                                : 'bg-gray-900 text-white hover:bg-yellow-500 hover:text-black'
                            }
                          `}
                        >
                          <FaShoppingCart />
                        </button>
                      </div>
                    </div>
                  </div>
                )})
              ) : (
                <div className="col-span-4 text-center py-12">
                   <div className="text-6xl mb-4">💎</div>
                   <p className="text-gray-500 text-lg">Không tìm thấy sản phẩm nào khớp với danh mục này.</p>
                   <Link to="/category" className="mt-4 inline-block text-yellow-600 font-bold hover:underline">Quay lại xem tất cả</Link>
                </div>
              )}
            </div>

            {renderPagination()}
          </div>
        )}
      </div>
    </div>
  );
};

export default Category;