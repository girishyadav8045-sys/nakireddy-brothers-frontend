import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';

// Storefront Components
import Navbar from './components/Navbar';
import Footer from './components/ui/Footer';
import FloatingActionButtons from './components/ui/FloatingActionButtons';
import AuthModal from './components/ui/AuthModal';
import MobileBottomNav from './components/MobileBottomNav';

// Storefront Pages
import Home from './pages/Home';
import ProductsPage from './pages/ProductsPage';
import CartPage from './components/cart/CartPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProfileDashboard from './pages/ProfileDashboard';
import CheckoutPage from './pages/CheckoutPage';
import ProductDetailsPage from './components/productdetailspage/ProductDetailsPage';
import RefundPolicyPage from './components/ui/footer/RefundPolicyPage';
import ShippingPolicyPage from './components/ui/footer/ShippingPolicyPage';
import PrivacyPolicyPage from './components/ui/footer/PrivacyPolicyPage';
import TermsAndConditionsPage from './components/ui/footer/TermsAndConditionsPage';
import NotFoundPage from './pages/NotFoundPage';
import CompleteProfilePage from './pages/CompleteProfilePage';

// Admin Components
import AdminLayout from './admin/layout/AdminLayout';
import AdminDashboard from './admin/pages/AdminDashboard';
import AdminOrders from './admin/pages/AdminOrders';
import AdminAddress from './admin/pages/AdminAddress';
import AdminCoupons from './admin/pages/AdminCoupons';
import AdminProducts from './admin/pages/AdminProducts';
import AdminCategories from './admin/pages/AdminCategories';
import AdminAccounts from './admin/pages/AdminAccounts';
import AdminLogin from './admin/pages/AdminLogin';
import { useAuth } from './contexts/AuthContext';

const StorefrontRoutes = () => {
  const location = useLocation();

  return (
    <div className="w-full min-h-screen flex flex-col bg-background text-text-primary font-outfit transition-colors duration-300">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex-1"
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/franchise" element={<ContactPage />} />
            <Route path="/franches" element={<ContactPage />} />
            <Route path="/profile" element={<ProfileDashboard />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/refund-policy" element={<RefundPolicyPage />} />
            <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-conditions" element={<TermsAndConditionsPage />} />
            <Route path="/complete-profile" element={<CompleteProfilePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
      <MobileBottomNav />
      <FloatingActionButtons />
      <AuthModal />
    </div>
  );
};

const AppContent = () => {
  const { user } = useAuth();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <Routes>
      {/* Admin Routes */}
      <Route path="/admin" element={(!user || user.role !== 'admin') ? <AdminLogin /> : <AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="address" element={<AdminAddress />} />
        <Route path="coupons" element={<AdminCoupons />} />
        <Route path="accounts" element={<AdminAccounts />} />
      </Route>

      {/* Fallback for any other admin sub-route if not logged in */}
      {!user || user.role !== 'admin' ? (
        <Route path="/admin/*" element={<AdminLogin />} />
      ) : null}

      {/* Storefront Routes */}
      <Route path="/*" element={<StorefrontRoutes />} />

    </Routes>
  );
};

import { ToastProvider } from './contexts/ToastContext';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <ToastProvider>
              <Router>
                <ScrollToTop />
                <AppContent />
              </Router>
            </ToastProvider>
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
