import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X, Loader2, FileText, CheckCircle2, Printer, Check, ArrowLeft } from 'lucide-react';
import api from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

const ShipmentPreparationModal = ({ isOpen, onClose, selectedOrderIds, onShipmentComplete }) => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [step, setStep] = useState(1); // 1: Select Address, 2: Preview & Confirm
  const [addresses, setAddresses] = useState([]);
  const [loadingAddresses, setLoadingAddresses] = useState(true);
  const [selectedAddress, setSelectedAddress] = useState(null);

  const [fullOrders, setFullOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmState, setConfirmState] = useState({ isOpen: false, step: 1 });

  // Fetch admin addresses on open
  useEffect(() => {
    if (isOpen && user?._id && step === 1) {
      fetchAdminAddresses();
    }
  }, [isOpen, user?._id, step]);

  const fetchAdminAddresses = async () => {
    setLoadingAddresses(true);
    try {
      const response = await api.get(`/admin_address/admin/${user._id}/addresses`);
      if (response && response.status === 'success') {
        setAddresses(response.data || []);
      }
    } catch (error) {
      console.error("Error fetching admin addresses:", error);
      showToast(error.message || "Failed to fetch addresses", "error");
    } finally {
      setLoadingAddresses(false);
    }
  };

  const fetchDetailedOrders = async () => {
    setLoadingOrders(true);
    setStep(2);
    try {
      const promises = selectedOrderIds.map(id => api.get(`/admin/order_details/${id}`));
      const results = await Promise.all(promises);
      const ordersData = results.map(r => r.data).filter(Boolean);
      setFullOrders(ordersData);
    } catch (error) {
      console.error("Error fetching detailed orders:", error);
      showToast("Failed to fetch order details for labels", "error");
      setStep(1);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleNext = () => {
    if (!selectedAddress) {
      showToast("Please select a From Address", "error");
      return;
    }
    fetchDetailedOrders();
  };

  // decoupled print: Just triggers browser print dialog, no API call
  const handlePrintOnly = () => {
    window.print();
  };

  // decoupled status update: Only updates backend status
  const executeDispatch = async () => {
    try {
      setSubmitting(true);
      const response = await api.put('/admin/bulk-ship', {
        order_ids: selectedOrderIds
      });

      if (response && response.status === 'success') {
        showToast(response.message || "Orders marked as Shipped", "success");
        onShipmentComplete();
      }
    } catch (error) {
      console.error("Bulk ship error:", error);
      showToast(error.message || "Failed to update order status", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateStatusOnly = () => {
    setConfirmState({ isOpen: true, step: 1 });
  };

  const handlePrintConfirm = () => {
    const oldTitle = document.title;
    const dateStr = new Date().toLocaleDateString('en-GB').replace(/\//g, '-');
    document.title = `Shipment_Labels_${dateStr}`;
    
    window.print();
    
    document.title = oldTitle;

    setTimeout(() => {
      setConfirmState({ isOpen: true, step: 2 });
    }, 500);
  };

  const handleFinalDispatchConfirm = () => {
    setConfirmState({ isOpen: false, step: 1 });
    executeDispatch();
  };

  const cancelConfirm = () => {
    setConfirmState({ isOpen: false, step: 1 });
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm print:hidden">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
            <div>
              <h2 className="text-2xl font-black text-[#3E2723]">Shipment Preparation</h2>
              <p className="text-sm font-bold text-gray-500 mt-1">
                {step === 1 ? 'Step 1: Select From Address' : 'Step 2: Preview & Process'}
              </p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
              <X size={24} className="text-gray-500" />
            </button>
          </div>

          {/* Content Body */}
          <div className="p-6 overflow-y-auto flex-1">
            {step === 1 && (
              <div className="space-y-6">
                {loadingAddresses ? (
                  <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 size={40} className="animate-spin text-[#D4AF37] mb-4" />
                    <p className="font-bold text-gray-500">Fetching Addresses...</p>
                  </div>
                ) : addresses.length === 0 ? (
                  <div className="text-center py-20">
                    <MapPin size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="font-bold text-gray-500">No Admin Addresses Found.</p>
                    <p className="text-sm text-gray-400">Please add an address in the Address page first.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addresses.map((addr) => (
                      <div
                        key={addr.address_id}
                        onClick={() => setSelectedAddress(addr)}
                        className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${selectedAddress?.address_id === addr.address_id ? 'border-[#D4AF37] bg-[#D4AF37]/5 shadow-md' : 'border-gray-100 hover:border-gray-200'}`}
                      >
                        <h3 className="font-black text-lg text-[#3E2723] uppercase">{addr.name}</h3>
                        <p className="text-sm font-bold text-gray-500 mt-2">
                          {addr.house_number}, {addr.street}<br />
                          {addr.village}, {addr.mandal}<br />
                          {addr.dist} Dist, {addr.state} - {addr.pincode}
                        </p>
                        <p className="text-sm font-bold text-gray-600 mt-2 flex items-center gap-2">
                          Phone: {addr.phone_number}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 text-center">
                {loadingOrders ? (
                  <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 size={40} className="animate-spin text-[#D4AF37] mb-4" />
                    <p className="font-bold text-gray-500">Generating Labels for {selectedOrderIds.length} orders...</p>
                  </div>
                ) : (
                  <div className="py-10 flex flex-col items-center">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-100">
                      <FileText size={40} />
                    </div>
                    <h3 className="text-2xl font-black text-[#3E2723] mb-2">Labels Ready!</h3>
                    <p className="text-gray-500 font-medium max-w-md mx-auto">
                      Decoupled Process: You can Download/Print labels multiple times as a preview.
                      Only click "Move to Dispatch" after you are done.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 w-full max-w-xs">
                      <button
                        onClick={handlePrintOnly}
                        className="flex items-center justify-center gap-3 py-4 bg-[#D4AF37] text-[#3E2723] rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-[#D4AF37]/20 hover:scale-[1.02] active:scale-95 transition-all"
                      >
                        <Printer size={20} />
                        Download / Print PDF
                      </button>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">This button only downloads/prints (No status change)</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex flex-col md:flex-row justify-between gap-4 shrink-0">
            <button
              onClick={step === 2 ? () => setStep(1) : onClose}
              className="px-6 py-4 rounded-2xl font-black text-sm text-gray-500 bg-white border border-gray-200 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
              disabled={loadingOrders || submitting}
            >
              {step === 2 ? <><ArrowLeft size={18} /> Back</> : 'Cancel'}
            </button>

            {step === 1 ? (
              <button
                onClick={handleNext}
                disabled={!selectedAddress || loadingAddresses}
                className="bg-[#3E2723] text-[#D4AF37] px-12 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleUpdateStatusOnly}
                disabled={loadingOrders || submitting}
                className="bg-emerald-600 text-white px-12 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {submitting ? <Loader2 className="animate-spin" size={20} /> : <Check size={20} />}
                Confirm & Move to Dispatch
              </button>
            )}
          </div>

          {/* Custom Confirmation Popup */}
          <AnimatePresence>
            {confirmState.isOpen && (
              <div className="absolute inset-0 z-[200] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm rounded-3xl">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  className="bg-white rounded-3xl p-8 max-w-md w-full shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)] flex flex-col items-center text-center border border-gray-100"
                >
                  {confirmState.step === 1 ? (
                    <>
                      <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                        <Printer size={32} />
                      </div>
                      <h3 className="text-2xl font-black text-[#3E2723] mb-2">Download Labels</h3>
                      <p className="text-gray-500 font-medium mb-8">
                        You are about to generate PDF labels for these orders. Please save/print the PDF when prompted.
                      </p>
                      <div className="flex w-full gap-4">
                        <button 
                          onClick={cancelConfirm}
                          className="flex-1 py-4 rounded-2xl font-black text-gray-500 bg-gray-50 hover:bg-gray-100 transition-all border border-gray-200"
                        >
                          Cancel
                        </button>
                        <button 
                          onClick={handlePrintConfirm}
                          className="flex-1 py-4 rounded-2xl font-black text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                        >
                          Continue
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle2 size={32} />
                      </div>
                      <h3 className="text-2xl font-black text-[#3E2723] mb-2">Did it Download?</h3>
                      <p className="text-gray-500 font-medium mb-8">
                        Did you successfully save or print the PDF labels? Click "Confirm Dispatch" to mark these orders as Shipped.
                      </p>
                      <div className="flex w-full gap-4">
                        <button 
                          onClick={cancelConfirm}
                          className="flex-1 py-4 rounded-2xl font-black text-red-500 bg-red-50 hover:bg-red-100 border border-red-100 transition-all text-sm"
                        >
                          No, Cancel
                        </button>
                        <button 
                          onClick={handleFinalDispatchConfirm}
                          className="flex-1 py-4 rounded-2xl font-black text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all text-sm flex items-center justify-center gap-2"
                        >
                          <Check size={18} />
                          Confirm Dispatch
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ==================================================== */}
      {/* XEROX PRINT CODE: This block controls the layout and font sizes when printing or downloading the PDF labels. */}
      {/* ==================================================== */}
      {/* --- PRINT ONLY SECTION --- */}
      {step === 2 && !loadingOrders && fullOrders.length > 0 && selectedAddress && (
        <div id="print-root" className="hidden print:block print:bg-white print:w-[297mm] print:h-[210mm] print:mx-auto">
          {Array.from({ length: Math.ceil(fullOrders.length / 2) }).map((_, pageIdx) => (
            <div key={pageIdx} className="print:break-after-page w-[297mm] h-[210mm] flex relative border-[1px] border-black box-border overflow-hidden">
              <div className="absolute left-1/2 top-0 bottom-0 border-l-[1px] border-dashed border-black z-10">
                <div className="absolute -top-1 -left-[10px] text-xs">✂️</div>
                <div className="absolute -bottom-1 -left-[10px] text-xs rotate-180">✂️</div>
              </div>

              {[0, 1].map((offset) => {
                const orderData = fullOrders[pageIdx * 2 + offset];
                if (!orderData) return <div key={offset} className="w-1/2 h-full"></div>;

                const shipAddr = orderData.shipping_address || {};
                const items = orderData.items || [];

                return (
                  <div key={orderData.order_id} className="w-1/2 h-full box-border p-6 flex flex-col">
                    <div className="text-center mb-4">
                      <div className="border-t-[4px] border-b-[1px] border-black py-1">
                        <h1 className="text-3xl font-black uppercase tracking-tight leading-none">NAKIREDDY BROTHERS</h1>
                        <p className="text-xs font-bold mt-1 tracking-widest">PREMIUM QUALITY PRODUCTS</p>
                      </div>
                      <div className="border-b-[4px] border-black mt-[1px]"></div>
                    </div>

                    {/* Xerox size increased from text-[13px] to text-[16px] for better printing visibility */}
                    <div className="flex gap-4 mb-4 text-[16px]">
                      <div className="flex-1 border-r border-gray-300 pr-2">
                        <h3 className="font-black mb-1 text-gray-500 text-xs tracking-wider">TO:</h3>
                        <p className="font-black text-base uppercase leading-tight">{shipAddr.name || orderData.customer?.full_name}</p>
                        <div className="font-medium space-y-0.5 mt-1 leading-normal">
                          <p>{shipAddr.house_number && `H.No: ${shipAddr.house_number}, `}{shipAddr.street}</p>
                          <p>{shipAddr.landmark && `Near ${shipAddr.landmark}`}</p>
                          <p>{shipAddr.village && `${shipAddr.village}, `}{shipAddr.mandal && `${shipAddr.mandal} Mandal`}</p>
                          <p>{shipAddr.dist && `${shipAddr.dist} Dist, `}{shipAddr.state && `${shipAddr.state}`}</p>
                          <p className="font-black">PIN: {shipAddr.pincode}</p>
                          <p className="font-bold">Ph: {shipAddr.phone || orderData.customer?.phone}</p>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-black mb-1 text-gray-500 text-xs tracking-wider">FROM:</h3>
                        <p className="font-black text-base leading-tight">{selectedAddress.name}</p>
                        <div className="font-medium space-y-0.5 mt-1 leading-normal">
                          <p>{selectedAddress.house_number}, {selectedAddress.street}</p>
                          <p>{selectedAddress.landmark ? `Near ${selectedAddress.landmark}, ` : ''}</p>
                          <p>{selectedAddress.village}, {selectedAddress.mandal}</p>
                          <p>{selectedAddress.dist} Dist, {selectedAddress.state} - {selectedAddress.pincode}</p>
                          <p className="font-bold">Ph: {selectedAddress.phone_number}</p>
                        </div>
                      </div>
                    </div>

                    {/* Xerox table size increased from text-[10px] to text-[12px] for clear item auditing */}
                    <div className="mb-2">
                      <table className="w-full text-left border-collapse border border-black text-[12px]">
                        <thead>
                          <tr>
                            <th colSpan="3" className="bg-black text-white text-[12px] font-black px-3 py-2 uppercase text-center border-b border-black">
                              ORDER DETAILS (ID: {orderData.order_id})
                            </th>
                          </tr>
                          <tr className="bg-gray-100 font-black uppercase border-b border-black">
                            <th className="p-2 border-r border-black text-center">PRODUCT NAME</th>
                            <th className="p-2 border-r border-black text-center w-12">QTY</th>
                            <th className="p-2 text-center w-24">PRICE</th>
                          </tr>
                        </thead>
                        <tbody className="font-bold">
                          {items.map((item, idx) => (
                            <tr key={idx} className="border-b border-black/10">
                              <td className="p-2 border-r border-black">{item.product_name} ({item.weight_variant})</td>
                              <td className="p-2 border-r border-black text-center">{item.quantity}</td>
                              <td className="p-2 text-center">Rs. {item.unit_price}</td>
                            </tr>
                          ))}
                          <tr className="border-t-[1.5px] border-black font-black uppercase text-sm">
                            <td colSpan="2" className="p-2 border-r border-black text-right bg-gray-50">TOTAL AMOUNT:</td>
                            <td className="p-2 text-center bg-gray-50">Rs. {orderData.total_amount}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="flex justify-end mt-2">
                      <div className="border-2 border-black px-6 py-1.5 font-black uppercase tracking-tight text-sm">
                        PREPAID ORDER
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default ShipmentPreparationModal;
