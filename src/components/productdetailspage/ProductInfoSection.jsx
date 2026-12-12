import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { ThemeButton } from '../ui/ThemeComponents';

const ProductInfoSection = ({ 
  product, 
  selectedVariant, 
  setSelectedVariant, 
  qty, 
  setQty, 
  handleAddToCart, 
  handleBuyNow 
}) => {
  const increaseQty = () => setQty(prev => prev + 1);
  const decreaseQty = () => setQty(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="flex flex-col space-y-6 items-center md:items-start text-center md:text-left">
      <p className="text-sm text-primary uppercase tracking-wider">{product.category}</p>
      <h1 className="text-4xl font-extrabold text-[#3E2723]">{product.name}</h1>
      <p className="hidden md:block text-[#5D4037]/80 max-w-xl">{product.description}</p>

      {/* Weight options */}
      <div className="flex justify-center md:justify-start gap-3">
        {product.variants.map(v => (
          <button
            key={v.id}
            onClick={() => setSelectedVariant(v)}
            className={`px-4 py-2 rounded-full border transition-colors ${selectedVariant.id === v.id ? 'bg-primary text-white border-primary' : 'bg-white text-[#5D4037] border-[#D4AF37]/20 hover:border-primary'}`}
          >
            {v.weight}
          </button>
        ))}
      </div>

      {/* Price */}
      <div className="flex justify-center md:justify-start w-full">
        <div className="text-3xl font-bold text-[#D4AF37]">₹{selectedVariant.price}</div>
      </div>

      {/* Quantity selector */}
      <div className="flex items-center gap-4">
        <span className="font-medium">Quantity</span>
        <div className="flex items-center border rounded-md overflow-hidden">
          <button onClick={decreaseQty} className="px-3 py-1 bg-gray-100 hover:bg-gray-200">-</button>
          <span className="px-4">{qty}</span>
          <button onClick={increaseQty} className="px-3 py-1 bg-gray-100 hover:bg-gray-200">+</button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex w-full gap-4">
        <ThemeButton
          variant="secondary"
          className="flex-1 py-3 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white font-bold"
          onClick={handleAddToCart}
        >
          <ShoppingBag size={20} className="mr-2" /> Add to Cart
        </ThemeButton>
        <ThemeButton
          variant="primary"
          className="flex-1 py-3 bg-primary text-white hover:bg-primary/90 font-bold"
          onClick={handleBuyNow}
        >
          Buy Now
        </ThemeButton>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        {['Pure Ghee', 'Handmade', 'Premium Quality', 'Fresh Ingredients'].map((badge, i) => (
          <div key={i} className="flex items-center gap-2 text-sm text-[#5D4037]/70">
            <span className="w-3 h-3 bg-primary rounded-full" /> {badge}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductInfoSection;
