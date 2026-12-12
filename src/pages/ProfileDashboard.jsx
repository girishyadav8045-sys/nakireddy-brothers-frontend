import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Package, ShoppingCart, MapPin, Settings, LogOut,
  ChevronRight, Edit2, Clock, CheckCircle2, X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { ThemeButton, ThemeCard, ThemeBadge } from '../components/ui/ThemeComponents';

const ProfileDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(null);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Log whenever selectedOrder changes (useful for debugging the modal)
  useEffect(() => {
    if (selectedOrder) {
      // console.log("📦 Selected Order Details:", selectedOrder);
    }
  }, [selectedOrder]);

  useEffect(() => {
    if (user) {
      setIsLoading(true);
      const customerId = user._id || user.id;
      Promise.all([
        api.get(`/customers/${customerId}/addresses`),
        api.get(`/customers/history/${customerId}`)
      ]).then(([addrRes, orderRes]) => {
        if (addrRes.status === 'success') setSavedAddresses(addrRes.data);
        if (orderRes.status === 'success') {
          // Normalize backend data to frontend format
          const normalizedOrders = (orderRes.data || []).map(o => {
            let parsedItems = [];
            try {
              parsedItems = Array.isArray(o.items) ? o.items : (typeof o.items === 'string' ? JSON.parse(o.items) : []);
              
              // Map individual item fields
              parsedItems = parsedItems.map(item => ({
                ...item,
                name: item.product_name || item.name || 'Unknown Product',
                price: item.unit_price || item.price || 0,
                weight: item.weight_variant || item.weight || '',
                quantity: item.quantity || 0,
                image: item.image || '/src/assets/images/founder.png'
              }));
            } catch (e) { console.error("Item parse error", e); }
            
            // Log normalized data for debugging
            // console.log("Normalized Order Items:", parsedItems);

            const calculatedItemsPrice = parsedItems.reduce((acc, item) => acc + (parseFloat(item.price) * parseInt(item.quantity || 1)), 0);
            const shippingPrice = o.shipping_fee || 0;
            const totalPrice = o.total_amount || 0;
            
            let discountAmount = o.discount_amount || o.discount || 0;
            if (discountAmount === 0 && calculatedItemsPrice > 0 && totalPrice > 0 && (calculatedItemsPrice + shippingPrice) > totalPrice) {
              discountAmount = (calculatedItemsPrice + shippingPrice) - totalPrice;
            }

            return {
              ...o,
              _id: o.order_id || 'N/A',
              totalPrice: totalPrice,
              itemsPrice: calculatedItemsPrice || totalPrice,
              shippingPrice: shippingPrice,
              taxPrice: 0,
              couponCode: o.coupon_applied || o.coupon_code || o.coupon || null,
              discountAmount: discountAmount,
              createdAt: o.created_at || new Date().toISOString(),
              orderItems: parsedItems,
              status: o.status || 'Pending',
              shippingAddress: typeof o.shipping_address === 'string' ? JSON.parse(o.shipping_address) : (o.shipping_address || {})
            };
          });
          setOrders(normalizedOrders);
        }
      }).catch(err => {
        console.error("Profile load error", err);
      }).finally(() => setIsLoading(false));
    }
  }, [user]);

  const stats = [
    { id: 'orders', label: 'My Orders', value: orders.length.toString(), icon: <Package size={18} />, action: 'tab' },
    { id: 'cart', label: 'My Cart', value: 'Items', icon: <ShoppingCart size={18} />, action: 'redirect', path: '/cart' },
    { id: 'addresses', label: 'Saved Address', value: savedAddresses.length.toString(), icon: <MapPin size={18} />, action: 'tab' }
  ];

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <ThemeCard className="p-12 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">Please Login</h2>
          <p className="mb-6">You need to be logged in to view your profile dashboard.</p>
          <ThemeButton onClick={() => window.location.href = '/'}>Go Home</ThemeButton>
        </ThemeCard>
      </div>
    );
  }

  const handleStatClick = (stat) => {
    if (stat.action === 'tab') {
      if (activeTab === stat.id) {
        setActiveTab(null); // Toggle off if clicked again
      } else {
        setActiveTab(stat.id);
      }
    } else if (stat.action === 'redirect') {
      navigate(stat.path);
    }
  };

  const renderContent = () => {
    // Only show content if a tab is active
    if (!activeTab) return null;

    switch (activeTab) {
      case 'orders':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pt-4">
            <h3 className="text-xl font-black text-[#3E2723]">Order History</h3>
            {orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order, i) => (
                  <ThemeCard key={i} onClick={() => setSelectedOrder(order)} className="p-4 md:p-6 flex items-center gap-4 group cursor-pointer hover:border-[#D4AF37]/50 transition-all shadow-soft border border-black/5 bg-white rounded-3xl">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden shadow-soft flex-shrink-0">
                      <img src={order.orderItems[0]?.image || '/placeholder.jpg'} alt={order.orderItems[0]?.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-black text-[#3E2723] truncate pr-2">{order.orderItems[0]?.name}</h4>
                        <span className="text-[10px] font-black text-[#D4AF37] shrink-0">#{order._id.replace('order_', '').toUpperCase()}</span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-bold text-[#5D4037]/60 uppercase">
                        <span>Total: <span className="text-[#3E2723]">₹{Number(order.totalPrice).toFixed(2)}</span></span>
                        <span>Date: <span className="text-[#3E2723]">{new Date(order.createdAt).toLocaleDateString()}</span></span>
                        <span>Status: <span className={order.status === 'Completed' ? 'text-green-600' : 'text-blue-600'}>{order.status}</span></span>
                      </div>
                    </div>
                  </ThemeCard>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-[#D4AF37]/20">
                <p className="text-sm font-bold text-[#5D4037]/40 uppercase tracking-widest">No orders yet</p>
              </div>
            )}
          </motion.div>
        );
      case 'addresses':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pt-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-black text-[#3E2723]">Saved Addresses</h3>
              <ThemeButton variant="secondary" className="py-2 px-4 text-[10px] font-black uppercase tracking-widest" onClick={() => navigate('/checkout')}>Add New</ThemeButton>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedAddresses.map((addr) => (
                <ThemeCard key={addr.address_id} className="p-5 border border-black/5 bg-white shadow-soft hover:border-[#D4AF37]/40 transition-all rounded-3xl">
                  <div className="flex justify-between items-start mb-3">
                    <ThemeBadge className="bg-[#D4AF37]/10 text-[#D4AF37] border-none text-[10px] px-3 font-black">ADDRESS</ThemeBadge>
                    <button
                      onClick={() => {
                        const customerId = user._id || user.id;
                        api.delete(`/customers/${customerId}/address/${addr.address_id}`).then(() => {
                          setSavedAddresses(prev => prev.filter(a => a.address_id !== addr.address_id));
                        });
                      }}
                      className="w-8 h-8 rounded-full bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all text-sm"
                    >×</button>
                  </div>
                  <h4 className="font-black text-[#3E2723] text-sm mb-1">{addr.name}</h4>
                  <p className="text-[11px] font-medium text-[#5D4037]/70 leading-relaxed">
                    {addr.house_number}, {addr.street}, {addr.landmark && `${addr.landmark}, `}
                    {addr.village}, {addr.mandal}, {addr.dist}, {addr.state} - {addr.pincode}
                  </p>
                  <p className="text-xs font-black text-[#3E2723] mt-3">{addr.phone_number}</p>
                </ThemeCard>
              ))}
              {savedAddresses.length === 0 && (
                <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-dashed border-[#D4AF37]/20">
                  <p className="text-sm font-bold text-[#5D4037]/40 uppercase tracking-widest">No addresses saved</p>
                </div>
              )}
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#FFFDF8] pt-4 md:pt-8 pb-12 px-4 md:px-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">

        {/* Header Section: Left Aligned */}
        <ThemeCard className="relative overflow-hidden bg-white p-6 md:p-8 shadow-soft rounded-[2.5rem] border border-black/5 flex items-center gap-6 group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700"></div>
          
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-[#3E2723] to-[#2D1A11] text-[#D4AF37] border-2 border-[#D4AF37]/20 relative shadow-soft flex-shrink-0 flex items-center justify-center font-black text-2xl md:text-3xl uppercase">
            {`${user.firstName?.charAt(0) || ''}${user.lastName?.charAt(0) || ''}` || 'C'}
          </div>

          <div className="flex-1 min-w-0 z-10">
            <h2 className="text-2xl md:text-3xl font-black text-[#3E2723] mb-1 truncate">{`${user.firstName} ${user.lastName || ''}`}</h2>
            <p className={`text-xs md:text-sm text-[#5D4037]/60 font-bold truncate ${user.phone ? 'mb-1' : 'mb-3'}`}>{user.email}</p>
            {user.phone && <p className="text-xs md:text-sm text-[#5D4037]/60 font-bold mb-3 truncate">{user.phone}</p>}
            
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/5 px-3 py-1 rounded-full">
                Since {new Date().getFullYear()}
              </span>
              <button
                onClick={() => setIsLogoutModalOpen(true)}
                className="text-[10px] font-black uppercase tracking-widest text-red-500 hover:text-red-700 flex items-center gap-1.5 transition-all bg-red-50 hover:bg-red-100 px-3 py-1 rounded-full border border-red-200"
              >
                <LogOut size={12} />
                Logout
              </button>
            </div>
          </div>
        </ThemeCard>

        {/* Navigation Grid: No scroll, all visible */}
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {stats.map((stat, i) => (
            <button 
              key={i} 
              onClick={() => handleStatClick(stat)}
              className={`flex flex-col items-center justify-center p-4 md:p-6 rounded-[2rem] transition-all border shadow-soft group
                ${activeTab === stat.id && stat.action !== 'redirect' 
                  ? 'bg-[#3E2723] border-[#3E2723] scale-[1.02]' 
                  : 'bg-white border-black/5 hover:border-[#D4AF37]/30'}`}
            >
              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-2 transition-colors
                ${activeTab === stat.id && stat.action !== 'redirect' ? 'bg-[#D4AF37] text-[#3E2723]' : 'bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-white'}`}>
                {stat.icon}
              </div>
              <span className={`text-[10px] md:text-xs font-black uppercase tracking-widest text-center ${activeTab === stat.id && stat.action !== 'redirect' ? 'text-white' : 'text-[#3E2723]'}`}>
                {stat.label.split(' ')[1] || stat.label}
              </span>
            </button>
          ))}
        </div>

        {/* Main Content Area: Only shows if content exists */}
        <div className="transition-all duration-500">
          {renderContent()}
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {isLogoutModalOpen && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setIsLogoutModalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-10 max-w-sm w-full relative z-10 text-center shadow-medium"
            >
              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <LogOut size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#3E2723] mb-2">Are you sure?</h3>
              <p className="text-[#5D4037]/60 mb-8">You are about to logout from your secure session.</p>
              <div className="flex gap-4">
                <ThemeButton variant="secondary" className="flex-1" onClick={() => setIsLogoutModalOpen(false)}>Cancel</ThemeButton>
                <ThemeButton className="flex-1 bg-red-500 hover:bg-red-600 border-none" onClick={() => {
                  logout();
                  navigate('/');
                }}>Logout Securely</ThemeButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setSelectedOrder(null)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] p-8 md:p-10 max-w-2xl w-full relative z-10 shadow-2xl overflow-y-auto max-h-[90vh] font-outfit"
            >
              <button
                onClick={() => setSelectedOrder(null)}
                className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} className="text-gray-400" />
              </button>

              <div className="mb-8 border-b border-[#D4AF37]/10 pb-6">
                <h3 className="text-2xl font-black text-[#3E2723] mb-1">Order Details</h3>
                <p className="text-sm font-bold text-[#D4AF37]">Order ID: #{selectedOrder._id.replace('order_', '').toUpperCase()}</p>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Date</p>
                    <p className="font-bold text-[#3E2723]">{new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Status</p>
                    <ThemeBadge className={`${selectedOrder.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'} border-none px-4`}>
                      {selectedOrder.status || 'Processing'}
                    </ThemeBadge>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Items Summary</p>
                  <div className="space-y-4">
                    {selectedOrder.orderItems.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden border border-white shadow-soft flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-[#3E2723]">{item.name}</p>
                          <p className="text-xs text-gray-500 font-bold">Qty: {item.quantity} × ₹{item.price}</p>
                          <p className="text-xs text-gray-500 font-bold">Wt: {item.weight}</p>
                        </div>
                        <p className="font-black text-[#3E2723]">₹{Number(item.quantity * item.price).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Delivery Address</p>
                    <div className="text-sm text-[#5D4037] font-bold">
                      <p>{selectedOrder.shippingAddress?.name}</p>
                      <p>{selectedOrder.shippingAddress?.house_number}, {selectedOrder.shippingAddress?.street}</p>
                      <p>{selectedOrder.shippingAddress?.village}, {selectedOrder.shippingAddress?.mandal}</p>
                      <p>{selectedOrder.shippingAddress?.dist}, {selectedOrder.shippingAddress?.state} - {selectedOrder.shippingAddress?.pincode}</p>
                      <p className="mt-2 text-[#D4AF37]">{selectedOrder.shippingAddress?.phone_number}</p>
                    </div>
                  </div>
                  <div className="bg-[#3E2723] text-white rounded-3xl p-6 space-y-3">
                    <div className="flex justify-between text-sm opacity-70">
                      <span>Items Total</span>
                      <span>₹{Number(selectedOrder.itemsPrice).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm opacity-70">
                      <span>Shipping</span>
                      <span>₹{Number(selectedOrder.shippingPrice).toFixed(2)}</span>
                    </div>
                    {selectedOrder.discountAmount > 0 && (
                      <div className="flex justify-between text-sm text-[#D4AF37] font-bold">
                        <span>Coupon {selectedOrder.couponCode ? `(${selectedOrder.couponCode})` : 'Discount'}</span>
                        <span>-₹{Number(selectedOrder.discountAmount).toFixed(2)}</span>
                      </div>
                    )}
                    <div className="pt-3 border-t border-white/10 flex justify-between font-black text-xl text-[#D4AF37]">
                      <span>Total Paid</span>
                      <span>₹{Number(selectedOrder.totalPrice).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
              

              <div className="mt-10">
                <ThemeButton onClick={() => setSelectedOrder(null)} className="w-full py-4">Back to Orders</ThemeButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileDashboard;
