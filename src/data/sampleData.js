// Sample data for testing the barbershop admin application

export const sampleShops = [
  {
    id: 1,
    name: 'Barbershop Sài Gòn',
    address: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    phone: '0901234567',
    email: 'saigon@barbershop.com',
    openTime: '08:00',
    closeTime: '22:00',
    status: 'active',
    createdAt: '2024-01-15',
    revenue: 45000000
  },
  {
    id: 2,
    name: 'Barbershop Hà Nội',
    address: '456 Hoàng Kiếm, Hà Nội',
    phone: '0912345678',
    email: 'hanoi@barbershop.com',
    openTime: '07:30',
    closeTime: '21:30',
    status: 'active',
    createdAt: '2024-02-01',
    revenue: 38000000
  },
  {
    id: 3,
    name: 'Barbershop Đà Nẵng',
    address: '789 Hải Châu, Đà Nẵng',
    phone: '0923456789',
    email: 'danang@barbershop.com',
    openTime: '08:30',
    closeTime: '21:00',
    status: 'maintenance',
    createdAt: '2024-03-10',
    revenue: 28000000
  }
];

export const sampleBarbers = [
  {
    id: 1,
    name: 'Nguyễn Văn Cắt',
    phone: '0987654321',
    email: 'vancat@barbershop.com',
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    experience: '5 năm',
    specialties: ['Cắt tóc nam', 'Tạo kiểu', 'Cạo râu'],
    status: 'active',
    rating: 4.8,
    completedCuts: 1250,
    joinDate: '2023-01-15'
  },
  {
    id: 2,
    name: 'Trần Thị Kiều',
    phone: '0976543210',
    email: 'thikieu@barbershop.com',
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    experience: '3 năm',
    specialties: ['Cắt tóc unisex', 'Nhuộm tóc', 'Uốn tóc'],
    status: 'active',
    rating: 4.9,
    completedCuts: 890,
    joinDate: '2023-06-20'
  },
  {
    id: 3,
    name: 'Lê Minh Tài',
    phone: '0965432109',
    email: 'minhtai@barbershop.com',
    shopId: 2,
    shopName: 'Barbershop Hà Nội',
    experience: '7 năm',
    specialties: ['Cắt tóc classic', 'Massage đầu', 'Chăm sóc tóc'],
    status: 'active',
    rating: 4.7,
    completedCuts: 1800,
    joinDate: '2022-08-10'
  },
  {
    id: 4,
    name: 'Phạm Thanh Hương',
    phone: '0954321098',
    email: 'thanhuong@barbershop.com',
    shopId: 3,
    shopName: 'Barbershop Đà Nẵng',
    experience: '2 năm',
    specialties: ['Cắt tóc nữ', 'Làm nail', 'Trang điểm'],
    status: 'leave',
    rating: 4.6,
    completedCuts: 456,
    joinDate: '2024-01-05'
  }
];

export const sampleExpenses = [
  {
    id: 1,
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    category: 'supplies',
    categoryName: 'Vật tư',
    description: 'Mua kéo cắt tóc chuyên nghiệp',
    amount: 2500000,
    date: '2024-07-25',
    receipt: 'HD001',
    approved: true
  },
  {
    id: 2,
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    category: 'utilities',
    categoryName: 'Tiện ích',
    description: 'Tiền điện tháng 7',
    amount: 1200000,
    date: '2024-07-20',
    receipt: 'HD002',
    approved: true
  },
  {
    id: 3,
    shopId: 2,
    shopName: 'Barbershop Hà Nội',
    category: 'rent',
    categoryName: 'Thuê mặt bằng',
    description: 'Tiền thuê shop tháng 7',
    amount: 15000000,
    date: '2024-07-01',
    receipt: 'HD003',
    approved: true
  },
  {
    id: 4,
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    category: 'marketing',
    categoryName: 'Marketing',
    description: 'Quảng cáo Facebook Ads',
    amount: 3000000,
    date: '2024-07-30',
    receipt: 'HD004',
    approved: false
  },
  {
    id: 5,
    shopId: 3,
    shopName: 'Barbershop Đà Nẵng',
    category: 'maintenance',
    categoryName: 'Bảo trì',
    description: 'Sửa chữa ghế cắt tóc',
    amount: 800000,
    date: '2024-07-28',
    receipt: 'HD005',
    approved: true
  }
];

export const sampleStaff = [
  {
    id: 1,
    name: 'Nguyễn Thị Thu',
    position: 'Thu ngân',
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    phone: '0911111111',
    email: 'thu@barbershop.com',
    salary: 8000000,
    startDate: '2023-05-15',
    status: 'active',
    workingHours: '8:00 - 18:00'
  },
  {
    id: 2,
    name: 'Trần Văn Sạch',
    position: 'Vệ sinh',
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    phone: '0922222222',
    email: 'sach@barbershop.com',
    salary: 6000000,
    startDate: '2023-08-01',
    status: 'active',
    workingHours: '6:00 - 14:00'
  },
  {
    id: 3,
    name: 'Lê Thị Chào',
    position: 'Lễ tân',
    shopId: 2,
    shopName: 'Barbershop Hà Nội',
    phone: '0933333333',
    email: 'chao@barbershop.com',
    salary: 7500000,
    startDate: '2023-03-20',
    status: 'active',
    workingHours: '9:00 - 19:00'
  },
  {
    id: 4,
    name: 'Phạm Văn Bảo',
    position: 'Bảo vệ',
    shopId: 2,
    shopName: 'Barbershop Hà Nội',
    phone: '0944444444',
    email: 'bao@barbershop.com',
    salary: 6500000,
    startDate: '2023-07-10',
    status: 'leave',
    workingHours: '18:00 - 6:00'
  },
  {
    id: 5,
    name: 'Võ Thị Hoa',
    position: 'Kế toán',
    shopId: 3,
    shopName: 'Barbershop Đà Nẵng',
    phone: '0955555555',
    email: 'hoa@barbershop.com',
    salary: 12000000,
    startDate: '2023-02-01',
    status: 'active',
    workingHours: '8:30 - 17:30'
  }
];

export const sampleAppointments = [
  {
    id: 1,
    customerName: 'Nguyễn Văn A',
    customerPhone: '0901111111',
    barberId: 1,
    barberName: 'Nguyễn Văn Cắt',
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    service: 'Cắt tóc + Gội đầu',
    date: '2024-08-01',
    time: '09:00',
    duration: 45,
    price: 150000,
    status: 'pending',
    notes: 'Khách yêu cầu cắt kiểu Undercut',
    createdAt: '2024-07-30 14:30:00'
  },
  {
    id: 2,
    customerName: 'Trần Thị B',
    customerPhone: '0902222222',
    barberId: 2,
    barberName: 'Trần Thị Kiều',
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    service: 'Cắt + Nhuộm tóc',
    date: '2024-08-01',
    time: '14:00',
    duration: 120,
    price: 500000,
    status: 'confirmed',
    notes: 'Nhuộm màu nâu chocolate',
    createdAt: '2024-07-29 10:15:00'
  },
  {
    id: 3,
    customerName: 'Lê Văn C',
    customerPhone: '0903333333',
    barberId: 3,
    barberName: 'Lê Minh Tài',
    shopId: 2,
    shopName: 'Barbershop Hà Nội',
    service: 'Cắt tóc + Cạo râu',
    date: '2024-08-01',
    time: '16:30',
    duration: 60,
    price: 200000,
    status: 'completed',
    notes: 'Khách hàng VIP',
    createdAt: '2024-07-28 16:45:00'
  },
  {
    id: 4,
    customerName: 'Phạm Thị D',
    customerPhone: '0904444444',
    barberId: 1,
    barberName: 'Nguyễn Văn Cắt',
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    service: 'Massage đầu + Gội thảo dược',
    date: '2024-08-02',
    time: '10:00',
    duration: 30,
    price: 100000,
    status: 'pending',
    notes: 'Khách muốn thư giãn',
    createdAt: '2024-07-31 09:20:00'
  },
  {
    id: 5,
    customerName: 'Hoàng Văn E',
    customerPhone: '0905555555',
    barberId: 2,
    barberName: 'Trần Thị Kiều',
    shopId: 1,
    shopName: 'Barbershop Sài Gòn',
    service: 'Cắt tóc nam',
    date: '2024-08-02',
    time: '15:30',
    duration: 30,
    price: 80000,
    status: 'cancelled',
    notes: 'Khách hủy vì có việc đột xuất',
    createdAt: '2024-07-30 11:10:00'
  },
  {
    id: 6,
    customerName: 'Ngô Thị F',
    customerPhone: '0906666666',
    barberId: 3,
    barberName: 'Lê Minh Tài',
    shopId: 2,
    shopName: 'Barbershop Hà Nội',
    service: 'Uốn tóc xoăn',
    date: '2024-08-03',
    time: '13:00',
    duration: 180,
    price: 800000,
    status: 'pending',
    notes: 'Uốn xoăn tự nhiên, không quá tight',
    createdAt: '2024-07-31 15:45:00'
  }
];

export const sampleChatMessages = [
  {
    id: 1,
    customerId: 'customer_001',
    customerName: 'Nguyễn Văn A',
    customerAvatar: null,
    lastMessage: 'Chào admin, tôi muốn hỏi về giá cắt tóc',
    lastMessageTime: '2024-08-01 10:30:00',
    unreadCount: 2,
    status: 'online',
    messages: [
      {
        id: 1,
        senderId: 'customer_001',
        senderType: 'customer',
        message: 'Xin chào shop',
        timestamp: '2024-08-01 10:25:00',
        read: true
      },
      {
        id: 2,
        senderId: 'admin',
        senderType: 'admin',
        message: 'Chào bạn! Shop có thể hỗ trợ gì cho bạn ạ?',
        timestamp: '2024-08-01 10:26:00',
        read: true
      },
      {
        id: 3,
        senderId: 'customer_001',
        senderType: 'customer',
        message: 'Chào admin, tôi muốn hỏi về giá cắt tóc',
        timestamp: '2024-08-01 10:30:00',
        read: false
      }
    ]
  },
  {
    id: 2,
    customerId: 'customer_002',
    customerName: 'Trần Thị B',
    customerAvatar: null,
    lastMessage: 'Cảm ơn shop nhé!',
    lastMessageTime: '2024-08-01 09:15:00',
    unreadCount: 0,
    status: 'offline',
    messages: [
      {
        id: 1,
        senderId: 'customer_002',
        senderType: 'customer',
        message: 'Shop có làm nhuộm tóc không ạ?',
        timestamp: '2024-08-01 09:10:00',
        read: true
      },
      {
        id: 2,
        senderId: 'admin',
        senderType: 'admin',
        message: 'Có ạ, shop có đầy đủ dịch vụ nhuộm tóc với nhiều màu sắc',
        timestamp: '2024-08-01 09:12:00',
        read: true
      },
      {
        id: 3,
        senderId: 'customer_002',
        senderType: 'customer',
        message: 'Cảm ơn shop nhé!',
        timestamp: '2024-08-01 09:15:00',
        read: true
      }
    ]
  },
  {
    id: 3,
    customerId: 'customer_003',
    customerName: 'Lê Văn C',
    customerAvatar: null,
    lastMessage: 'Tôi muốn đặt lịch cho ngày mai',
    lastMessageTime: '2024-08-01 08:45:00',
    unreadCount: 1,
    status: 'online',
    messages: [
      {
        id: 1,
        senderId: 'customer_003',
        senderType: 'customer',
        message: 'Tôi muốn đặt lịch cho ngày mai',
        timestamp: '2024-08-01 08:45:00',
        read: false
      }
    ]
  }
];

export const expenseCategories = [
  { value: 'supplies', label: 'Vật tư', color: 'bg-blue-100 text-blue-800' },
  { value: 'utilities', label: 'Tiện ích', color: 'bg-green-100 text-green-800' },
  { value: 'rent', label: 'Thuê mặt bằng', color: 'bg-purple-100 text-purple-800' },
  { value: 'marketing', label: 'Marketing', color: 'bg-orange-100 text-orange-800' },
  { value: 'maintenance', label: 'Bảo trì', color: 'bg-red-100 text-red-800' },
  { value: 'salary', label: 'Lương', color: 'bg-indigo-100 text-indigo-800' },
  { value: 'other', label: 'Khác', color: 'bg-gray-100 text-gray-800' }
];

export const appointmentStatuses = [
  { value: 'pending', label: 'Chờ duyệt', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'confirmed', label: 'Đã duyệt', color: 'bg-green-100 text-green-800' },
  { value: 'completed', label: 'Hoàn thành', color: 'bg-blue-100 text-blue-800' },
  { value: 'cancelled', label: 'Đã hủy', color: 'bg-red-100 text-red-800' }
];

export const staffPositions = [
  'Thu ngân',
  'Lễ tân', 
  'Vệ sinh',
  'Bảo vệ',
  'Kế toán',
  'Quản lý',
  'Trợ lý'
];
