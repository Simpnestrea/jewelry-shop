import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  // --- HÀM HỖ TRỢ: Lấy tên Key để lưu vào LocalStorage ---
  // Mục đích: Phân biệt giỏ hàng của từng người dùng
  const getCartKey = () => {
    const user = localStorage.getItem('userInfo');
    if (user) {
      const userData = JSON.parse(user);
      return `cart_${userData._id}`; // Ví dụ: cart_65a123... (Của User)
    }
    return 'cart_guest'; // (Của Khách vãng lai)
  };

  // 1. Khởi tạo State: Lấy dữ liệu đúng theo User hiện tại
  const [cartItems, setCartItems] = useState(() => {
    const key = getCartKey();
    const savedCart = localStorage.getItem(key);
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 2. Tự động lưu: Khi giỏ hàng thay đổi -> Lưu đúng vào Key của người đó
  useEffect(() => {
    const key = getCartKey();
    localStorage.setItem(key, JSON.stringify(cartItems));
  }, [cartItems]);

  // 3. [QUAN TRỌNG] Lắng nghe sự kiện Đăng Nhập / Đăng Xuất
  // Để cập nhật lại giỏ hàng ngay lập tức khi đổi tài khoản
  useEffect(() => {
    const handleStorageChange = () => {
        const key = getCartKey();
        const savedCart = localStorage.getItem(key);
        setCartItems(savedCart ? JSON.parse(savedCart) : []);
    };
    
    // Lắng nghe sự kiện tùy chỉnh "authChange" (được gọi ở Login hoặc Header)
    window.addEventListener('authChange', handleStorageChange);
    
    // Lắng nghe sự kiện storage (đề phòng mở nhiều tab)
    window.addEventListener('storage', handleStorageChange);

    return () => {
        window.removeEventListener('authChange', handleStorageChange);
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // --- CÁC CHỨC NĂNG CŨ (GIỮ NGUYÊN) ---

  // Thêm sản phẩm
  const addToCart = (product) => {
    const existItem = cartItems.find((x) => x._id === product._id);
    if (existItem) {
      setCartItems(
        cartItems.map((x) =>
          x._id === product._id ? { ...existItem, qty: existItem.qty + 1 } : x
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }
  };

  // Xóa sản phẩm
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((x) => x._id !== id));
  };

  // Tăng/Giảm số lượng
  const updateQuantity = (id, amount) => {
    setCartItems(cartItems.map(item => {
      if (item._id === id) {
        const newQty = item.qty + amount;
        return { ...item, qty: newQty > 0 ? newQty : 1 }; // Không cho giảm dưới 1
      }
      return item;
    }));
  };

  // Reset giỏ hàng
  const clearCart = () => {
    setCartItems([]);
  };

  // Tính tổng tiền
  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, totalAmount }}>
      {children}
    </CartContext.Provider>
  );
};