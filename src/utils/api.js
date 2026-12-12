import axios from 'axios';

const api = axios.create({
  // baseURL: 'https://backend.tutorwise.ai',
  baseURL: 'https://backend.tutorwise.ai',
  headers: {
    'Content-Type': 'application/json',  
  },
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(
  (config) => {
    try {
      const savedUser = sessionStorage.getItem('halwa_user');
      const user = savedUser && savedUser !== 'undefined' ? JSON.parse(savedUser) : null;
      if (user && user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    } catch (error) {
      console.error('Error parsing saved user in API interceptor:', error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add a response interceptor to handle errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.detail || error.response?.data?.message || 'Something went wrong';
    return Promise.reject({ success: false, message });
  }
);

export default api;
