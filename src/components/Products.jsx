


import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeButton, ThemeCard } from './ui/ThemeComponents';
import api from '../utils/api';
import { Loader2, Check, ShoppingBag, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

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
              <span className="font-bold text-lg leading-none">
                Sweet Addition!
              </span>

              <span className="text-sm text-white/70">
                {message}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Products = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedWeights, setSelectedWeights] = useState({});

  const [toastMessage, setToastMessage] = useState('');

  const [showToast, setShowToast] = useState(false);

  const navigate = useNavigate();
  const { addToCart } = useCart();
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

        const response = await api.get('/products/list?limit=5');

        if (
          response &&
          response.status === 'success'
        ) {

          const sorted = (response.data || []).sort((a, b) => {
            const indexA = a.display_index !== undefined ? a.display_index : 9999;
            const indexB = b.display_index !== undefined ? b.display_index : 9999;
            return indexA - indexB;
          });
          setProducts(sorted);

        }

      } catch (error) {

        console.error(
          'Error fetching products:',
          error
        );

      } finally {

        setLoading(false);

      }
    };

    fetchProducts();

  }, []);

  // Weight Select
  const handleWeightSelect = (
    productId,
    weight
  ) => {

    setSelectedWeights((prev) => ({
      ...prev,
      [productId]: weight,
    }));

  };

  // Add To Cart
  const handleAddToCart = (product) => {

    const variants = getVariants(product);
    const selectedWeight =
      selectedWeights[product.product_id] ||
      variants[0] ||
      '250g';

    const priceKey =
      selectedWeight === '1kg'
        ? 'kg'
        : selectedWeight;

    const price =
      product.prices?.[priceKey] || 0;

    const cartProduct = {

      id: `${product.product_id}-${priceKey}`,

      baseId: product.product_id,

      name: product.product_name,

      weight: selectedWeight,

      price: price,

      image:
        product.image_urls?.[0] ||
        'https://via.placeholder.com/400',

    };

    addToCart(cartProduct);

    setToastMessage(
      `${product.product_name} (${selectedWeight}) added to cart`
    );

    setShowToast(true);

    setTimeout(() => {

      setShowToast(false);

    }, 1000);

  };

  return (

    <section
      id="products"
      className="
        py-7
        px-[5%]
        relative
        overflow-hidden
      "
    >

      {/* ========================= */}
      {/* PREMIUM BACKGROUND */}
      {/* ========================= */}

      <div className="absolute inset-0 overflow-hidden">

        {/* Background Image */}
        <img
          src="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Bg1.webp"
          alt="Halwa Background"
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
            animate-slowZoom
          "
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Golden Gradient */}
        <div className="
          absolute
          inset-0
          bg-gradient-to-br
          from-[#D4AF37]/10
          via-transparent
          to-[#D4AF37]/5
        " />

        {/* Smoke Layer 1 */}
        <div className="smoke smoke-1"></div>

        {/* Smoke Layer 2 */}
        <div className="smoke smoke-2"></div>

        {/* Smoke Layer 3 */}
        <div className="smoke smoke-3"></div>

        {/* Blur Layer */}
        <div className="
          absolute
          inset-0
          backdrop-blur-[2px]
        " />

      </div>

      {/* ========================= */}
      {/* CONTENT */}
      {/* ========================= */}

      <div className="relative z-10">

        <CentralToast
          message={toastMessage}
          show={showToast}
        />

        {/* Heading */}
        <div className="text-center mb-12">

          <h2 className="
            text-[#D4AF37]
            text-4xl
            md:text-5xl
            font-bold
            mb-4
            drop-shadow-lg
          ">
            Our Signature Halwas
          </h2>

          <p className="
            hidden
            md:block
            text-white/80
            max-w-2xl
            mx-auto
          ">
            Crafted with tradition, served with love.
            Experience the authentic taste of
            Nakireddy Brothers.
          </p>

        </div>

        {/* Loading */}
        {loading ? (

          <div className="
            flex
            flex-col
            items-center
            justify-center
            py-20
            gap-4
          ">

            <Loader2 className="
              w-10
              h-10
              text-[#D4AF37]
              animate-spin
            " />

            <p className="
              text-white/70
              animate-pulse
              font-medium
            ">
              Preparing our signatures...
            </p>

          </div>

        ) : (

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
              className="
                flex
                overflow-x-auto
                gap-8
                mb-9
                pb-6
                scrollbar-hide
                px-2
                w-full
                snap-x
                snap-mandatory
                scroll-smooth
              "
            >

            {products.map((product) => {

              const slug =
                product.product_name
                  .toLowerCase()
                  .replace(/\s+/g, '-');

              const variants = getVariants(product);

              const selectedWeight =
                selectedWeights[
                  product.product_id
                ] || variants[0] || '250g';

              const priceKey =
                selectedWeight === '1kg'
                  ? 'kg'
                  : selectedWeight;

              const currentPrice =
                product.prices?.[priceKey] || 0;

              return (

                <ThemeCard
                  key={product.product_id}

                  onClick={() =>
                    navigate(`/products/${slug}`)
                  }

                  className="
                    backdrop-blur-xl
                    bg-white/10
                    border
                    border-white/10
                    flex
                    flex-col
                    group
                    h-full
                    w-[260px]
                    min-w-[260px]
                    sm:w-[300px]
                    sm:min-w-[300px]
                    md:w-[350px]
                    md:min-w-[350px]
                    cursor-pointer
                    shadow-2xl
                    hover:shadow-[#D4AF37]/20
                    hover:-translate-y-2
                    transition-all
                    duration-500
                    rounded-2xl
                    md:rounded-3xl
                    overflow-hidden
                    snap-start
                    shrink-0
                  "
                >

                  {/* Product Image */}
                  <div className="
                    h-[200px]
                    md:h-[280px]
                    overflow-hidden
                    relative
                  ">

                    <img
                      src={
                        product.image_urls?.[0] ||
                        'https://via.placeholder.com/400'
                      }

                      alt={product.product_name}
                      loading="lazy"

                      className="
                        w-full
                        h-full
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-110
                      "
                    />

                    {/* Image Overlay Removed to make image fully bright */}
                  </div>

                  {/* Card Content */}
                  <div className="
                    p-4
                    md:p-6
                    flex
                    flex-col
                    gap-3
                    md:gap-5
                    flex-1
                  ">

                    {/* Product Name */}
                    <h3 className="
                      text-xl
                      md:text-2xl
                      flex
                      justify-center
                      text-center
                      font-bold
                      text-white
                      capitalize
                    ">
                      {product.product_name}
                    </h3>

                    {/* Weight Buttons */}
                    <div
                      className="
                        flex
                        justify-center
                        gap-2
                        md:gap-3
                        flex-wrap
                      "

                      onClick={(e) =>
                        e.stopPropagation()
                      }
                    >

                      {variants.map((weight) => (

                        <button
                          key={weight}

                          onClick={() =>
                            handleWeightSelect(
                              product.product_id,
                              weight
                            )
                          }

                          className={`
                            px-3
                            py-1.5
                            md:px-4
                            md:py-2
                            rounded-full
                            border
                            text-xs
                            md:text-sm
                            font-semibold
                            transition-all
                            duration-300

                            ${
                              selectedWeight ===
                              weight

                                ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-md'

                                : 'bg-white/10 text-white border-white/20 hover:bg-[#D4AF37] hover:text-black'
                            }
                          `}
                        >

                          {weight}

                        </button>

                      ))}

                    </div>

                    {/* Price */}
                    <div className="
                      flex
                      items-center
                      justify-center
                      gap-2
                    ">

                      <span className="
                        text-2xl
                        md:text-3xl
                        font-black
                        text-[#D4AF37]
                      ">
                        ₹{currentPrice}
                      </span>

                    </div>

                    {/* Add To Cart */}
                    <div
                      className="mt-auto pt-2"

                      onClick={(e) =>
                        e.stopPropagation()
                      }
                    >

                      <button
                        onClick={() =>
                          handleAddToCart(product)
                        }

                        className="
                          w-full
                          bg-[#D4AF37]
                          text-black
                          py-2
                          md:py-3
                          rounded-xl
                          md:rounded-2xl
                          font-bold
                          text-base
                          md:text-lg
                          hover:scale-[1.02]
                          active:scale-[0.98]
                          transition-all
                          duration-300
                        "
                      >

                        Add To Cart

                      </button>

                    </div>

                  </div>

                </ThemeCard>

              );
            })}

            {/* Explore More Card */}
            <div
              onClick={() => navigate('/products')}
              className="
                bg-[#FFFDF8]
                border-2
                border-dashed
                border-[#D4AF37]
                flex
                flex-col
                items-center
                justify-center
                group
                self-stretch
                h-auto
                w-[260px]
                min-w-[260px]
                sm:w-[300px]
                sm:min-w-[300px]
                md:w-[350px]
                md:min-w-[350px]
                cursor-pointer
                hover:shadow-[0_8px_30px_rgb(212,175,55,0.2)]
                hover:-translate-y-2
                transition-all
                duration-500
                rounded-2xl
                md:rounded-3xl
                overflow-hidden
                snap-start
                shrink-0
                p-6
                gap-4
              "
            >
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors duration-300">
                <ShoppingBag className="w-8 h-8 text-[#D4AF37] group-hover:text-black transition-colors duration-300" />
              </div>
              
              <div className="flex flex-col items-center gap-1 text-center">
                <h3 className="text-2xl md:text-3xl font-black text-[#3E2723]">Explore More</h3>
                <p className="text-[#3E2723]/60 font-medium text-sm md:text-base">Discover our full collection</p>
              </div>

              <div className="flex items-center gap-2 mt-4 text-[#D4AF37] font-bold text-lg md:text-xl group-hover:scale-105 transition-transform duration-300">
                View All <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
              </div>
            </div>

            </div>
          </div>

        )}

      </div>

    </section>

  );
};

export default Products;



// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { ThemeButton, ThemeCard } from './ui/ThemeComponents';
// import api from '../utils/api';
// import { Loader2, Check } from 'lucide-react';
// import { useCart } from '../contexts/CartContext';
// import { motion, AnimatePresence } from 'framer-motion';

// const CentralToast = ({ message, show }) => {
//   return (
//     <AnimatePresence>
//       {show && (
//         <div className="fixed inset-0 flex items-center justify-center z-[2000] pointer-events-none">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8, y: 20 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.8, y: -20 }}
//             className="bg-[#3E2723] text-[#D4AF37] px-8 py-4 rounded-2xl shadow-medium flex items-center gap-4 border border-[#D4AF37]/30 pointer-events-auto"
//           >
//             <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
//               <Check size={24} />
//             </div>
//             <div className="flex flex-col">
//               <span className="font-bold text-lg leading-none">Sweet Addition!</span>
//               <span className="text-sm text-white/70">{message}</span>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// };

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Selected weights
//   const [selectedWeights, setSelectedWeights] = useState({});
//   const [toastMessage, setToastMessage] = useState('');
//   const [showToast, setShowToast] = useState(false);

//   const navigate = useNavigate();
//   const { addToCart } = useCart();

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await api.get('/products/list');

//         if (response && response.status === 'success') {
//           setProducts(response.data?.slice(0, 3) || []);
//         }
//       } catch (error) {
//         console.error('Error fetching products:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   // Select weight
//   const handleWeightSelect = (productId, weight) => {
//     setSelectedWeights((prev) => ({
//       ...prev,
//       [productId]: weight,
//     }));
//   };

//   // Add to cart
//   const handleAddToCart = (product) => {
//     const selectedWeight =
//       selectedWeights[product.product_id] || '250g';

//     const priceKey = selectedWeight === '1kg' ? 'kg' : selectedWeight;
//     const price = product.prices?.[priceKey] || 0;

//     /* console.log('Added To Cart:', {
//       product: product.product_name,
//       weight: selectedWeight,
//       price,
//     }) */;

//     const cartProduct = {
//       id: `${product.product_id}-${priceKey}`,
//       baseId: product.product_id,
//       name: product.product_name,
//       weight: selectedWeight,
//       price: price,
//       image: product.image_urls?.[0] || 'https://via.placeholder.com/400'
//     };

//     addToCart(cartProduct);
//     setToastMessage(`${product.product_name} (${selectedWeight}) added to cart`);
//     setShowToast(true);

//     setTimeout(() => {
//       setShowToast(false);
//     }, 1000);
//   };

//   return ( 
//     <section
//       id="products"
//       className="py-7 px-[5%] bg-secondary relative transition-colors duration-300"
//     >
//       <CentralToast message={toastMessage} show={showToast} />
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h2 className="text-accent text-4xl md:text-5xl font-bold mb-4">
//           Our Signature Halwas
//         </h2>

//         <p className="hidden md:block text-text-secondary max-w-2xl mx-auto">
//           Crafted with tradition, served with love. Experience the authentic
//           taste of Nakireddy Brothers.
//         </p>
//       </div>

//       {/* Loading */}
//       {loading ? (
//         <div className="flex flex-col items-center justify-center py-20 gap-4">
//           <Loader2 className="w-10 h-10 text-primary animate-spin" />

//           <p className="text-text-secondary animate-pulse font-medium">
//             Preparing our signatures...
//           </p>
//         </div>
//       ) : (
//         <div className="flex overflow-x-auto gap-8 mb-9 pb-6 scrollbar-hide px-2 w-full snap-x snap-mandatory scroll-smooth">
//           {products.map((product) => {
//             const slug = product.product_name
//               .toLowerCase()
//               .replace(/\s+/g, '-');

//             const selectedWeight =
//               selectedWeights[product.product_id] || '250g';

//             const priceKey = selectedWeight === '1kg' ? 'kg' : selectedWeight;
//             const currentPrice =
//               product.prices?.[priceKey] || 0;

//             return (
//               <ThemeCard
//                 key={product.product_id}
//                 onClick={() => navigate(`/products/${slug}`)}
//                 className="flex flex-col group h-full w-[260px] min-w-[260px] sm:w-[300px] sm:min-w-[300px] md:w-[350px] md:min-w-[350px] cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 rounded-2xl md:rounded-3xl overflow-hidden bg-white snap-start shrink-0"
//               >
//                 {/* Product Image */}
//                 <div className="h-[200px] md:h-[280px] overflow-hidden relative">
//                   <img
//                     src={
//                       product.image_urls?.[0] ||
//                       'https://via.placeholder.com/400'
//                     }
//                     alt={product.product_name}
//                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   />

//                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
//                 </div>

//                 {/* Content */}
//                 <div className="p-4 md:p-6 flex flex-col gap-3 md:gap-5 flex-1">
//                   {/* Product Name */}
//                   <h3 className="text-xl md:text-2xl flex justify-center font-bold text-text-primary capitalize">
//                     {product.product_name}
//                   </h3>

                  

//                   {/* Weight Buttons */}
//                   <div
//                     className="flex justify-center gap-2 md:gap-3 flex-wrap"
//                     onClick={(e) => e.stopPropagation()}
//                    >
//                     {['250g', '500g', '1kg'].map((weight) => (
//                       <button
//                         key={weight}
//                         onClick={() =>
//                           handleWeightSelect(
//                             product.product_id,
//                             weight
//                           )
//                         }
//                         className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full border text-xs md:text-sm font-semibold transition-all duration-300
                        
//                         ${
//                           selectedWeight === weight
//                             ? 'bg-primary text-white border-primary shadow-md'
//                             : 'bg-white text-text-primary border-gray-300 hover:bg-primary hover:text-white'
//                         }
//                         `}
//                       >
//                         {weight}
//                       </button>
//                     ))}
//                   </div>

//                   {/* Price */}
//                   <div className="flex items-center justify-center gap-2">
//                     <span className="text-2xl md:text-3xl font-black text-primary">
//                       ₹{currentPrice}
//                     </span>
//                   </div>

//                   {/* Add To Cart */}
//                   <div
//                     className="mt-auto pt-2"
//                     onClick={(e) => e.stopPropagation()}
//                   >
//                     <button
//                       onClick={() => handleAddToCart(product)}
//                       className="w-full bg-primary text-white py-2 md:py-3 rounded-xl md:rounded-2xl font-bold text-base md:text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
//                     >
//                       Add To Cart
//                     </button>
//                   </div>
//                 </div>
//               </ThemeCard>
//             );
//           })}
//         </div>
//       )}

//       {/* Explore Button */}
//       <div className="flex justify-center">
//         <Link to="/products" onClick={(e) => e.stopPropagation()}>
//           <ThemeButton
//             variant="secondary"
//             className="border-accent text-accent hover:bg-accent hover:text-secondary px-10 py-4 text-lg"
//           >
//             Explore All Products
//           </ThemeButton>
//         </Link>
//       </div>
//     </section>
//   );
// };

// export default Products;







// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { ThemeButton, ThemeCard } from './ui/ThemeComponents';
// import api from '../utils/api';
// import { Loader2 } from 'lucide-react';

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await api.get('/products/list');
//         if (response && response.status === 'success') {
//           // Show only top 3 or a few for signature
//           setProducts(response.data?.slice(0, 3) || []);
//         }
//       } catch (error) {
//         console.error("Error fetching signature products:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, []);

//   return (
//     <section
//       id="products"
//       className="py-16 px-[5%] bg-secondary relative transition-colors duration-300"
//     >
//       <div className="text-center mb-12">
//         <h2 className="text-accent text-4xl md:text-5xl font-bold mb-4">
//           Our Signature Halwas
//         </h2>
//         <p className="text-text-secondary max-w-2xl mx-auto">
//           Crafted with tradition, served with love. Experience the authentic taste of Nakireddy Brothers.
//         </p>
//       </div>

//       {loading ? (
//         <div className="flex flex-col items-center justify-center py-20 gap-4">
//           <Loader2 className="w-10 h-10 text-primary animate-spin" />
//           <p className="text-text-secondary animate-pulse font-medium">Preparing our signatures...</p>
//         </div>
//       ) : (
//         <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 overflow-x-auto md:overflow-visible pb-4 scrollbar-hide px-2">
//           {products.map((product) => {
//             const slug = product.product_name.toLowerCase().replace(/\s+/g, '-'); 
//             const prices = product.prices || {};
//             const priceValues = Object.values(prices).filter(p => p > 0);
//             const minPrice = priceValues.length > 0 ? Math.min(...priceValues) : 0;

//             return (
//               <ThemeCard
//                 key={product.product_id}
//                 className="flex flex-col group h-full min-w-[320px] md:min-w-0 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl"
//                 onClick={() => navigate(`/products/${slug}`)}
//               >
//                 <div className="h-[280px] overflow-hidden relative rounded-t-3xl">
//                   <img
//                     src={product.image_urls?.[0] || 'https://via.placeholder.com/400'}
//                     alt={product.product_name}
//                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
//                 </div>

//                 <div className="p-8 flex flex-col flex-1">
//                   <h3 className="text-2xl font-bold text-text-primary mb-3 capitalize">
//                     {product.product_name}
//                   </h3>

//                   <p className="text-text-secondary text-base line-clamp-2 mb-8 flex-1 leading-relaxed">
//                     {product.info?.description || product.info?.ingredients}
//                   </p>

//                   <div className="flex justify-between items-center mt-auto pt-6 border-t border-gray-100">
//                     <div className="flex flex-col">
//                       <span className="text-xs text-text-secondary uppercase tracking-wider font-bold">Starts from</span>
//                       <span className="text-2xl font-black text-primary">
//                         ₹{minPrice}
//                       </span>
//                     </div>

//                     <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
//                       <span className="text-xl">→</span>
//                     </div>
//                   </div>
//                 </div>
//               </ThemeCard>
//             );
//           })}
//         </div>
//       )}

//       <div className="flex justify-center">
//         <Link to="/products" onClick={(e) => e.stopPropagation()}>
//           <ThemeButton
//             variant="secondary"
//             className="border-accent text-accent hover:bg-accent hover:text-secondary px-10 py-4 text-lg"
//           >
//             Explore All Products
//           </ThemeButton>
//         </Link>
//       </div>
//     </section>
//   );
// };

// export default Products;