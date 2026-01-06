import Order from '../models/orderModel.js';
import User from '../models/userModel.js';
import Product from '../models/productModel.js';

// @desc    Lấy tất cả đơn hàng (Admin)
// @route   GET /api/admin/orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate('user', 'name username email');
    res.json(orders);
  } catch (error) {
    console.error('Lỗi lấy đơn hàng:', error);
    res.status(500).json({ message: 'Lỗi Server: ' + error.message });
  }
};

// @desc    Lấy thống kê doanh thu (Admin)
// @route   GET /api/admin/orders/stats
export const getOrderStats = async (req, res) => {
  try {
    const stats = await Order.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          totalRevenue: { $sum: '$totalPrice' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    res.json(stats);
  } catch (error) {
    console.error('Lỗi lấy thống kê:', error);
    res.status(500).json({ message: 'Lỗi Server: ' + error.message });
  }
};

// @desc    Cập nhật trạng thái "Đã giao" (Admin)
// @route   PUT /api/admin/orders/:id/deliver
export const deliverOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Đơn hàng không tồn tại' });
    }

    order.isDelivered = true;
    order.deliveredAt = new Date();
    await order.save();

    res.json(order);
  } catch (error) {
    console.error('Lỗi cập nhật đơn hàng:', error);
    res.status(500).json({ message: 'Lỗi Server: ' + error.message });
  }
};

// @desc    Lấy danh sách tất cả users (Admin)
// @route   GET /api/admin/users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('_id name username isAdmin createdAt');
    res.json(users);
  } catch (error) {
    console.error('Lỗi lấy danh sách users:', error);
    res.status(500).json({ message: 'Lỗi Server: ' + error.message });
  }
};

// @desc    Xóa user (Admin)
// @route   DELETE /api/admin/users/:id
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User không tồn tại' });
    }

    if (user.isAdmin) {
      return res.status(400).json({ message: 'Không thể xóa admin user' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User đã bị xóa' });
  } catch (error) {
    console.error('Lỗi xóa user:', error);
    res.status(500).json({ message: 'Lỗi Server: ' + error.message });
  }
};

// @desc    Lấy danh sách sản phẩm bán chạy nhất (Public)
// @route   GET /api/products/best-sellers
export const getBestSellers = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ purchaseCount: -1 }).limit(10);
    res.json(products);
  } catch (error) {
    console.error('Lỗi lấy sản phẩm bán chạy:', error);
    res.status(500).json({ message: 'Lỗi Server: ' + error.message });
  }
};

