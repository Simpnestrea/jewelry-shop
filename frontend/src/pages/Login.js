import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 
import axios from 'axios';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  
  // Lưu ý: Đã bỏ hook useNavigate vì mình dùng window.location để load lại trang

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/api/users/login', { username, password });
      
      // 1. Lưu thông tin vào bộ nhớ
      localStorage.setItem('userInfo', JSON.stringify(data));
      // 2. Chuyển hướng về trang chủ và tải lại để cập nhật trạng thái đăng nhập
      window.location.href = '/'; 

    } catch (err) {
      // Bắt lỗi chi tiết hơn
      const msg = err.response ? err.response.data.message : err.message;
      setError(msg || "Sai tên tài khoản hoặc mật khẩu!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
        <h2 className="text-center text-3xl font-bold text-gray-900">Đăng nhập</h2>
        {error && <div className="bg-red-100 text-red-700 px-4 py-3 rounded">{error}</div>}

        <form className="mt-8 space-y-6" onSubmit={submitHandler}>
          <div>
            <label className="block text-gray-700 font-bold mb-2">Tên đăng nhập</label>
            <input 
              type="text" 
              required 
              className="w-full px-3 py-2 border rounded-md"
              placeholder="Tài khoản"
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Mật khẩu</label>
            <input 
              type="password" 
              required 
              className="w-full px-3 py-2 border rounded-md"
              placeholder="Mật khẩu"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-2 px-4 bg-gray-900 text-white rounded-md hover:bg-yellow-600 transition-colors"
          >
            Đăng Nhập
          </button>
        </form>
        <div className="text-center mt-4">
          <Link to="/register" className="text-yellow-600 hover:underline">Chưa có tài khoản? Đăng ký</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;