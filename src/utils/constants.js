// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://os-project-server.vercel.app',
  ENDPOINTS: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    VERIFY: '/auth/verify',
  },
  TIMEOUT: 10000, // 10 seconds
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  REMEMBER_ME: 'rememberMe',
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  WELCOME: '/welcome',
  REGISTER: '/register',
};

// UI Configuration
export const UI_CONFIG = {
  TOAST_DURATION: 3000,
  LOADING_TIMEOUT: 30000,
  AUTO_LOGOUT_WARNING: 300000, // 5 minutes before token expiry
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your internet connection.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  TOKEN_EXPIRED: 'Your session has expired. Please login again.',
  UNAUTHORIZED: 'You are not authorized to access this resource.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UNKNOWN_ERROR: 'An unexpected error occurred.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful! Redirecting...',
  LOGOUT_SUCCESS: 'You have been logged out successfully.',
  REGISTRATION_SUCCESS: 'Registration successful! Please login.',
};

// Validation Rules
export const VALIDATION_RULES = {
  EMAIL: {
    REQUIRED: true,
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    MESSAGE: 'Please enter a valid email address',
  },
  PASSWORD: {
    REQUIRED: true,
    MIN_LENGTH: 6,
    MESSAGE: 'Password must be at least 6 characters long',
  },
};

// Theme Configuration
export const THEME = {
  COLORS: {
    PRIMARY: '#667eea',
    SECONDARY: '#764ba2',
    SUCCESS: '#27ae60',
    ERROR: '#e74c3c',
    WARNING: '#f39c12',
    INFO: '#3498db',
    BACKGROUND: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  BREAKPOINTS: {
    MOBILE: '768px',
    TABLET: '1024px',
    DESKTOP: '1200px',
  },
};
