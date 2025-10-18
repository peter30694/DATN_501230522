# ⚡ Cable Talks – Node.js Project

Cable Talks là nền tảng bán hàng sản phẩm điện và đặt dịch vụ kỹ thuật, xây dựng trên Node.js/Express, MongoDB (Mongoose), EJS và Tailwind CSS, tích hợp thanh toán VNPay.

## 🚀 Quick Start
- Cài đặt, cấu hình môi trường và chạy dự án: xem `docs/INSTALL_RUN_GUIDE.md`.
- Môi trường (.env) mẫu: `docs/ENV.example`.

## 📚 Tài liệu chính
- Tổng quan dự án (ngắn gọn): `docs/EXECUTIVE_SUMMARY.md`
- Báo cáo tóm tắt (cấu trúc, ERD, luồng): `docs/PROJECT_REPORT_SUMMARY.md`
- Tài liệu đặc tả & kiểm thử (tùy chọn cho báo cáo):
  - `docs/SRS.md`
  - `docs/TEST_PLAN.md`

## 🧩 Tính năng
- Sản phẩm: danh mục, lọc theo thông số, chi tiết, đánh giá
- Giỏ hàng & Đơn hàng: mã giảm giá, kiểm tra tồn kho, hóa đơn PDF, email
- Thanh toán: COD, VNPay (checksum, trạng thái thanh toán)
- Dịch vụ: xem chi tiết, đặt lịch, kiểm tra trùng lịch, vòng đời trạng thái
- Admin: dashboard, quản lý sản phẩm/dịch vụ/đơn hàng/tin tức/coupons, người dùng
- Xác thực & phân quyền, upload tệp, logging

## 🏗️ Kiến trúc & CSDL
- Kiến trúc tổng thể, ERD, luồng chính: xem `docs/PROJECT_REPORT_SUMMARY.md`
- Mô tả collections & chỉ mục gợi ý: xem `docs/REPORT_DATABASE.md`

## 🛠️ Công nghệ
- Backend: Node.js (Express), EJS
- Database: MongoDB với Mongoose
- UI: Tailwind CSS
- Tích hợp: VNPay, Nodemailer, PDF

## 🗂️ Cấu trúc thư mục (rút gọn)
```
app.js
config/      controllers/   middleware/   models/   routes/
public/      views/         scripts/      util/     logs/
```

## 🧪 Scripts hữu ích
- Khởi tạo DB & thư mục upload: `node scripts/setup-database.js`, `node scripts/setup-upload-dirs.js`
- Seed dữ liệu: `node scripts/seed-categories.js`, `node scripts/seed-news.js`, `node scripts/seed-database.js`
- Chạy dev: `npm run dev`

## 🔒 Lưu ý bảo mật
- Không commit `.env`
- Đổi `SESSION_SECRET`, cấu hình SMTP & VNPay thật khi deploy

---
Nếu cần xuất PDF cho báo cáo, hãy dùng nội dung từ `docs/EXECUTIVE_SUMMARY.md` và `docs/PROJECT_REPORT_SUMMARY.md`.
