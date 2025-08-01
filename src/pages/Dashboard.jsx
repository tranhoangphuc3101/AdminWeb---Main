import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Users, DollarSign, Calendar, TrendingUp, Store, UserCheck } from 'lucide-react';

const Dashboard = () => {
  // Mock data
  const statsData = [
    { title: 'Tổng Shop', value: '24', icon: Store, color: 'bg-blue-500' },
    { title: 'Tổng Barber', value: '156', icon: Users, color: 'bg-green-500' },
    { title: 'Lịch hẹn hôm nay', value: '89', icon: Calendar, color: 'bg-yellow-500' },
    { title: 'Doanh thu tháng', value: '156.5M', icon: DollarSign, color: 'bg-purple-500' },
  ];

  const revenueData = [
    { month: 'T1', revenue: 45000000 },
    { month: 'T2', revenue: 52000000 },
    { month: 'T3', revenue: 48000000 },
    { month: 'T4', revenue: 61000000 },
    { month: 'T5', revenue: 55000000 },
    { month: 'T6', revenue: 67000000 },
  ];

  const appointmentData = [
    { name: 'Hoàn thành', value: 145, color: '#10B981' },
    { name: 'Đang chờ', value: 32, color: '#F59E0B' },
    { name: 'Đã hủy', value: 12, color: '#EF4444' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="text-sm text-gray-500">
          Cập nhật lần cuối: {new Date().toLocaleString('vi-VN')}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => (
          <div key={index} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`p-3 rounded-md ${stat.color}`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.title}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {stat.value}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Doanh thu 6 tháng gần đây</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [new Intl.NumberFormat('vi-VN').format(value) + ' VND', 'Doanh thu']} />
              <Line type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Appointment Status Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Trạng thái lịch hẹn</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={appointmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {appointmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Hoạt động gần đây
          </h3>
          <div className="flow-root">
            <ul className="-mb-8">
              {[
                { time: '2 phút trước', action: 'Lịch hẹn mới được tạo bởi Nguyễn Văn A', type: 'appointment' },
                { time: '15 phút trước', action: 'Barber Trần Văn B hoàn thành lịch hẹn', type: 'completed' },
                { time: '1 giờ trước', action: 'Chi tiêu mới: Mua dầu gội 500,000 VND', type: 'expense' },
                { time: '2 giờ trước', action: 'Nhân viên mới Lê Thị C được thêm vào hệ thống', type: 'staff' },
              ].map((activity, index) => (
                <li key={index} className={index !== 3 ? 'pb-3 sm:pb-4' : ''}>
                  <div className="flex space-x-3">
                    <div className="flex-shrink-0">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        activity.type === 'appointment' ? 'bg-blue-100' :
                        activity.type === 'completed' ? 'bg-green-100' :
                        activity.type === 'expense' ? 'bg-red-100' : 'bg-purple-100'
                      }`}>
                        {activity.type === 'appointment' && <Calendar className="w-4 h-4 text-blue-600" />}
                        {activity.type === 'completed' && <UserCheck className="w-4 h-4 text-green-600" />}
                        {activity.type === 'expense' && <DollarSign className="w-4 h-4 text-red-600" />}
                        {activity.type === 'staff' && <Users className="w-4 h-4 text-purple-600" />}
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-900">
                        {activity.action}
                      </p>
                      <p className="text-sm text-gray-500">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
