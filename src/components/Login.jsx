import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import APITester from './APITester';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});
  
  const { login, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Clear any existing errors when component mounts
    clearError();
  }, [clearError]);

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      return 'Email is required';
    }
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address';
    }
    return '';
  };

  const validatePassword = (password) => {
    if (!password) {
      return 'Password is required';
    }
    if (password.length < 6) {
      return 'Password must be at least 6 characters long';
    }
    return '';
  };

  const validateForm = () => {
    const errors = {};
    
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);
    
    if (emailError) errors.email = emailError;
    if (passwordError) errors.password = passwordError;
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Mark field as touched
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    
    // Clear field-specific error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Clear general error when user starts typing
    if (error) clearError();
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    
    // Validate field on blur
    let fieldError = '';
    if (name === 'email') {
      fieldError = validateEmail(value);
    } else if (name === 'password') {
      fieldError = validatePassword(value);
    }
    
    if (fieldError) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: fieldError
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form before submission
    if (!validateForm()) {
      // Mark all fields as touched to show errors
      setTouched({
        email: true,
        password: true
      });
      return;
    }

    const result = await login(formData);
    
    if (result.success) {
      navigate('/welcome');
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <APITester />
      <div className="container">
        <div className="auth-card">
          <h2>Welcome Back</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your email"
              required
              disabled={loading}
              className={fieldErrors.email && touched.email ? 'error' : ''}
            />
            {fieldErrors.email && touched.email && (
              <div className="field-error">
                {fieldErrors.email}
              </div>
            )}
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter your password"
                required
                disabled={loading}
                className={fieldErrors.password && touched.password ? 'error' : ''}
                style={{ paddingRight: '50px' }}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#667eea',
                  fontSize: '14px'
                }}
                disabled={loading}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {fieldErrors.password && touched.password && (
              <div className="field-error">
                {fieldErrors.password}
              </div>
            )}
          </div>
          
          <button 
            type="submit" 
            className="btn"
            disabled={loading || Object.keys(fieldErrors).some(key => fieldErrors[key])}
          >
            {loading ? (
              <>
                <span className="loading"></span>
                Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </button>
          
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
        </form>
        <div style={{ marginTop: '10px', textAlign: 'right' }}>
          <button
            type="button"
            style={{
              background: 'none',
              border: 'none',
              color: '#667eea',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '13px',
              padding: 0
            }}
            onClick={() => navigate('/forgot-password')}
            disabled={loading}
          >
            Forgot Password?
          </button>
        </div>
        <div style={{ marginTop: '20px', textAlign: 'center', color: '#666' }}>
          <small>
            Use your credentials to access the authentication system
          </small>
        </div>
        
        {/* Quick Test Buttons for Development */}
        <div style={{ marginTop: '15px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => {
              setFormData({
                email: 'admin@example.com',
                password: 'password123'
              });
              setTouched({ email: false, password: false });
              setFieldErrors({});
            }}
            style={{
              background: '#28a745',
              color: 'white',
              border: 'none',
              padding: '5px 10px',
              borderRadius: '3px',
              fontSize: '11px',
              cursor: 'pointer',
              flex: 1
            }}
            disabled={loading}
          >
            Fill Valid Test Credentials
          </button>
          
          <button
            type="button"
            onClick={() => {
              setFormData({
                email: 'demo@test.com',
                password: 'demo123'
              });
              setTouched({ email: false, password: false });
              setFieldErrors({});
            }}
            style={{
              background: '#17a2b8',
              color: 'white',
              border: 'none',
              padding: '5px 10px',
              borderRadius: '3px',
              fontSize: '11px',
              cursor: 'pointer',
              flex: 1
            }}
            disabled={loading}
          >
            Fill Demo Credentials
          </button>
        </div>

        <div style={{ marginTop: '10px', fontSize: '10px', color: '#999', textAlign: 'center' }}>
          <strong>API Issue:</strong> Database timeout is preventing direct API login.<br/>
          You can use demo credentials for demo mode.
        </div>
      </div>
    </div>
    </>
  );
};

export default Login;
