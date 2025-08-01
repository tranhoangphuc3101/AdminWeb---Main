import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ShopManagement from './pages/ShopManagement';
import BarberManagement from './pages/BarberManagement';
import ExpenseManagement from './pages/ExpenseManagement';
import StaffManagement from './pages/StaffManagement';
import AppointmentManagement from './pages/AppointmentManagement';
import Chat from './pages/Chat';
import './index.css';

function AppRoutes() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/" replace /> : <Login />} 
        />
        <Route path="/" element={
          user ? (
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        <Route path="/shops" element={
          user ? (
            <ProtectedRoute>
              <Layout>
                <ShopManagement />
              </Layout>
            </ProtectedRoute>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        <Route path="/barbers" element={
          user ? (
            <ProtectedRoute>
              <Layout>
                <BarberManagement />
              </Layout>
            </ProtectedRoute>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        <Route path="/expenses" element={
          user ? (
            <ProtectedRoute>
              <Layout>
                <ExpenseManagement />
              </Layout>
            </ProtectedRoute>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        <Route path="/staff" element={
          user ? (
            <ProtectedRoute>
              <Layout>
                <StaffManagement />
              </Layout>
            </ProtectedRoute>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        <Route path="/appointments" element={
          user ? (
            <ProtectedRoute>
              <Layout>
                <AppointmentManagement />
              </Layout>
            </ProtectedRoute>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        <Route path="/chat" element={
          user ? (
            <ProtectedRoute>
              <Layout>
                <Chat />
              </Layout>
            </ProtectedRoute>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
