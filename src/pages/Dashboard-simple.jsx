import React from 'react';

const Dashboard = () => {
  return (
    <div style={{ 
      minHeight: '100vh',
      padding: '32px',
      backgroundColor: '#f9fafb'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ 
          fontSize: '32px', 
          fontWeight: 'bold', 
          color: '#111827',
          marginBottom: '16px'
        }}>
          🏪 BarberShop Admin Dashboard
        </h1>
        
        <p style={{ 
          fontSize: '16px', 
          color: '#6b7280',
          marginBottom: '32px'
        }}>
          Chào mừng bạn đến với hệ thống quản lý barbershop!
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
          marginBottom: '32px'
        }}>
          <div style={{
            backgroundColor: '#dbeafe',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid #bfdbfe'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e40af', marginBottom: '8px' }}>
              📊 Dashboard
            </h3>
            <p style={{ color: '#374151', fontSize: '14px' }}>
              Xem tổng quan hoạt động kinh doanh
            </p>
          </div>

          <div style={{
            backgroundColor: '#fef3c7',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid #fde68a'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#92400e', marginBottom: '8px' }}>
              📅 Lịch hẹn
            </h3>
            <p style={{ color: '#374151', fontSize: '14px' }}>
              Quản lý và duyệt lịch hẹn cắt tóc
            </p>
          </div>

          <div style={{
            backgroundColor: '#d1fae5',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid #a7f3d0'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#065f46', marginBottom: '8px' }}>
              💬 Chat
            </h3>
            <p style={{ color: '#374151', fontSize: '14px' }}>
              Trò chuyện với khách hàng
            </p>
          </div>
        </div>

        <div style={{
          backgroundColor: '#f3f4f6',
          padding: '16px',
          borderRadius: '8px',
          border: '1px solid #d1d5db'
        }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
            ✅ Hệ thống đang hoạt động bình thường
          </h3>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>
            Tất cả dịch vụ đang chạy ổn định. Server: localhost:5173
          </p>
        </div>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <button 
            onClick={() => {
              localStorage.removeItem('barbershop_user');
              window.location.reload();
            }}
            style={{
              backgroundColor: '#ef4444',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '6px',
              border: 'none',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            🚪 Đăng xuất
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
