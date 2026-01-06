import React from 'react';
import { Link } from 'react-router-dom';
import { newsData } from '../data/NewsData';
import { FaCalendarAlt, FaTag } from 'react-icons/fa';

const NewsList = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        {/* Tiêu đề trang */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-arial font-bold text-gray-900 mb-4 border-b-2 border-yellow-500 inline-block pb-2">
            Tin Tức & Sự Kiện
          </h1>
          <p className="text-gray-600">Cập nhật những xu hướng trang sức mới nhất và bí quyết làm đẹp</p>
        </div>

        {/* Lưới bài viết */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsData.map((news) => (
            <div key={news.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              
              {/* Hình ảnh */}
              <Link to={`/news/${news.id}`} className="block overflow-hidden relative pt-[60%]">
                <img 
                  src={news.image} 
                  alt={news.title} 
                  className="absolute top-0 left-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                />
                {/* Badge Category */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-black text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                    {news.category}
                  </span>
                </div>
              </Link>

              {/* Nội dung tóm tắt */}
              <div className="p-6">
                <div className="flex items-center text-xs text-gray-500 mb-3 space-x-4">
                  <span className="flex items-center"><FaCalendarAlt className="mr-1" /> {news.date}</span>
                  <span className="flex items-center"><FaTag className="mr-1" /> Tin tức</span>
                </div>

                <Link to={`/news/${news.id}`}>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 hover:text-yellow-600 transition-colors">
                    {news.title}
                  </h3>
                </Link>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                  {news.summary}
                </p>

                <Link 
                  to={`/news/${news.id}`} 
                  className="inline-block text-sm font-bold text-yellow-600 hover:text-gray-900 transition-colors uppercase tracking-wide border-b border-yellow-600 pb-0.5 hover:border-gray-900"
                >
                  Đọc tiếp &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default NewsList;