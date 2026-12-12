import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Tag, 
  Plus, 
  Trash2, 
  Calendar, 
  X, 
  Copy,
  ToggleLeft,
  ToggleRight,
  Edit2,
  Clock,
  IndianRupee
} from 'lucide-react';
import api from '../../utils/api';
import { ThemeButton, ThemeCard } from '../../components/ui/ThemeComponents';
import { useToast } from '../../contexts/ToastContext';

const AdminCoupons = () => {
  const { showToast } = useToast();
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [couponToDelete, setCouponToDelete] = useState(null);

  const initialFormState = {
    code: '',
    discount_type: 'percentage',
    discount_value: '',
    min_order_value: '0',
    max_discount: '',
    start_date: '',
    end_date: '',
    usage_limit: '',
    is_active: true
  };

  // Details Modal State
  const [selectedCouponForDetails, setSelectedCouponForDetails] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState(initialFormState);

  const openDetails = (coupon) => {
    setSelectedCouponForDetails(coupon);
    setIsDetailsModalOpen(true);
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const response = await api.get('/coupons/admin/coupons_list');
      if (response && response.status === 'success') {
        setCoupons(response.data || []);
      }
    } catch (error) {
      console.error("Error fetching coupons", error);
      showToast("Failed to fetch coupons list", "error");
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setIsEditMode(false);
    setFormData(initialFormState);
    setIsModalOpen(true);
  };

  const openEditModal = (e, coupon) => {
    e.stopPropagation();
    setIsEditMode(true);
    const formatDateTime = (dateString) => {
      if (!dateString) return '';
      const d = new Date(dateString);
      return new Date(d.getTime() - (d.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);
    };

    setFormData({
      code: coupon.code,
      discount_type: coupon.discount_type,
      discount_value: coupon.discount_value,
      min_order_value: coupon.min_order_value || '0',
      max_discount: coupon.max_discount || '',
      start_date: formatDateTime(coupon.start_date),
      end_date: formatDateTime(coupon.end_date),
      usage_limit: coupon.usage_limit || '',
      is_active: coupon.is_active
    });
    setIsModalOpen(true);
  };

  const handleSaveCoupon = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    const payload = {
      ...formData,
      discount_value: Number(formData.discount_value),
      min_order_value: Number(formData.min_order_value || 0),
      max_discount: formData.max_discount ? Number(formData.max_discount) : null,
      usage_limit: formData.usage_limit ? Number(formData.usage_limit) : null,
      start_date: formData.start_date ? new Date(formData.start_date).toISOString() : null,
      end_date: formData.end_date ? new Date(formData.end_date).toISOString() : null,
    };

    try {
      if (isEditMode) {
        const { code, ...updatePayload } = payload;
        const response = await api.put(`/coupons/admin/update_coupon/${code}`, updatePayload);
        if (response && response.status === 'success') {
          showToast(response.message, "success");
          fetchCoupons();
          setIsModalOpen(false);
        }
      } else {
        const response = await api.post('/coupons/admin/create_coupon', payload);
        if (response && response.status === 'success') {
          showToast(response.message, "success");
          fetchCoupons();
          setIsModalOpen(false);
        }
      }
    } catch (error) {
      console.error("Coupon save error:", error);
      showToast(error.message || error.response?.data?.detail || "Failed to save coupon", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const initiateDeleteCoupon = (e, coupon) => {
    e.stopPropagation();
    setCouponToDelete(coupon);
  };

  const confirmDeleteCoupon = async () => {
    if (!couponToDelete) return;
    const code = couponToDelete.code;
    
    try {
      const response = await api.delete(`/coupons/admin/delete_coupon/${code}`);
      if (response && response.status === 'success') {
        setCoupons(coupons.filter(c => c.code !== code));
        showToast(response.message, "success");
      }
    } catch (error) {
      console.error("Coupon delete error:", error);
      showToast(error.message || "Failed to delete coupon", "error");
    } finally {
      setCouponToDelete(null);
    }
  };

  const handleToggleStatus = async (e, code) => {
    e.stopPropagation();
    try {
      const response = await api.put(`/coupons/admin/toggle_coupon/${code}`);
      if (response && response.status === 'success') {
        setCoupons(coupons.map(c => 
          c.code === code ? { ...c, is_active: response.is_active } : c
        ));
        showToast(response.message, "success");
      }
    } catch (error) {
      showToast("Failed to toggle coupon status", "error");
    }
  };

  const copyToClipboard = (e, code) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    showToast(`Copied ${code} to clipboard!`, "info");
  };

  return (
    <div className="space-y-8 animate-fade-in font-outfit pb-12 px-2 md:px-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-[#3E2723] tracking-tight">Coupons & Offers</h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Manage discounts and promotional codes</p>
        </div>

        <button 
          onClick={openCreateModal}
          className="flex items-center justify-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#3E2723] rounded-2xl font-black text-sm transition-all shadow-lg shadow-[#D4AF37]/20 hover:bg-[#B8860B] active:scale-95 whitespace-nowrap"
        >
          <Plus size={20} />
          Create New Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          Array(6).fill(0).map((_, i) => (
            <div key={i} className="h-56 bg-gray-100 rounded-3xl animate-pulse"></div>
          ))
        ) : coupons.length > 0 ? (
          coupons.map((coupon) => (
            <ThemeCard 
              key={coupon.code} 
              onClick={() => openDetails(coupon)}
              className={`p-6 border-2 transition-all relative overflow-hidden flex flex-col cursor-pointer ${coupon.is_active ? 'border-[#D4AF37]/20 hover:border-[#D4AF37]/50 shadow-sm hover:shadow-md' : 'border-gray-100 bg-gray-50/50'}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${coupon.is_active ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'bg-gray-200 text-gray-400'}`}>
                    <Tag size={24} />
                  </div>
                  <div>
                    <h3 className={`font-black text-xl tracking-tighter ${coupon.is_active ? 'text-[#3E2723]' : 'text-gray-400 line-through decoration-2'}`}>{coupon.code}</h3>
                    <p className={`text-[10px] font-black uppercase tracking-widest ${coupon.is_active ? 'text-emerald-600' : 'text-gray-400'}`}>
                      {coupon.discount_type === 'percentage' ? `${coupon.discount_value}% OFF` : `₹${coupon.discount_value} OFF`}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1 bg-white shadow-sm border border-gray-100 rounded-xl p-1">
                  <button 
                    onClick={(e) => handleToggleStatus(e, coupon.code)}
                    className={`p-2 rounded-lg transition-colors ${coupon.is_active ? 'text-emerald-500 hover:bg-emerald-50' : 'text-gray-400 hover:bg-gray-100'}`}
                    title={coupon.is_active ? 'Deactivate' : 'Activate'}
                  >
                    {coupon.is_active ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                  </button>
                  <button 
                    onClick={(e) => openEditModal(e, coupon)}
                    className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit Coupon"
                  >
                    <Edit2 size={18} />
                  </button>
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-xl p-3 mb-4 flex-1">
                <div className="grid grid-cols-2 gap-y-3 gap-x-2">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1"><IndianRupee size={10} /> Min Order</span>
                    <span className="text-xs font-black text-[#3E2723]">₹{coupon.min_order_value}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1"><Tag size={10} /> Max Disc.</span>
                    <span className="text-xs font-black text-[#3E2723]">{coupon.max_discount ? `₹${coupon.max_discount}` : 'No Limit'}</span>
                  </div>
                  <div className="flex flex-col col-span-2 border-t border-gray-50 pt-2">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1"><Clock size={10} /> Validity</span>
                    <span className="text-xs font-bold text-[#3E2723]">
                      {coupon.start_date ? new Date(coupon.start_date).toLocaleDateString() : 'Always'} 
                      {' → '} 
                      {coupon.end_date ? new Date(coupon.end_date).toLocaleDateString() : 'Forever'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto">
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Usage</span>
                  <span className={`text-sm font-black ${coupon.used_count >= coupon.usage_limit && coupon.usage_limit !== null ? 'text-red-500' : 'text-[#3E2723]'}`}>
                    {coupon.used_count || 0} <span className="text-gray-300 font-medium">/</span> {coupon.usage_limit || '∞'}
                  </span>
                </div>
                <button 
                  onClick={(e) => copyToClipboard(e, coupon.code)}
                  className="px-4 py-2 bg-gray-50 hover:bg-[#3E2723] text-[#3E2723] hover:text-[#D4AF37] rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all border border-gray-100"
                >
                  <Copy size={14} /> Copy
                </button>
              </div>
            </ThemeCard>
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-white rounded-[2.5rem] border border-dashed border-gray-200">
            <Tag size={48} className="mx-auto text-gray-200 mb-4" />
            <h3 className="text-xl font-bold text-gray-400">No coupons found</h3>
            <p className="text-gray-300 text-sm mt-1">Create your first coupon to start offering discounts</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isDetailsModalOpen && selectedCouponForDetails && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#3E2723]/60 backdrop-blur-sm"
              onClick={() => setIsDetailsModalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-lg relative z-10 shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
            >
              <div className="bg-[#3E2723] p-8 text-white relative">
                <button
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors text-[#D4AF37]"
                >
                  <X size={20} />
                </button>
                <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center mb-4">
                  <Tag size={32} className="text-[#D4AF37]" />
                </div>
                <h3 className="text-3xl font-black tracking-tight">{selectedCouponForDetails.code}</h3>
                <p className="text-[#D4AF37] font-black uppercase tracking-widest mt-1">
                  {selectedCouponForDetails.discount_type === 'percentage' ? `${selectedCouponForDetails.discount_value}% OFF` : `₹${selectedCouponForDetails.discount_value} OFF`}
                </p>
              </div>

              <div className="p-8 space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</p>
                    <p className={`font-black uppercase text-sm ${selectedCouponForDetails.is_active ? 'text-emerald-500' : 'text-red-500'}`}>
                      {selectedCouponForDetails.is_active ? 'Active' : 'Inactive'}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Usage Tracker</p>
                    <p className="font-black text-[#3E2723]">{selectedCouponForDetails.used_count || 0} / {selectedCouponForDetails.usage_limit || '∞'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Min Order Value</p>
                    <p className="font-black text-[#3E2723]">₹{selectedCouponForDetails.min_order_value}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Max Discount</p>
                    <p className="font-black text-[#3E2723]">{selectedCouponForDetails.max_discount ? `₹${selectedCouponForDetails.max_discount}` : 'No Limit'}</p>
                  </div>
                  <div className="col-span-2 space-y-1 pt-4 border-t border-gray-50">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Validity Period</p>
                    <p className="font-bold text-[#3E2723]">
                      From: {selectedCouponForDetails.start_date ? new Date(selectedCouponForDetails.start_date).toLocaleString() : 'Immediate'}
                      <br/>
                      Until: {selectedCouponForDetails.end_date ? new Date(selectedCouponForDetails.end_date).toLocaleString() : 'Permanent'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="w-full py-4 bg-gray-50 text-[#3E2723] font-black rounded-2xl hover:bg-gray-100 transition-colors uppercase tracking-widest text-xs"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#3E2723]/40 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] p-8 md:p-10 max-w-2xl w-full relative z-10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
                <div>
                  <h2 className="text-2xl font-black text-[#3E2723]">{isEditMode ? 'Edit Coupon' : 'Create New Coupon'}</h2>
                  <p className="text-sm font-bold text-gray-400">{isEditMode ? 'Update constraints and validity' : 'Set up a new discount code'}</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X size={24} className="text-gray-400" />
                </button>
              </div>

              <form onSubmit={handleSaveCoupon} className="space-y-6">
                <div className="flex items-end gap-6">
                  <div className="space-y-2 flex-1">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Coupon Code</label>
                    <input 
                      type="text" 
                      placeholder="E.G. DIWALI50"
                      required
                      disabled={isEditMode}
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#D4AF37] focus:bg-white outline-none font-black text-[#3E2723] uppercase transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      value={formData.code}
                      onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                    />
                  </div>
                  <div className="flex items-center gap-3 bg-gray-50 px-6 py-4 rounded-2xl border border-gray-100 h-[58px]">
                    <input 
                      type="checkbox" 
                      id="isActive"
                      className="w-5 h-5 rounded border-[#D4AF37] text-[#D4AF37] focus:ring-[#D4AF37]"
                      checked={formData.is_active}
                      onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
                    />
                    <label htmlFor="isActive" className="text-sm font-bold text-[#3E2723] uppercase tracking-widest">Active Status</label>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 bg-orange-50/50 p-4 rounded-3xl border border-orange-100">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-orange-800 ml-1">Discount Type</label>
                    <select 
                      className="w-full px-6 py-4 bg-white border border-orange-100 rounded-2xl focus:border-orange-300 outline-none font-bold text-[#3E2723] transition-all appearance-none"
                      value={formData.discount_type}
                      onChange={(e) => setFormData({...formData, discount_type: e.target.value})}
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="flat">Flat Amount (₹)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-orange-800 ml-1">Discount Value</label>
                    <div className="relative">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-gray-400">
                        {formData.discount_type === 'flat' ? '₹' : '%'}
                      </span>
                      <input 
                        type="number" 
                        required
                        className="w-full pl-12 pr-6 py-4 bg-white border border-orange-100 rounded-2xl focus:border-orange-300 outline-none font-black text-[#3E2723] transition-all"
                        placeholder="Value"
                        value={formData.discount_value}
                        onChange={(e) => setFormData({...formData, discount_value: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Min Order Value (₹)</label>
                    <input 
                      type="number" 
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#D4AF37] outline-none font-bold text-[#3E2723] transition-all"
                      value={formData.min_order_value}
                      onChange={(e) => setFormData({...formData, min_order_value: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Max Discount (₹ - Opt)</label>
                    <input 
                      type="number" 
                      placeholder="No Limit"
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#D4AF37] outline-none font-bold text-[#3E2723] transition-all"
                      value={formData.max_discount}
                      onChange={(e) => setFormData({...formData, max_discount: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Usage Limit (Per User/Total - Opt)</label>
                    <input 
                      type="number" 
                      placeholder="Infinite"
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#D4AF37] outline-none font-bold text-[#3E2723] transition-all"
                      value={formData.usage_limit}
                      onChange={(e) => setFormData({...formData, usage_limit: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-2 border-t border-gray-100">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Start Date & Time (Opt)</label>
                    <input 
                      type="datetime-local" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#D4AF37] outline-none font-bold text-[#3E2723] transition-all"
                      value={formData.start_date}
                      onChange={(e) => setFormData({...formData, start_date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">End Date & Time (Opt)</label>
                    <input 
                      type="datetime-local" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#D4AF37] outline-none font-bold text-[#3E2723] transition-all"
                      value={formData.end_date}
                      onChange={(e) => setFormData({...formData, end_date: e.target.value})}
                    />
                  </div>
                </div>

                <ThemeButton 
                  type="submit" 
                  disabled={submitting}
                  className="w-full py-5 text-lg mt-8 shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center gap-2"
                >
                  {submitting ? 'Saving...' : isEditMode ? 'Update Coupon' : 'Create Coupon Now'}
                </ThemeButton>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {couponToDelete && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#3E2723]/60 backdrop-blur-sm"
              onClick={() => setCouponToDelete(null)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2rem] p-10 max-w-sm w-full relative z-10 text-center shadow-2xl border border-gray-100 font-outfit"
            >
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-100">
                <Trash2 size={32} />
              </div>
              <h3 className="text-2xl font-black text-[#3E2723] mb-2 tracking-tight">Delete Coupon?</h3>
              <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                Are you sure you want to permanently delete the coupon <span className="font-bold text-red-600">"{couponToDelete.code}"</span>? This action cannot be undone.
              </p>
              <div className="flex gap-4">
                <button 
                  type="button"
                  onClick={() => setCouponToDelete(null)} 
                  className="flex-1 py-3.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold rounded-xl transition-colors text-sm uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button 
                  type="button"
                  onClick={confirmDeleteCoupon} 
                  className="flex-1 py-3.5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-all shadow-md shadow-red-500/10 text-sm uppercase tracking-wider"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminCoupons;
