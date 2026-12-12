import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  Plus, Trash2, Edit, Package, Upload, X, Check,
  Search, Filter, Star, Info, Tag, Truck, Clock, Cookie
} from 'lucide-react';
import api from '../../utils/api';
import { useToast } from '../../contexts/ToastContext';
// Assuming we don't have ThemeButton here, we'll use a styled button
// If it exists, we could import it. We'll stick to raw Tailwind for safety.

const AdminProducts = () => {
  const { showToast } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'view', 'edit'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [categories, setCategories] = useState([]);
  const [isNewCategory, setIsNewCategory] = useState(false);

  // Form State matching backend schema
  const [formData, setFormData] = useState({
    product_name: '',
    pricing_type: 'weight',
    category: '',
    display_index: 0,
    prices: {
      kg: '',
      '500g': '',
      '250g': ''
    },
    info: {
      description: '',
      shelf_life: '',
      ingredients: '',
      preparation_details: '',
      delivery_info: '',
      nutrients: []
    },
    reviews: []
  });

  // Dynamic piece variants state
  const [pieceVariants, setPieceVariants] = useState([
    { label: '1 Piece', price: '' }
  ]);

  // Array of File objects
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const getStartingPrice = (product) => {
    if (!product.prices) return 0;
    const priceValues = Object.values(product.prices).map(p => parseFloat(p)).filter(p => p > 0);
    if (priceValues.length === 0) return 0;
    return Math.min(...priceValues);
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await api.get('/products/list');
      if (response && response.status === 'success') {
        // console lo all productts print
        const productList = response.data || [];
        console.log("Product List:", productList);
        setProducts(productList);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories/list');
      if (response && response.status === 'success') {
        setCategories(response.data || []);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleInputChange = (e, section = null) => {
    const { name, value } = e.target;
    if (section) {
      setFormData({
        ...formData,
        [section]: {
          ...formData[section],
          [name]: value
        }
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleReviewChange = (index, field, value) => {
    const newReviews = [...formData.reviews];
    newReviews[index] = { ...newReviews[index], [field]: value };
    setFormData({ ...formData, reviews: newReviews });
  };

  const addReview = () => {
    setFormData({
      ...formData,
      reviews: [...formData.reviews, { name: '', stars: 5, description: '' }]
    });
  };

  const removeReview = (index) => {
    const newReviews = formData.reviews.filter((_, i) => i !== index);
    setFormData({ ...formData, reviews: newReviews });
  };

  const handleNutrientChange = (index, field, value) => {
    const newNutrients = [...(formData.info.nutrients || [])];
    newNutrients[index] = { ...newNutrients[index], [field]: value };
    setFormData({
      ...formData,
      info: {
        ...formData.info,
        nutrients: newNutrients
      }
    });
  };

  const addNutrient = () => {
    setFormData({
      ...formData,
      info: {
        ...formData.info,
        nutrients: [...(formData.info.nutrients || []), { name: '', amount: '' }]
      }
    });
  };

  const removeNutrient = (index) => {
    const newNutrients = (formData.info.nutrients || []).filter((_, i) => i !== index);
    setFormData({
      ...formData,
      info: {
        ...formData.info,
        nutrients: newNutrients
      }
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = [];
    const validPreviews = [];

    for (const file of files) {
      if (file.type !== 'image/webp') {
        showToast(`Image "${file.name}" must be in WebP format.`, "error");
        continue;
      }
      if (file.size > 1024 * 1024) {
        showToast(`Image "${file.name}" exceeds 1MB limit.`, "error");
        continue;
      }
      validFiles.push(file);
      validPreviews.push(URL.createObjectURL(file));
    }

    if (validFiles.length > 0) {
      setImages(prev => [...prev, ...validFiles]);
      setImagePreviews(prev => [...prev, ...validPreviews]);
    }

    // Clear input so same file can be selected again if needed
    e.target.value = null;
  };

  const removeImage = (index) => {
    const preview = imagePreviews[index];

    // If it's a new upload (blob), we need to remove it from the `images` file array
    if (!preview.startsWith('http')) {
      // Find the index in the 'images' array by counting how many blobs are before this index
      const blobIndex = imagePreviews.slice(0, index).filter(p => !p.startsWith('http')).length;
      const newImages = images.filter((_, i) => i !== blobIndex);
      setImages(newImages);
    }

    // Always remove from the preview array
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setImagePreviews(newPreviews);
  };

  const handleCardClick = (product) => {
    setSelectedProduct(product);
    setFormData({
      product_name: product.product_name || '',
      pricing_type: product.pricing_type || 'weight',
      category: product.category || 'General',
      display_index: product.display_index || 0,
      prices: {
        kg: product.prices?.['kg'] || '',
        '500g': product.prices?.['500g'] || '',
        '250g': product.prices?.['250g'] || ''
      },
      info: {
        description: product.info?.description || '',
        shelf_life: product.info?.shelf_life || '',
        ingredients: product.info?.ingredients || '',
        preparation_details: product.info?.preparation_details || '',
        delivery_info: product.info?.delivery_info || '',
        nutrients: product.info?.nutrients || []
      },
      reviews: product.reviews || []
    });

    if (product.pricing_type === 'piece') {
      const vars = Object.entries(product.prices || {})
        .filter(([label, price]) => {
          if (['kg', '500g', '250g'].includes(label)) {
            return price && parseFloat(price) > 0;
          }
          return true;
        })
        .map(([label, price]) => ({
          label,
          price: price ? price.toString() : ''
        }));
      setPieceVariants(vars.length > 0 ? vars : [{ label: '1 Piece', price: '' }]);
    } else {
      setPieceVariants([{ label: '1 Piece', price: '' }]);
    }

    setImagePreviews(product.image_urls || []);
    setImages([]);
    setModalMode('view');
    setIsModalOpen(true);
    setIsNewCategory(false);
  };

  const handleCategorySelect = (e) => {
    const val = e.target.value;
    if (val === '__new__') {
      setIsNewCategory(true);
      setFormData(prev => ({ ...prev, category: '' }));
    } else {
      setIsNewCategory(false);
      setFormData(prev => ({ ...prev, category: val }));
    }
  };

  const handleAddClick = () => {
    resetForm();
    setSelectedProduct(null);
    setModalMode('add');
    setIsModalOpen(true);
    setIsNewCategory(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append('product_name', formData.product_name);

      // Convert nested objects to JSON strings as required by FastAPI Form(...)
      // Convert price values to numbers where possible
      const pricesObj = {};
      if (formData.pricing_type === 'piece') {
        pieceVariants.forEach(v => {
          if (v.label) {
            pricesObj[v.label] = v.price ? parseFloat(v.price) : 0;
          }
        });
      } else {
        pricesObj.kg = formData.prices.kg ? parseFloat(formData.prices.kg) : 0;
        pricesObj['500g'] = formData.prices['500g'] ? parseFloat(formData.prices['500g']) : 0;
        pricesObj['250g'] = formData.prices['250g'] ? parseFloat(formData.prices['250g']) : 0;
      }

      payload.append('prices', JSON.stringify(pricesObj));
      payload.append('info', JSON.stringify(formData.info));
      payload.append('reviews', JSON.stringify(formData.reviews));
      payload.append('category', (formData.category || 'General').trim());
      payload.append('display_index', parseInt(formData.display_index) || 0);
      payload.append('pricing_type', formData.pricing_type || 'weight');

      // Append files
      images.forEach(img => {
        if (modalMode === 'edit') {
          payload.append('new_images', img);
        } else {
          payload.append('images', img);
        }
      });

      // Handle images to keep (Edit Mode)
      if (modalMode === 'edit') {
        const keptUrls = imagePreviews.filter(p => p.startsWith('http'));
        payload.append('images_to_keep', JSON.stringify(keptUrls));
      }

      let response;
      if (modalMode === 'edit' && selectedProduct) {
        response = await api.put(`/products/update/${selectedProduct.product_id}`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        response = await api.post('/admin/add-product', payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      if (response && response.status === 'success') {
        showToast(`Product ${modalMode === 'edit' ? 'updated' : 'created'} successfully!`, 'success');
        setIsModalOpen(false);
        resetForm();
        fetchProducts();
        fetchCategories();
      }
    } catch (error) {
      console.error("Error saving product:", error);
      // Detailed error logging
      const errorMsg = error.response?.data?.detail || error.message || "Failed to save product";
      console.error("Backend Error Detail:", errorMsg);
      showToast(errorMsg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDeleteProduct = async () => {
    if (!selectedProduct) return;

    setIsSubmitting(true);
    try {
      const response = await api.delete(`/admin/delete/${selectedProduct.product_id}`);
      if (response && response.status === 'success') {
        showToast("Product deleted successfully!", 'success');
        setIsModalOpen(false);
        fetchProducts();
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      showToast(error.message || "Failed to delete product", 'error');
    } finally {
      setIsSubmitting(false);
      setShowDeleteConfirm(false);
    }
  };

  const resetForm = () => {
    setFormData({
      product_name: '',
      pricing_type: 'weight',
      category: '',
      display_index: 0,
      prices: { kg: '', '500g': '', '250g': '' },
      info: { description: '', shelf_life: '', ingredients: '', preparation_details: '', delivery_info: '', nutrients: [] },
      reviews: []
    });
    setPieceVariants([{ label: '1 Piece', price: '' }]);
    setImages([]);
    setImagePreviews([]);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Products Management</h1>
          <p className="text-sm text-gray-500 mt-1">Add and manage your store's products</p>
        </div>
        <button
          onClick={handleAddClick}
          className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold shadow-lg shadow-primary/20 transition-all active:scale-95"
        >
          <Plus size={20} />
          <span>Add Product</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 font-medium whitespace-nowrap">
          <Filter size={18} />
          <span>Total: {products.length} Products</span>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <div key={i} className="h-64 bg-gray-100 rounded-2xl animate-pulse"></div>)}
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white rounded-2xl p-20 text-center border border-dashed border-gray-200">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package size={40} className="text-gray-300" />
          </div>
          <h3 className="text-lg font-bold text-gray-800">No products found</h3>
          <p className="text-gray-500 mt-1 max-w-xs mx-auto">Start by adding your first product to your store collection.</p>
          <button
            onClick={handleAddClick}
            className="mt-6 px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-all"
          >
            Add New Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <motion.div
              layout
              key={product.product_id}
              onClick={() => handleCardClick(product)}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col cursor-pointer"
            >
              <div className="h-48 bg-gray-50 relative overflow-hidden">
                <img
                  src={product.image_urls?.[0] || 'https://via.placeholder.com/300x200?text=No+Image'}
                  alt={product.product_name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); handleCardClick(product); setModalMode('edit'); }}
                    className="p-2 bg-white/90 backdrop-blur-sm text-primary rounded-lg shadow-sm hover:bg-primary hover:text-white transition-all"
                  >
                    <Edit size={16} />
                  </button>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-bold text-gray-800 text-lg mb-1 capitalize">{product.product_name}</h3>
                <p className="text-gray-500 text-xs line-clamp-2 mb-4 flex-1">{product.info?.description}</p>

                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Starting from</p>
                    <p className="text-xl font-black text-primary">
                      ₹{getStartingPrice(product)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Index</p>
                    <p className="text-lg font-black text-red-300">
                      #{product.display_index ?? 0}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Product Form Modal (View/Add/Edit) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => !isSubmitting && setIsModalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-[2rem] w-full max-w-5xl h-[90vh] flex flex-col relative z-10 shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {modalMode === 'add' ? 'Add New Product' : modalMode === 'edit' ? 'Edit Product' : 'Product Details'}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {modalMode === 'view' ? 'View product details' : 'Fill in the details for this item'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {modalMode === 'view' && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleDeleteClick}
                        disabled={isSubmitting}
                        className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-bold text-sm"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                      <button
                        onClick={() => setModalMode('edit')}
                        className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-bold text-sm"
                      >
                        <Edit size={16} /> Edit
                      </button>
                    </div>
                  )}
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 hover:bg-white rounded-full transition-colors text-gray-400 hover:text-gray-600"
                    disabled={isSubmitting}
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              {/* Modal Body - Scrollable */}
              <form id="productForm" onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                  {/* Left Column: Basics & Images */}
                  <div className="lg:col-span-5 space-y-8">

                    {/* Basic Info */}
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Tag size={20} className="text-primary" /> Basic Details
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Product Name *</label>
                          <input
                            type="text" required name="product_name" disabled={modalMode === 'view'}
                            className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-gray-800 ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                            placeholder="e.g. Premium Cashew Halwa"
                            value={formData.product_name} onChange={handleInputChange}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Category *</label>
                            {modalMode === 'view' ? (
                              <input
                                type="text" disabled
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium text-gray-800 opacity-80 cursor-not-allowed"
                                value={formData.category}
                              />
                            ) : modalMode === 'edit' ? (
                              <div className="space-y-2">
                                <input 
                                  type="text" required name="category" list="category-list"
                                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-gray-800"
                                  placeholder="Select or type new category..."
                                  value={formData.category} 
                                  onChange={handleInputChange}
                                  autoComplete="off"
                                />
                                <datalist id="category-list">
                                  {categories.map((cat) => (
                                    <option key={cat.category_name} value={cat.category_name} />
                                  ))}
                                </datalist>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <select
                                  required
                                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-gray-800"
                                  value={isNewCategory ? '__new__' : formData.category}
                                  onChange={handleCategorySelect}
                                >
                                  <option value="" disabled>Select Category</option>
                                  {categories.map((cat) => (
                                    <option key={cat.category_name} value={cat.category_name}>
                                      {cat.category_name}
                                    </option>
                                  ))}
                                  {formData.category && !categories.some(c => c.category_name === formData.category) && (
                                    <option value={formData.category}>{formData.category}</option>
                                  )}
                                  <option value="__new__">+ Add New Category...</option>
                                </select>

                                {isNewCategory && (
                                  <input
                                    type="text" required name="category"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-gray-800"
                                    placeholder="Enter new category name"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                  />
                                )}
                              </div>
                            )}
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Display Index *</label>
                            <input
                              type="number" required name="display_index" min="0" disabled={modalMode === 'view'}
                              className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-gray-800 ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                              placeholder="e.g. 1"
                              value={formData.display_index} onChange={handleInputChange}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Description *</label>
                          <textarea
                            required name="description" rows="3" disabled={modalMode === 'view'}
                            className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none font-medium text-gray-800 ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                            placeholder="Rich and delicious..."
                            value={formData.info.description} onChange={(e) => handleInputChange(e, 'info')}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Image Upload Area */}
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Upload size={20} className="text-primary" /> Product Images *
                      </h3>
                      <div className="space-y-4">
                        {modalMode !== 'view' && (
                          <div className="relative group">
                            <input
                              type="file" accept="image/webp" multiple className="hidden" id="product-images"
                              onChange={handleImageChange} required={modalMode === 'add' && images.length === 0}
                            />
                            <label
                              htmlFor="product-images"
                              className="cursor-pointer flex flex-col items-center justify-center w-full h-32 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-primary/40 transition-all"
                            >
                              <Upload className="text-gray-400 mb-2 group-hover:text-primary transition-colors" size={28} />
                              <span className="text-sm font-medium text-gray-500">Click to upload photos</span>
                              <span className="text-[10px] text-red-500 mt-1 font-bold">Only WebP format, Max 1MB</span>
                            </label>
                          </div>
                        )}

                        {/* Image Previews */}
                        {imagePreviews.length > 0 && (
                          <div className="flex gap-3 overflow-x-auto pb-2">
                            {imagePreviews.map((preview, idx) => (
                              <div key={idx} className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden border border-gray-200">
                                <img src={preview} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                                {modalMode !== 'view' && (
                                  <button
                                    type="button" onClick={() => removeImage(idx)}
                                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full shadow-md scale-75 hover:scale-100 transition-transform"
                                  >
                                    <X size={14} />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Pricing, Info, Reviews */}
                  <div className="lg:col-span-7 space-y-8">

                    {/* Pricing */}
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                          <span className="font-serif italic font-bold text-primary">₹</span> Pricing Variants
                        </h3>
                        {/* Pricing Type Toggle - Only visible when adding new product */}
                        {modalMode === 'add' && (
                          <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200/50 w-full sm:w-64 shrink-0">
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, pricing_type: 'weight' })}
                              className={`flex-1 py-1.5 px-3 text-center text-xs font-bold rounded-lg transition-all ${formData.pricing_type === 'weight'
                                  ? 'bg-primary text-white shadow-sm'
                                  : 'text-gray-500 hover:text-gray-800'
                                }`}
                            >
                              Weight-Based
                            </button>
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, pricing_type: 'piece' })}
                              className={`flex-1 py-1.5 px-3 text-center text-xs font-bold rounded-lg transition-all ${formData.pricing_type === 'piece'
                                  ? 'bg-primary text-white shadow-sm'
                                  : 'text-gray-500 hover:text-gray-800'
                                }`}
                            >
                              Piece-Based
                            </button>
                          </div>
                        )}
                      </div>

                      {formData.pricing_type === 'weight' ? (
                        <div className="grid grid-cols-3 gap-4 animate-fade-in">
                          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                            <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">1 KG Price</label>
                            <input
                              type="number" name="kg" placeholder="0.00" disabled={modalMode === 'view'}
                              className={`w-full px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                              value={formData.prices.kg} onChange={(e) => handleInputChange(e, 'prices')}
                            />
                          </div>
                          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                            <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">500g Price</label>
                            <input
                              type="number" name="500g" placeholder="0.00" disabled={modalMode === 'view'}
                              className={`w-full px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                              value={formData.prices['500g']} onChange={(e) => handleInputChange(e, 'prices')}
                            />
                          </div>
                          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                            <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">250g Price</label>
                            <input
                              type="number" name="250g" placeholder="0.00" disabled={modalMode === 'view'}
                              className={`w-full px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                              value={formData.prices['250g']} onChange={(e) => handleInputChange(e, 'prices')}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4 animate-fade-in">
                          <div className="flex justify-between items-center mb-2">
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Piece-Based Pricing Options</label>
                            {modalMode !== 'view' && (
                              <button
                                type="button"
                                onClick={() => setPieceVariants([...pieceVariants, { label: '', price: '' }])}
                                className="text-xs font-bold text-primary hover:text-primary/80 flex items-center gap-1 bg-primary/10 px-3 py-1.5 rounded-lg"
                              >
                                <Plus size={14} /> Add Option
                              </button>
                            )}
                          </div>
                          <div className="space-y-3">
                            {pieceVariants.map((variant, idx) => (
                              <div key={idx} className="flex gap-4 items-end bg-gray-50 p-3 rounded-xl border border-gray-100 relative group">
                                <div className="flex-1">
                                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-tight mb-1">Option Name (e.g. 1 Piece, Pack of 6)</label>
                                  <input
                                    type="text" placeholder="e.g. 1 Piece" required disabled={modalMode === 'view'}
                                    className={`w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-bold focus:ring-2 focus:ring-primary/20 ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                                    value={variant.label}
                                    onChange={(e) => {
                                      const newVars = [...pieceVariants];
                                      newVars[idx].label = e.target.value;
                                      setPieceVariants(newVars);
                                    }}
                                  />
                                </div>
                                <div className="w-32">
                                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-tight mb-1">Price (₹)</label>
                                  <input
                                    type="number" placeholder="Price" required disabled={modalMode === 'view'}
                                    className={`w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-bold focus:ring-2 focus:ring-primary/20 ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                                    value={variant.price}
                                    onChange={(e) => {
                                      const newVars = [...pieceVariants];
                                      newVars[idx].price = e.target.value;
                                      setPieceVariants(newVars);
                                    }}
                                  />
                                </div>
                                {modalMode !== 'view' && pieceVariants.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => setPieceVariants(pieceVariants.filter((_, i) => i !== idx))}
                                    className="bg-white text-gray-400 hover:text-red-500 border border-gray-100 shadow-sm p-1.5 rounded-lg hover:bg-red-50 hover:border-red-100 transition-all self-center"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Info size={20} className="text-primary" /> Product Details
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 mb-2 uppercase flex items-center gap-1"><Clock size={12} /> Shelf Life *</label>
                          <input
                            type="text" required name="shelf_life" placeholder="e.g. 45 Days" disabled={modalMode === 'view'}
                            className={`w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-medium text-sm ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                            value={formData.info.shelf_life} onChange={(e) => handleInputChange(e, 'info')}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 mb-2 uppercase flex items-center gap-1"><Truck size={12} /> Delivery Info *</label>
                          <input
                            type="text" required name="delivery_info" placeholder="Delivery in 3-5 days" disabled={modalMode === 'view'}
                            className={`w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-medium text-sm ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                            value={formData.info.delivery_info} onChange={(e) => handleInputChange(e, 'info')}
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-xs font-bold text-gray-500 mb-2 uppercase flex items-center gap-1"><Cookie size={12} /> Ingredients *</label>
                          <input
                            type="text" required name="ingredients" placeholder="Cashews, Sugar, Ghee..." disabled={modalMode === 'view'}
                            className={`w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-medium text-sm ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                            value={formData.info.ingredients} onChange={(e) => handleInputChange(e, 'info')}
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-xs font-bold text-gray-500 mb-2 uppercase">Preparation Details *</label>
                          <input
                            type="text" required name="preparation_details" placeholder="Slow-cooked in copper vessels..." disabled={modalMode === 'view'}
                            className={`w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-medium text-sm ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                            value={formData.info.preparation_details} onChange={(e) => handleInputChange(e, 'info')}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Nutrients Details */}
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                          <Cookie size={20} className="text-primary" /> Nutrients Info
                        </h3>
                        {modalMode !== 'view' && (
                          <button
                            type="button" onClick={addNutrient}
                            className="text-xs font-bold text-primary hover:text-primary/80 flex items-center gap-1 bg-primary/10 px-3 py-1.5 rounded-lg"
                          >
                            <Plus size={14} /> Add Nutrient
                          </button>
                        )}
                      </div>

                      <div className="space-y-3">
                        {(!formData.info.nutrients || formData.info.nutrients.length === 0) ? (
                          <p className="text-sm text-gray-400 italic">No nutrients added yet.</p>
                        ) : (
                          formData.info.nutrients.map((nutrient, idx) => (
                            <div key={idx} className="flex gap-4 items-end relative group bg-gray-50 p-3 rounded-xl border border-gray-100">
                              <div className="flex-1">
                                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-tight mb-1">Nutrient Name</label>
                                <input
                                  type="text" placeholder="e.g. Protein" required disabled={modalMode === 'view'}
                                  className={`w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                                  value={nutrient.name} onChange={(e) => handleNutrientChange(idx, 'name', e.target.value)}
                                />
                              </div>
                              <div className="flex-1">
                                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-tight mb-1">Amount</label>
                                <input
                                  type="text" placeholder="e.g. 5g or 10mg" required disabled={modalMode === 'view'}
                                  className={`w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                                  value={nutrient.amount} onChange={(e) => handleNutrientChange(idx, 'amount', e.target.value)}
                                />
                              </div>
                              {modalMode !== 'view' && (
                                <button
                                  type="button" onClick={() => removeNutrient(idx)}
                                  className="bg-white text-gray-400 hover:text-red-500 border border-gray-100 shadow-sm p-1.5 rounded-lg hover:bg-red-50 hover:border-red-100 transition-all self-center mt-5"
                                >
                                  <Trash2 size={16} />
                                </button>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Initial Reviews */}
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                          <Star size={20} className="text-primary" /> Reviews
                        </h3>
                        {modalMode !== 'view' && (
                          <button
                            type="button" onClick={addReview}
                            className="text-xs font-bold text-primary hover:text-primary/80 flex items-center gap-1 bg-primary/10 px-3 py-1.5 rounded-lg"
                          >
                            <Plus size={14} /> Add Review
                          </button>
                        )}
                      </div>

                      <div className="space-y-3">
                        {formData.reviews.length === 0 ? (
                          <p className="text-sm text-gray-400 italic">No reviews added yet.</p>
                        ) : (
                          formData.reviews.map((review, idx) => (
                            <div key={idx} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex gap-4 relative group">
                              <div className="flex-1 space-y-3">
                                <div className="flex gap-4">
                                  <div className="flex-1">
                                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-tight mb-1">Reviewer Name</label>
                                    <input
                                      type="text" placeholder="John Doe" required disabled={modalMode === 'view'}
                                      className={`w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                                      value={review.name} onChange={(e) => handleReviewChange(idx, 'name', e.target.value)}
                                    />
                                  </div>
                                  <div className="w-24">
                                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-tight mb-1">Stars (1-5)</label>
                                    <input
                                      type="number" min="1" max="5" step="0.1" required disabled={modalMode === 'view'}
                                      className={`w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                                      value={review.stars} onChange={(e) => handleReviewChange(idx, 'stars', parseFloat(e.target.value) || 5)}
                                    />
                                  </div>
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-tight mb-1">Review Content</label>
                                  <input
                                    type="text" placeholder="Amazing taste!" required disabled={modalMode === 'view'}
                                    className={`w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 ${modalMode === 'view' ? 'opacity-80 cursor-not-allowed' : ''}`}
                                    value={review.description} onChange={(e) => handleReviewChange(idx, 'description', e.target.value)}
                                  />
                                </div>
                              </div>
                              {modalMode !== 'view' && (
                                <button
                                  type="button" onClick={() => removeReview(idx)}
                                  className="absolute -top-2 -right-2 bg-white text-gray-400 hover:text-red-500 border border-gray-100 shadow-sm p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all"
                                >
                                  <Trash2 size={14} />
                                </button>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              </form>

              {/* Modal Footer */}
              <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-4 shrink-0">
                <button
                  type="button" onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl font-bold text-gray-500 hover:bg-gray-200 transition-all"
                  disabled={isSubmitting}
                >
                  Close
                </button>
                {modalMode !== 'view' && (
                  <button
                    type="submit" form="productForm"
                    className="px-8 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold shadow-lg shadow-primary/20 transition-all flex items-center gap-2 disabled:opacity-70"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>{modalMode === 'edit' ? 'Updating...' : 'Saving...'}</span>
                      </>
                    ) : (
                      <>
                        <Check size={20} />
                        <span>{modalMode === 'edit' ? 'Update Product' : 'Save Product'}</span>
                      </>
                    )}
                  </button>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedProduct && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => !isSubmitting && setShowDeleteConfirm(false)}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="bg-white rounded-[2rem] p-10 max-w-sm w-full relative z-10 text-center shadow-2xl border border-gray-100 font-outfit"
          >
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-100">
              <Trash2 size={32} />
            </div>
            <h3 className="text-2xl font-black text-[#3E2723] mb-2 tracking-tight">Delete Product?</h3>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
              Are you sure you want to permanently delete <span className="font-bold text-gray-700">"{selectedProduct.product_name}"</span>? This will remove it from S3 storage and customer carts.
            </p>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isSubmitting}
                className="flex-1 py-3.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold rounded-xl transition-colors text-sm uppercase tracking-wider disabled:opacity-55"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteProduct}
                disabled={isSubmitting}
                className="flex-1 py-3.5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-all shadow-md shadow-red-500/10 text-sm uppercase tracking-wider disabled:opacity-55 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : 'Delete'}
              </button>
            </div>
          </motion.div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default AdminProducts;
