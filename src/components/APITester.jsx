import React, { useState } from 'react';

const APITester = () => {
  const [testResult, setTestResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const testAPI = async () => {
    setLoading(true);
    setTestResult(null);

    try {
      // Test with sample credentials
      const response = await fetch('https://os-project-server.vercel.app/auth/existinguser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'password123'
        }),
      });

      const data = await response.json();
      
      setTestResult({
        status: response.status,
        success: response.ok,
        data: data,
        headers: Object.fromEntries(response.headers.entries())
      });
    } catch (error) {
      setTestResult({
        success: false,
        error: error.message,
        type: 'Network Error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      background: 'white', 
      padding: '15px', 
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      zIndex: 1000,
      minWidth: '300px',
      maxWidth: '400px'
    }}>
      <h3 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>API Endpoint Tester</h3>
      
      <button 
        onClick={testAPI} 
        disabled={loading}
        style={{
          background: '#667eea',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '12px'
        }}
      >
        {loading ? 'Testing...' : 'Test API Endpoint'}
      </button>

      {testResult && (
        <div style={{ 
          marginTop: '10px', 
          padding: '10px', 
          backgroundColor: testResult.success ? '#d4edda' : '#f8d7da',
          border: `1px solid ${testResult.success ? '#c3e6cb' : '#f5c6cb'}`,
          borderRadius: '4px',
          fontSize: '12px'
        }}>
          <div><strong>Status:</strong> {testResult.status || 'Error'}</div>
          <div><strong>Success:</strong> {testResult.success ? 'Yes' : 'No'}</div>
          
          {testResult.error && (
            <div><strong>Error:</strong> {testResult.error}</div>
          )}
          
          {testResult.data && (
            <div>
              <strong>Response:</strong>
              <pre style={{ 
                fontSize: '11px', 
                overflow: 'auto',
                maxHeight: '100px',
                margin: '5px 0'
              }}>
                {JSON.stringify(testResult.data, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: '10px', fontSize: '11px', color: '#666' }}>
        <strong>Test Credentials:</strong><br/>
        Email: test@example.com<br/>
        Password: password123
      </div>
    </div>
  );
};

export default APITester;
