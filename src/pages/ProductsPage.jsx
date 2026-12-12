import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useCart } from '../contexts/CartContext';
import { ThemeCard, ThemeButton } from '../components/ui/ThemeComponents';
import { Check, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';

const CentralToast = ({ message, show }) => {
  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 flex items-center justify-center z-[2000] pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="bg-[#3E2723] text-[#D4AF37] px-8 py-4 rounded-2xl shadow-medium flex items-center gap-4 border border-[#D4AF37]/30 pointer-events-auto"
          >
            <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
              <Check size={24} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-none">Sweet Addition!</span>
              <span className="text-sm text-white/70">{message}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedWeights, setSelectedWeights] = useState({});
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const { addToCart } = useCart();

  useEffect(() => {
    if (products.length > 0) {
      if (categoryParam) {
        const decodedCategory = decodeURIComponent(categoryParam).trim().toLowerCase();
        const tempCategories = ['All', ...new Set(products.map(p => p.category?.trim() || 'General'))];
        const matched = tempCategories.find(c => c.trim().toLowerCase() === decodedCategory);
        if (matched) {
          setActiveCategory(matched);
        } else {
          setActiveCategory('All');
        }
      } else {
        setActiveCategory('All');
      }
    }
  }, [categoryParam, products]);

  const getVariants = (product) => {
    if (!product || !product.prices) return [];
    if (product.pricing_type === 'weight' || (!product.pricing_type && (product.prices['250g'] || product.prices['500g'] || product.prices['kg']))) {
      const keys = [];
      if (product.prices['250g']) keys.push('250g');
      if (product.prices['500g']) keys.push('500g');
      if (product.prices['kg']) keys.push('1kg');
      return keys;
    }
    return Object.keys(product.prices).filter(key => parseFloat(product.prices[key]) > 0);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products/list');
        if (response && response.status === 'success') {
          const sorted = (response.data || []).sort((a, b) => {
            const indexA = a.display_index !== undefined ? a.display_index : 9999;
            const indexB = b.display_index !== undefined ? b.display_index : 9999;
            return indexA - indexB;
          });
          setProducts(sorted);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleWeightSelect = (productId, weight) => {
    setSelectedWeights((prev) => ({
      ...prev,
      [productId]: weight,
    }));
  };

  const handleAddToCart = (product) => {
    const variants = getVariants(product);
    const selectedWeight = selectedWeights[product.product_id] || variants[0] || '250g';
    const priceKey = selectedWeight === '1kg' ? 'kg' : selectedWeight;
    const price = product.prices?.[priceKey] || 0;

    const cartProduct = {
      id: `${product.product_id}-${priceKey}`,
      baseId: product.product_id,
      name: product.product_name,
      weight: selectedWeight,
      price: price,
      image: product.image_urls?.[0] || 'https://via.placeholder.com/400'
    };

    addToCart(cartProduct);
    setToastMessage(`${product.product_name} (${selectedWeight}) added to cart`);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 2500);
  };

  const categories = ['All', ...new Set(products.map(p => p.category?.trim() || 'General'))];

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => (p.category?.trim() || 'General') === activeCategory);

  return (
    <div className="min-h-screen bg-[#FFFDF8] py-6 md:py-12 px-2 md:px-[5%] relative">
      <Helmet>
        <title>All Products | Madugula Halwa, Ghee, Honey & Sweets Online</title>
        <meta name="description" content="Browse our complete collection of authentic Madugula Halwa, pure cow ghee, natural honey, putarekuluu and more. Order online with free delivery across India." />
        <link rel="canonical" href="https://madugulahalwa.in/products" />
      </Helmet>
      <CentralToast message={toastMessage} show={showToast} />

      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-[#3E2723] mb-4">
          Our Signature {activeCategory === 'All' ? '' : activeCategory + ' '}Collection
        </h1>
        <p className="text-[#5D4037]/60 text-lg mb-8">Experience the royal taste of tradition</p>

        {/* Dynamic Category Filter pills */}
        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in mt-6 max-w-2xl mx-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  if (category === 'All') {
                    navigate('/products');
                  } else {
                    navigate(`/products?category=${encodeURIComponent(category)}`);
                  }
                }}
                className={`px-5 py-2 rounded-full text-sm font-bold border transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-[1.02]'
                    : 'bg-white text-[#5D4037] border-gray-200 hover:bg-[#FFFDF8] hover:border-primary/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
          <p className="text-text-secondary animate-pulse font-medium">Preparing our collection...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 md:gap-8">
          {filteredProducts.map((product) => {
            const slug = product.product_name
              .toLowerCase()
              .replace(/\s+/g, '-');

            const variants = getVariants(product);
            const selectedWeight = selectedWeights[product.product_id] || variants[0] || '250g';
            const priceKey = selectedWeight === '1kg' ? 'kg' : selectedWeight;
            const currentPrice = product.prices?.[priceKey] || 0;

            return (
              <ThemeCard
                key={product.product_id}
                onClick={() => navigate(`/products/${slug}`)}
                className="flex flex-col group h-full cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 rounded-2xl md:rounded-3xl overflow-hidden bg-white"
              >
                {/* Product Image */}
                <div className="h-[120px] sm:h-[200px] md:h-[280px] overflow-hidden relative">
                  <img
                    src={product.image_urls?.[0] || 'https://via.placeholder.com/400'}
                    alt={product.product_name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Content */}
                <div className="p-2.5 md:p-6 flex flex-col gap-2 md:gap-5 flex-1">
                  {/* Product Name */}
                  <h3 className="text-sm md:text-2xl flex justify-center font-bold text-text-primary capitalize text-center leading-tight">
                    {product.product_name}
                  </h3>

                  {/* Weight / Piece Buttons */}
                  <div
                    className="flex justify-center gap-1 md:gap-3 flex-wrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {variants.map((weight) => (
                      <button
                        key={weight}
                        onClick={() => handleWeightSelect(product.product_id, weight)}
                        className={`px-2 md:px-4 py-0.5 md:py-2 rounded-full border text-[10px] md:text-sm font-semibold transition-all duration-300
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
                    <span className="text-base md:text-3xl font-black text-primary">
                      ₹{currentPrice}
                    </span>
                  </div>

                  {/* Add To Cart */}
                  <div
                    className="mt-auto pt-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-primary text-white py-1.5 md:py-3 rounded-lg md:rounded-2xl font-bold text-xs md:text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              </ThemeCard>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
