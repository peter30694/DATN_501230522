# 📊 TRÍCH XUẤT BÁO CÁO THỐNG KÊ PHÂN VỊ THỜI GIAN ĐÁP ỨNG

**Ngày tạo:** 27/9/2025  
**Nguồn:** response-time-percentiles-2025-09-27.md

## 📈 TỔNG QUAN HỆ THỐNG

- **Tổng số requests:** 16,983
- **Số routes được phân tích:** 739
- **Thời gian đáp ứng trung bình:** 181.21ms
- **Files log đã phân tích:** 15 files (từ 19/7/2025 đến 26/9/2025)

## 🔥 TOP 10 ROUTES CÓ NHIỀU REQUEST NHẤT

| Thứ hạng | Route | Method | Requests | P50 (ms) | P90 (ms) | P95 (ms) | P99 (ms) | Đánh giá |
|----------|-------|--------|----------|----------|----------|----------|----------|----------|
| 1 | `/images/default-product.jpg` | GET | 4,483 | 50.0 | 63.0 | 70.0 | 507.0 | ⚡ Rất nhanh |
| 2 | `/` | GET | 889 | 146.0 | 256.0 | 278.6 | 495.2 | 🟡 Trung bình |
| 3 | `/products` | GET | 602 | 235.0 | 291.0 | 305.9 | 738.0 | 🟡 Trung bình |
| 4 | `/admin/services` | GET | 443 | 286.0 | 397.6 | 572.1 | 918.1 | 🟠 Chậm |
| 5 | `/auth/login` | GET | 434 | 13.0 | 29.0 | 47.0 | 107.5 | ⚡ Rất nhanh |
| 6 | `/admin/dashboard` | GET | 396 | 635.5 | 928.0 | 1069.0 | 3553.7 | 🔴 Rất chậm |
| 7 | `/services` | GET | 351 | 199.0 | 249.0 | 274.0 | 455.5 | 🟡 Trung bình |
| 8 | `/admin/reviews` | GET | 335 | 501.0 | 827.0 | 909.0 | 1027.3 | 🔴 Rất chậm |
| 9 | `/auth/login` | POST | 320 | 550.0 | 685.2 | 807.7 | 915.5 | 🟠 Chậm |
| 10 | `/admin/products` | GET | 315 | 222.0 | 292.6 | 313.6 | 422.8 | 🟡 Trung bình |

## ⚠️ TOP 10 ROUTES CHẬM NHẤT (P95)

| Thứ hạng | Route | Method | Requests | P95 (ms) | P99 (ms) | Max (ms) | Mức độ ưu tiên |
|----------|-------|--------|----------|----------|----------|----------|----------------|
| 1 | `/admin/accounts/create` | POST | 14 | 7,393.2 | 8,605.8 | 8,909 | 🚨 Cực cao |
| 2 | `/admin/newsletter/send` | POST | 11 | 5,893.0 | 5,906.6 | 5,910 | 🚨 Cực cao |
| 3 | `/auth/profile/change-password` | POST | 22 | 3,899.8 | 4,184.0 | 4,259 | 🚨 Cực cao |
| 4 | `/auth/signup` | POST | 15 | 3,718.5 | 3,967.7 | 4,030 | 🚨 Cực cao |
| 5 | `/admin/accounts/:id/change-password` | POST | 6 | 3,710.8 | 3,831.0 | 3,861 | 🚨 Cực cao |
| 6 | `/contact` | POST | 6 | 3,527.5 | 3,611.1 | 3,632 | 🚨 Cực cao |
| 7 | `/admin/orders/:id/resend-invoice` | POST | 6 | 3,477.8 | 3,520.4 | 3,531 | 🚨 Cực cao |
| 8 | `/vnpay/return` | GET | 33 | 3,434.4 | 3,470.7 | 3,479 | 🚨 Cực cao |
| 9 | `/auth/forgot-password` | POST | 5 | 3,371.2 | 3,383.0 | 3,386 | 🚨 Cực cao |
| 10 | `/newsletter/subscribe` | POST | 14 | 3,312.9 | 3,602.6 | 3,675 | 🚨 Cực cao |

## 🎯 PHÂN TÍCH HIỆU SUẤT THEO NHÓM

### ⚡ Routes nhanh (P95 < 100ms)
- **Số lượng:** 2 routes
- **Ví dụ:** `/auth/login` (GET), `/images/default-product.jpg`
- **Đánh giá:** Hiệu suất tốt, không cần tối ưu

### 🟡 Routes trung bình (100ms ≤ P95 < 500ms)
- **Số lượng:** 4 routes
- **Ví dụ:** `/`, `/products`, `/services`, `/admin/products`
- **Đánh giá:** Chấp nhận được, có thể cải thiện

### 🟠 Routes chậm (500ms ≤ P95 < 1000ms)
- **Số lượng:** 3 routes
- **Ví dụ:** `/admin/services`, `/auth/login` (POST)
- **Đánh giá:** Cần tối ưu database queries

### 🔴 Routes rất chậm (P95 ≥ 1000ms)
- **Số lượng:** 1 route chính
- **Ví dụ:** `/admin/dashboard`, `/admin/reviews`
- **Đánh giá:** Cần tối ưu ngay lập tức

## 📊 PHÂN TÍCH THEO LOẠI ROUTE

### 🏠 Routes Frontend (User-facing)
- **Routes chính:** `/`, `/products`, `/services`
- **Hiệu suất:** Trung bình (200-300ms)
- **Khuyến nghị:** Tối ưu database queries, sử dụng caching

### 🔐 Routes Authentication
- **Routes chính:** `/auth/login`, `/auth/signup`, `/auth/forgot-password`
- **Hiệu suất:** Rất khác biệt (47ms - 3,700ms)
- **Khuyến nghị:** Tối ưu POST operations, kiểm tra email service

### 👨‍💼 Routes Admin
- **Routes chính:** `/admin/dashboard`, `/admin/services`, `/admin/reviews`
- **Hiệu suất:** Chậm (500ms - 1,000ms+)
- **Khuyến nghị:** Tối ưu database, sử dụng pagination, lazy loading

### 📧 Routes Communication
- **Routes chính:** `/contact`, `/newsletter/subscribe`, `/admin/newsletter/send`
- **Hiệu suất:** Rất chậm (3,000ms+)
- **Khuyến nghị:** Tối ưu email service, sử dụng queue system

## 💡 KHUYẾN NGHỊ TỐI ƯU

### 🚨 Ưu tiên cao (Cần làm ngay)
1. **Tối ưu routes admin có P95 > 1000ms**
   - `/admin/dashboard`: 1,069ms → mục tiêu < 500ms
   - `/admin/reviews`: 909ms → mục tiêu < 500ms

2. **Tối ưu POST operations**
   - `/auth/signup`: 3,719ms → mục tiêu < 1,000ms
   - `/contact`: 3,528ms → mục tiêu < 1,000ms
   - `/newsletter/subscribe`: 3,313ms → mục tiêu < 1,000ms

### ⚠️ Ưu tiên trung bình
1. **Cải thiện thời gian đáp ứng trung bình**
   - Hiện tại: 181ms → mục tiêu < 150ms
   - Tối ưu database indexes
   - Sử dụng Redis caching

2. **Tối ưu routes có traffic cao**
   - `/products`: 306ms → mục tiêu < 200ms
   - `/admin/services`: 572ms → mục tiêu < 400ms

### ✅ Điểm tốt cần duy trì
1. **Routes login GET**: Hiệu suất tốt (47ms)
2. **Static files**: Hiệu suất tốt (70ms)
3. **Hệ thống ổn định**: Không có lỗi 500 nhiều

## 📈 BIỂU ĐỒ PHÂN BỐ HIỆU SUẤT

```
Thời gian đáp ứng (ms)
0-100ms    ████████████████████████████████████████ (2 routes) - Rất nhanh
100-500ms  ████████████████████████████████████████ (4 routes) - Trung bình  
500-1000ms ████████████████████████████████████████ (3 routes) - Chậm
>1000ms    ████████████████████████████████████████ (1 route)  - Rất chậm
```

## 🔧 CÁC BIỆN PHÁP TỐI ƯU ĐỀ XUẤT

### 1. Database Optimization
- Thêm indexes cho các queries thường dùng
- Sử dụng database connection pooling
- Tối ưu các queries phức tạp

### 2. Caching Strategy
- Redis cache cho routes có traffic cao
- Browser caching cho static files
- Session caching cho admin routes

### 3. Code Optimization
- Lazy loading cho admin dashboard
- Pagination cho danh sách dài
- Async processing cho email operations

### 4. Infrastructure
- CDN cho static files
- Load balancer nếu cần
- Monitoring và alerting

## 📊 KẾT LUẬN

Hệ thống có **hiệu suất trung bình** với một số điểm cần cải thiện:

**✅ Điểm mạnh:**
- Routes authentication GET có hiệu suất tốt
- Static files được tối ưu tốt
- Hệ thống ổn định, ít lỗi

**⚠️ Điểm cần cải thiện:**
- Routes admin chậm (dashboard, reviews)
- POST operations rất chậm (signup, contact, newsletter)
- Thời gian đáp ứng trung bình hơi cao

**🎯 Mục tiêu tối ưu:**
- Giảm P95 của routes chậm nhất xuống < 1000ms
- Cải thiện thời gian đáp ứng trung bình xuống < 150ms
- Tối ưu các routes có traffic cao

---
*Báo cáo được tạo tự động từ 16,983 requests trong 15 files log từ 19/7/2025 đến 26/9/2025*
