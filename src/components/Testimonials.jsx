import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const testimonials = [
  // First 5 (5 stars)
  { name: "Vikram Reddy", rating: 5, review: "Authentic taste that feels incredibly pure and rich." },
  { name: "Ananya Sharma", rating: 5, review: "Absolutely divine! The finest halwa I've ever tasted." },
  { name: "Rajesh Kumar", rating: 5, review: "Perfect sweetness with a delightful, rich ghee aroma." },
  { name: "Priya Desai", rating: 5, review: "Premium quality halwa that melts in your mouth." },
  { name: "Arjun Menon", rating: 5, review: "Incredible crunch and an unforgettable authentic traditional flavor." },
  
  // Remaining 15 (mix of 4 and 4.5 stars)
  { name: "Sneha Patel", rating: 4.5, review: "Rich texture and perfectly balanced traditional sweet flavor." },
  { name: "Dr. Srinivas Rao", rating: 4, review: "Brings back wonderful childhood memories of authentic halwa." },
  { name: "Kavya Singh", rating: 4.5, review: "Fresh, yummy, and beautifully packaged for festival gifting." },
  { name: "Venkatesh Babu", rating: 4.5, review: "Top notch ghee quality with a very rich taste." },
  { name: "Lakshmi Sowjanya", rating: 4, review: "Perfectly balanced sweetness without feeling too heavy." },
  { name: "Shiva Kumar", rating: 4.5, review: "So addictive! My whole family loved every bite." },
  { name: "Divya Bharathi", rating: 4, review: "Sturdy packaging and stays fresh for a long time." },
  { name: "Harish Patnaik", rating: 4.5, review: "A burst of flavor in every single bite." },
  { name: "Swapna Reddy", rating: 4, review: "Loved it! Generous amount of dry fruits inside." },
  { name: "Naveen Chowdary", rating: 4.5, review: "Rich aroma of pure ghee is simply irresistible." },
  { name: "Bhavani Devi", rating: 4.5, review: "Melts in the mouth with a smooth texture." },
  { name: "Suresh Naidu", rating: 4, review: "Exceeded my expectations for an online sweet order." },
  { name: "Geetha Rani", rating: 4.5, review: "Generous dry fruits and perfectly balanced traditional sweetness." },
  { name: "Ravi Teja", rating: 4.5, review: "Excellent taste with a wonderful caramelized classic flavor." },
  { name: "Meena Kumari", rating: 4, review: "A wonderful treat with a satisfying nutty crunch." }
];

const Testimonials = () => {
  return (
    <section className="py-10 bg-[#FFFDF8] transition-colors duration-300 overflow-hidden border-t border-[#D4AF37]/10">
      <div className="max-w-[1400px] mx-auto px-[5%]">
        <div className="text-center mb-16">
          <h2 className="text-[#3E2723] text-4xl md:text-5xl font-black mb-4">What Our Customers Say</h2>
          <p className="text-[#5D4037]/80 text-lg max-w-2xl mx-auto font-medium">
            Real experiences from people who have tasted the authentic tradition of NakiReddy Brother's.
          </p>
        </div>

        <div className="relative overflow-hidden group py-5">
          <div className="flex gap-6 animate-marquee whitespace-nowrap hover:pause-animation">
            {/* Seamless Loop: Repeat the testimonials to create a continuous effect */}
            {[...testimonials, ...testimonials].map((t, idx) => (
              <div 
                key={`${t.name}-${idx}`} 
                className="inline-flex flex-col min-w-[260px] md:min-w-[320px] p-6 bg-white rounded-[2rem] shadow-soft border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all transform hover:-translate-y-1 whitespace-normal"
              >
                {/* Profile and Name */}
                <div className="flex items-center gap-4 mb-4"> 
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#3E2723] flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0">
                    {t.name.charAt(0).toLowerCase()}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-[#3E2723] text-base">{t.name.toLowerCase()}</span>
                    <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest">Verified Customer</span>
                  </div>
                </div>

                {/* Review Content */}
                <p className="text-[#5D4037]/90 text-lg font-medium italic leading-relaxed mb-4 flex-1">
                  "{t.review}"
                </p>

                {/* Rating Stars */}
                <div className="flex gap-1 border-t border-gray-100 pt-4">
                  {[...Array(5)].map((_, i) => {
                    if (t.rating >= i + 1) {
                      return <Star key={i} size={18} className="text-[#D4AF37] fill-[#D4AF37]" />;
                    } else if (t.rating > i) {
                      return <StarHalf key={i} size={18} className="text-[#D4AF37] fill-[#D4AF37]" />;
                    } else {
                      return <Star key={i} size={18} className="text-gray-200" />;
                    }
                  })}
                </div>
              </div>
            ))}
          </div>

          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(calc(-50% - 0.75rem)); }
            }
            .animate-marquee {
              display: inline-flex;
              animation: marquee 60s linear infinite;
            }
            .pause-animation:hover {
              animation-play-state: paused;
            }
          `}} />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
