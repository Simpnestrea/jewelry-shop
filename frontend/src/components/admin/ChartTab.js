import React from 'react';
import { Line, Doughnut } from 'react-chartjs-2';
import { FaMoneyBillWave, FaShoppingCart, FaUserFriends, FaShippingFast, FaChartBar, FaArrowUp } from 'react-icons/fa';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler } from 'chart.js';

// Đăng ký thêm 'Filler' để tô màu dưới biểu đồ đường
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler);

const ChartTab = ({ orders = [], chartData }) => {
  // 1. Tính toán số liệu tổng quan
  const totalRevenue = orders.reduce((acc, item) => acc + item.totalPrice, 0);
  const totalOrders = orders.length;
  // Đếm user unique (không trùng lặp)
  const totalCustomers = new Set(orders.filter(o => o.user).map(o => o.user._id)).size; 
  const totalDelivered = orders.filter(o => o.isDelivered).length;

  // 2. Cấu hình Biểu đồ Đường (Doanh thu) - Style Vàng Gold
  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
            usePointStyle: true,
            boxWidth: 8,
        }
      },
      title: { display: false }, // Tắt title mặc định để dùng HTML title đẹp hơn
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#1f2937',
        bodyColor: '#1f2937',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
      }
    },
    scales: {
      y: {
        grid: {
            borderDash: [4, 4],
            color: '#f3f4f6',
            drawBorder: false,
        },
        ticks: {
            callback: (value) => value.toLocaleString('vi-VN') + 'đ' // Format tiền tệ trục Y
        }
      },
      x: {
        grid: {
            display: false, // Ẩn lưới trục X cho thoáng
        }
      }
    },
    tension: 0.4,
  };

  // Dữ liệu biểu đồ đường với màu sắc đồng bộ
  const lineChartDataConfig = {
    ...chartData,
    datasets: [{
       label: 'Doanh thu (VNĐ)',
       data: chartData?.datasets?.[0]?.data || [],
       borderColor: '#EAB308', // Màu Vàng (Yellow-500)
       backgroundColor: 'rgba(234, 179, 8, 0.1)', // Màu nền vàng nhạt trong suốt
       pointBackgroundColor: '#fff',
       pointBorderColor: '#EAB308',
       pointBorderWidth: 2,
       pointRadius: 4,
       pointHoverRadius: 6,
       fill: true, // Tô màu dưới đường kẻ
    }]
  };

  // 3. Cấu hình Biểu đồ Tròn
  const orderStatusData = {
    labels: ['Đã giao hàng', 'Chờ xử lý', 'Đã thanh toán'],
    datasets: [
      {
        data: [
          orders.filter(o => o.isDelivered).length,
          orders.filter(o => !o.isDelivered && !o.isPaid).length, // Chờ xử lý thực sự
          orders.filter(o => o.isPaid && !o.isDelivered).length, // Đã thanh toán nhưng chưa giao
        ],
        backgroundColor: [
            '#10B981', // Xanh lá (Giao thành công)
            '#F59E0B', // Vàng cam (Chờ xử lý)
            '#3B82F6', // Xanh dương (Đã thanh toán)
        ],
        borderWidth: 0,
        hoverOffset: 10,
      },
    ],
  };

  const doughnutOptions = {
    cutout: '70%', // Làm vòng tròn mỏng hơn cho hiện đại
    plugins: {
        legend: {
            position: 'bottom',
            labels: {
                usePointStyle: true,
                padding: 20,
            }
        }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* --- HEADER CARD (Gradient Vàng) --- */}
      <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-white p-6 rounded-2xl border border-yellow-100 shadow-sm">
        <div className="flex items-center gap-3 mb-1">
            <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
                <FaChartBar className="text-xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Thống Kê & Báo Cáo</h2>
        </div>
        <p className="text-gray-500 text-sm ml-11">Tổng quan hiệu suất kinh doanh của cửa hàng.</p>
      </div>

      {/* --- PHẦN 1: 4 THẺ THỐNG KÊ (CARDS) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Doanh thu */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div className="p-4 bg-yellow-100 text-yellow-600 rounded-full mr-4 shadow-inner">
            <FaMoneyBillWave size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Doanh thu</p>
            <h3 className="text-xl font-bold text-gray-800 mt-1">{totalRevenue.toLocaleString()}đ</h3>
          </div>
        </div>

        {/* Card 2: Đơn hàng */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div className="p-4 bg-blue-100 text-blue-600 rounded-full mr-4 shadow-inner">
            <FaShoppingCart size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Đơn hàng</p>
            <h3 className="text-xl font-bold text-gray-800 mt-1">{totalOrders}</h3>
          </div>
        </div>

        {/* Card 3: Khách hàng */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div className="p-4 bg-indigo-100 text-indigo-600 rounded-full mr-4 shadow-inner">
            <FaUserFriends size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Khách hàng</p>
            <h3 className="text-xl font-bold text-gray-800 mt-1">{totalCustomers}</h3>
          </div>
        </div>

        {/* Card 4: Vận chuyển */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div className="p-4 bg-green-100 text-green-600 rounded-full mr-4 shadow-inner">
            <FaShippingFast size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Đã giao</p>
            <h3 className="text-xl font-bold text-gray-800 mt-1">{totalDelivered}</h3>
          </div>
        </div>
      </div>

      {/* --- PHẦN 2: BIỂU ĐỒ (CHARTS) --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Biểu đồ Doanh thu (Chiếm 2 phần) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-gray-800 text-lg">Biểu đồ doanh thu</h3>
             <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center">
                <FaArrowUp className="mr-1"/> Cập nhật realtime
             </span>
          </div>
          <div className="h-80">
            <Line options={lineChartOptions} data={lineChartDataConfig} />
          </div>
        </div>

        {/* Biểu đồ Trạng thái (Chiếm 1 phần) */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col">
          <h3 className="font-bold text-gray-800 text-lg mb-6 text-center">Trạng thái đơn hàng</h3>
          <div className="flex-1 flex items-center justify-center relative">
             <div className="w-64 h-64 relative z-10">
                <Doughnut data={orderStatusData} options={doughnutOptions} />
             </div>
             {/* Text ở giữa biểu đồ tròn */}
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold text-gray-800">{totalOrders}</span>
                <span className="text-xs text-gray-500 uppercase">Tổng đơn</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartTab;