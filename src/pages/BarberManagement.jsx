import React, { useState } from 'react';
import { Plus, Edit, Trash2, User, Phone, Mail, Star, Award } from 'lucide-react';

const BarberManagement = () => {
  const [barbers, setBarbers] = useState([
    {
      id: 1,
      name: 'Nguyễn Văn Thành',
      phone: '0901111111',
      email: 'thanh@barbershop.com',
      shopId: 1,
      shopName: 'BarberShop Downtown',
      experience: 5,
      specialties: ['Cắt tóc nam', 'Cạo râu', 'Tạo kiểu'],
      rating: 4.8,
      status: 'active',
      avatar: 'https://via.placeholder.com/64'
    },
    {
      id: 2,
      name: 'Trần Minh Khoa',
      phone: '0902222222',
      email: 'khoa@barbershop.com',
      shopId: 1,
      shopName: 'BarberShop Downtown',
      experience: 3,
      specialties: ['Cắt tóc nam', 'Nhuộm tóc'],
      rating: 4.6,
      status: 'active',
      avatar: 'https://via.placeholder.com/64'
    },
    {
      id: 3,
      name: 'Lê Hoàng Nam',
      phone: '0903333333',
      email: 'nam@gentlemen.com',
      shopId: 2,
      shopName: 'Gentlemen Salon',
      experience: 7,
      specialties: ['Cắt tóc nam', 'Cạo râu', 'Massage đầu'],
      rating: 4.9,
      status: 'inactive',
      avatar: 'https://via.placeholder.com/64'
    }
  ]);

  const [shops] = useState([
    { id: 1, name: 'BarberShop Downtown' },
    { id: 2, name: 'Gentlemen Salon' },
    { id: 3, name: 'Classic Cuts' }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingBarber, setEditingBarber] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    shopId: '',
    experience: '',
    specialties: [],
    status: 'active'
  });

  const availableSpecialties = [
    'Cắt tóc nam', 'Cắt tóc nữ', 'Cạo râu', 'Tạo kiểu', 
    'Nhuộm tóc', 'Ép tóc', 'Massage đầu', 'Gội đầu'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedShop = shops.find(shop => shop.id === parseInt(formData.shopId));
    
    if (editingBarber) {
      setBarbers(barbers.map(barber => 
        barber.id === editingBarber.id 
          ? { 
              ...formData, 
              id: editingBarber.id, 
              shopName: selectedShop?.name || '',
              rating: editingBarber.rating,
              avatar: editingBarber.avatar
            }
          : barber
      ));
    } else {
      setBarbers([...barbers, { 
        ...formData, 
        id: Date.now(), 
        shopName: selectedShop?.name || '',
        rating: 0,
        avatar: 'https://via.placeholder.com/64'
      }]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      shopId: '',
      experience: '',
      specialties: [],
      status: 'active'
    });
    setEditingBarber(null);
    setShowModal(false);
  };

  const handleEdit = (barber) => {
    setFormData({
      name: barber.name,
      phone: barber.phone,
      email: barber.email,
      shopId: barber.shopId.toString(),
      experience: barber.experience.toString(),
      specialties: barber.specialties,
      status: barber.status
    });
    setEditingBarber(barber);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa barber này?')) {
      setBarbers(barbers.filter(barber => barber.id !== id));
    }
  };

  const handleSpecialtyChange = (specialty) => {
    const updatedSpecialties = formData.specialties.includes(specialty)
      ? formData.specialties.filter(s => s !== specialty)
      : [...formData.specialties, specialty];
    
    setFormData({...formData, specialties: updatedSpecialties});
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý Barber</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Thêm Barber Mới
        </button>
      </div>

      {/* Barbers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {barbers.map((barber) => (
          <div key={barber.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <img
                  src={barber.avatar}
                  alt={barber.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">{barber.name}</h3>
                  <p className="text-sm text-gray-600">{barber.shopName}</p>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${
                    barber.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {barber.status === 'active' ? 'Hoạt động' : 'Tạm dừng'}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600">
                  <Phone className="h-4 w-4 mr-2" />
                  <span className="text-sm">{barber.phone}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Mail className="h-4 w-4 mr-2" />
                  <span className="text-sm">{barber.email}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Award className="h-4 w-4 mr-2" />
                  <span className="text-sm">{barber.experience} năm kinh nghiệm</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Star className="h-4 w-4 mr-2 text-yellow-500" />
                  <span className="text-sm">{barber.rating}/5.0</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Chuyên môn:</h4>
                <div className="flex flex-wrap gap-1">
                  {barber.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => handleEdit(barber)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(barber.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-full max-w-lg shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {editingBarber ? 'Sửa Barber' : 'Thêm Barber Mới'}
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
                <label className="block text-sm font-medium text-gray-700">Kinh nghiệm (năm)</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Chuyên môn</label>
                <div className="grid grid-cols-2 gap-2">
                  {availableSpecialties.map(specialty => (
                    <label key={specialty} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.specialties.includes(specialty)}
                        onChange={() => handleSpecialtyChange(specialty)}
                        className="mr-2"
                      />
                      <span className="text-sm">{specialty}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Trạng thái</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="active">Hoạt động</option>
                  <option value="inactive">Tạm dừng</option>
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
                  {editingBarber ? 'Cập nhật' : 'Thêm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BarberManagement;
