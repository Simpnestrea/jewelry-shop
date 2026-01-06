import React, { useState, useMemo, useEffect } from 'react';
import { FaTrash, FaPlus, FaSearch, FaAngleLeft, FaAngleRight, FaExclamationTriangle, FaCheckCircle, FaTags, FaSave, FaSpinner, FaPercentage } from 'react-icons/fa';

const PromotionTab = ({ products = [], loading = false, updateProductHandler, deleteProductHandler }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [confirmRemoveId, setConfirmRemoveId] = useState(null);
  const [notification, setNotification] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [discountValues, setDiscountValues] = useState({});
  const [changedDiscounts, setChangedDiscounts] = useState({});
  const itemsPerPage = 10;

  // --- 1. LỌC SẢN PHẨM ---
  const filteredProducts = useMemo(() => {
    if (!Array.isArray(products)) return [];
    return products.filter((product) => {
      const productName = product.name ? product.name.toLowerCase() : '';
      const matchesSearch = productName.includes(searchQuery.toLowerCase()) || product._id.includes(searchQuery);
      const matchesCategory = selectedCategory === '' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  // --- 2. XỬ LÝ PHÂN TRANG ---
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
        setCurrentPage(1);
    }
  }, [filteredProducts.length, currentPage, totalPages]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const categories = useMemo(() => {
    if (!Array.isArray(products)) return [];
    const cats = [...new Set(products.map(p => p.category))];
    return cats.sort();
  }, [products]);

  const promotionCount = Array.isArray(products) ? products.filter(p => p.isPromotional).length : 0;

  // --- CÁC HÀM XỬ LÝ ---
  const handleTogglePromotion = async (id, isCurrentlyPromotional) => {
    try {
      const updates = { isPromotional: !isCurrentlyPromotional };
      await updateProductHandler(id, updates);
      
      const action = isCurrentlyPromotional ? 'xóa khỏi' : 'thêm vào';
      setNotification(`Đã ${action} danh sách khuyến mãi!`);
      setTimeout(() => setNotification(null), 3000);
    } catch (error) {
      console.error('Lỗi cập nhật:', error);
    }
  };

  const handleRemoveConfirm = async () => {
    if (confirmRemoveId) {
      await handleTogglePromotion(confirmRemoveId, true);
      setConfirmRemoveId(null);
    }
  };

  // --- XỬ LÝ INPUT GIẢM GIÁ ---
  const handleDiscountChange = (productId, newDiscount) => {
    if (newDiscount === '') {
        setDiscountValues(prev => ({ ...prev, [productId]: '' }));
        return;
    }

    let numValue = parseInt(newDiscount);
    if (isNaN(numValue)) numValue = 0;
    
    if (numValue > 100) numValue = 100;
    if (numValue < 0) numValue = 0;

    setDiscountValues(prev => ({ ...prev, [productId]: numValue }));
    setChangedDiscounts(prev => ({ ...prev, [productId]: true }));
  };

  const handleSaveDiscount = async (productId) => {
    try {
      const rawValue = discountValues[productId];
      const numValue = (rawValue === '' || rawValue === undefined) ? 0 : rawValue;

      const updates = { discount: numValue };
      await updateProductHandler(productId, updates);
      
      setChangedDiscounts(prev => ({ ...prev, [productId]: false }));
      setNotification('Đã cập nhật mức giảm giá!');
      setTimeout(() => setNotification(null), 3000);
    } catch (error) {
      setNotification('Lỗi: Không thể lưu!');
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const handleKeyDown = (e, productId) => {
    if (e.key === 'Enter') {
        handleSaveDiscount(productId);
    }
  };

  const calculateDiscountedPrice = (price, discount) => {
    if (!discount) return price;
    return Math.round(price * (1 - discount / 100));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* GLOBAL NOTIFICATION */}
      {notification && (
        <div className="fixed top-24 right-5 z-[100] px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce-in bg-white border-l-4 border-green-500">
          <div className="text-green-500 text-2xl"><FaCheckCircle /></div>
          <div className="text-gray-700 font-medium text-sm">{notification}</div>
          <button onClick={() => setNotification(null)} className="text-gray-400 hover:text-gray-600 ml-4 font-bold text-lg">✕</button>
        </div>
      )}

      {/* POPUP XÁC NHẬN XÓA */}
      {confirmRemoveId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[60] animate-fade-in">
          <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 text-center border border-gray-100 transform transition-all scale-100">
            <div className="text-yellow-500 text-5xl mb-4 flex justify-center animate-pulse">
              <FaExclamationTriangle />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Xác nhận gỡ bỏ?</h3>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">Sản phẩm này sẽ bị xóa khỏi chương trình "Khuyến Mãi Đặc Biệt".</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmRemoveId(null)} className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">Hủy</button>
              <button onClick={handleRemoveConfirm} className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 shadow-md hover:shadow-lg transition-all">Xóa ngay</button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER CARD */}
      <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-white p-6 rounded-2xl border border-yellow-100 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <div className="flex items-center gap-3 mb-1">
                    <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
                        <FaTags className="text-xl" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Quản Lý Khuyến Mãi</h2>
                </div>
                <p className="text-gray-500 text-sm ml-11">Thêm sản phẩm vào mục "Sale Sốc" trên trang chủ.</p>
            </div>
            
            <div className="bg-white px-5 py-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
                <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Đang khuyến mãi</p>
                    <p className="text-2xl font-bold text-yellow-600 leading-none">{promotionCount}</p>
                </div>
                <FaPercentage className="text-gray-200 text-4xl" />
            </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm tên hoặc mã SP..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all outline-none text-sm"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow-400 outline-none text-sm text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <option value="">Tất cả danh mục</option>
            {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
          </select>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory(''); setCurrentPage(1); }}
            className="px-6 py-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm whitespace-nowrap"
          >
            Làm mới bộ lọc
          </button>
      </div>

      {/* MAIN TABLE */}
      <div className="overflow-hidden border border-gray-200 rounded-xl shadow-sm bg-white min-h-[400px]">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 text-left">
              <th className="px-6 py-4 font-semibold w-16">#</th>
              <th className="px-6 py-4 font-semibold">Mã SP</th>
              <th className="px-6 py-4 font-semibold w-24">Hình ảnh</th>
              <th className="px-6 py-4 font-semibold">Tên sản phẩm</th>
              {/* CỘT GIÁ GỐC (ĐÃ SỬA CĂN GIỮA) */}
              <th className="px-6 py-4 font-semibold text-center w-32">Giá Gốc</th>
              <th className="px-6 py-4 font-semibold text-center w-40">% Giảm</th>
              <th className="px-6 py-4 font-semibold text-center w-32">Sau Giảm</th>
              <th className="px-6 py-4 font-semibold text-center w-40">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {loading ? (
              <tr>
                <td colSpan="8" className="text-center py-24">
                  <div className="flex flex-col items-center justify-center">
                    <FaSpinner className="animate-spin text-3xl text-yellow-500 mb-4" />
                    <span className="text-gray-400 font-medium">Đang tải dữ liệu...</span>
                  </div>
                </td>
              </tr>
            ) : currentItems.length > 0 ? (
              currentItems.map((product, index) => {
                const isPromo = product.isPromotional;
                const currentDiscount = discountValues[product._id] !== undefined ? discountValues[product._id] : (product.discount || 0);
                const discountedPrice = calculateDiscountedPrice(product.price, currentDiscount);
                const hasChanged = changedDiscounts[product._id];

                return (
                <tr key={product._id} className={`group transition-colors duration-150 ${isPromo ? 'bg-yellow-50/30 hover:bg-yellow-50/60' : 'hover:bg-gray-50'}`}>
                  <td className="px-6 py-4 font-medium text-gray-400">{indexOfFirstItem + index + 1}</td>
                  <td className="px-6 py-4 font-mono text-xs font-bold text-gray-500 group-hover:text-blue-600 transition-colors">
                    #{product._id.substring(0, 8).toUpperCase()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-12 h-12 rounded-lg border border-gray-200 overflow-hidden bg-white p-1">
                        <img src={product.image} alt="" className="w-full h-full object-contain" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-800 mb-1 truncate max-w-[200px]" title={product.name}>{product.name}</div>
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-500 uppercase tracking-wide">
                        {product.category}
                    </span>
                  </td>
                  
                  {/* GIÁ GỐC (ĐÃ SỬA STYLE ĐỂ GIỐNG PRODUCTS TAB) */}
                  <td className="px-6 py-4 text-center font-bold text-gray-800">
                    {product.price.toLocaleString()}đ
                  </td>

                  <td className="px-6 py-4 text-center">
                    {isPromo ? (
                      <div className="flex items-center justify-center gap-2 relative">
                        <div className="relative">
                            <input
                            type="number"
                            min="0"
                            max="100"
                            value={currentDiscount}
                            onChange={(e) => handleDiscountChange(product._id, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, product._id)}
                            className="w-16 pl-2 pr-1 py-1.5 border border-gray-300 rounded-md text-center font-bold text-gray-800 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition-all shadow-sm"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-normal pointer-events-none">%</span>
                        </div>
                        
                        <button 
                            onClick={() => handleSaveDiscount(product._id)} 
                            className={`p-2 rounded-md transition-all duration-300 shadow-sm ${hasChanged 
                                ? 'bg-green-500 text-white hover:bg-green-600 opacity-100 translate-x-0' 
                                : 'bg-gray-200 text-gray-400 opacity-0 -translate-x-2 pointer-events-none'}`}
                            title="Lưu (Enter)"
                        >
                            <FaSave />
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-400 text-xs italic">Chưa kích hoạt</span>
                    )}
                  </td>

                  {/* GIÁ SAU GIẢM (HIỂN THỊ ĐƠN GIẢN HƠN) */}
                  <td className="px-6 py-4 text-center">
                    {isPromo ? (
                      <div className="flex flex-col items-center">
                        <span className="font-bold text-red-600">{discountedPrice.toLocaleString()}đ</span>
                      </div>
                    ) : <span className="text-gray-300">-</span>}
                  </td>

                  <td className="px-6 py-4 text-center">
                    {isPromo ? (
                        <button 
                            onClick={() => setConfirmRemoveId(product._id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-bold hover:bg-red-100 hover:text-red-600 hover:pl-2 hover:pr-4 transition-all duration-300 group/btn"
                        >
                            <span className="group-hover/btn:hidden flex items-center gap-1"><FaCheckCircle/> Đã chọn</span>
                            <span className="hidden group-hover/btn:flex items-center gap-1"><FaTrash/> Gỡ bỏ</span>
                        </button>
                    ) : (
                        <button 
                            onClick={() => handleTogglePromotion(product._id, false)}
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white border border-gray-300 text-gray-600 rounded-full text-xs font-bold hover:bg-yellow-500 hover:text-white hover:border-yellow-500 transition-all duration-200 shadow-sm"
                        >
                            <FaPlus className="text-[10px]" /> Thêm vào
                        </button>
                    )}
                  </td>
                </tr>
              )})
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-20">
                  <div className="flex flex-col items-center opacity-50">
                    <FaTags className="text-6xl text-gray-300 mb-4" />
                    <p className="text-gray-500 font-medium">Không tìm thấy sản phẩm nào.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && !loading && (
        <div className="flex items-center justify-center gap-2 mt-6 pb-8">
          <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"><FaAngleLeft /></button>
          
          <div className="flex gap-1">
             {Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, currentPage - 3), Math.min(totalPages, currentPage + 2)).map((page) => (
            <button key={page} onClick={() => setCurrentPage(page)} className={`w-9 h-9 flex items-center justify-center rounded-lg font-bold text-sm transition-all shadow-sm ${currentPage === page ? 'bg-yellow-500 text-white border-yellow-500 transform scale-105' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{page}</button>
          ))}
          </div>

          <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"><FaAngleRight /></button>
        </div>
      )}
    </div>
  );
};

export default PromotionTab;