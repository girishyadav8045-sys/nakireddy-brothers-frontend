import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';
import { googleLogout } from '@react-oauth/google';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('halwa_user');
    if (savedUser && savedUser !== 'undefined') {
      try {
        const parsedUser = JSON.parse(savedUser);
        // Security check for legacy IDs - only for 'user' role
        if (parsedUser.role === 'user' && parsedUser._id && parsedUser._id.includes('@')) {
          sessionStorage.removeItem('halwa_user');
          sessionStorage.removeItem('halwa_customer_id');
          return null;
        }
        return parsedUser;
      } catch (error) {
        console.error('Error parsing saved user:', error);
        return null;
      }
    }
    return null;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalType, setAuthModalType] = useState('login'); // 'login', 'signup', 'loginRequired'

  useEffect(() => {
    // If we have a user but no separate customer_id in storage, sync it
    if (user && user._id) {
      sessionStorage.setItem('halwa_customer_id', user._id);
    }
  }, [user]);

  const syncUserDetails = async (id) => {
    // This could be used to fetch fresh details if only ID is available
    if (!user) {
      setUser({ _id: id, role: 'user' });
    }
  };

  const login = async (identifier, password) => {
    try {
      const response = await api.post('/customers/login', { identifier });
      /* console.log("Customer Login API Response:", response) */;

      if (response.message === "Login successful") {
        const details = response.customer_details;
        const customerId = details.customer_id || details.id || details._id;
        
        if (!customerId) {
          throw new Error("No customer ID returned from server");
        }

        const userData = {
          _id: customerId,
          firstName: details.first_name,
          lastName: details.last_name,
          email: details.email,
          phone: details.phone_number,
          role: 'user',
          token: 'external-token-' + customerId
        };
        setUser(userData);
        sessionStorage.setItem('halwa_user', JSON.stringify(userData));
        sessionStorage.setItem('halwa_customer_id', customerId);
        setIsAuthModalOpen(false);
        return { success: true, user: userData };
      }
    } catch (error) {
      return { success: false, message: error.message || 'Account not found' };
    }
  };

  const signup = async (firstName, lastName, email, password, phone) => {
    // Validate phone number: Must be exactly 10 digits
    if (!/^\d{10}$/.test(phone)) {
      return { success: false, message: 'Invalid Phone: Please enter exactly 10 digits.' };
    }

    try {
      // Map our frontend fields to the friend's backend fields (first_name, last_name, etc.)
      const response = await api.post('/customers/add-customer', {
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone_number: phone
      });

      if (response.message === "Customer saved successfully") {
        // Since the new backend might not return a full user object yet, 
        // we create a temporary one for the frontend to stay logged in.
        const userData = {
          _id: response.customer_id,
          firstName,
          lastName,
          email,
          phone,
          role: 'user', // Default role
          token: 'external-token-' + response.customer_id // Placeholder token
        };
        setUser(userData);
        sessionStorage.setItem('halwa_user', JSON.stringify(userData));
        sessionStorage.setItem('halwa_customer_id', response.customer_id);
        setIsAuthModalOpen(false);
        return { success: true, user: userData };
      }
    } catch (error) {
      return { success: false, message: error.message || 'Signup failed on new server' };
    }
  };

  const adminLogin = async (identifier, password) => {
    try {
      const response = await api.post('/admin/login', { identifier, password });
      /* console.log("Admin Login API Response:", response) */;

      const isSuccess = response.message?.toLowerCase().includes("success") || 
                        response.message?.toLowerCase().includes("welcome") || 
                        response.token;

      if (isSuccess) {
        const details = response.admin_profile || response.admin_details || response.details || response || {};
        const firstName = details.first_name || details.firstName || (details.name && details.name.split(' ')[0]) || 'Admin';
        const lastName = details.last_name || details.lastName || (details.name && details.name.split(' ').slice(1).join(' ')) || '';
        const fullName = details.full_name || details.fullName || details.name || `${firstName} ${lastName}`.trim();

        const userData = {
          _id: details.admin_id || details.id || details._id || identifier,
          firstName,
          lastName,
          name: fullName,
          email: details.email || details.email_address || details.emailAddress || (identifier.includes('@') ? identifier : ''),
          phone: details.phone || details.phone_number || details.phoneNumber || details.mobile || (!identifier.includes('@') ? identifier : ''),
          role: 'admin',
          token: response.token || 'admin-token-' + identifier
        };
        setUser(userData);
        sessionStorage.setItem('halwa_user', JSON.stringify(userData));
        return { success: true, user: userData };
      } else {
        return { success: false, message: response.message || 'Login failed' };
      }
    } catch (error) {
      return { success: false, message: error.message || 'Invalid Admin Credentials' };
    }
  };

  const loginAsAdmin = async () => {
    // Direct login for demo/testing as requested by user ("without login details direct")
    const userData = {
      _id: 'admin-id',
      firstName: 'Admin',
      lastName: 'User',
      name: 'Admin User',
      email: 'admin@gmail.com',
      phone: '9999999999',
      role: 'admin',
      token: 'admin-token-direct'
    };
    setUser(userData);
    sessionStorage.setItem('halwa_user', JSON.stringify(userData));
    return { success: true, user: userData };
  };

  const loginWithGoogle = (details, role = 'user') => {
    const customerId = details.customer_id || details.id || details._id;
    const userData = {
      _id: customerId,
      firstName: details.first_name || details.firstName || '',
      lastName: details.last_name || details.lastName || '',
      email: details.email,
      phone: details.phone_number || details.phone || '',
      role: role === 'admin' ? 'admin' : 'user',
      token: details.token || 'google-token-' + customerId
    };
    setUser(userData);
    sessionStorage.setItem('halwa_user', JSON.stringify(userData));
    sessionStorage.setItem('halwa_customer_id', customerId);
    return userData;
  };

  const logout = () => {
    googleLogout();
    setUser(null);
    sessionStorage.removeItem('halwa_user');
    sessionStorage.removeItem('halwa_customer_id');
  };

  const openAuthModal = (type = 'login') => {
    setAuthModalType(type);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      adminLogin,
      signup,
      loginAsAdmin,
      logout,
      isAuthModalOpen,
      authModalType,
      openAuthModal,
      closeAuthModal,
      loginWithGoogle
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
