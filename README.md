# BarberShop Admin Dashboard

Ứng dụng web admin để quản lý chuỗi barbershop được xây dựng với React.js và Vite.

## 🎯 Tính năng chính

- **📊 Dashboard**: Tổng quan thống kê về doanh thu, lịch hẹn, và hoạt động
- **🏪 Quản lý Shop**: Thêm, sửa, xóa các cửa hàng barbershop
- **✂️ Quản lý Barber**: Quản lý thông tin barber, chuyên môn và đánh giá
- **💰 Quản lý Chi tiêu**: Theo dõi các khoản chi tiêu theo danh mục
- **👥 Quản lý Nhân viên**: Quản lý thông tin nhân viên, lương và lịch làm việc
- **📅 Quản lý Lịch hẹn**: Duyệt, hủy và theo dõi trạng thái lịch hẹn
- **💬 Chat với User**: Trao đổi trực tiếp với khách hàng

## 🛠️ Công nghệ sử dụng

- **React.js** - Thư viện frontend
- **Vite** - Build tool nhanh
- **React Router** - Điều hướng
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Recharts** - Biểu đồ và charts
- **Axios** - HTTP client
- **Socket.io** - Real-time chat
- **Date-fns** - Xử lý ngày tháng

## 🚀 Cài đặt và chạy dự án

### Yêu cầu hệ thống

- Node.js 16+
- npm hoặc yarn

### Cài đặt dependencies

```bash
npm install
```

### Chạy development server

```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

### Build production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## 📁 Cấu trúc dự án

```
src/
├── components/          # React components
│   └── Layout.jsx      # Layout chính
├── pages/              # Các trang chính
│   ├── Dashboard.jsx
│   ├── ShopManagement.jsx
│   ├── BarberManagement.jsx
│   ├── ExpenseManagement.jsx
│   ├── StaffManagement.jsx
│   ├── AppointmentManagement.jsx
│   └── Chat.jsx
├── services/           # API services
├── context/            # React contexts
├── utils/              # Utility functions
├── App.jsx             # App component chính
└── main.jsx           # Entry point
```

## 🎨 Design System

- **Primary Color**: Orange (#F97316)
- **Secondary Color**: Gray (#64748B)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)

## 📱 Responsive Design

Ứng dụng được thiết kế responsive, hoạt động tốt trên:

- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🔮 Tính năng tương lai

- [ ] Tích hợp API backend thực tế
- [ ] Authentication và authorization
- [ ] Notifications push
- [ ] Export báo cáo
- [ ] Đa ngôn ngữ
- [ ] Dark mode
- [ ] Progressive Web App (PWA)

## 🤝 Đóng góp

1. Fork dự án
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📝 License

Dự án này được phân phối dưới giấy phép MIT. Xem file `LICENSE` để biết thêm chi tiết.
