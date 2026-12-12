import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Mail, User, Phone, ArrowRight, ShoppingCart } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { ThemeButton, ThemeCard } from './ThemeComponents';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import api from '../../utils/api';

const AuthModal = () => {
  const { isAuthModalOpen, authModalType, closeAuthModal, login, signup, user, loginAsAdmin, openAuthModal, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (isAuthModalOpen) {
      setError('');
    }
  }, [isAuthModalOpen, authModalType]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (authModalType === 'signup') {
      const res = await signup(formData.firstName, formData.lastName, formData.email, '', formData.phone);
      if (!res.success) setError(res.message);
      else closeAuthModal();
    } else {
      const res = await login(formData.email, '');
      if (!res.success) setError(res.message);
      else if (res.user?.role === 'admin') {
        /* console.log("🔑 [SUCCESS] Standard Email/Phone Admin Logged In:", res.user) */;
        navigate('/admin');
        closeAuthModal();
      } else {
        /* console.log("👤 [SUCCESS] Standard Email/Phone Customer Logged In:", res.user) */;
        closeAuthModal();
      }
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setError('');
    try {
      const res = await fetch("https://backend.tutorwise.ai/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: credentialResponse.credential })
      });
      
      const data = await res.json();
      /* console.log("🤖 [BACKEND RESPONSE] Google Auth Role Verification Result:", data) */;

      if (data.status === "success") {
        if (data.role === "admin") {
          // Log in as admin
          const adminDetails = {
            id: data.admin_id || data.id || data.admin_profile?.id || data.admin_profile?.admin_id || data.email,
            email: data.email,
            first_name: data.first_name || 'Admin',
            last_name: data.last_name || 'User',
            token: data.token || 'google-admin-' + data.email
          };
          /* console.log("🔑 [SUCCESS] Google Admin Logged In:", adminDetails) */;
          loginWithGoogle(adminDetails, 'admin');
          navigate("/admin");
          closeAuthModal();
        } 
        else if (data.role === "customer") {
          // Fetch complete profile using existing /customers/login endpoint
          const loginRes = await api.post('/customers/login', { identifier: data.email });
          
          if (loginRes.message === "Login successful") {
            const details = loginRes.customer_details;
            /* console.log("👤 [SUCCESS] Google Customer Logged In (Details Synced from DB):", details) */;
            loginWithGoogle(details, 'user');
            closeAuthModal();
          } else {
            // Fallback: if details fetch fails, treat as new user to be safe
            console.warn("⚠️ Google Customer matched, but profile retrieval failed. Redirecting to complete-profile.");
            navigate("/complete-profile", { 
              state: { email: data.email, googleName: data.name || '' } 
            });
            closeAuthModal();
          }
        } 
        else if (data.role === "new_user") {
          /* console.log("🆕 [REDIRECT] Google New User Detected. Moving to profile completion:", { email: data.email, googleName: data.name }) */;
          navigate("/complete-profile", { 
            state: { email: data.email, googleName: data.name } 
          });
          closeAuthModal();
        }
      } else {
        setError(data.detail || "Google Login failed on server.");
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError("Something went wrong during Google login.");
    }
  };

  const renderContent = () => {
    switch (authModalType) {
      case 'loginRequired':
        return (
          <div className="text-center py-6">
            <div className="w-20 h-20 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart size={40} />
            </div>
            <h2 className="text-2xl font-bold text-[#3E2723] mb-2">Login Required</h2>
            <p className="text-[#5D4037]/60 mb-8">Please login to add items to your cart and continue shopping.</p>
            <div className="space-y-3">
              <ThemeButton onClick={() => openAuthModal('login')} className="w-full py-4">Go to Login</ThemeButton>
              <button 
                onClick={closeAuthModal}
                className="w-full py-3 text-sm font-bold text-[#5D4037]/60 hover:text-[#D4AF37] transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        );
      case 'signup':
        return (
          <div className="animate-fade-up">
            <h2 className="text-3xl font-bold text-[#3E2723] mb-2 text-center">Create Account</h2>
            <p className="text-[#5D4037]/60 mb-8 text-center">Join our sweet community today</p>
            {error && <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-xl text-sm font-bold">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={20} />
                  <input 
                    type="text" 
                    placeholder="First Name"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none"
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    required
                  />
                </div>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={20} />
                  <input 
                    type="text" 
                    placeholder="Last Name"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none"
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={20} />
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={20} />
                <input 
                  type="tel" 
                  placeholder="Phone Number"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none"
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 10) {
                      setFormData({...formData, phone: value});
                    }
                  }}
                  value={formData.phone}
                  required
                />
              </div>
              <ThemeButton type="submit" className="w-full py-4 text-lg">Sign Up Securely</ThemeButton>
            </form>
            <p className="mt-6 text-center text-sm text-[#5D4037]">
              Already have an account? <button onClick={() => openAuthModal('login')} className="text-[#D4AF37] font-bold hover:underline">Login</button>
            </p>
          </div>
        );
      default: // login
        return (
          <div className="animate-fade-up pt-8 md:pt-0">
            {error && <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-xl text-sm font-bold">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={20} />
                <input 
                  type="text" 
                  placeholder="Email or Phone Number"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none font-bold"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  value={formData.email}
                  required
                  autoFocus
                />
              </div>
              
              <ThemeButton type="submit" className="w-full py-4 text-lg flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/10">
                Login Now
                <ArrowRight size={20} />
              </ThemeButton>

              <div className="flex items-center gap-4 py-1 my-2">
                <div className="h-[1px] bg-[#D4AF37]/20 flex-1"></div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Or continue with</span>
                <div className="h-[1px] bg-[#D4AF37]/20 flex-1"></div>
              </div>

              <div className="flex justify-center w-full mt-2">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => setError('Google Login Failed')}
                  useOneTap={false}
                  theme="filled_blue"
                  shape="pill"
                  width="360px"
                />
              </div>

            </form>
            <p className="mt-6 text-center text-sm text-[#5D4037]">
              Don't have an account? <button onClick={() => openAuthModal('signup')} className="text-[#D4AF37] font-bold hover:underline">Create Account</button>
            </p>
          </div>
        );
    }
  };

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
            onClick={closeAuthModal}
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-[#FFFDF8] rounded-[2rem] p-6 md:p-12 max-w-lg w-full relative z-10 shadow-medium border-2 border-[#D4AF37]/30"
          >
            {/* Shimmer Effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>
            
            <button 
              onClick={closeAuthModal}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full hover:bg-[#D4AF37]/10 text-[#5D4037] transition-colors z-20"
            >
              <X size={24} />
            </button>

            {renderContent()}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
