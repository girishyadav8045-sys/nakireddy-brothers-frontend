import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Check, Loader2 } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../utils/api';

// Modular Subcomponents
import ProductImageGallery from './ProductImageGallery';
import ProductInfoSection from './ProductInfoSection';
import ProductAccordions from './ProductAccordions';
import ProductReviewsMarquee from './ProductReviewsMarquee';
import RelatedProductsSection from './RelatedProductsSection';

const CentralToast = ({ message, show }) => (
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
            <span className="font-bold text-lg leading-none">Added to Cart!</span>
            <span className="text-sm text-white/70">{message}</span>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const ProductDetailsPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [qty, setQty] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [relatedSelectedWeights, setRelatedSelectedWeights] = useState({});

  const handleRelatedWeightSelect = (productId, weight) => {
    setRelatedSelectedWeights((prev) => ({
      ...prev,
      [productId]: weight,
    }));
  };

  const getRelatedProductData = (p) => {
    const selectedWeight = relatedSelectedWeights[p.id] || '250g';
    const variant = p.variants.find(v => v.weight === selectedWeight) || p.variants[0];
    return {
      selectedWeight,
      variant
    };
  };

  const handleRelatedAddToCart = (p) => {
    const { selectedWeight, variant } = getRelatedProductData(p);
    if (!variant) return;

    const cartProduct = {
      id: variant.id,
      baseId: p.id,
      name: p.name,
      weight: selectedWeight,
      price: variant.price,
      image: p.images[0],
      category: p.category
    };

    addToCart(cartProduct, 1);
    setToastMessage(`${p.name} (${selectedWeight}) added to cart`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await api.get('/products/list');
        if (response && response.status === 'success') {
          const fetchedProducts = response.data || [];

          // Map backend schema to storefront layout details
          const mappedProducts = fetchedProducts.map(p => {
            const productSlug = p.product_name.toLowerCase().replace(/\s+/g, '-');
            const variants = [];
            if (p.prices) {
              Object.entries(p.prices).forEach(([key, price]) => {
                if (price) {
                  variants.push({
                    id: `${p.product_id}-${key}`,
                    weight: key === 'kg' ? '1kg' : key,
                    price: price
                  });
                }
              });
            }
            // Sort variants by price ascending
            variants.sort((a, b) => a.price - b.price);

            // Compute average rating
            const ratingSum = p.reviews?.reduce((sum, r) => sum + r.stars, 0) || 0;
            const avgRating = p.reviews?.length ? ratingSum / p.reviews.length : 5;

            return {
              id: p.product_id,
              name: p.product_name,
              slug: productSlug,
              category: 'Premium Sweets',
              images: p.image_urls || ['https://via.placeholder.com/400'],
              description: p.info?.description || '',
              ingredients: p.info?.ingredients || '',
              shelfLife: p.info?.shelf_life || '',
              preparation: p.info?.preparation_details || '',
              deliveryInfo: p.info?.delivery_info || '',
              nutrients: p.info?.nutrients || [],
              variants: variants,
              reviews: p.reviews?.map((r, i) => ({
                id: `rev-${i}`,
                user: r.name,
                rating: r.stars,
                comment: r.description
              })) || [],
              rating: avgRating,
              reviewCount: p.reviews?.length || 0
            };
          });

          const foundProduct = mappedProducts.find(p => p.slug === slug);
          if (foundProduct) {
            setProduct(foundProduct);
            setSelectedVariant(foundProduct.variants[0]);
            setQty(1);
          }
          setRelatedProducts(mappedProducts.filter(p => p.slug !== slug));
        }
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Loader2 size={40} className="text-[#D4AF37] animate-spin mb-4" />
        <p className="text-[#5D4037] font-medium">Loading delicious details...</p>
      </div>
    );
  }

  if (!product || !selectedVariant) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center">
        <h2 className="text-2xl font-bold mb-4 text-[#3E2723]">Product Not Found</h2>
        <Link to="/products" className="text-primary hover:underline font-bold">
          Back to All Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    const cartProduct = {
      id: selectedVariant.id,
      baseId: product.id,
      name: product.name,
      weight: selectedVariant.weight,
      price: selectedVariant.price,
      image: product.images[0],
      category: product.category
    };
    addToCart(cartProduct, qty);
    setToastMessage(`${product.name} (${selectedVariant.weight}) x ${qty}`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleBuyNow = () => {
    const cartProduct = {
      id: selectedVariant.id,
      baseId: product.id,
      name: product.name,
      weight: selectedVariant.weight,
      price: selectedVariant.price,
      image: product.images[0],
      category: product.category
    };
    addToCart(cartProduct, qty);
    navigate('/cart');
  };

  // Build JSON-LD Product schema
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": product.images,
    "description": product.description || `Buy ${product.name} online from Sri Manikanta's Original Madugula Halwa.`,
    "brand": {
      "@type": "Brand",
      "name": "Sri Manikanta's Original Madugula Halwa"
    },
    "offers": product.variants.map(v => ({
      "@type": "Offer",
      "name": v.weight,
      "price": v.price,
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "url": `https://madugulahalwa.in/products/${product.slug}`
    }))
  };

  if (product.rating && product.reviewCount > 0) {
    productSchema.aggregateRating = {
      "@type": "AggregateRating",
      "ratingValue": product.rating.toFixed(1),
      "reviewCount": product.reviewCount
    };
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 lg:px-12 font-outfit">
      <Helmet>
        <title>{product.name} | Buy Online - Sri Manikanta's Madugula Halwa</title>
        <meta name="description" content={`Buy ${product.name} online. ${product.description ? product.description.substring(0, 150) : 'Authentic Madugula Halwa made with pure ghee and premium dry fruits.'}`} />
        <link rel="canonical" href={`https://madugulahalwa.in/products/${product.slug}`} />
        <meta property="og:title" content={`${product.name} | Madugula Halwa`} />
        <meta property="og:description" content={product.description || `Buy ${product.name} online from Sri Manikanta's Original Madugula Halwa.`} />
        <meta property="og:image" content={product.images[0]} />
        <meta property="og:url" content={`https://madugulahalwa.in/products/${product.slug}`} />
        <meta property="og:type" content="product" />
        <meta property="product:price:amount" content={selectedVariant.price} />
        <meta property="product:price:currency" content="INR" />
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      </Helmet>
      <CentralToast message={toastMessage} show={showToast} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* LEFT – Image Slider */}
        <ProductImageGallery images={product.images} name={product.name} />

        {/* RIGHT – Details */}
        <ProductInfoSection
          product={product}
          selectedVariant={selectedVariant}
          setSelectedVariant={setSelectedVariant}
          qty={qty}
          setQty={setQty}
          handleAddToCart={handleAddToCart}
          handleBuyNow={handleBuyNow}
        />
      </div>

      {/* Accordions */}
      <ProductAccordions product={product} />

      {/* Reviews Marquee */}
      <ProductReviewsMarquee reviews={product.reviews} reviewCount={product.reviewCount} />

      {/* Related Products */}
      <RelatedProductsSection
        relatedProducts={relatedProducts}
        getRelatedProductData={getRelatedProductData}
        handleRelatedWeightSelect={handleRelatedWeightSelect}
        handleRelatedAddToCart={handleRelatedAddToCart}
      />
    </div>
  );
};

export default ProductDetailsPage;
