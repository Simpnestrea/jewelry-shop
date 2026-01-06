import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { newsData } from '../data/NewsData';
import { FaCalendarAlt, FaUser, FaArrowLeft } from 'react-icons/fa';

const NewsDetail = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    // Tìm bài viết trong file dữ liệu mẫu dựa theo ID trên URL
    const foundArticle = newsData.find(item => item.id === parseInt(id));
    setArticle(foundArticle);
    window.scrollTo(0, 0); // Cuộn lên đầu trang khi mở bài viết
  }, [id]);

  if (!article) return <div className="text-center py-20">Bài viết không tồn tại</div>;

  return (
    <div className="bg-white min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-4xl">
        
        {/* Nút quay lại */}
        <Link to="/news" className="inline-flex items-center text-gray-500 hover:text-yellow-600 mb-6 transition">
          <FaArrowLeft className="mr-2" /> Quay lại tin tức
        </Link>

        {/* Header bài viết */}
        <h1 className="text-3xl md:text-4xl font-arial font-bold text-gray-900 mb-6 leading-tight">
          {article.title}
        </h1>

        <div className="flex items-center text-sm text-gray-500 mb-8 border-b pb-6">
          <span className="flex items-center mr-6"><FaCalendarAlt className="mr-2" /> {article.date}</span>
          <span className="flex items-center mr-6"><FaUser className="mr-2" /> Admin</span>
          <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs font-semibold">
            {article.category}
          </span>
        </div>

        {/* Ảnh đại diện bài viết */}
        <div className="mb-10 rounded-xl overflow-hidden shadow-lg">
          <img src={article.image} alt={article.title} className="w-full h-auto object-cover" />
        </div>

        {/* Nội dung bài viết (Render HTML từ dữ liệu) */}
        <div 
          className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: article.content }}
        >
          {/* Nội dung HTML sẽ được chèn vào đây */}
        </div>

        {/* Bài viết liên quan (Gợi ý đơn giản) */}
        <div className="mt-16 pt-10 border-t border-gray-200">
          <h3 className="text-2xl font-arial font-bold mb-6">Bài viết khác</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {newsData.filter(item => item.id !== article.id).slice(0, 2).map(item => (
              <Link key={item.id} to={`/news/${item.id}`} className="flex gap-4 group">
                <div className="w-24 h-24 flex-shrink-0 rounded overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 group-hover:text-yellow-600 transition line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-2">{item.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default NewsDetail;