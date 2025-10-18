# 📊 BÁO CÁO THỐNG KÊ PHÂN VỊ THỜI GIAN ĐÁP ỨNG THEO ROUTE

**Thời gian tạo báo cáo:** 12:15:41 27/9/2025

**Tổng số routes:** 739

## 📈 Tổng quan

- **Tổng số requests:** 16,983
- **Thời gian đáp ứng trung bình:** 181.21ms

## 🔥 Top 10 Routes có nhiều request nhất

| Route | Method | Requests | Avg (ms) | P50 (ms) | P90 (ms) | P95 (ms) | P99 (ms) |
|-------|--------|----------|----------|----------|----------|----------|----------|
| /images/default-product.jpg | GET | 4,483 | 61.3 | 50.0 | 63.0 | 70.0 | 507.0 |
| / | GET | 889 | 169.0 | 146.0 | 256.0 | 278.6 | 495.2 |
| /products | GET | 602 | 226.7 | 235.0 | 291.0 | 305.9 | 738.0 |
| /admin/services | GET | 443 | 311.5 | 286.0 | 397.6 | 572.1 | 918.1 |
| /auth/login | GET | 434 | 17.8 | 13.0 | 29.0 | 47.0 | 107.5 |
| /admin/dashboard | GET | 396 | 653.7 | 635.5 | 928.0 | 1069.0 | 3553.7 |
| /services | GET | 351 | 208.4 | 199.0 | 249.0 | 274.0 | 455.5 |
| /admin/reviews | GET | 335 | 500.0 | 501.0 | 827.0 | 909.0 | 1027.3 |
| /auth/login | POST | 320 | 437.9 | 550.0 | 685.2 | 807.7 | 915.5 |
| /admin/products | GET | 315 | 224.2 | 222.0 | 292.6 | 313.6 | 422.8 |

## ⚠️ Top 10 Routes chậm nhất (P95)

| Route | Method | Requests | P95 (ms) | P99 (ms) | Max (ms) |
|-------|--------|----------|----------|----------|----------|
| /admin/accounts/create | POST | 14 | 7393.2 | 8605.8 | 8909 |
| /admin/newsletter/send | POST | 11 | 5893.0 | 5906.6 | 5910 |
| /auth/profile/change-password | POST | 22 | 3899.8 | 4184.0 | 4259 |
| /auth/signup | POST | 15 | 3718.5 | 3967.7 | 4030 |
| /admin/accounts/:idd202bb853b3640b10bc38/change-password | POST | 6 | 3710.8 | 3831.0 | 3861 |
| /contact | POST | 6 | 3527.5 | 3611.1 | 3632 |
| /admin/orders/:idd051c0a45f7cb0564644/resend-invoice | POST | 6 | 3477.8 | 3520.4 | 3531 |
| /vnpay/return | GET | 33 | 3434.4 | 3470.7 | 3479 |
| /auth/forgot-password | POST | 5 | 3371.2 | 3383.0 | 3386 |
| /newsletter/subscribe | POST | 14 | 3312.9 | 3602.6 | 3675 |

## 📋 Chi tiết từng Route

### 1. GET /images/default-product.jpg

**URL mẫu:** /images/default-product.jpg

**Số lượng requests:** 4,483

**Thời gian đáp ứng:**

- Trung bình: 61.25ms

- P50 (median): 50.00ms

- P90: 63.00ms

- P95: 70.00ms

- P99: 507.00ms

- Min: 8ms

- Max: 876ms

**Status codes:** 302 (2707), 404 (1776)

---

### 2. GET /

**URL mẫu:** /, /?logout=success, /?

**Số lượng requests:** 889

**Thời gian đáp ứng:**

- Trung bình: 169.00ms

- P50 (median): 146.00ms

- P90: 256.00ms

- P95: 278.60ms

- P99: 495.20ms

- Min: 40ms

- Max: 959ms

**Status codes:** 304 (532), 200 (297), 302 (55), 500 (5)

---

### 3. GET /products

**URL mẫu:** /products, /products?category=dog, /products?category=cat

**Số lượng requests:** 602

**Thời gian đáp ứng:**

- Trung bình: 226.69ms

- P50 (median): 235.00ms

- P90: 291.00ms

- P95: 305.95ms

- P99: 738.03ms

- Min: 56ms

- Max: 2620ms

**Status codes:** 200 (323), 304 (270), 500 (8), 302 (1)

---

### 4. GET /admin/services

**URL mẫu:** /admin/services, /admin/services?search=&category=&status=&sort=, /admin/services?search=&category=Tr%C3%B4ng+gi%E1%BB%AF&status=&sort=

**Số lượng requests:** 443

**Thời gian đáp ứng:**

- Trung bình: 311.52ms

- P50 (median): 286.00ms

- P90: 397.60ms

- P95: 572.10ms

- P99: 918.08ms

- Min: 5ms

- Max: 2045ms

**Status codes:** 304 (232), 200 (187), 500 (22), 302 (2)

---

### 5. GET /auth/login

**URL mẫu:** /auth/login, /auth/login?error=invalid

**Số lượng requests:** 434

**Thời gian đáp ứng:**

- Trung bình: 17.84ms

- P50 (median): 13.00ms

- P90: 29.00ms

- P95: 47.00ms

- P99: 107.52ms

- Min: 4ms

- Max: 298ms

**Status codes:** 200 (303), 304 (101), 302 (21), 500 (9)

---

### 6. GET /admin/dashboard

**URL mẫu:** /admin/dashboard

**Số lượng requests:** 396

**Thời gian đáp ứng:**

- Trung bình: 653.70ms

- P50 (median): 635.50ms

- P90: 928.00ms

- P95: 1069.00ms

- P99: 3553.70ms

- Min: 2ms

- Max: 5177ms

**Status codes:** 304 (181), 200 (167), 500 (28), 302 (18), 403 (2)

---

### 7. GET /services

**URL mẫu:** /services, /services?page=2&search=&category=&sort=, /services?page=1&search=&category=&sort=

**Số lượng requests:** 351

**Thời gian đáp ứng:**

- Trung bình: 208.40ms

- P50 (median): 199.00ms

- P90: 249.00ms

- P95: 274.00ms

- P99: 455.50ms

- Min: 42ms

- Max: 1510ms

**Status codes:** 304 (177), 200 (174)

---

### 8. GET /admin/reviews

**URL mẫu:** /admin/reviews, /admin/reviews?search=ng%C6%B0%E1%BB%9Di&status=, /admin/reviews?search=&status=pending

**Số lượng requests:** 335

**Thời gian đáp ứng:**

- Trung bình: 500.01ms

- P50 (median): 501.00ms

- P90: 827.00ms

- P95: 909.00ms

- P99: 1027.30ms

- Min: 171ms

- Max: 1396ms

**Status codes:** 304 (166), 200 (160), 500 (9)

---

### 9. POST /auth/login

**URL mẫu:** /auth/login

**Số lượng requests:** 320

**Thời gian đáp ứng:**

- Trung bình: 437.94ms

- P50 (median): 550.00ms

- P90: 685.20ms

- P95: 807.70ms

- P99: 915.48ms

- Min: 7ms

- Max: 1423ms

**Status codes:** 302 (248), 200 (71), 500 (1)

---

### 10. GET /admin/products

**URL mẫu:** /admin/products, /admin/products?limit=10&page=2, /admin/products?search=&category=dog

**Số lượng requests:** 315

**Thời gian đáp ứng:**

- Trung bình: 224.20ms

- P50 (median): 222.00ms

- P90: 292.60ms

- P95: 313.60ms

- P99: 422.76ms

- Min: 128ms

- Max: 672ms

**Status codes:** 304 (157), 200 (138), 500 (20)

---

### 11. GET /admin/accounts

**URL mẫu:** /admin/accounts

**Số lượng requests:** 260

**Thời gian đáp ứng:**

- Trung bình: 200.37ms

- P50 (median): 191.50ms

- P90: 266.10ms

- P95: 297.25ms

- P99: 337.87ms

- Min: 126ms

- Max: 1546ms

**Status codes:** 304 (171), 200 (88), 500 (1)

---

### 12. GET /admin/coupons

**URL mẫu:** /admin/coupons, /admin/coupons?page=2, /admin/coupons?page=1

**Số lượng requests:** 243

**Thời gian đáp ứng:**

- Trung bình: 186.98ms

- P50 (median): 172.00ms

- P90: 252.60ms

- P95: 269.90ms

- P99: 344.12ms

- Min: 73ms

- Max: 608ms

**Status codes:** 304 (138), 200 (102), 500 (3)

---

### 13. POST /auth/logout

**URL mẫu:** /auth/logout

**Số lượng requests:** 234

**Thời gian đáp ứng:**

- Trung bình: 110.56ms

- P50 (median): 104.00ms

- P90: 128.40ms

- P95: 140.05ms

- P99: 260.18ms

- Min: 85ms

- Max: 363ms

**Status codes:** 302 (234)

---

### 14. GET /.well-known/appspecific/com.chrome.devtools.json

**URL mẫu:** /.well-known/appspecific/com.chrome.devtools.json

**Số lượng requests:** 233

**Thời gian đáp ứng:**

- Trung bình: 69.44ms

- P50 (median): 57.00ms

- P90: 132.20ms

- P95: 215.00ms

- P99: 421.36ms

- Min: 4ms

- Max: 508ms

**Status codes:** 404 (233)

---

### 15. POST /cart/add

**URL mẫu:** /cart/add

**Số lượng requests:** 227

**Thời gian đáp ứng:**

- Trung bình: 96.11ms

- P50 (median): 96.00ms

- P90: 110.00ms

- P95: 116.70ms

- P99: 127.22ms

- Min: 41ms

- Max: 337ms

**Status codes:** 200 (219), 400 (8)

---

### 16. GET /cart

**URL mẫu:** /cart

**Số lượng requests:** 226

**Thời gian đáp ứng:**

- Trung bình: 60.50ms

- P50 (median): 63.00ms

- P90: 81.00ms

- P95: 92.00ms

- P99: 115.50ms

- Min: 6ms

- Max: 154ms

**Status codes:** 200 (174), 304 (48), 500 (4)

---

### 17. GET /admin/orders

**URL mẫu:** /admin/orders, /admin/orders?search=&status=, /admin/orders?user=687aeaee3c54691df58a9d25

**Số lượng requests:** 224

**Thời gian đáp ứng:**

- Trung bình: 199.00ms

- P50 (median): 184.50ms

- P90: 268.80ms

- P95: 289.00ms

- P99: 362.31ms

- Min: 120ms

- Max: 562ms

**Status codes:** 304 (125), 200 (98), 500 (1)

---

### 18. GET /admin/news

**URL mẫu:** /admin/news

**Số lượng requests:** 215

**Thời gian đáp ứng:**

- Trung bình: 206.64ms

- P50 (median): 162.00ms

- P90: 267.40ms

- P95: 566.30ms

- P99: 1032.16ms

- Min: 91ms

- Max: 1205ms

**Status codes:** 304 (140), 200 (75)

---

### 19. GET /admin/:id

**URL mẫu:** /admin/1440, /admin/45, /admin/120

**Số lượng requests:** 211

**Thời gian đáp ứng:**

- Trung bình: 69.17ms

- P50 (median): 60.00ms

- P90: 95.00ms

- P95: 114.50ms

- P99: 202.00ms

- Min: 42ms

- Max: 367ms

**Status codes:** 404 (211)

---

### 20. GET /news

**URL mẫu:** /news

**Số lượng requests:** 210

**Thời gian đáp ứng:**

- Trung bình: 99.30ms

- P50 (median): 75.00ms

- P90: 132.20ms

- P95: 184.75ms

- P99: 423.30ms

- Min: 5ms

- Max: 1361ms

**Status codes:** 304 (120), 200 (90)

---

### 21. POST /cart-update-quantity

**URL mẫu:** /cart-update-quantity

**Số lượng requests:** 196

**Thời gian đáp ứng:**

- Trung bình: 79.28ms

- P50 (median): 89.00ms

- P90: 115.50ms

- P95: 141.50ms

- P99: 256.70ms

- Min: 1ms

- Max: 386ms

**Status codes:** 200 (128), 302 (32), 400 (32), 500 (4)

---

### 22. GET /images/image_3.jpg

**URL mẫu:** /images/image_3.jpg

**Số lượng requests:** 181

**Thời gian đáp ứng:**

- Trung bình: 71.39ms

- P50 (median): 52.00ms

- P90: 82.00ms

- P95: 138.00ms

- P99: 509.40ms

- Min: 5ms

- Max: 517ms

**Status codes:** 302 (95), 404 (61), 304 (22), 200 (3)

---

### 23. POST /check-stock

**URL mẫu:** /check-stock

**Số lượng requests:** 179

**Thời gian đáp ứng:**

- Trung bình: 110.15ms

- P50 (median): 95.00ms

- P90: 153.00ms

- P95: 238.50ms

- P99: 392.50ms

- Min: 46ms

- Max: 648ms

**Status codes:** 200 (179)

---

### 24. GET /images/gallery-2.jpg

**URL mẫu:** /images/gallery-2.jpg

**Số lượng requests:** 171

**Thời gian đáp ứng:**

- Trung bình: 77.62ms

- P50 (median): 51.00ms

- P90: 90.00ms

- P95: 263.50ms

- P99: 510.30ms

- Min: 6ms

- Max: 517ms

**Status codes:** 302 (95), 404 (62), 304 (11), 200 (3)

---

### 25. GET /auth/orders

**URL mẫu:** /auth/orders

**Số lượng requests:** 159

**Thời gian đáp ứng:**

- Trung bình: 198.58ms

- P50 (median): 190.00ms

- P90: 255.80ms

- P95: 270.00ms

- P99: 359.84ms

- Min: 129ms

- Max: 865ms

**Status codes:** 200 (116), 304 (43)

---

### 26. GET /images/gallery-4.jpg

**URL mẫu:** /images/gallery-4.jpg

**Số lượng requests:** 159

**Thời gian đáp ứng:**

- Trung bình: 79.75ms

- P50 (median): 50.00ms

- P90: 110.20ms

- P95: 278.10ms

- P99: 510.26ms

- Min: 8ms

- Max: 513ms

**Status codes:** 302 (95), 404 (62), 200 (1), 304 (1)

---

### 27. GET /images/services/default-service.png

**URL mẫu:** /images/services/default-service.png

**Số lượng requests:** 159

**Thời gian đáp ứng:**

- Trung bình: 33.90ms

- P50 (median): 17.00ms

- P90: 69.20ms

- P95: 72.10ms

- P99: 101.90ms

- Min: 1ms

- Max: 235ms

**Status codes:** 304 (158), 200 (1)

---

### 28. GET /auth/profile

**URL mẫu:** /auth/profile, /auth/profile?success=updated, /auth/profile?success=password

**Số lượng requests:** 135

**Thời gian đáp ứng:**

- Trung bình: 134.24ms

- P50 (median): 152.00ms

- P90: 188.60ms

- P95: 199.00ms

- P99: 219.56ms

- Min: 7ms

- Max: 288ms

**Status codes:** 200 (66), 304 (62), 500 (7)

---

### 29. GET /admin/contacts/stats

**URL mẫu:** /admin/contacts/stats

**Số lượng requests:** 134

**Thời gian đáp ứng:**

- Trung bình: 196.75ms

- P50 (median): 154.00ms

- P90: 379.90ms

- P95: 529.50ms

- P99: 691.15ms

- Min: 83ms

- Max: 757ms

**Status codes:** 304 (103), 200 (30), 501 (1)

---

### 30. GET /admin/contacts/data

**URL mẫu:** /admin/contacts/data, /admin/contacts/data?page=1&limit=10&tab=all&search=&status=&sort=newest, /admin/contacts/data?page=1&limit=10&tab=contact&search=&status=&sort=newest

**Số lượng requests:** 130

**Thời gian đáp ứng:**

- Trung bình: 249.67ms

- P50 (median): 203.00ms

- P90: 428.90ms

- P95: 586.10ms

- P99: 818.37ms

- Min: 82ms

- Max: 867ms

**Status codes:** 304 (92), 200 (37), 501 (1)

---

### 31. GET /images/gallery-5.jpg

**URL mẫu:** /images/gallery-5.jpg

**Số lượng requests:** 126

**Thời gian đáp ứng:**

- Trung bình: 84.44ms

- P50 (median): 53.00ms

- P90: 113.50ms

- P95: 418.00ms

- P99: 513.50ms

- Min: 8ms

- Max: 583ms

**Status codes:** 404 (65), 302 (61)

---

### 32. POST /favorites/toggle

**URL mẫu:** /favorites/toggle

**Số lượng requests:** 125

**Thời gian đáp ứng:**

- Trung bình: 222.30ms

- P50 (median): 241.00ms

- P90: 388.40ms

- P95: 410.60ms

- P99: 534.80ms

- Min: 3ms

- Max: 623ms

**Status codes:** 200 (71), 401 (35), 500 (18), 302 (1)

---

### 33. GET /images/gallery-6.jpg

**URL mẫu:** /images/gallery-6.jpg

**Số lượng requests:** 125

**Thời gian đáp ứng:**

- Trung bình: 94.29ms

- P50 (median): 56.00ms

- P90: 195.20ms

- P95: 494.80ms

- P99: 508.76ms

- Min: 9ms

- Max: 517ms

**Status codes:** 404 (71), 302 (54)

---

### 34. GET /images/news/default-news.png

**URL mẫu:** /images/news/default-news.png

**Số lượng requests:** 122

**Thời gian đáp ứng:**

- Trung bình: 34.05ms

- P50 (median): 33.00ms

- P90: 70.00ms

- P95: 72.00ms

- P99: 104.01ms

- Min: 1ms

- Max: 170ms

**Status codes:** 304 (121), 200 (1)

---

### 35. GET /checkout

**URL mẫu:** /checkout

**Số lượng requests:** 119

**Thời gian đáp ứng:**

- Trung bình: 68.31ms

- P50 (median): 63.00ms

- P90: 77.00ms

- P95: 100.40ms

- P99: 170.68ms

- Min: 47ms

- Max: 338ms

**Status codes:** 200 (99), 304 (17), 500 (3)

---

### 36. GET /about

**URL mẫu:** /about

**Số lượng requests:** 118

**Thời gian đáp ứng:**

- Trung bình: 48.20ms

- P50 (median): 55.00ms

- P90: 70.30ms

- P95: 81.45ms

- P99: 92.32ms

- Min: 5ms

- Max: 196ms

**Status codes:** 304 (61), 200 (57)

---

### 37. GET /admin/contacts

**URL mẫu:** /admin/contacts

**Số lượng requests:** 111

**Thời gian đáp ứng:**

- Trung bình: 202.85ms

- P50 (median): 199.00ms

- P90: 267.00ms

- P95: 342.00ms

- P99: 462.30ms

- Min: 88ms

- Max: 526ms

**Status codes:** 304 (75), 200 (32), 500 (3), 302 (1)

---

### 38. GET /favorites

**URL mẫu:** /favorites

**Số lượng requests:** 104

**Thời gian đáp ứng:**

- Trung bình: 171.79ms

- P50 (median): 164.00ms

- P90: 262.20ms

- P95: 283.25ms

- P99: 314.82ms

- Min: 4ms

- Max: 381ms

**Status codes:** 200 (61), 304 (28), 302 (9), 500 (6)

---

### 39. GET /contact

**URL mẫu:** /contact

**Số lượng requests:** 97

**Thời gian đáp ứng:**

- Trung bình: 48.88ms

- P50 (median): 55.00ms

- P90: 73.00ms

- P95: 82.20ms

- P99: 115.44ms

- Min: 6ms

- Max: 246ms

**Status codes:** 200 (55), 304 (42)

---

### 40. POST /orders

**URL mẫu:** /orders

**Số lượng requests:** 86

**Thời gian đáp ứng:**

- Trung bình: 526.66ms

- P50 (median): 539.50ms

- P90: 702.50ms

- P95: 737.50ms

- P99: 927.75ms

- Min: 179ms

- Max: 983ms

**Status codes:** 200 (69), 500 (11), 400 (4), 409 (2)

---

### 41. GET /auth/profile/edit

**URL mẫu:** /auth/profile/edit

**Số lượng requests:** 80

**Thời gian đáp ứng:**

- Trung bình: 62.39ms

- P50 (median): 62.00ms

- P90: 75.00ms

- P95: 81.00ms

- P99: 86.26ms

- Min: 42ms

- Max: 91ms

**Status codes:** 200 (48), 304 (31), 500 (1)

---

### 42. POST /validate-coupon

**URL mẫu:** /validate-coupon

**Số lượng requests:** 69

**Thời gian đáp ứng:**

- Trung bình: 120.16ms

- P50 (median): 120.00ms

- P90: 146.00ms

- P95: 172.00ms

- P99: 201.00ms

- Min: 81ms

- Max: 201ms

**Status codes:** 200 (69)

---

### 43. GET /services/:idb065e454e62e6b004b2b1/available-slots

**URL mẫu:** /services/687b065e454e62e6b004b2b1/available-slots?date=0002-07-22, /services/687b065e454e62e6b004b2b1/available-slots?date=0020-07-22, /services/687b065e454e62e6b004b2b1/available-slots?date=0202-07-22

**Số lượng requests:** 66

**Thời gian đáp ứng:**

- Trung bình: 140.52ms

- P50 (median): 139.00ms

- P90: 161.50ms

- P95: 164.50ms

- P99: 178.15ms

- Min: 118ms

- Max: 184ms

**Status codes:** 304 (38), 200 (28)

---

### 44. GET /auth/profile/change-password

**URL mẫu:** /auth/profile/change-password

**Số lượng requests:** 60

**Thời gian đáp ứng:**

- Trung bình: 62.97ms

- P50 (median): 60.00ms

- P90: 74.10ms

- P95: 77.00ms

- P99: 119.18ms

- Min: 46ms

- Max: 177ms

**Status codes:** 200 (38), 304 (18), 500 (4)

---

### 45. GET /admin/newsletter

**URL mẫu:** /admin/newsletter

**Số lượng requests:** 56

**Thời gian đáp ứng:**

- Trung bình: 109.34ms

- P50 (median): 105.50ms

- P90: 132.00ms

- P95: 155.00ms

- P99: 170.70ms

- Min: 80ms

- Max: 174ms

**Status codes:** 304 (36), 200 (17), 500 (3)

---

### 46. GET /images/services/service-3.jpg

**URL mẫu:** /images/services/service-3.jpg

**Số lượng requests:** 56

**Thời gian đáp ứng:**

- Trung bình: 45.34ms

- P50 (median): 52.00ms

- P90: 72.00ms

- P95: 75.00ms

- P99: 115.50ms

- Min: 2ms

- Max: 154ms

**Status codes:** 304 (53), 200 (3)

---

### 47. GET /images/services/service-1.jpg

**URL mẫu:** /images/services/service-1.jpg

**Số lượng requests:** 54

**Thời gian đáp ứng:**

- Trung bình: 47.17ms

- P50 (median): 50.50ms

- P90: 70.70ms

- P95: 74.00ms

- P99: 107.03ms

- Min: 1ms

- Max: 133ms

**Status codes:** 304 (50), 200 (4)

---

### 48. GET /images/services/service-2.jpg

**URL mẫu:** /images/services/service-2.jpg

**Số lượng requests:** 52

**Thời gian đáp ứng:**

- Trung bình: 46.81ms

- P50 (median): 53.00ms

- P90: 74.00ms

- P95: 77.45ms

- P99: 111.87ms

- Min: 1ms

- Max: 144ms

**Status codes:** 304 (49), 200 (3)

---

### 49. GET /auth/signup

**URL mẫu:** /auth/signup

**Số lượng requests:** 50

**Thời gian đáp ứng:**

- Trung bình: 17.34ms

- P50 (median): 14.00ms

- P90: 26.40ms

- P95: 32.00ms

- P99: 91.10ms

- Min: 4ms

- Max: 145ms

**Status codes:** 304 (27), 200 (23)

---

### 50. GET /admin/accounts/statistics

**URL mẫu:** /admin/accounts/statistics

**Số lượng requests:** 42

**Thời gian đáp ứng:**

- Trung bình: 266.95ms

- P50 (median): 200.50ms

- P90: 251.10ms

- P95: 285.35ms

- P99: 2041.31ms

- Min: 53ms

- Max: 2045ms

**Status codes:** 200 (16), 304 (16), 404 (10)

---

### 51. GET /admin/reports

**URL mẫu:** /admin/reports

**Số lượng requests:** 41

**Thời gian đáp ứng:**

- Trung bình: 181.71ms

- P50 (median): 163.00ms

- P90: 190.00ms

- P95: 353.00ms

- P99: 534.60ms

- Min: 109ms

- Max: 537ms

**Status codes:** 304 (28), 200 (13)

---

### 52. GET /admin/services/add

**URL mẫu:** /admin/services/add

**Số lượng requests:** 40

**Thời gian đáp ứng:**

- Trung bình: 94.60ms

- P50 (median): 90.50ms

- P90: 132.50ms

- P95: 145.40ms

- P99: 203.02ms

- Min: 50ms

- Max: 235ms

**Status codes:** 200 (27), 304 (13)

---

### 53. POST /reviews/submit

**URL mẫu:** /reviews/submit

**Số lượng requests:** 39

**Thời gian đáp ứng:**

- Trung bình: 599.92ms

- P50 (median): 291.00ms

- P90: 1570.00ms

- P95: 2002.90ms

- P99: 2186.48ms

- Min: 2ms

- Max: 2283ms

**Status codes:** 200 (15), 401 (7), 429 (7), 409 (5), 302 (4), 400 (1)

---

### 54. POST /admin/news/add

**URL mẫu:** /admin/news/add

**Số lượng requests:** 39

**Thời gian đáp ứng:**

- Trung bình: 217.33ms

- P50 (median): 98.00ms

- P90: 530.20ms

- P95: 544.00ms

- P99: 592.98ms

- Min: 44ms

- Max: 623ms

**Status codes:** 422 (17), 500 (16), 302 (5), 400 (1)

---

### 55. GET /admin/accounts/create

**URL mẫu:** /admin/accounts/create

**Số lượng requests:** 37

**Thời gian đáp ứng:**

- Trung bình: 102.92ms

- P50 (median): 102.00ms

- P90: 125.00ms

- P95: 156.20ms

- P99: 424.04ms

- Min: 51ms

- Max: 536ms

**Status codes:** 200 (25), 304 (11), 500 (1)

---

### 56. GET /images/news/:id-837871057.png

**URL mẫu:** /images/news/1753156622850-837871057.png

**Số lượng requests:** 36

**Thời gian đáp ứng:**

- Trung bình: 50.53ms

- P50 (median): 47.00ms

- P90: 63.50ms

- P95: 66.50ms

- P99: 88.55ms

- Min: 38ms

- Max: 98ms

**Status codes:** 302 (34), 200 (1), 304 (1)

---

### 57. POST /admin/edit-product

**URL mẫu:** /admin/edit-product

**Số lượng requests:** 35

**Thời gian đáp ứng:**

- Trung bình: 256.66ms

- P50 (median): 244.00ms

- P90: 307.40ms

- P95: 323.80ms

- P99: 474.26ms

- Min: 190ms

- Max: 546ms

**Status codes:** 302 (35)

---

### 58. GET /vnpay/return

**URL mẫu:** /vnpay/return?vnp_Amount=24000000&vnp_BankCode=NCB&vnp_BankTranNo=VNP15084826&vnp_CardType=ATM&vnp_OrderInfo=Thanh+to%C3%A1n+%C4%91%C6%A1n+h%C3%A0ng+687b2013240295f6537a5f6f&vnp_PayDate=20250719113456&vnp_ResponseCode=00&vnp_TmnCode=UWXDEI4Q&vnp_TransactionNo=15084826&vnp_TransactionStatus=00&vnp_TxnRef=687b2013240295f6537a5f6f&vnp_SecureHash=37af67a73951350f4a4f6d18bbfa13fdc2a501c2782f9c708c36d816275b7c72687f20ce9536e78bbbc95cfa26cd16ec2f955b13811f18248040883e32f48e40, /vnpay/return?vnp_Amount=31000000&vnp_BankCode=NCB&vnp_BankTranNo=VNP15086408&vnp_CardType=ATM&vnp_OrderInfo=Thanh+to%C3%A1n+%C4%91%C6%A1n+h%C3%A0ng+687ca8ce8448f8506ecd3ce6&vnp_PayDate=20250720153038&vnp_ResponseCode=00&vnp_TmnCode=UWXDEI4Q&vnp_TransactionNo=15086408&vnp_TransactionStatus=00&vnp_TxnRef=687ca8ce8448f8506ecd3ce6&vnp_SecureHash=b4dee43e31104aabedf6b91239ecf945cf00379135d8516737576e8aed11d857bc64ba84be533a5171385881c479587828a013af7ffd150f328c6e44015abc50, /vnpay/return?vnp_Amount=125000000&vnp_BankCode=NCB&vnp_BankTranNo=VNP15087323&vnp_CardType=ATM&vnp_OrderInfo=Thanh+to%C3%A1n+%C4%91%C6%A1n+h%C3%A0ng+687d307690403f95e87ec153&vnp_PayDate=20250721010932&vnp_ResponseCode=00&vnp_TmnCode=UWXDEI4Q&vnp_TransactionNo=15087323&vnp_TransactionStatus=00&vnp_TxnRef=687d307690403f95e87ec153&vnp_SecureHash=883374753835da73c762379bbfca8e8445cbdda045e28c9532106dbb1db7fce2028a264c811c312424dc7cbd0c4ce64529f635816511e1195dbae1f5a19ab517

**Số lượng requests:** 33

**Thời gian đáp ứng:**

- Trung bình: 1092.45ms

- P50 (median): 413.00ms

- P90: 3035.40ms

- P95: 3434.40ms

- P99: 3470.68ms

- Min: 148ms

- Max: 3479ms

**Status codes:** 200 (33)

---

### 59. GET /search

**URL mẫu:** /search?search=ch%C3%B3, /search?search=t%E1%BB%89a, /search?search=ch%C3%B3&category=&sort=

**Số lượng requests:** 32

**Thời gian đáp ứng:**

- Trung bình: 180.44ms

- P50 (median): 175.50ms

- P90: 261.00ms

- P95: 278.30ms

- P99: 286.69ms

- Min: 99ms

- Max: 287ms

**Status codes:** 200 (23), 304 (9)

---

### 60. GET /admin/add-product

**URL mẫu:** /admin/add-product

**Số lượng requests:** 31

**Thời gian đáp ứng:**

- Trung bình: 150.10ms

- P50 (median): 140.00ms

- P90: 197.00ms

- P95: 211.00ms

- P99: 316.30ms

- Min: 89ms

- Max: 358ms

**Status codes:** 200 (15), 304 (12), 500 (4)

---

### 61. GET /admin/news/add

**URL mẫu:** /admin/news/add

**Số lượng requests:** 31

**Thời gian đáp ứng:**

- Trung bình: 153.35ms

- P50 (median): 93.00ms

- P90: 509.00ms

- P95: 519.00ms

- P99: 559.50ms

- Min: 49ms

- Max: 576ms

**Status codes:** 304 (16), 200 (15)

---

### 62. GET /images/news/:id-234987344.jpg

**URL mẫu:** /images/news/1753071118385-234987344.jpg

**Số lượng requests:** 31

**Thời gian đáp ứng:**

- Trung bình: 50.23ms

- P50 (median): 47.00ms

- P90: 55.00ms

- P95: 73.50ms

- P99: 114.40ms

- Min: 38ms

- Max: 124ms

**Status codes:** 302 (29), 200 (1), 304 (1)

---

### 63. GET /admin/coupons/add

**URL mẫu:** /admin/coupons/add

**Số lượng requests:** 29

**Thời gian đáp ứng:**

- Trung bình: 100.86ms

- P50 (median): 102.00ms

- P90: 142.40ms

- P95: 156.60ms

- P99: 172.92ms

- Min: 44ms

- Max: 176ms

**Status codes:** 200 (20), 304 (8), 500 (1)

---

### 64. GET /admin/dashboard/export-pdf

**URL mẫu:** /admin/dashboard/export-pdf

**Số lượng requests:** 29

**Thời gian đáp ứng:**

- Trung bình: 674.34ms

- P50 (median): 588.00ms

- P90: 1203.40ms

- P95: 1342.80ms

- P99: 1406.88ms

- Min: 176ms

- Max: 1422ms

**Status codes:** 200 (29)

---

### 65. GET /admin/public/images/news/:id-486620868.jpg

**URL mẫu:** /admin/public/images/news/1753164312670-486620868.jpg

**Số lượng requests:** 29

**Thời gian đáp ứng:**

- Trung bình: 88.10ms

- P50 (median): 69.00ms

- P90: 167.80ms

- P95: 214.60ms

- P99: 227.16ms

- Min: 47ms

- Max: 228ms

**Status codes:** 404 (29)

---

### 66. GET /admin/public/images/news/:id-364953117.png

**URL mẫu:** /admin/public/images/news/1753164439184-364953117.png

**Số lượng requests:** 28

**Thời gian đáp ứng:**

- Trung bình: 88.86ms

- P50 (median): 67.50ms

- P90: 202.70ms

- P95: 215.50ms

- P99: 221.92ms

- Min: 44ms

- Max: 223ms

**Status codes:** 404 (28)

---

### 67. GET /news/:id

**URL mẫu:** /news/1, /news/3, /news/5

**Số lượng requests:** 27

**Thời gian đáp ứng:**

- Trung bình: 53.89ms

- P50 (median): 59.00ms

- P90: 78.00ms

- P95: 79.40ms

- P99: 80.00ms

- Min: 12ms

- Max: 80ms

**Status codes:** 500 (22), 404 (4), 200 (1)

---

### 68. POST /admin/services/add

**URL mẫu:** /admin/services/add

**Số lượng requests:** 27

**Thời gian đáp ứng:**

- Trung bình: 239.19ms

- P50 (median): 206.00ms

- P90: 388.80ms

- P95: 577.30ms

- P99: 615.18ms

- Min: 122ms

- Max: 617ms

**Status codes:** 302 (21), 500 (6)

---

### 69. GET /admin/public/images/news/:id-914958810.png

**URL mẫu:** /admin/public/images/news/1753164584877-914958810.png

**Số lượng requests:** 26

**Thời gian đáp ứng:**

- Trung bình: 84.38ms

- P50 (median): 56.50ms

- P90: 192.50ms

- P95: 196.00ms

- P99: 212.00ms

- Min: 45ms

- Max: 217ms

**Status codes:** 404 (26)

---

### 70. POST /auth/profile/edit

**URL mẫu:** /auth/profile/edit

**Số lượng requests:** 25

**Thời gian đáp ứng:**

- Trung bình: 137.32ms

- P50 (median): 108.00ms

- P90: 246.40ms

- P95: 391.60ms

- P99: 573.84ms

- Min: 48ms

- Max: 624ms

**Status codes:** 200 (12), 302 (12), 500 (1)

---

### 71. GET /services/:idb5a385f69907da1040ff5a

**URL mẫu:** /services/68b5a385f69907da1040ff5a

**Số lượng requests:** 25

**Thời gian đáp ứng:**

- Trung bình: 180.92ms

- P50 (median): 177.00ms

- P90: 192.00ms

- P95: 195.20ms

- P99: 259.08ms

- Min: 135ms

- Max: 279ms

**Status codes:** 200 (15), 304 (10)

---

### 72. GET /products/:idb0996ab6b3765cffc1b89

**URL mẫu:** /products/687b0996ab6b3765cffc1b89

**Số lượng requests:** 24

**Thời gian đáp ứng:**

- Trung bình: 331.63ms

- P50 (median): 338.00ms

- P90: 377.70ms

- P95: 380.55ms

- P99: 404.87ms

- Min: 222ms

- Max: 412ms

**Status codes:** 200 (19), 304 (5)

---

### 73. POST /login

**URL mẫu:** /login

**Số lượng requests:** 23

**Thời gian đáp ứng:**

- Trung bình: 40.91ms

- P50 (median): 48.00ms

- P90: 59.80ms

- P95: 60.90ms

- P99: 61.78ms

- Min: 4ms

- Max: 62ms

**Status codes:** 302 (21), 404 (2)

---

### 74. GET /admin/news/edit/:idbaaa31b43a1826647ed01

**URL mẫu:** /admin/news/edit/687baaa31b43a1826647ed01

**Số lượng requests:** 23

**Thời gian đáp ứng:**

- Trung bình: 165.30ms

- P50 (median): 138.00ms

- P90: 365.40ms

- P95: 538.90ms

- P99: 577.18ms

- Min: 50ms

- Max: 584ms

**Status codes:** 200 (10), 404 (10), 304 (3)

---

### 75. GET /products/:idd87faa05db36ab7179d40

**URL mẫu:** /products/687d87faa05db36ab7179d40

**Số lượng requests:** 23

**Thời gian đáp ứng:**

- Trung bình: 348.96ms

- P50 (median): 346.00ms

- P90: 392.40ms

- P95: 407.50ms

- P99: 414.46ms

- Min: 296ms

- Max: 416ms

**Status codes:** 304 (12), 200 (11)

---

### 76. GET /services/:idb065e454e62e6b004b2ad/available-slots

**URL mẫu:** /services/687b065e454e62e6b004b2ad/available-slots?date=0001-07-22, /services/687b065e454e62e6b004b2ad/available-slots?date=0002-07-22, /services/687b065e454e62e6b004b2ad/available-slots?date=0020-07-22

**Số lượng requests:** 22

**Thời gian đáp ứng:**

- Trung bình: 133.05ms

- P50 (median): 130.50ms

- P90: 143.80ms

- P95: 157.30ms

- P99: 168.27ms

- Min: 118ms

- Max: 171ms

**Status codes:** 200 (18), 304 (4)

---

### 77. POST /auth/profile/change-password

**URL mẫu:** /auth/profile/change-password

**Số lượng requests:** 22

**Thời gian đáp ứng:**

- Trung bình: 1132.50ms

- P50 (median): 103.50ms

- P90: 3857.80ms

- P95: 3899.80ms

- P99: 4184.03ms

- Min: 49ms

- Max: 4259ms

**Status codes:** 500 (12), 302 (6), 200 (4)

---

### 78. GET /admin/contacts/:idf56c2b3d86bc8dd549051

**URL mẫu:** /admin/contacts/687f56c2b3d86bc8dd549051

**Số lượng requests:** 21

**Thời gian đáp ứng:**

- Trung bình: 198.24ms

- P50 (median): 170.00ms

- P90: 315.00ms

- P95: 332.00ms

- P99: 382.40ms

- Min: 139ms

- Max: 395ms

**Status codes:** 304 (11), 500 (7), 200 (3)

---

### 79. POST /admin/coupons/add

**URL mẫu:** /admin/coupons/add

**Số lượng requests:** 20

**Thời gian đáp ứng:**

- Trung bình: 207.45ms

- P50 (median): 226.00ms

- P90: 284.10ms

- P95: 305.25ms

- P99: 339.45ms

- Min: 87ms

- Max: 348ms

**Status codes:** 302 (12), 500 (5), 200 (2), 400 (1)

---

### 80. GET /admin/public/images/services/:id-ChatGPT%20Image%2008_33_40%2016%20thg%207,%202025.png

**URL mẫu:** /admin/public/images/services/1753164828330-ChatGPT%20Image%2008_33_40%2016%20thg%207,%202025.png

**Số lượng requests:** 20

**Thời gian đáp ứng:**

- Trung bình: 85.10ms

- P50 (median): 68.50ms

- P90: 156.50ms

- P95: 197.65ms

- P99: 207.53ms

- Min: 41ms

- Max: 210ms

**Status codes:** 404 (20)

---

### 81. GET /products/:idb0996ab6b3765cffc1b85

**URL mẫu:** /products/687b0996ab6b3765cffc1b85

**Số lượng requests:** 19

**Thời gian đáp ứng:**

- Trung bình: 342.79ms

- P50 (median): 342.00ms

- P90: 384.00ms

- P95: 397.40ms

- P99: 407.48ms

- Min: 261ms

- Max: 410ms

**Status codes:** 200 (15), 304 (4)

---

### 82. POST /admin/news/edit

**URL mẫu:** /admin/news/edit

**Số lượng requests:** 19

**Thời gian đáp ứng:**

- Trung bình: 212.68ms

- P50 (median): 220.00ms

- P90: 262.60ms

- P95: 280.80ms

- P99: 308.16ms

- Min: 123ms

- Max: 315ms

**Status codes:** 302 (12), 422 (4), 500 (3)

---

### 83. GET /admin/reviews/:idfc04d273e6649becfc1

**URL mẫu:** /admin/reviews/68805fc04d273e6649becfc1

**Số lượng requests:** 19

**Thời gian đáp ứng:**

- Trung bình: 284.68ms

- P50 (median): 269.00ms

- P90: 345.60ms

- P95: 360.20ms

- P99: 419.24ms

- Min: 222ms

- Max: 434ms

**Status codes:** 200 (11), 304 (8)

---

### 84. GET /favicon.ico

**URL mẫu:** /favicon.ico

**Số lượng requests:** 17

**Thời gian đáp ứng:**

- Trung bình: 65.47ms

- P50 (median): 62.00ms

- P90: 114.40ms

- P95: 131.40ms

- P99: 135.88ms

- Min: 13ms

- Max: 137ms

**Status codes:** 404 (17)

---

### 85. GET /products/:idd87faa05db36ab7179d41

**URL mẫu:** /products/687d87faa05db36ab7179d41

**Số lượng requests:** 17

**Thời gian đáp ứng:**

- Trung bình: 371.65ms

- P50 (median): 359.00ms

- P90: 441.20ms

- P95: 444.40ms

- P99: 448.88ms

- Min: 243ms

- Max: 450ms

**Status codes:** 200 (16), 304 (1)

---

### 86. GET /admin/public/images/services/:id-z6416175294289_9abb3d8175b0db8971cf84cd39af7b0d.jpg

**URL mẫu:** /admin/public/images/services/1753165050374-z6416175294289_9abb3d8175b0db8971cf84cd39af7b0d.jpg

**Số lượng requests:** 17

**Thời gian đáp ứng:**

- Trung bình: 103.00ms

- P50 (median): 66.00ms

- P90: 236.20ms

- P95: 289.60ms

- P99: 377.92ms

- Min: 44ms

- Max: 400ms

**Status codes:** 404 (17)

---

### 87. GET /public/images/products/aaa-1753358224170-400352840.png

**URL mẫu:** /public/images/products/aaa-1753358224170-400352840.png

**Số lượng requests:** 17

**Thời gian đáp ứng:**

- Trung bình: 63.71ms

- P50 (median): 57.00ms

- P90: 111.40ms

- P95: 148.40ms

- P99: 188.08ms

- Min: 8ms

- Max: 198ms

**Status codes:** 404 (17)

---

### 88. GET /public/images/products/invoice-1753358786747-21326477.JPG

**URL mẫu:** /public/images/products/invoice-1753358786747-21326477.JPG

**Số lượng requests:** 17

**Thời gian đáp ứng:**

- Trung bình: 45.00ms

- P50 (median): 58.00ms

- P90: 67.00ms

- P95: 68.20ms

- P99: 72.04ms

- Min: 7ms

- Max: 73ms

**Status codes:** 404 (17)

---

### 89. GET /services/:idb065e454e62e6b004b2aa/available-slots

**URL mẫu:** /services/687b065e454e62e6b004b2aa/available-slots?date=0002-07-22, /services/687b065e454e62e6b004b2aa/available-slots?date=0020-07-22, /services/687b065e454e62e6b004b2aa/available-slots?date=0202-07-22

**Số lượng requests:** 16

**Thời gian đáp ứng:**

- Trung bình: 152.75ms

- P50 (median): 153.00ms

- P90: 180.00ms

- P95: 188.25ms

- P99: 203.25ms

- Min: 122ms

- Max: 207ms

**Status codes:** 200 (14), 304 (2)

---

### 90. GET /services/book/:idb065e454e62e6b004b2b1

**URL mẫu:** /services/book/687b065e454e62e6b004b2b1

**Số lượng requests:** 16

**Thời gian đáp ứng:**

- Trung bình: 159.56ms

- P50 (median): 156.50ms

- P90: 219.50ms

- P95: 223.25ms

- P99: 223.85ms

- Min: 17ms

- Max: 224ms

**Status codes:** 200 (11), 304 (4), 302 (1)

---

### 91. GET /admin/public/images/services/:id-C%C3%A1%C2%BB%C2%A7%20Chi.jpg

**URL mẫu:** /admin/public/images/services/1753165228262-C%C3%A1%C2%BB%C2%A7%20Chi.jpg

**Số lượng requests:** 16

**Thời gian đáp ứng:**

- Trung bình: 69.44ms

- P50 (median): 55.00ms

- P90: 88.50ms

- P95: 130.25ms

- P99: 205.25ms

- Min: 44ms

- Max: 224ms

**Status codes:** 404 (16)

---

### 92. GET /admin/Ra%20m%E1%BA%AFt%20d%E1%BB%8Bch%20v%E1%BB%A5%20spa%20cao%20c%E1%BA%A5p%20v%E1%BB%9Bi%20%C6%B0u%20%C4%91%C3%A3i%20khai%20tr%C6%B0%C6%A1ng%20gi%E1%BA%A3m%2050%

**URL mẫu:** /admin/Ra%20m%E1%BA%AFt%20d%E1%BB%8Bch%20v%E1%BB%A5%20spa%20cao%20c%E1%BA%A5p%20v%E1%BB%9Bi%20%C6%B0u%20%C4%91%C3%A3i%20khai%20tr%C6%B0%C6%A1ng%20gi%E1%BA%A3m%2050%

**Số lượng requests:** 15

**Thời gian đáp ứng:**

- Trung bình: 72.00ms

- P50 (median): 70.00ms

- P90: 97.00ms

- P95: 99.40ms

- P99: 103.88ms

- Min: 43ms

- Max: 105ms

**Status codes:** 404 (15)

---

### 93. GET /admin/Th%C3%B4ng%20b%C3%A1o%20l%E1%BB%8Bch%20ngh%E1%BB%89%20T%E1%BA%BFt%20Nguy%C3%AAn%20%C4%90%C3%A1n%202025%20v%C3%A0%20d%E1%BB%8Bch%20v%E1%BB%A5%20kh%E1%BA%A9n%20c%E1%BA%A5p

**URL mẫu:** /admin/Th%C3%B4ng%20b%C3%A1o%20l%E1%BB%8Bch%20ngh%E1%BB%89%20T%E1%BA%BFt%20Nguy%C3%AAn%20%C4%90%C3%A1n%202025%20v%C3%A0%20d%E1%BB%8Bch%20v%E1%BB%A5%20kh%E1%BA%A9n%20c%E1%BA%A5p

**Số lượng requests:** 15

**Thời gian đáp ứng:**

- Trung bình: 71.80ms

- P50 (median): 61.00ms

- P90: 104.00ms

- P95: 111.60ms

- P99: 118.32ms

- Min: 51ms

- Max: 120ms

**Status codes:** 404 (15)

---

### 94. GET /admin/Khuy%E1%BA%BFn%20m%C3%A3i%20l%E1%BB%9Bn%20gi%E1%BA%A3m%20gi%C3%A1%2030%%20t%E1%BA%A5t%20c%E1%BA%A3%20s%E1%BA%A3n%20ph%E1%BA%A9m%20th%C3%BA%20c%C6%B0ng%20trong%20th%C3%A1ng%201/:id

**URL mẫu:** /admin/Khuy%E1%BA%BFn%20m%C3%A3i%20l%E1%BB%9Bn%20gi%E1%BA%A3m%20gi%C3%A1%2030%%20t%E1%BA%A5t%20c%E1%BA%A3%20s%E1%BA%A3n%20ph%E1%BA%A9m%20th%C3%BA%20c%C6%B0ng%20trong%20th%C3%A1ng%201/2025

**Số lượng requests:** 15

**Thời gian đáp ứng:**

- Trung bình: 74.33ms

- P50 (median): 70.00ms

- P90: 91.00ms

- P95: 105.20ms

- P99: 124.24ms

- Min: 53ms

- Max: 129ms

**Status codes:** 404 (15)

---

### 95. GET /admin/Nh%E1%BB%AFng%20l%E1%BB%9Di%20khuy%C3%AAn%20h%E1%BB%AFu%20%C3%ADch%20%C4%91%E1%BB%83%20ch%C4%83m%20s%C3%B3c%20th%C3%BA%20c%C6%B0ng%20trong%20m%C3%B9a%20%C4%91%C3%B4ng%20l%E1%BA%A1nh%20gi%C3%A1

**URL mẫu:** /admin/Nh%E1%BB%AFng%20l%E1%BB%9Di%20khuy%C3%AAn%20h%E1%BB%AFu%20%C3%ADch%20%C4%91%E1%BB%83%20ch%C4%83m%20s%C3%B3c%20th%C3%BA%20c%C6%B0ng%20trong%20m%C3%B9a%20%C4%91%C3%B4ng%20l%E1%BA%A1nh%20gi%C3%A1

**Số lượng requests:** 15

**Thời gian đáp ứng:**

- Trung bình: 68.53ms

- P50 (median): 57.00ms

- P90: 86.60ms

- P95: 90.90ms

- P99: 98.18ms

- Min: 50ms

- Max: 100ms

**Status codes:** 404 (15)

---

### 96. POST /auth/signup

**URL mẫu:** /auth/signup

**Số lượng requests:** 15

**Thời gian đáp ứng:**

- Trung bình: 2300.67ms

- P50 (median): 3275.00ms

- P90: 3511.80ms

- P95: 3718.50ms

- P99: 3967.70ms

- Min: 40ms

- Max: 4030ms

**Status codes:** 302 (10), 200 (3), 400 (2)

---

### 97. GET /products/:idb5a385f69907da1040ff49

**URL mẫu:** /products/68b5a385f69907da1040ff49

**Số lượng requests:** 15

**Thời gian đáp ứng:**

- Trung bình: 387.80ms

- P50 (median): 301.00ms

- P90: 526.40ms

- P95: 661.50ms

- P99: 877.10ms

- Min: 281ms

- Max: 931ms

**Status codes:** 200 (11), 304 (4)

---

### 98. POST /newsletter/subscribe

**URL mẫu:** /newsletter/subscribe

**Số lượng requests:** 14

**Thời gian đáp ứng:**

- Trung bình: 2533.86ms

- P50 (median): 2890.50ms

- P90: 3093.40ms

- P95: 3312.95ms

- P99: 3602.59ms

- Min: 154ms

- Max: 3675ms

**Status codes:** 200 (13), 400 (1)

---

### 99. GET /favorites/toggle

**URL mẫu:** /favorites/toggle

**Số lượng requests:** 14

**Thời gian đáp ứng:**

- Trung bình: 67.00ms

- P50 (median): 61.50ms

- P90: 84.50ms

- P95: 92.65ms

- P99: 102.53ms

- Min: 50ms

- Max: 105ms

**Status codes:** 405 (10), 404 (4)

---

### 100. POST /admin/accounts/create

**URL mẫu:** /admin/accounts/create

**Số lượng requests:** 14

**Thời gian đáp ứng:**

- Trung bình: 1741.29ms

- P50 (median): 215.50ms

- P90: 6242.20ms

- P95: 7393.20ms

- P99: 8605.84ms

- Min: 177ms

- Max: 8909ms

**Status codes:** 200 (11), 302 (2), 400 (1)

---

### 101. POST /services/book/:idb065e454e62e6b004b2b1

**URL mẫu:** /services/book/687b065e454e62e6b004b2b1

**Số lượng requests:** 14

**Thời gian đáp ứng:**

- Trung bình: 1032.43ms

- P50 (median): 1219.50ms

- P90: 1901.90ms

- P95: 1930.50ms

- P99: 1956.50ms

- Min: 124ms

- Max: 1963ms

**Status codes:** 200 (9), 500 (5)

---

### 102. POST /signup

**URL mẫu:** /signup

**Số lượng requests:** 13

**Thời gian đáp ứng:**

- Trung bình: 18.23ms

- P50 (median): 6.00ms

- P90: 47.80ms

- P95: 60.40ms

- P99: 72.88ms

- Min: 2ms

- Max: 76ms

**Status codes:** 302 (10), 404 (3)

---

### 103. GET /products/:idd87f9a05db36ab7179d3a

**URL mẫu:** /products/687d87f9a05db36ab7179d3a

**Số lượng requests:** 13

**Thời gian đáp ứng:**

- Trung bình: 347.38ms

- P50 (median): 323.00ms

- P90: 397.20ms

- P95: 405.20ms

- P99: 413.84ms

- Min: 285ms

- Max: 416ms

**Status codes:** 200 (9), 304 (4)

---

### 104. GET /admin/services/:idfdcd404760238bfe136ac/edit

**URL mẫu:** /admin/services/687fdcd404760238bfe136ac/edit

**Số lượng requests:** 13

**Thời gian đáp ứng:**

- Trung bình: 208.08ms

- P50 (median): 190.00ms

- P90: 309.60ms

- P95: 349.00ms

- P99: 368.20ms

- Min: 155ms

- Max: 373ms

**Status codes:** 200 (11), 304 (2)

---

### 105. GET /services/:idb065e454e62e6b004b2b0

**URL mẫu:** /services/687b065e454e62e6b004b2b0

**Số lượng requests:** 12

**Thời gian đáp ứng:**

- Trung bình: 156.42ms

- P50 (median): 152.00ms

- P90: 165.90ms

- P95: 179.50ms

- P99: 192.70ms

- Min: 139ms

- Max: 196ms

**Status codes:** 200 (8), 304 (4)

---

### 106. GET /login

**URL mẫu:** /login

**Số lượng requests:** 12

**Thời gian đáp ứng:**

- Trung bình: 52.25ms

- P50 (median): 49.50ms

- P90: 60.60ms

- P95: 69.55ms

- P99: 77.91ms

- Min: 43ms

- Max: 80ms

**Status codes:** 302 (12)

---

### 107. GET /admin/accounts/:idd202bb853b3640b10bc38/edit

**URL mẫu:** /admin/accounts/687d202bb853b3640b10bc38/edit

**Số lượng requests:** 12

**Thời gian đáp ứng:**

- Trung bình: 304.83ms

- P50 (median): 295.00ms

- P90: 335.90ms

- P95: 345.55ms

- P99: 353.91ms

- Min: 275ms

- Max: 356ms

**Status codes:** 200 (11), 304 (1)

---

### 108. GET /admin/bookings

**URL mẫu:** /admin/bookings

**Số lượng requests:** 12

**Thời gian đáp ứng:**

- Trung bình: 191.08ms

- P50 (median): 185.00ms

- P90: 267.30ms

- P95: 269.35ms

- P99: 270.67ms

- Min: 117ms

- Max: 271ms

**Status codes:** 500 (12)

---

### 109. GET /admin/orders/:idfb661eacb7d87d9c1c0fb

**URL mẫu:** /admin/orders/687fb661eacb7d87d9c1c0fb

**Số lượng requests:** 12

**Thời gian đáp ứng:**

- Trung bình: 216.08ms

- P50 (median): 201.50ms

- P90: 216.80ms

- P95: 320.50ms

- P99: 421.70ms

- Min: 161ms

- Max: 447ms

**Status codes:** 304 (7), 200 (5)

---

### 110. GET /services/:idb065e454e62e6b004b2a9/available-slots

**URL mẫu:** /services/687b065e454e62e6b004b2a9/available-slots?date=0002-07-24, /services/687b065e454e62e6b004b2a9/available-slots?date=0020-07-24, /services/687b065e454e62e6b004b2a9/available-slots?date=0202-07-24

**Số lượng requests:** 12

**Thời gian đáp ứng:**

- Trung bình: 146.67ms

- P50 (median): 137.50ms

- P90: 181.80ms

- P95: 185.70ms

- P99: 188.34ms

- Min: 121ms

- Max: 189ms

**Status codes:** 200 (12)

---

### 111. GET /admin/reviews/:idfb14d273e6649becfb9

**URL mẫu:** /admin/reviews/68805fb14d273e6649becfb9

**Số lượng requests:** 12

**Thời gian đáp ứng:**

- Trung bình: 278.92ms

- P50 (median): 261.50ms

- P90: 315.00ms

- P95: 352.65ms

- P99: 386.53ms

- Min: 244ms

- Max: 395ms

**Status codes:** 200 (7), 304 (5)

---

### 112. GET /admin/news/detail/:idb5a385f69907da1040ff56

**URL mẫu:** /admin/news/detail/68b5a385f69907da1040ff56

**Số lượng requests:** 12

**Thời gian đáp ứng:**

- Trung bình: 191.25ms

- P50 (median): 189.00ms

- P90: 208.50ms

- P95: 216.20ms

- P99: 223.24ms

- Min: 174ms

- Max: 225ms

**Status codes:** 304 (7), 200 (5)

---

### 113. GET /products/:idd87faa05db36ab7179d3e

**URL mẫu:** /products/687d87faa05db36ab7179d3e

**Số lượng requests:** 11

**Thời gian đáp ứng:**

- Trung bình: 379.36ms

- P50 (median): 344.00ms

- P90: 415.00ms

- P95: 595.00ms

- P99: 739.00ms

- Min: 249ms

- Max: 775ms

**Status codes:** 200 (9), 304 (2)

---

### 114. POST /admin/newsletter/send

**URL mẫu:** /admin/newsletter/send

**Số lượng requests:** 11

**Thời gian đáp ứng:**

- Trung bình: 2622.55ms

- P50 (median): 167.00ms

- P90: 5876.00ms

- P95: 5893.00ms

- P99: 5906.60ms

- Min: 132ms

- Max: 5910ms

**Status codes:** 302 (6), 200 (5)

---

### 115. GET /admin/orders/:idfc3a02851a7837d5e3ee5

**URL mẫu:** /admin/orders/687fc3a02851a7837d5e3ee5

**Số lượng requests:** 11

**Thời gian đáp ứng:**

- Trung bình: 216.00ms

- P50 (median): 187.00ms

- P90: 274.00ms

- P95: 330.00ms

- P99: 374.80ms

- Min: 154ms

- Max: 386ms

**Status codes:** 304 (6), 200 (5)

---

### 116. POST /admin/services/:idfdcd404760238bfe136ac/edit

**URL mẫu:** /admin/services/687fdcd404760238bfe136ac/edit

**Số lượng requests:** 11

**Thời gian đáp ứng:**

- Trung bình: 186.00ms

- P50 (median): 176.00ms

- P90: 248.00ms

- P95: 254.50ms

- P99: 259.70ms

- Min: 146ms

- Max: 261ms

**Status codes:** 302 (11)

---

### 117. GET /admin/contacts/:idc34d273e6649becf44

**URL mẫu:** /admin/contacts/688058c34d273e6649becf44

**Số lượng requests:** 11

**Thời gian đáp ứng:**

- Trung bình: 189.36ms

- P50 (median): 171.00ms

- P90: 254.00ms

- P95: 271.00ms

- P99: 284.60ms

- Min: 149ms

- Max: 288ms

**Status codes:** 304 (10), 200 (1)

---

### 118. GET /auth/orders/:idaf872e5384693303144c1

**URL mẫu:** /auth/orders/687af872e5384693303144c1

**Số lượng requests:** 10

**Thời gian đáp ứng:**

- Trung bình: 103.70ms

- P50 (median): 103.00ms

- P90: 113.20ms

- P95: 114.10ms

- P99: 114.82ms

- Min: 89ms

- Max: 115ms

**Status codes:** 200 (7), 304 (3)

---

### 119. GET /products/:idb0996ab6b3765cffc1b80

**URL mẫu:** /products/687b0996ab6b3765cffc1b80

**Số lượng requests:** 10

**Thời gian đáp ứng:**

- Trung bình: 358.80ms

- P50 (median): 344.00ms

- P90: 402.70ms

- P95: 405.85ms

- P99: 408.37ms

- Min: 320ms

- Max: 409ms

**Status codes:** 200 (8), 304 (2)

---

### 120. GET /admin/news/detail/:idbaaa31b43a1826647ed01

**URL mẫu:** /admin/news/detail/687baaa31b43a1826647ed01

**Số lượng requests:** 10

**Thời gian đáp ứng:**

- Trung bình: 136.10ms

- P50 (median): 135.50ms

- P90: 159.80ms

- P95: 167.90ms

- P99: 174.38ms

- Min: 99ms

- Max: 176ms

**Status codes:** 200 (7), 304 (3)

---

### 121. GET /auth/signup-success

**URL mẫu:** /auth/signup-success, /auth/signup-success?success=true

**Số lượng requests:** 10

**Thời gian đáp ứng:**

- Trung bình: 49.10ms

- P50 (median): 58.00ms

- P90: 79.60ms

- P95: 82.30ms

- P99: 84.46ms

- Min: 3ms

- Max: 85ms

**Status codes:** 200 (4), 302 (3), 304 (3)

---

### 122. GET /products/:idd87f9a05db36ab7179d3b

**URL mẫu:** /products/687d87f9a05db36ab7179d3b

**Số lượng requests:** 10

**Thời gian đáp ứng:**

- Trung bình: 342.50ms

- P50 (median): 342.00ms

- P90: 388.90ms

- P95: 397.45ms

- P99: 404.29ms

- Min: 305ms

- Max: 406ms

**Status codes:** 200 (8), 304 (2)

---

### 123. POST /admin/add-product

**URL mẫu:** /admin/add-product

**Số lượng requests:** 10

**Thời gian đáp ứng:**

- Trung bình: 208.20ms

- P50 (median): 138.00ms

- P90: 268.70ms

- P95: 546.35ms

- P99: 768.47ms

- Min: 94ms

- Max: 824ms

**Status codes:** 302 (5), 500 (5)

---

### 124. GET /images/services/default-service.jpg

**URL mẫu:** /images/services/default-service.jpg

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 66.33ms

- P50 (median): 66.00ms

- P90: 77.80ms

- P95: 83.40ms

- P99: 87.88ms

- Min: 51ms

- Max: 89ms

**Status codes:** 404 (9)

---

### 125. GET /products/:idb0996ab6b3765cffc1b88

**URL mẫu:** /products/687b0996ab6b3765cffc1b88

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 326.11ms

- P50 (median): 340.00ms

- P90: 350.00ms

- P95: 352.00ms

- P99: 353.60ms

- Min: 227ms

- Max: 354ms

**Status codes:** 200 (8), 304 (1)

---

### 126. GET /auth/forgot-password

**URL mẫu:** /auth/forgot-password

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 13.11ms

- P50 (median): 11.00ms

- P90: 19.80ms

- P95: 23.40ms

- P99: 26.28ms

- Min: 6ms

- Max: 27ms

**Status codes:** 200 (6), 304 (2), 404 (1)

---

### 127. DELETE /favorites

**URL mẫu:** /favorites

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 181.33ms

- P50 (median): 171.00ms

- P90: 236.60ms

- P95: 243.80ms

- P99: 249.56ms

- Min: 148ms

- Max: 251ms

**Status codes:** 200 (9)

---

### 128. GET /products/:idd87f9a05db36ab7179d3c

**URL mẫu:** /products/687d87f9a05db36ab7179d3c

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 356.78ms

- P50 (median): 344.00ms

- P90: 411.40ms

- P95: 414.20ms

- P99: 416.44ms

- Min: 316ms

- Max: 417ms

**Status codes:** 200 (6), 304 (3)

---

### 129. GET /images/news/:id-367157555.png

**URL mẫu:** /images/news/1753156650872-367157555.png

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 46.11ms

- P50 (median): 46.00ms

- P90: 50.00ms

- P95: 54.00ms

- P99: 57.20ms

- Min: 40ms

- Max: 58ms

**Status codes:** 302 (9)

---

### 130. GET /admin/reviews/:idfb47eeacb7d87d9c1c0db

**URL mẫu:** /admin/reviews/687fb47eeacb7d87d9c1c0db

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 302.22ms

- P50 (median): 276.00ms

- P90: 367.60ms

- P95: 390.80ms

- P99: 409.36ms

- Min: 255ms

- Max: 414ms

**Status codes:** 200 (5), 304 (4)

---

### 131. GET /auth/orders/:ide9ddb2b696d6734

**URL mẫu:** /auth/orders/688109046e9ddb2b696d6734

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 187.00ms

- P50 (median): 184.00ms

- P90: 210.40ms

- P95: 213.20ms

- P99: 215.44ms

- Min: 167ms

- Max: 216ms

**Status codes:** 304 (5), 200 (4)

---

### 132. GET /admin/orders/:ide9ddb2b696d6734

**URL mẫu:** /admin/orders/688109046e9ddb2b696d6734

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 183.78ms

- P50 (median): 187.00ms

- P90: 212.00ms

- P95: 218.00ms

- P99: 222.80ms

- Min: 137ms

- Max: 224ms

**Status codes:** 304 (5), 200 (4)

---

### 133. GET /services/:idb5a385f69907da1040ff5c

**URL mẫu:** /services/68b5a385f69907da1040ff5c

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 167.44ms

- P50 (median): 127.00ms

- P90: 238.80ms

- P95: 344.40ms

- P99: 428.88ms

- Min: 113ms

- Max: 450ms

**Status codes:** 200 (7), 304 (2)

---

### 134. GET /news/:idb5a385f69907da1040ff54

**URL mẫu:** /news/68b5a385f69907da1040ff54

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 240.11ms

- P50 (median): 202.00ms

- P90: 313.20ms

- P95: 331.60ms

- P99: 346.32ms

- Min: 187ms

- Max: 350ms

**Status codes:** 200 (7), 304 (2)

---

### 135. GET /admin/edit-product/:idb5a385f69907da1040ff48

**URL mẫu:** /admin/edit-product/68b5a385f69907da1040ff48?edit=true

**Số lượng requests:** 9

**Thời gian đáp ứng:**

- Trung bình: 173.44ms

- P50 (median): 170.00ms

- P90: 192.80ms

- P95: 196.40ms

- P99: 199.28ms

- Min: 159ms

- Max: 200ms

**Status codes:** 200 (8), 304 (1)

---

### 136. GET /reviews/:idb0996ab6b3765cffc1b89

**URL mẫu:** /reviews/687b0996ab6b3765cffc1b89?page=1&limit=10, /reviews/687b0996ab6b3765cffc1b89?page=1&limit=10&_=1752899558991, /reviews/687b0996ab6b3765cffc1b89?page=1&limit=10&_=1752902469272

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 158.13ms

- P50 (median): 155.00ms

- P90: 167.40ms

- P95: 170.20ms

- P99: 172.44ms

- Min: 150ms

- Max: 173ms

**Status codes:** 200 (8)

---

### 137. GET /products/:idb0996ab6b3765cffc1b84

**URL mẫu:** /products/687b0996ab6b3765cffc1b84

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 328.75ms

- P50 (median): 350.50ms

- P90: 356.30ms

- P95: 356.65ms

- P99: 356.93ms

- Min: 258ms

- Max: 357ms

**Status codes:** 200 (7), 304 (1)

---

### 138. GET /products/:idb0996ab6b3765cffc1b83

**URL mẫu:** /products/687b0996ab6b3765cffc1b83

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 348.63ms

- P50 (median): 352.50ms

- P90: 376.40ms

- P95: 386.20ms

- P99: 394.04ms

- Min: 255ms

- Max: 396ms

**Status codes:** 200 (7), 304 (1)

---

### 139. GET /services/book/:idb065e454e62e6b004b2ad

**URL mẫu:** /services/book/687b065e454e62e6b004b2ad

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 148.88ms

- P50 (median): 152.50ms

- P90: 166.80ms

- P95: 172.40ms

- P99: 176.88ms

- Min: 116ms

- Max: 178ms

**Status codes:** 200 (6), 304 (2)

---

### 140. GET /admin/news/:idbaaa31b43a1826647ed01/detail

**URL mẫu:** /admin/news/687baaa31b43a1826647ed01/detail

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 200.25ms

- P50 (median): 104.50ms

- P90: 341.10ms

- P95: 609.55ms

- P99: 824.31ms

- Min: 97ms

- Max: 878ms

**Status codes:** 304 (6), 200 (2)

---

### 141. GET /products/:idd87faa05db36ab7179d3d

**URL mẫu:** /products/687d87faa05db36ab7179d3d

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 326.50ms

- P50 (median): 315.00ms

- P90: 361.90ms

- P95: 383.95ms

- P99: 401.59ms

- Min: 292ms

- Max: 406ms

**Status codes:** 200 (7), 304 (1)

---

### 142. POST /admin/accounts/:idcf930465e2fadc2c9a6b6/change-password

**URL mẫu:** /admin/accounts/687cf930465e2fadc2c9a6b6/change-password

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 1216.50ms

- P50 (median): 142.00ms

- P90: 3153.50ms

- P95: 3207.75ms

- P99: 3251.15ms

- Min: 52ms

- Max: 3262ms

**Status codes:** 400 (5), 200 (3)

---

### 143. GET /images/news/:id-391494012.PNG

**URL mẫu:** /images/news/1753090431606-391494012.PNG

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 52.38ms

- P50 (median): 51.00ms

- P90: 62.60ms

- P95: 63.30ms

- P99: 63.86ms

- Min: 41ms

- Max: 64ms

**Status codes:** 302 (8)

---

### 144. GET /admin/orders/:ide0fc4bcf3139b9d878582

**URL mẫu:** /admin/orders/687e0fc4bcf3139b9d878582

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 186.63ms

- P50 (median): 146.00ms

- P90: 293.00ms

- P95: 324.50ms

- P99: 349.70ms

- Min: 138ms

- Max: 356ms

**Status codes:** 200 (4), 304 (4)

---

### 145. DELETE /favorites/:idefe9d7c297fbbdfb089b1

**URL mẫu:** /favorites/687efe9d7c297fbbdfb089b1

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 300.88ms

- P50 (median): 300.50ms

- P90: 349.70ms

- P95: 356.35ms

- P99: 361.67ms

- Min: 243ms

- Max: 363ms

**Status codes:** 200 (8)

---

### 146. GET /products/:idefff9624a206216450ee2

**URL mẫu:** /products/687efff9624a206216450ee2

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 350.00ms

- P50 (median): 368.00ms

- P90: 398.50ms

- P95: 417.75ms

- P99: 433.15ms

- Min: 269ms

- Max: 437ms

**Status codes:** 200 (5), 304 (3)

---

### 147. GET /products/:idb5a385f69907da1040ff48

**URL mẫu:** /products/68b5a385f69907da1040ff48

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 325.13ms

- P50 (median): 305.50ms

- P90: 369.80ms

- P95: 406.90ms

- P99: 436.58ms

- Min: 278ms

- Max: 444ms

**Status codes:** 200 (6), 304 (2)

---

### 148. GET /products/:idc58b274a8c08dc0df23894

**URL mẫu:** /products/68c58b274a8c08dc0df23894

**Số lượng requests:** 8

**Thời gian đáp ứng:**

- Trung bình: 303.38ms

- P50 (median): 295.50ms

- P90: 413.20ms

- P95: 425.10ms

- P99: 434.62ms

- Min: 200ms

- Max: 437ms

**Status codes:** 500 (6), 200 (2)

---

### 149. GET /admin/accounts/:idaeaee3c54691df58a9d25/edit

**URL mẫu:** /admin/accounts/687aeaee3c54691df58a9d25/edit

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 245.14ms

- P50 (median): 272.00ms

- P90: 384.60ms

- P95: 460.80ms

- P99: 521.76ms

- Min: 106ms

- Max: 537ms

**Status codes:** 200 (4), 304 (2), 500 (1)

---

### 150. GET /admin/contacts/export

**URL mẫu:** /admin/contacts/export?format=json&type=&search=&status=&sort=newest, /admin/contacts/export?format=json&type=, /admin/contacts/export?format=pdf&type=

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 82.29ms

- P50 (median): 92.00ms

- P90: 102.20ms

- P95: 104.60ms

- P99: 106.52ms

- Min: 46ms

- Max: 107ms

**Status codes:** 500 (7)

---

### 151. POST /contact/submit

**URL mẫu:** /contact/submit

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 1252.14ms

- P50 (median): 266.00ms

- P90: 2643.80ms

- P95: 2693.90ms

- P99: 2733.98ms

- Min: 177ms

- Max: 2744ms

**Status codes:** 200 (7)

---

### 152. GET /admin/orders/:idd01318b333cfc32765919

**URL mẫu:** /admin/orders/687d01318b333cfc32765919

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 112.71ms

- P50 (median): 117.00ms

- P90: 141.60ms

- P95: 156.30ms

- P99: 168.06ms

- Min: 84ms

- Max: 171ms

**Status codes:** 200 (4), 304 (3)

---

### 153. GET /products/:idd87f9a05db36ab7179d31

**URL mẫu:** /products/687d87f9a05db36ab7179d31

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 322.57ms

- P50 (median): 333.00ms

- P90: 357.20ms

- P95: 362.60ms

- P99: 366.92ms

- Min: 233ms

- Max: 368ms

**Status codes:** 304 (4), 200 (3)

---

### 154. POST /admin/news/delete

**URL mẫu:** /admin/news/delete

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 211.86ms

- P50 (median): 208.00ms

- P90: 225.80ms

- P95: 230.90ms

- P99: 234.98ms

- Min: 202ms

- Max: 236ms

**Status codes:** 302 (7)

---

### 155. GET /admin/orders/:idfb661eacb7d87d9c1c0fb/download-invoice

**URL mẫu:** /admin/orders/687fb661eacb7d87d9c1c0fb/download-invoice

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 388.29ms

- P50 (median): 338.00ms

- P90: 587.00ms

- P95: 602.00ms

- P99: 614.00ms

- Min: 269ms

- Max: 617ms

**Status codes:** 500 (4), 200 (3)

---

### 156. GET /admin/contacts/:idc34d273e6649becf44/data

**URL mẫu:** /admin/contacts/688058c34d273e6649becf44/data

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 194.14ms

- P50 (median): 171.00ms

- P90: 253.40ms

- P95: 289.70ms

- P99: 318.74ms

- Min: 150ms

- Max: 326ms

**Status codes:** 304 (4), 200 (3)

---

### 157. GET /admin/orders/:idd051c0a45f7cb0564644

**URL mẫu:** /admin/orders/6880d051c0a45f7cb0564644

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 291.43ms

- P50 (median): 295.00ms

- P90: 455.80ms

- P95: 465.40ms

- P99: 473.08ms

- Min: 146ms

- Max: 475ms

**Status codes:** 200 (4), 304 (3)

---

### 158. GET /admin/reviews/:idb6d0adfb25876754fce5d0

**URL mẫu:** /admin/reviews/68b6d0adfb25876754fce5d0

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 304.71ms

- P50 (median): 287.00ms

- P90: 346.40ms

- P95: 354.20ms

- P99: 360.44ms

- Min: 269ms

- Max: 362ms

**Status codes:** 304 (4), 200 (3)

---

### 159. GET /images/services/test-mongoose-update.jpg

**URL mẫu:** /images/services/test-mongoose-update.jpg

**Số lượng requests:** 7

**Thời gian đáp ứng:**

- Trung bình: 47.57ms

- P50 (median): 60.00ms

- P90: 68.40ms

- P95: 71.70ms

- P99: 74.34ms

- Min: 7ms

- Max: 75ms

**Status codes:** 304 (6), 200 (1)

---

### 160. GET /reviews/:ida4aefc68a562c3c2e674c

**URL mẫu:** /reviews/687a4aefc68a562c3c2e674c?page=1&limit=10, /reviews/687a4aefc68a562c3c2e674c?page=1&limit=10&_=1752887156862, /reviews/687a4aefc68a562c3c2e674c?page=1&limit=10&_=1752887179542

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 136.67ms

- P50 (median): 136.00ms

- P90: 139.00ms

- P95: 139.50ms

- P99: 139.90ms

- Min: 134ms

- Max: 140ms

**Status codes:** 200 (6)

---

### 161. POST /contact

**URL mẫu:** /contact

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 2639.17ms

- P50 (median): 2682.50ms

- P90: 3423.00ms

- P95: 3527.50ms

- P99: 3611.10ms

- Min: 1125ms

- Max: 3632ms

**Status codes:** 200 (6)

---

### 162. GET /orders

**URL mẫu:** /orders

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 59.00ms

- P50 (median): 58.50ms

- P90: 65.50ms

- P95: 66.75ms

- P99: 67.75ms

- Min: 52ms

- Max: 68ms

**Status codes:** 404 (6)

---

### 163. GET /images/avatars/avatar-687aeaee3c54691df58a9d25-1752888588664.jpg

**URL mẫu:** /images/avatars/avatar-687aeaee3c54691df58a9d25-1752888588664.jpg?t=1752888589362, /images/avatars/avatar-687aeaee3c54691df58a9d25-1752888588664.jpg?t=1752888596255, /images/avatars/avatar-687aeaee3c54691df58a9d25-1752888588664.jpg?t=1752888608080

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 66.50ms

- P50 (median): 55.50ms

- P90: 96.00ms

- P95: 115.00ms

- P99: 130.20ms

- Min: 45ms

- Max: 134ms

**Status codes:** 404 (6)

---

### 164. GET /services/:idb065e454e62e6b004b2b1

**URL mẫu:** /services/687b065e454e62e6b004b2b1

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 152.67ms

- P50 (median): 160.00ms

- P90: 171.00ms

- P95: 175.50ms

- P99: 179.10ms

- Min: 122ms

- Max: 180ms

**Status codes:** 200 (6)

---

### 165. GET /reviews/:idb0996ab6b3765cffc1b85

**URL mẫu:** /reviews/687b0996ab6b3765cffc1b85?page=1&limit=10, /reviews/687b0996ab6b3765cffc1b85?page=1&limit=10&_=1752902616673, /reviews/687b0996ab6b3765cffc1b85?page=1&limit=10&_=1752902720871

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 162.83ms

- P50 (median): 164.50ms

- P90: 172.00ms

- P95: 172.50ms

- P99: 172.90ms

- Min: 142ms

- Max: 173ms

**Status codes:** 200 (6)

---

### 166. POST /

**URL mẫu:** /

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 58.00ms

- P50 (median): 54.50ms

- P90: 71.00ms

- P95: 71.50ms

- P99: 71.90ms

- Min: 45ms

- Max: 72ms

**Status codes:** 404 (6)

---

### 167. GET /products/:idd87faa05db36ab7179d3f

**URL mẫu:** /products/687d87faa05db36ab7179d3f

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 344.50ms

- P50 (median): 338.00ms

- P90: 377.50ms

- P95: 387.25ms

- P99: 395.05ms

- Min: 309ms

- Max: 397ms

**Status codes:** 200 (6)

---

### 168. POST /admin/accounts/:idd202bb853b3640b10bc38/change-password

**URL mẫu:** /admin/accounts/687d202bb853b3640b10bc38/change-password

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 2218.00ms

- P50 (median): 3047.50ms

- P90: 3560.50ms

- P95: 3710.75ms

- P99: 3830.95ms

- Min: 43ms

- Max: 3861ms

**Status codes:** 200 (4), 400 (2)

---

### 169. POST /services/book/:idb065e454e62e6b004b2aa

**URL mẫu:** /services/book/687b065e454e62e6b004b2aa

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 724.67ms

- P50 (median): 682.00ms

- P90: 1320.00ms

- P95: 1380.00ms

- P99: 1428.00ms

- Min: 167ms

- Max: 1440ms

**Status codes:** 200 (3), 400 (2), 500 (1)

---

### 170. GET /admin/orders/:ide10ccbcf3139b9d87858c

**URL mẫu:** /admin/orders/687e10ccbcf3139b9d87858c

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 161.00ms

- P50 (median): 138.50ms

- P90: 213.50ms

- P95: 247.25ms

- P99: 274.25ms

- Min: 126ms

- Max: 281ms

**Status codes:** 200 (4), 304 (2)

---

### 171. POST /admin/delete-product

**URL mẫu:** /admin/delete-product

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 149.33ms

- P50 (median): 156.50ms

- P90: 158.50ms

- P95: 158.75ms

- P99: 158.95ms

- Min: 128ms

- Max: 159ms

**Status codes:** 302 (6)

---

### 172. GET /admin/orders/:idfad53b344781bc9dfa8b4

**URL mẫu:** /admin/orders/687fad53b344781bc9dfa8b4

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 162.17ms

- P50 (median): 160.00ms

- P90: 175.50ms

- P95: 182.25ms

- P99: 187.65ms

- Min: 144ms

- Max: 189ms

**Status codes:** 200 (4), 304 (2)

---

### 173. GET /admin/orders/:idd273e6649becf36

**URL mẫu:** /admin/orders/688057384d273e6649becf36

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 151.00ms

- P50 (median): 148.00ms

- P90: 161.00ms

- P95: 165.50ms

- P99: 169.10ms

- Min: 142ms

- Max: 170ms

**Status codes:** 200 (4), 304 (2)

---

### 174. POST /admin/reviews/:idfc04d273e6649becfc1/reply

**URL mẫu:** /admin/reviews/68805fc04d273e6649becfc1/reply

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 233.17ms

- P50 (median): 214.50ms

- P90: 294.50ms

- P95: 311.75ms

- P99: 325.55ms

- Min: 184ms

- Max: 329ms

**Status codes:** 200 (3), 302 (3)

---

### 175. GET /admin/contacts/:ideeab76a7f185b6a35/data

**URL mẫu:** /admin/contacts/6880833eeab76a7f185b6a35/data

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 149.33ms

- P50 (median): 142.00ms

- P90: 169.50ms

- P95: 178.25ms

- P99: 185.25ms

- Min: 133ms

- Max: 187ms

**Status codes:** 200 (3), 304 (3)

---

### 176. POST /admin/orders/:idd051c0a45f7cb0564644/resend-invoice

**URL mẫu:** /admin/orders/6880d051c0a45f7cb0564644/resend-invoice

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 1341.67ms

- P50 (median): 523.00ms

- P90: 3424.50ms

- P95: 3477.75ms

- P99: 3520.35ms

- Min: 74ms

- Max: 3531ms

**Status codes:** 200 (2), 404 (2), 500 (2)

---

### 177. GET /admin/coupons/:ide9ddb2b696d66f0/edit

**URL mẫu:** /admin/coupons/688107066e9ddb2b696d66f0/edit

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 162.67ms

- P50 (median): 163.50ms

- P90: 168.00ms

- P95: 169.00ms

- P99: 169.80ms

- Min: 156ms

- Max: 170ms

**Status codes:** 200 (4), 304 (2)

---

### 178. GET /admin/services/:idb5a385f69907da1040ff5c/edit

**URL mẫu:** /admin/services/68b5a385f69907da1040ff5c/edit

**Số lượng requests:** 6

**Thời gian đáp ứng:**

- Trung bình: 174.00ms

- P50 (median): 173.00ms

- P90: 182.50ms

- P95: 184.75ms

- P99: 186.55ms

- Min: 164ms

- Max: 187ms

**Status codes:** 304 (4), 200 (2)

---

### 179. GET /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889057376.jpg

**URL mẫu:** /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889057376.jpg?t=1752889057797, /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889057376.jpg?t=1752889163624, /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889057376.jpg?t=1752889166504

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 53.60ms

- P50 (median): 52.00ms

- P90: 64.20ms

- P95: 66.60ms

- P99: 68.52ms

- Min: 42ms

- Max: 69ms

**Status codes:** 404 (5)

---

### 180. POST /favorites

**URL mẫu:** /favorites

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 62.00ms

- P50 (median): 63.00ms

- P90: 66.00ms

- P95: 67.00ms

- P99: 67.80ms

- Min: 57ms

- Max: 68ms

**Status codes:** 404 (5)

---

### 181. GET /admin/orders/:idb2013240295f6537a5f6f

**URL mẫu:** /admin/orders/687b2013240295f6537a5f6f

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 116.80ms

- P50 (median): 108.00ms

- P90: 139.00ms

- P95: 143.00ms

- P99: 146.20ms

- Min: 96ms

- Max: 147ms

**Status codes:** 304 (3), 200 (2)

---

### 182. GET /news/:idbaaa31b43a1826647ed01

**URL mẫu:** /news/687baaa31b43a1826647ed01

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 219.60ms

- P50 (median): 231.00ms

- P90: 240.20ms

- P95: 240.60ms

- P99: 240.92ms

- Min: 189ms

- Max: 241ms

**Status codes:** 200 (5)

---

### 183. POST /auth/forgot-password

**URL mẫu:** /auth/forgot-password

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 2534.00ms

- P50 (median): 3134.00ms

- P90: 3356.40ms

- P95: 3371.20ms

- P99: 3383.04ms

- Min: 60ms

- Max: 3386ms

**Status codes:** 200 (5)

---

### 184. GET /admin/orders/:idca8ce8448f8506ecd3ce6

**URL mẫu:** /admin/orders/687ca8ce8448f8506ecd3ce6

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 105.20ms

- P50 (median): 96.00ms

- P90: 129.80ms

- P95: 135.40ms

- P99: 139.88ms

- Min: 87ms

- Max: 141ms

**Status codes:** 200 (4), 304 (1)

---

### 185. POST /services/book/:idb065e454e62e6b004b2ad

**URL mẫu:** /services/book/687b065e454e62e6b004b2ad

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 1282.40ms

- P50 (median): 1275.00ms

- P90: 1366.80ms

- P95: 1391.40ms

- P99: 1411.08ms

- Min: 1192ms

- Max: 1416ms

**Status codes:** 200 (5)

---

### 186. GET /admin/services/:idb065e454e62e6b004b2b1/edit

**URL mẫu:** /admin/services/687b065e454e62e6b004b2b1/edit

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 155.80ms

- P50 (median): 160.00ms

- P90: 162.20ms

- P95: 162.60ms

- P99: 162.92ms

- Min: 141ms

- Max: 163ms

**Status codes:** 304 (3), 200 (2)

---

### 187. GET /admin/coupons/:idf900ab6cfae6924d3fa0e/edit

**URL mẫu:** /admin/coupons/687f900ab6cfae6924d3fa0e/edit

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 211.00ms

- P50 (median): 216.00ms

- P90: 236.40ms

- P95: 240.20ms

- P99: 243.24ms

- Min: 177ms

- Max: 244ms

**Status codes:** 500 (3), 200 (1), 304 (1)

---

### 188. DELETE /admin/coupons/:idf900ab6cfae6924d3fa0e

**URL mẫu:** /admin/coupons/687f900ab6cfae6924d3fa0e

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 146.40ms

- P50 (median): 132.00ms

- P90: 181.60ms

- P95: 193.80ms

- P99: 203.56ms

- Min: 123ms

- Max: 206ms

**Status codes:** 500 (4), 200 (1)

---

### 189. GET /admin/reviews/:idf0a54624a20621645100d

**URL mẫu:** /admin/reviews/687f0a54624a20621645100d

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 299.20ms

- P50 (median): 298.00ms

- P90: 321.20ms

- P95: 326.60ms

- P99: 330.92ms

- Min: 276ms

- Max: 332ms

**Status codes:** 200 (5)

---

### 190. GET /admin/reviews/:idfd0de263a2ea068a2b3d1

**URL mẫu:** /admin/reviews/687fd0de263a2ea068a2b3d1

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 297.20ms

- P50 (median): 296.00ms

- P90: 330.00ms

- P95: 337.00ms

- P99: 342.60ms

- Min: 252ms

- Max: 344ms

**Status codes:** 200 (3), 304 (2)

---

### 191. DELETE /admin/bookings/:iddd83a020c89b44a331632

**URL mẫu:** /admin/bookings/687dd83a020c89b44a331632

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 118.20ms

- P50 (median): 121.00ms

- P90: 136.40ms

- P95: 141.20ms

- P99: 145.04ms

- Min: 95ms

- Max: 146ms

**Status codes:** 500 (4), 200 (1)

---

### 192. POST /admin/contacts/:idc34d273e6649becf44/reply

**URL mẫu:** /admin/contacts/688058c34d273e6649becf44/reply

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 848.40ms

- P50 (median): 151.00ms

- P90: 2282.40ms

- P95: 2986.20ms

- P99: 3549.24ms

- Min: 105ms

- Max: 3690ms

**Status codes:** 200 (3), 501 (2)

---

### 193. GET /admin/orders/:idab6a4fa932c04b18974e

**URL mẫu:** /admin/orders/6881ab6a4fa932c04b18974e

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 176.80ms

- P50 (median): 175.00ms

- P90: 187.00ms

- P95: 190.00ms

- P99: 192.40ms

- Min: 169ms

- Max: 193ms

**Status codes:** 200 (4), 304 (1)

---

### 194. GET /admin/orders/:idb5bb64b3ffd5187f20e5

**URL mẫu:** /admin/orders/6881b5bb64b3ffd5187f20e5

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 162.40ms

- P50 (median): 143.00ms

- P90: 196.00ms

- P95: 202.00ms

- P99: 206.80ms

- Min: 141ms

- Max: 208ms

**Status codes:** 200 (4), 304 (1)

---

### 195. GET /admin/accounts/:idb6a4b30cb9d5019ad3b4de/edit

**URL mẫu:** /admin/accounts/68b6a4b30cb9d5019ad3b4de/edit

**Số lượng requests:** 5

**Thời gian đáp ứng:**

- Trung bình: 384.00ms

- P50 (median): 382.00ms

- P90: 390.40ms

- P95: 391.20ms

- P99: 391.84ms

- Min: 378ms

- Max: 392ms

**Status codes:** 200 (3), 304 (2)

---

### 196. GET /images/avatars/avatar-687aeaee3c54691df58a9d25-1752888770791.jpg

**URL mẫu:** /images/avatars/avatar-687aeaee3c54691df58a9d25-1752888770791.jpg?t=1752888771249, /images/avatars/avatar-687aeaee3c54691df58a9d25-1752888770791.jpg?t=1752888924026, /images/avatars/avatar-687aeaee3c54691df58a9d25-1752888770791.jpg?t=1752889035191

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 49.25ms

- P50 (median): 46.00ms

- P90: 56.80ms

- P95: 58.90ms

- P99: 60.58ms

- Min: 44ms

- Max: 61ms

**Status codes:** 404 (4)

---

### 197. GET /admin/edit-product/:idb0996ab6b3765cffc1b7e

**URL mẫu:** /admin/edit-product/687b0996ab6b3765cffc1b7e?edit=true

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 101.00ms

- P50 (median): 102.00ms

- P90: 107.20ms

- P95: 108.10ms

- P99: 108.82ms

- Min: 91ms

- Max: 109ms

**Status codes:** 200 (3), 304 (1)

---

### 198. GET /news/:idbaaa31b43a1826647ecff

**URL mẫu:** /news/687baaa31b43a1826647ecff

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 187.75ms

- P50 (median): 183.00ms

- P90: 224.70ms

- P95: 227.85ms

- P99: 230.37ms

- Min: 154ms

- Max: 231ms

**Status codes:** 200 (4)

---

### 199. POST /cart-delete-all

**URL mẫu:** /cart-delete-all

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 60.75ms

- P50 (median): 55.50ms

- P90: 75.50ms

- P95: 79.25ms

- P99: 82.25ms

- Min: 49ms

- Max: 83ms

**Status codes:** 200 (4)

---

### 200. GET /admin/orders/:idd00338b333cfc32765910

**URL mẫu:** /admin/orders/687d00338b333cfc32765910

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 115.25ms

- P50 (median): 114.50ms

- P90: 120.20ms

- P95: 121.10ms

- P99: 121.82ms

- Min: 110ms

- Max: 122ms

**Status codes:** 200 (4)

---

### 201. GET /auth/orders/:idd33d83c71f4336b48640c

**URL mẫu:** /auth/orders/687d33d83c71f4336b48640c

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 118.75ms

- P50 (median): 119.00ms

- P90: 128.60ms

- P95: 129.80ms

- P99: 130.76ms

- Min: 106ms

- Max: 131ms

**Status codes:** 200 (2), 304 (2)

---

### 202. GET /admin/coupons/:idd9355610b273b48a15f15/edit

**URL mẫu:** /admin/coupons/687d9355610b273b48a15f15/edit

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 113.25ms

- P50 (median): 107.50ms

- P90: 131.40ms

- P95: 136.20ms

- P99: 140.04ms

- Min: 97ms

- Max: 141ms

**Status codes:** 200 (4)

---

### 203. POST /admin/orders/:iddaa83f78fe0699534e968/update-status

**URL mẫu:** /admin/orders/687daa83f78fe0699534e968/update-status

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 2778.50ms

- P50 (median): 2596.00ms

- P90: 3155.00ms

- P95: 3270.50ms

- P99: 3362.90ms

- Min: 2536ms

- Max: 3386ms

**Status codes:** 200 (4)

---

### 204. GET /admin/accounts/:idcf930465e2fadc2c9a6b6/edit

**URL mẫu:** /admin/accounts/687cf930465e2fadc2c9a6b6/edit

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 297.25ms

- P50 (median): 300.00ms

- P90: 302.40ms

- P95: 302.70ms

- P99: 302.94ms

- Min: 286ms

- Max: 303ms

**Status codes:** 200 (4)

---

### 205. POST /admin/accounts/:idd202bb853b3640b10bc38/edit

**URL mẫu:** /admin/accounts/687d202bb853b3640b10bc38/edit

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 419.25ms

- P50 (median): 416.00ms

- P90: 433.80ms

- P95: 437.40ms

- P99: 440.28ms

- Min: 404ms

- Max: 441ms

**Status codes:** 200 (4)

---

### 206. GET /admin/accounts/:iddbf9d7d172e34252b13ec/edit

**URL mẫu:** /admin/accounts/687dbf9d7d172e34252b13ec/edit

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 316.75ms

- P50 (median): 320.50ms

- P90: 340.10ms

- P95: 340.55ms

- P99: 340.91ms

- Min: 285ms

- Max: 341ms

**Status codes:** 200 (4)

---

### 207. POST /admin/accounts/:iddbf9d7d172e34252b13ec/edit

**URL mẫu:** /admin/accounts/687dbf9d7d172e34252b13ec/edit

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 426.00ms

- P50 (median): 425.00ms

- P90: 439.00ms

- P95: 440.50ms

- P99: 441.70ms

- Min: 412ms

- Max: 442ms

**Status codes:** 200 (4)

---

### 208. POST /admin/accounts/:iddbf9d7d172e34252b13ec/change-password

**URL mẫu:** /admin/accounts/687dbf9d7d172e34252b13ec/change-password

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 2406.25ms

- P50 (median): 3160.00ms

- P90: 3203.00ms

- P95: 3209.00ms

- P99: 3213.80ms

- Min: 90ms

- Max: 3215ms

**Status codes:** 200 (3), 400 (1)

---

### 209. GET /admin/reviews/:idd083b8b333cfc327659c8

**URL mẫu:** /admin/reviews/687d083b8b333cfc327659c8

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 218.25ms

- P50 (median): 207.50ms

- P90: 250.50ms

- P95: 257.25ms

- P99: 262.65ms

- Min: 194ms

- Max: 264ms

**Status codes:** 200 (3), 304 (1)

---

### 210. POST /admin/reviews/:idd083b8b333cfc327659c8/reply

**URL mẫu:** /admin/reviews/687d083b8b333cfc327659c8/reply

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 131.25ms

- P50 (median): 113.00ms

- P90: 174.60ms

- P95: 187.80ms

- P99: 198.36ms

- Min: 98ms

- Max: 201ms

**Status codes:** 400 (3), 200 (1)

---

### 211. GET /services/book/:idb065e454e62e6b004b2aa

**URL mẫu:** /services/book/687b065e454e62e6b004b2aa

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 175.75ms

- P50 (median): 171.00ms

- P90: 191.80ms

- P95: 195.40ms

- P99: 198.28ms

- Min: 162ms

- Max: 199ms

**Status codes:** 200 (4)

---

### 212. GET /services/:idb065e454e62e6b004b2af/available-slots

**URL mẫu:** /services/687b065e454e62e6b004b2af/available-slots?date=0002-08-22, /services/687b065e454e62e6b004b2af/available-slots?date=0020-08-22, /services/687b065e454e62e6b004b2af/available-slots?date=0205-08-22

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 139.00ms

- P50 (median): 138.50ms

- P90: 141.10ms

- P95: 141.55ms

- P99: 141.91ms

- Min: 137ms

- Max: 142ms

**Status codes:** 200 (4)

---

### 213. GET /admin/orders/:iddd2ed7d172e34252b1482

**URL mẫu:** /admin/orders/687dd2ed7d172e34252b1482

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 138.25ms

- P50 (median): 138.00ms

- P90: 151.80ms

- P95: 152.40ms

- P99: 152.88ms

- Min: 124ms

- Max: 153ms

**Status codes:** 200 (3), 304 (1)

---

### 214. GET /services/:idb065e454e62e6b004b2b0/available-slots

**URL mẫu:** /services/687b065e454e62e6b004b2b0/available-slots?date=0002-09-22, /services/687b065e454e62e6b004b2b0/available-slots?date=0020-09-22, /services/687b065e454e62e6b004b2b0/available-slots?date=0202-09-22

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 139.75ms

- P50 (median): 139.50ms

- P90: 147.40ms

- P95: 147.70ms

- P99: 147.94ms

- Min: 132ms

- Max: 148ms

**Status codes:** 200 (4)

---

### 215. POST /services/book/:idb065e454e62e6b004b2b0

**URL mẫu:** /services/book/687b065e454e62e6b004b2b0

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 1285.00ms

- P50 (median): 1284.50ms

- P90: 1333.30ms

- P95: 1337.65ms

- P99: 1341.13ms

- Min: 1229ms

- Max: 1342ms

**Status codes:** 200 (4)

---

### 216. GET /admin/contacts/:ide23d072c706790ff78773

**URL mẫu:** /admin/contacts/687e23d072c706790ff78773

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 149.50ms

- P50 (median): 143.50ms

- P90: 175.60ms

- P95: 179.80ms

- P99: 183.16ms

- Min: 127ms

- Max: 184ms

**Status codes:** 200 (3), 500 (1)

---

### 217. GET /admin/orders/:ide0f0ebcf3139b9d878576

**URL mẫu:** /admin/orders/687e0f0ebcf3139b9d878576

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 139.00ms

- P50 (median): 138.00ms

- P90: 145.60ms

- P95: 146.80ms

- P99: 147.76ms

- Min: 132ms

- Max: 148ms

**Status codes:** 200 (3), 304 (1)

---

### 218. GET /admin/edit-product/:ide0aa3b9faef90ec9bd30b

**URL mẫu:** /admin/edit-product/687e0aa3b9faef90ec9bd30b?edit=true

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 263.50ms

- P50 (median): 154.00ms

- P90: 486.10ms

- P95: 552.55ms

- P99: 605.71ms

- Min: 127ms

- Max: 619ms

**Status codes:** 200 (2), 304 (2)

---

### 219. DELETE /admin/services/:idcb2de8484aff32c68bbd

**URL mẫu:** /admin/services/6877cb2de8484aff32c68bbd

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 111.75ms

- P50 (median): 104.50ms

- P90: 129.10ms

- P95: 134.05ms

- P99: 138.01ms

- Min: 99ms

- Max: 139ms

**Status codes:** 500 (4)

---

### 220. GET /admin/orders/:ide5b3cfee94092b6660c4f

**URL mẫu:** /admin/orders/687e5b3cfee94092b6660c4f

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 179.25ms

- P50 (median): 176.00ms

- P90: 196.90ms

- P95: 200.95ms

- P99: 204.19ms

- Min: 160ms

- Max: 205ms

**Status codes:** 200 (3), 304 (1)

---

### 221. DELETE /admin/services/:idf1bab3b7eeb2abed90514

**URL mẫu:** /admin/services/687f1bab3b7eeb2abed90514

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 104.50ms

- P50 (median): 104.00ms

- P90: 111.80ms

- P95: 112.40ms

- P99: 112.88ms

- Min: 97ms

- Max: 113ms

**Status codes:** 500 (4)

---

### 222. POST /admin/bookings/:idf0b04624a20621645102f/approve

**URL mẫu:** /admin/bookings/687f0b04624a20621645102f/approve

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 141.00ms

- P50 (median): 143.00ms

- P90: 164.70ms

- P95: 169.35ms

- P99: 173.07ms

- Min: 104ms

- Max: 174ms

**Status codes:** 500 (3), 302 (1)

---

### 223. GET /admin/reviews/:idfcdc2e7f27da57335c40a

**URL mẫu:** /admin/reviews/687fcdc2e7f27da57335c40a

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 345.00ms

- P50 (median): 307.50ms

- P90: 433.00ms

- P95: 458.50ms

- P99: 478.90ms

- Min: 281ms

- Max: 484ms

**Status codes:** 200 (2), 304 (2)

---

### 224. POST /admin/reviews/:idfd0de263a2ea068a2b3d1/reply

**URL mẫu:** /admin/reviews/687fd0de263a2ea068a2b3d1/reply

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 242.00ms

- P50 (median): 245.50ms

- P90: 284.80ms

- P95: 292.90ms

- P99: 299.38ms

- Min: 176ms

- Max: 301ms

**Status codes:** 302 (2), 500 (2)

---

### 225. GET /services/:idb065e454e62e6b004b2ac/available-slots

**URL mẫu:** /services/687b065e454e62e6b004b2ac/available-slots?date=0002-07-23, /services/687b065e454e62e6b004b2ac/available-slots?date=0020-07-23, /services/687b065e454e62e6b004b2ac/available-slots?date=2025-07-23

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 151.50ms

- P50 (median): 147.50ms

- P90: 166.90ms

- P95: 169.45ms

- P99: 171.49ms

- Min: 139ms

- Max: 172ms

**Status codes:** 200 (4)

---

### 226. GET /services/book/:idb065e454e62e6b004b2a9

**URL mẫu:** /services/book/687b065e454e62e6b004b2a9

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 142.00ms

- P50 (median): 177.50ms

- P90: 196.30ms

- P95: 197.65ms

- P99: 198.73ms

- Min: 14ms

- Max: 199ms

**Status codes:** 200 (3), 302 (1)

---

### 227. GET /services/:idb065e454e62e6b004b2ae/available-slots

**URL mẫu:** /services/687b065e454e62e6b004b2ae/available-slots?date=0002-07-23, /services/687b065e454e62e6b004b2ae/available-slots?date=0020-07-23, /services/687b065e454e62e6b004b2ae/available-slots?date=0202-07-23

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 151.75ms

- P50 (median): 150.00ms

- P90: 176.10ms

- P95: 181.05ms

- P99: 185.01ms

- Min: 121ms

- Max: 186ms

**Status codes:** 200 (4)

---

### 228. GET /products/:idd87f9a05db36ab7179d2f

**URL mẫu:** /products/687d87f9a05db36ab7179d2f

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 315.00ms

- P50 (median): 313.00ms

- P90: 339.10ms

- P95: 341.05ms

- P99: 342.61ms

- Min: 291ms

- Max: 343ms

**Status codes:** 200 (3), 304 (1)

---

### 229. POST /admin/reviews/:idfc04d273e6649becfc1/update-status

**URL mẫu:** /admin/reviews/68805fc04d273e6649becfc1/update-status

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 363.50ms

- P50 (median): 318.50ms

- P90: 477.40ms

- P95: 507.70ms

- P99: 531.94ms

- Min: 279ms

- Max: 538ms

**Status codes:** 200 (4)

---

### 230. POST /admin/reviews/:idfb14d273e6649becfb9/update-status

**URL mẫu:** /admin/reviews/68805fb14d273e6649becfb9/update-status

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 316.75ms

- P50 (median): 296.50ms

- P90: 363.60ms

- P95: 376.80ms

- P99: 387.36ms

- Min: 284ms

- Max: 390ms

**Status codes:** 200 (4)

---

### 231. GET /admin/news/edit/:idb4fd61675c5e69818

**URL mẫu:** /admin/news/edit/6880893b4fd61675c5e69818

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 171.75ms

- P50 (median): 175.00ms

- P90: 185.80ms

- P95: 186.40ms

- P99: 186.88ms

- Min: 150ms

- Max: 187ms

**Status codes:** 200 (3), 304 (1)

---

### 232. GET /admin/orders/:ida698c80704b27d1ef500

**URL mẫu:** /admin/orders/6881a698c80704b27d1ef500

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 168.00ms

- P50 (median): 171.00ms

- P90: 181.80ms

- P95: 183.90ms

- P99: 185.58ms

- Min: 144ms

- Max: 186ms

**Status codes:** 200 (4)

---

### 233. GET /admin/orders/:idad6a1c29f85a38f57a6b

**URL mẫu:** /admin/orders/6881ad6a1c29f85a38f57a6b

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 163.50ms

- P50 (median): 160.00ms

- P90: 182.70ms

- P95: 185.85ms

- P99: 188.37ms

- Min: 145ms

- Max: 189ms

**Status codes:** 200 (4)

---

### 234. GET /admin/orders/:idad451c29f85a38f57a5e

**URL mẫu:** /admin/orders/6881ad451c29f85a38f57a5e

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 186.50ms

- P50 (median): 182.50ms

- P90: 207.00ms

- P95: 210.00ms

- P99: 212.40ms

- Min: 168ms

- Max: 213ms

**Status codes:** 200 (4)

---

### 235. GET /admin/orders/:idb07dd3f493598e20a26f

**URL mẫu:** /admin/orders/6881b07dd3f493598e20a26f

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 169.75ms

- P50 (median): 167.50ms

- P90: 185.10ms

- P95: 188.55ms

- P99: 191.31ms

- Min: 152ms

- Max: 192ms

**Status codes:** 200 (4)

---

### 236. GET /admin/orders/:idafc8d3f493598e20a262

**URL mẫu:** /admin/orders/6881afc8d3f493598e20a262

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 159.25ms

- P50 (median): 150.00ms

- P90: 178.00ms

- P95: 184.00ms

- P99: 188.80ms

- Min: 147ms

- Max: 190ms

**Status codes:** 200 (4)

---

### 237. POST /admin/orders/:idafc8d3f493598e20a262/update-status

**URL mẫu:** /admin/orders/6881afc8d3f493598e20a262/update-status

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 2310.00ms

- P50 (median): 2718.00ms

- P90: 3274.60ms

- P95: 3385.30ms

- P99: 3473.86ms

- Min: 308ms

- Max: 3496ms

**Status codes:** 200 (4)

---

### 238. GET /admin/orders/:idb59f64b3ffd5187f20d8

**URL mẫu:** /admin/orders/6881b59f64b3ffd5187f20d8

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 166.25ms

- P50 (median): 166.50ms

- P90: 172.50ms

- P95: 173.25ms

- P99: 173.85ms

- Min: 158ms

- Max: 174ms

**Status codes:** 200 (4)

---

### 239. GET /admin/orders/:idb85f9063c5f0157d31d8

**URL mẫu:** /admin/orders/6881b85f9063c5f0157d31d8

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 168.00ms

- P50 (median): 164.00ms

- P90: 178.70ms

- P95: 181.85ms

- P99: 184.37ms

- Min: 159ms

- Max: 185ms

**Status codes:** 200 (4)

---

### 240. GET /public/images/products/untitled-1756800267494-471907038.png

**URL mẫu:** /public/images/products/untitled-1756800267494-471907038.png

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 138.50ms

- P50 (median): 146.00ms

- P90: 187.60ms

- P95: 196.30ms

- P99: 203.26ms

- Min: 57ms

- Max: 205ms

**Status codes:** 404 (4)

---

### 241. GET /public/images/products/untitled-1756800421756-751267769.png

**URL mẫu:** /public/images/products/untitled-1756800421756-751267769.png

**Số lượng requests:** 4

**Thời gian đáp ứng:**

- Trung bình: 127.75ms

- P50 (median): 147.00ms

- P90: 153.80ms

- P95: 154.40ms

- P99: 154.88ms

- Min: 62ms

- Max: 155ms

**Status codes:** 404 (4)

---

### 242. GET /products/:ida4aefc68a562c3c2e674c

**URL mẫu:** /products/687a4aefc68a562c3c2e674c

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 375.67ms

- P50 (median): 386.00ms

- P90: 391.60ms

- P95: 392.30ms

- P99: 392.86ms

- Min: 348ms

- Max: 393ms

**Status codes:** 200 (2), 304 (1)

---

### 243. GET /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889280350.jpg

**URL mẫu:** /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889280350.jpg?t=1752889280737, /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889280350.jpg?t=1752889309340, /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889280350.jpg?t=1752889311544

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 55.33ms

- P50 (median): 52.00ms

- P90: 60.80ms

- P95: 61.90ms

- P99: 62.78ms

- Min: 51ms

- Max: 63ms

**Status codes:** 404 (3)

---

### 244. GET /nonexistent-page

**URL mẫu:** /nonexistent-page

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 11.33ms

- P50 (median): 7.00ms

- P90: 18.20ms

- P95: 19.60ms

- P99: 20.72ms

- Min: 6ms

- Max: 21ms

**Status codes:** 404 (3)

---

### 245. POST /cart/clear

**URL mẫu:** /cart/clear

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 54.33ms

- P50 (median): 53.00ms

- P90: 58.60ms

- P95: 59.30ms

- P99: 59.86ms

- Min: 50ms

- Max: 60ms

**Status codes:** 404 (3)

---

### 246. GET /products/:idb0996ab6b3765cffc1b77

**URL mẫu:** /products/687b0996ab6b3765cffc1b77

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 322.33ms

- P50 (median): 306.00ms

- P90: 370.80ms

- P95: 378.90ms

- P99: 385.38ms

- Min: 274ms

- Max: 387ms

**Status codes:** 200 (3)

---

### 247. POST /cart-delete-item

**URL mẫu:** /cart-delete-item

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 55.00ms

- P50 (median): 57.00ms

- P90: 59.40ms

- P95: 59.70ms

- P99: 59.94ms

- Min: 48ms

- Max: 60ms

**Status codes:** 302 (3)

---

### 248. GET /news/:idb0b9eafa881b9eb65b5af

**URL mẫu:** /news/687b0b9eafa881b9eb65b5af

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 104.67ms

- P50 (median): 106.00ms

- P90: 109.20ms

- P95: 109.60ms

- P99: 109.92ms

- Min: 98ms

- Max: 110ms

**Status codes:** 404 (3)

---

### 249. POST /favorites/:idb0996ab6b3765cffc1b89

**URL mẫu:** /favorites/687b0996ab6b3765cffc1b89

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 219.00ms

- P50 (median): 231.00ms

- P90: 237.40ms

- P95: 238.20ms

- P99: 238.84ms

- Min: 187ms

- Max: 239ms

**Status codes:** 200 (3)

---

### 250. GET /admin/contacts/:idc7b08cbc283ebdedc63dc

**URL mẫu:** /admin/contacts/687c7b08cbc283ebdedc63dc

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 114.67ms

- P50 (median): 99.00ms

- P90: 139.00ms

- P95: 144.00ms

- P99: 148.00ms

- Min: 96ms

- Max: 149ms

**Status codes:** 200 (3)

---

### 251. POST /admin/orders/:idd00338b333cfc32765910/update-status

**URL mẫu:** /admin/orders/687d00338b333cfc32765910/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 230.00ms

- P50 (median): 196.00ms

- P90: 277.60ms

- P95: 287.80ms

- P99: 295.96ms

- Min: 196ms

- Max: 298ms

**Status codes:** 200 (3)

---

### 252. GET /auth/orders/:idd34603c71f4336b48641c

**URL mẫu:** /auth/orders/687d34603c71f4336b48641c

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 112.00ms

- P50 (median): 105.00ms

- P90: 121.80ms

- P95: 123.90ms

- P99: 125.58ms

- Min: 105ms

- Max: 126ms

**Status codes:** 304 (2), 200 (1)

---

### 253. GET /admin/edit-product/:idd87faa05db36ab7179d41

**URL mẫu:** /admin/edit-product/687d87faa05db36ab7179d41?edit=true

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 131.33ms

- P50 (median): 143.00ms

- P90: 155.00ms

- P95: 156.50ms

- P99: 157.70ms

- Min: 93ms

- Max: 158ms

**Status codes:** 200 (3)

---

### 254. GET /products/:idd87f9a05db36ab7179d38

**URL mẫu:** /products/687d87f9a05db36ab7179d38

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 349.00ms

- P50 (median): 333.00ms

- P90: 381.00ms

- P95: 387.00ms

- P99: 391.80ms

- Min: 321ms

- Max: 393ms

**Status codes:** 200 (3)

---

### 255. POST /admin/orders/:idd9b8458c68662a727e1fa/update-status

**URL mẫu:** /admin/orders/687d9b8458c68662a727e1fa/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 3038.33ms

- P50 (median): 2851.00ms

- P90: 3375.80ms

- P95: 3441.40ms

- P99: 3493.88ms

- Min: 2757ms

- Max: 3507ms

**Status codes:** 200 (3)

---

### 256. POST /admin/orders/:ide0fc4bcf3139b9d878582/update-status

**URL mẫu:** /admin/orders/687e0fc4bcf3139b9d878582/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 259.67ms

- P50 (median): 227.00ms

- P90: 309.40ms

- P95: 319.70ms

- P99: 327.94ms

- Min: 222ms

- Max: 330ms

**Status codes:** 200 (3)

---

### 257. GET /admin/orders/:ide0e25bcf3139b9d87856c

**URL mẫu:** /admin/orders/687e0e25bcf3139b9d87856c

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 140.00ms

- P50 (median): 140.00ms

- P90: 148.80ms

- P95: 149.90ms

- P99: 150.78ms

- Min: 129ms

- Max: 151ms

**Status codes:** 200 (3)

---

### 258. DELETE /favorites/:ideed049c6388fad2c60dd4

**URL mẫu:** /favorites/687eed049c6388fad2c60dd4

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 267.33ms

- P50 (median): 262.00ms

- P90: 282.80ms

- P95: 285.40ms

- P99: 287.48ms

- Min: 252ms

- Max: 288ms

**Status codes:** 200 (3)

---

### 259. DELETE /admin/reviews/:idf0859624a206216450fa8

**URL mẫu:** /admin/reviews/687f0859624a206216450fa8

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 141.00ms

- P50 (median): 105.00ms

- P90: 198.60ms

- P95: 210.30ms

- P99: 219.66ms

- Min: 96ms

- Max: 222ms

**Status codes:** 500 (2), 200 (1)

---

### 260. DELETE /admin/coupons/:idf92e1573fdf8bda068f0d

**URL mẫu:** /admin/coupons/687f92e1573fdf8bda068f0d

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 136.33ms

- P50 (median): 136.00ms

- P90: 143.20ms

- P95: 144.10ms

- P99: 144.82ms

- Min: 128ms

- Max: 145ms

**Status codes:** 500 (2), 200 (1)

---

### 261. POST /admin/orders/:idfad53b344781bc9dfa8b4/update-status

**URL mẫu:** /admin/orders/687fad53b344781bc9dfa8b4/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 2286.33ms

- P50 (median): 3116.00ms

- P90: 3385.60ms

- P95: 3419.30ms

- P99: 3446.26ms

- Min: 290ms

- Max: 3453ms

**Status codes:** 200 (3)

---

### 262. POST /admin/coupons/:idf92e1573fdf8bda068f0d/edit

**URL mẫu:** /admin/coupons/687f92e1573fdf8bda068f0d/edit

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 163.33ms

- P50 (median): 162.00ms

- P90: 165.20ms

- P95: 165.60ms

- P99: 165.92ms

- Min: 162ms

- Max: 166ms

**Status codes:** 200 (3)

---

### 263. POST /admin/coupons/:idfba59eacb7d87d9c1c10e/edit

**URL mẫu:** /admin/coupons/687fba59eacb7d87d9c1c10e/edit

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 190.33ms

- P50 (median): 190.00ms

- P90: 218.00ms

- P95: 221.50ms

- P99: 224.30ms

- Min: 156ms

- Max: 225ms

**Status codes:** 302 (2), 200 (1)

---

### 264. DELETE /admin/coupons/:idfba59eacb7d87d9c1c10e

**URL mẫu:** /admin/coupons/687fba59eacb7d87d9c1c10e

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 124.33ms

- P50 (median): 112.00ms

- P90: 147.20ms

- P95: 151.60ms

- P99: 155.12ms

- Min: 105ms

- Max: 156ms

**Status codes:** 500 (2), 200 (1)

---

### 265. POST /admin/orders/:idfb661eacb7d87d9c1c0fb/update-status

**URL mẫu:** /admin/orders/687fb661eacb7d87d9c1c0fb/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 1977.67ms

- P50 (median): 2603.00ms

- P90: 2939.00ms

- P95: 2981.00ms

- P99: 3014.60ms

- Min: 307ms

- Max: 3023ms

**Status codes:** 200 (3)

---

### 266. GET /admin/orders/:idfc3a02851a7837d5e3ee5/download-invoice

**URL mẫu:** /admin/orders/687fc3a02851a7837d5e3ee5/download-invoice

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 599.00ms

- P50 (median): 606.00ms

- P90: 606.00ms

- P95: 606.00ms

- P99: 606.00ms

- Min: 585ms

- Max: 606ms

**Status codes:** 200 (3)

---

### 267. DELETE /admin/reviews/:idfb47eeacb7d87d9c1c0db

**URL mẫu:** /admin/reviews/687fb47eeacb7d87d9c1c0db

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 162.33ms

- P50 (median): 129.00ms

- P90: 218.60ms

- P95: 229.80ms

- P99: 238.76ms

- Min: 117ms

- Max: 241ms

**Status codes:** 500 (2), 200 (1)

---

### 268. DELETE /admin/reviews/:idd083b8b333cfc327659c8

**URL mẫu:** /admin/reviews/687d083b8b333cfc327659c8

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 191.00ms

- P50 (median): 132.00ms

- P90: 289.60ms

- P95: 309.30ms

- P99: 325.06ms

- Min: 112ms

- Max: 329ms

**Status codes:** 500 (2), 200 (1)

---

### 269. GET /admin/services/:idfdae37eca11d04268143f/edit

**URL mẫu:** /admin/services/687fdae37eca11d04268143f/edit

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 195.67ms

- P50 (median): 197.00ms

- P90: 199.40ms

- P95: 199.70ms

- P99: 199.94ms

- Min: 190ms

- Max: 200ms

**Status codes:** 200 (2), 302 (1)

---

### 270. POST /services/book/:idb065e454e62e6b004b2a9

**URL mẫu:** /services/book/687b065e454e62e6b004b2a9

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 1431.00ms

- P50 (median): 1231.00ms

- P90: 1748.60ms

- P95: 1813.30ms

- P99: 1865.06ms

- Min: 1184ms

- Max: 1878ms

**Status codes:** 200 (3)

---

### 271. POST /admin/orders/:idd273e6649becf36/update-status

**URL mẫu:** /admin/orders/688057384d273e6649becf36/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 2021.00ms

- P50 (median): 2799.00ms

- P90: 2918.20ms

- P95: 2933.10ms

- P99: 2945.02ms

- Min: 316ms

- Max: 2948ms

**Status codes:** 200 (3)

---

### 272. GET /products/:idb0f4d273e6649becf5d

**URL mẫu:** /products/68805b0f4d273e6649becf5d

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 361.67ms

- P50 (median): 335.00ms

- P90: 399.00ms

- P95: 407.00ms

- P99: 413.40ms

- Min: 335ms

- Max: 415ms

**Status codes:** 304 (2), 200 (1)

---

### 273. GET /admin/contacts/:idf56c2b3d86bc8dd549051/data

**URL mẫu:** /admin/contacts/687f56c2b3d86bc8dd549051/data

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 152.33ms

- P50 (median): 150.00ms

- P90: 162.00ms

- P95: 163.50ms

- P99: 164.70ms

- Min: 142ms

- Max: 165ms

**Status codes:** 200 (2), 304 (1)

---

### 274. POST /admin/contacts/:idf56c2b3d86bc8dd549051/reject-newsletter

**URL mẫu:** /admin/contacts/687f56c2b3d86bc8dd549051/reject-newsletter

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 123.33ms

- P50 (median): 125.00ms

- P90: 130.60ms

- P95: 131.30ms

- P99: 131.86ms

- Min: 113ms

- Max: 132ms

**Status codes:** 501 (3)

---

### 275. GET /admin/news/detail/:idb4fd61675c5e69818

**URL mẫu:** /admin/news/detail/6880893b4fd61675c5e69818

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 176.67ms

- P50 (median): 173.00ms

- P90: 181.80ms

- P95: 182.90ms

- P99: 183.78ms

- Min: 173ms

- Max: 184ms

**Status codes:** 304 (2), 200 (1)

---

### 276. GET /admin/accounts/:idcf13c0a45f7cb0564636/edit

**URL mẫu:** /admin/accounts/6880cf13c0a45f7cb0564636/edit

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 519.00ms

- P50 (median): 513.00ms

- P90: 528.20ms

- P95: 530.10ms

- P99: 531.62ms

- Min: 512ms

- Max: 532ms

**Status codes:** 200 (2), 304 (1)

---

### 277. GET /images/avatars/avatar-6880cf13c0a45f7cb0564636-1753272929310.png

**URL mẫu:** /images/avatars/avatar-6880cf13c0a45f7cb0564636-1753272929310.png?t=1753286229299, /images/avatars/avatar-6880cf13c0a45f7cb0564636-1753272929310.png?t=1753286247168, /images/avatars/avatar-6880cf13c0a45f7cb0564636-1753272929310.png?t=1753286262370

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 73.33ms

- P50 (median): 78.00ms

- P90: 81.20ms

- P95: 81.60ms

- P99: 81.92ms

- Min: 60ms

- Max: 82ms

**Status codes:** 200 (3)

---

### 278. POST /admin/coupons/:ide9ddb2b696d66f0/edit

**URL mẫu:** /admin/coupons/688107066e9ddb2b696d66f0/edit

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 175.00ms

- P50 (median): 175.00ms

- P90: 182.20ms

- P95: 183.10ms

- P99: 183.82ms

- Min: 166ms

- Max: 184ms

**Status codes:** 302 (3)

---

### 279. POST /admin/orders/:ide9ddb2b696d6734/update-status

**URL mẫu:** /admin/orders/688109046e9ddb2b696d6734/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 2095.00ms

- P50 (median): 2920.00ms

- P90: 2988.80ms

- P95: 2997.40ms

- P99: 3004.28ms

- Min: 359ms

- Max: 3006ms

**Status codes:** 200 (3)

---

### 280. GET /auth/orders/:ide9ddb2b696d6734/invoice

**URL mẫu:** /auth/orders/688109046e9ddb2b696d6734/invoice

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 352.67ms

- P50 (median): 263.00ms

- P90: 628.60ms

- P95: 674.30ms

- P99: 710.86ms

- Min: 75ms

- Max: 720ms

**Status codes:** 404 (2), 200 (1)

---

### 281. POST /admin/orders/:idab6a4fa932c04b18974e/update-status

**URL mẫu:** /admin/orders/6881ab6a4fa932c04b18974e/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 2009.00ms

- P50 (median): 2704.00ms

- P90: 2913.60ms

- P95: 2939.80ms

- P99: 2960.76ms

- Min: 357ms

- Max: 2966ms

**Status codes:** 200 (3)

---

### 282. POST /admin/orders/:ida698c80704b27d1ef500/update-status

**URL mẫu:** /admin/orders/6881a698c80704b27d1ef500/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 1935.67ms

- P50 (median): 2688.00ms

- P90: 2808.80ms

- P95: 2823.90ms

- P99: 2835.98ms

- Min: 280ms

- Max: 2839ms

**Status codes:** 200 (3)

---

### 283. POST /admin/orders/:idad6a1c29f85a38f57a6b/update-status

**URL mẫu:** /admin/orders/6881ad6a1c29f85a38f57a6b/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 1960.33ms

- P50 (median): 2667.00ms

- P90: 2848.60ms

- P95: 2871.30ms

- P99: 2889.46ms

- Min: 320ms

- Max: 2894ms

**Status codes:** 200 (3)

---

### 284. POST /admin/orders/:idad451c29f85a38f57a5e/update-status

**URL mẫu:** /admin/orders/6881ad451c29f85a38f57a5e/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 2035.67ms

- P50 (median): 2825.00ms

- P90: 2917.80ms

- P95: 2929.40ms

- P99: 2938.68ms

- Min: 341ms

- Max: 2941ms

**Status codes:** 200 (3)

---

### 285. POST /admin/orders/:idb07dd3f493598e20a26f/update-status

**URL mẫu:** /admin/orders/6881b07dd3f493598e20a26f/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 1982.00ms

- P50 (median): 2785.00ms

- P90: 2858.60ms

- P95: 2867.80ms

- P99: 2875.16ms

- Min: 284ms

- Max: 2877ms

**Status codes:** 200 (3)

---

### 286. POST /admin/orders/:idfc3a02851a7837d5e3ee5/update-status

**URL mẫu:** /admin/orders/687fc3a02851a7837d5e3ee5/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 279.00ms

- P50 (median): 273.00ms

- P90: 306.60ms

- P95: 310.80ms

- P99: 314.16ms

- Min: 249ms

- Max: 315ms

**Status codes:** 200 (3)

---

### 287. POST /admin/orders/:idb5bb64b3ffd5187f20e5/update-status

**URL mẫu:** /admin/orders/6881b5bb64b3ffd5187f20e5/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 3075.67ms

- P50 (median): 2955.00ms

- P90: 3324.60ms

- P95: 3370.80ms

- P99: 3407.76ms

- Min: 2855ms

- Max: 3417ms

**Status codes:** 200 (3)

---

### 288. POST /admin/orders/:idb59f64b3ffd5187f20d8/update-status

**URL mẫu:** /admin/orders/6881b59f64b3ffd5187f20d8/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 2863.67ms

- P50 (median): 2897.00ms

- P90: 2987.40ms

- P95: 2998.70ms

- P99: 3007.74ms

- Min: 2684ms

- Max: 3010ms

**Status codes:** 200 (3)

---

### 289. POST /admin/orders/:idb85f9063c5f0157d31d8/update-status

**URL mẫu:** /admin/orders/6881b85f9063c5f0157d31d8/update-status

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 2790.67ms

- P50 (median): 2754.00ms

- P90: 2869.20ms

- P95: 2883.60ms

- P99: 2895.12ms

- Min: 2720ms

- Max: 2898ms

**Status codes:** 200 (3)

---

### 290. GET /services/book/:idb5a385f69907da1040ff5c

**URL mẫu:** /services/book/68b5a385f69907da1040ff5c

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 18.33ms

- P50 (median): 16.00ms

- P90: 28.80ms

- P95: 30.40ms

- P99: 31.68ms

- Min: 7ms

- Max: 32ms

**Status codes:** 302 (3)

---

### 291. GET /public/images/products/untitled-1756800573465-799418742.png

**URL mẫu:** /public/images/products/untitled-1756800573465-799418742.png

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 112.33ms

- P50 (median): 61.00ms

- P90: 186.60ms

- P95: 202.30ms

- P99: 214.86ms

- Min: 58ms

- Max: 218ms

**Status codes:** 404 (3)

---

### 292. GET /public/images/products/untitled-1756800662266-805388303.png

**URL mẫu:** /public/images/products/untitled-1756800662266-805388303.png

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 64.00ms

- P50 (median): 65.00ms

- P90: 69.00ms

- P95: 69.50ms

- P99: 69.90ms

- Min: 57ms

- Max: 70ms

**Status codes:** 404 (3)

---

### 293. GET /services/book/:idc58b274a8c08dc0df238a1

**URL mẫu:** /services/book/68c58b274a8c08dc0df238a1

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 78.67ms

- P50 (median): 8.00ms

- P90: 180.00ms

- P95: 201.50ms

- P99: 218.70ms

- Min: 5ms

- Max: 223ms

**Status codes:** 302 (2), 200 (1)

---

### 294. GET /admin/orders/:idd11904f4ac4cbcab012309

**URL mẫu:** /admin/orders/68d11904f4ac4cbcab012309

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 167.00ms

- P50 (median): 165.00ms

- P90: 180.20ms

- P95: 182.10ms

- P99: 183.62ms

- Min: 152ms

- Max: 184ms

**Status codes:** 400 (2), 200 (1)

---

### 295. GET /images/about-1.jpg

**URL mẫu:** /images/about-1.jpg

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 44.67ms

- P50 (median): 39.00ms

- P90: 52.60ms

- P95: 54.30ms

- P99: 55.66ms

- Min: 39ms

- Max: 56ms

**Status codes:** 304 (2), 200 (1)

---

### 296. GET /technical-services

**URL mẫu:** /technical-services

**Số lượng requests:** 3

**Thời gian đáp ứng:**

- Trung bình: 53.33ms

- P50 (median): 54.00ms

- P90: 56.40ms

- P95: 56.70ms

- P99: 56.94ms

- Min: 49ms

- Max: 57ms

**Status codes:** 404 (3)

---

### 297. POST /favorites/:ida4aefc68a562c3c2e674c

**URL mẫu:** /favorites/687a4aefc68a562c3c2e674c

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 242.50ms

- P50 (median): 242.50ms

- P90: 242.90ms

- P95: 242.95ms

- P99: 242.99ms

- Min: 242ms

- Max: 243ms

**Status codes:** 200 (2)

---

### 298. DELETE /favorites/:ida4aefc68a562c3c2e674c

**URL mẫu:** /favorites/687a4aefc68a562c3c2e674c

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 229.50ms

- P50 (median): 229.50ms

- P90: 240.30ms

- P95: 241.65ms

- P99: 242.73ms

- Min: 216ms

- Max: 243ms

**Status codes:** 200 (2)

---

### 299. GET /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889196153.jpg

**URL mẫu:** /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889196153.jpg?t=1752889196499, /images/avatars/avatar-687aeaee3c54691df58a9d25-1752889196153.jpg?t=1752889274986

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 51.00ms

- P50 (median): 51.00ms

- P90: 54.20ms

- P95: 54.60ms

- P99: 54.92ms

- Min: 47ms

- Max: 55ms

**Status codes:** 404 (2)

---

### 300. GET /payment-success/:idaf872e5384693303144c1

**URL mẫu:** /payment-success/687af872e5384693303144c1

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 103.00ms

- P50 (median): 103.00ms

- P90: 107.00ms

- P95: 107.50ms

- P99: 107.90ms

- Min: 98ms

- Max: 108ms

**Status codes:** 200 (2)

---

### 301. GET /reviews/:idc38388b5018014

**URL mẫu:** /reviews/6865522580c38388b5018014?page=1&limit=10&_=1752893277139, /reviews/6865522580c38388b5018014?page=1&limit=10

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 147.00ms

- P50 (median): 147.00ms

- P90: 147.00ms

- P95: 147.00ms

- P99: 147.00ms

- Min: 147ms

- Max: 147ms

**Status codes:** 200 (2)

---

### 302. GET /reviews/:idc38388b5018010

**URL mẫu:** /reviews/6865522580c38388b5018010?page=1&limit=10, /reviews/6865522580c38388b5018010?page=1&limit=10&_=1752893403589

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 144.50ms

- P50 (median): 144.50ms

- P90: 146.50ms

- P95: 146.75ms

- P99: 146.95ms

- Min: 142ms

- Max: 147ms

**Status codes:** 200 (2)

---

### 303. GET /test-coupon

**URL mẫu:** /test-coupon

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 6.00ms

- P50 (median): 6.00ms

- P90: 6.00ms

- P95: 6.00ms

- P99: 6.00ms

- Min: 6ms

- Max: 6ms

**Status codes:** 200 (2)

---

### 304. GET /test-api

**URL mẫu:** /test-api

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 7.00ms

- P50 (median): 7.00ms

- P90: 7.00ms

- P95: 7.00ms

- P99: 7.00ms

- Min: 7ms

- Max: 7ms

**Status codes:** 200 (2)

---

### 305. GET /reviews/:idb0996ab6b3765cffc1b77

**URL mẫu:** /reviews/687b0996ab6b3765cffc1b77?page=1&limit=10, /reviews/687b0996ab6b3765cffc1b77?page=1&limit=10&_=1752902867229

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 163.00ms

- P50 (median): 163.00ms

- P90: 164.60ms

- P95: 164.80ms

- P99: 164.96ms

- Min: 161ms

- Max: 165ms

**Status codes:** 200 (2)

---

### 306. GET /admin/reviews/:idaef8a614853c5b4c70f73

**URL mẫu:** /admin/reviews/687aef8a614853c5b4c70f73

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 170.00ms

- P50 (median): 170.00ms

- P90: 171.60ms

- P95: 171.80ms

- P99: 171.96ms

- Min: 168ms

- Max: 172ms

**Status codes:** 200 (1), 304 (1)

---

### 307. PUT /admin/reviews/:idaef8a614853c5b4c70f73/status

**URL mẫu:** /admin/reviews/687aef8a614853c5b4c70f73/status

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 53.00ms

- P50 (median): 53.00ms

- P90: 54.60ms

- P95: 54.80ms

- P99: 54.96ms

- Min: 51ms

- Max: 55ms

**Status codes:** 404 (2)

---

### 308. GET /reviews/:idb0996ab6b3765cffc1b76

**URL mẫu:** /reviews/687b0996ab6b3765cffc1b76

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 92.00ms

- P50 (median): 92.00ms

- P90: 96.80ms

- P95: 97.40ms

- P99: 97.88ms

- Min: 86ms

- Max: 98ms

**Status codes:** 200 (2)

---

### 309. GET /admin/news/edit/:idb0b9eafa881b9eb65b5af

**URL mẫu:** /admin/news/edit/687b0b9eafa881b9eb65b5af

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 63.00ms

- P50 (median): 63.00ms

- P90: 66.20ms

- P95: 66.60ms

- P99: 66.92ms

- Min: 59ms

- Max: 67ms

**Status codes:** 404 (2)

---

### 310. GET /services/book/:idb065e454e62e6b004b2b0

**URL mẫu:** /services/book/687b065e454e62e6b004b2b0

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 95.50ms

- P50 (median): 95.50ms

- P90: 155.10ms

- P95: 162.55ms

- P99: 168.51ms

- Min: 21ms

- Max: 170ms

**Status codes:** 200 (1), 302 (1)

---

### 311. GET /news/:idbaaa21b43a1826647ecf8

**URL mẫu:** /news/687baaa21b43a1826647ecf8

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 188.50ms

- P50 (median): 188.50ms

- P90: 203.30ms

- P95: 205.15ms

- P99: 206.63ms

- Min: 170ms

- Max: 207ms

**Status codes:** 200 (2)

---

### 312. GET /products/:idb0996ab6b3765cffc1b7c

**URL mẫu:** /products/687b0996ab6b3765cffc1b7c

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 317.50ms

- P50 (median): 317.50ms

- P90: 317.90ms

- P95: 317.95ms

- P99: 317.99ms

- Min: 317ms

- Max: 318ms

**Status codes:** 200 (2)

---

### 313. GET /products/:idb0996ab6b3765cffc1b82

**URL mẫu:** /products/687b0996ab6b3765cffc1b82

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 336.00ms

- P50 (median): 336.00ms

- P90: 365.60ms

- P95: 369.30ms

- P99: 372.26ms

- Min: 299ms

- Max: 373ms

**Status codes:** 200 (2)

---

### 314. GET /products/:idb0996ab6b3765cffc1b76

**URL mẫu:** /products/687b0996ab6b3765cffc1b76

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 331.00ms

- P50 (median): 331.00ms

- P90: 337.40ms

- P95: 338.20ms

- P99: 338.84ms

- Min: 323ms

- Max: 339ms

**Status codes:** 200 (2)

---

### 315. GET /admin/contacts/:idc76b70a0149ba75322ad2

**URL mẫu:** /admin/contacts/687c76b70a0149ba75322ad2

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 147.00ms

- P50 (median): 147.00ms

- P90: 189.40ms

- P95: 194.70ms

- P99: 198.94ms

- Min: 94ms

- Max: 200ms

**Status codes:** 200 (2)

---

### 316. GET /news/:idbaaa31b43a1826647ecfc

**URL mẫu:** /news/687baaa31b43a1826647ecfc

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 207.50ms

- P50 (median): 207.50ms

- P90: 209.50ms

- P95: 209.75ms

- P99: 209.95ms

- Min: 205ms

- Max: 210ms

**Status codes:** 200 (2)

---

### 317. POST /admin/orders/:idd01318b333cfc32765919/update-status

**URL mẫu:** /admin/orders/687d01318b333cfc32765919/update-status

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 130.00ms

- P50 (median): 130.00ms

- P90: 197.20ms

- P95: 205.60ms

- P99: 212.32ms

- Min: 46ms

- Max: 214ms

**Status codes:** 200 (1), 404 (1)

---

### 318. GET /auth/orders/:idd371b3c71f4336b48643c

**URL mẫu:** /auth/orders/687d371b3c71f4336b48643c

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 115.50ms

- P50 (median): 115.50ms

- P90: 116.70ms

- P95: 116.85ms

- P99: 116.97ms

- Min: 114ms

- Max: 117ms

**Status codes:** 200 (1), 304 (1)

---

### 319. GET /admin/coupons/:idb1d874431be93582861b5/edit

**URL mẫu:** /admin/coupons/687b1d874431be93582861b5/edit

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 105.00ms

- P50 (median): 105.00ms

- P90: 109.80ms

- P95: 110.40ms

- P99: 110.88ms

- Min: 99ms

- Max: 111ms

**Status codes:** 200 (2)

---

### 320. GET /admin/orders/:idd899b21e81b0f88ab5004

**URL mẫu:** /admin/orders/687d899b21e81b0f88ab5004

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 119.50ms

- P50 (median): 119.50ms

- P90: 133.50ms

- P95: 135.25ms

- P99: 136.65ms

- Min: 102ms

- Max: 137ms

**Status codes:** 200 (2)

---

### 321. POST /admin/coupons/:idd9355610b273b48a15f15/edit

**URL mẫu:** /admin/coupons/687d9355610b273b48a15f15/edit

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 137.00ms

- P50 (median): 137.00ms

- P90: 143.40ms

- P95: 144.20ms

- P99: 144.84ms

- Min: 129ms

- Max: 145ms

**Status codes:** 302 (2)

---

### 322. GET /products/:idd87f9a05db36ab7179d37

**URL mẫu:** /products/687d87f9a05db36ab7179d37

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 286.00ms

- P50 (median): 286.00ms

- P90: 317.20ms

- P95: 321.10ms

- P99: 324.22ms

- Min: 247ms

- Max: 325ms

**Status codes:** 200 (2)

---

### 323. GET /products/:idd87f9a05db36ab7179d39

**URL mẫu:** /products/687d87f9a05db36ab7179d39

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 328.00ms

- P50 (median): 328.00ms

- P90: 336.00ms

- P95: 337.00ms

- P99: 337.80ms

- Min: 318ms

- Max: 338ms

**Status codes:** 200 (2)

---

### 324. GET /admin/orders/:idd9b8458c68662a727e1fa

**URL mẫu:** /admin/orders/687d9b8458c68662a727e1fa

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 106.00ms

- P50 (median): 106.00ms

- P90: 110.00ms

- P95: 110.50ms

- P99: 110.90ms

- Min: 101ms

- Max: 111ms

**Status codes:** 200 (2)

---

### 325. GET /admin/orders/:iddaa83f78fe0699534e968

**URL mẫu:** /admin/orders/687daa83f78fe0699534e968

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 91.50ms

- P50 (median): 91.50ms

- P90: 93.50ms

- P95: 93.75ms

- P99: 93.95ms

- Min: 89ms

- Max: 94ms

**Status codes:** 200 (2)

---

### 326. POST /auth/orders/:iddad97f78fe0699534e9a2/cancel

**URL mẫu:** /auth/orders/687dad97f78fe0699534e9a2/cancel

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 165.50ms

- P50 (median): 165.50ms

- P90: 219.50ms

- P95: 226.25ms

- P99: 231.65ms

- Min: 98ms

- Max: 233ms

**Status codes:** 200 (1), 400 (1)

---

### 327. POST /admin/bookings/:iddd53963ea42ab0146cff5/approve

**URL mẫu:** /admin/bookings/687dd53963ea42ab0146cff5/approve

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 3272.50ms

- P50 (median): 3272.50ms

- P90: 3603.30ms

- P95: 3644.65ms

- P99: 3677.73ms

- Min: 2859ms

- Max: 3686ms

**Status codes:** 200 (2)

---

### 328. GET /services/:idb065e454e62e6b004b2ad

**URL mẫu:** /services/687b065e454e62e6b004b2ad

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 155.00ms

- P50 (median): 155.00ms

- P90: 157.40ms

- P95: 157.70ms

- P99: 157.94ms

- Min: 152ms

- Max: 158ms

**Status codes:** 200 (1), 304 (1)

---

### 329. POST /admin/orders/:iddd2ed7d172e34252b1482/update-status

**URL mẫu:** /admin/orders/687dd2ed7d172e34252b1482/update-status

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 260.00ms

- P50 (median): 260.00ms

- P90: 275.20ms

- P95: 277.10ms

- P99: 278.62ms

- Min: 241ms

- Max: 279ms

**Status codes:** 200 (2)

---

### 330. POST /admin/coupons/generate-code

**URL mẫu:** /admin/coupons/generate-code

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 333.50ms

- P50 (median): 333.50ms

- P90: 442.70ms

- P95: 456.35ms

- P99: 467.27ms

- Min: 197ms

- Max: 470ms

**Status codes:** 500 (2)

---

### 331. POST /admin/orders/:ide10ccbcf3139b9d87858c/update-status

**URL mẫu:** /admin/orders/687e10ccbcf3139b9d87858c/update-status

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 229.00ms

- P50 (median): 229.00ms

- P90: 232.20ms

- P95: 232.60ms

- P99: 232.92ms

- Min: 225ms

- Max: 233ms

**Status codes:** 200 (2)

---

### 332. POST /admin/orders/:ide0e25bcf3139b9d87856c/update-status

**URL mẫu:** /admin/orders/687e0e25bcf3139b9d87856c/update-status

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 263.00ms

- P50 (median): 263.00ms

- P90: 299.00ms

- P95: 303.50ms

- P99: 307.10ms

- Min: 218ms

- Max: 308ms

**Status codes:** 200 (2)

---

### 333. DELETE /admin/contacts/:ide23d072c706790ff78773

**URL mẫu:** /admin/contacts/687e23d072c706790ff78773

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 100.00ms

- P50 (median): 100.00ms

- P90: 102.40ms

- P95: 102.70ms

- P99: 102.94ms

- Min: 97ms

- Max: 103ms

**Status codes:** 500 (2)

---

### 334. GET /admin/orders/:ide56a8fee94092b6660bd3

**URL mẫu:** /admin/orders/687e56a8fee94092b6660bd3

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 149.00ms

- P50 (median): 149.00ms

- P90: 154.60ms

- P95: 155.30ms

- P99: 155.86ms

- Min: 142ms

- Max: 156ms

**Status codes:** 200 (2)

---

### 335. DELETE /admin/orders/:ide5ab9fee94092b6660c41

**URL mẫu:** /admin/orders/687e5ab9fee94092b6660c41

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 126.50ms

- P50 (median): 126.50ms

- P90: 173.30ms

- P95: 179.15ms

- P99: 183.83ms

- Min: 68ms

- Max: 185ms

**Status codes:** 200 (1), 404 (1)

---

### 336. GET /admin/orders/:ide588afee94092b6660c11/print

**URL mẫu:** /admin/orders/687e588afee94092b6660c11/print

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 63.00ms

- P50 (median): 63.00ms

- P90: 63.80ms

- P95: 63.90ms

- P99: 63.98ms

- Min: 62ms

- Max: 64ms

**Status codes:** 404 (2)

---

### 337. GET /admin/edit-product/:ideea9f4fc21c7ec8b528a2

**URL mẫu:** /admin/edit-product/687eea9f4fc21c7ec8b528a2?edit=true

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 170.00ms

- P50 (median): 170.00ms

- P90: 173.20ms

- P95: 173.60ms

- P99: 173.92ms

- Min: 166ms

- Max: 174ms

**Status codes:** 200 (1), 304 (1)

---

### 338. GET /admin/edit-product/:ideed049c6388fad2c60dd4

**URL mẫu:** /admin/edit-product/687eed049c6388fad2c60dd4?edit=true

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 151.50ms

- P50 (median): 151.50ms

- P90: 154.30ms

- P95: 154.65ms

- P99: 154.93ms

- Min: 148ms

- Max: 155ms

**Status codes:** 200 (2)

---

### 339. POST /admin/orders/:ide5b3cfee94092b6660c4f/update-status

**URL mẫu:** /admin/orders/687e5b3cfee94092b6660c4f/update-status

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 2761.00ms

- P50 (median): 2761.00ms

- P90: 2825.00ms

- P95: 2833.00ms

- P99: 2839.40ms

- Min: 2681ms

- Max: 2841ms

**Status codes:** 200 (2)

---

### 340. GET /products/:ideea9f4fc21c7ec8b528a2

**URL mẫu:** /products/687eea9f4fc21c7ec8b528a2

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 358.00ms

- P50 (median): 358.00ms

- P90: 376.40ms

- P95: 378.70ms

- P99: 380.54ms

- Min: 335ms

- Max: 381ms

**Status codes:** 200 (2)

---

### 341. GET /admin/public/images/services/:id-z6814946654144_0f9339facc683250c28e144d69515f8d.jpg

**URL mẫu:** /admin/public/images/services/1753164630530-z6814946654144_0f9339facc683250c28e144d69515f8d.jpg

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 104.50ms

- P50 (median): 104.50ms

- P90: 128.10ms

- P95: 131.05ms

- P99: 133.41ms

- Min: 75ms

- Max: 134ms

**Status codes:** 404 (2)

---

### 342. DELETE /admin/reviews/:idf0a54624a20621645100d

**URL mẫu:** /admin/reviews/687f0a54624a20621645100d

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 173.50ms

- P50 (median): 173.50ms

- P90: 231.50ms

- P95: 238.75ms

- P99: 244.55ms

- Min: 101ms

- Max: 246ms

**Status codes:** 200 (1), 500 (1)

---

### 343. GET /admin/coupons/:idfba59eacb7d87d9c1c10e/edit

**URL mẫu:** /admin/coupons/687fba59eacb7d87d9c1c10e/edit

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 170.50ms

- P50 (median): 170.50ms

- P90: 178.10ms

- P95: 179.05ms

- P99: 179.81ms

- Min: 161ms

- Max: 180ms

**Status codes:** 200 (2)

---

### 344. POST /admin/reviews/:idfb47eeacb7d87d9c1c0db/reply

**URL mẫu:** /admin/reviews/687fb47eeacb7d87d9c1c0db/reply

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 230.50ms

- P50 (median): 230.50ms

- P90: 249.30ms

- P95: 251.65ms

- P99: 253.53ms

- Min: 207ms

- Max: 254ms

**Status codes:** 302 (2)

---

### 345. POST /admin/reviews/:idf0a54624a20621645100d/reply

**URL mẫu:** /admin/reviews/687f0a54624a20621645100d/reply

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 294.00ms

- P50 (median): 294.00ms

- P90: 313.20ms

- P95: 315.60ms

- P99: 317.52ms

- Min: 270ms

- Max: 318ms

**Status codes:** 302 (2)

---

### 346. POST /admin/services/:idfdae37eca11d04268143f/edit

**URL mẫu:** /admin/services/687fdae37eca11d04268143f/edit

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 190.00ms

- P50 (median): 190.00ms

- P90: 212.40ms

- P95: 215.20ms

- P99: 217.44ms

- Min: 162ms

- Max: 218ms

**Status codes:** 302 (2)

---

### 347. GET /admin/services/:idfdbfd04760238bfe1369b/edit

**URL mẫu:** /admin/services/687fdbfd04760238bfe1369b/edit

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 167.00ms

- P50 (median): 167.00ms

- P90: 169.40ms

- P95: 169.70ms

- P99: 169.94ms

- Min: 164ms

- Max: 170ms

**Status codes:** 200 (2)

---

### 348. POST /admin/services/:idfdbfd04760238bfe1369b/edit

**URL mẫu:** /admin/services/687fdbfd04760238bfe1369b/edit

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 173.50ms

- P50 (median): 173.50ms

- P90: 175.50ms

- P95: 175.75ms

- P99: 175.95ms

- Min: 171ms

- Max: 176ms

**Status codes:** 302 (2)

---

### 349. POST /admin/bookings/:idfe30a29965a83c3862d1a/reject

**URL mẫu:** /admin/bookings/687fe30a29965a83c3862d1a/reject

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 152.50ms

- P50 (median): 152.50ms

- P90: 156.10ms

- P95: 156.55ms

- P99: 156.91ms

- Min: 148ms

- Max: 157ms

**Status codes:** 302 (2)

---

### 350. DELETE /admin/contacts/:idc7b08cbc283ebdedc63dc

**URL mẫu:** /admin/contacts/687c7b08cbc283ebdedc63dc

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 153.00ms

- P50 (median): 153.00ms

- P90: 170.60ms

- P95: 172.80ms

- P99: 174.56ms

- Min: 131ms

- Max: 175ms

**Status codes:** 200 (1), 500 (1)

---

### 351. GET /admin/contacts/:idc7b09cbc283ebdedc63de

**URL mẫu:** /admin/contacts/687c7b09cbc283ebdedc63de

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 151.00ms

- P50 (median): 151.00ms

- P90: 162.20ms

- P95: 163.60ms

- P99: 164.72ms

- Min: 137ms

- Max: 165ms

**Status codes:** 200 (2)

---

### 352. GET /auth/orders/:idd273e6649becf36

**URL mẫu:** /auth/orders/688057384d273e6649becf36

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 156.50ms

- P50 (median): 156.50ms

- P90: 158.50ms

- P95: 158.75ms

- P99: 158.95ms

- Min: 154ms

- Max: 159ms

**Status codes:** 200 (1), 304 (1)

---

### 353. GET /products/:idd87f9a05db36ab7179d33

**URL mẫu:** /products/687d87f9a05db36ab7179d33

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 355.00ms

- P50 (median): 355.00ms

- P90: 361.40ms

- P95: 362.20ms

- P99: 362.84ms

- Min: 347ms

- Max: 363ms

**Status codes:** 200 (1), 304 (1)

---

### 354. POST /admin/reviews/:idfb14d273e6649becfb9/reply

**URL mẫu:** /admin/reviews/68805fb14d273e6649becfb9/reply

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 224.50ms

- P50 (median): 224.50ms

- P90: 239.30ms

- P95: 241.15ms

- P99: 242.63ms

- Min: 206ms

- Max: 243ms

**Status codes:** 200 (1), 302 (1)

---

### 355. GET /admin/coupons/:idfbe1b51dca0e02a8850a6/edit

**URL mẫu:** /admin/coupons/687fbe1b51dca0e02a8850a6/edit

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 153.50ms

- P50 (median): 153.50ms

- P90: 156.30ms

- P95: 156.65ms

- P99: 156.93ms

- Min: 150ms

- Max: 157ms

**Status codes:** 200 (1), 304 (1)

---

### 356. GET /admin/contacts/:idfeab76a7f185b6a2e/data

**URL mẫu:** /admin/contacts/6880831feab76a7f185b6a2e/data

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 141.50ms

- P50 (median): 141.50ms

- P90: 142.70ms

- P95: 142.85ms

- P99: 142.97ms

- Min: 140ms

- Max: 143ms

**Status codes:** 200 (1), 304 (1)

---

### 357. GET /admin/orders/:idda8ec0a45f7cb056470d

**URL mẫu:** /admin/orders/6880da8ec0a45f7cb056470d

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 153.50ms

- P50 (median): 153.50ms

- P90: 157.10ms

- P95: 157.55ms

- P99: 157.91ms

- Min: 149ms

- Max: 158ms

**Status codes:** 200 (2)

---

### 358. GET /admin/orders/:ide9ddb2b696d6734/download-invoice

**URL mẫu:** /admin/orders/688109046e9ddb2b696d6734/download-invoice

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 537.50ms

- P50 (median): 537.50ms

- P90: 550.70ms

- P95: 552.35ms

- P99: 553.67ms

- Min: 521ms

- Max: 554ms

**Status codes:** 200 (2)

---

### 359. POST /services/check-booking-conflict

**URL mẫu:** /services/check-booking-conflict

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 122.50ms

- P50 (median): 122.50ms

- P90: 140.50ms

- P95: 142.75ms

- P99: 144.55ms

- Min: 100ms

- Max: 145ms

**Status codes:** 200 (2)

---

### 360. GET /admin/orders/:idd273e6649becf26

**URL mẫu:** /admin/orders/688056384d273e6649becf26

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 203.00ms

- P50 (median): 203.00ms

- P90: 244.60ms

- P95: 249.80ms

- P99: 253.96ms

- Min: 151ms

- Max: 255ms

**Status codes:** 200 (2)

---

### 361. GET /admin/edit-product/:idb3ac02cbd695d9cc1b4

**URL mẫu:** /admin/edit-product/68822b3ac02cbd695d9cc1b4?edit=true

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 163.50ms

- P50 (median): 163.50ms

- P90: 166.30ms

- P95: 166.65ms

- P99: 166.93ms

- Min: 160ms

- Max: 167ms

**Status codes:** 200 (1), 304 (1)

---

### 362. GET /news/:idb5a385f69907da1040ff56

**URL mẫu:** /news/68b5a385f69907da1040ff56

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 195.00ms

- P50 (median): 195.00ms

- P90: 200.60ms

- P95: 201.30ms

- P99: 201.86ms

- Min: 188ms

- Max: 202ms

**Status codes:** 200 (2)

---

### 363. GET /news/:idb5a385f69907da1040ff4e

**URL mẫu:** /news/68b5a385f69907da1040ff4e

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 185.50ms

- P50 (median): 185.50ms

- P90: 193.90ms

- P95: 194.95ms

- P99: 195.79ms

- Min: 175ms

- Max: 196ms

**Status codes:** 200 (2)

---

### 364. GET /auth/favorites

**URL mẫu:** /auth/favorites

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 77.00ms

- P50 (median): 77.00ms

- P90: 78.60ms

- P95: 78.80ms

- P99: 78.96ms

- Min: 75ms

- Max: 79ms

**Status codes:** 404 (2)

---

### 365. GET /admin/news/edit/:idb5a385f69907da1040ff56

**URL mẫu:** /admin/news/edit/68b5a385f69907da1040ff56

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 187.50ms

- P50 (median): 187.50ms

- P90: 194.30ms

- P95: 195.15ms

- P99: 195.83ms

- Min: 179ms

- Max: 196ms

**Status codes:** 200 (1), 304 (1)

---

### 366. GET /admin/orders/:idc5853ff545b1f547ff02a2

**URL mẫu:** /admin/orders/68c5853ff545b1f547ff02a2

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 190.00ms

- P50 (median): 190.00ms

- P90: 194.80ms

- P95: 195.40ms

- P99: 195.88ms

- Min: 184ms

- Max: 196ms

**Status codes:** 200 (1), 400 (1)

---

### 367. GET /admin/services/:idc58b274a8c08dc0df238a1/edit

**URL mẫu:** /admin/services/68c58b274a8c08dc0df238a1/edit

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 214.00ms

- P50 (median): 214.00ms

- P90: 247.60ms

- P95: 251.80ms

- P99: 255.16ms

- Min: 172ms

- Max: 256ms

**Status codes:** 200 (2)

---

### 368. POST /admin/services/:idc58b274a8c08dc0df238a1/edit

**URL mẫu:** /admin/services/68c58b274a8c08dc0df238a1/edit

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 209.00ms

- P50 (median): 209.00ms

- P90: 234.60ms

- P95: 237.80ms

- P99: 240.36ms

- Min: 177ms

- Max: 241ms

**Status codes:** 302 (2)

---

### 369. GET /services/book/:idc58b274a8c08dc0df238a2

**URL mẫu:** /services/book/68c58b274a8c08dc0df238a2

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 8.00ms

- P50 (median): 8.00ms

- P90: 8.00ms

- P95: 8.00ms

- P99: 8.00ms

- Min: 8ms

- Max: 8ms

**Status codes:** 302 (2)

---

### 370. GET /auth/orders/:idd11904f4ac4cbcab012309

**URL mẫu:** /auth/orders/68d11904f4ac4cbcab012309

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 207.00ms

- P50 (median): 207.00ms

- P90: 228.60ms

- P95: 231.30ms

- P99: 233.46ms

- Min: 180ms

- Max: 234ms

**Status codes:** 200 (2)

---

### 371. GET /admin/edit-product/:idd233c6436fd2743c5779f1

**URL mẫu:** /admin/edit-product/68d233c6436fd2743c5779f1?edit=true

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 209.00ms

- P50 (median): 209.00ms

- P90: 213.80ms

- P95: 214.40ms

- P99: 214.88ms

- Min: 203ms

- Max: 215ms

**Status codes:** 200 (2)

---

### 372. GET /services/book/:idd22b4cc159a3190914c16f

**URL mẫu:** /services/book/68d22b4cc159a3190914c16f

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 78.50ms

- P50 (median): 78.50ms

- P90: 127.70ms

- P95: 133.85ms

- P99: 138.77ms

- Min: 17ms

- Max: 140ms

**Status codes:** 200 (1), 302 (1)

---

### 373. GET /support

**URL mẫu:** /support

**Số lượng requests:** 2

**Thời gian đáp ứng:**

- Trung bình: 56.50ms

- P50 (median): 56.50ms

- P90: 58.50ms

- P95: 58.75ms

- P99: 58.95ms

- Min: 54ms

- Max: 59ms

**Status codes:** 404 (2)

---

### 374. GET /images/favicon.png

**URL mẫu:** /images/favicon.png

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 24.00ms

- P50 (median): 24.00ms

- P90: 24.00ms

- P95: 24.00ms

- P99: 24.00ms

- Min: 24ms

- Max: 24ms

**Status codes:** 404 (1)

---

### 375. POST /profile/change-password

**URL mẫu:** /profile/change-password

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 74.00ms

- P50 (median): 74.00ms

- P90: 74.00ms

- P95: 74.00ms

- P99: 74.00ms

- Min: 74ms

- Max: 74ms

**Status codes:** 404 (1)

---

### 376. POST /auth/orders/:idaf872e5384693303144c1/cancel

**URL mẫu:** /auth/orders/687af872e5384693303144c1/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 125.00ms

- P50 (median): 125.00ms

- P90: 125.00ms

- P95: 125.00ms

- P99: 125.00ms

- Min: 125ms

- Max: 125ms

**Status codes:** 200 (1)

---

### 377. DELETE /admin/reviews/:ida08f805dc0acb8bb3dd78

**URL mẫu:** /admin/reviews/687a08f805dc0acb8bb3dd78

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 235.00ms

- P50 (median): 235.00ms

- P90: 235.00ms

- P95: 235.00ms

- P99: 235.00ms

- Min: 235ms

- Max: 235ms

**Status codes:** 200 (1)

---

### 378. DELETE /admin/reviews/:ida0a4e72cb21f242d5e9db

**URL mẫu:** /admin/reviews/687a0a4e72cb21f242d5e9db

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 244.00ms

- P50 (median): 244.00ms

- P90: 244.00ms

- P95: 244.00ms

- P99: 244.00ms

- Min: 244ms

- Max: 244ms

**Status codes:** 200 (1)

---

### 379. DELETE /admin/reviews/:ida089805dc0acb8bb3dd6e

**URL mẫu:** /admin/reviews/687a089805dc0acb8bb3dd6e

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 209.00ms

- P50 (median): 209.00ms

- P90: 209.00ms

- P95: 209.00ms

- P99: 209.00ms

- Min: 209ms

- Max: 209ms

**Status codes:** 200 (1)

---

### 380. DELETE /admin/reviews/:ida0a5f72cb21f242d5e9de

**URL mẫu:** /admin/reviews/687a0a5f72cb21f242d5e9de

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 249.00ms

- P50 (median): 249.00ms

- P90: 249.00ms

- P95: 249.00ms

- P99: 249.00ms

- Min: 249ms

- Max: 249ms

**Status codes:** 200 (1)

---

### 381. DELETE /admin/reviews/:ida0a6372cb21f242d5e9e1

**URL mẫu:** /admin/reviews/687a0a6372cb21f242d5e9e1

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 245.00ms

- P50 (median): 245.00ms

- P90: 245.00ms

- P95: 245.00ms

- P99: 245.00ms

- Min: 245ms

- Max: 245ms

**Status codes:** 200 (1)

---

### 382. DELETE /admin/reviews/:ida0cea28c5c6d464447d3c

**URL mẫu:** /admin/reviews/687a0cea28c5c6d464447d3c

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 256.00ms

- P50 (median): 256.00ms

- P90: 256.00ms

- P95: 256.00ms

- P99: 256.00ms

- Min: 256ms

- Max: 256ms

**Status codes:** 200 (1)

---

### 383. DELETE /admin/reviews/:ida0d8628c5c6d464447d4a

**URL mẫu:** /admin/reviews/687a0d8628c5c6d464447d4a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 256.00ms

- P50 (median): 256.00ms

- P90: 256.00ms

- P95: 256.00ms

- P99: 256.00ms

- Min: 256ms

- Max: 256ms

**Status codes:** 200 (1)

---

### 384. DELETE /admin/reviews/:ida0dab28c5c6d464447d56

**URL mẫu:** /admin/reviews/687a0dab28c5c6d464447d56

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 260.00ms

- P50 (median): 260.00ms

- P90: 260.00ms

- P95: 260.00ms

- P99: 260.00ms

- Min: 260ms

- Max: 260ms

**Status codes:** 200 (1)

---

### 385. DELETE /admin/reviews/:ida0716df1543db8df72013

**URL mẫu:** /admin/reviews/687a0716df1543db8df72013

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 259.00ms

- P50 (median): 259.00ms

- P90: 259.00ms

- P95: 259.00ms

- P99: 259.00ms

- Min: 259ms

- Max: 259ms

**Status codes:** 200 (1)

---

### 386. DELETE /admin/reviews/:ida07dae0d2d8c8c51216fc

**URL mẫu:** /admin/reviews/687a07dae0d2d8c8c51216fc

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 275.00ms

- P50 (median): 275.00ms

- P90: 275.00ms

- P95: 275.00ms

- P99: 275.00ms

- Min: 275ms

- Max: 275ms

**Status codes:** 200 (1)

---

### 387. DELETE /admin/reviews/:ida0db828c5c6d464447d5d

**URL mẫu:** /admin/reviews/687a0db828c5c6d464447d5d

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 259.00ms

- P50 (median): 259.00ms

- P90: 259.00ms

- P95: 259.00ms

- P99: 259.00ms

- Min: 259ms

- Max: 259ms

**Status codes:** 200 (1)

---

### 388. DELETE /admin/reviews/:ida06d2df1543db8df7200d

**URL mẫu:** /admin/reviews/687a06d2df1543db8df7200d

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 259.00ms

- P50 (median): 259.00ms

- P90: 259.00ms

- P95: 259.00ms

- P99: 259.00ms

- Min: 259ms

- Max: 259ms

**Status codes:** 200 (1)

---

### 389. DELETE /admin/reviews/:ida076a2594f4583d927ac2

**URL mẫu:** /admin/reviews/687a076a2594f4583d927ac2

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 257.00ms

- P50 (median): 257.00ms

- P90: 257.00ms

- P95: 257.00ms

- P99: 257.00ms

- Min: 257ms

- Max: 257ms

**Status codes:** 200 (1)

---

### 390. DELETE /admin/reviews/:ida07812594f4583d927ac8

**URL mẫu:** /admin/reviews/687a07812594f4583d927ac8

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 257.00ms

- P50 (median): 257.00ms

- P90: 257.00ms

- P95: 257.00ms

- P99: 257.00ms

- Min: 257ms

- Max: 257ms

**Status codes:** 200 (1)

---

### 391. DELETE /admin/reviews/:idfd451b7a1b02c3510aae

**URL mẫu:** /admin/reviews/6879fd451b7a1b02c3510aae

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 270.00ms

- P50 (median): 270.00ms

- P90: 270.00ms

- P95: 270.00ms

- P99: 270.00ms

- Min: 270ms

- Max: 270ms

**Status codes:** 200 (1)

---

### 392. GET /services/:idb00795154004a36705539

**URL mẫu:** /services/687b00795154004a36705539

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 191.00ms

- P50 (median): 191.00ms

- P90: 191.00ms

- P95: 191.00ms

- P99: 191.00ms

- Min: 191ms

- Max: 191ms

**Status codes:** 200 (1)

---

### 393. GET /products/:idc38388b5018014

**URL mẫu:** /products/6865522580c38388b5018014

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 634.00ms

- P50 (median): 634.00ms

- P90: 634.00ms

- P95: 634.00ms

- P99: 634.00ms

- Min: 634ms

- Max: 634ms

**Status codes:** 200 (1)

---

### 394. GET /products/:idc38388b5018010

**URL mẫu:** /products/6865522580c38388b5018010

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 322.00ms

- P50 (median): 322.00ms

- P90: 322.00ms

- P95: 322.00ms

- P99: 322.00ms

- Min: 322ms

- Max: 322ms

**Status codes:** 200 (1)

---

### 395. POST /products

**URL mẫu:** /products

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 10.00ms

- P50 (median): 10.00ms

- P90: 10.00ms

- P95: 10.00ms

- P99: 10.00ms

- Min: 10ms

- Max: 10ms

**Status codes:** 404 (1)

---

### 396. GET /news/khai-truong-ha-noi

**URL mẫu:** /news/khai-truong-ha-noi

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 17.00ms

- P50 (median): 17.00ms

- P90: 17.00ms

- P95: 17.00ms

- P99: 17.00ms

- Min: 17ms

- Max: 17ms

**Status codes:** 200 (1)

---

### 397. GET /shop

**URL mẫu:** /shop

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 75.00ms

- P50 (median): 75.00ms

- P90: 75.00ms

- P95: 75.00ms

- P99: 75.00ms

- Min: 75ms

- Max: 75ms

**Status codes:** 404 (1)

---

### 398. GET /faq

**URL mẫu:** /faq

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 71.00ms

- P50 (median): 71.00ms

- P90: 71.00ms

- P95: 71.00ms

- P99: 71.00ms

- Min: 71ms

- Max: 71ms

**Status codes:** 404 (1)

---

### 399. GET /products/:idb0996ab6b3765cffc1b81

**URL mẫu:** /products/687b0996ab6b3765cffc1b81

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 362.00ms

- P50 (median): 362.00ms

- P90: 362.00ms

- P95: 362.00ms

- P99: 362.00ms

- Min: 362ms

- Max: 362ms

**Status codes:** 200 (1)

---

### 400. GET /products/:idb0996ab6b3765cffc1b7a

**URL mẫu:** /products/687b0996ab6b3765cffc1b7a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 358.00ms

- P50 (median): 358.00ms

- P90: 358.00ms

- P95: 358.00ms

- P99: 358.00ms

- Min: 358ms

- Max: 358ms

**Status codes:** 200 (1)

---

### 401. DELETE /admin/reviews/:idd91a136f55e1969d738e

**URL mẫu:** /admin/reviews/6879d91a136f55e1969d738e

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 251.00ms

- P50 (median): 251.00ms

- P90: 251.00ms

- P95: 251.00ms

- P99: 251.00ms

- Min: 251ms

- Max: 251ms

**Status codes:** 200 (1)

---

### 402. DELETE /admin/reviews/:idd9ae66cd7a1037087bc5

**URL mẫu:** /admin/reviews/6879d9ae66cd7a1037087bc5

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 201.00ms

- P50 (median): 201.00ms

- P90: 201.00ms

- P95: 201.00ms

- P99: 201.00ms

- Min: 201ms

- Max: 201ms

**Status codes:** 200 (1)

---

### 403. DELETE /admin/reviews/:idf4069ab490eeba8c50f0

**URL mẫu:** /admin/reviews/6879f4069ab490eeba8c50f0

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 231.00ms

- P50 (median): 231.00ms

- P90: 231.00ms

- P95: 231.00ms

- P99: 231.00ms

- Min: 231ms

- Max: 231ms

**Status codes:** 200 (1)

---

### 404. DELETE /admin/reviews/:idfadc409930528dab2006

**URL mẫu:** /admin/reviews/6879fadc409930528dab2006

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 233.00ms

- P50 (median): 233.00ms

- P90: 233.00ms

- P95: 233.00ms

- P99: 233.00ms

- Min: 233ms

- Max: 233ms

**Status codes:** 200 (1)

---

### 405. DELETE /admin/reviews/:ida083005dc0acb8bb3dd49

**URL mẫu:** /admin/reviews/687a083005dc0acb8bb3dd49

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 179.00ms

- P50 (median): 179.00ms

- P90: 179.00ms

- P95: 179.00ms

- P99: 179.00ms

- Min: 179ms

- Max: 179ms

**Status codes:** 200 (1)

---

### 406. DELETE /admin/reviews/:ida3517905be186bd6940c3

**URL mẫu:** /admin/reviews/687a3517905be186bd6940c3

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 185.00ms

- P50 (median): 185.00ms

- P90: 185.00ms

- P95: 185.00ms

- P99: 185.00ms

- Min: 185ms

- Max: 185ms

**Status codes:** 200 (1)

---

### 407. GET /admin/orders/:ida3782905be186bd694169

**URL mẫu:** /admin/orders/687a3782905be186bd694169

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 98.00ms

- P50 (median): 98.00ms

- P90: 98.00ms

- P95: 98.00ms

- P99: 98.00ms

- Min: 98ms

- Max: 98ms

**Status codes:** 200 (1)

---

### 408. GET /admin/orders/:idb2013240295f6537a5f6f/download-invoice

**URL mẫu:** /admin/orders/687b2013240295f6537a5f6f/download-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 54.00ms

- P50 (median): 54.00ms

- P90: 54.00ms

- P95: 54.00ms

- P99: 54.00ms

- Min: 54ms

- Max: 54ms

**Status codes:** 404 (1)

---

### 409. POST /admin/orders/:idb2013240295f6537a5f6f/update-status

**URL mẫu:** /admin/orders/687b2013240295f6537a5f6f/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 48.00ms

- P50 (median): 48.00ms

- P90: 48.00ms

- P95: 48.00ms

- P99: 48.00ms

- Min: 48ms

- Max: 48ms

**Status codes:** 404 (1)

---

### 410. GET /admin/

**URL mẫu:** /admin/

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 62.00ms

- P50 (median): 62.00ms

- P90: 62.00ms

- P95: 62.00ms

- P99: 62.00ms

- Min: 62ms

- Max: 62ms

**Status codes:** 404 (1)

---

### 411. GET /services/:idb065e454e62e6b004b2ae

**URL mẫu:** /services/687b065e454e62e6b004b2ae

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 105.00ms

- P50 (median): 105.00ms

- P90: 105.00ms

- P95: 105.00ms

- P99: 105.00ms

- Min: 105ms

- Max: 105ms

**Status codes:** 200 (1)

---

### 412. GET /products/:idb0996ab6b3765cffc1b7d

**URL mẫu:** /products/687b0996ab6b3765cffc1b7d

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 310.00ms

- P50 (median): 310.00ms

- P90: 310.00ms

- P95: 310.00ms

- P99: 310.00ms

- Min: 310ms

- Max: 310ms

**Status codes:** 200 (1)

---

### 413. DELETE /favorites/:idb0996ab6b3765cffc1b89

**URL mẫu:** /favorites/687b0996ab6b3765cffc1b89

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 246.00ms

- P50 (median): 246.00ms

- P90: 246.00ms

- P95: 246.00ms

- P99: 246.00ms

- Min: 246ms

- Max: 246ms

**Status codes:** 200 (1)

---

### 414. POST /admin/contacts/:idc76b70a0149ba75322ad2/approve-newsletter

**URL mẫu:** /admin/contacts/687c76b70a0149ba75322ad2/approve-newsletter

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 99.00ms

- P50 (median): 99.00ms

- P90: 99.00ms

- P95: 99.00ms

- P99: 99.00ms

- Min: 99ms

- Max: 99ms

**Status codes:** 200 (1)

---

### 415. PUT /admin/contacts/:idc7b08cbc283ebdedc63dc/status

**URL mẫu:** /admin/contacts/687c7b08cbc283ebdedc63dc/status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 105.00ms

- P50 (median): 105.00ms

- P90: 105.00ms

- P95: 105.00ms

- P99: 105.00ms

- Min: 105ms

- Max: 105ms

**Status codes:** 200 (1)

---

### 416. POST /admin/contacts/:idc7b08cbc283ebdedc63dc/reply

**URL mẫu:** /admin/contacts/687c7b08cbc283ebdedc63dc/reply

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 3566.00ms

- P50 (median): 3566.00ms

- P90: 3566.00ms

- P95: 3566.00ms

- P99: 3566.00ms

- Min: 3566ms

- Max: 3566ms

**Status codes:** 200 (1)

---

### 417. GET /admin/accounts/:idc82349a924e9ab2609df0/edit

**URL mẫu:** /admin/accounts/687c82349a924e9ab2609df0/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 263.00ms

- P50 (median): 263.00ms

- P90: 263.00ms

- P95: 263.00ms

- P99: 263.00ms

- Min: 263ms

- Max: 263ms

**Status codes:** 200 (1)

---

### 418. GET /auth/orders/:idb2013240295f6537a5f6f

**URL mẫu:** /auth/orders/687b2013240295f6537a5f6f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 109.00ms

- P50 (median): 109.00ms

- P90: 109.00ms

- P95: 109.00ms

- P99: 109.00ms

- Min: 109ms

- Max: 109ms

**Status codes:** 200 (1)

---

### 419. DELETE /admin/accounts/:idd1a03ccd74dc92fa22a8b

**URL mẫu:** /admin/accounts/687d1a03ccd74dc92fa22a8b

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 96.00ms

- P50 (median): 96.00ms

- P90: 96.00ms

- P95: 96.00ms

- P99: 96.00ms

- Min: 96ms

- Max: 96ms

**Status codes:** 302 (1)

---

### 420. DELETE /admin/accounts

**URL mẫu:** /admin/accounts

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 60.00ms

- P50 (median): 60.00ms

- P90: 60.00ms

- P95: 60.00ms

- P99: 60.00ms

- Min: 60ms

- Max: 60ms

**Status codes:** 404 (1)

---

### 421. DELETE /admin/accounts/:idcfb43465e2fadc2c9a6d6

**URL mẫu:** /admin/accounts/687cfb43465e2fadc2c9a6d6

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 149.00ms

- P50 (median): 149.00ms

- P90: 149.00ms

- P95: 149.00ms

- P99: 149.00ms

- Min: 149ms

- Max: 149ms

**Status codes:** 200 (1)

---

### 422. DELETE /admin/accounts/:idd1afd15987df1f700847b

**URL mẫu:** /admin/accounts/687d1afd15987df1f700847b

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 139.00ms

- P50 (median): 139.00ms

- P90: 139.00ms

- P95: 139.00ms

- P99: 139.00ms

- Min: 139ms

- Max: 139ms

**Status codes:** 200 (1)

---

### 423. GET /profile

**URL mẫu:** /profile

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 61.00ms

- P50 (median): 61.00ms

- P90: 61.00ms

- P95: 61.00ms

- P99: 61.00ms

- Min: 61ms

- Max: 61ms

**Status codes:** 404 (1)

---

### 424. DELETE /admin/accounts/:idd1daf1fedd264fa1ab5a7

**URL mẫu:** /admin/accounts/687d1daf1fedd264fa1ab5a7

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 187.00ms

- P50 (median): 187.00ms

- P90: 187.00ms

- P95: 187.00ms

- P99: 187.00ms

- Min: 187ms

- Max: 187ms

**Status codes:** 200 (1)

---

### 425. DELETE /admin/accounts/:idc82349a924e9ab2609df0

**URL mẫu:** /admin/accounts/687c82349a924e9ab2609df0

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 181.00ms

- P50 (median): 181.00ms

- P90: 181.00ms

- P95: 181.00ms

- P99: 181.00ms

- Min: 181ms

- Max: 181ms

**Status codes:** 200 (1)

---

### 426. DELETE /admin/accounts/:idd1e8374846306709423c1

**URL mẫu:** /admin/accounts/687d1e8374846306709423c1

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 158.00ms

- P50 (median): 158.00ms

- P90: 158.00ms

- P95: 158.00ms

- P99: 158.00ms

- Min: 158ms

- Max: 158ms

**Status codes:** 200 (1)

---

### 427. GET /auth/test-session

**URL mẫu:** /auth/test-session

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 57.00ms

- P50 (median): 57.00ms

- P90: 57.00ms

- P95: 57.00ms

- P99: 57.00ms

- Min: 57ms

- Max: 57ms

**Status codes:** 200 (1)

---

### 428. GET /auth/test-redirect

**URL mẫu:** /auth/test-redirect

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 57.00ms

- P50 (median): 57.00ms

- P90: 57.00ms

- P95: 57.00ms

- P99: 57.00ms

- Min: 57ms

- Max: 57ms

**Status codes:** 302 (1)

---

### 429. GET /auth/test-signup-success

**URL mẫu:** /auth/test-signup-success

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 13.00ms

- P50 (median): 13.00ms

- P90: 13.00ms

- P95: 13.00ms

- P99: 13.00ms

- Min: 13ms

- Max: 13ms

**Status codes:** 200 (1)

---

### 430. GET /auth/test-set-session

**URL mẫu:** /auth/test-set-session

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 4.00ms

- P50 (median): 4.00ms

- P90: 4.00ms

- P95: 4.00ms

- P99: 4.00ms

- Min: 4ms

- Max: 4ms

**Status codes:** 302 (1)

---

### 431. GET /admin/orders/:idd01318b333cfc32765919/download-invoice

**URL mẫu:** /admin/orders/687d01318b333cfc32765919/download-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 88.00ms

- P50 (median): 88.00ms

- P90: 88.00ms

- P95: 88.00ms

- P99: 88.00ms

- Min: 88ms

- Max: 88ms

**Status codes:** 404 (1)

---

### 432. GET /admin/orders/:idcfc318b333cfc3276557b

**URL mẫu:** /admin/orders/687cfc318b333cfc3276557b

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 105.00ms

- P50 (median): 105.00ms

- P90: 105.00ms

- P95: 105.00ms

- P99: 105.00ms

- Min: 105ms

- Max: 105ms

**Status codes:** 200 (1)

---

### 433. GET /admin/orders/:idcfc318b333cfc3276557b/download-invoice

**URL mẫu:** /admin/orders/687cfc318b333cfc3276557b/download-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 143.00ms

- P50 (median): 143.00ms

- P90: 143.00ms

- P95: 143.00ms

- P99: 143.00ms

- Min: 143ms

- Max: 143ms

**Status codes:** 404 (1)

---

### 434. GET /admin/orders/:idca8ce8448f8506ecd3ce6/download-invoice

**URL mẫu:** /admin/orders/687ca8ce8448f8506ecd3ce6/download-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 227.00ms

- P50 (median): 227.00ms

- P90: 227.00ms

- P95: 227.00ms

- P99: 227.00ms

- Min: 227ms

- Max: 227ms

**Status codes:** 200 (1)

---

### 435. POST /admin/orders/:idca8ce8448f8506ecd3ce6/update-status

**URL mẫu:** /admin/orders/687ca8ce8448f8506ecd3ce6/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 57.00ms

- P50 (median): 57.00ms

- P90: 57.00ms

- P95: 57.00ms

- P99: 57.00ms

- Min: 57ms

- Max: 57ms

**Status codes:** 400 (1)

---

### 436. POST /admin/orders/:idca8ce8448f8506ecd3ce6/send-notification

**URL mẫu:** /admin/orders/687ca8ce8448f8506ecd3ce6/send-notification

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 135.00ms

- P50 (median): 135.00ms

- P90: 135.00ms

- P95: 135.00ms

- P99: 135.00ms

- Min: 135ms

- Max: 135ms

**Status codes:** 200 (1)

---

### 437. GET /admin/orders/:idca8ce8448f8506ecd3ce6/print

**URL mẫu:** /admin/orders/687ca8ce8448f8506ecd3ce6/print

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 164.00ms

- P50 (median): 164.00ms

- P90: 164.00ms

- P95: 164.00ms

- P99: 164.00ms

- Min: 164ms

- Max: 164ms

**Status codes:** 500 (1)

---

### 438. POST /admin/orders/:idca8ce8448f8506ecd3ce6/resend-invoice

**URL mẫu:** /admin/orders/687ca8ce8448f8506ecd3ce6/resend-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 3575.00ms

- P50 (median): 3575.00ms

- P90: 3575.00ms

- P95: 3575.00ms

- P99: 3575.00ms

- Min: 3575ms

- Max: 3575ms

**Status codes:** 200 (1)

---

### 439. GET /products/:idb0996ab6b3765cffc1b7f

**URL mẫu:** /products/687b0996ab6b3765cffc1b7f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 321.00ms

- P50 (median): 321.00ms

- P90: 321.00ms

- P95: 321.00ms

- P99: 321.00ms

- Min: 321ms

- Max: 321ms

**Status codes:** 200 (1)

---

### 440. GET /payment-success/:idd34603c71f4336b48641c

**URL mẫu:** /payment-success/687d34603c71f4336b48641c

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 120.00ms

- P50 (median): 120.00ms

- P90: 120.00ms

- P95: 120.00ms

- P99: 120.00ms

- Min: 120ms

- Max: 120ms

**Status codes:** 200 (1)

---

### 441. GET /payment-success/:idd371b3c71f4336b48643c

**URL mẫu:** /payment-success/687d371b3c71f4336b48643c

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 108.00ms

- P50 (median): 108.00ms

- P90: 108.00ms

- P95: 108.00ms

- P99: 108.00ms

- Min: 108ms

- Max: 108ms

**Status codes:** 200 (1)

---

### 442. GET /payment-success/:idd37bb6251db705a654239

**URL mẫu:** /payment-success/687d37bb6251db705a654239

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 123.00ms

- P50 (median): 123.00ms

- P90: 123.00ms

- P95: 123.00ms

- P99: 123.00ms

- Min: 123ms

- Max: 123ms

**Status codes:** 200 (1)

---

### 443. GET /auth/orders/:idd37bb6251db705a654239

**URL mẫu:** /auth/orders/687d37bb6251db705a654239

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 119.00ms

- P50 (median): 119.00ms

- P90: 119.00ms

- P95: 119.00ms

- P99: 119.00ms

- Min: 119ms

- Max: 119ms

**Status codes:** 200 (1)

---

### 444. GET /payment-success/:idd387f01914fabf9744927

**URL mẫu:** /payment-success/687d387f01914fabf9744927

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 115.00ms

- P50 (median): 115.00ms

- P90: 115.00ms

- P95: 115.00ms

- P99: 115.00ms

- Min: 115ms

- Max: 115ms

**Status codes:** 200 (1)

---

### 445. GET /auth/orders/:idd387f01914fabf9744927

**URL mẫu:** /auth/orders/687d387f01914fabf9744927

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 112.00ms

- P50 (median): 112.00ms

- P90: 112.00ms

- P95: 112.00ms

- P99: 112.00ms

- Min: 112ms

- Max: 112ms

**Status codes:** 200 (1)

---

### 446. POST /auth/orders/:idd34603c71f4336b48641c/cancel

**URL mẫu:** /auth/orders/687d34603c71f4336b48641c/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 214.00ms

- P50 (median): 214.00ms

- P90: 214.00ms

- P95: 214.00ms

- P99: 214.00ms

- Min: 214ms

- Max: 214ms

**Status codes:** 200 (1)

---

### 447. POST /auth/orders/:idd371b3c71f4336b48643c/cancel

**URL mẫu:** /auth/orders/687d371b3c71f4336b48643c/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 138.00ms

- P50 (median): 138.00ms

- P90: 138.00ms

- P95: 138.00ms

- P99: 138.00ms

- Min: 138ms

- Max: 138ms

**Status codes:** 200 (1)

---

### 448. POST /auth/orders/:idd37bb6251db705a654239/cancel

**URL mẫu:** /auth/orders/687d37bb6251db705a654239/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 157.00ms

- P50 (median): 157.00ms

- P90: 157.00ms

- P95: 157.00ms

- P99: 157.00ms

- Min: 157ms

- Max: 157ms

**Status codes:** 200 (1)

---

### 449. POST /auth/orders/:idd387f01914fabf9744927/cancel

**URL mẫu:** /auth/orders/687d387f01914fabf9744927/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 142.00ms

- P50 (median): 142.00ms

- P90: 142.00ms

- P95: 142.00ms

- P99: 142.00ms

- Min: 142ms

- Max: 142ms

**Status codes:** 200 (1)

---

### 450. POST /auth/orders/:idd30f690403f95e87ec16d/cancel

**URL mẫu:** /auth/orders/687d30f690403f95e87ec16d/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 146.00ms

- P50 (median): 146.00ms

- P90: 146.00ms

- P95: 146.00ms

- P99: 146.00ms

- Min: 146ms

- Max: 146ms

**Status codes:** 200 (1)

---

### 451. POST /auth/orders/:idd307690403f95e87ec153/cancel

**URL mẫu:** /auth/orders/687d307690403f95e87ec153/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 139.00ms

- P50 (median): 139.00ms

- P90: 139.00ms

- P95: 139.00ms

- P99: 139.00ms

- Min: 139ms

- Max: 139ms

**Status codes:** 200 (1)

---

### 452. POST /auth/orders/:idd2eb48e3cb0cdcff6ea2a/cancel

**URL mẫu:** /auth/orders/687d2eb48e3cb0cdcff6ea2a/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 162.00ms

- P50 (median): 162.00ms

- P90: 162.00ms

- P95: 162.00ms

- P99: 162.00ms

- Min: 162ms

- Max: 162ms

**Status codes:** 200 (1)

---

### 453. GET /payment-success/:idd38fa41157711390cf547

**URL mẫu:** /payment-success/687d38fa41157711390cf547

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 95.00ms

- P50 (median): 95.00ms

- P90: 95.00ms

- P95: 95.00ms

- P99: 95.00ms

- Min: 95ms

- Max: 95ms

**Status codes:** 200 (1)

---

### 454. GET /auth/orders/:idd38fa41157711390cf547

**URL mẫu:** /auth/orders/687d38fa41157711390cf547

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 113.00ms

- P50 (median): 113.00ms

- P90: 113.00ms

- P95: 113.00ms

- P99: 113.00ms

- Min: 113ms

- Max: 113ms

**Status codes:** 200 (1)

---

### 455. GET /payment-success/:idd899b21e81b0f88ab5004

**URL mẫu:** /payment-success/687d899b21e81b0f88ab5004

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 115.00ms

- P50 (median): 115.00ms

- P90: 115.00ms

- P95: 115.00ms

- P99: 115.00ms

- Min: 115ms

- Max: 115ms

**Status codes:** 200 (1)

---

### 456. GET /auth/orders/:idd899b21e81b0f88ab5004

**URL mẫu:** /auth/orders/687d899b21e81b0f88ab5004

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 141.00ms

- P50 (median): 141.00ms

- P90: 141.00ms

- P95: 141.00ms

- P99: 141.00ms

- Min: 141ms

- Max: 141ms

**Status codes:** 200 (1)

---

### 457. GET /payment-success/:idd8ba3151582bd29f52b5c

**URL mẫu:** /payment-success/687d8ba3151582bd29f52b5c

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 133.00ms

- P50 (median): 133.00ms

- P90: 133.00ms

- P95: 133.00ms

- P99: 133.00ms

- Min: 133ms

- Max: 133ms

**Status codes:** 200 (1)

---

### 458. POST /auth/orders/:idd8ba3151582bd29f52b5c/cancel

**URL mẫu:** /auth/orders/687d8ba3151582bd29f52b5c/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 186.00ms

- P50 (median): 186.00ms

- P90: 186.00ms

- P95: 186.00ms

- P99: 186.00ms

- Min: 186ms

- Max: 186ms

**Status codes:** 200 (1)

---

### 459. POST /auth/orders/:idd899b21e81b0f88ab5004/cancel

**URL mẫu:** /auth/orders/687d899b21e81b0f88ab5004/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 175.00ms

- P50 (median): 175.00ms

- P90: 175.00ms

- P95: 175.00ms

- P99: 175.00ms

- Min: 175ms

- Max: 175ms

**Status codes:** 200 (1)

---

### 460. POST /auth/orders/:idd38fa41157711390cf547/cancel

**URL mẫu:** /auth/orders/687d38fa41157711390cf547/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 174.00ms

- P50 (median): 174.00ms

- P90: 174.00ms

- P95: 174.00ms

- P99: 174.00ms

- Min: 174ms

- Max: 174ms

**Status codes:** 200 (1)

---

### 461. GET /payment-success/:idd8bea151582bd29f52b6f

**URL mẫu:** /payment-success/687d8bea151582bd29f52b6f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 122.00ms

- P50 (median): 122.00ms

- P90: 122.00ms

- P95: 122.00ms

- P99: 122.00ms

- Min: 122ms

- Max: 122ms

**Status codes:** 200 (1)

---

### 462. GET /auth/orders/:idd8bea151582bd29f52b6f

**URL mẫu:** /auth/orders/687d8bea151582bd29f52b6f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 151.00ms

- P50 (median): 151.00ms

- P90: 151.00ms

- P95: 151.00ms

- P99: 151.00ms

- Min: 151ms

- Max: 151ms

**Status codes:** 200 (1)

---

### 463. GET /payment-success/:idd8d5dfc8853bdcd2c3292

**URL mẫu:** /payment-success/687d8d5dfc8853bdcd2c3292

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 119.00ms

- P50 (median): 119.00ms

- P90: 119.00ms

- P95: 119.00ms

- P99: 119.00ms

- Min: 119ms

- Max: 119ms

**Status codes:** 200 (1)

---

### 464. GET /auth/orders/:idd8d5dfc8853bdcd2c3292

**URL mẫu:** /auth/orders/687d8d5dfc8853bdcd2c3292

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 127.00ms

- P50 (median): 127.00ms

- P90: 127.00ms

- P95: 127.00ms

- P99: 127.00ms

- Min: 127ms

- Max: 127ms

**Status codes:** 200 (1)

---

### 465. GET /payment-success/:idd8ebdd76a795512b1ad16

**URL mẫu:** /payment-success/687d8ebdd76a795512b1ad16

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 111.00ms

- P50 (median): 111.00ms

- P90: 111.00ms

- P95: 111.00ms

- P99: 111.00ms

- Min: 111ms

- Max: 111ms

**Status codes:** 200 (1)

---

### 466. GET /auth/orders/:idd8ebdd76a795512b1ad16

**URL mẫu:** /auth/orders/687d8ebdd76a795512b1ad16

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 119.00ms

- P50 (median): 119.00ms

- P90: 119.00ms

- P95: 119.00ms

- P99: 119.00ms

- Min: 119ms

- Max: 119ms

**Status codes:** 200 (1)

---

### 467. GET /payment-success/:idd901fad9cc85476497147

**URL mẫu:** /payment-success/687d901fad9cc85476497147

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 108.00ms

- P50 (median): 108.00ms

- P90: 108.00ms

- P95: 108.00ms

- P99: 108.00ms

- Min: 108ms

- Max: 108ms

**Status codes:** 200 (1)

---

### 468. GET /auth/orders/:idd901fad9cc85476497147

**URL mẫu:** /auth/orders/687d901fad9cc85476497147

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 118.00ms

- P50 (median): 118.00ms

- P90: 118.00ms

- P95: 118.00ms

- P99: 118.00ms

- Min: 118ms

- Max: 118ms

**Status codes:** 200 (1)

---

### 469. GET /admin/coupons/:idb1fd2240295f6537a5f52/edit

**URL mẫu:** /admin/coupons/687b1fd2240295f6537a5f52/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 118.00ms

- P50 (median): 118.00ms

- P90: 118.00ms

- P95: 118.00ms

- P99: 118.00ms

- Min: 118ms

- Max: 118ms

**Status codes:** 200 (1)

---

### 470. POST /admin/coupons/:idb1fd2240295f6537a5f52/edit

**URL mẫu:** /admin/coupons/687b1fd2240295f6537a5f52/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 155.00ms

- P50 (median): 155.00ms

- P90: 155.00ms

- P95: 155.00ms

- P99: 155.00ms

- Min: 155ms

- Max: 155ms

**Status codes:** 302 (1)

---

### 471. GET /admin/coupons/:idd94004366056c28d192b6/edit

**URL mẫu:** /admin/coupons/687d94004366056c28d192b6/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 90.00ms

- P50 (median): 90.00ms

- P90: 90.00ms

- P95: 90.00ms

- P99: 90.00ms

- Min: 90ms

- Max: 90ms

**Status codes:** 200 (1)

---

### 472. POST /admin/coupons/:idd94004366056c28d192b6/edit

**URL mẫu:** /admin/coupons/687d94004366056c28d192b6/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 128.00ms

- P50 (median): 128.00ms

- P90: 128.00ms

- P95: 128.00ms

- P99: 128.00ms

- Min: 128ms

- Max: 128ms

**Status codes:** 302 (1)

---

### 473. GET /payment-success/:idd94f9ba6dd1e8b7307e5a

**URL mẫu:** /payment-success/687d94f9ba6dd1e8b7307e5a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 100.00ms

- P50 (median): 100.00ms

- P90: 100.00ms

- P95: 100.00ms

- P99: 100.00ms

- Min: 100ms

- Max: 100ms

**Status codes:** 200 (1)

---

### 474. GET /auth/orders/:idd94f9ba6dd1e8b7307e5a

**URL mẫu:** /auth/orders/687d94f9ba6dd1e8b7307e5a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 104.00ms

- P50 (median): 104.00ms

- P90: 104.00ms

- P95: 104.00ms

- P99: 104.00ms

- Min: 104ms

- Max: 104ms

**Status codes:** 200 (1)

---

### 475. DELETE /admin/coupons/:idd92aaec20e4e16bbb15ee

**URL mẫu:** /admin/coupons/687d92aaec20e4e16bbb15ee

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 91.00ms

- P50 (median): 91.00ms

- P90: 91.00ms

- P95: 91.00ms

- P99: 91.00ms

- Min: 91ms

- Max: 91ms

**Status codes:** 200 (1)

---

### 476. DELETE /admin/coupons/:idd94004366056c28d192b6

**URL mẫu:** /admin/coupons/687d94004366056c28d192b6

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 94.00ms

- P50 (median): 94.00ms

- P90: 94.00ms

- P95: 94.00ms

- P99: 94.00ms

- Min: 94ms

- Max: 94ms

**Status codes:** 200 (1)

---

### 477. DELETE /admin/coupons/:idd9259300ec2dc5914fc23

**URL mẫu:** /admin/coupons/687d9259300ec2dc5914fc23

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 91.00ms

- P50 (median): 91.00ms

- P90: 91.00ms

- P95: 91.00ms

- P99: 91.00ms

- Min: 91ms

- Max: 91ms

**Status codes:** 200 (1)

---

### 478. DELETE /admin/coupons/:idd920f7c38ca4afbaf5151

**URL mẫu:** /admin/coupons/687d920f7c38ca4afbaf5151

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 87.00ms

- P50 (median): 87.00ms

- P90: 87.00ms

- P95: 87.00ms

- P99: 87.00ms

- Min: 87ms

- Max: 87ms

**Status codes:** 200 (1)

---

### 479. GET /auth/orders/:idd95a11c9263a63719f33d

**URL mẫu:** /auth/orders/687d95a11c9263a63719f33d

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 100.00ms

- P50 (median): 100.00ms

- P90: 100.00ms

- P95: 100.00ms

- P99: 100.00ms

- Min: 100ms

- Max: 100ms

**Status codes:** 200 (1)

---

### 480. GET /payment-success/:idd963a14ac1e6baf5d8841

**URL mẫu:** /payment-success/687d963a14ac1e6baf5d8841

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 111.00ms

- P50 (median): 111.00ms

- P90: 111.00ms

- P95: 111.00ms

- P99: 111.00ms

- Min: 111ms

- Max: 111ms

**Status codes:** 200 (1)

---

### 481. GET /auth/orders/:idd963a14ac1e6baf5d8841

**URL mẫu:** /auth/orders/687d963a14ac1e6baf5d8841

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 124.00ms

- P50 (median): 124.00ms

- P90: 124.00ms

- P95: 124.00ms

- P99: 124.00ms

- Min: 124ms

- Max: 124ms

**Status codes:** 200 (1)

---

### 482. POST /auth/orders/:idd8bea151582bd29f52b6f/cancel

**URL mẫu:** /auth/orders/687d8bea151582bd29f52b6f/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 158.00ms

- P50 (median): 158.00ms

- P90: 158.00ms

- P95: 158.00ms

- P99: 158.00ms

- Min: 158ms

- Max: 158ms

**Status codes:** 200 (1)

---

### 483. GET /payment-success/:idd974b1731d0031f373158

**URL mẫu:** /payment-success/687d974b1731d0031f373158

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 111.00ms

- P50 (median): 111.00ms

- P90: 111.00ms

- P95: 111.00ms

- P99: 111.00ms

- Min: 111ms

- Max: 111ms

**Status codes:** 200 (1)

---

### 484. GET /auth/orders/:idd974b1731d0031f373158

**URL mẫu:** /auth/orders/687d974b1731d0031f373158

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 105.00ms

- P50 (median): 105.00ms

- P90: 105.00ms

- P95: 105.00ms

- P99: 105.00ms

- Min: 105ms

- Max: 105ms

**Status codes:** 200 (1)

---

### 485. POST /auth/orders/:idd974b1731d0031f373158/cancel

**URL mẫu:** /auth/orders/687d974b1731d0031f373158/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 152.00ms

- P50 (median): 152.00ms

- P90: 152.00ms

- P95: 152.00ms

- P99: 152.00ms

- Min: 152ms

- Max: 152ms

**Status codes:** 200 (1)

---

### 486. GET /payment-success/:idd97861731d0031f37316c

**URL mẫu:** /payment-success/687d97861731d0031f37316c

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 108.00ms

- P50 (median): 108.00ms

- P90: 108.00ms

- P95: 108.00ms

- P99: 108.00ms

- Min: 108ms

- Max: 108ms

**Status codes:** 200 (1)

---

### 487. GET /payment-success/:idd97b61731d0031f37317a

**URL mẫu:** /payment-success/687d97b61731d0031f37317a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 93.00ms

- P50 (median): 93.00ms

- P90: 93.00ms

- P95: 93.00ms

- P99: 93.00ms

- Min: 93ms

- Max: 93ms

**Status codes:** 200 (1)

---

### 488. GET /admin

**URL mẫu:** /admin

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 80.00ms

- P50 (median): 80.00ms

- P90: 80.00ms

- P95: 80.00ms

- P99: 80.00ms

- Min: 80ms

- Max: 80ms

**Status codes:** 404 (1)

---

### 489. GET /payment-success/:idd994b36c8952b3949e2c3

**URL mẫu:** /payment-success/687d994b36c8952b3949e2c3

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 109.00ms

- P50 (median): 109.00ms

- P90: 109.00ms

- P95: 109.00ms

- P99: 109.00ms

- Min: 109ms

- Max: 109ms

**Status codes:** 200 (1)

---

### 490. GET /auth/orders/:idd9b8458c68662a727e1fa

**URL mẫu:** /auth/orders/687d9b8458c68662a727e1fa

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 109.00ms

- P50 (median): 109.00ms

- P90: 109.00ms

- P95: 109.00ms

- P99: 109.00ms

- Min: 109ms

- Max: 109ms

**Status codes:** 200 (1)

---

### 491. GET /payment-success/:idd9c5d5baaa255455eb86d

**URL mẫu:** /payment-success/687d9c5d5baaa255455eb86d

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 103.00ms

- P50 (median): 103.00ms

- P90: 103.00ms

- P95: 103.00ms

- P99: 103.00ms

- Min: 103ms

- Max: 103ms

**Status codes:** 200 (1)

---

### 492. GET /auth/orders/:idd9c5d5baaa255455eb86d

**URL mẫu:** /auth/orders/687d9c5d5baaa255455eb86d

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 107.00ms

- P50 (median): 107.00ms

- P90: 107.00ms

- P95: 107.00ms

- P99: 107.00ms

- Min: 107ms

- Max: 107ms

**Status codes:** 200 (1)

---

### 493. GET /payment-success/:idd9d25b9d217842b0ba312

**URL mẫu:** /payment-success/687d9d25b9d217842b0ba312

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 120.00ms

- P50 (median): 120.00ms

- P90: 120.00ms

- P95: 120.00ms

- P99: 120.00ms

- Min: 120ms

- Max: 120ms

**Status codes:** 200 (1)

---

### 494. GET /payment-success/:idd9feebf6f3d305b340c53

**URL mẫu:** /payment-success/687d9feebf6f3d305b340c53

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 140.00ms

- P50 (median): 140.00ms

- P90: 140.00ms

- P95: 140.00ms

- P99: 140.00ms

- Min: 140ms

- Max: 140ms

**Status codes:** 200 (1)

---

### 495. GET /auth/orders/:idd9feebf6f3d305b340c53

**URL mẫu:** /auth/orders/687d9feebf6f3d305b340c53

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 148.00ms

- P50 (median): 148.00ms

- P90: 148.00ms

- P95: 148.00ms

- P99: 148.00ms

- Min: 148ms

- Max: 148ms

**Status codes:** 200 (1)

---

### 496. GET /payment-success/:idda0cb34b61d007be6b059

**URL mẫu:** /payment-success/687da0cb34b61d007be6b059

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 116.00ms

- P50 (median): 116.00ms

- P90: 116.00ms

- P95: 116.00ms

- P99: 116.00ms

- Min: 116ms

- Max: 116ms

**Status codes:** 200 (1)

---

### 497. POST /admin/coupons/:idb1d874431be93582861b5/edit

**URL mẫu:** /admin/coupons/687b1d874431be93582861b5/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 145.00ms

- P50 (median): 145.00ms

- P90: 145.00ms

- P95: 145.00ms

- P99: 145.00ms

- Min: 145ms

- Max: 145ms

**Status codes:** 302 (1)

---

### 498. GET /payment-success/:idda1f046b575aa1a9128e9

**URL mẫu:** /payment-success/687da1f046b575aa1a9128e9

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 115.00ms

- P50 (median): 115.00ms

- P90: 115.00ms

- P95: 115.00ms

- P99: 115.00ms

- Min: 115ms

- Max: 115ms

**Status codes:** 200 (1)

---

### 499. GET /payment-success/:idda3defaa0b577836a1538

**URL mẫu:** /payment-success/687da3defaa0b577836a1538

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 116.00ms

- P50 (median): 116.00ms

- P90: 116.00ms

- P95: 116.00ms

- P99: 116.00ms

- Min: 116ms

- Max: 116ms

**Status codes:** 200 (1)

---

### 500. GET /payment-success/:idda40bfaa0b577836a1548

**URL mẫu:** /payment-success/687da40bfaa0b577836a1548

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 100.00ms

- P50 (median): 100.00ms

- P90: 100.00ms

- P95: 100.00ms

- P99: 100.00ms

- Min: 100ms

- Max: 100ms

**Status codes:** 200 (1)

---

### 501. POST /auth/orders/:idd8d5dfc8853bdcd2c3292/cancel

**URL mẫu:** /auth/orders/687d8d5dfc8853bdcd2c3292/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 149.00ms

- P50 (median): 149.00ms

- P90: 149.00ms

- P95: 149.00ms

- P99: 149.00ms

- Min: 149ms

- Max: 149ms

**Status codes:** 200 (1)

---

### 502. POST /auth/orders/:idd8ebdd76a795512b1ad16/cancel

**URL mẫu:** /auth/orders/687d8ebdd76a795512b1ad16/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 145.00ms

- P50 (median): 145.00ms

- P90: 145.00ms

- P95: 145.00ms

- P99: 145.00ms

- Min: 145ms

- Max: 145ms

**Status codes:** 200 (1)

---

### 503. POST /auth/orders/:idd901fad9cc85476497147/cancel

**URL mẫu:** /auth/orders/687d901fad9cc85476497147/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 139.00ms

- P50 (median): 139.00ms

- P90: 139.00ms

- P95: 139.00ms

- P99: 139.00ms

- Min: 139ms

- Max: 139ms

**Status codes:** 200 (1)

---

### 504. POST /auth/orders/:idd94f9ba6dd1e8b7307e5a/cancel

**URL mẫu:** /auth/orders/687d94f9ba6dd1e8b7307e5a/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 143.00ms

- P50 (median): 143.00ms

- P90: 143.00ms

- P95: 143.00ms

- P99: 143.00ms

- Min: 143ms

- Max: 143ms

**Status codes:** 200 (1)

---

### 505. POST /auth/orders/:idd963a14ac1e6baf5d8841/cancel

**URL mẫu:** /auth/orders/687d963a14ac1e6baf5d8841/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 139.00ms

- P50 (median): 139.00ms

- P90: 139.00ms

- P95: 139.00ms

- P99: 139.00ms

- Min: 139ms

- Max: 139ms

**Status codes:** 200 (1)

---

### 506. POST /auth/orders/:idd97861731d0031f37316c/cancel

**URL mẫu:** /auth/orders/687d97861731d0031f37316c/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 145.00ms

- P50 (median): 145.00ms

- P90: 145.00ms

- P95: 145.00ms

- P99: 145.00ms

- Min: 145ms

- Max: 145ms

**Status codes:** 200 (1)

---

### 507. POST /auth/orders/:idd97b61731d0031f37317a/cancel

**URL mẫu:** /auth/orders/687d97b61731d0031f37317a/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 142.00ms

- P50 (median): 142.00ms

- P90: 142.00ms

- P95: 142.00ms

- P99: 142.00ms

- Min: 142ms

- Max: 142ms

**Status codes:** 200 (1)

---

### 508. POST /auth/orders/:idd994b36c8952b3949e2c3/cancel

**URL mẫu:** /auth/orders/687d994b36c8952b3949e2c3/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 146.00ms

- P50 (median): 146.00ms

- P90: 146.00ms

- P95: 146.00ms

- P99: 146.00ms

- Min: 146ms

- Max: 146ms

**Status codes:** 200 (1)

---

### 509. POST /auth/orders/:idd9c5d5baaa255455eb86d/cancel

**URL mẫu:** /auth/orders/687d9c5d5baaa255455eb86d/cancel

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 140.00ms

- P50 (median): 140.00ms

- P90: 140.00ms

- P95: 140.00ms

- P99: 140.00ms

- Min: 140ms

- Max: 140ms

**Status codes:** 200 (1)

---

### 510. GET /admin/orders/:idd9b8458c68662a727e1fa/download-invoice

**URL mẫu:** /admin/orders/687d9b8458c68662a727e1fa/download-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 164.00ms

- P50 (median): 164.00ms

- P90: 164.00ms

- P95: 164.00ms

- P99: 164.00ms

- Min: 164ms

- Max: 164ms

**Status codes:** 200 (1)

---

### 511. GET /auth/orders/:iddaa83f78fe0699534e968

**URL mẫu:** /auth/orders/687daa83f78fe0699534e968

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 90.00ms

- P50 (median): 90.00ms

- P90: 90.00ms

- P95: 90.00ms

- P99: 90.00ms

- Min: 90ms

- Max: 90ms

**Status codes:** 200 (1)

---

### 512. GET /auth/orders/:iddab81f78fe0699534e982

**URL mẫu:** /auth/orders/687dab81f78fe0699534e982

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 102.00ms

- P50 (median): 102.00ms

- P90: 102.00ms

- P95: 102.00ms

- P99: 102.00ms

- Min: 102ms

- Max: 102ms

**Status codes:** 200 (1)

---

### 513. GET /auth/orders/:iddac8bf78fe0699534e98f

**URL mẫu:** /auth/orders/687dac8bf78fe0699534e98f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 105.00ms

- P50 (median): 105.00ms

- P90: 105.00ms

- P95: 105.00ms

- P99: 105.00ms

- Min: 105ms

- Max: 105ms

**Status codes:** 200 (1)

---

### 514. GET /auth/orders/:iddad97f78fe0699534e9a2

**URL mẫu:** /auth/orders/687dad97f78fe0699534e9a2

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 104.00ms

- P50 (median): 104.00ms

- P90: 104.00ms

- P95: 104.00ms

- P99: 104.00ms

- Min: 104ms

- Max: 104ms

**Status codes:** 200 (1)

---

### 515. GET /admin/accounts/:idaeaee3c54691df58a9d24/edit

**URL mẫu:** /admin/accounts/687aeaee3c54691df58a9d24/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 277.00ms

- P50 (median): 277.00ms

- P90: 277.00ms

- P95: 277.00ms

- P99: 277.00ms

- Min: 277ms

- Max: 277ms

**Status codes:** 200 (1)

---

### 516. POST /admin/accounts/:idaeaee3c54691df58a9d24/change-password

**URL mẫu:** /admin/accounts/687aeaee3c54691df58a9d24/change-password

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 2844.00ms

- P50 (median): 2844.00ms

- P90: 2844.00ms

- P95: 2844.00ms

- P99: 2844.00ms

- Min: 2844ms

- Max: 2844ms

**Status codes:** 200 (1)

---

### 517. GET /admin/coupons/:idb1d874431be93582861b7/edit

**URL mẫu:** /admin/coupons/687b1d874431be93582861b7/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 102.00ms

- P50 (median): 102.00ms

- P90: 102.00ms

- P95: 102.00ms

- P99: 102.00ms

- Min: 102ms

- Max: 102ms

**Status codes:** 200 (1)

---

### 518. POST /admin/coupons/:idb1d874431be93582861b7/edit

**URL mẫu:** /admin/coupons/687b1d874431be93582861b7/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 151.00ms

- P50 (median): 151.00ms

- P90: 151.00ms

- P95: 151.00ms

- P99: 151.00ms

- Min: 151ms

- Max: 151ms

**Status codes:** 302 (1)

---

### 519. GET /admin/accounts/:idd2236d52b68c0ea343cef/edit

**URL mẫu:** /admin/accounts/687d2236d52b68c0ea343cef/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 290.00ms

- P50 (median): 290.00ms

- P90: 290.00ms

- P95: 290.00ms

- P99: 290.00ms

- Min: 290ms

- Max: 290ms

**Status codes:** 200 (1)

---

### 520. GET /auth/orders/:iddb91a045db0310ec70425

**URL mẫu:** /auth/orders/687db91a045db0310ec70425

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 97.00ms

- P50 (median): 97.00ms

- P90: 97.00ms

- P95: 97.00ms

- P99: 97.00ms

- Min: 97ms

- Max: 97ms

**Status codes:** 200 (1)

---

### 521. DELETE /admin/accounts/:iddbf9d7d172e34252b13ec

**URL mẫu:** /admin/accounts/687dbf9d7d172e34252b13ec

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 169.00ms

- P50 (median): 169.00ms

- P90: 169.00ms

- P95: 169.00ms

- P99: 169.00ms

- Min: 169ms

- Max: 169ms

**Status codes:** 200 (1)

---

### 522. DELETE /admin/accounts/:idd2236d52b68c0ea343cef

**URL mẫu:** /admin/accounts/687d2236d52b68c0ea343cef

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 166.00ms

- P50 (median): 166.00ms

- P90: 166.00ms

- P95: 166.00ms

- P99: 166.00ms

- Min: 166ms

- Max: 166ms

**Status codes:** 200 (1)

---

### 523. PUT /admin/reviews/:idd083b8b333cfc327659c8/status

**URL mẫu:** /admin/reviews/687d083b8b333cfc327659c8/status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 57.00ms

- P50 (median): 57.00ms

- P90: 57.00ms

- P95: 57.00ms

- P99: 57.00ms

- Min: 57ms

- Max: 57ms

**Status codes:** 404 (1)

---

### 524. POST /admin/reviews/:idd083b8b333cfc327659c8/update-status

**URL mẫu:** /admin/reviews/687d083b8b333cfc327659c8/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 227.00ms

- P50 (median): 227.00ms

- P90: 227.00ms

- P95: 227.00ms

- P99: 227.00ms

- Min: 227ms

- Max: 227ms

**Status codes:** 500 (1)

---

### 525. POST /admin/reviews/:idca4671ebc0cd3d1b14d3a/update-status

**URL mẫu:** /admin/reviews/687ca4671ebc0cd3d1b14d3a/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 218.00ms

- P50 (median): 218.00ms

- P90: 218.00ms

- P95: 218.00ms

- P99: 218.00ms

- Min: 218ms

- Max: 218ms

**Status codes:** 500 (1)

---

### 526. POST /admin/reviews/:idba36a2623eba34003006e/update-status

**URL mẫu:** /admin/reviews/687ba36a2623eba34003006e/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 341.00ms

- P50 (median): 341.00ms

- P90: 341.00ms

- P95: 341.00ms

- P99: 341.00ms

- Min: 341ms

- Max: 341ms

**Status codes:** 200 (1)

---

### 527. POST /admin/reviews/:idaef8a614853c5b4c70f73/update-status

**URL mẫu:** /admin/reviews/687aef8a614853c5b4c70f73/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 237.00ms

- P50 (median): 237.00ms

- P90: 237.00ms

- P95: 237.00ms

- P99: 237.00ms

- Min: 237ms

- Max: 237ms

**Status codes:** 200 (1)

---

### 528. DELETE /admin/reviews/:idba36a2623eba34003006e

**URL mẫu:** /admin/reviews/687ba36a2623eba34003006e

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 222.00ms

- P50 (median): 222.00ms

- P90: 222.00ms

- P95: 222.00ms

- P99: 222.00ms

- Min: 222ms

- Max: 222ms

**Status codes:** 500 (1)

---

### 529. DELETE /admin/reviews/:idaef8a614853c5b4c70f73

**URL mẫu:** /admin/reviews/687aef8a614853c5b4c70f73

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 212.00ms

- P50 (median): 212.00ms

- P90: 212.00ms

- P95: 212.00ms

- P99: 212.00ms

- Min: 212ms

- Max: 212ms

**Status codes:** 500 (1)

---

### 530. DELETE /admin/reviews/:idca4671ebc0cd3d1b14d3a

**URL mẫu:** /admin/reviews/687ca4671ebc0cd3d1b14d3a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 260.00ms

- P50 (median): 260.00ms

- P90: 260.00ms

- P95: 260.00ms

- P99: 260.00ms

- Min: 260ms

- Max: 260ms

**Status codes:** 200 (1)

---

### 531. POST /admin/reviews/:iddca034f3c34734a2c9fdc/update-status

**URL mẫu:** /admin/reviews/687dca034f3c34734a2c9fdc/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 324.00ms

- P50 (median): 324.00ms

- P90: 324.00ms

- P95: 324.00ms

- P99: 324.00ms

- Min: 324ms

- Max: 324ms

**Status codes:** 200 (1)

---

### 532. GET /admin/edit-product/:idd87faa05db36ab7179d40

**URL mẫu:** /admin/edit-product/687d87faa05db36ab7179d40?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 151.00ms

- P50 (median): 151.00ms

- P90: 151.00ms

- P95: 151.00ms

- P99: 151.00ms

- Min: 151ms

- Max: 151ms

**Status codes:** 200 (1)

---

### 533. GET /admin/services/:idb065d454e62e6b004b2a6/edit

**URL mẫu:** /admin/services/687b065d454e62e6b004b2a6/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 162.00ms

- P50 (median): 162.00ms

- P90: 162.00ms

- P95: 162.00ms

- P99: 162.00ms

- Min: 162ms

- Max: 162ms

**Status codes:** 200 (1)

---

### 534. POST /admin/bookings/:iddd16f99c1c1f01c265a54/approve

**URL mẫu:** /admin/bookings/687dd16f99c1c1f01c265a54/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 1155.00ms

- P50 (median): 1155.00ms

- P90: 1155.00ms

- P95: 1155.00ms

- P99: 1155.00ms

- Min: 1155ms

- Max: 1155ms

**Status codes:** 200 (1)

---

### 535. POST /admin/bookings/:idd03b38b333cfc3276592b/reject

**URL mẫu:** /admin/bookings/687d03b38b333cfc3276592b/reject

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 298.00ms

- P50 (median): 298.00ms

- P90: 298.00ms

- P95: 298.00ms

- P99: 298.00ms

- Min: 298ms

- Max: 298ms

**Status codes:** 200 (1)

---

### 536. DELETE /admin/bookings/:idd03b38b333cfc3276592b

**URL mẫu:** /admin/bookings/687d03b38b333cfc3276592b

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 146.00ms

- P50 (median): 146.00ms

- P90: 146.00ms

- P95: 146.00ms

- P99: 146.00ms

- Min: 146ms

- Max: 146ms

**Status codes:** 200 (1)

---

### 537. DELETE /admin/bookings/:iddd16f99c1c1f01c265a54

**URL mẫu:** /admin/bookings/687dd16f99c1c1f01c265a54

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 145.00ms

- P50 (median): 145.00ms

- P90: 145.00ms

- P95: 145.00ms

- P99: 145.00ms

- Min: 145ms

- Max: 145ms

**Status codes:** 200 (1)

---

### 538. POST /admin/bookings/:iddd7f6020c89b44a331624/approve

**URL mẫu:** /admin/bookings/687dd7f6020c89b44a331624/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 2957.00ms

- P50 (median): 2957.00ms

- P90: 2957.00ms

- P95: 2957.00ms

- P99: 2957.00ms

- Min: 2957ms

- Max: 2957ms

**Status codes:** 200 (1)

---

### 539. GET /services/book/:idb065e454e62e6b004b2af

**URL mẫu:** /services/book/687b065e454e62e6b004b2af

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 211.00ms

- P50 (median): 211.00ms

- P90: 211.00ms

- P95: 211.00ms

- P99: 211.00ms

- Min: 211ms

- Max: 211ms

**Status codes:** 200 (1)

---

### 540. POST /services/book/:idb065e454e62e6b004b2af

**URL mẫu:** /services/book/687b065e454e62e6b004b2af

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 1932.00ms

- P50 (median): 1932.00ms

- P90: 1932.00ms

- P95: 1932.00ms

- P99: 1932.00ms

- Min: 1932ms

- Max: 1932ms

**Status codes:** 200 (1)

---

### 541. POST /admin/bookings/:iddd83a020c89b44a331632/reject

**URL mẫu:** /admin/bookings/687dd83a020c89b44a331632/reject

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 3480.00ms

- P50 (median): 3480.00ms

- P90: 3480.00ms

- P95: 3480.00ms

- P99: 3480.00ms

- Min: 3480ms

- Max: 3480ms

**Status codes:** 200 (1)

---

### 542. POST /admin/bookings/:iddd937b170c296a1f8d30d/approve

**URL mẫu:** /admin/bookings/687dd937b170c296a1f8d30d/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 321.00ms

- P50 (median): 321.00ms

- P90: 321.00ms

- P95: 321.00ms

- P99: 321.00ms

- Min: 321ms

- Max: 321ms

**Status codes:** 200 (1)

---

### 543. DELETE /admin/bookings/:iddd937b170c296a1f8d30d

**URL mẫu:** /admin/bookings/687dd937b170c296a1f8d30d

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 157.00ms

- P50 (median): 157.00ms

- P90: 157.00ms

- P95: 157.00ms

- P99: 157.00ms

- Min: 157ms

- Max: 157ms

**Status codes:** 200 (1)

---

### 544. POST /admin/bookings/:iddd9e4c17ebcc37da63d33/reject

**URL mẫu:** /admin/bookings/687dd9e4c17ebcc37da63d33/reject

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 273.00ms

- P50 (median): 273.00ms

- P90: 273.00ms

- P95: 273.00ms

- P99: 273.00ms

- Min: 273ms

- Max: 273ms

**Status codes:** 200 (1)

---

### 545. POST /admin/bookings/:iddda07a494994886c27398/approve

**URL mẫu:** /admin/bookings/687dda07a494994886c27398/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 3170.00ms

- P50 (median): 3170.00ms

- P90: 3170.00ms

- P95: 3170.00ms

- P99: 3170.00ms

- Min: 3170ms

- Max: 3170ms

**Status codes:** 200 (1)

---

### 546. POST /admin/bookings/:idddaebaaff183b0225fbd3/approve

**URL mẫu:** /admin/bookings/687ddaebaaff183b0225fbd3/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 286.00ms

- P50 (median): 286.00ms

- P90: 286.00ms

- P95: 286.00ms

- P99: 286.00ms

- Min: 286ms

- Max: 286ms

**Status codes:** 200 (1)

---

### 547. POST /admin/bookings/:idddb264c9d352c75727219/approve

**URL mẫu:** /admin/bookings/687ddb264c9d352c75727219/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 3007.00ms

- P50 (median): 3007.00ms

- P90: 3007.00ms

- P95: 3007.00ms

- P99: 3007.00ms

- Min: 3007ms

- Max: 3007ms

**Status codes:** 200 (1)

---

### 548. GET /products/:idd87f9a05db36ab7179d2e

**URL mẫu:** /products/687d87f9a05db36ab7179d2e

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 362.00ms

- P50 (median): 362.00ms

- P90: 362.00ms

- P95: 362.00ms

- P99: 362.00ms

- Min: 362ms

- Max: 362ms

**Status codes:** 200 (1)

---

### 549. GET /products/:idb0996ab6b3765cffc1b7b

**URL mẫu:** /products/687b0996ab6b3765cffc1b7b

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 366.00ms

- P50 (median): 366.00ms

- P90: 366.00ms

- P95: 366.00ms

- P99: 366.00ms

- Min: 366ms

- Max: 366ms

**Status codes:** 200 (1)

---

### 550. GET /payment-success/:iddf4383c3821f727756435

**URL mẫu:** /payment-success/687df4383c3821f727756435

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 153.00ms

- P50 (median): 153.00ms

- P90: 153.00ms

- P95: 153.00ms

- P99: 153.00ms

- Min: 153ms

- Max: 153ms

**Status codes:** 200 (1)

---

### 551. GET /auth/orders/:ide10ccbcf3139b9d87858c

**URL mẫu:** /auth/orders/687e10ccbcf3139b9d87858c

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 156.00ms

- P50 (median): 156.00ms

- P90: 156.00ms

- P95: 156.00ms

- P99: 156.00ms

- Min: 156ms

- Max: 156ms

**Status codes:** 200 (1)

---

### 552. GET /auth/orders/:idca8ce8448f8506ecd3ce6

**URL mẫu:** /auth/orders/687ca8ce8448f8506ecd3ce6

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 161.00ms

- P50 (median): 161.00ms

- P90: 161.00ms

- P95: 161.00ms

- P99: 161.00ms

- Min: 161ms

- Max: 161ms

**Status codes:** 200 (1)

---

### 553. PUT /admin/contacts/:ide23d072c706790ff78773/status

**URL mẫu:** /admin/contacts/687e23d072c706790ff78773/status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 134.00ms

- P50 (median): 134.00ms

- P90: 134.00ms

- P95: 134.00ms

- P99: 134.00ms

- Min: 134ms

- Max: 134ms

**Status codes:** 200 (1)

---

### 554. DELETE /admin/coupons/:idd9355610b273b48a15f15

**URL mẫu:** /admin/coupons/687d9355610b273b48a15f15

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 149.00ms

- P50 (median): 149.00ms

- P90: 149.00ms

- P95: 149.00ms

- P99: 149.00ms

- Min: 149ms

- Max: 149ms

**Status codes:** 200 (1)

---

### 555. DELETE /admin/accounts/:ide368a6aeaefc896f3c6ed

**URL mẫu:** /admin/accounts/687e368a6aeaefc896f3c6ed

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 180.00ms

- P50 (median): 180.00ms

- P90: 180.00ms

- P95: 180.00ms

- P99: 180.00ms

- Min: 180ms

- Max: 180ms

**Status codes:** 200 (1)

---

### 556. DELETE /admin/accounts/:ide37b76aeaefc896f3c6fd

**URL mẫu:** /admin/accounts/687e37b76aeaefc896f3c6fd

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 189.00ms

- P50 (median): 189.00ms

- P90: 189.00ms

- P95: 189.00ms

- P99: 189.00ms

- Min: 189ms

- Max: 189ms

**Status codes:** 200 (1)

---

### 557. DELETE /admin/accounts/:ide380b6aeaefc896f3c710

**URL mẫu:** /admin/accounts/687e380b6aeaefc896f3c710

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 206.00ms

- P50 (median): 206.00ms

- P90: 206.00ms

- P95: 206.00ms

- P99: 206.00ms

- Min: 206ms

- Max: 206ms

**Status codes:** 200 (1)

---

### 558. DELETE /admin/accounts/:ide085cb9faef90ec9bd248

**URL mẫu:** /admin/accounts/687e085cb9faef90ec9bd248

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 193.00ms

- P50 (median): 193.00ms

- P90: 193.00ms

- P95: 193.00ms

- P99: 193.00ms

- Min: 193ms

- Max: 193ms

**Status codes:** 200 (1)

---

### 559. GET /admin/accounts/:ide3c2e6aeaefc896f3c72a/edit

**URL mẫu:** /admin/accounts/687e3c2e6aeaefc896f3c72a/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 346.00ms

- P50 (median): 346.00ms

- P90: 346.00ms

- P95: 346.00ms

- P99: 346.00ms

- Min: 346ms

- Max: 346ms

**Status codes:** 200 (1)

---

### 560. POST /admin/accounts/:ide3c2e6aeaefc896f3c72a/change-password

**URL mẫu:** /admin/accounts/687e3c2e6aeaefc896f3c72a/change-password

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 3458.00ms

- P50 (median): 3458.00ms

- P90: 3458.00ms

- P95: 3458.00ms

- P99: 3458.00ms

- Min: 3458ms

- Max: 3458ms

**Status codes:** 200 (1)

---

### 561. DELETE /admin/accounts/:idd202bb853b3640b10bc38

**URL mẫu:** /admin/accounts/687d202bb853b3640b10bc38

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 192.00ms

- P50 (median): 192.00ms

- P90: 192.00ms

- P95: 192.00ms

- P99: 192.00ms

- Min: 192ms

- Max: 192ms

**Status codes:** 200 (1)

---

### 562. DELETE /admin/accounts/:ide3c2e6aeaefc896f3c72a

**URL mẫu:** /admin/accounts/687e3c2e6aeaefc896f3c72a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 185.00ms

- P50 (median): 185.00ms

- P90: 185.00ms

- P95: 185.00ms

- P99: 185.00ms

- Min: 185ms

- Max: 185ms

**Status codes:** 200 (1)

---

### 563. DELETE /admin/accounts/:ide3d9e6aeaefc896f3c756

**URL mẫu:** /admin/accounts/687e3d9e6aeaefc896f3c756

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 203.00ms

- P50 (median): 203.00ms

- P90: 203.00ms

- P95: 203.00ms

- P99: 203.00ms

- Min: 203ms

- Max: 203ms

**Status codes:** 200 (1)

---

### 564. POST /admin/orders/:ide0f0ebcf3139b9d878576/update-status

**URL mẫu:** /admin/orders/687e0f0ebcf3139b9d878576/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 215.00ms

- P50 (median): 215.00ms

- P90: 215.00ms

- P95: 215.00ms

- P99: 215.00ms

- Min: 215ms

- Max: 215ms

**Status codes:** 200 (1)

---

### 565. GET /admin/services/:idcb2de8484aff32c68bbb/edit

**URL mẫu:** /admin/services/6877cb2de8484aff32c68bbb/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 138.00ms

- P50 (median): 138.00ms

- P90: 138.00ms

- P95: 138.00ms

- P99: 138.00ms

- Min: 138ms

- Max: 138ms

**Status codes:** 200 (1)

---

### 566. GET /admin/services/:idcb2de8484aff32c68bbb/:id

**URL mẫu:** /admin/services/6877cb2de8484aff32c68bbb/60

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 48.00ms

- P50 (median): 48.00ms

- P90: 48.00ms

- P95: 48.00ms

- P99: 48.00ms

- Min: 48ms

- Max: 48ms

**Status codes:** 404 (1)

---

### 567. DELETE /admin/orders/:ide5b3cfee94092b6660c4f

**URL mẫu:** /admin/orders/687e5b3cfee94092b6660c4f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 50.00ms

- P50 (median): 50.00ms

- P90: 50.00ms

- P95: 50.00ms

- P99: 50.00ms

- Min: 50ms

- Max: 50ms

**Status codes:** 404 (1)

---

### 568. GET /admin/orders/:ide588afee94092b6660c11

**URL mẫu:** /admin/orders/687e588afee94092b6660c11

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 142.00ms

- P50 (median): 142.00ms

- P90: 142.00ms

- P95: 142.00ms

- P99: 142.00ms

- Min: 142ms

- Max: 142ms

**Status codes:** 200 (1)

---

### 569. POST /admin/orders/:ide588afee94092b6660c11/resend-invoice

**URL mẫu:** /admin/orders/687e588afee94092b6660c11/resend-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 83.00ms

- P50 (median): 83.00ms

- P90: 83.00ms

- P95: 83.00ms

- P99: 83.00ms

- Min: 83ms

- Max: 83ms

**Status codes:** 404 (1)

---

### 570. POST /admin/orders/:ide588afee94092b6660c11/send-notification

**URL mẫu:** /admin/orders/687e588afee94092b6660c11/send-notification

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 61.00ms

- P50 (median): 61.00ms

- P90: 61.00ms

- P95: 61.00ms

- P99: 61.00ms

- Min: 61ms

- Max: 61ms

**Status codes:** 404 (1)

---

### 571. GET /admin/orders/:ide5b6cfee94092b6660c5a

**URL mẫu:** /admin/orders/687e5b6cfee94092b6660c5a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 166.00ms

- P50 (median): 166.00ms

- P90: 166.00ms

- P95: 166.00ms

- P99: 166.00ms

- Min: 166ms

- Max: 166ms

**Status codes:** 200 (1)

---

### 572. GET /products/:idefe9d7c297fbbdfb089b1

**URL mẫu:** /products/687efe9d7c297fbbdfb089b1

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 315.00ms

- P50 (median): 315.00ms

- P90: 315.00ms

- P95: 315.00ms

- P99: 315.00ms

- Min: 315ms

- Max: 315ms

**Status codes:** 200 (1)

---

### 573. DELETE /favorites/:idd87faa05db36ab7179d3f

**URL mẫu:** /favorites/687d87faa05db36ab7179d3f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 266.00ms

- P50 (median): 266.00ms

- P90: 266.00ms

- P95: 266.00ms

- P99: 266.00ms

- Min: 266ms

- Max: 266ms

**Status codes:** 200 (1)

---

### 574. DELETE /favorites/:ideea9f4fc21c7ec8b528a2

**URL mẫu:** /favorites/687eea9f4fc21c7ec8b528a2

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 243.00ms

- P50 (median): 243.00ms

- P90: 243.00ms

- P95: 243.00ms

- P99: 243.00ms

- Min: 243ms

- Max: 243ms

**Status codes:** 200 (1)

---

### 575. DELETE /admin/services/:idf0bbf624a20621645104a

**URL mẫu:** /admin/services/687f0bbf624a20621645104a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 105.00ms

- P50 (median): 105.00ms

- P90: 105.00ms

- P95: 105.00ms

- P99: 105.00ms

- Min: 105ms

- Max: 105ms

**Status codes:** 500 (1)

---

### 576. DELETE /admin/services/:idf19fc3b7eeb2abed904f4

**URL mẫu:** /admin/services/687f19fc3b7eeb2abed904f4

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 109.00ms

- P50 (median): 109.00ms

- P90: 109.00ms

- P95: 109.00ms

- P99: 109.00ms

- Min: 109ms

- Max: 109ms

**Status codes:** 500 (1)

---

### 577. DELETE /admin/services/:idb065d454e62e6b004b2a5

**URL mẫu:** /admin/services/687b065d454e62e6b004b2a5

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 99.00ms

- P50 (median): 99.00ms

- P90: 99.00ms

- P95: 99.00ms

- P99: 99.00ms

- Min: 99ms

- Max: 99ms

**Status codes:** 500 (1)

---

### 578. DELETE /admin/services/:idf26db767645a2224f0b94

**URL mẫu:** /admin/services/687f26db767645a2224f0b94

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 149.00ms

- P50 (median): 149.00ms

- P90: 149.00ms

- P95: 149.00ms

- P99: 149.00ms

- Min: 149ms

- Max: 149ms

**Status codes:** 200 (1)

---

### 579. DELETE /admin/services/:idf2b56e3c45f226db87560

**URL mẫu:** /admin/services/687f2b56e3c45f226db87560

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 157.00ms

- P50 (median): 157.00ms

- P90: 157.00ms

- P95: 157.00ms

- P99: 157.00ms

- Min: 157ms

- Max: 157ms

**Status codes:** 200 (1)

---

### 580. GET /images/services/filename.jpg

**URL mẫu:** /images/services/filename.jpg

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 52.00ms

- P50 (median): 52.00ms

- P90: 52.00ms

- P95: 52.00ms

- P99: 52.00ms

- Min: 52ms

- Max: 52ms

**Status codes:** 302 (1)

---

### 581. GET /admin/services/:idf2dace3c45f226db87597/edit

**URL mẫu:** /admin/services/687f2dace3c45f226db87597/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 146.00ms

- P50 (median): 146.00ms

- P90: 146.00ms

- P95: 146.00ms

- P99: 146.00ms

- Min: 146ms

- Max: 146ms

**Status codes:** 200 (1)

---

### 582. GET /admin/services/:idf2dace3c45f226db87597/public/images/services/:id-C%C3%A1%C2%BB%C2%A7%20Chi.jpg

**URL mẫu:** /admin/services/687f2dace3c45f226db87597/public/images/services/1753165228262-C%C3%A1%C2%BB%C2%A7%20Chi.jpg

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 49.00ms

- P50 (median): 49.00ms

- P90: 49.00ms

- P95: 49.00ms

- P99: 49.00ms

- Min: 49ms

- Max: 49ms

**Status codes:** 404 (1)

---

### 583. POST /admin/services/:idf2dace3c45f226db87597/edit

**URL mẫu:** /admin/services/687f2dace3c45f226db87597/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 158.00ms

- P50 (median): 158.00ms

- P90: 158.00ms

- P95: 158.00ms

- P99: 158.00ms

- Min: 158ms

- Max: 158ms

**Status codes:** 302 (1)

---

### 584. GET /public/images/services/:id-C%C3%A1%C2%BB%C2%A7%20Chi.jpg

**URL mẫu:** /public/images/services/1753165228262-C%C3%A1%C2%BB%C2%A7%20Chi.jpg

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 10.00ms

- P50 (median): 10.00ms

- P90: 10.00ms

- P95: 10.00ms

- P99: 10.00ms

- Min: 10ms

- Max: 10ms

**Status codes:** 404 (1)

---

### 585. GET /public/images/services/:id-z6416175294289_9abb3d8175b0db8971cf84cd39af7b0d.jpg

**URL mẫu:** /public/images/services/1753165050374-z6416175294289_9abb3d8175b0db8971cf84cd39af7b0d.jpg

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 12.00ms

- P50 (median): 12.00ms

- P90: 12.00ms

- P95: 12.00ms

- P99: 12.00ms

- Min: 12ms

- Max: 12ms

**Status codes:** 404 (1)

---

### 586. GET /public/images/news/:id-364953117.png

**URL mẫu:** /public/images/news/1753164439184-364953117.png

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 12.00ms

- P50 (median): 12.00ms

- P90: 12.00ms

- P95: 12.00ms

- P99: 12.00ms

- Min: 12ms

- Max: 12ms

**Status codes:** 404 (1)

---

### 587. GET /public/images/services/:id-ChatGPT%20Image%2008_33_40%2016%20thg%207,%202025.png

**URL mẫu:** /public/images/services/1753164828330-ChatGPT%20Image%2008_33_40%2016%20thg%207,%202025.png

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 10.00ms

- P50 (median): 10.00ms

- P90: 10.00ms

- P95: 10.00ms

- P99: 10.00ms

- Min: 10ms

- Max: 10ms

**Status codes:** 404 (1)

---

### 588. GET /public/images/news/:id-486620868.jpg

**URL mẫu:** /public/images/news/1753164312670-486620868.jpg

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 7.00ms

- P50 (median): 7.00ms

- P90: 7.00ms

- P95: 7.00ms

- P99: 7.00ms

- Min: 7ms

- Max: 7ms

**Status codes:** 404 (1)

---

### 589. GET /public/images/news/:id-914958810.png

**URL mẫu:** /public/images/news/1753164584877-914958810.png

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 12.00ms

- P50 (median): 12.00ms

- P90: 12.00ms

- P95: 12.00ms

- P99: 12.00ms

- Min: 12ms

- Max: 12ms

**Status codes:** 404 (1)

---

### 590. GET /admin/accounts/:ide3e1f9bdfc1c49893f297/edit

**URL mẫu:** /admin/accounts/687e3e1f9bdfc1c49893f297/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 401.00ms

- P50 (median): 401.00ms

- P90: 401.00ms

- P95: 401.00ms

- P99: 401.00ms

- Min: 401ms

- Max: 401ms

**Status codes:** 200 (1)

---

### 591. GET /auth/orders/:idfad53b344781bc9dfa8b4

**URL mẫu:** /auth/orders/687fad53b344781bc9dfa8b4

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 162.00ms

- P50 (median): 162.00ms

- P90: 162.00ms

- P95: 162.00ms

- P99: 162.00ms

- Min: 162ms

- Max: 162ms

**Status codes:** 200 (1)

---

### 592. GET /payment-success/:idfb598eacb7d87d9c1c0ee

**URL mẫu:** /payment-success/687fb598eacb7d87d9c1c0ee

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 247.00ms

- P50 (median): 247.00ms

- P90: 247.00ms

- P95: 247.00ms

- P99: 247.00ms

- Min: 247ms

- Max: 247ms

**Status codes:** 200 (1)

---

### 593. GET /auth/orders/:idfb598eacb7d87d9c1c0ee

**URL mẫu:** /auth/orders/687fb598eacb7d87d9c1c0ee

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 175.00ms

- P50 (median): 175.00ms

- P90: 175.00ms

- P95: 175.00ms

- P99: 175.00ms

- Min: 175ms

- Max: 175ms

**Status codes:** 200 (1)

---

### 594. GET /admin/coupons/:idf92e1573fdf8bda068f0d/edit

**URL mẫu:** /admin/coupons/687f92e1573fdf8bda068f0d/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 167.00ms

- P50 (median): 167.00ms

- P90: 167.00ms

- P95: 167.00ms

- P99: 167.00ms

- Min: 167ms

- Max: 167ms

**Status codes:** 200 (1)

---

### 595. DELETE /admin/coupons/:idf3f140716405c1c19a6cf

**URL mẫu:** /admin/coupons/687f3f140716405c1c19a6cf

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 174.00ms

- P50 (median): 174.00ms

- P90: 174.00ms

- P95: 174.00ms

- P99: 174.00ms

- Min: 174ms

- Max: 174ms

**Status codes:** 200 (1)

---

### 596. DELETE /admin/coupons/:idf018a624a206216450ef2

**URL mẫu:** /admin/coupons/687f018a624a206216450ef2

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 169.00ms

- P50 (median): 169.00ms

- P90: 169.00ms

- P95: 169.00ms

- P99: 169.00ms

- Min: 169ms

- Max: 169ms

**Status codes:** 200 (1)

---

### 597. POST /admin/reviews/:idfb47eeacb7d87d9c1c0db/update-status

**URL mẫu:** /admin/reviews/687fb47eeacb7d87d9c1c0db/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 291.00ms

- P50 (median): 291.00ms

- P90: 291.00ms

- P95: 291.00ms

- P99: 291.00ms

- Min: 291ms

- Max: 291ms

**Status codes:** 200 (1)

---

### 598. POST /admin/reviews/:idf0a54624a20621645100d/update-status

**URL mẫu:** /admin/reviews/687f0a54624a20621645100d/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 300.00ms

- P50 (median): 300.00ms

- P90: 300.00ms

- P95: 300.00ms

- P99: 300.00ms

- Min: 300ms

- Max: 300ms

**Status codes:** 200 (1)

---

### 599. POST /admin/reviews/:idf0859624a206216450fa8/update-status

**URL mẫu:** /admin/reviews/687f0859624a206216450fa8/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 478.00ms

- P50 (median): 478.00ms

- P90: 478.00ms

- P95: 478.00ms

- P99: 478.00ms

- Min: 478ms

- Max: 478ms

**Status codes:** 200 (1)

---

### 600. DELETE /admin/reviews/:iddca034f3c34734a2c9fdc

**URL mẫu:** /admin/reviews/687dca034f3c34734a2c9fdc

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 224.00ms

- P50 (median): 224.00ms

- P90: 224.00ms

- P95: 224.00ms

- P99: 224.00ms

- Min: 224ms

- Max: 224ms

**Status codes:** 200 (1)

---

### 601. DELETE /admin/reviews/:iddd2247d172e34252b1468

**URL mẫu:** /admin/reviews/687dd2247d172e34252b1468

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 233.00ms

- P50 (median): 233.00ms

- P90: 233.00ms

- P95: 233.00ms

- P99: 233.00ms

- Min: 233ms

- Max: 233ms

**Status codes:** 200 (1)

---

### 602. POST /admin/reviews/:idfcdc2e7f27da57335c40a/update-status

**URL mẫu:** /admin/reviews/687fcdc2e7f27da57335c40a/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 265.00ms

- P50 (median): 265.00ms

- P90: 265.00ms

- P95: 265.00ms

- P99: 265.00ms

- Min: 265ms

- Max: 265ms

**Status codes:** 200 (1)

---

### 603. POST /admin/reviews/:idfd039263a2ea068a2b398/update-status

**URL mẫu:** /admin/reviews/687fd039263a2ea068a2b398/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 268.00ms

- P50 (median): 268.00ms

- P90: 268.00ms

- P95: 268.00ms

- P99: 268.00ms

- Min: 268ms

- Max: 268ms

**Status codes:** 200 (1)

---

### 604. POST /admin/reviews/:idfcdc2e7f27da57335c40a/reply

**URL mẫu:** /admin/reviews/687fcdc2e7f27da57335c40a/reply

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 245.00ms

- P50 (median): 245.00ms

- P90: 245.00ms

- P95: 245.00ms

- P99: 245.00ms

- Min: 245ms

- Max: 245ms

**Status codes:** 302 (1)

---

### 605. GET /admin/reviews/:idfd75a0c3f74dd302c4b2a

**URL mẫu:** /admin/reviews/687fd75a0c3f74dd302c4b2a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 251.00ms

- P50 (median): 251.00ms

- P90: 251.00ms

- P95: 251.00ms

- P99: 251.00ms

- Min: 251ms

- Max: 251ms

**Status codes:** 200 (1)

---

### 606. POST /admin/reviews/:idfd75a0c3f74dd302c4b2a/reply

**URL mẫu:** /admin/reviews/687fd75a0c3f74dd302c4b2a/reply

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 197.00ms

- P50 (median): 197.00ms

- P90: 197.00ms

- P95: 197.00ms

- P99: 197.00ms

- Min: 197ms

- Max: 197ms

**Status codes:** 200 (1)

---

### 607. DELETE /admin/reviews/:idfd039263a2ea068a2b398

**URL mẫu:** /admin/reviews/687fd039263a2ea068a2b398

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 247.00ms

- P50 (median): 247.00ms

- P90: 247.00ms

- P95: 247.00ms

- P99: 247.00ms

- Min: 247ms

- Max: 247ms

**Status codes:** 200 (1)

---

### 608. DELETE /admin/services/:idfdae37eca11d04268143f

**URL mẫu:** /admin/services/687fdae37eca11d04268143f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 166.00ms

- P50 (median): 166.00ms

- P90: 166.00ms

- P95: 166.00ms

- P99: 166.00ms

- Min: 166ms

- Max: 166ms

**Status codes:** 200 (1)

---

### 609. DELETE /admin/services/:idfdbfd04760238bfe1369b

**URL mẫu:** /admin/services/687fdbfd04760238bfe1369b

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 171.00ms

- P50 (median): 171.00ms

- P90: 171.00ms

- P95: 171.00ms

- P99: 171.00ms

- Min: 171ms

- Max: 171ms

**Status codes:** 200 (1)

---

### 610. POST /admin/services/:idb065e454e62e6b004b2b1/edit

**URL mẫu:** /admin/services/687b065e454e62e6b004b2b1/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 152.00ms

- P50 (median): 152.00ms

- P90: 152.00ms

- P95: 152.00ms

- P99: 152.00ms

- Min: 152ms

- Max: 152ms

**Status codes:** 302 (1)

---

### 611. DELETE /admin/services/:idfdcd404760238bfe136ac

**URL mẫu:** /admin/services/687fdcd404760238bfe136ac

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 162.00ms

- P50 (median): 162.00ms

- P90: 162.00ms

- P95: 162.00ms

- P99: 162.00ms

- Min: 162ms

- Max: 162ms

**Status codes:** 200 (1)

---

### 612. GET /services/book/:idb065e454e62e6b004b2ac

**URL mẫu:** /services/book/687b065e454e62e6b004b2ac

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 451.00ms

- P50 (median): 451.00ms

- P90: 451.00ms

- P95: 451.00ms

- P99: 451.00ms

- Min: 451ms

- Max: 451ms

**Status codes:** 200 (1)

---

### 613. POST /services/book/:idb065e454e62e6b004b2ac

**URL mẫu:** /services/book/687b065e454e62e6b004b2ac

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 1371.00ms

- P50 (median): 1371.00ms

- P90: 1371.00ms

- P95: 1371.00ms

- P99: 1371.00ms

- Min: 1371ms

- Max: 1371ms

**Status codes:** 200 (1)

---

### 614. POST /admin/bookings/:idfe17529965a83c3862ce7/reject

**URL mẫu:** /admin/bookings/687fe17529965a83c3862ce7/reject

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 226.00ms

- P50 (median): 226.00ms

- P90: 226.00ms

- P95: 226.00ms

- P99: 226.00ms

- Min: 226ms

- Max: 226ms

**Status codes:** 302 (1)

---

### 615. POST /admin/bookings/:idfe19129965a83c3862ced/reject

**URL mẫu:** /admin/bookings/687fe19129965a83c3862ced/reject

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 188.00ms

- P50 (median): 188.00ms

- P90: 188.00ms

- P95: 188.00ms

- P99: 188.00ms

- Min: 188ms

- Max: 188ms

**Status codes:** 302 (1)

---

### 616. GET /services/book/:idb065e454e62e6b004b2ae

**URL mẫu:** /services/book/687b065e454e62e6b004b2ae

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 157.00ms

- P50 (median): 157.00ms

- P90: 157.00ms

- P95: 157.00ms

- P99: 157.00ms

- Min: 157ms

- Max: 157ms

**Status codes:** 200 (1)

---

### 617. POST /services/book/:idb065e454e62e6b004b2ae

**URL mẫu:** /services/book/687b065e454e62e6b004b2ae

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 1194.00ms

- P50 (median): 1194.00ms

- P90: 1194.00ms

- P95: 1194.00ms

- P99: 1194.00ms

- Min: 1194ms

- Max: 1194ms

**Status codes:** 200 (1)

---

### 618. POST /admin/bookings/:idfe2f929965a83c3862d12/approve

**URL mẫu:** /admin/bookings/687fe2f929965a83c3862d12/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 145.00ms

- P50 (median): 145.00ms

- P90: 145.00ms

- P95: 145.00ms

- P99: 145.00ms

- Min: 145ms

- Max: 145ms

**Status codes:** 302 (1)

---

### 619. POST /admin/bookings/:idfe2f929965a83c3862d12/reject

**URL mẫu:** /admin/bookings/687fe2f929965a83c3862d12/reject

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 131.00ms

- P50 (median): 131.00ms

- P90: 131.00ms

- P95: 131.00ms

- P99: 131.00ms

- Min: 131ms

- Max: 131ms

**Status codes:** 302 (1)

---

### 620. DELETE /admin/bookings/:iddd9e4c17ebcc37da63d33

**URL mẫu:** /admin/bookings/687dd9e4c17ebcc37da63d33

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 134.00ms

- P50 (median): 134.00ms

- P90: 134.00ms

- P95: 134.00ms

- P99: 134.00ms

- Min: 134ms

- Max: 134ms

**Status codes:** 200 (1)

---

### 621. POST /admin/bookings/:idfe31a29965a83c3862d22/approve

**URL mẫu:** /admin/bookings/687fe31a29965a83c3862d22/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 166.00ms

- P50 (median): 166.00ms

- P90: 166.00ms

- P95: 166.00ms

- P99: 166.00ms

- Min: 166ms

- Max: 166ms

**Status codes:** 302 (1)

---

### 622. DELETE /admin/bookings/:idfe17529965a83c3862ce7

**URL mẫu:** /admin/bookings/687fe17529965a83c3862ce7

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 136.00ms

- P50 (median): 136.00ms

- P90: 136.00ms

- P95: 136.00ms

- P99: 136.00ms

- Min: 136ms

- Max: 136ms

**Status codes:** 200 (1)

---

### 623. DELETE /admin/bookings/:idfe19129965a83c3862ced

**URL mẫu:** /admin/bookings/687fe19129965a83c3862ced

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 158.00ms

- P50 (median): 158.00ms

- P90: 158.00ms

- P95: 158.00ms

- P99: 158.00ms

- Min: 158ms

- Max: 158ms

**Status codes:** 200 (1)

---

### 624. GET /services/:idb065e454e62e6b004b2aa

**URL mẫu:** /services/687b065e454e62e6b004b2aa

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 156.00ms

- P50 (median): 156.00ms

- P90: 156.00ms

- P95: 156.00ms

- P99: 156.00ms

- Min: 156ms

- Max: 156ms

**Status codes:** 200 (1)

---

### 625. POST /admin/bookings/:idfe51aa41f64d725edfc82/approve

**URL mẫu:** /admin/bookings/687fe51aa41f64d725edfc82/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 173.00ms

- P50 (median): 173.00ms

- P90: 173.00ms

- P95: 173.00ms

- P99: 173.00ms

- Min: 173ms

- Max: 173ms

**Status codes:** 200 (1)

---

### 626. POST /admin/bookings/:idfe52ca41f64d725edfc8a/reject

**URL mẫu:** /admin/bookings/687fe52ca41f64d725edfc8a/reject

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 178.00ms

- P50 (median): 178.00ms

- P90: 178.00ms

- P95: 178.00ms

- P99: 178.00ms

- Min: 178ms

- Max: 178ms

**Status codes:** 200 (1)

---

### 627. DELETE /admin/bookings/:idfe542a41f64d725edfc93

**URL mẫu:** /admin/bookings/687fe542a41f64d725edfc93

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 155.00ms

- P50 (median): 155.00ms

- P90: 155.00ms

- P95: 155.00ms

- P99: 155.00ms

- Min: 155ms

- Max: 155ms

**Status codes:** 200 (1)

---

### 628. GET /admin/contacts/:idc7c12c8cf1e95b403b769

**URL mẫu:** /admin/contacts/687c7c12c8cf1e95b403b769

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 152.00ms

- P50 (median): 152.00ms

- P90: 152.00ms

- P95: 152.00ms

- P99: 152.00ms

- Min: 152ms

- Max: 152ms

**Status codes:** 200 (1)

---

### 629. GET /admin/contacts/:idd04e78b333cfc32765942

**URL mẫu:** /admin/contacts/687d04e78b333cfc32765942

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 184.00ms

- P50 (median): 184.00ms

- P90: 184.00ms

- P95: 184.00ms

- P99: 184.00ms

- Min: 184ms

- Max: 184ms

**Status codes:** 200 (1)

---

### 630. DELETE /admin/accounts/:ide3e1f9bdfc1c49893f297

**URL mẫu:** /admin/accounts/687e3e1f9bdfc1c49893f297

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 192.00ms

- P50 (median): 192.00ms

- P90: 192.00ms

- P95: 192.00ms

- P99: 192.00ms

- Min: 192ms

- Max: 192ms

**Status codes:** 200 (1)

---

### 631. DELETE /admin/accounts/:ide0383b9faef90ec9bd149

**URL mẫu:** /admin/accounts/687e0383b9faef90ec9bd149

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 197.00ms

- P50 (median): 197.00ms

- P90: 197.00ms

- P95: 197.00ms

- P99: 197.00ms

- Min: 197ms

- Max: 197ms

**Status codes:** 200 (1)

---

### 632. DELETE /admin/accounts/:idd273e6649beceef

**URL mẫu:** /admin/accounts/688050764d273e6649beceef

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 180.00ms

- P50 (median): 180.00ms

- P90: 180.00ms

- P95: 180.00ms

- P99: 180.00ms

- Min: 180ms

- Max: 180ms

**Status codes:** 200 (1)

---

### 633. GET /payment-success/:idd273e6649becf26

**URL mẫu:** /payment-success/688056384d273e6649becf26

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 157.00ms

- P50 (median): 157.00ms

- P90: 157.00ms

- P95: 157.00ms

- P99: 157.00ms

- Min: 157ms

- Max: 157ms

**Status codes:** 200 (1)

---

### 634. GET /admin/edit-product/:idb0f4d273e6649becf5d

**URL mẫu:** /admin/edit-product/68805b0f4d273e6649becf5d?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 148.00ms

- P50 (median): 148.00ms

- P90: 148.00ms

- P95: 148.00ms

- P99: 148.00ms

- Min: 148ms

- Max: 148ms

**Status codes:** 200 (1)

---

### 635. GET /admin/accounts/:idba94d273e6649becf66/edit

**URL mẫu:** /admin/accounts/68805ba94d273e6649becf66/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 315.00ms

- P50 (median): 315.00ms

- P90: 315.00ms

- P95: 315.00ms

- P99: 315.00ms

- Min: 315ms

- Max: 315ms

**Status codes:** 200 (1)

---

### 636. DELETE /admin/accounts/:idba94d273e6649becf66

**URL mẫu:** /admin/accounts/68805ba94d273e6649becf66

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 188.00ms

- P50 (median): 188.00ms

- P90: 188.00ms

- P95: 188.00ms

- P99: 188.00ms

- Min: 188ms

- Max: 188ms

**Status codes:** 200 (1)

---

### 637. GET /admin/orders/:idd273e6649becf36/download-invoice

**URL mẫu:** /admin/orders/688057384d273e6649becf36/download-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 622.00ms

- P50 (median): 622.00ms

- P90: 622.00ms

- P95: 622.00ms

- P99: 622.00ms

- Min: 622ms

- Max: 622ms

**Status codes:** 200 (1)

---

### 638. DELETE /admin/reviews/:idfcdc2e7f27da57335c40a

**URL mẫu:** /admin/reviews/687fcdc2e7f27da57335c40a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 243.00ms

- P50 (median): 243.00ms

- P90: 243.00ms

- P95: 243.00ms

- P99: 243.00ms

- Min: 243ms

- Max: 243ms

**Status codes:** 200 (1)

---

### 639. DELETE /admin/reviews/:idfd0de263a2ea068a2b3d1

**URL mẫu:** /admin/reviews/687fd0de263a2ea068a2b3d1

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 239.00ms

- P50 (median): 239.00ms

- P90: 239.00ms

- P95: 239.00ms

- P99: 239.00ms

- Min: 239ms

- Max: 239ms

**Status codes:** 200 (1)

---

### 640. DELETE /admin/reviews/:idfd75a0c3f74dd302c4b2a

**URL mẫu:** /admin/reviews/687fd75a0c3f74dd302c4b2a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 243.00ms

- P50 (median): 243.00ms

- P90: 243.00ms

- P95: 243.00ms

- P99: 243.00ms

- Min: 243ms

- Max: 243ms

**Status codes:** 200 (1)

---

### 641. DELETE /admin/reviews/:ide07bbb9faef90ec9bd211

**URL mẫu:** /admin/reviews/687e07bbb9faef90ec9bd211

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 240.00ms

- P50 (median): 240.00ms

- P90: 240.00ms

- P95: 240.00ms

- P99: 240.00ms

- Min: 240ms

- Max: 240ms

**Status codes:** 200 (1)

---

### 642. POST /admin/reviews/:idfa14d273e6649becfb1/update-status

**URL mẫu:** /admin/reviews/68805fa14d273e6649becfb1/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 270.00ms

- P50 (median): 270.00ms

- P90: 270.00ms

- P95: 270.00ms

- P99: 270.00ms

- Min: 270ms

- Max: 270ms

**Status codes:** 200 (1)

---

### 643. GET /admin/reviews/:idf914d273e6649becfa9

**URL mẫu:** /admin/reviews/68805f914d273e6649becfa9

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 269.00ms

- P50 (median): 269.00ms

- P90: 269.00ms

- P95: 269.00ms

- P99: 269.00ms

- Min: 269ms

- Max: 269ms

**Status codes:** 200 (1)

---

### 644. DELETE /admin/reviews/:idf914d273e6649becfa9

**URL mẫu:** /admin/reviews/68805f914d273e6649becfa9

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 244.00ms

- P50 (median): 244.00ms

- P90: 244.00ms

- P95: 244.00ms

- P99: 244.00ms

- Min: 244ms

- Max: 244ms

**Status codes:** 200 (1)

---

### 645. GET /admin/reviews/:idfa14d273e6649becfb1

**URL mẫu:** /admin/reviews/68805fa14d273e6649becfb1

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 245.00ms

- P50 (median): 245.00ms

- P90: 245.00ms

- P95: 245.00ms

- P99: 245.00ms

- Min: 245ms

- Max: 245ms

**Status codes:** 200 (1)

---

### 646. POST /admin/reviews/:idfa14d273e6649becfb1/reply

**URL mẫu:** /admin/reviews/68805fa14d273e6649becfb1/reply

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 216.00ms

- P50 (median): 216.00ms

- P90: 216.00ms

- P95: 216.00ms

- P99: 216.00ms

- Min: 216ms

- Max: 216ms

**Status codes:** 200 (1)

---

### 647. GET /admin/reviews/:idf754d273e6649becf9f

**URL mẫu:** /admin/reviews/68805f754d273e6649becf9f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 237.00ms

- P50 (median): 237.00ms

- P90: 237.00ms

- P95: 237.00ms

- P99: 237.00ms

- Min: 237ms

- Max: 237ms

**Status codes:** 200 (1)

---

### 648. POST /admin/reviews/:idf264d273e6649becf93/update-status

**URL mẫu:** /admin/reviews/68805f264d273e6649becf93/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 225.00ms

- P50 (median): 225.00ms

- P90: 225.00ms

- P95: 225.00ms

- P99: 225.00ms

- Min: 225ms

- Max: 225ms

**Status codes:** 200 (1)

---

### 649. POST /admin/reviews/:idf754d273e6649becf9f/update-status

**URL mẫu:** /admin/reviews/68805f754d273e6649becf9f/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 279.00ms

- P50 (median): 279.00ms

- P90: 279.00ms

- P95: 279.00ms

- P99: 279.00ms

- Min: 279ms

- Max: 279ms

**Status codes:** 200 (1)

---

### 650. POST /admin/coupons/:idfbe1b51dca0e02a8850a6/edit

**URL mẫu:** /admin/coupons/687fbe1b51dca0e02a8850a6/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 152.00ms

- P50 (median): 152.00ms

- P90: 152.00ms

- P95: 152.00ms

- P99: 152.00ms

- Min: 152ms

- Max: 152ms

**Status codes:** 302 (1)

---

### 651. DELETE /admin/coupons/:idfbe1b51dca0e02a8850a6

**URL mẫu:** /admin/coupons/687fbe1b51dca0e02a8850a6

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 154.00ms

- P50 (median): 154.00ms

- P90: 154.00ms

- P95: 154.00ms

- P99: 154.00ms

- Min: 154ms

- Max: 154ms

**Status codes:** 200 (1)

---

### 652. DELETE /admin/contacts/:idc7b09cbc283ebdedc63de

**URL mẫu:** /admin/contacts/687c7b09cbc283ebdedc63de

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 147.00ms

- P50 (median): 147.00ms

- P90: 147.00ms

- P95: 147.00ms

- P99: 147.00ms

- Min: 147ms

- Max: 147ms

**Status codes:** 200 (1)

---

### 653. PUT /admin/contacts/:idf56c2b3d86bc8dd549051/status

**URL mẫu:** /admin/contacts/687f56c2b3d86bc8dd549051/status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 170.00ms

- P50 (median): 170.00ms

- P90: 170.00ms

- P95: 170.00ms

- P99: 170.00ms

- Min: 170ms

- Max: 170ms

**Status codes:** 200 (1)

---

### 654. GET /admin/contacts/:ide23d072c706790ff78773/data

**URL mẫu:** /admin/contacts/687e23d072c706790ff78773/data

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 144.00ms

- P50 (median): 144.00ms

- P90: 144.00ms

- P95: 144.00ms

- P99: 144.00ms

- Min: 144ms

- Max: 144ms

**Status codes:** 200 (1)

---

### 655. PUT /admin/contacts/:ideeab76a7f185b6a35/status

**URL mẫu:** /admin/contacts/6880833eeab76a7f185b6a35/status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 146.00ms

- P50 (median): 146.00ms

- P90: 146.00ms

- P95: 146.00ms

- P99: 146.00ms

- Min: 146ms

- Max: 146ms

**Status codes:** 200 (1)

---

### 656. POST /admin/contacts/:ideeab76a7f185b6a35/reply

**URL mẫu:** /admin/contacts/6880833eeab76a7f185b6a35/reply

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 3568.00ms

- P50 (median): 3568.00ms

- P90: 3568.00ms

- P95: 3568.00ms

- P99: 3568.00ms

- Min: 3568ms

- Max: 3568ms

**Status codes:** 200 (1)

---

### 657. PUT /admin/contacts/:idfeab76a7f185b6a2e/status

**URL mẫu:** /admin/contacts/6880831feab76a7f185b6a2e/status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 148.00ms

- P50 (median): 148.00ms

- P90: 148.00ms

- P95: 148.00ms

- P99: 148.00ms

- Min: 148ms

- Max: 148ms

**Status codes:** 200 (1)

---

### 658. DELETE /admin/contacts/:idc76b70a0149ba75322ad2

**URL mẫu:** /admin/contacts/687c76b70a0149ba75322ad2

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 146.00ms

- P50 (median): 146.00ms

- P90: 146.00ms

- P95: 146.00ms

- P99: 146.00ms

- Min: 146ms

- Max: 146ms

**Status codes:** 200 (1)

---

### 659. GET /services/:idb065e454e62e6b004b2a9

**URL mẫu:** /services/687b065e454e62e6b004b2a9

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 144.00ms

- P50 (median): 144.00ms

- P90: 144.00ms

- P95: 144.00ms

- P99: 144.00ms

- Min: 144ms

- Max: 144ms

**Status codes:** 200 (1)

---

### 660. GET /admin/services/:idcd4fd61675c5e6980a/edit

**URL mẫu:** /admin/services/688087cd4fd61675c5e6980a/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 165.00ms

- P50 (median): 165.00ms

- P90: 165.00ms

- P95: 165.00ms

- P99: 165.00ms

- Min: 165ms

- Max: 165ms

**Status codes:** 200 (1)

---

### 661. POST /admin/services/:idcd4fd61675c5e6980a/edit

**URL mẫu:** /admin/services/688087cd4fd61675c5e6980a/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 167.00ms

- P50 (median): 167.00ms

- P90: 167.00ms

- P95: 167.00ms

- P99: 167.00ms

- Min: 167ms

- Max: 167ms

**Status codes:** 302 (1)

---

### 662. DELETE /admin/services/:idcd4fd61675c5e6980a

**URL mẫu:** /admin/services/688087cd4fd61675c5e6980a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 151.00ms

- P50 (median): 151.00ms

- P90: 151.00ms

- P95: 151.00ms

- P99: 151.00ms

- Min: 151ms

- Max: 151ms

**Status codes:** 200 (1)

---

### 663. GET /admin/news/edit/:idb3d4fd61675c5e69845

**URL mẫu:** /admin/news/edit/68808b3d4fd61675c5e69845

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 213.00ms

- P50 (median): 213.00ms

- P90: 213.00ms

- P95: 213.00ms

- P99: 213.00ms

- Min: 213ms

- Max: 213ms

**Status codes:** 200 (1)

---

### 664. GET /admin/news/detail/:idd84fd61675c5e6983a

**URL mẫu:** /admin/news/detail/688089d84fd61675c5e6983a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 181.00ms

- P50 (median): 181.00ms

- P90: 181.00ms

- P95: 181.00ms

- P99: 181.00ms

- Min: 181ms

- Max: 181ms

**Status codes:** 200 (1)

---

### 665. GET /admin/news/edit/:idd84fd61675c5e6983a

**URL mẫu:** /admin/news/edit/688089d84fd61675c5e6983a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 205.00ms

- P50 (median): 205.00ms

- P90: 205.00ms

- P95: 205.00ms

- P99: 205.00ms

- Min: 205ms

- Max: 205ms

**Status codes:** 200 (1)

---

### 666. DELETE /admin/accounts/:ida6f91993034a0aac8e8c

**URL mẫu:** /admin/accounts/6880a6f91993034a0aac8e8c

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 254.00ms

- P50 (median): 254.00ms

- P90: 254.00ms

- P95: 254.00ms

- P99: 254.00ms

- Min: 254ms

- Max: 254ms

**Status codes:** 200 (1)

---

### 667. DELETE /admin/accounts/:idbf4d273e6649becf02

**URL mẫu:** /admin/accounts/688050bf4d273e6649becf02

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 232.00ms

- P50 (median): 232.00ms

- P90: 232.00ms

- P95: 232.00ms

- P99: 232.00ms

- Min: 232ms

- Max: 232ms

**Status codes:** 200 (1)

---

### 668. DELETE /admin/accounts/:ida92dfb401b9e8d162f63

**URL mẫu:** /admin/accounts/6880a92dfb401b9e8d162f63

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 269.00ms

- P50 (median): 269.00ms

- P90: 269.00ms

- P95: 269.00ms

- P99: 269.00ms

- Min: 269ms

- Max: 269ms

**Status codes:** 200 (1)

---

### 669. POST /admin/bookings/:idd148c0a45f7cb056465a/approve

**URL mẫu:** /admin/bookings/6880d148c0a45f7cb056465a/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 246.00ms

- P50 (median): 246.00ms

- P90: 246.00ms

- P95: 246.00ms

- P99: 246.00ms

- Min: 246ms

- Max: 246ms

**Status codes:** 200 (1)

---

### 670. POST /admin/bookings/:idfd61675c5e697fe/reject

**URL mẫu:** /admin/bookings/688087724fd61675c5e697fe/reject

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 261.00ms

- P50 (median): 261.00ms

- P90: 261.00ms

- P95: 261.00ms

- P99: 261.00ms

- Min: 261ms

- Max: 261ms

**Status codes:** 200 (1)

---

### 671. POST /admin/accounts/:idcf13c0a45f7cb0564636/edit

**URL mẫu:** /admin/accounts/6880cf13c0a45f7cb0564636/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 651.00ms

- P50 (median): 651.00ms

- P90: 651.00ms

- P95: 651.00ms

- P99: 651.00ms

- Min: 651ms

- Max: 651ms

**Status codes:** 200 (1)

---

### 672. GET /admin/orders/:idd051c0a45f7cb0564644/download-invoice

**URL mẫu:** /admin/orders/6880d051c0a45f7cb0564644/download-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 621.00ms

- P50 (median): 621.00ms

- P90: 621.00ms

- P95: 621.00ms

- P99: 621.00ms

- Min: 621ms

- Max: 621ms

**Status codes:** 200 (1)

---

### 673. GET /admin/orders/:idd051c0a45f7cb0564644/print

**URL mẫu:** /admin/orders/6880d051c0a45f7cb0564644/print

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 84.00ms

- P50 (median): 84.00ms

- P90: 84.00ms

- P95: 84.00ms

- P99: 84.00ms

- Min: 84ms

- Max: 84ms

**Status codes:** 404 (1)

---

### 674. GET /payment-success/:ide9ddb2b696d6734

**URL mẫu:** /payment-success/688109046e9ddb2b696d6734

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 174.00ms

- P50 (median): 174.00ms

- P90: 174.00ms

- P95: 174.00ms

- P99: 174.00ms

- Min: 174ms

- Max: 174ms

**Status codes:** 200 (1)

---

### 675. POST /admin/orders/:ide9ddb2b696d6734/resend-invoice

**URL mẫu:** /admin/orders/688109046e9ddb2b696d6734/resend-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 4836.00ms

- P50 (median): 4836.00ms

- P90: 4836.00ms

- P95: 4836.00ms

- P99: 4836.00ms

- Min: 4836ms

- Max: 4836ms

**Status codes:** 200 (1)

---

### 676. POST /admin/bookings/:idcddaa5f15e8932f/approve

**URL mẫu:** /admin/bookings/688113098cddaa5f15e8932f/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 152.00ms

- P50 (median): 152.00ms

- P90: 152.00ms

- P95: 152.00ms

- P99: 152.00ms

- Min: 152ms

- Max: 152ms

**Status codes:** 200 (1)

---

### 677. POST /admin/bookings/:idcddaa5f15e89348/approve

**URL mẫu:** /admin/bookings/688113548cddaa5f15e89348/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 2855.00ms

- P50 (median): 2855.00ms

- P90: 2855.00ms

- P95: 2855.00ms

- P99: 2855.00ms

- Min: 2855ms

- Max: 2855ms

**Status codes:** 200 (1)

---

### 678. POST /admin/bookings/:idd88cddaa5f15e89324/approve

**URL mẫu:** /admin/bookings/688111d88cddaa5f15e89324/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 3588.00ms

- P50 (median): 3588.00ms

- P90: 3588.00ms

- P95: 3588.00ms

- P99: 3588.00ms

- Min: 3588ms

- Max: 3588ms

**Status codes:** 200 (1)

---

### 679. POST /admin/bookings/:idbe8cddaa5f15e8931c/reject

**URL mẫu:** /admin/bookings/688111be8cddaa5f15e8931c/reject

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 3393.00ms

- P50 (median): 3393.00ms

- P90: 3393.00ms

- P95: 3393.00ms

- P99: 3393.00ms

- Min: 3393ms

- Max: 3393ms

**Status codes:** 200 (1)

---

### 680. POST /admin/bookings/:idcd54da1571dbcf3227e/approve

**URL mẫu:** /admin/bookings/68811cd54da1571dbcf3227e/approve

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 2823.00ms

- P50 (median): 2823.00ms

- P90: 2823.00ms

- P95: 2823.00ms

- P99: 2823.00ms

- Min: 2823ms

- Max: 2823ms

**Status codes:** 200 (1)

---

### 681. POST /admin/bookings/:idba14da1571dbcf32270/reject

**URL mẫu:** /admin/bookings/68811ba14da1571dbcf32270/reject

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 2843.00ms

- P50 (median): 2843.00ms

- P90: 2843.00ms

- P95: 2843.00ms

- P99: 2843.00ms

- Min: 2843ms

- Max: 2843ms

**Status codes:** 200 (1)

---

### 682. DELETE /admin/bookings/:idfd61675c5e697fe

**URL mẫu:** /admin/bookings/688087724fd61675c5e697fe

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 2841.00ms

- P50 (median): 2841.00ms

- P90: 2841.00ms

- P95: 2841.00ms

- P99: 2841.00ms

- Min: 2841ms

- Max: 2841ms

**Status codes:** 200 (1)

---

### 683. GET /auth/orders/:idab6a4fa932c04b18974e

**URL mẫu:** /auth/orders/6881ab6a4fa932c04b18974e

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 232.00ms

- P50 (median): 232.00ms

- P90: 232.00ms

- P95: 232.00ms

- P99: 232.00ms

- Min: 232ms

- Max: 232ms

**Status codes:** 200 (1)

---

### 684. GET /admin/orders/:idab6a4fa932c04b18974e/download-invoice

**URL mẫu:** /admin/orders/6881ab6a4fa932c04b18974e/download-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 893.00ms

- P50 (median): 893.00ms

- P90: 893.00ms

- P95: 893.00ms

- P99: 893.00ms

- Min: 893ms

- Max: 893ms

**Status codes:** 200 (1)

---

### 685. POST /admin/orders/:idd273e6649becf26/update-status

**URL mẫu:** /admin/orders/688056384d273e6649becf26/update-status

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 304.00ms

- P50 (median): 304.00ms

- P90: 304.00ms

- P95: 304.00ms

- P99: 304.00ms

- Min: 304ms

- Max: 304ms

**Status codes:** 200 (1)

---

### 686. GET /payment-success/:idad451c29f85a38f57a5e

**URL mẫu:** /payment-success/6881ad451c29f85a38f57a5e

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 156.00ms

- P50 (median): 156.00ms

- P90: 156.00ms

- P95: 156.00ms

- P99: 156.00ms

- Min: 156ms

- Max: 156ms

**Status codes:** 200 (1)

---

### 687. GET /payment-success/:idafc8d3f493598e20a262

**URL mẫu:** /payment-success/6881afc8d3f493598e20a262

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 189.00ms

- P50 (median): 189.00ms

- P90: 189.00ms

- P95: 189.00ms

- P99: 189.00ms

- Min: 189ms

- Max: 189ms

**Status codes:** 200 (1)

---

### 688. GET /auth/orders/:idb07dd3f493598e20a26f

**URL mẫu:** /auth/orders/6881b07dd3f493598e20a26f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 158.00ms

- P50 (median): 158.00ms

- P90: 158.00ms

- P95: 158.00ms

- P99: 158.00ms

- Min: 158ms

- Max: 158ms

**Status codes:** 200 (1)

---

### 689. GET /payment-success/:idb59f64b3ffd5187f20d8

**URL mẫu:** /payment-success/6881b59f64b3ffd5187f20d8

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 194.00ms

- P50 (median): 194.00ms

- P90: 194.00ms

- P95: 194.00ms

- P99: 194.00ms

- Min: 194ms

- Max: 194ms

**Status codes:** 200 (1)

---

### 690. GET /admin/orders/:idb5bb64b3ffd5187f20e5/download-invoice

**URL mẫu:** /admin/orders/6881b5bb64b3ffd5187f20e5/download-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 683.00ms

- P50 (median): 683.00ms

- P90: 683.00ms

- P95: 683.00ms

- P99: 683.00ms

- Min: 683ms

- Max: 683ms

**Status codes:** 200 (1)

---

### 691. POST /admin/orders/:idb5bb64b3ffd5187f20e5/resend-invoice

**URL mẫu:** /admin/orders/6881b5bb64b3ffd5187f20e5/resend-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 3327.00ms

- P50 (median): 3327.00ms

- P90: 3327.00ms

- P95: 3327.00ms

- P99: 3327.00ms

- Min: 3327ms

- Max: 3327ms

**Status codes:** 200 (1)

---

### 692. GET /payment-success/:idb96d9063c5f0157d31fd

**URL mẫu:** /payment-success/6881b96d9063c5f0157d31fd

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 160.00ms

- P50 (median): 160.00ms

- P90: 160.00ms

- P95: 160.00ms

- P99: 160.00ms

- Min: 160ms

- Max: 160ms

**Status codes:** 200 (1)

---

### 693. GET /products/:idb3ac02cbd695d9cc1b4

**URL mẫu:** /products/68822b3ac02cbd695d9cc1b4

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 387.00ms

- P50 (median): 387.00ms

- P90: 387.00ms

- P95: 387.00ms

- P99: 387.00ms

- Min: 387ms

- Max: 387ms

**Status codes:** 200 (1)

---

### 694. GET /admin/edit-product/:idcc0aea3f2e362acf1ae5

**URL mẫu:** /admin/edit-product/6880cc0aea3f2e362acf1ae5?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 191.00ms

- P50 (median): 191.00ms

- P90: 191.00ms

- P95: 191.00ms

- P99: 191.00ms

- Min: 191ms

- Max: 191ms

**Status codes:** 200 (1)

---

### 695. GET /products/:idcc0aea3f2e362acf1ae5

**URL mẫu:** /products/6880cc0aea3f2e362acf1ae5

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 347.00ms

- P50 (median): 347.00ms

- P90: 347.00ms

- P95: 347.00ms

- P99: 347.00ms

- Min: 347ms

- Max: 347ms

**Status codes:** 200 (1)

---

### 696. GET /products/:idb5a385f69907da1040ff4c

**URL mẫu:** /products/68b5a385f69907da1040ff4c

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 329.00ms

- P50 (median): 329.00ms

- P90: 329.00ms

- P95: 329.00ms

- P99: 329.00ms

- Min: 329ms

- Max: 329ms

**Status codes:** 200 (1)

---

### 697. GET /newsletter

**URL mẫu:** /newsletter

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 7.00ms

- P50 (median): 7.00ms

- P90: 7.00ms

- P95: 7.00ms

- P99: 7.00ms

- Min: 7ms

- Max: 7ms

**Status codes:** 404 (1)

---

### 698. GET /auth/bookings

**URL mẫu:** /auth/bookings

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 70.00ms

- P50 (median): 70.00ms

- P90: 70.00ms

- P95: 70.00ms

- P99: 70.00ms

- Min: 70ms

- Max: 70ms

**Status codes:** 404 (1)

---

### 699. GET /admin/edit-product/:idc588f31a380d3a027036c4

**URL mẫu:** /admin/edit-product/68c588f31a380d3a027036c4?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 191.00ms

- P50 (median): 191.00ms

- P90: 191.00ms

- P95: 191.00ms

- P99: 191.00ms

- Min: 191ms

- Max: 191ms

**Status codes:** 200 (1)

---

### 700. GET /admin/edit-product/:idc588f31a380d3a027036c5

**URL mẫu:** /admin/edit-product/68c588f31a380d3a027036c5?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 177.00ms

- P50 (median): 177.00ms

- P90: 177.00ms

- P95: 177.00ms

- P99: 177.00ms

- Min: 177ms

- Max: 177ms

**Status codes:** 200 (1)

---

### 701. GET /admin/edit-product/:idc588f31a380d3a027036c6

**URL mẫu:** /admin/edit-product/68c588f31a380d3a027036c6?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 459.00ms

- P50 (median): 459.00ms

- P90: 459.00ms

- P95: 459.00ms

- P99: 459.00ms

- Min: 459ms

- Max: 459ms

**Status codes:** 200 (1)

---

### 702. GET /admin/edit-product/:idc588f31a380d3a027036c7

**URL mẫu:** /admin/edit-product/68c588f31a380d3a027036c7?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 180.00ms

- P50 (median): 180.00ms

- P90: 180.00ms

- P95: 180.00ms

- P99: 180.00ms

- Min: 180ms

- Max: 180ms

**Status codes:** 200 (1)

---

### 703. GET /admin/edit-product/:idc588f31a380d3a027036c8

**URL mẫu:** /admin/edit-product/68c588f31a380d3a027036c8?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 182.00ms

- P50 (median): 182.00ms

- P90: 182.00ms

- P95: 182.00ms

- P99: 182.00ms

- Min: 182ms

- Max: 182ms

**Status codes:** 200 (1)

---

### 704. GET /admin/edit-product/:idc588f31a380d3a027036c9

**URL mẫu:** /admin/edit-product/68c588f31a380d3a027036c9?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 180.00ms

- P50 (median): 180.00ms

- P90: 180.00ms

- P95: 180.00ms

- P99: 180.00ms

- Min: 180ms

- Max: 180ms

**Status codes:** 200 (1)

---

### 705. GET /admin/edit-product/:idc588f31a380d3a027036ca

**URL mẫu:** /admin/edit-product/68c588f31a380d3a027036ca?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 179.00ms

- P50 (median): 179.00ms

- P90: 179.00ms

- P95: 179.00ms

- P99: 179.00ms

- Min: 179ms

- Max: 179ms

**Status codes:** 200 (1)

---

### 706. GET /admin/edit-product/:idc588f31a380d3a027036c2

**URL mẫu:** /admin/edit-product/68c588f31a380d3a027036c2?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 182.00ms

- P50 (median): 182.00ms

- P90: 182.00ms

- P95: 182.00ms

- P99: 182.00ms

- Min: 182ms

- Max: 182ms

**Status codes:** 200 (1)

---

### 707. GET /admin/edit-product/:idc588f31a380d3a027036c3

**URL mẫu:** /admin/edit-product/68c588f31a380d3a027036c3?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 175.00ms

- P50 (median): 175.00ms

- P90: 175.00ms

- P95: 175.00ms

- P99: 175.00ms

- Min: 175ms

- Max: 175ms

**Status codes:** 200 (1)

---

### 708. GET /admin/edit-product/:idc58b274a8c08dc0df23894

**URL mẫu:** /admin/edit-product/68c58b274a8c08dc0df23894?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 187.00ms

- P50 (median): 187.00ms

- P90: 187.00ms

- P95: 187.00ms

- P99: 187.00ms

- Min: 187ms

- Max: 187ms

**Status codes:** 200 (1)

---

### 709. GET /admin/edit-product/:idc58b274a8c08dc0df23895

**URL mẫu:** /admin/edit-product/68c58b274a8c08dc0df23895?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 186.00ms

- P50 (median): 186.00ms

- P90: 186.00ms

- P95: 186.00ms

- P99: 186.00ms

- Min: 186ms

- Max: 186ms

**Status codes:** 200 (1)

---

### 710. GET /admin/edit-product/:idc58b274a8c08dc0df23896

**URL mẫu:** /admin/edit-product/68c58b274a8c08dc0df23896?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 276.00ms

- P50 (median): 276.00ms

- P90: 276.00ms

- P95: 276.00ms

- P99: 276.00ms

- Min: 276ms

- Max: 276ms

**Status codes:** 200 (1)

---

### 711. GET /admin/edit-product/:idc58b274a8c08dc0df23898

**URL mẫu:** /admin/edit-product/68c58b274a8c08dc0df23898?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 183.00ms

- P50 (median): 183.00ms

- P90: 183.00ms

- P95: 183.00ms

- P99: 183.00ms

- Min: 183ms

- Max: 183ms

**Status codes:** 200 (1)

---

### 712. GET /admin/edit-product/:idc58b274a8c08dc0df23899

**URL mẫu:** /admin/edit-product/68c58b274a8c08dc0df23899?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 191.00ms

- P50 (median): 191.00ms

- P90: 191.00ms

- P95: 191.00ms

- P99: 191.00ms

- Min: 191ms

- Max: 191ms

**Status codes:** 200 (1)

---

### 713. GET /admin/edit-product/:idc58b274a8c08dc0df2389a

**URL mẫu:** /admin/edit-product/68c58b274a8c08dc0df2389a?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 177.00ms

- P50 (median): 177.00ms

- P90: 177.00ms

- P95: 177.00ms

- P99: 177.00ms

- Min: 177ms

- Max: 177ms

**Status codes:** 200 (1)

---

### 714. GET /admin/edit-product/:idc58b274a8c08dc0df2389b

**URL mẫu:** /admin/edit-product/68c58b274a8c08dc0df2389b?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 183.00ms

- P50 (median): 183.00ms

- P90: 183.00ms

- P95: 183.00ms

- P99: 183.00ms

- Min: 183ms

- Max: 183ms

**Status codes:** 200 (1)

---

### 715. GET /admin/edit-product/:idc58b274a8c08dc0df23893

**URL mẫu:** /admin/edit-product/68c58b274a8c08dc0df23893?edit=true

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 183.00ms

- P50 (median): 183.00ms

- P90: 183.00ms

- P95: 183.00ms

- P99: 183.00ms

- Min: 183ms

- Max: 183ms

**Status codes:** 200 (1)

---

### 716. GET /products/:idc58b274a8c08dc0df23899

**URL mẫu:** /products/68c58b274a8c08dc0df23899

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 314.00ms

- P50 (median): 314.00ms

- P90: 314.00ms

- P95: 314.00ms

- P99: 314.00ms

- Min: 314ms

- Max: 314ms

**Status codes:** 200 (1)

---

### 717. GET /products/:idc58b274a8c08dc0df23898

**URL mẫu:** /products/68c58b274a8c08dc0df23898

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 448.00ms

- P50 (median): 448.00ms

- P90: 448.00ms

- P95: 448.00ms

- P99: 448.00ms

- Min: 448ms

- Max: 448ms

**Status codes:** 200 (1)

---

### 718. GET /admin/orders/:idc5853ff545b1f547ff02a2/download-invoice

**URL mẫu:** /admin/orders/68c5853ff545b1f547ff02a2/download-invoice

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 610.00ms

- P50 (median): 610.00ms

- P90: 610.00ms

- P95: 610.00ms

- P99: 610.00ms

- Min: 610ms

- Max: 610ms

**Status codes:** 200 (1)

---

### 719. GET /services/:idc58b274a8c08dc0df238a1

**URL mẫu:** /services/68c58b274a8c08dc0df238a1

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 193.00ms

- P50 (median): 193.00ms

- P90: 193.00ms

- P95: 193.00ms

- P99: 193.00ms

- Min: 193ms

- Max: 193ms

**Status codes:** 200 (1)

---

### 720. GET /payment-success/:idd11904f4ac4cbcab012309

**URL mẫu:** /payment-success/68d11904f4ac4cbcab012309

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 180.00ms

- P50 (median): 180.00ms

- P90: 180.00ms

- P95: 180.00ms

- P99: 180.00ms

- Min: 180ms

- Max: 180ms

**Status codes:** 200 (1)

---

### 721. GET /admin/coupons/:idd22b4cc159a3190914c173/edit

**URL mẫu:** /admin/coupons/68d22b4cc159a3190914c173/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 191.00ms

- P50 (median): 191.00ms

- P90: 191.00ms

- P95: 191.00ms

- P99: 191.00ms

- Min: 191ms

- Max: 191ms

**Status codes:** 200 (1)

---

### 722. POST /admin/coupons/:idd22b4cc159a3190914c173/edit

**URL mẫu:** /admin/coupons/68d22b4cc159a3190914c173/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 174.00ms

- P50 (median): 174.00ms

- P90: 174.00ms

- P95: 174.00ms

- P99: 174.00ms

- Min: 174ms

- Max: 174ms

**Status codes:** 302 (1)

---

### 723. GET /admin/accounts/:idd22b4dc159a3190914c175/edit

**URL mẫu:** /admin/accounts/68d22b4dc159a3190914c175/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 379.00ms

- P50 (median): 379.00ms

- P90: 379.00ms

- P95: 379.00ms

- P99: 379.00ms

- Min: 379ms

- Max: 379ms

**Status codes:** 200 (1)

---

### 724. POST /admin/accounts/:idd22b4dc159a3190914c175/edit

**URL mẫu:** /admin/accounts/68d22b4dc159a3190914c175/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 488.00ms

- P50 (median): 488.00ms

- P90: 488.00ms

- P95: 488.00ms

- P99: 488.00ms

- Min: 488ms

- Max: 488ms

**Status codes:** 200 (1)

---

### 725. GET /admin/news/edit/:idd22b4cc159a3190914c16b

**URL mẫu:** /admin/news/edit/68d22b4cc159a3190914c16b

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 184.00ms

- P50 (median): 184.00ms

- P90: 184.00ms

- P95: 184.00ms

- P99: 184.00ms

- Min: 184ms

- Max: 184ms

**Status codes:** 200 (1)

---

### 726. GET /products/:idd233c6436fd2743c5779ee

**URL mẫu:** /products/68d233c6436fd2743c5779ee

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 299.00ms

- P50 (median): 299.00ms

- P90: 299.00ms

- P95: 299.00ms

- P99: 299.00ms

- Min: 299ms

- Max: 299ms

**Status codes:** 200 (1)

---

### 727. GET /products/:idd233c6436fd2743c5779f1

**URL mẫu:** /products/68d233c6436fd2743c5779f1

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 381.00ms

- P50 (median): 381.00ms

- P90: 381.00ms

- P95: 381.00ms

- P99: 381.00ms

- Min: 381ms

- Max: 381ms

**Status codes:** 200 (1)

---

### 728. GET /admin/services/:idd22b4cc159a3190914c16f/edit

**URL mẫu:** /admin/services/68d22b4cc159a3190914c16f/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 138.00ms

- P50 (median): 138.00ms

- P90: 138.00ms

- P95: 138.00ms

- P99: 138.00ms

- Min: 138ms

- Max: 138ms

**Status codes:** 200 (1)

---

### 729. POST /admin/services/:idd22b4cc159a3190914c16f/edit

**URL mẫu:** /admin/services/68d22b4cc159a3190914c16f/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 153.00ms

- P50 (median): 153.00ms

- P90: 153.00ms

- P95: 153.00ms

- P99: 153.00ms

- Min: 153ms

- Max: 153ms

**Status codes:** 302 (1)

---

### 730. GET /services/:idd22b4cc159a3190914c16f

**URL mẫu:** /services/68d22b4cc159a3190914c16f

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 104.00ms

- P50 (median): 104.00ms

- P90: 104.00ms

- P95: 104.00ms

- P99: 104.00ms

- Min: 104ms

- Max: 104ms

**Status codes:** 200 (1)

---

### 731. GET /admin/services/:idd22b4cc159a3190914c170/edit

**URL mẫu:** /admin/services/68d22b4cc159a3190914c170/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 141.00ms

- P50 (median): 141.00ms

- P90: 141.00ms

- P95: 141.00ms

- P99: 141.00ms

- Min: 141ms

- Max: 141ms

**Status codes:** 200 (1)

---

### 732. POST /admin/services/:idd22b4cc159a3190914c170/edit

**URL mẫu:** /admin/services/68d22b4cc159a3190914c170/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 163.00ms

- P50 (median): 163.00ms

- P90: 163.00ms

- P95: 163.00ms

- P99: 163.00ms

- Min: 163ms

- Max: 163ms

**Status codes:** 302 (1)

---

### 733. GET /admin/services/:idd22b4cc159a3190914c16e/edit

**URL mẫu:** /admin/services/68d22b4cc159a3190914c16e/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 138.00ms

- P50 (median): 138.00ms

- P90: 138.00ms

- P95: 138.00ms

- P99: 138.00ms

- Min: 138ms

- Max: 138ms

**Status codes:** 200 (1)

---

### 734. POST /admin/services/:idd22b4cc159a3190914c16e/edit

**URL mẫu:** /admin/services/68d22b4cc159a3190914c16e/edit

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 144.00ms

- P50 (median): 144.00ms

- P90: 144.00ms

- P95: 144.00ms

- P99: 144.00ms

- Min: 144ms

- Max: 144ms

**Status codes:** 302 (1)

---

### 735. GET /admin/news/edit/:idd22b4cc159a3190914c16c

**URL mẫu:** /admin/news/edit/68d22b4cc159a3190914c16c

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 194.00ms

- P50 (median): 194.00ms

- P90: 194.00ms

- P95: 194.00ms

- P99: 194.00ms

- Min: 194ms

- Max: 194ms

**Status codes:** 200 (1)

---

### 736. GET /admin/news/edit/:idd22b4cc159a3190914c16a

**URL mẫu:** /admin/news/edit/68d22b4cc159a3190914c16a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 165.00ms

- P50 (median): 165.00ms

- P90: 165.00ms

- P95: 165.00ms

- P99: 165.00ms

- Min: 165ms

- Max: 165ms

**Status codes:** 200 (1)

---

### 737. GET /news/:idd22b4cc159a3190914c16a

**URL mẫu:** /news/68d22b4cc159a3190914c16a

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 155.00ms

- P50 (median): 155.00ms

- P90: 155.00ms

- P95: 155.00ms

- P99: 155.00ms

- Min: 155ms

- Max: 155ms

**Status codes:** 200 (1)

---

### 738. GET /images/staff-1.jpg

**URL mẫu:** /images/staff-1.jpg

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 55.00ms

- P50 (median): 55.00ms

- P90: 55.00ms

- P95: 55.00ms

- P99: 55.00ms

- Min: 55ms

- Max: 55ms

**Status codes:** 200 (1)

---

### 739. GET /services/:idd22b4cc159a3190914c170

**URL mẫu:** /services/68d22b4cc159a3190914c170

**Số lượng requests:** 1

**Thời gian đáp ứng:**

- Trung bình: 167.00ms

- P50 (median): 167.00ms

- P90: 167.00ms

- P95: 167.00ms

- P99: 167.00ms

- Min: 167ms

- Max: 167ms

**Status codes:** 200 (1)

---
