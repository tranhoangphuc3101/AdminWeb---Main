import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Lock, Mail, Scissors } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('admin@barbershop.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, isLoading, DEMO_ACCOUNTS } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const result = await login(email, password);
    if (!result.success) {
      setError(result.error);
    }
  };

  const fillDemoAccount = (type) => {
    if (type === 'admin') {
      setEmail('admin@barbershop.com');
      setPassword('admin123');
    } else if (type === 'manager') {
      setEmail('manager@barbershop.com');
      setPassword('manager123');
    }
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo and Header */}
        <div className="text-center">
          <div className="mx-auto w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Scissors className="w-10 h-10 text-orange-500" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-white">
            BarberShop Admin
          </h2>
          <p className="mt-2 text-sm text-orange-100">
            Đăng nhập vào hệ thống quản lý
          </p>
        </div>

        {/* Demo Accounts */}
        <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
          <h3 className="text-white font-medium mb-3">🎯 Tài khoản demo:</h3>
          <div className="space-y-2">
            <button
              onClick={() => fillDemoAccount('admin')}
              className="w-full text-left bg-white/20 hover:bg-white/30 rounded-md p-3 text-white text-sm transition-colors"
            >
              <div className="font-medium flex items-center">
                👑 Admin - <span className="ml-1 text-xs bg-red-500/20 px-2 py-1 rounded">FULL ACCESS</span>
              </div>
              <div className="text-orange-100 text-xs mt-1">admin@barbershop.com / admin123</div>
              <div className="text-orange-200 text-xs mt-1">
                ✅ Tất cả quyền: Shop, Barber, Chi tiêu, Nhân viên, Lịch hẹn, Chat
              </div>
            </button>
            <button
              onClick={() => fillDemoAccount('manager')}
              className="w-full text-left bg-white/20 hover:bg-white/30 rounded-md p-3 text-white text-sm transition-colors"
            >
              <div className="font-medium flex items-center">
                👨‍💼 Manager - <span className="ml-1 text-xs bg-blue-500/20 px-2 py-1 rounded">LIMITED</span>
              </div>
              <div className="text-orange-100 text-xs mt-1">manager@barbershop.com / manager123</div>
              <div className="text-orange-200 text-xs mt-1">
                🔒 Chỉ có quyền: Dashboard, Lịch hẹn, Chat với khách hàng
              </div>
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="bg-white rounded-lg shadow-xl p-8">
            <div className="space-y-4">
              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Nhập email của bạn"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Mật khẩu
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-12 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Nhập mật khẩu"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-500" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-400 hover:text-gray-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-3">
                  <div className="text-sm text-red-600">{error}</div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                    Đang đăng nhập...
                  </div>
                ) : (
                  'Đăng nhập'
                )}
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500">
                Đây là ứng dụng demo. Sử dụng tài khoản demo ở trên để đăng nhập.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
