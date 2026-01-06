import asyncHandler from 'express-async-handler';
import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';

// @desc    Tạo đơn hàng mới
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    totalPrice,
  } = req.body;

  if (orderItems && orderItems.length === 0) {
    res.status(400);
    throw new Error('Không có sản phẩm trong đơn hàng');
  } else {
    // Tạo đơn hàng mới
    const order = new Order({
      orderItems,
      user: req.user._id,
      shippingAddress, // Đã bao gồm field 'name' nếu frontend gửi lên
      paymentMethod,
      totalPrice,
    });

    const createdOrder = await order.save();

    // Cập nhật số lượt mua (purchaseCount) cho từng sản phẩm
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (product) {
        product.purchaseCount = (product.purchaseCount || 0) + item.qty;
        // Trừ tồn kho khi đặt hàng (Nếu bạn muốn tự động trừ kho thì bỏ comment dòng dưới)
        // product.countInStock = product.countInStock - item.qty; 
        await product.save();
      }
    }

    res.status(201).json(createdOrder);
  }
});

// @desc    Lấy đơn hàng theo ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    'user',
    'name email'
  );

  if (order) {
    res.json(order);
  } else {
    res.status(404);
    throw new Error('Không tìm thấy đơn hàng');
  }
});

// @desc    Cập nhật trạng thái đã thanh toán
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isPaid = true;
    order.paidAt = Date.now();
    // Nếu có tích hợp PayPal/Stripe thì lưu thêm paymentResult ở đây
    
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Cập nhật trạng thái Đã Giao Hàng (Admin)
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isDelivered = true;
    order.deliveredAt = Date.now();

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    HỦY ĐƠN HÀNG (Admin) - [QUAN TRỌNG: FIX LỖI 500]
// @route   PUT /api/orders/:id/cancel
// @access  Private/Admin
const updateOrderToCancelled = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isCancelled = true; // Chuyển trạng thái sang đã hủy
    // Có thể thêm logic hoàn lại tồn kho nếu cần tại đây
    
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Lấy danh sách đơn hàng của User đang đăng nhập
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});

// @desc    Lấy tất cả đơn hàng (Admin Dashboard)
// @route   GET /api/admin/orders
// @access  Private/Admin
const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name').sort({ createdAt: -1 }); // Mới nhất lên đầu
  res.json(orders);
});

export {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  updateOrderToCancelled, // <-- Đã export hàm này
  getMyOrders,
  getOrders,
};