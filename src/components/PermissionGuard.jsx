import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Lock } from 'lucide-react';

const PermissionGuard = ({ permission, children, fallback = null }) => {
  const { hasPermission } = useAuth();

  if (!hasPermission(permission)) {
    if (fallback) {
      return fallback;
    }
    
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <Lock className="h-12 w-12 text-red-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-red-800 mb-2">Không có quyền truy cập</h3>
        <p className="text-red-600">
          Bạn không có quyền truy cập vào tính năng này. Vui lòng liên hệ quản trị viên.
        </p>
      </div>
    );
  }

  return children;
};

export default PermissionGuard;
