import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, MapPin, CreditCard, CheckCircle,
  ArrowLeft, Truck, ShieldCheck, ShoppingBag, Plus
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { ThemeButton, ThemeCard, ThemeBadge } from '../components/ui/ThemeComponents';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useToast } from '../contexts/ToastContext';
import confetti from 'canvas-confetti';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { cartItems, subtotal, shipping, total, clearCart, coupon, discountAmount } = useCart();
  const { user } = useAuth();

  const [currentStep, setCurrentStep] = useState(1); // 1: Address, 2: Payment, 3: Processing, 4: Success
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedSavedAddress, setSelectedSavedAddress] = useState(null);
  const [useNewAddress, setUseNewAddress] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [paymentId, setPaymentId] = useState('');

  const [addressForm, setAddressForm] = useState({
    name: '',
    phone_number: '',
    house_number: '',
    street: '',
    landmark: '',
    village: '',
    mandal: '',
    dist: '',
    state: 'Andhra Pradesh',
    pincode: '',
    saveAddress: true
  });

  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isFetchingPincode, setIsFetchingPincode] = useState(false);

  const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY || "rzp_test_Sm2xej5gW4PWhy";

  useEffect(() => {
    if (user) {
      const customerId = user._id || user.id;
      /* console.log(  "this is detiails of customer = " + customerId) */;

      api.get(`/customers/${customerId}/addresses`).then(res => {
        if (res.status === 'success' && res.data.length > 0) {
          setSavedAddresses(res.data);
          // Auto-select the first one if available
          setSelectedSavedAddress(res.data[0].address_id);
        } else {
          setUseNewAddress(true);
        }
      }).catch((err) => {
        console.error("Backend Error (500) Details:", err);
        showToast("Backend address service is currently unavailable.", "error");
        setUseNewAddress(true);
      });
    } else {
      setUseNewAddress(true);
    }
  }, [user]);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePincodeChange = async (e) => {
    const pin = e.target.value.replace(/\D/g, '').slice(0, 6);
    setAddressForm(prev => ({ ...prev, pincode: pin }));

    if (pin.length === 6) {
      setIsFetchingPincode(true);
      try {
        const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
        const data = await response.json();

        if (data && data[0] && data[0].Status === 'Success') {
          const postOffice = data[0].PostOffice[0];
          setAddressForm(prev => ({
            ...prev,
            mandal: postOffice.Block || postOffice.Name || prev.mandal,
            dist: postOffice.District || postOffice.Region || postOffice.Division || prev.dist,
            state: postOffice.State || prev.state
          }));
          showToast('Pincode details auto-filled successfully!', 'success');
        } else {
          showToast('Invalid Pincode or details not found', 'error');
        }
      } catch (error) {
        console.warn("postalpincode.in failed (likely SSL error), falling back to zippopotam.us");
        try {
          const fallbackRes = await fetch(`https://api.zippopotam.us/in/${pin}`);
          if (fallbackRes.ok) {
            const fbData = await fallbackRes.json();
            if (fbData.places && fbData.places.length > 0) {
              const place = fbData.places[0];
              setAddressForm(prev => ({
                ...prev,
                state: place.state || prev.state,
                // Zippopotam does not provide district reliably, so we map place name to mandal
                mandal: place['place name'] || prev.mandal
              }));
              showToast('State and region auto-filled successfully!', 'success');
            }
          } else {
            showToast('Invalid Pincode or details not found', 'error');
          }
        } catch (fbError) {
          console.error("Error fetching pincode details from all sources:", fbError);
          showToast('Could not fetch details. Please enter manually.', 'error');
        }
      } finally {
        setIsFetchingPincode(false);
      }
    }
  };

  const handleAddressSubmit = async (e) => {
    e.preventDefault();

    // Validate Phone Number
    if (useNewAddress && addressForm.phone_number.length !== 10) {
      showToast('Phone number must be exactly 10 digits', 'error');
      return;
    }

    const customerId = user._id || user.id;

    if (useNewAddress) {
      try {
        const res = await api.post(`/customers/${customerId}/address`, addressForm);
        if (res.status === 'success') {
          showToast('Address saved successfully!', 'success');
          // If the user wants to save it for future use, we've already done it.
          // We need the ID for the payment creation.
          setSelectedSavedAddress(res.address_id);
          setUseNewAddress(false);
          // Refresh addresses list to include the new one
          const addrList = await api.get(`/customers/${customerId}/addresses`);
          if (addrList.status === 'success') setSavedAddresses(addrList.data);
        }
      } catch (err) {
        console.error("Failed to save address:", err);
        showToast('Failed to save address', 'error');
        return;
      }
    }
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentSubmit = async () => {
    setIsProcessingPayment(true);
    const customerId = user._id || user.id;

    try {
      // --- STEP 1: CREATE ORDER IN BACKEND ---
      const orderReq = {
        customer_id: customerId,
        address_id: selectedSavedAddress,
        coupon_code: coupon ? coupon.code : null
      };

      const orderRes = await api.post('/payments/create-order', orderReq);

      if (orderRes.status !== 'success') {
        showToast('Failed to create payment order', 'error');
        setIsProcessingPayment(false);
        return;
      }

      // --- STEP 2: OPEN RAZORPAY POPUP ---
      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded) {
        showToast('Razorpay SDK failed to load', 'error');
        setIsProcessingPayment(false);
        return;
      }

      const activeAddr = savedAddresses.find(a => a.address_id === selectedSavedAddress) || addressForm;

      const options = {
        key: orderRes.key_id, // Use key from backend
        amount: orderRes.amount,
        currency: orderRes.currency,
        name: "Sri Manikanta's Original Madugula Halwa",
        description: "Premium Madugula Halwa",
        order_id: orderRes.razorpay_order_id, // Important: pass the order_id from backend
        image: "https://Sri Manikanta's Original Madugula Halwa.vercel.app/logo.png",
        prefill: {
          name: activeAddr.name || user?.name || '',
          email: user?.email || '',
          contact: activeAddr.phone_number || user?.phone || ''
        },
        theme: { color: "#D4AF37" },
        handler: async function (response) {
          try {
            setCurrentStep(3); // Show processing state

            // --- STEP 3: VERIFY PAYMENT IN BACKEND ---
            const verifyReq = {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              customer_id: customerId, // Including extra fields as per backend requirement
              address_id: selectedSavedAddress
            };

            const verifyRes = await api.post('/payments/verify', verifyReq);

            if (verifyRes && (verifyRes.status === 'success' || verifyRes.success === true || verifyRes.success === 'true' || verifyRes.message?.toLowerCase().includes('success'))) {
              setOrderId(response.razorpay_order_id);
              setPaymentId(response.razorpay_payment_id);
              setCurrentStep(4); // Success!
              clearCart();

              // Trigger massive confetti blast for successful payment
              confetti({
                particleCount: 150,
                spread: 100,
                origin: { y: 0.6 },
                colors: ['#D4AF37', '#ffffff', '#3E2723', '#2D1A11']
              });

              showToast('Order placed successfully!', 'success');

              setTimeout(() => {
                navigate('/products');
              }, 3000);
            } else {
              showToast('Payment verification failed', 'error');
              setCurrentStep(2);
            }
          } catch (error) {
            console.error("Verification error", error);
            showToast('Verification error: ' + (error.message || error.response?.data?.detail || 'Unknown error'), 'error');
            setCurrentStep(2);
          } finally {
            setIsProcessingPayment(false);
          }
        },
        modal: {
          ondismiss: function () {
            setIsProcessingPayment(false);
          }
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (error) {
      console.error("Order creation error", error);
      showToast('Error initializing payment: ' + (error.message || error.response?.data?.detail || 'Unknown error'), 'error');
      setIsProcessingPayment(false);
    }
  };

  if (cartItems.length === 0 && currentStep < 4) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFDF8] p-4">
        <ThemeCard className="p-12 text-center max-w-md">
          <ShoppingBag size={64} className="mx-auto mb-6 text-[#D4AF37]/20" />
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <ThemeButton onClick={() => navigate('/products')}>Go Shopping</ThemeButton>
        </ThemeCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF8] py-12 px-[5%]">
      <div className="max-w-6xl mx-auto">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12 gap-4 md:gap-8 overflow-x-auto py-4">
          {[
            { id: 1, label: 'Address', icon: <MapPin size={20} /> },
            { id: 2, label: 'Payment', icon: <CreditCard size={20} /> },
            { id: 4, label: 'Success', icon: <CheckCircle size={20} /> }
          ].map((step, i) => {
            const isGreen = currentStep > step.id || (currentStep === 4 && step.id === 4);
            const isGold = currentStep === step.id && currentStep !== 4;

            return (
              <React.Fragment key={step.id}>
                <div
                  onClick={() => {
                    if (currentStep > step.id && step.id === 1) {
                      setCurrentStep(step.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`flex flex-col items-center gap-2 min-w-[80px] ${isGreen || isGold ? 'text-[#D4AF37]' : 'text-[#5D4037]/30'} ${(currentStep > step.id && step.id === 1) ? 'cursor-pointer hover:opacity-80' : ''}`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 
                    ${isGreen ? 'bg-green-500 text-white shadow-soft scale-110' : isGold ? 'bg-[#D4AF37] text-white shadow-soft scale-110' : 'bg-white border-2 border-[#D4AF37]/10'}`}>
                    {isGreen ? <CheckCircle size={24} /> : step.icon}
                  </div>
                  <span className={`text-xs font-black uppercase tracking-tighter ${isGreen ? 'text-green-600' : ''}`}>{step.label}</span>
                </div>
                {i < 2 && (
                  <div className={`h-0.5 w-12 md:w-24 transition-all duration-1000 ${currentStep > step.id ? 'bg-green-500' : 'bg-[#D4AF37]/10'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {/* Main Content */}
          <div className={`lg:col-span-2 ${currentStep === 2 ? 'order-2' : 'order-1'}`}>
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  <h2 className="text-3xl font-bold text-[#3E2723] mb-8">Delivery Address</h2>

                  {savedAddresses.length > 0 && !useNewAddress ? (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {savedAddresses.map((addr) => (
                          <ThemeCard
                            key={addr.address_id}
                            onClick={() => setSelectedSavedAddress(addr.address_id)}
                            className={`p-6 cursor-pointer border-2 transition-all ${selectedSavedAddress === addr.address_id ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-[#D4AF37]/10 hover:border-[#D4AF37]/30'}`}
                          >
                            <div className="flex justify-between items-start mb-4">
                              <ThemeBadge className="bg-[#D4AF37] text-white">Saved Address</ThemeBadge>
                              {selectedSavedAddress === addr.address_id && <CheckCircle className="text-emerald-500" size={20} />}
                            </div>
                            <h4 className="font-bold text-[#3E2723]">{addr.name}</h4>
                            <p className="text-sm text-[#5D4037]/70 mt-1">
                              {addr.house_number}, {addr.street}, {addr.landmark && `${addr.landmark}, `}
                              {addr.village}, {addr.mandal}, {addr.dist}, {addr.state} - {addr.pincode}
                            </p>
                            <p className="text-sm font-bold text-[#3E2723] mt-2">{addr.phone_number}</p>
                          </ThemeCard>
                        ))}
                        <button
                          onClick={() => setUseNewAddress(true)}
                          className="p-6 border-2 border-dashed border-[#D4AF37]/30 rounded-[2rem] flex flex-col items-center justify-center gap-2 text-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all"
                        >
                          <Plus size={24} />
                          <span className="font-bold">Add New Address</span>
                        </button>
                      </div>
                      <ThemeButton onClick={() => {
                        setCurrentStep(2);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }} className="w-full md:w-auto px-12">Deliver to this Address</ThemeButton>
                    </div>
                  ) : (
                    <ThemeCard className="p-8">
                      <form onSubmit={handleAddressSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-[#3E2723]">Full Name</label>
                            <input
                              type="text" required
                              className="p-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none"
                              value={addressForm.name}
                              onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })}
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-[#3E2723]">Phone Number</label>
                            <input
                              type="tel" required maxLength="10"
                              className="p-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none"
                              value={addressForm.phone_number}
                              onChange={(e) => {
                                const val = e.target.value.replace(/\D/g, '');
                                if (val.length <= 10) {
                                  setAddressForm({ ...addressForm, phone_number: val });
                                }
                              }}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-[#3E2723]">House / Flat Number</label>
                            <input
                              type="text" required
                              className="p-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none"
                              value={addressForm.house_number}
                              onChange={(e) => setAddressForm({ ...addressForm, house_number: e.target.value })}
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-[#3E2723]">Street / Area</label>
                            <input
                              type="text" required
                              className="p-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none"
                              value={addressForm.street}
                              onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-[#3E2723]">Landmark (Optional)</label>
                            <input
                              type="text"
                              className="p-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none"
                              value={addressForm.landmark}
                              onChange={(e) => setAddressForm({ ...addressForm, landmark: e.target.value })}
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-[#3E2723]">Village / City</label>
                            <input
                              type="text" required
                              className="p-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none"
                              value={addressForm.village}
                              onChange={(e) => setAddressForm({ ...addressForm, village: e.target.value })}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                          <div className="flex flex-col gap-2 relative">
                            <label className="text-sm font-bold text-[#3E2723] flex justify-between">
                              Pincode
                              {isFetchingPincode && <span className="text-xs text-[#D4AF37] animate-pulse">Fetching...</span>}
                            </label>
                            <input type="text" maxLength="6" required className="p-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8]" value={addressForm.pincode} onChange={handlePincodeChange} />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-[#3E2723]">Mandal</label>
                            <input required className="p-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8]" value={addressForm.mandal} onChange={(e) => setAddressForm({ ...addressForm, mandal: e.target.value })} />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-[#3E2723]">District</label>
                            <input required className="p-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8]" value={addressForm.dist} onChange={(e) => setAddressForm({ ...addressForm, dist: e.target.value })} />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-[#3E2723]">State</label>
                            <input required className="p-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8]" value={addressForm.state} onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })} />
                          </div>

                        </div>
                        <div className="flex items-center gap-3">
                          <input type="checkbox" id="save" checked={addressForm.saveAddress} onChange={(e) => setAddressForm({ ...addressForm, saveAddress: e.target.checked })} />
                          <label htmlFor="save" className="text-sm text-[#5D4037]/70">Save this address for future</label>
                        </div>
                        <div className="flex gap-4">
                          <ThemeButton type="submit" className="flex-1">Continue to Payment</ThemeButton>
                          {savedAddresses.length > 0 && (
                            <ThemeButton variant="secondary" className="flex-1" onClick={() => setUseNewAddress(false)}>Use Saved Address</ThemeButton>
                          )}
                        </div>
                      </form>
                    </ThemeCard>
                  )}
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  <button onClick={() => {
                    setCurrentStep(1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }} className="flex items-center gap-2 text-[#D4AF37] font-bold mb-6 hover:-translate-x-1 transition-transform">
                    <ArrowLeft size={20} /> Change Address
                  </button>
                  <h2 className="text-3xl font-bold text-[#3E2723] mb-8">Payment Method</h2>
                  <ThemeCard className="p-10 border-2 border-[#D4AF37] bg-white shadow-medium relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
                      <ShieldCheck size={120} className="text-[#D4AF37]" />
                    </div>
                    <div className="relative z-10 text-center">
                      <div className="w-20 h-20 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-6">
                        <CreditCard size={40} />
                      </div>
                      <h3 className="text-2xl font-bold text-[#3E2723] mb-4">Razorpay Secure Checkout</h3>
                      <p className="text-[#5D4037]/70 mb-8 max-w-sm mx-auto">Pay securely via UPI, Card, Netbanking, or Wallet. Your payment is encrypted and protected.</p>
                      <button
                        onClick={handlePaymentSubmit}
                        disabled={isProcessingPayment}
                        className="hidden lg:block w-full py-5 text-xl font-bold text-white bg-green-600 hover:bg-green-700 shadow-xl rounded-full transition-transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isProcessingPayment ? 'Initiating Gateway...' : `Pay ₹${total.toFixed(2)} Now`}
                      </button>
                      <div className="mt-8 flex items-center justify-center gap-4 text-[#5D4037]/40">
                        <Truck size={20} /> <span className="text-xs uppercase tracking-widest font-black">Fast Delivery Guaranteed</span>
                      </div>
                    </div>
                  </ThemeCard>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                  <div className="w-24 h-24 border-4 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin mx-auto mb-8"></div>
                  <h2 className="text-3xl font-bold text-[#3E2723] mb-4">Processing Your Payment</h2>
                  <p className="text-[#5D4037]/60">Please do not refresh or close the page...</p>
                </motion.div>
              )}

              {currentStep === 4 && (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-20">
                  <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-soft animate-bounce">
                    <CheckCircle size={60} />
                  </div>
                  <h2 className="text-4xl font-bold text-[#3E2723] mb-4">Order Successful!</h2>
                  <p className="text-[#5D4037]/70 mb-2">Thank you for your order. Your delicious halwa will be dispatched soon.</p>
                  <div className="mb-12 space-y-1">
                    <p className="font-black text-[#3E2723]">Order ID: <span className="text-[#D4AF37]">#{orderId?.slice(-8).toUpperCase()}</span></p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Transaction ID: {paymentId || 'Processing...'}</p>
                  </div>
                  <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <ThemeButton onClick={() => navigate('/profile')}>Track Order</ThemeButton>
                    <ThemeButton variant="secondary" onClick={() => navigate('/products')}>Keep Shopping</ThemeButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary - Hide on Success Step */}
          {currentStep < 4 && (
            <div className={`lg:col-span-1 ${currentStep === 2 ? 'order-1' : 'order-2'}`}>
              <ThemeCard className="p-8 sticky top-32 z-10">
                <h3 className="text-xl font-bold text-[#3E2723] mb-6">Order Summary</h3>
                <div className="space-y-4 mb-8">
                  {cartItems.map((item) => (
                    <div key={`${item.id}-${item.weight}`} className="flex justify-between items-center gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/5 flex items-center justify-center overflow-hidden">
                          <img src={item.image || '/placeholder.jpg'} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#3E2723] leading-tight">{item.name}</p>
                          <p className="text-[10px] text-[#5D4037]/60 uppercase tracking-widest">{item.weight} x {item.quantity}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-[#3E2723]">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#D4AF37]/10 pt-6 space-y-3">
                  <div className="flex justify-between text-sm text-[#5D4037]/70">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-[#5D4037]/70">
                    <span>Shipping</span>
                    <span>₹{shipping.toFixed(2)}</span>
                  </div>
                  {coupon && (
                    <div className="flex justify-between text-sm text-green-600 font-bold">
                      <span>Coupon ({coupon.code})</span>
                      <span>-₹{discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xl font-bold text-[#3E2723] pt-4 border-t border-[#D4AF37]/10">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                </div>
              </ThemeCard>
            </div>
          )}
        </div>

        {/* STICKY MOBILE PAYMENT BUTTON */}
        {currentStep === 2 && (
          <div className="sticky bottom-24 md:bottom-6 z-50 flex justify-center mt-6 lg:hidden pointer-events-none">
            <button
              onClick={handlePaymentSubmit}
              disabled={isProcessingPayment}
              className="w-full max-w-sm py-4 text-lg font-bold text-white bg-green-600 hover:bg-green-700 shadow-[0_10px_40px_-10px_rgba(22,163,74,0.6)] rounded-full transition-transform active:scale-95 pointer-events-auto disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isProcessingPayment ? 'Initiating Gateway...' : `Pay ₹${total.toFixed(2)} Now`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
