# Tailwind CSS Setup Guide

## Cấu hình hiện tại

Hệ thống đã được chuyển đổi từ Tailwind CDN sang Tailwind build local để tối ưu performance và consistency.

## Cấu trúc thư mục

```
├── src/
│   └── input.css          # File CSS input chính
├── public/
│   └── css/
│       └── output.css     # File CSS build (tự động tạo)
├── tailwind.config.js     # Cấu hình Tailwind
├── postcss.config.js      # Cấu hình PostCSS
└── package.json           # Scripts và dependencies
```

## Scripts có sẵn

### Development
```bash
# Chạy server với auto-reload CSS
npm run dev

# Chỉ build CSS với watch mode
npm run dev:css

# Build CSS một lần cho production
npm run build-css-prod
```

### Production
```bash
# Build CSS minified cho production
npm run build-css-prod

# Chạy server production
npm run start-server
```

## Custom Components

File `src/input.css` đã được cấu hình với các custom components:

### Buttons
- `.btn-primary` - Nút chính (xanh dương)
- `.btn-secondary` - Nút phụ (xám)
- `.btn-success` - Nút thành công (xanh lá)
- `.btn-danger` - Nút nguy hiểm (đỏ)
- `.btn-warning` - Nút cảnh báo (cam)

### Cards
- `.card` - Card cơ bản
- `.card-header` - Header của card

### Forms
- `.form-input` - Input field
- `.form-label` - Label
- `.form-error` - Error message

### Navigation
- `.nav-link` - Link navigation
- `.nav-link.active` - Link active

### Badges
- `.badge-success` - Badge thành công
- `.badge-warning` - Badge cảnh báo
- `.badge-danger` - Badge nguy hiểm
- `.badge-info` - Badge thông tin
- `.badge-gray` - Badge xám

## Cấu hình màu sắc

Tailwind config đã được tùy chỉnh với bảng màu phù hợp cho ngành điện:

- **Primary**: Xanh dương kỹ thuật (#3b82f6)
- **Secondary**: Xám kỹ thuật (#64748b)
- **Accent**: Cam cảnh báo (#f97316)
- **Success**: Xanh lá thành công (#22c55e)
- **Danger**: Đỏ nguy hiểm (#ef4444)

## Lợi ích của việc chuyển đổi

### Trước (CDN)
- ❌ Phụ thuộc vào internet
- ❌ Load chậm
- ❌ Không tùy chỉnh được
- ❌ Có thể bị conflict

### Sau (Build local)
- ✅ Hoạt động offline
- ✅ Load nhanh hơn
- ✅ Tùy chỉnh được hoàn toàn
- ✅ Consistent
- ✅ Minified cho production
- ✅ Tree-shaking (chỉ include CSS cần thiết)

## Workflow Development

1. **Khi bắt đầu development:**
   ```bash
   npm run dev
   ```
   Sẽ chạy cả CSS watch và server

2. **Khi thay đổi CSS:**
   - File `src/input.css` sẽ tự động rebuild
   - Browser sẽ auto-reload

3. **Khi deploy production:**
   ```bash
   npm run build-css-prod
   npm run start-server
   ```

## Troubleshooting

### CSS không update
- Kiểm tra file `public/css/output.css` có tồn tại không
- Chạy `npm run build-css-prod` để rebuild

### Lỗi build
- Kiểm tra syntax trong `src/input.css`
- Kiểm tra `tailwind.config.js` có đúng không

### Performance issues
- Đảm bảo đang dùng `output.css` build local
- Không dùng CDN nữa
