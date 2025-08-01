import React, { useState } from 'react';
import { Plus, Edit, Trash2, User, Phone, Mail, Calendar, Clock, Shield, Settings } from 'lucide-react';
import PermissionGuard from '../components/PermissionGuard';

const StaffManagement = () => {
  const [staff, setStaff] = useState([
    {
      id: 1,
      name: 'Nguyễn Thị Lan',
      phone: '0901234567',
      email: 'lan@barbershop.com',
      position: 'Lễ tân',
      shopId: 1,
      shopName: 'BarberShop Downtown',
      salary: 8000000,
      startDate: '2023-01-15',
      workSchedule: 'Thứ 2 - Thứ 7',
      status: 'active',
      role: 'staff',
      permissions: []
    },
    {
      id: 2,
      name: 'Trần Văn Nam',
      phone: '0909876543',
      email: 'nam@barbershop.com',
      position: 'Nhân viên vệ sinh',
      shopId: 1,
      shopName: 'BarberShop Downtown',
      salary: 6000000,
      startDate: '2023-03-01',
      workSchedule: 'Thứ 2 - Chủ nhật',
      status: 'active',
      role: 'staff',
      permissions: []
    },
    {
      id: 3,
      name: 'Lê Thị Hoa',
      phone: '0905555555',
      email: 'hoa@gentlemen.com',
      position: 'Kế toán',
      shopId: 2,
      shopName: 'Gentlemen Salon',
      salary: 12000000,
      startDate: '2022-11-10',
      workSchedule: 'Thứ 2 - Thứ 6',
      status: 'active',
      role: 'staff',
      permissions: []
    }
  ]);

  const [shops] = useState([
    { id: 1, name: 'BarberShop Downtown' },
    { id: 2, name: 'Gentlemen Salon' },
    { id: 3, name: 'Classic Cuts' }
  ]);

  const positions = ['Lễ tân', 'Nhân viên vệ sinh', 'Kế toán', 'Quản lý', 'Bảo vệ', 'Marketing'];

  const [showModal, setShowModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [permissionUser, setPermissionUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    position: '',
    shopId: '',
    salary: '',
    startDate: '',
    workSchedule: '',
    status: 'active'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedShop = shops.find(shop => shop.id === parseInt(formData.shopId));
    
    if (editingStaff) {
      setStaff(staff.map(s => 
        s.id === editingStaff.id 
          ? { 
              ...formData, 
              id: editingStaff.id, 
              salary: parseFloat(formData.salary),
              shopName: selectedShop?.name || ''
            }
          : s
      ));
    } else {
      setStaff([...staff, { 
        ...formData, 
        id: Date.now(), 
        salary: parseFloat(formData.salary),
        shopName: selectedShop?.name || ''
      }]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      position: '',
      shopId: '',
      salary: '',
      startDate: '',
      workSchedule: '',
      status: 'active'
    });
    setEditingStaff(null);
    setShowModal(false);
  };

  const handleEdit = (staffMember) => {
    setFormData({
      name: staffMember.name,
      phone: staffMember.phone,
      email: staffMember.email,
      position: staffMember.position,
      shopId: staffMember.shopId.toString(),
      salary: staffMember.salary.toString(),
      startDate: staffMember.startDate,
      workSchedule: staffMember.workSchedule,
      status: staffMember.status
    });
    setEditingStaff(staffMember);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa nhân viên này?')) {
      setStaff(staff.filter(s => s.id !== id));
    }
  };

  // Permission management functions
  const handlePermissionEdit = (staffMember) => {
    setPermissionUser(staffMember);
    setShowPermissionModal(true);
  };

  const handlePermissionUpdate = (userId, newRole, newPermissions) => {
    setStaff(staff.map(s => 
      s.id === userId 
        ? { ...s, role: newRole, permissions: newPermissions }
        : s
    ));
    setShowPermissionModal(false);
    setPermissionUser(null);
  };

  const availablePermissions = [
    { id: 'dashboard', name: 'Dashboard', description: 'Xem tổng quan hệ thống' },
    { id: 'shops', name: 'Quản lý Shop', description: 'Thêm, sửa, xóa thông tin shop' },
    { id: 'barbers', name: 'Quản lý Barber', description: 'Quản lý thông tin thợ cắt tóc' },
    { id: 'expenses', name: 'Quản lý Chi tiêu', description: 'Theo dõi chi phí và báo cáo' },
    { id: 'staff', name: 'Quản lý Nhân viên', description: 'Quản lý thông tin nhân viên' },
    { id: 'appointments', name: 'Quản lý Lịch hẹn', description: 'Duyệt và quản lý lịch hẹn' },
    { id: 'chat', name: 'Chat', description: 'Chat với khách hàng' }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const calculateWorkingTime = (startDate) => {
    const start = new Date(startDate);
    const now = new Date();
    const diffTime = Math.abs(now - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(diffDays / 30);
    return months > 0 ? `${months} tháng` : `${diffDays} ngày`;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý Nhân viên</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Thêm Nhân viên
        </button>
      </div>

      {/* Staff Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-blue-600">{staff.length}</div>
          <div className="text-sm text-gray-600">Tổng nhân viên</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-green-600">
            {staff.filter(s => s.status === 'active').length}
          </div>
          <div className="text-sm text-gray-600">Đang làm việc</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-red-600">
            {staff.filter(s => s.status === 'inactive').length}
          </div>
          <div className="text-sm text-gray-600">Đã nghỉ việc</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-purple-600">
            {formatCurrency(staff.reduce((sum, s) => sum + s.salary, 0))}
          </div>
          <div className="text-sm text-gray-600">Tổng lương/tháng</div>
        </div>
      </div>

      {/* Staff Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Danh sách nhân viên
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nhân viên
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Liên hệ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vị trí
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Shop
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lương
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thời gian làm việc
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lịch làm việc
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trạng thái
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quyền hạn
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {staff.map((staffMember) => (
                  <tr key={staffMember.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                            <User className="h-6 w-6 text-gray-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{staffMember.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 flex items-center mb-1">
                        <Phone className="h-4 w-4 mr-1" />
                        {staffMember.phone}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center">
                        <Mail className="h-4 w-4 mr-1" />
                        {staffMember.email}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                        {staffMember.position}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {staffMember.shopName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {formatCurrency(staffMember.salary)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 flex items-center mb-1">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(staffMember.startDate).toLocaleDateString('vi-VN')}
                      </div>
                      <div className="text-sm text-gray-500">
                        ({calculateWorkingTime(staffMember.startDate)})
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {staffMember.workSchedule}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        staffMember.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {staffMember.status === 'active' ? 'Đang làm việc' : 'Đã nghỉ việc'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          staffMember.role === 'admin' ? 'bg-red-100 text-red-800' :
                          staffMember.role === 'manager' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {staffMember.role === 'admin' ? '👑 Admin' :
                           staffMember.role === 'manager' ? '👨‍💼 Manager' :
                           '👤 Staff'}
                        </span>
                        {staffMember.permissions.length > 0 && (
                          <span className="text-xs text-gray-500">
                            +{staffMember.permissions.length} quyền
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex space-x-2">
                        <PermissionGuard permission="staff">
                          <button
                            onClick={() => handlePermissionEdit(staffMember)}
                            className="text-purple-600 hover:text-purple-800 bg-purple-50 hover:bg-purple-100 p-1 rounded"
                            title="Cấp quyền"
                          >
                            <Shield className="h-4 w-4" />
                          </button>
                        </PermissionGuard>
                        <button
                          onClick={() => handleEdit(staffMember)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(staffMember.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-full max-w-lg shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {editingStaff ? 'Sửa Nhân viên' : 'Thêm Nhân viên Mới'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Họ tên</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Số điện thoại</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Vị trí</label>
                <select
                  required
                  value={formData.position}
                  onChange={(e) => setFormData({...formData, position: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="">Chọn vị trí</option>
                  {positions.map(position => (
                    <option key={position} value={position}>{position}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Shop</label>
                <select
                  required
                  value={formData.shopId}
                  onChange={(e) => setFormData({...formData, shopId: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="">Chọn shop</option>
                  {shops.map(shop => (
                    <option key={shop.id} value={shop.id}>{shop.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Lương (VND/tháng)</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.salary}
                  onChange={(e) => setFormData({...formData, salary: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Ngày bắt đầu</label>
                <input
                  type="date"
                  required
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Lịch làm việc</label>
                <input
                  type="text"
                  required
                  placeholder="VD: Thứ 2 - Thứ 6"
                  value={formData.workSchedule}
                  onChange={(e) => setFormData({...formData, workSchedule: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Trạng thái</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="active">Đang làm việc</option>
                  <option value="inactive">Đã nghỉ việc</option>
                </select>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  {editingStaff ? 'Cập nhật' : 'Thêm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Permission Management Modal */}
      {showPermissionModal && permissionUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  <Shield className="w-5 h-5 inline mr-2 text-purple-600" />
                  Cấp quyền cho: {permissionUser.name}
                </h3>
                <button
                  onClick={() => setShowPermissionModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <PermissionModal 
                user={permissionUser} 
                onUpdate={handlePermissionUpdate}
                onClose={() => setShowPermissionModal(false)}
                availablePermissions={availablePermissions}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Permission Modal Component
const PermissionModal = ({ user, onUpdate, onClose, availablePermissions }) => {
  const [selectedRole, setSelectedRole] = useState(user.role || 'staff');
  const [selectedPermissions, setSelectedPermissions] = useState(user.permissions || []);

  const handlePermissionToggle = (permissionId) => {
    if (selectedPermissions.includes(permissionId)) {
      setSelectedPermissions(selectedPermissions.filter(p => p !== permissionId));
    } else {
      setSelectedPermissions([...selectedPermissions, permissionId]);
    }
  };

  const handleSubmit = () => {
    onUpdate(user.id, selectedRole, selectedPermissions);
  };

  return (
    <div className="space-y-6">
      {/* Role Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Vai trò hệ thống
        </label>
        <div className="space-y-2">
          <div className="flex items-center">
            <input
              type="radio"
              id="role-staff"
              name="role"
              value="staff"
              checked={selectedRole === 'staff'}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="mr-3"
            />
            <label htmlFor="role-staff" className="flex items-center">
              <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full mr-2">
                👤 Staff
              </span>
              <span className="text-sm text-gray-600">Nhân viên thường</span>
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="role-manager"
              name="role"
              value="manager"
              checked={selectedRole === 'manager'}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="mr-3"
            />
            <label htmlFor="role-manager" className="flex items-center">
              <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full mr-2">
                👨‍💼 Manager
              </span>
              <span className="text-sm text-gray-600">Quản lý cấp trung</span>
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="role-admin"
              name="role"
              value="admin"
              checked={selectedRole === 'admin'}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="mr-3"
            />
            <label htmlFor="role-admin" className="flex items-center">
              <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full mr-2">
                👑 Admin
              </span>
              <span className="text-sm text-gray-600">Quản trị viên (toàn quyền)</span>
            </label>
          </div>
        </div>
      </div>

      {/* Permission Selection */}
      {selectedRole !== 'admin' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Quyền cụ thể ({selectedPermissions.length} đã chọn)
          </label>
          <div className="grid grid-cols-1 gap-3 max-h-60 overflow-y-auto">
            {availablePermissions.map((permission) => (
              <div key={permission.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  id={`perm-${permission.id}`}
                  checked={selectedPermissions.includes(permission.id)}
                  onChange={() => handlePermissionToggle(permission.id)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <label htmlFor={`perm-${permission.id}`} className="text-sm font-medium text-gray-900 cursor-pointer">
                    {permission.name}
                  </label>
                  <p className="text-xs text-gray-500 mt-1">{permission.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedRole === 'admin' && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <Shield className="w-5 h-5 text-red-600 mr-2" />
            <h4 className="text-sm font-medium text-red-800">Quyền Admin</h4>
          </div>
          <p className="text-sm text-red-700 mt-1">
            Admin có toàn quyền truy cập tất cả chức năng của hệ thống.
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 pt-4 border-t">
        <button
          onClick={onClose}
          className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Hủy
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 flex items-center"
        >
          <Shield className="w-4 h-4 mr-2" />
          Cập nhật quyền
        </button>
      </div>
    </div>
  );
};

export default StaffManagement;
