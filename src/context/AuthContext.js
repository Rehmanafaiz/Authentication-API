import React, { createContext, useContext, useReducer, useEffect } from 'react';
import jwtDecode from 'jwt-decode';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
      return { ...state, loading: false, user: action.payload, error: null };
    case 'LOGIN_FAILURE':
      return { ...state, loading: false, user: null, error: action.payload };
    case 'LOGOUT':
      return { ...state, user: null, error: null };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    loading: false,
    error: null
  });

  // Check for existing token on app load
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        
        // Check if token is expired
        const currentTime = Date.now() / 1000;
        if (decodedToken.exp < currentTime) {
          localStorage.removeItem('authToken');
        } else {
          dispatch({ type: 'LOGIN_SUCCESS', payload: decodedToken });
        }
      } catch (error) {
        localStorage.removeItem('authToken');
      }
    }
  }, []);

  const login = async (credentials) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      // API call to external authentication server
      const response = await fetch('https://os-project-server.vercel.app/auth/existinguser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle specific error cases
        let errorMessage = 'Login failed';
        
        if (response.status === 401) {
          errorMessage = 'Invalid email or password. Please check your credentials and try again.';
        } else if (response.status === 404) {
          errorMessage = 'User not found. Please check your email address.';
        } else if (response.status === 429) {
          errorMessage = 'Too many login attempts. Please try again later.';
        } else if (response.status >= 500) {
          errorMessage = 'Server error. Please try again later.';
        } else if (data.message) {
          errorMessage = data.message;
        }
        
        // Demo Mode: If API fails, allow demo credentials
        if (credentials.email === 'demo@test.com' && credentials.password === 'demo123') {
          const demoToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMyIsImVtYWlsIjoiZGVtb0B0ZXN0LmNvbSIsInVzZXJuYW1lIjoiZGVtb3VzZXIiLCJuYW1lIjoiRGVtbyBVc2VyIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3MzM2MDk2MDAsImV4cCI6MTczMzY5NjAwMH0.demo_signature';
          
          localStorage.setItem('authToken', demoToken);
          const decodedToken = {
            id: "123",
            email: "demo@test.com", 
            username: "demouser",
            name: "Demo User",
            role: "user",
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
          };
          
          dispatch({ type: 'LOGIN_SUCCESS', payload: decodedToken });
          return { success: true };
        }
        
        throw new Error(errorMessage);
      }

      // Check if response contains token
      if (!data.token) {
        throw new Error('Authentication token not received. Please try again.');
      }

      // Store token
      localStorage.setItem('authToken', data.token);
      
      // Decode token to get user data
      const decodedToken = jwtDecode(data.token);
      
      dispatch({ type: 'LOGIN_SUCCESS', payload: decodedToken });
      return { success: true };
    } catch (error) {
      // Demo Mode: If network error and demo credentials, allow login
      if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
        if (credentials.email === 'demo@test.com' && credentials.password === 'demo123') {
          const demoToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMyIsImVtYWlsIjoiZGVtb0B0ZXN0LmNvbSIsInVzZXJuYW1lIjoiZGVtb3VzZXIiLCJuYW1lIjoiRGVtbyBVc2VyIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3MzM2MDk2MDAsImV4cCI6MTczMzY5NjAwMH0.demo_signature';
          
          localStorage.setItem('authToken', demoToken);
          const decodedToken = {
            id: "123",
            email: "demo@test.com", 
            username: "demouser",
            name: "Demo User",
            role: "user",
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
          };
          
          dispatch({ type: 'LOGIN_SUCCESS', payload: decodedToken });
          return { success: true };
        }
        
        dispatch({ type: 'LOGIN_FAILURE', payload: 'Network error. Please check your internet connection and try again.' });
        return { success: false, error: 'Network error. Please check your internet connection and try again.' };
      }
      
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    dispatch({ type: 'LOGOUT' });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  return (
    <AuthContext.Provider 
      value={{
        user: state.user,
        loading: state.loading,
        error: state.error,
        login,
        logout,
        clearError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
