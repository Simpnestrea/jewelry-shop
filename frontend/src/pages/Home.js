import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Link, useLocation } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import Banner from '../components/Banner';
import { FaFire, FaStar, FaHeart, FaCalendarAlt, FaQuoteLeft} from 'react-icons/fa'; 
import { newsData } from '../data/NewsData';

const Home = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/api/products');
        setProducts(data);
      } catch (error) {
        console.error("Lỗi:", error);
      }
    };
    fetchProducts();
  }, []);

  const favoriteProducts = products
    .sort((a, b) => (b.purchaseCount || 0) - (a.purchaseCount || 0))
    .slice(0, 10);
  
  const saleProducts = products.filter(p => p.isPromotional).slice(0, 10);

  const reviews = [
    { id: 1, name: "Mai Thanh Tùng", avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMxYepCqamJOBuOQ1TAaoa00aB-cij-DmEiw&s", comment: "Mình rất thích nhẫn cưới mua tại đây.Tại vì 2 năm anh trốn 10 ngày anh đi rồi.", rating: 5 },
    { id: 2, name: "Nguyễn Quang Thiện", avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCRD46fQOiOeFPvX15L_6ISULt6QfQCBte9g&s", comment: "Mua tặng bà xã dịp kỷ niệm, cô ấy rất ưng ý. Đeo trang sức ở đây mà đi ăn Hoakyfood thì sang phải biết.", rating: 5 },
    { id: 3, name: "Nguyễn Gia Kiệt", avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4GcAvmT1oLDCT0vu-G0fBHCzuo9tro8A5Yw&s", comment: "Sản phẩm y hình, bạc sáng đẹp. 10 điểm cho dịch vụ chăm sóc khách hàng, tại vì khi mua mình còn được tặng khô gà loại 2 đè tem với bã mía nữa.", rating: 3 }
  ];

  return (
    <div className="bg-transparent min-h-screen">
      <Banner />

      <div className="container mx-auto px-4 py-8 space-y-20">
        
        {/* PHẦN 1: FLASH SALE */}
        <section>
          <div className="flex items-center mb-6 space-x-3 border-b-2 border-red-100 pb-3">
            <FaFire className="text-red-600 text-2xl animate-pulse" />
            <h2 className="text-3xl font-['Arial'] font-bold text-red-600 uppercase tracking-wide">
              Khuyến Mãi Đặc Biệt
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {saleProducts.map((product, index) => {
              // --- LOGIC KIỂM TRA TRẠNG THÁI ---
              const isStopped = product.isStopSelling === true;
              const isOutOfStock = product.countInStock === 0;
              const canBuy = !isStopped && !isOutOfStock;

              return (
                <div key={`${product._id}-sale-${index}`} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group overflow-hidden">
                  {/* PHẦN ẢNH VỚI DISCOUNT OVERLAY */}
                  <Link to={`/product/${product._id}`} className="block overflow-hidden relative pt-[100%]">
                    <img src={product.image} alt={product.name} className={`absolute top-0 left-0 w-full h-full object-cover transform transition-transform duration-500 ${canBuy ? 'group-hover:scale-110' : 'grayscale'}`} />
                    
                    {/* DISCOUNT BADGE */}
                    {canBuy && product.discount > 0 && (
                      <div className="absolute top-0 right-0 bg-gradient-to-br from-red-600 to-red-700 text-white px-4 py-3 rounded-bl-2xl z-10 shadow-lg font-bold text-lg">
                        <div className="text-2xl">-{product.discount}%</div>
                      </div>
                    )}
                    
                    {/* SOLD OUT / STOPPED OVERLAY */}
                    {!canBuy && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20">
                        <span className="text-white font-bold text-xl uppercase border-2 border-white px-4 py-2 transform -rotate-12">
                          {isStopped ? "Ngừng bán" : "Hết hàng"}
                        </span>
                      </div>
                    )}
                  </Link>

                  {/* PHẦN NỘI DUNG */}
                  <div className="p-5 font-['Arial']">
                    <Link to={`/product/${product._id}`}>
                      <h3 className="text-base font-semibold text-gray-800 mb-3 line-clamp-2 hover:text-red-600 transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    
                    {/* GIÁ */}
                    <div className="mb-4 space-y-1">
                      {product.discount > 0 ? (
                        <>
                          <div className="flex items-baseline gap-2">
                            <span className="text-gray-500 text-sm line-through font-medium">
                              {product.price.toLocaleString()}đ
                            </span>
                          </div>
                          <div className="text-red-600 font-bold text-xl">
                            {(product.price * (1 - product.discount / 100)).toLocaleString()}đ
                          </div>
                        </>
                      ) : (
                        <div className="text-red-600 font-bold text-xl">
                          {product.price.toLocaleString()}đ
                        </div>
                      )}
                    </div>

                    {/* THANH TIẾN ĐỘ BÁN */}
                    <div className="space-y-2 mb-5">
                      <div className="flex items-center justify-between text-xs text-gray-600 font-semibold">
                        <span>Đã bán</span>
                        <span className="text-orange-600 font-bold">🔥 {product.purchaseCount || 0}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-gradient-to-r from-orange-400 to-red-500 h-2.5 rounded-full transition-all" style={{ width: `${Math.min((product.purchaseCount || 0) / 5, 100)}%` }}></div>
                      </div>
                    </div>

                    {/* NÚT MUA (ĐÃ KHÓA NẾU KHÔNG MUA ĐƯỢC) */}
                    <button 
                      onClick={() => canBuy && addToCart(product)} 
                      disabled={!canBuy}
                      className={`w-full py-2.5 rounded-lg font-bold transition-all duration-300 text-sm shadow-md ${
                        canBuy 
                        ? "bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 hover:shadow-lg active:scale-95" 
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      {isStopped ? 'Ngừng kinh doanh' : isOutOfStock ? 'Tạm hết hàng' : 'Mua Ngay'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PHẦN 2: SẢN PHẨM YÊU THÍCH */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-arial font-bold text-gray-800 uppercase tracking-wide inline-block border-b-4 border-yellow-500 pb-3">Sản Phẩm Yêu Thích Nhất</h2>
            <p className="text-gray-600 mt-3 italic text-lg">Được hàng ngàn khách hàng tin dùng và lựa chọn</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
            {favoriteProducts.map((product, index) => {
               // --- LOGIC KIỂM TRA TRẠNG THÁI ---
               const isStopped = product.isStopSelling === true;
               const isOutOfStock = product.countInStock === 0;
               const canBuy = !isStopped && !isOutOfStock;

               return (
                <div key={`${product._id}-fav-${index}`} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group border border-gray-100 hover:border-yellow-300">
                  <div className="relative">
                    <Link to={`/product/${product._id}`} className="block overflow-hidden pt-[100%] relative">
                      <img src={product.image} alt={product.name} className={`absolute top-0 left-0 w-full h-full object-cover transform transition-transform duration-700 ${canBuy ? 'group-hover:scale-110' : 'grayscale'}`} />
                      
                      {/* OVERLAY TRẠNG THÁI CHO MỤC YÊU THÍCH */}
                      {!canBuy && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                            <span className="text-white text-xs font-bold uppercase bg-black/60 px-2 py-1 rounded">
                                {isStopped ? "Ngừng bán" : "Hết hàng"}
                            </span>
                        </div>
                      )}
                    </Link>
                    <button className="absolute top-3 right-3 bg-white p-2.5 rounded-full shadow-lg text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 z-10 hover:bg-red-50">
                      <FaHeart size={16} />
                    </button>
                    <div className="absolute bottom-3 left-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                      🔥 {product.purchaseCount || 0}
                    </div>
                  </div>
                  <div className="p-5 text-center">
                    <div className="flex justify-center mb-2 text-yellow-400 text-sm">
                      <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    </div>
                    <Link to={`/product/${product._id}`}>
                      <h3 className="text-sm font-semibold text-gray-800 mb-3 line-clamp-2 hover:text-yellow-600 transition-colors h-10">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="text-gray-900 font-bold text-lg mb-4">{product.price.toLocaleString()} đ</div>
                    
                    {/* NÚT MUA (ĐÃ KHÓA) */}
                    <button 
                      onClick={() => canBuy && addToCart(product)} 
                      disabled={!canBuy}
                      className={`px-4 py-2.5 rounded-lg text-xs font-bold w-full shadow-md transition-all duration-300 ${
                        canBuy
                        ? "bg-gradient-to-r from-gray-900 to-gray-800 text-white hover:from-yellow-600 hover:to-yellow-700 hover:text-black active:scale-95 hover:shadow-lg"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      {isStopped ? 'Ngừng bán' : isOutOfStock ? 'Hết hàng' : 'Thêm vào giỏ'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CÁC PHẦN KHÁC GIỮ NGUYÊN (VỀ CHÚNG TÔI, TIN TỨC...) */}
        <section id="about-section" className="py-12 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Box Đánh giá */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wide">⭐ Đánh giá</span>
                <h2 className="text-3xl font-arial font-bold text-gray-800">Khách hàng nói gì về Jewelry Lux?</h2>
              </div>
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-gradient-to-r from-white to-yellow-50 p-6 rounded-xl shadow-md border border-yellow-100 relative hover:shadow-lg transition-all">
                    <FaQuoteLeft className="text-yellow-200 text-5xl absolute top-4 right-4 opacity-50" />
                    <div className="flex items-center mb-4">
                      <img src={review.avatar} alt={review.name} className="w-14 h-14 rounded-full object-cover mr-4 border-3 border-yellow-400 shadow" />
                      <div>
                        <h4 className="font-bold text-gray-900 text-base">{review.name}</h4>
                        <div className="flex text-yellow-400 text-sm gap-1">
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} size={12} className={i < review.rating ? "" : "text-gray-300"} />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 italic text-sm leading-relaxed">"{review.comment}"</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Box Giới thiệu */}
            <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-10 md:p-12 rounded-2xl shadow-2xl relative overflow-hidden group">
              <img src="https://cdn.eva.vn/upload/3-2022/images/2022-08-02/33-1659414007-83-width660height480.jpg" alt="Jewelry Workshop" className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-all duration-700" />
              
              <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-500 opacity-10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <h2 className="text-4xl md:text-4xl font-arial font-bold mb-4 text-yellow-400">Câu Chuyện Thương Hiệu</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mb-6"></div>
                <p className="text-gray-200 mb-8 leading-relaxed text-lg">Tại <span className="font-bold text-yellow-300">Jewelry Lux</span>, chúng tôi không chỉ bán trang sức, chúng tôi trao gửi những câu chuyện. Khởi nguồn từ niềm đam mê chế tác thủ công, mỗi món trang sức đều mang trong mình hơi ấm của đôi bàn tay nghệ nhân và vẻ đẹp thuần khiết của thời gian. Giữa ánh lấp lánh của đá quý, bạn sẽ nghe đâu đó một nhịp điệu rất riêng—<span className="font-bold text-yellow-300">nần ná na na anh đị mi xô</span>—một giai điệu dịu dàng, mơ hồ nhưng đầy cảm xúc, khiến mỗi món trang sức không chỉ là vật phẩm, mà là một cảm giác, một khoảnh khắc, một phần của chính bạn.</p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/10 backdrop-blur p-4 rounded-lg border border-yellow-400/20">
                    <span className="block text-4xl font-bold text-yellow-400">10+</span>
                    <span className="text-sm text-gray-300 font-medium">Năm kinh nghiệm</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur p-4 rounded-lg border border-yellow-400/20">
                    <span className="block text-4xl font-bold text-yellow-400">5000+</span>
                    <span className="text-sm text-gray-300 font-medium">Khách hàng hài lòng</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TIN TỨC */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-arial font-bold text-gray-800 uppercase tracking-wide inline-block border-b-4 border-yellow-500 pb-3">Tin Tức Mới Nhất</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsData.slice(0, 3).map((news, index) => (
              <Link key={news.id} to={`/news/${news.id}`} className="group">
                <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">
                  <div className="overflow-hidden relative pt-[60%]">
                    <img 
                      src={news.image} 
                      alt={news.title} 
                      className="absolute top-0 left-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                    />
                    <span className="absolute top-4 left-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-xs font-bold px-4 py-2 rounded-full uppercase shadow-lg">
                      {news.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="text-xs text-gray-500 mb-3 flex items-center font-medium">
                      <FaCalendarAlt className="mr-2 text-yellow-500"/> {news.date}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-yellow-600 transition-colors">
                      {news.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                      {news.summary}
                    </p>
                    <div className="flex items-center text-yellow-600 font-bold text-sm group-hover:text-gray-900 transition-colors">
                      Đọc tiếp <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Home;