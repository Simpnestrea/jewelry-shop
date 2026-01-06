import React, { useState, useMemo, useEffect } from 'react';
import { FaTrash, FaEdit, FaPlus, FaSearch, FaAngleLeft, FaAngleRight, FaExclamationTriangle, FaCheckCircle, FaBox, FaFilter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProductsTab = ({ products = [], deleteProductHandler, updateProductHandler }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  
  // --- 1. STATE QUẢN LÝ XÁC NHẬN & THÔNG BÁO ---
  const [confirmDeleteId, setConfirmDeleteId] = useState(null); 
  const [notification, setNotification] = useState(null);       

  // --- 2. STATE PHÂN TRANG ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; 

  // --- HÀM KIỂM TRA TRẠNG THÁI ---
  const getProductStatus = (product) => {
    if (product.isStopSelling) return 'discontinued'; 
    if (product.countInStock > 0) return 'inStock';   
    return 'outOfStock';                                      
  };

  // --- HÀM XỬ LÝ TRẠNG THÁI ---
  const handleStatusChange = (id, newStatus) => {
    if (updateProductHandler) {
      updateProductHandler(id, newStatus);
    }
  };

  // --- HÀM XỬ LÝ XÓA SẢN PHẨM ---
  const handleDeleteConfirm = async () => {
    if (confirmDeleteId) {
        await deleteProductHandler(confirmDeleteId);
        setNotification("Đã xóa sản phẩm thành công!");
        setConfirmDeleteId(null);
        setTimeout(() => setNotification(null), 3000);
    }
  };

  // --- LỌC SẢN PHẨM ---
  const filteredProducts = useMemo(() => {
    if (!Array.isArray(products)) return [];

    return products.filter(product => {
      const productName = product.name ? product.name.toLowerCase() : '';
      const productId = product._id ? product._id : '';

      const matchSearch = searchQuery === '' || 
        productName.includes(searchQuery.toLowerCase()) ||
        productId.includes(searchQuery);

      const matchCategory = selectedCategory === '' || product.category === selectedCategory;

      const currentStatus = getProductStatus(product);
      const matchStatus = selectedStatus === '' || currentStatus === selectedStatus;

      return matchSearch && matchCategory && matchStatus;
    });
  }, [products, searchQuery, selectedCategory, selectedStatus]);

  // --- AUTO RESET TRANG KHI LỌC ---
  useEffect(() => {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (currentPage > totalPages && totalPages > 0) {
        setCurrentPage(1);
    }
  }, [filteredProducts.length, currentPage, itemsPerPage]);

  // --- TÍNH TOÁN PHÂN TRANG ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // --- KHAI BÁO HÀM PAGINATE (ĐÃ BỔ SUNG) ---
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const categories = useMemo(() => {
    if (!Array.isArray(products)) return [];
    const cats = [...new Set(products.map(p => p.category))];
    return cats.sort();
  }, [products]);

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* --- A. POPUP XÁC NHẬN XÓA --- */}
      {confirmDeleteId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[60] animate-fade-in">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 text-center border border-gray-100 transform transition-all scale-100">
                <div className="text-red-500 text-5xl mb-4 flex justify-center animate-pulse">
                    <FaExclamationTriangle />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Xác nhận xóa?</h3>
                <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                    Hành động này sẽ xóa vĩnh viễn sản phẩm khỏi hệ thống.
                </p>
                <div className="flex gap-3">
                    <button 
                        onClick={() => setConfirmDeleteId(null)}
                        className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    >
                        Hủy bỏ
                    </button>
                    <button 
                        onClick={handleDeleteConfirm}
                        className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 shadow-md hover:shadow-lg transition-all"
                    >
                        Xóa ngay
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* --- B. THÔNG BÁO XANH --- */}
      {notification && (
        <div className="fixed top-24 right-5 z-[100] px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce-in bg-white border-l-4 border-green-500">
          <div className="text-green-500 text-2xl"><FaCheckCircle /></div>
          <div className="text-gray-700 font-medium text-sm">{notification}</div>
          <button onClick={() => setNotification(null)} className="text-gray-400 hover:text-gray-600 ml-4 font-bold text-lg">✕</button>
        </div>
      )}

      {/* --- HEADER CARD --- */}
      <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-white p-6 rounded-2xl border border-yellow-100 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <div className="flex items-center gap-3 mb-1">
                    <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
                        <FaBox className="text-xl" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Danh Sách Sản Phẩm</h2>
                </div>
                <p className="text-gray-500 text-sm ml-11">Quản lý kho hàng, giá cả và trạng thái kinh doanh.</p>
            </div>
            
            <div className="flex gap-3">
                <div className="bg-white px-5 py-3 rounded-xl border border-gray-100 shadow-sm text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Tổng SP</p>
                    <p className="text-2xl font-bold text-yellow-600 leading-none">{products.length}</p>
                </div>
                <Link 
                    to="/admin/product/create" 
                    className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-yellow-600 flex items-center shadow-lg hover:shadow-xl transition-all duration-300"
                >
                    <FaPlus className="mr-2" /> Thêm Mới
                </Link>
            </div>
        </div>
      </div>

      {/* --- FILTER BAR --- */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm tên hoặc mã SP..." 
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all outline-none text-sm"
          />
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative">
             <select 
                value={selectedCategory}
                onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
                className="pl-4 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow-400 outline-none text-sm text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors appearance-none min-w-[150px]"
             >
                <option value="">Tất cả danh mục</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
             </select>
             <FaFilter className="absolute right-3 top-3 text-gray-400 text-xs pointer-events-none"/>
          </div>
          
          <select 
            value={selectedStatus}
            onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow-400 outline-none text-sm text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <option value="">Tất cả trạng thái</option>
            <option value="inStock">Còn hàng</option>
            <option value="outOfStock">Hết hàng</option>
            <option value="discontinued">Ngừng bán</option>
          </select>
        </div>
      </div>

      {/* --- BẢNG DỮ LIỆU --- */}
      <div className="overflow-hidden border border-gray-200 rounded-xl shadow-sm bg-white min-h-[400px]">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 text-left">
              <th className="px-6 py-4 font-semibold w-12">#</th>
              <th className="px-6 py-4 font-semibold">Mã SP</th>
              <th className="px-6 py-4 font-semibold w-24">Hình ảnh</th>
              <th className="px-6 py-4 font-semibold">Tên sản phẩm</th>
              <th className="px-6 py-4 font-semibold">Danh mục</th>
              <th className="px-6 py-4 font-semibold">Giá bán</th>
              <th className="px-6 py-4 font-semibold text-center">Kho</th>
              <th className="px-6 py-4 font-semibold">Trạng thái (Sửa nhanh)</th>
              <th className="px-6 py-4 font-semibold text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {currentItems.map((product, index) => {
              const currentStatus = getProductStatus(product);
              
              let statusClass = "border-gray-200 text-gray-600 bg-gray-50"; 
              if (currentStatus === 'inStock') statusClass = "bg-green-50 text-green-700 border-green-200 font-semibold";
              if (currentStatus === 'outOfStock') statusClass = "bg-red-50 text-red-600 border-red-200 font-semibold";
              if (currentStatus === 'discontinued') statusClass = "bg-gray-100 text-gray-400 border-gray-200 italic line-through";

              const realIndex = indexOfFirstItem + index + 1;

              return (
                <tr key={product._id} className="hover:bg-gray-50 transition-colors duration-150 group">
                  <td className="px-6 py-4 font-medium text-gray-400">{realIndex}</td>
                  
                  <td className="px-6 py-4 font-mono text-xs font-bold text-gray-500 group-hover:text-blue-600 transition-colors">
                    #{product._id.substring(0, 8).toUpperCase()}
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="w-12 h-12 rounded-lg border border-gray-200 overflow-hidden bg-white p-1">
                      <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-800 mb-1 truncate max-w-[200px]" title={product.name}>{product.name}</div>
                    {product.productCollection && (
                         <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-600 uppercase tracking-wide">
                            {product.productCollection}
                         </span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-600">{product.category}</span>
                  </td>

                  <td className="px-6 py-4 font-bold text-gray-800">{product.price.toLocaleString()}đ</td>

                  <td className="px-6 py-4 text-center">
                    <span className={`inline-block min-w-[30px] text-center ${product.countInStock === 0 ? 'text-red-500 font-bold' : 'text-gray-600'}`}>
                      {product.countInStock}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <select 
                      value={currentStatus}
                      onChange={(e) => handleStatusChange(product._id, e.target.value)}
                      className={`border rounded-lg px-3 py-1.5 text-xs focus:outline-none cursor-pointer w-full focus:ring-2 focus:ring-yellow-200 transition-all ${statusClass}`}
                    >
                      <option value="inStock">● Còn hàng</option>
                      <option value="outOfStock">● Hết hàng</option>
                      <option value="discontinued">● Ngừng bán</option>
                    </select>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                      <Link 
                        to={`/admin/product/${product._id}/edit`} 
                        className="p-2 bg-white border border-gray-200 text-blue-500 rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-all shadow-sm" 
                        title="Sửa"
                      >
                        <FaEdit />
                      </Link>
                      
                      <button 
                        onClick={() => setConfirmDeleteId(product._id)} 
                        className="p-2 bg-white border border-gray-200 text-red-500 rounded-lg hover:bg-red-50 hover:border-red-200 transition-all shadow-sm" 
                        title="Xóa"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="flex flex-col items-center opacity-50">
                <FaBox className="text-6xl text-gray-300 mb-4" />
                <p className="text-gray-500 font-medium">
                    {products.length === 0 ? 'Chưa có sản phẩm nào.' : 'Không tìm thấy sản phẩm phù hợp.'}
                </p>
            </div>
          </div>
        )}
      </div>

      {/* --- THANH PHÂN TRANG --- */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6 pb-8">
            <button 
                onClick={() => paginate(currentPage - 1)} 
                disabled={currentPage === 1} 
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                <FaAngleLeft />
            </button>
            
            <div className="flex gap-1">
                {[...Array(totalPages)].map((_, i) => (
                    <button
                        key={i}
                        onClick={() => paginate(i + 1)}
                        className={`w-9 h-9 flex items-center justify-center rounded-lg font-bold text-sm transition-all shadow-sm ${
                            currentPage === i + 1 
                            ? 'bg-yellow-500 text-white border-yellow-500 transform scale-105' 
                            : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

            <button 
                onClick={() => paginate(currentPage + 1)} 
                disabled={currentPage === totalPages} 
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                <FaAngleRight />
            </button>
        </div>
      )}

    </div>
  );
};

export default ProductsTab;