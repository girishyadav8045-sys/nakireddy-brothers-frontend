import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  Search,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MoreVertical,
  Tag,
  Hash,
  Download,
  Filter,
  X,
  ChevronDown
} from 'lucide-react';
import * as XLSX from 'xlsx';
import OrderDetailsModal from '../components/OrderDetailsModal';
import ShipmentPreparationModal from '../components/ShipmentPreparationModal';
import api from '../../utils/api';
import { useToast } from '../../contexts/ToastContext';

const AdminOrders = () => {
  const { showToast } = useToast();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isShipmentModalOpen, setIsShipmentModalOpen] = useState(false);

  // New Unified Filter State
  const [activeFilter, setActiveFilter] = useState('All Orders');
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [view, setView] = useState('dashboard'); // 'dashboard' or 'history'
  const [selectedOrderIds, setSelectedOrderIds] = useState([]);

  // History Date State
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [historyFilterType, setHistoryFilterType] = useState('today');
  const [isHistoryDropdownOpen, setIsHistoryDropdownOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 10;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/admin/orders_list');
      if (response && response.status === 'success' && response.data) {
        normalizeAndSetOrders(response.data);
      }
    } catch (error) {
      console.error("Error fetching admin orders", error);
    } finally {
      setLoading(false);
    }
  };

  const normalizeAndSetOrders = (data) => {
    const normalized = data.map(o => ({
      _id: o.order_id,
      customerName: o.customer_name,
      mobileNumber: o.mobile_number,
      totalPrice: o.amount,
      status: o.status,
      numProducts: o.number_of_products,
      createdAt: o.date,
      orderItems: [], 
      shippingAddress: o.shipping_address || { fullName: o.customer_name, phone: o.mobile_number }
    }));
    setOrders(normalized);
  };

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await api.post('/admin/orders-by-date', {
        start_date: startDate,
        end_date: endDate
      });
      /* console.log("History API Response:", response) */;
      if (response && response.status === 'success' && response.data) {
        normalizeAndSetOrders(response.data);
        setCurrentPage(1);
        setView('history');
        setSelectedOrderIds([]); // Reset selection when switching views
      }
    } catch (error) {
      console.error("Error fetching order history", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelectAll = () => {
    if (selectedOrderIds.length === currentOrders.length) {
      setSelectedOrderIds([]);
    } else {
      setSelectedOrderIds(currentOrders.map(o => o._id));
    }
  };

  const toggleSelectOrder = (e, orderId) => {
    e.stopPropagation();
    if (selectedOrderIds.includes(orderId)) {
      setSelectedOrderIds(selectedOrderIds.filter(id => id !== orderId));
    } else {
      setSelectedOrderIds([...selectedOrderIds, orderId]);
    }
  };

  const handleReadyToShip = () => {
    if (selectedOrderIds.length === 0) return;
    setIsShipmentModalOpen(true);
  };

  const handleShipmentComplete = () => {
    setIsShipmentModalOpen(false);
    setSelectedOrderIds([]);
    if (view === 'history') {
      fetchHistory();
    } else {
      fetchOrders();
    }
  };

  const resetToDashboard = () => {
    setView('dashboard');
    fetchOrders();
    setSelectedOrderIds([]);
    setHistoryFilterType('today');
  };

  const handleHistoryFilterChange = (filterType) => {
    setHistoryFilterType(filterType);
    setIsHistoryDropdownOpen(false);

    if (filterType === 'all_orders') {
      resetToDashboard();
    } else if (filterType === 'today') {
      const today = new Date().toISOString().split('T')[0];
      setStartDate(today);
      setEndDate(today);
      fetchHistoryData(today, today);
    } else if (filterType === 'yesterday') {
      const yest = new Date();
      yest.setDate(yest.getDate() - 1);
      const yesterdayStr = yest.toISOString().split('T')[0];
      setStartDate(yesterdayStr);
      setEndDate(yesterdayStr);
      fetchHistoryData(yesterdayStr, yesterdayStr);
    } else if (filterType === 'this_week') {
      const today = new Date();
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay());
      const endStr = today.toISOString().split('T')[0];
      const startStr = startOfWeek.toISOString().split('T')[0];
      setStartDate(startStr);
      setEndDate(endStr);
      fetchHistoryData(startStr, endStr);
    } else if (filterType === 'this_month') {
      const today = new Date();
      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      const endStr = today.toISOString().split('T')[0];
      const startStr = startOfMonth.toISOString().split('T')[0];
      setStartDate(startStr);
      setEndDate(endStr);
      fetchHistoryData(startStr, endStr);
    }
  };

  const fetchHistoryData = async (start, end) => {
    try {
      setLoading(true);
      const response = await api.post('/admin/orders-by-date', {
        start_date: start,
        end_date: end
      });
      if (response && response.status === 'success' && response.data) {
        normalizeAndSetOrders(response.data);
        setCurrentPage(1);
        setView('history');
        setSelectedOrderIds([]);
      }
    } catch (error) {
      console.error("Error fetching order history", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const s = (status || 'Pending').toLowerCase();
    let bgClass = 'bg-gray-100 text-gray-700 border border-gray-200';
    let text = status || 'Pending';

    if (s === 'paid') {
      text = 'Paid';
      bgClass = 'bg-emerald-50 text-emerald-600 border border-emerald-500/20';
    } else if (s === 'completed' || s === 'delivered') {
      text = 'Completed';
      bgClass = 'bg-green-50 text-green-600 border border-green-500/20';
    } else if (s === 'reject' || s === 'rejected') {
      text = 'Reject';
      bgClass = 'bg-red-50 text-red-600 border border-red-500/20';
    } else if (s === 'shipped' || s === 'dispatch' || s === 'dispatched') {
      text = status === 'Dispatch' ? 'Dispatch' : 'Shipped';
      bgClass = 'bg-amber-50 text-amber-600 border border-amber-500/20';
    } else if (s === 'pending') {
      text = 'Pending';
      bgClass = 'bg-amber-50 text-amber-600 border border-amber-500/20';
    }

    return (
      <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${bgClass} shadow-sm inline-block`}>
        {text}
      </span>
    );
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const response = await api.put(`/customers/orders/${orderId}/status`, { status: newStatus });
      if (response.success) {
        setOrders(orders.map(order =>
          order._id === orderId ? { ...order, status: newStatus } : order
        ));
      }
    } catch (error) {
      console.error("Error updating order status", error);
    }
  };

  // Search Logic
  const filteredOrders = orders.filter(order => {
    const customerName = order.customerName || 'Guest';
    const orderId = order._id.toString().toUpperCase();
    const matchesSearch = customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      orderId.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch;
  });

  const filterOptions = [
    'All Orders', 'Today', 'Yesterday', 'This Week', 'This Month', 'This Year',
    'Pending', 'Dispatch', 'Delivered', 'Complete'
  ];

  // Pagination
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) pages.push(1, 2, 3, 4, '...', totalPages);
      else if (currentPage >= totalPages - 2) pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      else pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
    }
    return pages;
  };

  const handleExport = () => {
    const fileName = `Halwa_Orders_${new Date().toLocaleDateString('en-GB').replace(/\//g, '-')}.xlsx`;
    const data = filteredOrders.map((o, i) => ({
      'S.No': i + 1,
      'Order ID': o._id,
      'Customer': o.customerName,
      'Phone': o.mobileNumber,
      'Items Count': o.numProducts,
      'Total Price': o.totalPrice,
      'Status': o.status,
      'Date': o.createdAt
    }));
    /* console.log("same = " + handleExport) */;
    
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Orders");
    XLSX.writeFile(wb, fileName);
  };



  return (
    <div className="space-y-8 animate-fade-in font-outfit pb-12 px-2 md:px-0">
      {/* Top Section matching reference image */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          {view === 'history' && (
            <button 
              onClick={resetToDashboard}
              className="p-3 bg-white rounded-full shadow-sm border border-gray-100 text-[#3E2723] hover:text-[#D4AF37] transition-all"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          <div>
            <h1 className="text-3xl font-black text-[#3E2723] tracking-tight">
              {view === 'history' ? 'Order History' : 'Orders Dashboard'}
            </h1>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">
              {view === 'history' 
                ? (historyFilterType === 'today' ? 'Showing Today\'s Orders' 
                  : historyFilterType === 'yesterday' ? 'Showing Yesterday\'s Orders' 
                  : `Results for ${startDate} to ${endDate}`) 
                : 'Manage & Track all orders'}
            </p>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row flex-wrap items-start xl:items-center justify-start xl:justify-end gap-4 w-full xl:w-auto">
          
          {view === 'dashboard' ? (
            <button
              onClick={() => {
                const today = new Date().toISOString().split('T')[0];
                setStartDate(today);
                setEndDate(today);
                setHistoryFilterType('today');
                setView('history');
                fetchHistoryData(today, today);
              }}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-white text-[#3E2723] border-2 border-gray-100 hover:border-[#D4AF37] rounded-2xl font-black text-sm transition-all whitespace-nowrap shadow-sm hover:shadow-md"
            >
              <Calendar size={20} className="text-[#D4AF37]" />
              HISTORY
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
              {/* Filter Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsHistoryDropdownOpen(!isHistoryDropdownOpen)}
                  className="flex items-center justify-between gap-2 px-5 py-4 bg-white text-[#3E2723] border border-gray-200 rounded-2xl font-black text-xs uppercase tracking-widest min-w-[160px] shadow-sm hover:border-[#D4AF37] transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Filter size={14} className="text-[#D4AF37]" />
                    {historyFilterType.replace('_', ' ')}
                  </span>
                  <ChevronDown size={14} className="text-gray-400" />
                </button>

                {isHistoryDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                    {['today', 'yesterday', 'this_week', 'this_month', 'single_date', 'between_dates'].map((type) => (
                      <button
                        key={type}
                        onClick={() => handleHistoryFilterChange(type)}
                        className={`w-full text-left px-6 py-4 text-xs font-black uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-colors ${historyFilterType === type ? 'bg-[#D4AF37]/5 text-[#D4AF37]' : 'text-[#3E2723]'}`}
                      >
                        {type.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Dynamic Date Inputs */}
              {(historyFilterType === 'single_date' || historyFilterType === 'between_dates') && (
                <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex flex-col px-3">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tight">
                      {historyFilterType === 'single_date' ? 'Date' : 'Start'}
                    </span>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => {
                        setStartDate(e.target.value);
                        if (historyFilterType === 'single_date') setEndDate(e.target.value);
                      }}
                      className="bg-transparent text-xs font-bold text-[#3E2723] outline-none w-28"
                    />
                  </div>
                  
                  {historyFilterType === 'between_dates' && (
                    <>
                      <div className="w-px h-6 bg-gray-100" />
                      <div className="flex flex-col px-3">
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tight">End</span>
                        <input
                          type="date"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className="bg-transparent text-xs font-bold text-[#3E2723] outline-none w-28"
                        />
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Unified GET Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => fetchHistoryData(startDate, endDate)}
                className="bg-[#3E2723] text-[#D4AF37] px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-md hover:shadow-lg transition-all"
              >
                GET
              </motion.button>
            </div>
          )}

          {/* Single Export Button */}
          <button
            onClick={handleExport}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#3E2723] rounded-2xl font-black text-sm transition-all shadow-lg shadow-[#D4AF37]/20 hover:bg-[#B8860B] active:scale-95 whitespace-nowrap"
          >
            <Download size={20} />
            Export to Excel
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#D4AF37] transition-colors" />
        <input
          type="text"
          placeholder="Search by Customer Name or Order ID..."
          value={searchQuery}
          onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
          className="w-full pl-16 pr-6 py-5 bg-white border-none rounded-[2rem] shadow-sm focus:shadow-md outline-none font-bold text-[#3E2723]"
        />
      </div>

      {/* Orders List Table */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-8 py-6 w-12">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37] cursor-pointer"
                    checked={selectedOrderIds.length === currentOrders.length && currentOrders.length > 0}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">ID</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Date</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Customer</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Items</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Amount</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {currentOrders.map((order, index) => {
                const customerName = order.user ? `${order.user.firstName} ${order.user.lastName}` : (order.shippingAddress.fullName || 'Guest');
                const serialNum = indexOfFirstOrder + index + 1;
                const isSelected = selectedOrderIds.includes(order._id);
                return (
                  <tr 
                    key={order._id} 
                    className={`transition-colors group cursor-pointer ${isSelected ? 'bg-[#D4AF37]/10' : 'hover:bg-[#D4AF37]/5'}`} 
                    onClick={() => { 
                      /* console.log("📦 Selected Order Summary:", order) */;
                      setSelectedOrder({ ...order, id: `#${order._id}`, customer: order.customerName, date: order.createdAt, fullOrder: order }); 
                      setIsModalOpen(true); 
                    }}
                  >
                    <td className="px-8 py-6" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37] cursor-pointer"
                        checked={isSelected}
                        onChange={(e) => toggleSelectOrder(e, order._id)}
                      />
                    </td>
                    <td className="px-8 py-6 font-black text-gray-300">#{serialNum.toString().padStart(2, '0')}</td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="font-black text-[#3E2723] text-sm">
                          {new Date(order.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                        </span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase">
                          {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col max-w-[200px]">
                        <span className="font-black text-[#3E2723]">{order.customerName}</span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase truncate">{order.mobileNumber}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center font-black text-[#3E2723]">
                      <span className="bg-gray-100 px-3 py-1 rounded-full text-xs">
                        {order.numProducts} {order.numProducts === 1 ? 'Item' : 'Items'}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-center font-black text-[#3E2723]">₹{order.totalPrice.toLocaleString()}</td>
                    <td className="px-8 py-6">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="px-6 py-2.5 bg-gray-50 text-[#3E2723] font-black rounded-xl text-[10px] uppercase tracking-widest group-hover:bg-[#3E2723] group-hover:text-[#D4AF37] transition-all">Details</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Showing <span className="text-[#3E2723]">{indexOfFirstOrder + 1}-{Math.min(indexOfLastOrder, filteredOrders.length)}</span> of {filteredOrders.length} orders
          </p>
          <div className="flex items-center gap-2">
            <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="p-3 bg-white rounded-xl border border-gray-100 disabled:opacity-30 text-[#3E2723] hover:border-[#D4AF37] transition-all shadow-sm"><ChevronLeft size={18} /></button>
            {getPageNumbers().map((n, i) => n === '...' ? <span key={i} className="px-2 text-gray-300">...</span> : (
              <button key={n} onClick={() => handlePageChange(n)} className={`w-10 h-10 rounded-xl font-black text-xs transition-all ${currentPage === n ? 'bg-[#3E2723] text-[#D4AF37] shadow-lg scale-110' : 'bg-white text-[#3E2723]/60 hover:text-[#3E2723]'}`}>{n}</button>
            ))}
            <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="p-3 bg-white rounded-xl border border-gray-100 disabled:opacity-30 text-[#3E2723] hover:border-[#D4AF37] transition-all shadow-sm"><ChevronRight size={18} /></button>
          </div>
        </div>
      )}

      {selectedOrder && (
        <OrderDetailsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} order={selectedOrder} onUpdateStatus={handleUpdateStatus} />
      )}

      {/* Shipment Preparation Modal */}
      <ShipmentPreparationModal 
        isOpen={isShipmentModalOpen}
        onClose={() => setIsShipmentModalOpen(false)}
        selectedOrderIds={selectedOrderIds}
        onShipmentComplete={handleShipmentComplete}
      />

      {/* Bulk Action Button (Ready to Ship) */}
      <AnimatePresence>
        {selectedOrderIds.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4"
          >
            <div className="bg-[#3E2723] text-white p-6 rounded-[2.5rem] shadow-2xl flex items-center justify-between border border-[#D4AF37]/20">
              <div className="flex flex-col">
                <span className="text-xs font-black uppercase tracking-widest text-[#D4AF37]">{selectedOrderIds.length} Orders Selected</span>
                <span className="text-[10px] font-bold text-gray-400">Perform bulk actions</span>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedOrderIds([])}
                  className="px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleReadyToShip}
                  className="bg-[#D4AF37] text-[#3E2723] px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-[#D4AF37]/20 hover:scale-105 transition-all"
                >
                  Ready to Ship
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminOrders;
