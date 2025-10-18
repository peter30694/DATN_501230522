# Hướng dẫn Setup Database và Chạy Dự án

## 🎉 Database đã được setup thành công!

### 📊 Dữ liệu đã được tạo:

- **Categories**: 4 danh mục sản phẩm
- **Products**: 9 sản phẩm mẫu
- **News**: 3 bài viết tin tức
- **Services**: 3 dịch vụ
- **Coupons**: 2 mã giảm giá
- **Admin User**: 1 tài khoản quản trị

### 🔑 Thông tin đăng nhập Admin:

- **Email**: admin@cabletalks.com
- **Password**: Admin@123

## 🚀 Cách chạy dự án:

### 1. Khởi động ứng dụng:
```bash
npm start
# hoặc
node app.js
```

### 2. Truy cập ứng dụng:
- **Frontend**: http://localhost:5000
- **Admin Panel**: http://localhost:5000/admin

### 3. Đăng nhập admin:
- Vào trang đăng nhập: http://localhost:5000/auth/login
- Sử dụng thông tin admin ở trên

## 📁 Cấu trúc dữ liệu đã tạo:

### Categories (Danh mục):
- Cáp công nghiệp (industrial)
- Cáp dân dụng (residential)
- Cáp điều khiển (control)
- Cáp mạng (network)

### Products (Sản phẩm):
- 9 sản phẩm mẫu với thông tin chi tiết
- Bao gồm thông số kỹ thuật, giá cả, tồn kho
- Phân loại theo danh mục

### News (Tin tức):
- 3 bài viết mẫu về:
  - Khai trương cửa hàng mới
  - Bảo trì hệ thống điện mùa mưa
  - Top 5 loại cáp điện tốt nhất

### Services (Dịch vụ):
- Tư vấn thiết kế hệ thống điện
- Lắp đặt hệ thống điện
- Bảo trì hệ thống điện

### Coupons (Mã giảm giá):
- WELCOME2024: Giảm 10% cho khách hàng mới
- SUMMER2024: Giảm 15% cho đơn hàng từ 1 triệu

## 🔧 Các script hữu ích:

### Setup toàn bộ database:
```bash
node scripts/setup-database.js
```

### Setup riêng lẻ:
```bash
# Thiết lập thư mục upload
node scripts/setup-upload-dirs.js

# Seed database
node scripts/seed-database.js

# Seed categories
node scripts/seed-categories.js

# Seed news
node scripts/seed-news.js
```

## 📝 Lưu ý quan trọng:

1. **Database**: Đã kết nối thành công với MongoDB Atlas
2. **Thư mục upload**: Đã được tạo tự động
3. **Admin account**: Đã được tạo sẵn để quản lý
4. **Dữ liệu mẫu**: Đầy đủ để test các tính năng

## 🛠️ Troubleshooting:

### Nếu gặp lỗi port đã được sử dụng:
```bash
# Kiểm tra process đang chạy
netstat -ano | findstr :5000

# Kill process nếu cần
taskkill /PID <PID> /F
```

### Nếu cần reset database:
```bash
# Chạy lại script setup
node scripts/setup-database.js
```

## ✅ Trạng thái hiện tại:

- ✅ Database đã được kết nối
- ✅ Dữ liệu đã được seed thành công
- ✅ Thư mục upload đã được tạo
- ✅ Admin account đã sẵn sàng
- ✅ Ứng dụng đã sẵn sàng chạy

---

**Dự án đã sẵn sàng để phát triển và test! 🎉**
