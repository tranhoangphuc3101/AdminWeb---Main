import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, CheckCircle, XCircle, AlertCircle, Filter } from 'lucide-react';

const AppointmentManagement = () => {
  // Sample appointment data
  const [appointments] = useState([
    {
      id: 1,
      customerName: 'Nguyễn Văn A',
      phone: '0901234567',
      service: 'Cắt tóc + Gội đầu',
      barber: 'Thợ cắt Minh',
      date: '2025-08-01',
      time: '09:00',
      status: 'pending',
      price: 150000,
      notes: 'Khách muốn kiểu tóc ngắn'
    },
    {
      id: 2,
      customerName: 'Trần Thị B',
      phone: '0987654321',
      service: 'Nhuộm tóc',
      barber: 'Thợ cắt Nam',
      date: '2025-08-01',
      time: '10:30',
      status: 'confirmed',
      price: 300000,
      notes: 'Nhuộm màu nâu'
    },
    {
      id: 3,
      customerName: 'Lê Văn C',
      phone: '0912345678',
      service: 'Cắt + Tạo kiểu',
      barber: 'Thợ cắt Minh',
      date: '2025-08-01',
      time: '14:00',
      status: 'completed',
      price: 200000,
      notes: 'Khách hàng VIP'
    },
    {
      id: 4,
      customerName: 'Phạm Thị D',
      phone: '0923456789',
      service: 'Cắt tóc',
      barber: 'Thợ cắt Hùng',
      date: '2025-08-02',
      time: '08:30',
      status: 'pending',
      price: 120000,
      notes: ''
    },
    {
      id: 5,
      customerName: 'Hoàng Văn E',
      phone: '0934567890',
      service: 'Gội + Massage đầu',
      barber: 'Thợ cắt Nam',
      date: '2025-08-02',
      time: '15:00',
      status: 'cancelled',
      price: 180000,
      notes: 'Khách hủy do bận việc'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <AlertCircle className="w-4 h-4" />;
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Chờ duyệt';
      case 'confirmed': return 'Đã duyệt';
      case 'completed': return 'Hoàn thành';
      case 'cancelled': return 'Đã hủy';
      default: return status;
    }
  };

  const filteredAppointments = appointments.filter(apt => 
    filter === 'all' || apt.status === filter
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          📅 Quản lý lịch hẹn
        </h1>
        <p className="text-gray-600">Quản lý và duyệt các lịch hẹn của khách hàng</p>
      </div>

      {/* Filter buttons */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'all' 
              ? 'bg-orange-500 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Filter className="w-4 h-4 inline mr-2" />
          Tất cả ({appointments.length})
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'pending' 
              ? 'bg-yellow-500 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Chờ duyệt ({appointments.filter(a => a.status === 'pending').length})
        </button>
        <button
          onClick={() => setFilter('confirmed')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'confirmed' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Đã duyệt ({appointments.filter(a => a.status === 'confirmed').length})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'completed' 
              ? 'bg-green-500 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Hoàn thành ({appointments.filter(a => a.status === 'completed').length})
        </button>
      </div>

      {/* Appointments list */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Khách hàng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dịch vụ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thời gian
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thợ cắt
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Giá
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="w-8 h-8 text-gray-400 bg-gray-100 rounded-full p-1.5" />
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">
                          {appointment.customerName}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <Phone className="w-3 h-3 mr-1" />
                          {appointment.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{appointment.service}</div>
                    {appointment.notes && (
                      <div className="text-sm text-gray-500 italic">{appointment.notes}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center">
                      <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                      {appointment.date}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1 text-gray-400" />
                      {appointment.time}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {appointment.barber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {appointment.price.toLocaleString('vi-VN')} VNĐ
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {getStatusIcon(appointment.status)}
                      <span className="ml-1">{getStatusText(appointment.status)}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      {appointment.status === 'pending' && (
                        <>
                          <button className="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 px-3 py-1 rounded-md transition-colors">
                            ✅ Duyệt
                          </button>
                          <button className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md transition-colors">
                            ❌ Từ chối
                          </button>
                        </>
                      )}
                      {appointment.status === 'confirmed' && (
                        <button className="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 px-3 py-1 rounded-md transition-colors">
                          ✅ Hoàn thành
                        </button>
                      )}
                      {appointment.status === 'completed' && (
                        <span className="text-gray-400 text-sm">Đã xong</span>
                      )}
                      {appointment.status === 'cancelled' && (
                        <span className="text-gray-400 text-sm">Đã hủy</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredAppointments.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Không có lịch hẹn</h3>
          <p className="text-gray-500">
            {filter === 'all' ? 'Chưa có lịch hẹn nào.' : `Không có lịch hẹn ${getStatusText(filter).toLowerCase()}.`}
          </p>
        </div>
      )}
    </div>
  );
};

export default AppointmentManagement;
