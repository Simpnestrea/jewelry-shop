import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { FaShoppingCart, FaArrowLeft, FaCheck, FaTimes, FaBan } from 'react-icons/fa';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
        // Kiểm tra xem trường trạng thái tên là gì (isStopSelling, status, hay active...)
        console.log("Dữ liệu sản phẩm:", data); 
        setLoading(false);
      } catch (error) {
        console.error("Lỗi:", error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="text-center py-20">Đang tải chi tiết...</div>;
  if (!product) return <div className="text-center py-20">Không tìm thấy sản phẩm</div>;

  // --- LOGIC XÁC ĐỊNH TRẠNG THÁI ---
  // Thay 'isStopSelling' bằng tên trường thực tế trong DB của bạn
  const isStopped = product.isStopSelling === true; 
  const isOutOfStock = product.countInStock === 0;
  const canBuy = !isStopped && !isOutOfStock;

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <Link to="/" className="inline-flex items-center text-gray-600 hover:text-yellow-600 mb-8 transition">
        <FaArrowLeft className="mr-2" /> Quay lại trang chủ
      </Link>

      <div className="flex flex-col md:flex-row gap-10">
        
        {/* --- CỘT TRÁI: HÌNH ẢNH --- */}
        <div className="md:w-1/2">
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden relative group">
            <img 
              src={product.image} 
              alt={product.name} 
              className={`w-full h-[500px] object-cover transition-transform duration-700 ${canBuy ? 'group-hover:scale-105' : 'grayscale'}`} 
            />
            {/* Overlay nếu ngừng bán */}
            {isStopped && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <span className="text-white text-2xl font-bold uppercase border-4 border-white p-4 transform -rotate-12">
                  Ngừng kinh doanh
                </span>
              </div>
            )}
          </div>
        </div>

        {/* --- CỘT PHẢI: THÔNG TIN --- */}
        <div className="md:w-1/2 space-y-6">
          
          {/* Tên & Giá */}
          <div>
            <h1 className="text-3xl font-arial font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-sm text-gray-500 mb-4">Mã SP: {product._id.substring(0, 8).toUpperCase()}</p>
            <div className="space-y-3">
              <div className="text-3xl font-bold text-red-600">
                {product.price.toLocaleString()} VNĐ
              </div>
              <div className="flex items-center space-x-3 bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-orange-500 px-4 py-3 rounded-lg shadow-sm">
                <span className="text-2xl">🔥</span>
                <div>
                  <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide">Lượt bán</p>
                  <p className="text-xl font-bold text-orange-600">{product.purchaseCount || 0}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trạng thái (ĐÃ SỬA) */}
          <div className="flex items-center space-x-4 border-y border-gray-100 py-4">
            <span className="font-bold text-gray-700">Tình trạng:</span>
            {isStopped ? (
              <span className="flex items-center text-gray-500 font-medium">
                <FaBan className="mr-1" /> Ngừng bán
              </span>
            ) : !isOutOfStock ? (
              <span className="flex items-center text-green-500 font-medium">
                <FaCheck className="mr-1" /> Còn hàng
              </span>
            ) : (
              <span className="flex items-center text-red-500 font-medium">
                <FaTimes className="mr-1" /> Hết hàng
              </span>
            )}
          </div>

          {/* Mô tả chi tiết */}
          <div>
            <h3 className="font-bold text-gray-800 mb-2">Mô tả sản phẩm:</h3>
            <p className="text-gray-600 leading-relaxed text-justify">
              {product.description}
            </p>
          </div>

          {/* Thông số kỹ thuật */}
          <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg text-sm">
            <div>
              <span className="block text-gray-500">Loại trang sức:</span>
              <span className="font-semibold text-gray-800">{product.category}</span>
            </div>
            <div>
              <span className="block text-gray-500">Chất liệu:</span>
              <span className="font-semibold text-gray-800">{product.material || "Vàng 18K / Bạch kim"}</span>
            </div>
          </div>

          {/* Nút hành động (ĐÃ SỬA) */}
          <div className="pt-4">
            <button 
              onClick={() => addToCart(product)}
              disabled={!canBuy}
              className={`w-full py-4 rounded-full font-bold text-lg shadow-lg flex justify-center items-center transition-all duration-300 ${
                canBuy 
                ? "bg-gray-900 text-white hover:bg-yellow-600 cursor-pointer active:scale-95" 
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              <FaShoppingCart className="mr-2" /> 
              {isStopped 
                ? "SẢN PHẨM NGỪNG KINH DOANH" 
                : (isOutOfStock ? "TẠM HẾT HÀNG" : "THÊM VÀO GIỎ NGAY")
              }
            </button>
          </div>

          {/* Cam kết */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs text-gray-500 mt-6">
            <div>✓ Bảo hành trọn đời</div>
            <div>✓ Đổi trả 30 ngày</div>
            <div>✓ FreeShip toàn quốc</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;