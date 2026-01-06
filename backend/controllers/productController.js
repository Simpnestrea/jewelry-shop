import asyncHandler from 'express-async-handler';
import Product from '../models/productModel.js';

// @desc    Lấy tất cả sản phẩm
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// @desc    Lấy chi tiết 1 sản phẩm theo ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Không tìm thấy sản phẩm');
  }
});

// @desc    Xóa sản phẩm (Admin)
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await Product.deleteOne({ _id: product._id });
    res.json({ message: 'Đã xóa sản phẩm thành công' });
  } else {
    res.status(404);
    throw new Error('Không tìm thấy sản phẩm');
  }
});

// @desc    Tạo sản phẩm mới (Admin)
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const { 
    name, 
    price, 
    image, 
    category, 
    countInStock, 
    description, 
    productCollection,
    isStopSelling // <--- [MỚI] Nhận dữ liệu khi tạo
  } = req.body;

  const product = new Product({
    name,
    price,
    user: req.user._id, 
    image,
    category,
    productCollection: productCollection || null,
    isStopSelling: isStopSelling || false, // <--- [MỚI] Mặc định là false
    countInStock,
    numReviews: 0,
    description,
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// @desc    Cập nhật sản phẩm (Admin)
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const { 
    name, 
    price, 
    description, 
    image, 
    category, 
    countInStock, 
    productCollection,
    isStopSelling,
    isPromotional,
    discount 
  } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    // --- SỬA QUAN TRỌNG: Dùng || để giữ lại dữ liệu cũ nếu không gửi lên ---
    product.name = name || product.name;
    product.price = price || product.price;
    product.description = description || product.description;
    product.image = image || product.image;
    product.category = category || product.category;
    
    // Riêng số lượng kho có thể là 0 nên cần check undefined
    if (countInStock !== undefined) {
        product.countInStock = countInStock;
    }

    product.productCollection = productCollection || product.productCollection;

    // Cập nhật discount
    if (discount !== undefined) {
        product.discount = discount;
    }

    // --- Cập nhật trạng thái Ngừng Bán ---
    if (isStopSelling !== undefined) {
        product.isStopSelling = isStopSelling;
    }
    
    // --- Cập nhật trạng thái Khuyến Mãi ---
    if (isPromotional !== undefined) {
        product.isPromotional = isPromotional;
    }
    // ------------------------------------------

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error('Không tìm thấy sản phẩm');
  }
});

export {
  getProducts,
  getProductById,
  deleteProduct,
  createProduct,
  updateProduct,
};