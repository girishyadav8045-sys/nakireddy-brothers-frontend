import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const CartCoupons = ({
  coupon,
  couponInput,
  setCouponInput,
  showToast,
  handleApplyCoupon,
  applyCoupon,
  activeCoupons,
  clearCart,
  removeCoupon
}) => {
  const [isCouponOpen, setIsCouponOpen] = useState(false);

  return (
    <div className="mt-8">
      <div className="rounded-[2rem] border-2 border-dashed border-primary/20 bg-[#FFF9F1] overflow-hidden transition-all duration-500 ">
        
        {/* Input Field & More Coupons Toggle */}
        <div className="p-4 md:p-6 pb-2">
          {coupon ? (
            /* APPLIED STATE */
            <div className="relative group">
              <input
                type="text"
                readOnly
                value={`APPLIED: ${coupon.code}`}
                className="w-full px-6 py-4 rounded-2xl border-2 border-green-500/50 bg-green-50 text-green-700 font-bold text-sm md:text-base focus:outline-none transition-all pr-[120px] shadow-sm"
              />
              <div className="absolute right-2 top-2 bottom-2 flex items-center gap-1">
                <div className="px-4 py-2 bg-green-600 text-white rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest shadow-md flex items-center h-full">
                  Applied
                </div>
                <button 
                  onClick={() => {
                    removeCoupon();
                    setCouponInput('');
                    showToast('Coupon removed', 'success');
                  }}
                  className="w-10 h-full flex items-center justify-center bg-red-100/80 text-red-600 hover:bg-red-200 rounded-xl transition-colors shrink-0"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>
            </div>
          ) : (
            /* DEFAULT STATE */
            <div className="relative group">
              <input
                type="text"
                placeholder="Enter Coupon Code"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl border-2 border-primary/10 bg-white text-text-primary font-bold text-sm md:text-base focus:outline-none focus:border-[#7B0F0F] transition-all pr-28 placeholder:text-gray-300 shadow-sm"
              />
              <button 
                onClick={handleApplyCoupon}
                className="absolute right-2 top-2 bottom-2 px-6 bg-[#7B0F0F] text-white rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest hover:bg-[#5A0A0A] transition-colors shadow-md active:scale-95"
              >
                Apply
              </button>
            </div>
          )}

          {/* More Coupons Toggle - Plain Text */}
          <div className="flex justify-center mt-5 mb-2">
            <button
              onClick={() => setIsCouponOpen(!isCouponOpen)}
              className="flex items-center justify-center gap-2 text-[#7B0F0F] font-bold transition-all active:scale-95 whitespace-nowrap hover:opacity-80"
            >
              <span>More Coupons</span>
              <div className={`transition-transform duration-300 ${isCouponOpen ? 'rotate-180' : 'rotate-0'}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </div>
            </button>
          </div>
        </div>

        {/* Collapsible Available Coupons List */}
        <div className={`px-4 md:px-6 transition-all duration-500 origin-top ${isCouponOpen ? 'max-h-[1000px] opacity-100 py-4' : 'max-h-0 opacity-0 py-0 pointer-events-none'}`}>
          <h4 className="text-xs font-black uppercase tracking-widest text-[#7B0F0F]/60 px-1 mb-4">Available Offers</h4>
          
          {activeCoupons.length > 0 ? (
            <div className="max-h-[220px] overflow-y-auto pr-2 flex flex-col gap-3 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
              {activeCoupons.map((c) => (
                <div 
                  key={c.code}
                  onClick={() => {
                    setCouponInput(c.code);
                    applyCoupon(c.code).then(result => {
                      if (result.success) {
                        confetti({
                          particleCount: 50,
                          spread: 60,
                          origin: { y: 0.8 },
                          colors: ['#7B0F0F', '#D4AF37', '#ffffff']
                        });
                        showToast(result.message, 'success');
                        setIsCouponOpen(false); // Auto close
                      } else {
                        showToast(result.message, 'error');
                      }
                    });
                  }}
                  className="relative flex flex-col items-center justify-center p-3 bg-white border-2 border-dashed border-primary/20 rounded-2xl cursor-pointer hover:border-[#7B0F0F] hover:bg-[#7B0F0F]/5 hover:shadow-lg transition-all duration-300 group active:scale-95 overflow-hidden text-center shadow-sm shrink-0"
                >
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#FFF9F1] rounded-full border-r-2 border-dashed border-primary/20 group-hover:border-[#7B0F0F]"></div>
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#FFF9F1] rounded-full border-l-2 border-dashed border-primary/20 group-hover:border-[#7B0F0F]"></div>

                  <span className="font-black text-[#7B0F0F] text-xl tracking-widest uppercase transition-colors duration-300 group-hover:text-[#7B0F0F]">
                    {c.code}
                  </span>
                  <span className="text-[10px] font-bold text-gray-500/80 uppercase tracking-wider mt-1 px-4 truncate max-w-full block whitespace-nowrap overflow-hidden text-ellipsis">
                    {c.description}
                  </span>
                  <div className="text-[9px] font-black text-[#7B0F0F] mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-widest uppercase">
                    TAP TO APPLY
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-6 text-center text-gray-400 text-sm font-medium bg-white/50 rounded-2xl border border-dashed border-primary/5">
              No coupons currently active
            </div>
          )}
        </div>


      </div>
    </div>
  );
};

export default CartCoupons;
