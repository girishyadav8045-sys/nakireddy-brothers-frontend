import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

// Helper to manage guest ID
const getGuestId = () => {
  let gid = sessionStorage.getItem('halwa_guest_id');
  if (!gid) {
    gid = 'guest-' + Math.random().toString(36).substring(2, 11);
    sessionStorage.setItem('halwa_guest_id', gid);
  }
  return gid;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [coupon, setCoupon] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const userIdentifier = user ? (user._id || user.id) : getGuestId();

  // Fetch Cart from Backend
  const fetchCart = useCallback(async () => {
    if (!userIdentifier) return;
    try {
      setLoading(true);
      const response = await api.get(`/cart/${userIdentifier}`);
      if (response && response.status === 'success') {
        const items = response.items.map(item => ({
          id: item.product_id, // Base ID
          cartItemId: item.cart_item_id, // DB Row ID
          name: item.product_name,
          weight: item.weight_variant,
          price: item.unit_price,
          image: item.thumbnail || 'https://via.placeholder.com/150',
          quantity: item.quantity,
          itemTotal: item.item_total
        }));
        setCartItems(items);
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  }, [userIdentifier]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // Handle Cart Merging on Login
  useEffect(() => {
    const guestId = sessionStorage.getItem('halwa_guest_id');
    if (user && guestId) {
      const mergeCart = async () => {
        try {
          await api.put('/cart/merge', {
            customer_id: user._id || user.id,
            guest_id: guestId
          });
          sessionStorage.removeItem('halwa_guest_id');
          fetchCart();
        } catch (error) {
          console.error("Error merging cart:", error);
        }
      };
      mergeCart();
    }
  }, [user, fetchCart]);

  const addToCart = async (product, quantity = 1) => {
    try {
      // product parameter structure: { id, baseId, name, weight, price, image }
      const weightForBackend = product.weight === '1kg' ? 'kg' : product.weight;

      // Use baseId (from products page) or id (from details page if it's the raw ID)
      const productIdForBackend = product.baseId || product.id;

      const response = await api.post('/cart/add', {
        user_identifier: userIdentifier,
        product_id: productIdForBackend,
        weight_variant: weightForBackend,
        quantity: quantity
      });

      if (response.status === 'success') {
        fetchCart();
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      const response = await api.delete(`/cart/remove/${cartItemId}`);
      if (response.status === 'success') {
        fetchCart();
      }
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

  const updateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) {
      return removeFromCart(cartItemId);
    }
    try {
      const response = await api.put(`/cart/update/${cartItemId}`, null, {
        params: { quantity: newQuantity }
      });
      if (response.status === 'success') {
        fetchCart();
      }
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const clearCart = async () => {
    try {
      const response = await api.delete(`/cart/clear/${userIdentifier}`);
      if (response.status === 'success') {
        setCartItems([]);
        setCoupon(null);
      }
    } catch (error) {
      console.error("Error clearing cart:", error);
    }
  };

  const applyCoupon = async (code) => {
    try {
      const response = await api.post('/cart/validate_coupon', {
        coupon_code: code,
        customer_id: userIdentifier
      });

      if (response && response.status === 'success') {
        const { discount_amount, final_total } = response.data;
        setCoupon({
          code: code,
          discount: discount_amount,
          final_total: final_total
        });
        return { success: true, message: response.message || 'Coupon applied successfully!' };
      }
    } catch (error) {
      setCoupon(null); // Clear coupon on error
      let errorMessage = error.message || error.response?.data?.detail || 'Invalid coupon code';

      // If it's a minimum order value error (from backend) or any specific error, add a nice prefix
      if (errorMessage.includes('Add ₹') || errorMessage.includes('limit') || errorMessage.includes('expired') || errorMessage.includes('minimum')) {
        errorMessage = `You cannot use this coupon. ${errorMessage}`;
      }

      return { success: false, message: errorMessage };
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Use the discount amount provided by the server if available, otherwise 0
  const discountAmount = coupon ? coupon.discount : 0;

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  // Delivery is now FREE for all orders
  const shipping = 0;
  const total = discountedSubtotal + shipping;

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      coupon,
      subtotal,
      discountAmount,
      shipping,
      total,
      loading,
      cartCount: cartItems.reduce((count, item) => count + item.quantity, 0)
    }}>
      {children}
    </CartContext.Provider>
  );
};
