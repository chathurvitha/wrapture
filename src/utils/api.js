// API utility functions for Wrapture backend integration

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Generic API call function
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
};

// Packaging recommendation API
export const recommendPackaging = async (productData) => {
  return apiCall('/recommend-packaging', {
    method: 'POST',
    body: JSON.stringify(productData),
  });
};

// Vision scanning API
export const scanProduct = async (imageData) => {
  const formData = new FormData();
  formData.append('image', imageData);
  
  return apiCall('/scan-product', {
    method: 'POST',
    body: formData,
    headers: {}, // Let browser set Content-Type for FormData
  });
};

// Chatbot API
export const sendChatMessage = async (message, conversationId = null) => {
  return apiCall('/chatbot', {
    method: 'POST',
    body: JSON.stringify({ message, conversationId }),
  });
};

// Reverse logistics API
export const findRecyclingCenters = async (location) => {
  return apiCall(`/find-recycling?location=${encodeURIComponent(location)}`);
};

// Dashboard data API
export const getDashboardData = async (userId) => {
  return apiCall(`/get-dashboard/${userId}`);
};

// Review analysis API
export const analyzeReviews = async (reviewData) => {
  return apiCall('/review-analysis', {
    method: 'POST',
    body: JSON.stringify(reviewData),
  });
};

// Admin APIs
export const getAdminStats = async (dateRange = 'last30days') => {
  return apiCall(`/admin/stats?range=${dateRange}`);
};

export const getSellerPerformance = async () => {
  return apiCall('/admin/sellers');
};

export const getPackagingDecisions = async (filters = {}) => {
  const queryParams = new URLSearchParams(filters).toString();
  return apiCall(`/admin/decisions?${queryParams}`);
};

// Mock data functions (for development)
export const mockApiCall = (data, delay = 1000) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};

export default {
  recommendPackaging,
  scanProduct,
  sendChatMessage,
  findRecyclingCenters,
  getDashboardData,
  analyzeReviews,
  getAdminStats,
  getSellerPerformance,
  getPackagingDecisions,
  mockApiCall,
};