import User from '../models/userModel.js';

// @desc    Đăng nhập
// @route   POST /api/users/login
export const authUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Tìm user theo username
    const user = await User.findOne({ username });

    // Kiểm tra password (so sánh trực tiếp)
    if (user && user.password === password) {
      res.json({
        _id: user._id,
        name: user.name,
        username: user.username,
        isAdmin: user.isAdmin,
      });
    } else {
      res.status(401).json({ message: 'Sai tên tài khoản hoặc mật khẩu' });
    }
  } catch (error) {
    console.error('Lỗi Đăng Nhập:', error);
    res.status(500).json({ message: 'Lỗi Server: ' + error.message });
  }
};

// @desc    Đăng ký tài khoản mới
// @route   POST /api/users
export const registerUser = async (req, res) => {
  try {
    const { name, username, password } = req.body;

    // Kiểm tra username trùng
    const userExists = await User.findOne({ username });

    if (userExists) {
      return res.status(400).json({ message: 'Tên tài khoản đã tồn tại' });
    }

    // Tạo user mới
    const user = await User.create({
      name,
      username,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        username: user.username,
        isAdmin: user.isAdmin,
      });
    } else {
      res.status(400).json({ message: 'Dữ liệu không hợp lệ' });
    }
  } catch (error) {
    console.error('Lỗi Đăng Ký:', error);
    res.status(500).json({ message: 'Lỗi Server: ' + error.message });
  }
};