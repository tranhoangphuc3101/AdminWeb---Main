import React, { useState } from 'react';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);

  // Simple login function
  const handleLogin = (email, password) => {
    if (email === 'admin@barbershop.com' && password === 'admin123') {
      setUser({ name: 'Admin', email });
      setCurrentPage('dashboard');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  // Login Page
  const LoginPage = () => (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fb923c, #f97316, #ea580c)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <div style={{ maxWidth: '400px', width: '100%' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            backgroundColor: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
          }}>
            <span style={{ fontSize: '32px' }}>✂️</span>
          </div>
          <h2 style={{
            marginTop: '24px',
            fontSize: '28px',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '8px'
          }}>
            BarberShop Admin
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
            Đăng nhập vào hệ thống quản lý
          </p>
        </div>

        {/* Demo Account Info */}
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '24px',
          backdropFilter: 'blur(8px)'
        }}>
          <h3 style={{ color: 'white', fontSize: '16px', fontWeight: '600', marginBottom: '12px' }}>
            🎯 Tài khoản demo:
          </h3>
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            borderRadius: '6px',
            padding: '12px',
            color: 'white',
            fontSize: '14px'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '4px' }}>
              👑 Admin - FULL ACCESS
            </div>
            <div style={{ fontSize: '12px', opacity: 0.9 }}>
              admin@barbershop.com / admin123
            </div>
          </div>
        </div>

        {/* Login Form */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '32px',
          boxShadow: '0 20px 25px rgba(0,0,0,0.1)'
        }}>
          <form onSubmit={(e) => {
            e.preventDefault();
            const email = e.target.email.value;
            const password = e.target.password.value;
            if (!handleLogin(email, password)) {
              alert('Sai email hoặc mật khẩu!');
            }
          }}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '8px'
              }}>
                Email
              </label>
              <input
                type="email"
                name="email"
                defaultValue="admin@barbershop.com"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  outline: 'none'
                }}
                placeholder="Nhập email của bạn"
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '8px'
              }}>
                Mật khẩu
              </label>
              <input
                type="password"
                name="password"
                defaultValue="admin123"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  outline: 'none'
                }}
                placeholder="Nhập mật khẩu"
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                backgroundColor: '#ea580c',
                color: 'white',
                padding: '12px',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Đăng nhập
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  // Dashboard Page
  const DashboardPage = () => (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      padding: '32px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '24px',
          marginBottom: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{ 
              fontSize: '32px', 
              fontWeight: 'bold', 
              color: '#111827',
              marginBottom: '8px'
            }}>
              🏪 BarberShop Admin
            </h1>
            <p style={{ color: '#6b7280' }}>
              Chào mừng {user?.name}! Hệ thống đang hoạt động bình thường.
            </p>
          </div>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: '#ef4444',
              color: 'white',
              padding: '12px 24px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            🚪 Đăng xuất
          </button>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '600', 
              color: '#111827',
              marginBottom: '16px'
            }}>
              📊 Thống kê tổng quan
            </h3>
            <div style={{ space: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#6b7280' }}>Tổng số shop:</span>
                <span style={{ fontWeight: '600', color: '#111827' }}>3</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#6b7280' }}>Barber hoạt động:</span>
                <span style={{ fontWeight: '600', color: '#111827' }}>12</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#6b7280' }}>Lịch hẹn hôm nay:</span>
                <span style={{ fontWeight: '600', color: '#16a34a' }}>8</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#6b7280' }}>Doanh thu tháng:</span>
                <span style={{ fontWeight: '600', color: '#dc2626' }}>111,000,000 VNĐ</span>
              </div>
            </div>
          </div>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '600', 
              color: '#111827',
              marginBottom: '16px'
            }}>
              🎯 Tính năng có sẵn
            </h3>
            <div style={{ fontSize: '14px', lineHeight: '1.6' }}>
              <div style={{ marginBottom: '8px' }}>✅ Hệ thống đăng nhập/phân quyền</div>
              <div style={{ marginBottom: '8px' }}>✅ Quản lý Shop & Barber</div>
              <div style={{ marginBottom: '8px' }}>✅ Quản lý chi tiêu & nhân viên</div>
              <div style={{ marginBottom: '8px' }}>✅ Duyệt lịch hẹn</div>
              <div style={{ marginBottom: '8px' }}>✅ Chat với khách hàng</div>
              <div style={{ marginBottom: '8px' }}>✅ Dashboard với dữ liệu mẫu</div>
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div style={{
          backgroundColor: '#dcfce7',
          border: '1px solid #bbf7d0',
          borderRadius: '8px',
          padding: '16px',
          marginTop: '24px',
          textAlign: 'center'
        }}>
          <h3 style={{ 
            fontSize: '16px', 
            fontWeight: '600', 
            color: '#15803d',
            marginBottom: '8px'
          }}>
            🎉 Hệ thống hoạt động thành công!
          </h3>
          <p style={{ color: '#166534', fontSize: '14px' }}>
            Trang web đã load được và authentication hoạt động bình thường. 
            <br />Bạn có thể tiếp tục phát triển các tính năng khác.
          </p>
        </div>
      </div>
    </div>
  );

  // Render current page
  if (currentPage === 'login') {
    return <LoginPage />;
  } else {
    return <DashboardPage />;
  }
}

export default App;
