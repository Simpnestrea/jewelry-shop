import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product, variant = 'grid' }) => {
  const { addToCart } = useContext(CartContext);

  if (variant === 'favorite') {
    // Hiển thị dạng sản phẩm yêu thích (5 cột × 2 hàng)
    return (
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group border border-gray-100">
        <div className="relative">
          <Link to={`/product/${product._id}`} className="block overflow-hidden pt-[100%] relative">
            <img src={product.image} alt={product.name} className="absolute top-0 left-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
          </Link>
          <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 z-10">
            <FaHeart />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black to-transparent p-3 pt-8">
            <div className="text-white flex items-center justify-between">
              <div className="flex items-center space-x-1">
                <span className="text-lg">🔥</span>
                <span className="text-sm font-bold">{product.purchaseCount || 0} lượt</span>
              </div>
              {product.purchaseCount > 100 && <span className="animate-pulse text-yellow-300 text-lg">⭐</span>}
            </div>
          </div>
        </div>
        <div className="p-4 text-center">
          <Link to={`/product/${product._id}`}>
            <h3 className="text-sm font-medium text-gray-800 mb-2 line-clamp-2 hover:text-yellow-600 transition-colors">{product.name}</h3>
          </Link>
          <div className="text-gray-900 font-bold text-lg mb-3">{product.price.toLocaleString()} VNĐ</div>
          <button onClick={() => addToCart(product)} className="bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-yellow-500 hover:text-black transition-all duration-300 text-xs font-semibold w-full active:scale-95 shadow-md">
            Thêm vào giỏ
          </button>
        </div>
      </div>
    );
  }

  if (variant === 'category') {
    // Hiển thị dạng danh mục (4 cột)
    return (
      <div className="bg-white rounded-lg shadow hover:shadow-2xl transition-all duration-300 border border-gray-100 group overflow-hidden">
        <Link to={`/product/${product._id}`} className="block relative pt-[100%] overflow-hidden">
          <img src={product.image} alt={product.name} className="absolute top-0 left-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
          <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">MỚI</span>
          {product.purchaseCount > 100 && (
            <span className="absolute top-2 right-16 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded animate-pulse">🔥 HOT</span>
          )}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black to-transparent p-3 pt-6 text-white text-xs font-bold flex items-center justify-between">
            <span>🔥 {product.purchaseCount || 0}</span>
            {product.purchaseCount > 150 && <span className="text-yellow-300">⭐ BEST</span>}
          </div>
        </Link>

        <div className="p-4">
          <Link to={`/product/${product._id}`}>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate hover:text-yellow-600 transition-colors cursor-pointer">
              {product.name}
            </h3>
          </Link>

          <div className="flex justify-between items-end mt-2">
            <span className="text-red-600 font-bold text-xl">{product.price.toLocaleString()}đ</span>
            <button onClick={() => addToCart(product)} className="bg-gray-900 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-colors shadow-lg">
              <FaShoppingCart />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Default: sale variant (khuyến mãi) - 4 cột
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-red-100 group relative">
      {product.discount > 0 && (
        <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10 shadow-sm">
          -{product.discount}%
        </div>
      )}
      <Link to={`/product/${product._id}`} className="block overflow-hidden relative pt-[100%]">
        <img src={product.image} alt={product.name} className="absolute top-0 left-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black to-transparent p-3 pt-6">
          <div className="text-white flex items-center justify-between text-xs font-bold">
            <span>🔥 {product.purchaseCount || 0}</span>
            {product.purchaseCount > 100 && <span className="animate-pulse text-yellow-300">HOT</span>}
          </div>
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="text-base font-semibold text-gray-800 mb-1 truncate hover:text-yellow-600 transition-colors">{product.name}</h3>
        </Link>
        <div className="flex items-center space-x-3 mb-3">
          <span className="text-red-600 font-bold text-lg">
            {product.discount > 0 ? (product.price * (1 - product.discount / 100)).toLocaleString() : product.price.toLocaleString()}đ
          </span>
          {product.discount > 0 && <span className="text-gray-400 text-sm line-through">{product.price.toLocaleString()}đ</span>}
        </div>
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-xs text-gray-600 font-semibold">
            <span>Độ phổ biến</span>
            <span className="text-orange-600 font-bold">{product.purchaseCount || 0}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-orange-400 to-red-500 h-2 rounded-full transition-all" style={{ width: `${Math.min((product.purchaseCount || 0) / 5, 100)}%` }}></div>
          </div>
        </div>
        <button onClick={() => addToCart(product)} className="w-full bg-white text-red-600 border border-red-600 py-2 rounded-full font-bold hover:bg-red-600 hover:text-white transition-colors text-sm">
          Mua Ngay
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
