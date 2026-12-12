import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ThemeButton, ThemeCard } from '../components/ui/ThemeComponents';
import { Mail, User, Phone, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../utils/api';

export default function CompleteProfilePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { loginWithGoogle } = useAuth();
  
  // Retrieve the email and name passed from the Google Login page
  const { email, googleName } = location.state || { email: '', googleName: '' };

  const [firstName, setFirstName] = useState(googleName ? (googleName.split(' ')[0] || '') : '');
  const [lastName, setLastName] = useState(googleName ? (googleName.split(' ').slice(1).join(' ') || '') : '');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Phone validation: Must be exactly 10 digits
    if (!/^\d{10}$/.test(phone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(false);
    try {
      setLoading(true);
      const res = await fetch("https://backend.tutorwise.ai/auth/complete-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          first_name: firstName,
          last_name: lastName,
          phone_number: phone
        })
      });

      const data = await res.json();

      if (data.status === "success") {
        /* console.log("📝 [SUCCESS] Profile Created successfully in Database:", data) */;
        // Since the backend only returns success message, we now fetch 
        // the complete user profile from our existing /customers/login endpoint
        const loginRes = await api.post('/customers/login', { identifier: email });
        
        if (loginRes.message === "Login successful") {
          const details = loginRes.customer_details;
          /* console.log("👤 [SUCCESS] Profile Completed & Customer Logged In:", details) */;
          loginWithGoogle(details, 'user');
          navigate("/products"); // Send them to the storefront!
        } else {
          console.error("❌ Session details fetch failed after profile creation.");
          setError("Profile created, but session details couldn't be loaded. Please try logging in manually.");
        }
      } else {
        setError(data.detail || "Failed to create profile. Please try again.");
      }
    } catch (err) {
      console.error("Profile Completion Error:", err);
      setError("Something went wrong. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center py-16 px-4 relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg"
      >
        <ThemeCard className="p-10 md:p-12 border-2 border-[#D4AF37]/30 bg-white shadow-xl rounded-[2.5rem]">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={36} />
            </div>
            <h2 className="text-3xl font-black text-[#3E2723] tracking-tight">Complete Profile</h2>
            <p className="text-[#5D4037]/60 mt-2 font-medium">Just one more step to enter the sweet world!</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-xl text-sm font-bold shadow-sm"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field (Disabled) */}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                disabled
                value={email}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-gray-100 text-gray-500 font-bold outline-none cursor-not-allowed"
              />
            </div>

            {/* Name Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={20} />
                <input
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none font-semibold text-text-primary"
                  required
                />
              </div>

              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={20} />
                <input
                  type="text"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none font-semibold text-text-primary"
                  required
                />
              </div>
            </div>

            {/* Required Phone Field */}
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={20} />
              <input
                type="tel"
                placeholder="Phone Number (10 digits)"
                value={phone}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '');
                  if (val.length <= 10) setPhone(val);
                }}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#D4AF37]/20 bg-[#FFFDF8] focus:border-[#D4AF37] outline-none font-bold text-text-primary placeholder:text-gray-400 placeholder:font-normal"
                required
              />
            </div>

            {/* Submit Button */}
            <ThemeButton 
              type="submit" 
              className="w-full py-4 text-lg font-black tracking-widest uppercase transition-all shadow-md shadow-[#D4AF37]/10"
              disabled={loading}
            >
              {loading ? "Registering..." : "Complete & Enter Store"}
            </ThemeButton>
          </form>
        </ThemeCard>
      </motion.div>
    </div>
  );
}
