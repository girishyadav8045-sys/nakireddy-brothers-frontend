import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFoundPage = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const redirect = setTimeout(() => {
      navigate('/');
    }, 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(redirect);
    };
  }, [navigate]);

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center bg-[#FFFDF8] px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center"
      >
        {/* Massive 404 Text */}
        <h1 className="text-[10rem] md:text-[15rem] font-black text-[#3E2723] select-none leading-none tracking-tighter drop-shadow-lg">
          404
        </h1>

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#D4AF37] mt-6 mb-4">
          Oops! Sweetness Lost
        </h2>

        {/* Message */}
        <p className="text-[#5D4037]/70 text-lg max-w-md mx-auto mb-8 font-medium">
          The page you are looking for doesn't exist. Let's guide you back to our traditional treats.
        </p>

        {/* Premium countdown visual badge */}
        <div className="flex items-center gap-4 bg-[#3E2723] text-[#D4AF37] px-6 py-3 rounded-full border border-[#D4AF37]/30 shadow-lg">
          <div className="w-8 h-8 rounded-full border-2 border-[#D4AF37] flex items-center justify-center font-black text-base animate-pulse">
            {countdown}
          </div>
          <span className="font-semibold text-sm text-white/90">
            Redirecting to Home Page...
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
