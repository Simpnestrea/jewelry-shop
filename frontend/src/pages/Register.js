import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Không cần useNavigate nữa
import axios from 'axios';

const Register = () => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  
  // const navigate = useNavigate(); // Bỏ dòng này vì ta dùng reload trang

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      // Gửi thông tin đăng ký lên server
      const { data } = await axios.post('/api/users', { name, username, password });
      
      // Lưu thông tin người dùng mới vào bộ nhớ trình duyệt
      localStorage.setItem('userInfo', JSON.stringify(data));
      
      // --- SỬA Ở ĐÂY ---
      // navigate('/');  <-- XÓA DÒNG NÀY (Vì nó không làm mới Header)
      
      // THAY BẰNG DÒNG NÀY: Ép tải lại trang về Trang chủ
      window.location.href = '/'; 
      // -----------------

    } catch (err) {
      // Hiển thị lỗi từ server trả về (nếu có)
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
        <h2 className="text-center text-3xl font-bold text-gray-900">Đăng ký tài khoản</h2>
        {error && <div className="bg-red-100 text-red-700 px-4 py-3 rounded">{error}</div>}

        <form className="mt-8 space-y-6" onSubmit={submitHandler}>
          <div>
            <label className="block text-gray-700 font-bold mb-2">Họ và tên</label>
            <input type="text" required className="w-full px-3 py-2 border rounded-md"
              value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Tên đăng nhập</label>
            <input type="text" required className="w-full px-3 py-2 border rounded-md"
              placeholder="VD: user123"
              value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Mật khẩu</label>
            <input type="password" required className="w-full px-3 py-2 border rounded-md"
              value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <button type="submit" className="w-full py-2 px-4 bg-gray-900 text-white rounded-md hover:bg-yellow-600">
            Đăng Ký
          </button>
        </form>
        <div className="text-center mt-4">
          <Link to="/login" className="text-yellow-600">Đã có tài khoản? Đăng nhập</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;