import React, { useState, useEffect } from 'react';
import { Plus, MapPin, Trash2, X, Loader2, Building, Phone, Navigation } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import api from '../../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';

const AdminAddress = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [addressToDelete, setAddressToDelete] = useState(null);
  const [isFetchingPincode, setIsFetchingPincode] = useState(false);
  
  const initialFormState = {
    name: '',
    phone_number: '',
    house_number: '',
    street: '',
    landmark: '',
    village: '',
    mandal: '',
    dist: '',
    state: '',
    pincode: ''
  };
  
  const [selectedAddressForDetails, setSelectedAddressForDetails] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState(initialFormState);

  const openDetails = (addr) => {
    setSelectedAddressForDetails(addr);
    setIsDetailsModalOpen(true);
  };

  useEffect(() => {
    const fetchAddresses = async () => {
      /* console.log("Current Logged-in Admin User Object:", user) */;
      
      if (!user?._id) {
        /* console.log("No user._id found. Cannot fetch addresses.") */;
        return;
      }
      
      try {
        setLoading(true);
        /* console.log(`Fetching addresses for Admin ID: ${user._id}`) */;
        const response = await api.get(`/admin_address/admin/${user._id}/addresses`);
        /* console.log("Fetch Addresses API Response:", response) */;
        
        if (response.status === 'success') {
          setAddresses(response.data || []);
        }
      } catch (error) {
        showToast(error.message || 'Failed to fetch addresses', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchAddresses();
  }, [user, showToast]);

  useEffect(() => {
    /* console.log("Current Addresses State updated:", addresses) */;
  }, [addresses]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePincodeChange = async (e) => {
    const pin = e.target.value.replace(/\D/g, '').slice(0, 6);
    setFormData(prev => ({ ...prev, pincode: pin }));

    if (pin.length === 6) {
      setIsFetchingPincode(true);
      try {
        const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
        const data = await response.json();
        
        if (data && data[0] && data[0].Status === 'Success') {
          const postOffice = data[0].PostOffice[0];
          setFormData(prev => ({
            ...prev,
            mandal: postOffice.Block || prev.mandal,
            dist: postOffice.District || prev.dist,
            state: postOffice.State || prev.state
          }));
          showToast('Pincode details auto-filled successfully!', 'success');
        } else {
          showToast('Invalid Pincode or details not found', 'error');
        }
      } catch (error) {
        console.error("Error fetching pincode details:", error);
        showToast('Error fetching pincode details', 'error');
      } finally {
        setIsFetchingPincode(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    /* console.log("Submitting new address with Admin ID:", user?._id) */;
    /* console.log("Form Data:", formData) */;
    
    if (!user?._id) return;

    try {
      setSubmitting(true);
      const response = await api.post(`/admin_address/admin/${user._id}/add-address`, formData);
      /* console.log("Add Address API Response:", response) */;
      
      if (response.status === 'success') {
        showToast('Address added successfully', 'success');
        setAddresses(response.data);
        setIsModalOpen(false);
        setFormData(initialFormState);
      }
    } catch (error) {
      showToast(error.message || 'Failed to add address', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const initiateDelete = (e, address) => {
    e.stopPropagation();
    setAddressToDelete(address);
  };

  const confirmDeleteAddress = async () => {
    if (!addressToDelete || !user?._id) return;
    const addressId = addressToDelete.address_id;
    /* console.log(`Deleting address ${addressId} for Admin ID:`, user?._id) */;

    try {
      const response = await api.delete(`/admin_address/admin/${user._id}/delete-address/${addressId}`);
      /* console.log("Delete Address API Response:", response) */;
      
      if (response.status === 'success') {
        showToast('Address deleted successfully', 'success');
        setAddresses(response.data);
      }
    } catch (error) {
      showToast(error.message || 'Failed to delete address', 'error');
    } finally {
      setAddressToDelete(null);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-gray-500 font-medium">Loading addresses...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <MapPin className="text-primary" />
            Address Management
          </h2>
          <p className="text-gray-500 mt-1">Manage your administrative shipping and billing addresses.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg shadow-primary/20"
        >
          <Plus size={20} />
          Add New Address
        </button>
      </div>

      {/* Address Grid */}
      {addresses.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
            <Building size={32} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">No Addresses Found</h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            You haven't added any administrative addresses yet. Add one now to use for official purposes.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors"
          >
            <Plus size={20} />
            Add Your First Address
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {addresses.map((addr) => (
            <div 
              key={addr.address_id} 
              onClick={() => openDetails(addr)}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col group relative overflow-hidden cursor-pointer hover:shadow-md hover:border-primary/20 transition-all"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-800 uppercase tracking-wide">{addr.name}</h3>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                    <Phone size={14} />
                    {addr.phone_number}
                  </div>
                </div>
                <button
                  onClick={(e) => initiateDelete(e, addr)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                  title="Delete Address"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="flex-1 space-y-1 text-gray-600 text-sm">
                <p className="flex items-start gap-2">
                  <Navigation size={14} className="mt-1 shrink-0 text-gray-400" />
                  <span className="truncate">
                    {addr.house_number}, {addr.street}<br/>
                    {addr.village}, {addr.mandal}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Address Details Modal */}
      <AnimatePresence>
        {isDetailsModalOpen && selectedAddressForDetails && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsDetailsModalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-[2rem] w-full max-w-lg relative z-10 shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
            >
              <div className="bg-primary p-8 text-white relative">
                <button
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors text-white"
                >
                  <X size={20} />
                </button>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                  <MapPin size={32} />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight">{selectedAddressForDetails.name}</h3>
                <p className="opacity-80 font-bold flex items-center gap-2 mt-1">
                  <Phone size={16} /> {selectedAddressForDetails.phone_number}
                </p>
              </div>

              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">House / Street</p>
                    <p className="font-bold text-[#3E2723]">{selectedAddressForDetails.house_number}, {selectedAddressForDetails.street}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Landmark</p>
                    <p className="font-bold text-[#3E2723]">{selectedAddressForDetails.landmark || 'None'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Village & Mandal</p>
                    <p className="font-bold text-[#3E2723]">{selectedAddressForDetails.village}, {selectedAddressForDetails.mandal}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">District & State</p>
                    <p className="font-bold text-[#3E2723]">{selectedAddressForDetails.dist} Dist, {selectedAddressForDetails.state}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pincode</p>
                    <p className="text-xl font-black text-primary">{selectedAddressForDetails.pincode}</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="w-full py-4 bg-gray-50 text-[#3E2723] font-black rounded-2xl hover:bg-gray-100 transition-colors uppercase tracking-widest text-xs"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Address Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-[2rem] w-full max-w-3xl relative z-10 shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]"
            >
              <div className="flex justify-between items-center p-6 border-b border-gray-100 shrink-0">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <MapPin className="text-primary" />
                  Add New Address
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto">
                <form id="address-form" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Full Name *</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 focus:bg-white" placeholder="Contact Person Name" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Phone Number *</label>
                    <input required type="tel" name="phone_number" value={formData.phone_number} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 focus:bg-white" placeholder="10-digit number" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">House / Flat Number *</label>
                    <input required type="text" name="house_number" value={formData.house_number} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 focus:bg-white" placeholder="e.g., 1-23/A" />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Street Name / Area *</label>
                    <input required type="text" name="street" value={formData.street} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 focus:bg-white" placeholder="Street details" />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Landmark (Optional)</label>
                    <input type="text" name="landmark" value={formData.landmark} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 focus:bg-white" placeholder="Near by hospital, temple, etc." />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xl font-bold text-gray-700 flex justify-between">
                      Pincode *
                      {isFetchingPincode && <span className="text-xs text-primary animate-pulse">Fetching...</span>}
                    </label>
                    <input required type="text" maxLength="6" name="pincode" value={formData.pincode} onChange={handlePincodeChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 focus:bg-white" placeholder="6-digit pincode" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Village / City *</label>
                    <input required type="text" name="village" value={formData.village} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 focus:bg-white" placeholder="Village or City" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Mandal *</label>
                    <input required type="text" name="mandal" value={formData.mandal} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 focus:bg-white" placeholder="Mandal name" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">District *</label>
                    <input required type="text" name="dist" value={formData.dist} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 focus:bg-white" placeholder="District name" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">State *</label>
                    <input required type="text" name="state" value={formData.state} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 focus:bg-white" placeholder="State" />
                  </div>

                  
                </form>
              </div>

              <div className="p-6 border-t border-gray-100 shrink-0 flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-3 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="address-form"
                  disabled={submitting}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-primary hover:bg-primary/90 transition-all shadow-md disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" /> Saving...
                    </>
                  ) : (
                    'Save Address'
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      {addressToDelete && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setAddressToDelete(null)}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="bg-white rounded-[2rem] p-10 max-w-sm w-full relative z-10 text-center shadow-2xl border border-gray-100 font-outfit"
          >
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-100">
              <Trash2 size={32} />
            </div>
            <h3 className="text-2xl font-black text-[#3E2723] mb-2 tracking-tight">Delete Address?</h3>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
              Are you sure you want to delete the address for <span className="font-bold text-gray-700">"{addressToDelete.name}"</span>? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button 
                type="button"
                onClick={() => setAddressToDelete(null)} 
                className="flex-1 py-3.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold rounded-xl transition-colors text-sm uppercase tracking-wider"
              >
                Cancel
              </button>
              <button 
                type="button"
                onClick={confirmDeleteAddress} 
                className="flex-1 py-3.5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-all shadow-md shadow-red-500/10 text-sm uppercase tracking-wider"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default AdminAddress;
