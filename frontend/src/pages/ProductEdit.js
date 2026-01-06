import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaSave } from 'react-icons/fa';

const COLLECTIONS_OPTIONS = [
  "Spring Collection 2026",
  "Wedding Season 2025",
  "Diamond Ring"
];

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = id ? true : false;

  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [productCollection, setProductCollection] = useState(''); 
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState('');

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    if (!userInfo || !userInfo.isAdmin) {
      navigate('/login');
    } else {
      if (isEditMode) {
        const fetchProduct = async () => {
          try {
            const { data } = await axios.get(`/api/products/${id}`);
            setName(data.name);
            setPrice(data.price);
            setImage(data.image);
            setCategory(data.category);
            setCountInStock(data.countInStock);
            setDescription(data.description);
            setProductCollection(data.productCollection || ''); 
          } catch (error) {
            console.error("Lỗi tải sản phẩm:", error);
          }
        };
        fetchProduct();
      }
    }
    // eslint-disable-next-line
  }, [id, isEditMode, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    
    const currentUser = JSON.parse(localStorage.getItem('userInfo'));

    if (!currentUser || !currentUser.isAdmin) {
        alert("Lỗi: Bạn không có quyền truy cập!");
        navigate('/');
        return;
    }

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${currentUser._id}`, 
      },
    };

    try {
      const productData = {
        name, price, image, category, description, countInStock, productCollection, 
      };

      let successMessage = "";

      if (isEditMode) {
        await axios.put(`/api/products/${id}`, productData, config);
        successMessage = "Cập nhật sản phẩm thành công!";
      } else {
        await axios.post('/api/products', productData, config);
        successMessage = "Thêm sản phẩm mới thành công!";
      }
      
      // --- [QUAN TRỌNG] ---
      // Chuyển trang NGAY LẬP TỨC và GỬI KÈM MESSAGE sang AdminDashboard
      navigate('/admin', { state: { successMessage: successMessage } });

    } catch (error) {
      console.error("Lỗi API:", error);
      alert('❌ Lỗi Server: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link to="/admin" className="text-gray-600 hover:text-black flex items-center mb-6">
          <FaArrowLeft className="mr-2" /> Quay lại quản lý
        </Link>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold mb-6 text-center uppercase">
            {isEditMode ? 'Chỉnh Sửa Sản Phẩm' : 'Thêm Sản Phẩm Mới'}
          </h1>

          <form onSubmit={submitHandler} className="space-y-5">
            {/* ... (Phần Form giữ nguyên không thay đổi) ... */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tên sản phẩm</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Giá (VNĐ)</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số lượng kho</label>
                <input type="number" value={countInStock} onChange={(e) => setCountInStock(e.target.value)} className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Link Ảnh (URL)</label>
              <input type="text" value={image} onChange={(e) => setImage(e.target.value)} className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Danh mục</label>
                  <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bộ Sưu Tập</label>
                  <select value={productCollection} onChange={(e) => setProductCollection(e.target.value)} className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    <option value="">-- Không chọn --</option>
                    {COLLECTIONS_OPTIONS.map((option, index) => (<option key={index} value={option}>{option}</option>))}
                  </select>
                </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
            </div>

            <button type="submit" className="w-full bg-black text-white py-3 rounded font-bold hover:bg-yellow-600 transition flex justify-center items-center shadow-md transform hover:-translate-y-0.5">
              <FaSave className="mr-2" /> Lưu Sản Phẩm
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductEdit;