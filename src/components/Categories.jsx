import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../utils/api';

const Categories = () => {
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
    <section className="py-12 md:py-20 bg-[#FFFDF8] px-4 md:px-[5%] relative overflow-hidden font-outfit">
      {/* Decorative background vectors */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16"> 
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <Award size={14} />
            <span>Premium Selections</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-[#3E2723] mb-4 tracking-tight leading-tight">
            Shop by Category
          </h2>
          <p className="text-[#5D4037]/65 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Explore our curated collections of authentic Andhra sweets and premium dry fruits.
          </p>
        </div>

        {/* Categories Grid - Converted to Horizontal Slider */}
        <div className="relative group/slider">
          {/* Left Arrow */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/40 backdrop-blur-md hover:bg-[#3E2723] hover:text-[#D4AF37] text-[#3E2723] p-2 md:p-3 rounded-full border border-gray-200/50 shadow-xl transition-all opacity-100 md:opacity-0 md:group-hover/slider:opacity-100 flex items-center justify-center -translate-x-1/2"
            aria-label="Scroll Left"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Right Arrow */}
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/40 backdrop-blur-md hover:bg-[#3E2723] hover:text-[#D4AF37] text-[#3E2723] p-2 md:p-3 rounded-full border border-gray-200/50 shadow-xl transition-all opacity-100 md:opacity-0 md:group-hover/slider:opacity-100 flex items-center justify-center translate-x-1/2"
            aria-label="Scroll Right"
          >
            <ChevronRight size={24} />
          </button>

          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 md:gap-8 pb-6 scrollbar-hide snap-x snap-mandatory scroll-smooth w-full"
          >
            {categories.map((category, idx) => {
              const hasMetadata = category.title || category.description || (category.images && category.images.length > 0);
              const imageUrl = (category.images && category.images.length > 0)
                ? category.images[0]
                : 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600';

              return (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  key={category.category_name}
                  onClick={() => handleCategoryClick(category.category_name)}
                  className="group relative h-80 md:h-[24rem] w-[280px] min-w-[280px] sm:w-[340px] sm:min-w-[340px] md:w-[380px] md:min-w-[380px] snap-start shrink-0 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-[#5D4037]/10"
                >
                {/* Background Image */}
                <div className="absolute inset-0 bg-gray-100">
                  <img
                    src={imageUrl}
                    alt={category.title || category.category_name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Premium overlay gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 transition-opacity duration-300 group-hover:opacity-90" />
                </div>

                {/* Card Content */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end text-white">
                  <div>
                    {/* Category Label */}
                    <span className="inline-block text-[10px] uppercase font-black tracking-widest text-[#D4AF37] mb-2 bg-[#D4AF37]/15 px-2.5 py-1 rounded-full border border-[#D4AF37]/30">
                      Collection
                    </span>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight capitalize mb-2 leading-tight">
                      {category.title || category.category_name}
                    </h3>

                    {/* Description */}
                    <p className="text-white/80 text-xs md:text-sm font-medium line-clamp-2 leading-relaxed mb-6 opacity-90 transition-opacity group-hover:opacity-100">
                      {category.description || getFallbackDescription(category.category_name)}
                    </p>
                  </div>

                  {/* CTA Button Link */}
                  <div className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#D4AF37] group-hover:text-white transition-colors">
                    <span className="tracking-wide">Explore Collection</span>
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                    >
                      <ArrowRight size={16} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;
