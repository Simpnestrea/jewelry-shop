import React, { useState } from 'react';
// Đã gộp FaClipboardList vào đây để sửa lỗi ESLint
import { 
    FaEye, FaTimes, FaAngleLeft, FaAngleRight, FaCheckCircle, FaExclamationTriangle,
    FaUser, FaBoxOpen, FaPhoneAlt, FaMapMarkerAlt, FaCreditCard, FaCalendarAlt, 
    FaShippingFast, FaBan, FaClipboardList 
} from 'react-icons/fa'; 

const OrdersTab = ({ orders, deliverHandler, cancelHandler }) => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  
  // --- 1. STATE QUẢN LÝ XÁC NHẬN & THÔNG BÁO ---
  const [confirmAction, setConfirmAction] = useState(null); 
  const [notification, setNotification] = useState(null);

  // --- 2. LOGIC PHÂN TRANG ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; 

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = orders.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(orders.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // --- 3. HÀM XỬ LÝ HÀNH ĐỘNG ---
  const openConfirmModal = (type, id) => {
    setConfirmAction({ type, id });
  };

  const handleConfirm = async () => {
    if (!confirmAction) return;
    const { type, id } = confirmAction;
    
    if (type === 'deliver') {
        await deliverHandler(id);
        setNotification("Đã xác nhận giao hàng thành công!");
    } else if (type === 'cancel') {
        await cancelHandler(id);
        setNotification("Đã hủy đơn hàng thành công!");
    }
    setConfirmAction(null); 
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* --- A. POPUP XÁC NHẬN (CONFIRM MODAL) --- */}
      {confirmAction && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[70] animate-fade-in">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 relative text-center border border-gray-100 transform transition-all scale-100">
                <div className="text-yellow-500 text-5xl mb-4 flex justify-center animate-pulse">
                    <FaExclamationTriangle />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Xác nhận hành động</h3>
                <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                    Bạn có chắc chắn muốn <span className="font-bold text-gray-900 uppercase">{confirmAction.type === 'deliver' ? 'GIAO' : 'HỦY'}</span> đơn hàng này không?
                </p>
                <div className="flex justify-center gap-3">
                    <button onClick={() => setConfirmAction(null)} className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                        Không
                    </button>
                    <button 
                        onClick={handleConfirm} 
                        className={`flex-1 px-4 py-2.5 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all ${confirmAction.type === 'deliver' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-600 hover:bg-red-700'}`}
                    >
                        Đồng ý
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* --- B. POPUP THÔNG BÁO XANH --- */}
      {notification && (
        <div className="fixed top-24 right-5 z-[80] px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce-in bg-white border-l-4 border-green-500">
          <div className="text-green-500 text-2xl"><FaCheckCircle /></div>
          <div className="text-gray-700 font-medium text-sm">{notification}</div>
          <button onClick={() => setNotification(null)} className="text-gray-400 hover:text-gray-600 ml-4 font-bold text-lg">✕</button>
        </div>
      )}

      {/* --- C. POPUP CHI TIẾT ĐƠN HÀNG (MODAL) --- */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-[60] animate-fade-in backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl relative overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header Modal */}
                <div className="bg-gray-900 text-white px-8 py-5 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="bg-white/10 p-3 rounded-full">
                            <FaBoxOpen className="text-yellow-400 text-xl" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold tracking-wide">Chi tiết đơn hàng</h3>
                            <p className="text-xs text-gray-400 font-mono tracking-wider mt-0.5">ID: #{selectedOrder._id.toUpperCase()}</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setSelectedOrder(null)}
                        className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all"
                    >
                        <FaTimes size={24} />
                    </button>
                </div>

                {/* Body Modal */}
                <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
                    {/* Cột Trái */}
                    <div className="md:w-1/3 bg-gray-50 p-8 border-r border-gray-200 overflow-y-auto">
                        <h4 className="font-bold text-gray-800 uppercase text-xs tracking-wider mb-6 border-b border-gray-200 pb-2">Thông tin giao nhận</h4>
                        
                        <div className="space-y-6">
                            <div className="flex gap-4 group">
                                <div className="mt-1 text-gray-400 group-hover:text-yellow-600 transition-colors"><FaUser /></div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Người nhận</p>
                                    <p className="font-medium text-gray-900">{selectedOrder.shippingAddress?.name || selectedOrder.user?.name}</p>
                                </div>
                            </div>

                            <div className="flex gap-4 group">
                                <div className="mt-1 text-gray-400 group-hover:text-yellow-600 transition-colors"><FaPhoneAlt /></div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Điện thoại</p>
                                    <p className="font-medium text-gray-900">{selectedOrder.shippingAddress?.phone}</p>
                                </div>
                            </div>

                            <div className="flex gap-4 group">
                                <div className="mt-1 text-gray-400 group-hover:text-yellow-600 transition-colors"><FaMapMarkerAlt /></div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Địa chỉ</p>
                                    <p className="font-medium text-gray-900 leading-snug">
                                        {selectedOrder.shippingAddress?.address}, {selectedOrder.shippingAddress?.city}
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 group">
                                <div className="mt-1 text-gray-400 group-hover:text-yellow-600 transition-colors"><FaCreditCard /></div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Thanh toán</p>
                                    <span className="inline-block bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded font-bold uppercase border border-blue-100">
                                        {selectedOrder.paymentMethod}
                                    </span>
                                </div>
                            </div>

                            <div className="flex gap-4 group">
                                <div className="mt-1 text-gray-400 group-hover:text-yellow-600 transition-colors"><FaCalendarAlt /></div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Ngày đặt</p>
                                    <p className="font-medium text-gray-900">
                                        {new Date(selectedOrder.createdAt).toLocaleDateString('vi-VN')}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 bg-white p-5 rounded-xl border border-gray-100 shadow-sm text-center">
                            <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Tổng thanh toán</p>
                            <p className="text-3xl font-bold text-red-600">{selectedOrder.totalPrice.toLocaleString()}đ</p>
                        </div>
                    </div>

                    {/* Cột Phải */}
                    <div className="md:w-2/3 p-8 overflow-y-auto bg-white">
                        <h4 className="font-bold text-gray-800 uppercase text-xs tracking-wider mb-6 border-b border-gray-100 pb-2 flex justify-between items-center">
                            <span>Danh sách sản phẩm ({selectedOrder.orderItems?.length})</span>
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border">
                                {selectedOrder.isCancelled ? <><FaBan className="text-red-500"/> <span className="text-red-600">Đã hủy</span></>
                                : selectedOrder.isDelivered ? <><FaCheckCircle className="text-green-500"/> <span className="text-green-600">Đã giao</span></>
                                : <><FaExclamationTriangle className="text-yellow-500"/> <span className="text-yellow-600">Đang xử lý</span></>}
                            </span>
                        </h4>

                        <div className="space-y-4">
                            {selectedOrder.orderItems && selectedOrder.orderItems.length > 0 ? (
                                selectedOrder.orderItems.map((item, index) => (
                                    <div key={index} className="flex items-center gap-5 p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all duration-200 group">
                                        <div className="w-16 h-16 border border-gray-200 rounded-lg overflow-hidden bg-white p-1 shadow-sm flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-gray-900 text-sm truncate group-hover:text-yellow-600 transition-colors" title={item.name}>{item.name}</p>
                                            <p className="text-xs text-gray-400 mt-1 font-mono">Mã: {item.product?.substring(0,8).toUpperCase()}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gray-900 text-sm">{item.price.toLocaleString()}đ</p>
                                            <p className="text-xs text-gray-500 font-medium">SL: {item.qty}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-gray-400 py-10 italic">Không có thông tin sản phẩm</p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 px-8 py-5 border-t border-gray-200 text-right">
                    <button onClick={() => setSelectedOrder(null)} className="bg-white border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg shadow-sm hover:bg-gray-50 transition font-medium text-sm">
                        Đóng cửa sổ
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* --- HEADER CARD --- */}
      <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-white p-6 rounded-2xl border border-yellow-100 shadow-sm mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <div className="flex items-center gap-3 mb-1">
                    <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
                        <FaClipboardList className="text-xl" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Quản Lý Đơn Hàng</h2>
                </div>
                <p className="text-gray-500 text-sm ml-11">Theo dõi và xử lý các đơn đặt hàng từ khách.</p>
            </div>
            
            <div className="bg-white px-5 py-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Tổng đơn</p>
                    <p className="text-2xl font-bold text-yellow-600 leading-none">{orders.length}</p>
                </div>
                <div className="h-10 w-px bg-gray-200"></div>
                <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Chờ xử lý</p>
                    <p className="text-2xl font-bold text-blue-600 leading-none">
                        {orders.filter(o => !o.isDelivered && !o.isCancelled).length}
                    </p>
                </div>
            </div>
        </div>
      </div>

      {/* --- D. BẢNG DỮ LIỆU --- */}
      <div className="overflow-hidden border border-gray-200 rounded-xl shadow-sm bg-white min-h-[400px]">
        <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider w-24">Mã Đơn</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Khách Hàng</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Tổng Tiền</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Trạng Thái</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-40">Hành Động</th>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {currentItems.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50 transition-colors duration-150 group">
                <td className="px-6 py-4 whitespace-nowrap font-mono text-xs font-bold text-blue-600">
                    #{order._id.substring(0, 8).toUpperCase()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                    {order.user ? order.user.name : <span className="text-gray-400 italic">Khách vãng lai</span>}
                </td>
                <td className="px-6 py-4 whitespace-nowrap font-bold text-red-600">
                    {order.totalPrice.toLocaleString()}đ
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap">
                    {order.isCancelled ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-100">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5"></span>Đã hủy
                        </span>
                    ) : order.isDelivered ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-100">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></span>Đã giao
                        </span>
                    ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-50 text-yellow-700 border border-yellow-100">
                            <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-1.5 animate-pulse"></span>Chờ xử lý
                        </span>
                    )}
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="flex justify-center items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                        <button 
                            onClick={() => setSelectedOrder(order)} 
                            className="p-2 bg-white border border-gray-200 text-gray-500 rounded-lg hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm" 
                            title="Xem chi tiết"
                        >
                            <FaEye />
                        </button>

                        {!order.isDelivered && !order.isCancelled ? (
                            <>
                                <button 
                                    onClick={() => openConfirmModal('deliver', order._id)} 
                                    className="p-2 bg-white border border-gray-200 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm"
                                    title="Xác nhận giao hàng"
                                >
                                    <FaShippingFast />
                                </button>
                                <button 
                                    onClick={() => openConfirmModal('cancel', order._id)} 
                                    className="p-2 bg-white border border-gray-200 text-red-500 rounded-lg hover:bg-red-600 hover:text-white hover:border-red-600 transition-all shadow-sm"
                                    title="Hủy đơn hàng"
                                >
                                    <FaBan />
                                </button>
                            </>
                        ) : (
                            <span className="text-gray-300 text-xs italic p-2 select-none">Hoàn tất</span>
                        )}
                    </div>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        
        {orders.length === 0 && (
            <div className="text-center py-20">
                <div className="flex flex-col items-center opacity-50">
                    <FaClipboardList className="text-6xl text-gray-300 mb-4" />
                    <p className="text-gray-500 font-medium">Chưa có đơn hàng nào.</p>
                </div>
            </div>
        )}
      </div>

      {/* --- E. THANH PHÂN TRANG (Style Vàng đồng bộ) --- */}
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

export default OrdersTab;