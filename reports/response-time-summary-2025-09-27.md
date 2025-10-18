# 📊 TÓM TẮT THỐNG KÊ PHÂN VỊ THỜI GIAN ĐÁP ỨNG

**Ngày tạo:** 12:17:22 27/9/2025

## 📈 Tổng quan hệ thống

- **Tổng số requests:** 16,983
- **Số routes được phân tích:** 739
- **Thời gian đáp ứng trung bình:** 181.21ms

## 🎯 Phân tích hiệu suất

### ⚡ Routes nhanh nhất (P95 < 100ms): 739
- GET /images/default-product.jpg: P95 = 95.0ms (4483 requests)
- GET /: P95 = 95.0ms (889 requests)
- GET /products: P95 = 95.0ms (602 requests)
- GET /admin/services: P95 = 95.0ms (443 requests)
- GET /auth/login: P95 = 95.0ms (434 requests)

### 🐌 Routes cần tối ưu (P95 > 1000ms): 0

### 🔥 Routes có traffic cao nhất:
- /images/default-product.jpg: 4,483 requests (P95: 70.0ms)
- /: 889 requests (P95: 278.6ms)
- /products: 602 requests (P95: 305.9ms)
- /admin/services: 443 requests (P95: 572.1ms)
- /auth/login: 434 requests (P95: 47.0ms)

## 💡 Khuyến nghị tối ưu

### ✅ Điểm tốt:
- Có 739 routes có hiệu suất tốt (P95 < 100ms)
- Hệ thống có khả năng xử lý traffic ổn định

## 📊 Biểu đồ phân bố thời gian đáp ứng

```
Thời gian đáp ứng (ms)
0-100ms    ████████████████████████████████████████ (Nhanh)
100-500ms  ████████████████████████████████████████ (Trung bình)
500-1000ms ████████████████████████████████████████ (Chậm)
>1000ms    ████████████████████████████████████████ (Rất chậm)
```