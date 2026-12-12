import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../utils/api';

const CatOne = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollContainerRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get('/categories/list');
        if (response && response.status === 'success') {
          // Sort categories by display_index ascending, null/0 index to the end
          const sorted = (response.data || []).sort((a, b) => {
            const idxA = a.display_index || 999;
            const idxB = b.display_index || 999;
            return idxA - idxB;
          });
          setCategories(sorted);
        }
      } catch (error) {
        console.error('Error fetching storefront categories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleCategoryClick = (categoryName) => {
    navigate(`/products?category=${encodeURIComponent(categoryName)}`);
  };

  // Fallback description generator based on category name
  const getFallbackDescription = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('halwa')) return 'Authentic, slow-cooked royal sweets crafted with pure ghee and dry fruits.';
    if (lower.includes('ghee')) return 'Pure cow ghee prepared traditionally for aroma and rich flavor.';
    if (lower.includes('honey')) return '100% natural, unprocessed raw honey sourced from forests.';
    if (lower.includes('sweet') || lower.includes('indulg')) return 'Traditional Andhra festival sweets prepared fresh on order.';
    return 'Handmade delicacies prepared using age-old family recipes.';
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="text-text-secondary animate-pulse text-sm font-medium">Loading our sweet collections...</p>
      </div>
    );
  }

  if (categories.length === 0) {
    return null; // Don't render anything if no categories are active
  }

  return (
    <section className="py-8 md:py-12 bg-[#FFFDF8] px-4 md:px-[5%] relative overflow-hidden font-outfit">
      {/* Decorative background vectors */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-6 md:mb-10"> 
          <h2 className="text-2xl md:text-4xl font-black text-[#3E2723] tracking-tight leading-tight">
            Shop by Categorys
          </h2> 
        </div>

        {/* Categories Grid - Converted to Horizontal Slider */}
        <div className="relative group/slider max-w-5xl mx-auto">
          {/* Left Arrow */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-[35%] md:top-[40%] -translate-y-1/2 z-20 bg-white/80 backdrop-blur-md hover:bg-[#3E2723] hover:text-[#D4AF37] text-[#3E2723] p-2 md:p-2.5 rounded-full border border-gray-200/50 shadow-md transition-all opacity-100 md:opacity-0 md:group-hover/slider:opacity-100 flex items-center justify-center -translate-x-3 md:-translate-x-6"
            aria-label="Scroll Left"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Right Arrow */}
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-[35%] md:top-[40%] -translate-y-1/2 z-20 bg-white/80 backdrop-blur-md hover:bg-[#3E2723] hover:text-[#D4AF37] text-[#3E2723] p-2 md:p-2.5 rounded-full border border-gray-200/50 shadow-md transition-all opacity-100 md:opacity-0 md:group-hover/slider:opacity-100 flex items-center justify-center translate-x-3 md:translate-x-6"
            aria-label="Scroll Right"
          >
            <ChevronRight size={22} />
          </button>

          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-4 md:gap-12 pb-4 pt-2 px-4 md:px-8 scrollbar-hide snap-x snap-mandatory scroll-smooth w-full"
          >
            {categories.map((category, idx) => {
              const imageUrl = (category.images && category.images.length > 0)
                ? category.images[0]
                : 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600';

              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  key={category.category_name}
                  onClick={() => handleCategoryClick(category.category_name)}
                  className="group flex flex-col items-center gap-3 snap-start shrink-0 cursor-pointer w-28 md:w-40"
                >
                  {/* Circular Image Container */}
                  <div className="w-28 h-28 md:w-40 md:h-40 rounded-full overflow-hidden bg-white shadow-soft border-4 border-white transition-transform duration-500 group-hover:scale-105 group-hover:shadow-md">
                    <img
                      src={imageUrl}
                      alt={category.title || category.category_name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>

                  {/* Category Title */}
                  <h3 className="text-[#3E2723] font-bold text-center text-sm md:text-base leading-snug group-hover:text-[#D4AF37] transition-colors capitalize px-1">
                    {category.title || category.category_name}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CatOne;
