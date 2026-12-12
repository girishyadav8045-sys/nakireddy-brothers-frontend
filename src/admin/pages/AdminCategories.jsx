import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Edit, Upload, X, Check, Search, Filter, Folder, Image, Trash2, ArrowUpDown
} from 'lucide-react';
import api from '../../utils/api';
import { useToast } from '../../contexts/ToastContext';

const AdminCategories = () => {
  const { showToast } = useToast();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    display_index: 0
  });

  // Image states
  const [existingImages, setExistingImages] = useState([]); // URLs from database
  const [newImages, setNewImages] = useState([]); // File objects
  const [newImagePreviews, setNewImagePreviews] = useState([]); // Blob URLs

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await api.get('/categories/list');
      if (response && response.status === 'success') {
        setCategories(response.data || []);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      showToast('Failed to fetch categories list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleEditClick = (category) => {
    setSelectedCategory(category);
    setFormData({
      title: category.title || '',
      description: category.description || '',
      display_index: category.display_index || 0
    });
    setExistingImages(category.images || []);
    setNewImages([]);
    setNewImagePreviews([]);
    setIsModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'display_index' ? parseInt(value) || 0 : value
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = [];
    const validPreviews = [];
    
    for (const file of files) {
      if (file.type !== 'image/webp') {
        showToast(`Image "${file.name}" must be in WebP format.`, 'error');
        continue;
      }
      if (file.size > 1024 * 1024) {
        showToast(`Image "${file.name}" exceeds 1MB limit.`, 'error');
        continue;
      }
      validFiles.push(file);
      validPreviews.push(URL.createObjectURL(file));
    }

    if (validFiles.length > 0) {
      setNewImages(prev => [...prev, ...validFiles]);
      setNewImagePreviews(prev => [...prev, ...validPreviews]);
    }
    
    e.target.value = null; // reset input
  };

  const removeExistingImage = (urlToRemove) => {
    setExistingImages(prev => prev.filter(url => url !== urlToRemove));
  };

  const removeNewImage = (index) => {
    setNewImages(prev => prev.filter((_, i) => i !== index));
    // Revoke the blob URL to prevent memory leaks
    URL.revokeObjectURL(newImagePreviews[index]);
    setNewImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCategory) return;

    setIsSubmitting(true);
    try {
      const payload = new FormData();
      
      // Append form fields
      payload.append('title', formData.title || '');
      payload.append('description', formData.description || '');
      payload.append('display_index', formData.display_index || 0);
      payload.append('images_to_keep', JSON.stringify(existingImages));

      // Append new image files
      newImages.forEach(file => {
        payload.append('new_images', file);
      });

      const response = await api.put(
        `/categories/update/${encodeURIComponent(selectedCategory.category_name)}`,
        payload,
        {
          headers: { 'Content-Type': 'multipart/form-data' }
        }
      );

      if (response && response.status === 'success') {
        showToast('Category metadata updated successfully!', 'success');
        setIsModalOpen(false);
        fetchCategories();
      }
    } catch (error) {
      console.error('Error updating category metadata:', error);
      const errorMsg = error.response?.data?.detail || error.message || 'Failed to update category metadata';
      showToast(errorMsg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filtered categories for searching
  const filteredCategories = categories.filter(cat => 
    cat.category_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (cat.title && cat.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-fade-in font-outfit">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Categories Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage titles, descriptions, images and display order for homepage categories</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search categories..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 font-medium whitespace-nowrap">
          <Filter size={18} />
          <span>Total: {categories.length} Categories</span>
        </div>
      </div>

      {/* Categories Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => <div key={i} className="h-64 bg-gray-100 rounded-2xl animate-pulse"></div>)}
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="bg-white rounded-2xl p-20 text-center border border-dashed border-gray-200">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Folder size={40} className="text-gray-300" />
          </div>
          <h3 className="text-lg font-bold text-gray-800">No categories found</h3>
          <p className="text-gray-500 mt-1 max-w-xs mx-auto">Categories are automatically generated from your active products.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div 
              key={category.category_name} 
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col"
            >
              {/* Category Image Preview or Placeholder */}
              <div className="h-44 bg-gray-50 relative overflow-hidden flex items-center justify-center">
                {category.images && category.images.length > 0 ? (
                  <img 
                    src={category.images[0]} 
                    alt={category.title || category.category_name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-300 gap-2">
                    <Image size={48} className="stroke-[1.5]" />
                    <span className="text-xs font-bold uppercase tracking-wider">No Image Uploaded</span>
                  </div>
                )}
                
                <div className="absolute top-3 right-3">
                  <span className="bg-[#3E2723]/80 backdrop-blur-sm text-[#D4AF37] text-xs font-bold px-2.5 py-1 rounded-full border border-[#D4AF37]/20">
                    Display Index: {category.display_index}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded uppercase">
                      ID: {category.category_id || 'Not Defined'}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1 capitalize">
                    {category.title || category.category_name}
                  </h3>
                  <p className="text-gray-500 text-xs line-clamp-2 mb-4 leading-relaxed">
                    {category.description || 'No description provided yet.'}
                  </p>
                  
                  {category.title && (
                    <div className="text-[10px] text-gray-400 mb-4">
                      Backend Name: <span className="font-mono text-gray-500">{category.category_name}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-gray-50 flex justify-end">
                  <button 
                    onClick={() => handleEditClick(category)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl font-bold text-sm hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <Edit size={16} />
                    <span>Edit Metadata</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Category Modal */}
      <AnimatePresence>
        {isModalOpen && selectedCategory && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => !isSubmitting && setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-[2rem] w-full max-w-xl flex flex-col relative z-10 shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Edit Category Metadata
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Customize display details for category <span className="font-bold text-primary">"{selectedCategory.category_name}"</span>
                  </p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)} 
                  className="p-2 hover:bg-white rounded-full transition-colors text-gray-400 hover:text-gray-600"
                  disabled={isSubmitting}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <form id="categoryForm" onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
                
                {/* Form Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Display Title</label>
                    <input 
                      type="text" name="title"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-gray-800 text-sm"
                      placeholder="e.g. Organic & Ghee Sweets"
                      value={formData.title} onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Display Index (Ordering)</label>
                    <input 
                      type="number" name="display_index" min="0"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-gray-800 text-sm"
                      value={formData.display_index} onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Description</label>
                    <textarea 
                      name="description" rows="3"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none font-medium text-gray-800 text-sm"
                      placeholder="e.g. Delicious selection of our traditional sweets..."
                      value={formData.description} onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Images */}
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                    <Image size={18} className="text-primary"/> Category Images
                  </h3>

                  {/* Existing Images */}
                  {existingImages.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-gray-400 uppercase">Existing Images</p>
                      <div className="flex flex-wrap gap-3">
                        {existingImages.map((url, idx) => (
                          <div key={url} className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200 group">
                            <img src={url} alt={`Category ${idx}`} className="w-full h-full object-cover" />
                            <button 
                              type="button" 
                              onClick={() => removeExistingImage(url)}
                              className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full shadow-md scale-75 hover:scale-100 transition-transform"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Image Upload Input */}
                  <div>
                    <input 
                      type="file" accept="image/webp" className="hidden" id="category-image-upload"
                      onChange={handleImageChange} multiple
                    />
                    <label 
                      htmlFor="category-image-upload"
                      className="cursor-pointer flex flex-col items-center justify-center w-full h-24 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 transition-all"
                    >
                      <Upload className="text-gray-400 mb-1" size={24} />
                      <span className="text-xs font-semibold text-gray-500">Upload New WebP Image</span>
                      <span className="text-[9px] text-red-400 mt-0.5">Max 1MB, WebP format</span>
                    </label>
                  </div>

                  {/* New Image Previews */}
                  {newImagePreviews.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-gray-400 uppercase">New Images to Upload</p>
                      <div className="flex flex-wrap gap-3">
                        {newImagePreviews.map((preview, idx) => (
                          <div key={idx} className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200">
                            <img src={preview} alt={`New Preview ${idx}`} className="w-full h-full object-cover" />
                            <button 
                              type="button" 
                              onClick={() => removeNewImage(idx)}
                              className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full shadow-md scale-75 hover:scale-100 transition-transform"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </form>

              {/* Modal Footer */}
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 shrink-0">
                <button 
                  type="button" onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl font-bold text-gray-500 hover:bg-gray-200 text-sm transition-all"
                  disabled={isSubmitting}
                >
                  Close
                </button>
                <button 
                  type="submit" form="categoryForm"
                  className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 transition-all flex items-center gap-2 disabled:opacity-70"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Updating...</span>
                    </>
                  ) : (
                    <>
                      <Check size={16} />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminCategories;
