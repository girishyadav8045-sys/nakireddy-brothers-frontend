import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { ShieldCheck, Plus, Trash2, X, Loader2, Mail, Phone, Calendar, User } from 'lucide-react';
import api from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

const AdminAccounts = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [adminToDelete, setAdminToDelete] = useState(null);

  
  const initialFormState = {
    admin_name: '',
    email: '',
    phone_number: ''
  };
  
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/admins_list');
      
      if (response && response.status === 'success') {
        setAdmins(response.data || []);
      }
    } catch (error) {
      console.error("Error fetching admins:", error);
      showToast(error.message || 'Failed to fetch admin accounts', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.admin_name || !formData.email || !formData.phone_number) {
      showToast("Please fill in all fields", "error");
      return;
    }

    try {
      setSubmitting(true);
      const response = await api.post('/admin/add_admin', formData);
      
      if (response && response.status === 'success') {
        showToast('Admin created successfully', 'success');
        setIsModalOpen(false);
        setFormData(initialFormState);
        fetchAdmins(); // Refresh list
      }
    } catch (error) {
      console.error("Error adding admin:", error);
      showToast(error.message || 'Failed to add admin account', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const initiateDeleteAdmin = (admin) => {
    // Prevent self-deletion if possible (checking against logged in email/id)
    if (user?._id === admin.admin_id || user?.email === admin.email) {
      showToast("You cannot delete your own admin account.", "error");
      return;
    }
    setAdminToDelete(admin);
  };

  const confirmDeleteAdmin = async () => {
    if (!adminToDelete) return;
    
    const adminId = adminToDelete.admin_id;
    const adminName = adminToDelete.admin_name;

    try {
      const response = await api.delete(`/admin/delete_admin/${adminId}`);
      
      if (response && response.status === 'success') {
        showToast(`Admin ${adminName} deleted successfully`, 'success');
        fetchAdmins(); // Refresh list
      }
    } catch (error) {
      console.error("Error deleting admin:", error);
      showToast(error.message || 'Failed to delete admin account', 'error');
    } finally {
      setAdminToDelete(null);
    }
  };


  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-gray-500 font-bold uppercase tracking-wider text-xs">Loading admin accounts...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 md:p-8 rounded-[2.5rem] shadow-soft border border-black/5">
        <div>
          <h2 className="text-2xl font-black text-[#3E2723] flex items-center gap-3">
            <ShieldCheck className="text-[#D4AF37]" size={28} />
            Admin Accounts
          </h2>
          <p className="text-gray-400 font-bold mt-1 text-sm">Manage administrators and their access credentials.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#3E2723] text-[#D4AF37] px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md"
        >
          <Plus size={18} />
          Add Admin
        </button>
      </div>

      {/* Admin List Grid */}
      {admins.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] p-12 text-center shadow-soft border border-black/5">
          <ShieldCheck size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-black text-gray-700 mb-2">No Admins Found</h3>
          <p className="text-gray-500 font-medium">There are no additional admin accounts registered.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {admins.map((admin) => (
            <motion.div
              key={admin.admin_id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[2rem] p-6 shadow-soft border border-black/5 hover:shadow-medium transition-all group relative overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#3E2723] to-[#D4AF37]"></div>
              
              <div className="flex justify-between items-start mb-4 mt-2">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-black text-xl border-2 border-primary/20">
                  {admin.admin_name.charAt(0).toUpperCase()}
                </div>
                <button
                  onClick={() => initiateDeleteAdmin(admin)}
                  className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  title="Delete Admin"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              
              <h3 className="text-xl font-black text-[#3E2723] mb-4 truncate">{admin.admin_name}</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 shrink-0">
                    <Mail size={14} />
                  </div>
                  <span className="text-gray-600 font-bold truncate">{admin.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 shrink-0">
                    <Phone size={14} />
                  </div>
                  <span className="text-gray-600 font-bold">{admin.phone_number}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 shrink-0">
                    <Calendar size={14} />
                  </div>
                  <span className="text-gray-500 font-bold text-xs uppercase tracking-wider">
                    {admin.created_at || 'Unknown Date'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add Admin Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => !submitting && setIsModalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-lg relative z-10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
                <h3 className="text-xl font-black text-[#3E2723] flex items-center gap-2">
                  <ShieldCheck className="text-[#D4AF37]" size={24} />
                  Add New Admin
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  disabled={submitting}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full transition-colors disabled:opacity-50"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-8 overflow-y-auto">
                <form id="admin-form" onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-500">Admin Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User size={18} className="text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="admin_name"
                        value={formData.admin_name}
                        onChange={handleChange}
                        required
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all font-bold text-gray-700 outline-none"
                        placeholder="E.g. Rajesh Kumar"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-500">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail size={18} className="text-gray-400" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all font-bold text-gray-700 outline-none"
                        placeholder="admin@nakireddys.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-500">Phone Number</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Phone size={18} className="text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleChange}
                        required
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all font-bold text-gray-700 outline-none"
                        placeholder="Enter 10-digit number"
                      />
                    </div>
                  </div>


                </form>
              </div>

              {/* Modal Footer */}
              <div className="px-8 py-6 border-t border-gray-100 bg-gray-50/50 flex justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  disabled={submitting}
                  className="px-6 py-3.5 text-gray-500 font-black text-xs uppercase tracking-widest hover:bg-gray-200 rounded-xl transition-all disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="admin-form"
                  disabled={submitting}
                  className="flex items-center gap-2 bg-[#3E2723] text-[#D4AF37] px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md disabled:opacity-50"
                >
                  {submitting ? (
                    <><Loader2 size={16} className="animate-spin" /> Creating...</>
                  ) : (
                    'Create Admin'
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {adminToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setAdminToDelete(null)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-md relative z-10 shadow-2xl overflow-hidden p-8 text-center"
            >
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trash2 size={32} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-black text-[#3E2723] mb-2">Delete Admin Account?</h3>
              <p className="text-gray-500 font-medium mb-8">
                Are you sure you want to permanently delete <strong>{adminToDelete.admin_name}</strong>'s account? This action cannot be undone and they will immediately lose access to the admin panel.
              </p>
              
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setAdminToDelete(null)}
                  className="px-6 py-3 text-gray-500 font-black text-xs uppercase tracking-widest hover:bg-gray-100 rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDeleteAdmin}
                  className="px-6 py-3 bg-red-500 text-white font-black text-xs uppercase tracking-widest hover:bg-red-600 rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  Yes, Delete Account
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


    </div>
  );
};

export default AdminAccounts;
