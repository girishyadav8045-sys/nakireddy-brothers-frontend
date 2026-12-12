import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { ThemeCard } from '../ui/ThemeComponents';

const RelatedProductsSection = ({ 
  relatedProducts, 
  getRelatedProductData, 
  handleRelatedWeightSelect, 
  handleRelatedAddToCart 
}) => {
  const navigate = useNavigate();

  if (!relatedProducts || relatedProducts.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-semibold mb-6 text-[#3E2723]">Related Products</h2>
      <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-6 scrollbar-hide snap-x snap-mandatory">
        {relatedProducts
          .map(p => {
            const { selectedWeight, variant } = getRelatedProductData(p);
            const currentPrice = variant?.price || 0;

            return (
              <ThemeCard
                key={p.id}
                onClick={() => navigate(`/products/${p.slug}`)}
                className="flex flex-col group h-full min-w-[300px] md:min-w-0 snap-start cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 rounded-3xl overflow-hidden bg-white"
              >
                {/* Product Image */}
                <div className="h-[180px] md:h-[280px] w-full overflow-hidden relative">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-5 flex-1">
                  {/* Product Name */}
                  <h3 className="text-2xl flex justify-center font-bold text-text-primary capitalize">
                    {p.name}
                  </h3>

                  {/* Weight Buttons */}
                  <div
                    className="flex justify-center gap-3 flex-wrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {['250g', '500g', '1kg'].map((weight) => (
                      <button
                        key={weight}
                        onClick={() => handleRelatedWeightSelect(p.id, weight)}
                        className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all duration-300
                        ${
                          selectedWeight === weight
                            ? 'bg-primary text-white border-primary shadow-md'
                            : 'bg-white text-text-primary border-gray-300 hover:bg-primary hover:text-white'
                        }
                        `}
                      >
                        {weight}
                      </button>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-3xl font-black text-primary">
                      ₹{currentPrice}
                    </span>
                  </div>

                  {/* Add To Cart */}
                  <div
                    className="mt-auto pt-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => handleRelatedAddToCart(p)}
                      className="w-full bg-primary text-white py-3 rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              </ThemeCard>
            );
          })}
        
        {/* View All Products Card */}
        <Link to="/products" className="min-w-[280px] md:min-w-0 snap-start group block border-2 border-dashed border-[#D4AF37]/30 rounded-2xl overflow-hidden hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all flex flex-col items-center justify-center h-[380px] md:h-auto min-h-[380px] p-8 text-center bg-white/50">
          <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <ShoppingBag size={24} className="text-[#D4AF37]" />
          </div>
          <h3 className="text-lg font-bold text-[#3E2723]">Explore More</h3>
          <p className="text-[#5D4037]/60 text-xs mb-4">Discover our full collection</p>
          <span className="text-primary font-bold text-sm">View All →</span>
        </Link>
      </div>
    </div>
  );
};

export default RelatedProductsSection;
