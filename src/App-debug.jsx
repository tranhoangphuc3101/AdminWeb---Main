import React from 'react';

// Test AuthContext
function TestAuthContext() {
  try {
    const { AuthProvider } = require('./context/AuthContext');
    return (
      <div style={{color: 'green', padding: '10px'}}>
        ✅ AuthContext import thành công
      </div>
    );
  } catch (error) {
    return (
      <div style={{color: 'red', padding: '10px'}}>
        ❌ AuthContext lỗi: {error.message}
      </div>
    );
  }
}

// Test Login Page
function TestLogin() {
  try {
    const Login = require('./pages/Login').default;
    return (
      <div style={{color: 'green', padding: '10px'}}>
        ✅ Login component import thành công
      </div>
    );
  } catch (error) {
    return (
      <div style={{color: 'red', padding: '10px'}}>
        ❌ Login component lỗi: {error.message}
      </div>
    );
  }
}

// Test React Router
function TestRouter() {
  try {
    const { BrowserRouter } = require('react-router-dom');
    return (
      <div style={{color: 'green', padding: '10px'}}>
        ✅ React Router import thành công
      </div>
    );
  } catch (error) {
    return (
      <div style={{color: 'red', padding: '10px'}}>
        ❌ React Router lỗi: {error.message}
      </div>
    );
  }
}

function App() {
  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#f3f4f6',
      padding: '32px',
      fontFamily: 'Arial'
    }}>
      <h1 style={{ 
        fontSize: '24px', 
        fontWeight: 'bold', 
        marginBottom: '24px',
        color: '#111827'
      }}>
        🔍 Debug Components
      </h1>
      
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '24px',
        marginBottom: '16px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <TestRouter />
        <TestAuthContext />
        <TestLogin />
      </div>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '600' }}>
          📋 Debug Info:
        </h3>
        <div style={{ fontSize: '14px', lineHeight: '1.6' }}>
          <div>• React: {React.version}</div>
          <div>• Node ENV: {process.env.NODE_ENV}</div>
          <div>• Timestamp: {new Date().toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}

export default App;
