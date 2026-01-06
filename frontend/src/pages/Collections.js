// File: src/pages/Collection.js

import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
// [CẬP NHẬT] Import thêm icon cho Popup và UI
import { FaShoppingCart, FaArrowRight, FaAngleDoubleLeft, FaAngleLeft, FaAngleRight, FaAngleDoubleRight, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

// --- DANH SÁCH 3 BỘ SƯU TẬP ---
const MAIN_COLLECTIONS = [
  { 
    title: "BST Mùa Xuân 2026",
    slug: "spring-collection-2026", 
    label: "BST Mùa Xuân 2026"
  },
  { 
    title: "Wedding Season 2025", 
    slug: "wedding-season-2025",
    label: "Mùa Cưới 2025"
  },
  { 
    title: "Diamond Ring", 
    slug: "diamond-ring",
    label: "Nhẫn Kim Cương"
  }
];

// --- HÀM XÓA DẤU ---
function removeVietnameseTones(str) {
  if (!str) return "";
  str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
  str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
  str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
  str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
  str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
  str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
  str = str.replace(/đ/g, "d");
  str = str.replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, ""); 
  return str;
}

const Collection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const { slug } = useParams(); 

  // --- 1. STATE QUẢN LÝ POPUP THÔNG BÁO ---
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  // --- 2. HÀM XỬ LÝ THÊM GIỎ HÀNG ---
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
    // Thành công
    addToCart(product);
    showNotification('Đã thêm sản phẩm vào giỏ hàng thành công!', 'success');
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
        console.error("Lỗi tải dữ liệu:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // =========================================================
  // LOGIC RENDER POPUP
  // =========================================================
  const renderNotification = () => {
    if (!notification) return null;
    return (
        <div className={`fixed top-24 right-5 z-50 px-6 py-4 rounded shadow-2xl flex items-center gap-3 animate-bounce-in transition-all duration-500 ${
          notification.type === 'error' ? 'bg-red-500' : 'bg-green-500'
        }`}>
          <div className="text-white text-2xl">
            {notification.type === 'error' ? <FaTimesCircle /> : <FaCheckCircle />}
          </div>
          <div className="text-white font-medium">
            {notification.message}
          </div>
          <button onClick={() => setNotification(null)} className="text-white/80 hover:text-white ml-4 font-bold">✕</button>
        </div>
    );
  };

  // =========================================================
  // TRƯỜNG HỢP 1: CÓ SLUG -> HIỆN TRANG CHI TIẾT
  // =========================================================
  if (slug) {
    const filteredProducts = products.filter((product) => {
        const cleanSlug = slug.replace(/-/g, ' ').toLowerCase(); 
        const cleanCollection = removeVietnameseTones(product.productCollection || "").toLowerCase();
        return cleanCollection.includes(cleanSlug);
    });

    // Tìm collection hiện tại để lấy hero image
    const currentCollection = MAIN_COLLECTIONS.find(c => c.slug === slug);
    
    const collectionHeroImages = {
      "spring-collection-2026": "https://cdn.pnj.io/images/detailed/131/bo-trang-suc-vang-14k-dinh-da-moon-pnj-su-gia-mua-xuan-00015-00026.png",
      "wedding-season-2025": "https://huythanhjewelry.vn/storage/photos/uploads/nhan-cuoi-moi-nhat_1722586461.jpg",
      "diamond-ring": "https://cloud.huythanhjewelry.vn/storage/photos/shares/01upload/1752811124/ndino355ldiavt2_1752834327.jpg"
    };

    const collectionDescriptions = {
      "spring-collection-2026": "BST Mùa Xuân 2026 mang đến những thiết kế tươi sáng, tinh tế với những đường nét mềm mại. Mỗi chiếc nhẫn là lời kể về sự tái sinh, hy vọng và vẻ đẹp tự nhiên.",
      "wedding-season-2025": "Mùa Cưới 2025 là mùa của tình yêu và cam kết. Bộ sưu tập này gồm những chiếc nhẫn cưới độc đáo, mỗi thiết kế đều mang ý nghĩa sâu sắc về sự gắn kết vĩnh viễn.",
      "diamond-ring": "Nhẫn Kim Cương tự nhiên - biểu tượng của vẻ đẹp bền vững và quý phái. Mỗi viên kim cương được chọn lọc kỹ lưỡng, kết hợp với vàng cao cấp tạo nên những tác phẩm vô cùng lộng lẫy."
    };
    
    const heroImage = collectionHeroImages[slug] || filteredProducts[0]?.image;
    const description = collectionDescriptions[slug] || "Khám phá bộ sưu tập đặc biệt này với các thiết kế độc quyền.";

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    const paginate = (pageNumber) => {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const getPageTitle = () => `BỘ SƯU TẬP ${slug.replace(/-/g, ' ').toUpperCase()}`;

    return (
      <div className="bg-white min-h-screen py-10 relative">
        {renderNotification()}
        <div className="container mx-auto px-4 mb-12">
          <div className="text-center">
             <h1 className="text-4xl font-bold text-[#000000] uppercase relative inline-block pb-3 mb-6">
                {getPageTitle()}
                <span className="absolute bottom-0 left-0 w-full h-[3px] bg-yellow-500"></span>
             </h1>
             <p className="text-gray-700 text-base leading-relaxed max-w-3xl mx-auto">
                {description}
             </p>
          </div>
        </div>

        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-20">Đang tải...</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-hidden">
                {/* BÊN TRÁI: HERO IMAGE */}
                <div className="lg:col-span-1 flex items-center justify-center">
                  <div className="overflow-hidden rounded-lg border border-gray-200 w-full h-96">
                    <img 
                      src={heroImage} 
                      alt={currentCollection?.label} 
                      className="w-full h-full object-contain" 
                    />
                  </div>
                </div>

                {/* BÊN PHẢI: GRID 3x2 SẢN PHẨM */}
                <div className="lg:col-span-2">
                  <div className="grid grid-cols-3 gap-8">
                    {filteredProducts.slice(0, 6).map((product) => (
                      <div key={product._id} className="group text-center">
                        <Link to={`/product/${product._id}`} className="block mb-3 relative overflow-hidden rounded-lg bg-gray-100 h-48">
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" 
                          />
                          {product.productCollection && (
                            <span className="absolute top-2 left-2 bg-black/70 text-white text-[8px] font-bold px-2 py-1 rounded uppercase">
                              {product.productCollection.slice(0, 10)}
                            </span>
                          )}
                        </Link>
                        <Link to={`/product/${product._id}`}>
                          <h4 className="text-sm font-semibold text-gray-800 truncate group-hover:text-yellow-600 mb-2">{product.name}</h4>
                        </Link>
                        <div className="flex flex-col items-center">
                          <span className="text-red-600 font-bold text-sm mb-2">{product.price.toLocaleString()}đ</span>
                          <button 
                            onClick={() => handleAddToCart(product)} 
                            className="w-7 h-7 rounded-full flex items-center justify-center bg-yellow-500 text-white hover:bg-yellow-600 transition-colors shadow-sm"
                          >
                            <FaShoppingCart size={11} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Phân trang nếu có nhiều sản phẩm */}
                  {filteredProducts.length > 6 && (
                    <div className="text-center">
                      <p className="text-gray-600 mb-4">Tổng cộng {filteredProducts.length} sản phẩm</p>
                    </div>
                  )}
                </div>
              </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================
  // TRƯỜNG HỢP 2: KHÔNG CÓ SLUG -> HIỆN TRANG TỔNG QUAN
  // =========================================================
  return (
    <div className="bg-white min-h-screen pb-20 relative">
      {renderNotification()}
      <div className="container mx-auto px-4 pt-16 mb-16 text-center">
         <h1 className="text-4xl font-bold text-[#000000] uppercase relative inline-block pb-3">
             Thế Giới Bộ Sưu Tập
             <span className="absolute bottom-0 left-0 w-full h-[3px] bg-yellow-500"></span>
         </h1>
         <p className="mt-4 text-gray-600">Khám phá những tuyệt tác trang sức độc quyền</p>
      </div>

      <div className="container mx-auto px-4 space-y-16">
        {loading ? (
            <div className="text-center py-20">Đang tải bộ sưu tập...</div>
        ) : (
            MAIN_COLLECTIONS.map((collection, index) => {
                const colProducts = products.filter(p => {
                    const productCol = removeVietnameseTones(p.productCollection || "").toLowerCase().trim();
                    const configTitle = removeVietnameseTones(collection.title).toLowerCase().trim();
                    const configSlug = collection.slug.replace(/-/g, ' ').toLowerCase();

                    return productCol.includes(configTitle) || 
                           configTitle.includes(productCol) ||
                           productCol.includes(configSlug);
                }).slice(0, 6);

                // Chữ mô tả cho mỗi bộ sưu tập
                const collectionDescriptions = {
                  "spring-collection-2026": "BST Mùa Xuân 2026 mang đến những thiết kế tươi sáng, tinh tế với những đường nét mềm mại. Mỗi chiếc nhẫn là lời kể về sự tái sinh, hy vọng và vẻ đẹp tự nhiên.",
                  "wedding-season-2025": "Mùa Cưới 2025 là mùa của tình yêu và cam kết. Bộ sưu tập này gồm những chiếc nhẫn cưới độc đáo, mỗi thiết kế đều mang ý nghĩa sâu sắc về sự gắn kết vĩnh viễn.",
                  "diamond-ring": "Nhẫn Kim Cương tự nhiên - biểu tượng của vẻ đẹp bền vững và quý phái. Mỗi viên kim cương được chọn lọc kỹ lưỡng, kết hợp với vàng cao cấp tạo nên những tác phẩm vô cùng lộng lẫy."
                };

                const collectionHeroImages = {
                  "spring-collection-2026": "https://cdn.pnj.io/images/detailed/131/bo-trang-suc-vang-14k-dinh-da-moon-pnj-su-gia-mua-xuan-00015-00026.png",
                  "wedding-season-2025": "https://huythanhjewelry.vn/storage/photos/uploads/nhan-cuoi-moi-nhat_1722586461.jpg",
                  "diamond-ring": "https://locphuc.com.vn/Content/Images/022023/DSR0918BRW.WG01A/nhan-kim-cuong-DSR0918BRW-WG01A-g1.jpg"
                };

                const description = collectionDescriptions[collection.slug] || "Khám phá bộ sưu tập đặc biệt này với các thiết kế độc quyền.";
                const heroImage = collectionHeroImages[collection.slug] || mainProduct?.image;

                // Lấy sản phẩm chính (1 sản phẩm lớn) - hiển thị bên trái
                const mainProduct = colProducts[0];
                const gridProducts = colProducts.slice(0, 6);

                return (
                    <div key={index} className="mb-12">
                        {/* PHẦN TIÊU ĐỀ & MÔ TẢ */}
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-[#000000] uppercase mb-4">
                                {collection.label}
                            </h2>
                            <p className="text-gray-700 text-base leading-relaxed max-w-3xl">
                                {description}
                            </p>
                        </div>

                        {/* CARD LAYOUT */}
                        <div>
                            {/* PHẦN LAYOUT CHÍNH: BÊN TRÁI HERO + BÊN PHẢI GRID */}
                            {mainProduct ? (
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                {/* BÊN TRÁI: HERO IMAGE (ảnh lớn) */}
                                <Link to={`/product/${mainProduct._id}`} className="group lg:col-span-1 h-full flex items-center justify-center">
                                    <div className="overflow-hidden rounded-lg border border-gray-200 hover:shadow-2xl transition-shadow w-full h-96">
                                        <img 
                                            src={heroImage} 
                                            alt={collection.label} 
                                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" 
                                        />
                                    </div>
                                </Link>

                                {/* BÊN PHẢI: GRID 3 CỘT SẢN PHẨM */}
                                <div className="lg:col-span-2">
                                    <div className="grid grid-cols-3 gap-8 mb-8">
                                        {gridProducts.map((product) => (
                                            <div key={product._id} className="group text-center">
                                                <Link to={`/product/${product._id}`} className="block mb-3 relative overflow-hidden rounded-lg bg-gray-100 h-48">
                                                    <img 
                                                        src={product.image} 
                                                        alt={product.name} 
                                                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" 
                                                    />
                                                    {product.productCollection && (
                                                        <span className="absolute top-2 left-2 bg-black/70 text-white text-[8px] font-bold px-2 py-1 rounded uppercase">
                                                            {product.productCollection.slice(0, 10)}
                                                        </span>
                                                    )}
                                                </Link>
                                                <Link to={`/product/${product._id}`}>
                                                    <h4 className="text-sm font-semibold text-gray-800 truncate group-hover:text-yellow-600 mb-2">{product.name}</h4>
                                                </Link>
                                                <div className="flex flex-col items-center">
                                                    <span className="text-red-600 font-bold text-sm mb-2">{product.price.toLocaleString()}đ</span>
                                                    <button 
                                                        onClick={() => handleAddToCart(product)} 
                                                        className="w-7 h-7 rounded-full flex items-center justify-center bg-yellow-500 text-white hover:bg-yellow-600 transition-colors shadow-sm"
                                                    >
                                                        <FaShoppingCart size={11} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* NÚT XEM TẤT CẢ */}
                                    <Link 
                                        to={`/collection/${collection.slug}`} 
                                        className="block w-full py-3 bg-yellow-600 text-white rounded-lg font-semibold hover:bg-yellow-700 transition text-center"
                                    >
                                        Xem Tất Cả
                                    </Link>
                                </div>
                                </div>
                            ) : (
                                <div className="text-gray-400 italic bg-gray-50 p-12 rounded text-center border border-dashed border-gray-300 m-6">
                                    Chưa có sản phẩm nào. <br/>
                                    (Hãy vào Admin chọn Collection: <strong>"{collection.title}"</strong> cho sản phẩm)
                                </div>
                            )}
                        </div>
                    </div>
                );
            })
        )}
      </div>
    </div>
  );
};

// --- [COMPONENT PRODUCT CARD ĐÃ NÂNG CẤP] ---
const ProductCard = ({ product, handleAddToCart }) => {
  // Kiểm tra tính khả dụng
  const isUnavailable = product.isStopSelling || product.countInStock === 0;

  return (
    <div className={`bg-white rounded-lg shadow hover:shadow-2xl transition-all duration-300 border border-gray-100 group overflow-hidden ${isUnavailable ? 'opacity-80' : ''}`}>
      <Link to={`/product/${product._id}`} className="block relative pt-[100%] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className={`absolute top-0 left-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ${isUnavailable ? 'grayscale' : ''}`}
        />
        
        {/* --- Nhãn trạng thái góc phải --- */}
        {product.isStopSelling ? (
            <span className="absolute top-2 right-2 bg-gray-600 text-white text-[10px] font-bold px-2 py-1 rounded">NGỪNG BÁN</span>
        ) : product.countInStock === 0 ? (
            <span className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded">HẾT HÀNG</span>
        ) : null}

        {/* Nhãn Collection góc trái */}
        <span className="absolute top-2 left-2 bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
          {product.productCollection || "Collection"}
        </span>
      </Link>
      
      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate hover:text-yellow-600 cursor-pointer">{product.name}</h3>
        </Link>
        <div className="flex justify-between items-end mt-2">
          <span className="text-red-600 font-bold text-lg">{product.price.toLocaleString()}đ</span>
          
          {/* Nút thêm giỏ hàng có logic màu sắc */}
          <button 
            onClick={() => handleAddToCart(product)} 
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-sm
                ${isUnavailable 
                    ? 'bg-gray-300 text-white cursor-not-allowed' 
                    : 'bg-gray-100 text-gray-800 hover:bg-yellow-500 hover:text-white'
                }
            `}
          >
            <FaShoppingCart size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Collection;