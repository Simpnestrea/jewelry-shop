import React, { useState, useMemo, useEffect } from 'react';
import { FaTrash, FaAngleLeft, FaAngleRight, FaExclamationTriangle, FaCheckCircle, FaUsers, FaSearch, FaUserShield, FaUser } from 'react-icons/fa';

const UsersTab = ({ users = [], deleteUserHandler }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null); 
  const [notification, setNotification] = useState(null); 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; 

  // --- 1. LỌC NGƯỜI DÙNG (SEARCH) ---
  const filteredUsers = useMemo(() => {
    if (!Array.isArray(users)) return [];
    return users.filter(user => 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  // --- 2. XỬ LÝ PHÂN TRANG ---
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  // Auto reset về trang 1 khi search
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
        setCurrentPage(1);
    }
  }, [filteredUsers.length, currentPage, totalPages]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // --- 3. HÀM XỬ LÝ XÓA ---
  const handleDeleteConfirm = async () => {
    if (confirmDeleteId) {
        await deleteUserHandler(confirmDeleteId);
        setNotification("Đã xóa người dùng thành công!");
        setConfirmDeleteId(null);
        setTimeout(() => setNotification(null), 3000);
    }
  };

  // Đếm số lượng Admin
  const adminCount = users.filter(u => u.isAdmin).length;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* --- A. POPUP XÁC NHẬN XÓA --- */}
      {confirmDeleteId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[70] animate-fade-in">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 relative text-center border border-gray-100 transform transition-all scale-100">
                <div className="text-red-500 text-5xl mb-4 flex justify-center animate-pulse">
                    <FaExclamationTriangle />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Xác nhận xóa?</h3>
                <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                    Hành động này sẽ xóa vĩnh viễn tài khoản người dùng khỏi hệ thống.
                </p>
                <div className="flex justify-center gap-3">
                    <button 
                        onClick={() => setConfirmDeleteId(null)}
                        className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    >
                        Hủy bỏ
                    </button>
                    <button 
                        onClick={handleDeleteConfirm}
                        className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 shadow-md hover:shadow-lg transition-all"
                    >
                        Xóa ngay
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* --- B. THÔNG BÁO XANH --- */}
      {notification && (
        <div className="fixed top-24 right-5 z-[80] px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce-in bg-white border-l-4 border-green-500">
          <div className="text-green-500 text-2xl"><FaCheckCircle /></div>
          <div className="text-gray-700 font-medium text-sm">{notification}</div>
          <button onClick={() => setNotification(null)} className="text-gray-400 hover:text-gray-600 ml-4 font-bold text-lg">✕</button>
        </div>
      )}

      {/* --- C. HEADER CARD (Thống kê) --- */}
      <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-white p-6 rounded-2xl border border-yellow-100 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <div className="flex items-center gap-3 mb-1">
                    <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
                        <FaUsers className="text-xl" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Quản Lý Người Dùng</h2>
                </div>
                <p className="text-gray-500 text-sm ml-11">Quản lý tài khoản khách hàng và phân quyền quản trị.</p>
            </div>
            
            <div className="flex gap-4">
                <div className="bg-white px-5 py-3 rounded-xl border border-gray-100 shadow-sm text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Tổng User</p>
                    <p className="text-2xl font-bold text-yellow-600 leading-none">{users.length}</p>
                </div>
                <div className="bg-white px-5 py-3 rounded-xl border border-gray-100 shadow-sm text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Admin</p>
                    <p className="text-2xl font-bold text-purple-600 leading-none">{adminCount}</p>
                </div>
            </div>
        </div>
      </div>

      {/* --- D. THANH CÔNG CỤ (Tìm kiếm) --- */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm theo tên hoặc email..." 
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all outline-none text-sm"
          />
        </div>
      </div>

      {/* --- E. BẢNG DỮ LIỆU --- */}
      <div className="overflow-hidden border border-gray-200 rounded-xl shadow-sm bg-white min-h-[400px]">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 text-left">
            <tr>
              <th className="px-6 py-4 font-semibold w-16">#</th>
              <th className="px-6 py-4 font-semibold">Thông tin người dùng</th>
              <th className="px-6 py-4 font-semibold">Tài khoản (Username)</th>
              <th className="px-6 py-4 font-semibold">Vai trò</th>
              <th className="px-6 py-4 font-semibold text-center">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {currentUsers.map((user, index) => (
              <tr key={user._id} className="hover:bg-gray-50 transition-colors duration-150 group">
                <td className="px-6 py-4 font-medium text-gray-400">
                    {indexOfFirstItem + index + 1}
                </td>
                
                <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm ${user.isAdmin ? 'bg-purple-500' : 'bg-yellow-500'}`}>
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.email || 'Chưa cập nhật email'}</p>
                        </div>
                    </div>
                </td>

                <td className="px-6 py-4 font-mono text-gray-600">
                    {user.username}
                </td>

                <td className="px-6 py-4">
                  {user.isAdmin ? (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-700 border border-purple-200">
                        <FaUserShield className="mr-1.5" /> Admin
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-600 border border-gray-200">
                        <FaUser className="mr-1.5 text-gray-400" /> Khách hàng
                    </span>
                  )}
                </td>

                <td className="px-6 py-4 text-center">
                  {!user.isAdmin ? (
                    <button 
                      onClick={() => setConfirmDeleteId(user._id)} 
                      className="p-2 bg-white border border-gray-200 text-red-500 rounded-lg hover:bg-red-50 hover:border-red-200 transition-all shadow-sm opacity-80 group-hover:opacity-100"
                      title="Xóa người dùng"
                    >
                      <FaTrash />
                    </button>
                  ) : (
                    <span className="text-xs text-gray-400 italic select-none">Không thể xóa</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
            <div className="text-center py-20">
                <div className="flex flex-col items-center opacity-50">
                    <FaUsers className="text-6xl text-gray-300 mb-4" />
                    <p className="text-gray-500 font-medium">Chưa có người dùng nào.</p>
                </div>
            </div>
        )}
      </div>

      {/* --- F. THANH PHÂN TRANG --- */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6 pb-8">
            <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1} className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                <FaAngleLeft />
            </button>
            <div className="flex gap-1">
                {[...Array(totalPages)].map((_, i) => (
                    <button key={i} onClick={() => paginate(i + 1)} className={`w-9 h-9 flex items-center justify-center rounded-lg font-bold text-sm transition-all shadow-sm ${currentPage === i + 1 ? 'bg-yellow-500 text-white border-yellow-500 transform scale-105' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                        {i + 1}
                    </button>
                ))}
            </div>
            <button onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages} className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                <FaAngleRight />
            </button>
        </div>
      )}
    </div>
  );
};

export default UsersTab;