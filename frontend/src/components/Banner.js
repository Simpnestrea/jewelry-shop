import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import img1 from '../assets/banner1.jpg'; 
import img2 from '../assets/banner2.jpg';
import img3 from '../assets/banner3.jpg';

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: img1, 
      title: "Bộ Sưu Tập Mùa Xuân 2026",
      subtitle: "Tinh tế trong từng đường nét thiết kế",
      link: "/collection/spring",
      color: "text-white"
    },
    {
      id: 2,
      image: img2, 
      title: "Vàng 24K Cao Cấp",
      subtitle: "Sắc vàng rực rỡ, bền màu theo thời gian",
      link: "/category/nhan-cuoi",
      color: "text-white"
    },
    {
      id: 3,
      image: img3,
      title: "Kim Cương Tự Nhiên",
      subtitle: "Vẻ đẹp đẳng cấp xứng tầm quý cô",
      link: "/category/kim-cuong",
      color: "text-gray-900" 
    }
  ];

  // Auto slide functionality
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((curr) => (curr === slides.length - 1 ? 0 : curr + 1));
    }, 5000);
    return () => clearInterval(slideInterval);
  }, []);

  // Navigation handlers - trượt tiếp (không lặp lại ngược chiều)
  const nextSlide = () => {
    if (currentSlide === slides.length - 1) {
      setCurrentSlide(0);
    } else {
      setCurrentSlide(currentSlide + 1);
    }
  };
  const prevSlide = () => {
    if (currentSlide === 0) {
      setCurrentSlide(slides.length - 1);
    } else {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden group">
      
      {/* Slider Container */}
      <div className="w-full h-full flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {slides.map((slide) => (
          <div key={slide.id} className="w-full h-full flex-shrink-0 relative">
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30 z-10"></div>
            
            {/* Image */}
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            
            {/* Text Content */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
              <h2 className={`text-4xl md:text-6xl font-arial font-bold mb-4 ${slide.color} drop-shadow-lg`}>{slide.title}</h2>
              <p className={`text-lg md:text-2xl mb-8 ${slide.color} opacity-90 drop-shadow-md`}>{slide.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <button onClick={prevSlide} className="absolute top-1/2 left-5 z-30 -translate-y-1/2 p-3 rounded-full bg-white/30 hover:bg-white/50 text-white backdrop-blur-sm transition opacity-0 group-hover:opacity-100"><FaChevronLeft size={24} /></button>
      <button onClick={nextSlide} className="absolute top-1/2 right-5 z-30 -translate-y-1/2 p-3 rounded-full bg-white/30 hover:bg-white/50 text-white backdrop-blur-sm transition opacity-0 group-hover:opacity-100"><FaChevronRight size={24} /></button>
    </div>
  );
};

export default Banner;