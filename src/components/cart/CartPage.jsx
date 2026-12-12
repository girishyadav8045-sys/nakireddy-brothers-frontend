import React, { useState, useEffect } from 'react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../../contexts/ToastContext';
import { ShieldCheck, Truck, Clock } from 'lucide-react';
import { ThemeButton, ThemeCard } from '../ui/ThemeComponents';
import api from '../../utils/api';
import CartItems from './CartItems';
import CartCoupons from './CartCoupons';
import confetti from 'canvas-confetti';

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    subtotal,
    shipping,
    total,
    discountAmount,
    coupon,
    applyCoupon,
    removeCoupon,
    clearCart
  } = useCart();

  const { user, openAuthModal } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [couponInput, setCouponInput] = useState('');
  const [activeCoupons, setActiveCoupons] = useState([]);

  useEffect(() => {
    const fetchActiveCoupons = async () => {
      try {
        const customerId = user?._id || user?.id || 'guest';
        const response = await api.get(`/coupons/active_coupons/${customerId}`);
        if (response && response.status === 'success') {
          setActiveCoupons(response.data || []);
        }
      } catch (err) {
        console.error("Failed to fetch coupons", err);
      }
    };
    fetchActiveCoupons();
  }, [user]);

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    const result = await applyCoupon(couponInput.trim().toUpperCase());

    if (result.success) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#7B0F0F', '#D4AF37', '#ffffff']
      });
      showToast(result.message, 'success');
    } else {
      showToast(result.message, 'error');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 bg-background">
        <div className="w-64 h-64 mb-8 opacity-80">
          <img src="/src/assets/images/hero2.png" alt="Empty Box" className="w-full h-full object-contain drop-shadow-xl" />
        </div>
        <h2 className="text-3xl font-bold text-text-primary mb-4">Your Halwa Cart is Empty</h2>
        <p className="text-text-secondary mb-8 text-center max-w-md">Looks like you haven't added any of our delicious authentic Madugula Halwas to your cart yet.</p>
        <Link to="/products">
          <ThemeButton variant="primary" className="text-lg px-10">Shop Now</ThemeButton>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-7 px-4 md:px-[5%] transition-colors duration-300">
      <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-10">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-5 items-start">

        {/* Left Side: Cart Items & Coupons */}
        <div className="w-full lg:w-2/3 flex flex-col">
          <CartItems
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
          />

          <CartCoupons
            coupon={coupon}
            couponInput={couponInput}
            setCouponInput={setCouponInput}
            showToast={showToast}
            handleApplyCoupon={handleApplyCoupon}
            applyCoupon={applyCoupon}
            removeCoupon={removeCoupon}
            activeCoupons={activeCoupons}
            clearCart={clearCart}
          />
        </div>

        {/* Right Side: Order Summary */}
        <div className="w-full lg:w-1/3 lg:sticky lg:top-24">
          <ThemeCard className="p-8">
            <h2 className="text-2xl font-bold text-text-primary mb-6 border-b border-text-primary/10 pb-4 tracking-tight">Order Summary</h2>

            <div className="flex flex-col gap-4 text-text-primary">
              <div className="flex justify-between">
                <span className="text-text-secondary">Items ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</span>
                <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Delivery Charges</span>
                <span className="font-black text-emerald-600 tracking-widest text-xs">FREE</span>
              </div>

              {coupon && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Coupon Discount ({coupon.code})</span>
                  <span>-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="my-2 border-t border-dashed border-text-primary/20"></div>

              <div className="flex justify-between items-center mb-6">
                <span className="text-xl font-bold text-text-primary">Grand Total</span>
                <span className="text-3xl font-bold text-primary">₹{total.toFixed(2)}</span>
              </div>

              <ThemeButton
                variant="success"
                className="w-full text-lg py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02]"
                onClick={() => {
                  if (!user) openAuthModal('loginRequired');
                  else navigate('/checkout');
                }}
              >
                Place Order
              </ThemeButton>
            </div>
          </ThemeCard>

          {/* Bottom Features Section */}
          <div className="mt-8 flex flex-col gap-4">
            <div className="flex items-center gap-4 bg-card p-4 rounded-xl border border-primary/5">
              <div className="bg-primary/10 p-3 rounded-full text-primary"><Truck size={24} /></div>
              <div>
                <h4 className="font-bold text-text-primary">FREE Delivery</h4>
                <p className="text-xs text-text-secondary">Enjoy complimentary shipping on every order!</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-card p-4 rounded-xl border border-primary/5">
              <div className="bg-primary/10 p-3 rounded-full text-primary"><ShieldCheck size={24} /></div>
              <div>
                <h4 className="font-bold text-text-primary">Secure Payment</h4>
                <p className="text-xs text-text-secondary">UPI / Cards / Net Banking</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-card p-4 rounded-xl border border-primary/5">
              <div className="bg-primary/10 p-3 rounded-full text-primary"><Clock size={24} /></div>
              <div>
                <h4 className="font-bold text-text-primary">24/7 Support</h4>
                <p className="text-xs text-text-secondary">Always available to help</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
