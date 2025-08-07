import jwtDecode from 'jwt-decode';

// Token utilities
export const tokenUtils = {
  // Store token in localStorage
  setToken: (token) => {
    if (token) {
      localStorage.setItem('authToken', token);
    }
  },

  // Get token from localStorage
  getToken: () => {
    return localStorage.getItem('authToken');
  },

  // Remove token from localStorage
  removeToken: () => {
    localStorage.removeItem('authToken');
  },

  // Decode JWT token
  decodeToken: (token) => {
    try {
      return jwtDecode(token);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  },

  // Check if token is valid and not expired
  isTokenValid: (token) => {
    if (!token) return false;

    try {
      const decodedToken = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      
      return decodedToken.exp > currentTime;
    } catch (error) {
      return false;
    }
  },

  // Get user data from token
  getUserFromToken: (token) => {
    if (!token) return null;

    try {
      const decodedToken = jwtDecode(token);
      return decodedToken;
    } catch (error) {
      console.error('Error getting user from token:', error);
      return null;
    }
  },

  // Format token expiry time
  getTokenExpiryTime: (token) => {
    if (!token) return null;

    try {
      const decodedToken = jwtDecode(token);
      return decodedToken.exp ? new Date(decodedToken.exp * 1000) : null;
    } catch (error) {
      return null;
    }
  },

  // Get time until token expires (in minutes)
  getTimeUntilExpiry: (token) => {
    const expiryTime = tokenUtils.getTokenExpiryTime(token);
    if (!expiryTime) return null;

    const now = new Date();
    const diff = expiryTime.getTime() - now.getTime();
    
    if (diff <= 0) return 0;
    
    return Math.floor(diff / (1000 * 60)); // Return minutes
  }
};

// Local storage utilities
export const storageUtils = {
  // Set item with error handling
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error setting localStorage item:', error);
      return false;
    }
  },

  // Get item with error handling
  getItem: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error getting localStorage item:', error);
      return null;
    }
  },

  // Remove item with error handling
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing localStorage item:', error);
      return false;
    }
  },

  // Clear all localStorage
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
};

// API utilities
export const apiUtils = {
  // Handle API errors
  handleApiError: (error) => {
    if (error.response) {
      // Server responded with error
      const status = error.response.status;
      const data = error.response.data;
      
      switch (status) {
        case 401:
          return 'Invalid credentials. Please check your email and password.';
        case 403:
          return 'Access denied. You do not have permission to access this resource.';
        case 404:
          return 'The requested resource was not found.';
        case 500:
          return 'Server error. Please try again later.';
        default:
          return data?.message || `HTTP Error ${status}`;
      }
    } else if (error.request) {
      // Network error
      return 'Network error. Please check your internet connection and try again.';
    } else {
      // Other error
      return error.message || 'An unexpected error occurred.';
    }
  },

  // Get authorization header
  getAuthHeader: () => {
    const token = tokenUtils.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
};

// Validation utilities
export const validationUtils = {
  // Validate email format
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Validate password strength
  isValidPassword: (password, minLength = 6) => {
    return password && password.length >= minLength;
  },

  // Validate form data
  validateLoginForm: (formData) => {
    const errors = {};

    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!validationUtils.isValidEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (!validationUtils.isValidPassword(formData.password)) {
      errors.password = 'Password must be at least 6 characters long';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }
};
