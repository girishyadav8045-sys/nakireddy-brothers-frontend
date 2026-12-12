import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { GoogleLogin } from '@react-oauth/google';

const AdminLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { user, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.role === 'admin') {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleGoogleSuccess = async (credentialResponse) => { 
    setIsLoading(true);
    setError('');
    try {
      const res = await fetch("https://backend.tutorwise.ai/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: credentialResponse.credential })
      });
      
      const data = await res.json();

      if (data.status === "success") {
        if (data.role === "admin") {
          const adminDetails = {
            id: data.admin_id || data.id || data.admin_profile?.id || data.admin_profile?.admin_id || data.email,
            email: data.email,
            first_name: data.first_name || 'Admin',
            last_name: data.last_name || 'User',
            token: data.token || 'google-admin-' + data.email
          };
          loginWithGoogle(adminDetails, 'admin');
          navigate("/admin");
        } else {
          setError("Unauthorized: You do not have Admin privileges.");
        }
      } else {
        setError(data.detail || "Google Login failed on server.");
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError("Something went wrong during Google login.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-secondary relative overflow-hidden font-outfit">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md px-6 z-10"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          {/* Logo/Header */}
          <div className="text-center mb-10">
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-primary rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-primary/30 mb-6"
            >
              <ShieldCheck size={32} className="text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold text-white mb-2">Admin Portal</h1>
            <p className="text-gray-400">Authenticate securely via Google to access the dashboard</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm mb-6 flex items-center gap-3"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
              {error}
            </motion.div>
          )}

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-8">
              <Loader2 className="animate-spin text-primary mb-4" size={32} />
              <p className="text-gray-400 font-bold">Verifying admin credentials...</p>
            </div>
          ) : (
            <div className="flex justify-center w-full mt-4 bg-white rounded-full overflow-hidden p-1 shadow-lg shadow-black/20 hover:scale-[1.02] transition-transform">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError('Google Login Failed')}
                useOneTap={false}
                theme="filled_blue"
                shape="pill"
              />
            </div>
          )}

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-xs text-gray-500">
              Authorized Personnel Only. All actions are logged.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Decorative element */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600 text-xs text-center w-full px-4">
        &copy; 2026 Nakireddy Brothers Management System
      </div>
    </div>
  );
};

export default AdminLogin;
