import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 2500);
  };

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-extrabold text-2xl mb-3 text-yellow-400">JEWELRY LUX</h4>
            <p className="text-gray-300 text-sm">Thương hiệu trang sức cao cấp, tinh tế và đẳng cấp.</p>
            <div className="flex items-center mt-4 space-x-3">
              <a href="#" aria-label="Facebook" className="text-gray-300 hover:text-yellow-400">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07C2 17.09 5.66 21.13 10.44 21.93v-6.81H8.08v-2.8h2.36V9.41c0-2.33 1.39-3.62 3.52-3.62 1.02 0 2.09.18 2.09.18v2.3h-1.18c-1.16 0-1.52.72-1.52 1.46v1.75h2.59l-.41 2.8h-2.18V21.9C18.34 21.1 22 17.07 22 12.07z"/></svg>
              </a>
              <a href="#" aria-label="Instagram" className="text-gray-300 hover:text-yellow-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" strokeWidth="2"/><path d="M16 11.37A4 4 0 1 1 12.63 8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <a href="#" aria-label="Twitter" className="text-gray-300 hover:text-yellow-400">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22 5.92c-.63.28-1.3.47-2 .55.72-.43 1.27-1.1 1.53-1.9-.67.4-1.42.68-2.22.83A3.49 3.49 0 0 0 12.4 8.5c0 .28.03.55.09.81-2.9-.15-5.48-1.54-7.2-3.66-.3.52-.47 1.12-.47 1.76 0 1.22.62 2.3 1.56 2.93-.58-.02-1.13-.18-1.61-.44v.04c0 1.7 1.21 3.12 2.82 3.44-.29.08-.6.12-.92.12-.22 0-.44-.02-.65-.06.44 1.36 1.72 2.36 3.23 2.39A6.99 6.99 0 0 1 4 19.54 9.86 9.86 0 0 0 10.6 21c6.9 0 10.68-5.72 10.68-10.68v-.49c.73-.53 1.35-1.2 1.85-1.96-.67.3-1.4.5-2.15.6z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-yellow-400 mb-3">Khám phá</h5>
            <ul className="text-gray-300 text-sm space-y-2">
              <li className="hover:text-yellow-400"><a href="#">Sản phẩm</a></li>
              <li className="hover:text-yellow-400"><a href="#">Bộ sưu tập</a></li>
              <li className="hover:text-yellow-400"><a href="#">Tin tức</a></li>
              <li className="hover:text-yellow-400"><a href="#">Cửa hàng</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-yellow-400 mb-3">Hỗ trợ</h5>
            <ul className="text-gray-300 text-sm space-y-2">
              <li className="hover:text-yellow-400"><a href="#">Chính sách bảo hành</a></li>
              <li className="hover:text-yellow-400"><a href="#">Đổi trả</a></li>
              <li className="hover:text-yellow-400"><a href="#">Vận chuyển</a></li>
              <li className="hover:text-yellow-400"><a href="#">Liên hệ</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-yellow-400 mb-3">Nhận khuyến mãi</h5>
            <p className="text-gray-300 text-sm mb-3">Đăng ký để nhận ưu đãi và tin tức mới nhất.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row sm:items-center gap-3">
              <label htmlFor="email" className="sr-only">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email của bạn"
                className="w-full sm:flex-1 px-3 py-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="px-4 py-2 bg-yellow-400 text-gray-900 rounded font-medium hover:opacity-95" type="submit">Đăng ký</button>
            </form>
            {subscribed && <p className="text-sm text-green-300 mt-3">Cảm ơn! Bạn đã đăng ký.</p>}
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-400">
          <div>&copy; {new Date().getFullYear()} Jewelry Lux. All rights reserved.</div>
          <div className="mt-3 sm:mt-0">Hotline: <span className="text-gray-200">1900 1234</span></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;