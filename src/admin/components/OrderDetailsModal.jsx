import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Package,
  MapPin,
  CreditCard,
  Clock,
  CheckCircle2,
  Truck,
  AlertCircle,
  Save,
  Tag,
  Smartphone,
  PhoneCall,
  Mail,
  Zap,
  Info
} from 'lucide-react';
import api from '../../utils/api';

const OrderDetailsModal = ({ order, isOpen, onClose, onUpdateStatus }) => {
  const [tempStatus, setTempStatus] = useState(order?.status);
  const [fullOrderDetails, setFullOrderDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchOrderDetails = async () => {
    const orderId = order._id || order.order_id;
    if (!orderId) return;

    setIsLoading(true);
    try {
      const response = await api.get(`/admin/order_details/${orderId}`);
      /* console.log("🔥 Full Order Details from Backend:", response) */;
      if (response && response.status === 'success') {
        setFullOrderDetails(response.data);
      }
    } catch (error) {
      console.error("Error fetching order details:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (order && isOpen) {
      setTempStatus(order.status);
      fetchOrderDetails();
    }
  }, [order, isOpen]);

  if (!isOpen || !order) return null;

  const data = fullOrderDetails || {};
  const customer = data.customer || {};
  const shipping = data.shipping_address || {};
  const items = data.items || [];
  const payment = data.payment_details || {};

  // Extract coupon code from either API data (using coupon_applied from backend) or parent order
  const couponCode = data.coupon_applied || data.coupon_code || data.coupon || order.coupon_applied || order.coupon_code || order.coupon || order.couponCode || order.fullOrder?.coupon_code || order.fullOrder?.coupon_applied;

  const statusColors = {
    'Pending': 'text-amber-600 bg-amber-50',
    'Dispatch': 'text-amber-600 bg-amber-50',
    'Completed': 'text-emerald-600 bg-emerald-50',
    'Paid': 'text-emerald-600 bg-emerald-50',
    'Reject': 'text-red-600 bg-red-50'
  };

  const statusIcons = {
    'Pending': <Clock size={20} />,
    'Dispatch': <Truck size={20} />,
    'Completed': <CheckCircle2 size={20} />,
    'Paid': <CheckCircle2 size={20} />,
    'Reject': <AlertCircle size={20} />
  };

  const getPaymentIcon = () => {
    const method = order?.fullOrder?.paymentMethod;
    const provider = order?.fullOrder?.paymentResult?.provider?.toLowerCase() || '';

    if (provider.includes('google')) return <Zap size={20} className="text-blue-500" />;
    if (provider.includes('phonepe')) return <PhoneCall size={20} className="text-purple-500" />;
    if (provider.includes('upi')) return <Zap size={20} className="text-orange-500" />;
    return <CreditCard size={20} className="text-[#D4AF37]" />;
  };

  const handleSaveStatus = () => {
    onUpdateStatus(order._id, tempStatus);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-end">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="relative w-full max-w-2xl h-full bg-[#FFFDF8] shadow-2xl overflow-y-auto flex flex-col font-outfit"
        >
          {/* Header */}
          <div className="p-8 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-[#FFFDF8] z-10">
            <div>
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <h2 className="text-3xl font-black text-[#3E2723]">Order Details</h2>
                <span className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2 ${statusColors[tempStatus] || statusColors['Pending']}`}>
                  {statusIcons[tempStatus] || statusIcons['Pending']}
                  {tempStatus}
                </span>
                {couponCode && (
                  <span className="px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30">
                    <Tag size={12} />
                    {couponCode}
                  </span>
                )}
              </div>
              <p className="text-sm font-bold text-gray-400">Placed on {data.created_at ? new Date(data.created_at).toLocaleString() : order.date}</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-800"
            >
              <X size={28} />
            </button>
          </div>

          <div className="p-8 space-y-10 flex-1 relative">
            {isLoading && (
              <div className="absolute inset-0 z-20 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 border-4 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin"></div>
                <p className="text-sm font-bold text-[#3E2723]/60 uppercase tracking-widest">Fetching Order Details...</p>
              </div>
            )}
            {/* Customer & Payment Info Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Package size={14} /> Customer Information
                </h3>
                <div className="bg-white border border-gray-100 p-6 rounded-[2rem] shadow-sm space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3E2723] to-[#2D1A11] text-[#D4AF37] flex items-center justify-center font-black text-xl">
                      {customer.full_name?.charAt(0) || 'C'}
                    </div>
                    <div>
                      <p className="font-black text-[#3E2723] text-lg">{customer.full_name || 'Guest Customer'}</p>
                      <div className="flex items-center gap-2 text-gray-400 text-xs font-bold mt-1">
                        <Mail size={12} /> {customer.email || 'No Email Provided'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-2 text-sm font-bold text-gray-600">
                    <PhoneCall size={16} className="text-[#D4AF37]" />
                    <span>{customer.phone || 'N/A'}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <CreditCard size={14} /> Payment Details
                </h3>
                <div className="bg-white border border-gray-100 p-6 rounded-[2rem] shadow-sm flex flex-col justify-between h-[124px]">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
                      PAID ONLINE
                    </span>
                    <CreditCard size={20} className="text-emerald-500" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Transaction ID</p>
                    <p className="font-black text-emerald-600 text-xs flex items-center gap-2">
                      <CheckCircle2 size={14} /> {payment.razorpay_payment_id || 'Verified'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <MapPin size={14} /> Delivery Address
              </h3>
              <div className="bg-white border border-gray-100 p-6 rounded-[2rem] shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                  <MapPin size={80} />
                </div>
                <div className="relative z-10">
                  <p className="font-bold text-[#3E2723] text-lg mb-2">{shipping.name || customer.full_name || 'Customer'}</p>
                  <div className="text-sm text-gray-500 font-medium leading-relaxed max-w-md">
                    {shipping.house_number && <span>H.No: {shipping.house_number}, </span>}
                    {shipping.street && <span>{shipping.street}, </span>}
                    {shipping.landmark && <span className="italic">(Near {shipping.landmark}), </span>}
                    <br />
                    {shipping.village && <span>{shipping.village}, </span>}
                    {shipping.mandal && <span>{shipping.mandal} Mandal, </span>}
                    <br />
                    {shipping.dist && <span>{shipping.dist} District, </span>}
                    {shipping.state && <span>{shipping.state}</span>}
                    {shipping.pincode && <span> - <span className="font-black">{shipping.pincode}</span></span>}
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Order Breakdown</h3>
              <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <tr>
                      <th className="px-8 py-4">Item Details</th>
                      <th className="px-8 py-4 text-center">Price</th>
                      <th className="px-8 py-4 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {items.map((item, idx) => (
                      <tr key={idx} className="group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center border border-gray-100 group-hover:scale-105 transition-transform">
                              {item.product_image ? (
                                <img src={item.product_image} alt={item.product_name} className="w-full h-full object-cover" />
                              ) : (
                                <Package size={24} className="text-gray-300" />
                              )}
                            </div>
                            <div>
                              <p className="font-black text-[#3E2723] text-sm capitalize">{item.product_name}</p>
                              <p className="text-xs font-bold text-[#D4AF37] mt-1">{item.weight_variant} <span className="text-gray-300 mx-1">|</span> Qty: {item.quantity}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-center text-sm font-bold text-gray-600">₹{item.unit_price}</td>
                        <td className="px-8 py-6 text-right font-black text-[#3E2723] text-sm">₹{item.unit_price * item.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Payment Summary */}
            <div className="space-y-4 bg-gradient-to-br from-[#3E2723] to-[#1A110D] text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full -mr-32 -mt-32 blur-[100px]"></div>

              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] opacity-60 flex items-center gap-2">
                  <Info size={16} /> Final Invoice
                </h3>
              </div>

              <div className="space-y-4">
                {couponCode && (
                  <div className="flex justify-between items-center text-sm text-[#D4AF37] mb-2 bg-[#D4AF37]/5 px-4 py-2.5 rounded-xl border border-[#D4AF37]/20">
                    <span className="opacity-90 font-black uppercase tracking-widest text-[10px] flex items-center gap-1.5">
                      <Tag size={12} /> Coupon Applied
                    </span>
                    <span className="font-black tracking-wider uppercase text-xs">{couponCode}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="opacity-60 font-bold uppercase tracking-widest text-[10px]">Items Subtotal</span>
                  <span className="font-bold tracking-wider">₹{(data.total_amount || 0).toLocaleString()}</span>
                </div>

                <div className="h-px bg-white/10 my-6"></div>

                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Total Amount Received</p>
                    <p className="text-4xl font-black text-[#D4AF37] tracking-tighter">₹{(data.total_amount || 0).toLocaleString()}</p>
                  </div>
                  <div className="text-right text-emerald-400">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Status</p>
                    <p className="text-sm font-black uppercase">PAID ONLINE</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Section */}
            {/* <div className="space-y-6 pt-4 pb-20">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Update Order Status</h3>
                  <p className="text-xs text-gray-400 mt-1">Change the shipping phase of this order.</p>
                </div>
                <div className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${statusColors[tempStatus]}`}>
                  {tempStatus}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {['Pending', 'Dispatch', 'Completed', 'Reject'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setTempStatus(status)}
                    className={`flex flex-col items-center gap-3 p-5 rounded-[2rem] border-2 transition-all group
                      ${tempStatus === status
                        ? 'border-[#D4AF37] bg-[#D4AF37]/5 shadow-xl shadow-[#D4AF37]/10'
                        : 'border-gray-50 hover:border-gray-200 bg-white'
                      }
                    `}
                  >
                    <div className={`transition-transform group-hover:scale-110 ${status === tempStatus ? 'text-[#D4AF37]' : 'text-gray-300'}`}>
                      {statusIcons[status]}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#3E2723]">{status}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-4 pt-6">
                <button
                  onClick={handleSaveStatus}
                  disabled={tempStatus === order.status}
                  className="flex-1 bg-[#3E2723] hover:bg-[#2D1A11] disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed text-[#D4AF37] py-5 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-3 transition-all shadow-xl shadow-[#3E2723]/20 active:scale-95"
                >
                  <Save size={18} />
                  Confirm Status Change
                </button>
              </div>
            </div> */}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default OrderDetailsModal;
