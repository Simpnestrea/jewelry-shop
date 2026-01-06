import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom'; 
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { FaBox, FaChartBar, FaClipboardList, FaUsers, FaCheckCircle, FaTag } from 'react-icons/fa'; 

import OrdersTab from '../components/admin/OrdersTab';
import ProductsTab from '../components/admin/ProductsTab';
import UsersTab from '../components/admin/UsersTab';
import ChartTab from '../components/admin/ChartTab';
import PromotionTab from '../components/admin/PromotionTab';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState([]);
  
  // --- 1. THÊM STATE LOADING ---
  // Mặc định là true để vừa vào trang là hiện đang tải luôn
  const [loading, setLoading] = useState(false); 

  const [notification, setNotification] = useState(null);
  
  const navigate = useNavigate();
  const location = useLocation(); 

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const config = { headers: { Authorization: `Bearer ${userInfo?._id}` } }; 

  // --- CHECK MESSAGE TỪ TRANG KHÁC CHUYỂN VỀ ---
  useEffect(() => {
    if (location.state?.successMessage) {
        setNotification(location.state.successMessage);
        
        if (location.state.successMessage.includes('sản phẩm')) {
            setActiveTab('products');
        }

        window.history.replaceState({}, document.title);
        setTimeout(() => setNotification(null), 3000);
    }
  }, [location]);

  useEffect(() => {
    if (!userInfo || !userInfo.isAdmin) {
      navigate('/login');
    } else {
      fetchData();
    }
    // eslint-disable-next-line
  }, [activeTab]); 

  // --- 2. CẬP NHẬT HÀM FETCH DATA (QUAN TRỌNG NHẤT) ---
  const fetchData = async () => {
    setLoading(true); // Bắt đầu tải -> Bật loading
    try {
      if (activeTab === 'orders') {
        const { data } = await axios.get('/api/admin/orders', config);
        setOrders(data);
      } else if (activeTab === 'products' || activeTab === 'promotion') {
        // Lưu ý: Tab Promotion cũng cần data products nên gọi chung API này
        const { data } = await axios.get('/api/products'); 
        setProducts(data);
      } else if (activeTab === 'users') {
        const { data } = await axios.get('/api/admin/users', config);
        setUsers(data);
      } else if (activeTab === 'chart') {
        const { data } = await axios.get('/api/admin/orders/stats', config);
        setStats(data);
      }
    } catch (error) {
      console.error("Lỗi kết nối:", error);
    } finally {
      // Dù thành công hay thất bại thì cũng tắt loading
      setLoading(false); 
    }
  };

  // --- ORDER HANDLERS ---
  const deliverHandler = async (id) => {
    try { 
      await axios.put(`/api/orders/${id}/deliver`, {}, config); 
      fetchData(); 
    } catch (e) { console.error('Lỗi cập nhật đơn hàng:', e); }
  };

  const cancelHandler = async (id) => {
    try {
        await axios.put(`/api/orders/${id}/cancel`, {}, config); 
        fetchData(); 
    } catch (error) { console.error("Lỗi hủy đơn:", error); }
  };
  
  // --- USER HANDLERS ---
  const deleteUserHandler = async (id) => {
    try { await axios.delete(`/api/admin/users/${id}`, config); fetchData(); } catch (e) { console.error("Lỗi xóa user:", e); }
  };
  
  // --- PRODUCT HANDLERS ---
  const deleteProductHandler = async (id) => {
    try { await axios.delete(`/api/products/${id}`, config); fetchData(); } catch (e) { console.error('Lỗi xóa sản phẩm', e); }
  };

  // --- PRODUCT STATUS UPDATE ---
  const updateProductHandler = async (id, newStatus) => {
    try {
        let updates = {};
        
        if (newStatus === 'inStock' || newStatus === 'outOfStock') { 
          updates = { isStopSelling: false }; 
        } 
        else if (newStatus === 'discontinued') { 
          updates = { isStopSelling: true }; 
        }
        else {
          if (newStatus.discount !== undefined) { 
            updates.discount = newStatus.discount; 
          }
          if (newStatus.isPromotional !== undefined) { 
            updates.isPromotional = newStatus.isPromotional; 
          }
        }

        console.log('Updating product:', id, 'with:', updates);
        await axios.put(`/api/products/${id}`, updates, config);
        
        // Refresh nhanh dữ liệu
        const { data } = await axios.get('/api/products');
        setProducts(data);
        console.log('Product updated successfully');
    } catch (error) { 
      console.error('Error updating product:', error); 
    }
  };

  const chartData = {
    labels: stats.map(x => x._id),
    datasets: [{ label: 'Doanh thu (VNĐ)', data: stats.map(x => x.totalRevenue), backgroundColor: '#d4af37' }],
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8 relative">
      
      {/* GLOBAL NOTIFICATION */}
      {notification && (
        <div className="fixed top-24 right-5 z-[100] px-6 py-4 rounded shadow-2xl flex items-center gap-3 animate-bounce-in bg-green-600 border border-green-700 transition-all duration-500">
          <div className="text-white text-2xl"><FaCheckCircle /></div>
          <div className="text-white font-medium text-sm">{notification}</div>
          <button onClick={() => setNotification(null)} className="text-white/80 hover:text-white ml-2 font-bold text-lg">✕</button>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        
        {/* Header Dashboard */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-tight">Trang Quản Trị</h1>
          <p className="mt-2 text-sm text-gray-600">Quản lý cửa hàng Jewelry Lux của bạn</p>
        </div>

        {/* Menu Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {[
            { id: 'orders', label: 'Đơn Hàng', icon: <FaClipboardList /> },
            { id: 'products', label: 'Sản Phẩm', icon: <FaBox /> },
            { id: 'promotion', label: 'Khuyến Mãi', icon: <FaTag /> },
            { id: 'users', label: 'Người Dùng', icon: <FaUsers /> },
            { id: 'chart', label: 'Thống Kê', icon: <FaChartBar /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 shadow-sm ${
                activeTab === tab.id
                  ? 'bg-gray-900 text-white ring-2 ring-offset-2 ring-gray-900'
                  : 'bg-white text-gray-700 hover:bg-gray-50 hover:text-yellow-600'
              }`}
            >
              <span className="mr-2 text-lg">{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 min-h-[500px]">
          {activeTab === 'orders' && (
            <OrdersTab orders={orders} deliverHandler={deliverHandler} cancelHandler={cancelHandler} />
          )}
          {activeTab === 'products' && (
            <ProductsTab products={products} deleteProductHandler={deleteProductHandler} updateProductHandler={updateProductHandler} />
          )}
          
          {/* --- 3. TRUYỀN LOADING VÀO TAB PROMOTION --- */}
          {activeTab === 'promotion' && (
            <PromotionTab 
                products={products} 
                loading={loading}  // <--- QUAN TRỌNG: Truyền biến này xuống
                updateProductHandler={updateProductHandler} 
                deleteProductHandler={deleteProductHandler} 
            />
          )}
          
          {activeTab === 'users' && <UsersTab users={users} deleteUserHandler={deleteUserHandler} />}
          {activeTab === 'chart' && <ChartTab chartData={chartData} orders={orders} />}
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;