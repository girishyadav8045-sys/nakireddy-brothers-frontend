import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const ProductReviewsMarquee = ({ reviews, reviewCount }) => {
  if (!reviews || reviews.length === 0) return null;

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-semibold mb-4">Customer Reviews ({reviewCount})</h2>
      <div className="relative overflow-hidden group py-5">
        <div className="flex gap-4 animate-marquee whitespace-nowrap hover:pause-animation">
          {/* Seamless Loop: We repeat the reviews to create a continuous effect */}
          {[...reviews, ...reviews, ...reviews].map((r, idx) => (
            <div 
              key={`${r.id}-${idx}`} 
              className="inline-flex flex-col min-w-[320px] md:min-w-[400px] p-8 bg-white rounded-[2rem] shadow-soft border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all transform hover:-translate-y-2 whitespace-normal"
            >
              {/* Profile and Name */}
              <div className="flex items-center gap-4 mb-4"> 
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#3E2723] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {r.user.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-[#3E2723] text-lg">{r.user}</span>
                  <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest">Verified Customer</span>
                </div>
              </div>

              {/* Review Content */}
              <p className="text-[#5D4037]/80 text-base italic leading-relaxed mb-6 flex-1">
                "{r.comment}"
              </p>

              {/* Rating Stars */}
              <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => {
                    const rating = Number(r.rating) || 5;
                    if (rating >= i + 1) {
                      return <Star key={i} size={18} className="text-[#D4AF37] fill-[#D4AF37]" />;
                    } else if (rating > i) {
                      return <StarHalf key={i} size={18} className="text-[#D4AF37] fill-[#D4AF37]" />;
                    } else {
                      return <Star key={i} size={18} className="text-gray-200" />;
                    }
                  })}
                </div>
                <span className="font-bold text-[#D4AF37] text-sm">{Number(r.rating || 5).toFixed(1)} / 5</span>
              </div>
            </div>
          ))}
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-33.33% - 2.66rem)); }
          }
          .animate-marquee {
            display: inline-flex;
            animation: marquee 20s linear infinite;
          }
          .pause-animation:hover {
            animation-play-state: paused;
          }
        `}} />
      </div>
    </div>
  );
};

export default ProductReviewsMarquee;
