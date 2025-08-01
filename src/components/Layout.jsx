import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Home, 
  Store, 
  Users, 
  DollarSign, 
  UserCheck, 
  Calendar, 
  MessageCircle,
  Menu,
  X,
  Scissors,
  LogOut,
  User,
  Shield
} from 'lucide-react';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { user, logout, hasPermission } = useAuth();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home, permission: 'dashboard' },
    { name: 'Quản lý Shop', href: '/shops', icon: Store, permission: 'shops' },
    { name: 'Quản lý Barber', href: '/barbers', icon: Users, permission: 'barbers' },
    { name: 'Quản lý Chi tiêu', href: '/expenses', icon: DollarSign, permission: 'expenses' },
    { name: 'Quản lý Nhân viên', href: '/staff', icon: UserCheck, permission: 'staff' },
    { name: 'Quản lý Lịch hẹn', href: '/appointments', icon: Calendar, permission: 'appointments' },
    { name: 'Chat với User', href: '/chat', icon: MessageCircle, permission: 'chat' },
  ];

  // Filter navigation based on user permissions
  const filteredNavigation = navigation.filter(item => 
    hasPermission(item.permission) || hasPermission('all')
  );

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar for desktop */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col flex-grow pt-5 pb-4 overflow-y-auto bg-white border-r border-gray-200">
            <div className="flex items-center flex-shrink-0 px-4">
              <Scissors className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">BarberShop Admin</span>
            </div>
            <div className="mt-5 flex-grow flex flex-col">
              <nav className="flex-1 px-2 space-y-1">
                {filteredNavigation.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`${
                        isActive
                          ? 'bg-primary-100 text-primary-900 border-r-2 border-primary-600'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      } group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors`}
                    >
                      <item.icon
                        className={`${
                          isActive ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-500'
                        } mr-3 flex-shrink-0 h-6 w-6`}
                      />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
              
              {/* User Info and Logout */}
              <div className="px-2 pt-4 border-t border-gray-200">
                <div className="flex items-center px-2 py-2 text-sm">
                  <User className="h-6 w-6 text-gray-400 mr-3" />
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">{user?.name}</p>
                    <div className="flex items-center">
                      <p className="text-gray-500 text-xs mr-2">{user?.email}</p>
                      {user?.role === 'admin' && (
                        <Shield className="h-3 w-3 text-orange-500" title="Admin" />
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="w-full text-left text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md"
                >
                  <LogOut className="text-gray-400 group-hover:text-gray-500 mr-3 flex-shrink-0 h-6 w-6" />
                  Đăng xuất
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 flex z-40 md:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
            <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
              <div className="flex items-center flex-shrink-0 px-4">
                <Scissors className="h-8 w-8 text-primary-600" />
                <span className="ml-2 text-xl font-bold text-gray-900">BarberShop Admin</span>
              </div>
              <nav className="mt-5 px-2 space-y-1">
                {filteredNavigation.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`${
                        isActive
                          ? 'bg-primary-100 text-primary-900'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      } group flex items-center px-2 py-2 text-base font-medium rounded-md`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <item.icon
                        className={`${
                          isActive ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-500'
                        } mr-4 flex-shrink-0 h-6 w-6`}
                      />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
              
              {/* Mobile User Info and Logout */}
              <div className="px-2 pt-4 border-t border-gray-200 mt-4">
                <div className="flex items-center px-2 py-2 text-sm">
                  <User className="h-6 w-6 text-gray-400 mr-3" />
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">{user?.name}</p>
                    <div className="flex items-center">
                      <p className="text-gray-500 text-xs mr-2">{user?.email}</p>
                      {user?.role === 'admin' && (
                        <Shield className="h-3 w-3 text-orange-500" title="Admin" />
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setSidebarOpen(false);
                  }}
                  className="w-full text-left text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-base font-medium rounded-md"
                >
                  <LogOut className="text-gray-400 group-hover:text-gray-500 mr-4 flex-shrink-0 h-6 w-6" />
                  Đăng xuất
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        <div className="md:hidden pl-1 pt-1 sm:pl-3 sm:pt-3">
          <button
            className="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
        <main className="flex-1 relative z-0 overflow-y-auto focus:outline-none">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
