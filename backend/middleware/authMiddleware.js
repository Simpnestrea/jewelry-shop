import User from '../models/userModel.js';

// Middleware b?o v? route (ki?m tra dang nh?p)
export const protect = async (req, res, next) => {
  try {
    // L?y token t? header Authorization (format: "Bearer <userId>")
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ message: 'Khong co Authorization header' });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Khong co token' });
    }

    console.log(' Token nh?n du?c:', token);

    // Tim user trong database b?ng _id
    const user = await User.findById(token);

    if (!user) {
      console.log(' User kh�ng t?n t?i v?i ID:', token);
      return res.status(401).json({ message: 'Ngu?i d�ng kh�ng t?n t?i' });
    }

    // Gan user vao request
    req.user = user;
    
    console.log(' Auth middleware - User:', user.username);

    next();
  } catch (error) {
    console.error(' Auth middleware error:', error.message);
    res.status(401).json({ message: 'Token kh�ng h?p l?: ' + error.message });
  }
};

// Middleware kiem tra Admin (tu? ch?n)
export const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(401).json({ message: 'Chi danh cho Admin' });
  }
};
