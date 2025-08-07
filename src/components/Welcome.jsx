import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Welcome = () => {
  const { user, logout } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatTokenExpiry = (exp) => {
    if (!exp) return 'Not available';
    const expiryDate = new Date(exp * 1000);
    return expiryDate.toLocaleString('en-US');
  };

  const getTimeUntilExpiry = (exp) => {
    if (!exp) return 'Not available';
    const expiryDate = new Date(exp * 1000);
    const now = new Date();
    const diff = expiryDate.getTime() - now.getTime();
    
    if (diff <= 0) return 'Token expired';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="container">
      <div className="welcome-container">
        <div className="welcome-header">
          <h1>Welcome, {user?.name || user?.username || user?.email || 'User'}! 👋</h1>
          <p style={{ color: '#666', marginTop: '10px' }}>
            {formatDate(currentTime)} • {formatTime(currentTime)}
          </p>
        </div>

        <div className="user-info">
          <h3 style={{ marginBottom: '20px', color: '#333' }}>User Information</h3>
          
          <div className="info-item">
            <span className="info-label">User ID:</span>
            <span className="info-value">{user?.id || user?.userId || 'N/A'}</span>
          </div>
          
          <div className="info-item">
            <span className="info-label">Email:</span>
            <span className="info-value">{user?.email || 'N/A'}</span>
          </div>
          
          <div className="info-item">
            <span className="info-label">Name:</span>
            <span className="info-value">{user?.name || user?.fullName || 'N/A'}</span>
          </div>
          
          <div className="info-item">
            <span className="info-label">Username:</span>
            <span className="info-value">{user?.username || 'N/A'}</span>
          </div>
          
          <div className="info-item">
            <span className="info-label">Role:</span>
            <span className="info-value">{user?.role || 'User'}</span>
          </div>
          
          <div className="info-item">
            <span className="info-label">Token Issued:</span>
            <span className="info-value">
              {user?.iat ? new Date(user.iat * 1000).toLocaleString('en-US') : 'N/A'}
            </span>
          </div>
          
          <div className="info-item">
            <span className="info-label">Token Expires:</span>
            <span className="info-value">{formatTokenExpiry(user?.exp)}</span>
          </div>
          
          <div className="info-item">
            <span className="info-label">Time Until Expiry:</span>
            <span className="info-value">{getTimeUntilExpiry(user?.exp)}</span>
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '15px', color: '#333' }}>Token Details</h3>
          <div style={{
            background: '#f8f9fa',
            padding: '15px',
            borderRadius: '5px',
            border: '1px solid #e9ecef',
            fontSize: '12px',
            fontFamily: 'monospace',
            wordBreak: 'break-all',
            color: '#495057'
          }}>
            {localStorage.getItem('authToken')?.substring(0, 100)}...
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="btn logout-btn"
        >
          Logout
        </button>

        <div style={{ marginTop: '30px', padding: '20px', background: '#e8f5e8', borderRadius: '5px' }}>
          <h4 style={{ color: '#28a745', marginBottom: '10px' }}>🎉 Authentication Successful!</h4>
          <p style={{ color: '#155724', fontSize: '14px', margin: 0 }}>
            You have successfully authenticated with the external API. Your token has been decoded and your user information is displayed above.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;