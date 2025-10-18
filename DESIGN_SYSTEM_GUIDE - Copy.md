# Hệ Thống Thiết Kế - Phong Cách Điện - Điện Tử Công Nghiệp (Simple & Performance)

## Tổng Quan
Hệ thống thiết kế mới được tối ưu hóa cho trang web kinh doanh các mặt hàng điện - điện tử công nghiệp, sử dụng phong cách **ĐƠN GIẢN, HIỆU NĂNG CAO và MÀU TRUNG TÍNH** với ưu tiên Tailwind CSS.

## Nguyên Tắc Thiết Kế

### 🎯 **Simple & Minimal**
- Loại bỏ tất cả hiệu ứng phức tạp không cần thiết
- Tập trung vào tính dễ đọc và dễ sử dụng
- Bố cục khoa học, logic, không rối mắt

### ⚡ **Performance First**
- Sử dụng Tailwind CSS tối đa
- CSS tùy chỉnh tối thiểu
- Animations đơn giản, mượt mà (150ms)
- Tối ưu hóa hiệu năng render

### 🎨 **Neutral Colors**
- Màu sắc trung tính, không quá nổi bật
- Phù hợp với web kỹ thuật chuyên nghiệp
- Độ tương phản vừa phải, dễ đọc

## Bảng Màu (Trung Tính)

### Màu Chính (Secondary - Trung Tính)
- **Secondary 50-900**: Xám trung tính (#f8fafc → #0f172a)
- **Secondary 600**: Màu chính (#475569) - Sử dụng cho buttons, links
- **Secondary 700**: Màu đậm (#334155) - Sử dụng cho backgrounds
- **Secondary 800**: Màu heading (#1e293b)

### Màu Trạng Thái (Nhẹ Nhàng)
- **Success 500**: Xanh lá nhẹ (#22c55e) - Thành công
- **Danger 500**: Đỏ nhẹ (#ef4444) - Lỗi, cảnh báo
- **Accent 500**: Cam nhẹ (#f97316) - Rating, highlights

### Màu Primary (Hạn Chế Sử Dụng)
- **Primary 500**: Xanh dương (#3b82f6) - Chỉ dùng cho focus states quan trọng

## Typography

### Font Families
- **Inter**: Font chính cho headings (400, 500, 600, 700)
- **Roboto**: Font phụ cho body text (400, 500)

### Font Weights (Tối Giản)
- **400**: Regular (mặc định)
- **500**: Medium (labels, buttons)
- **600**: Semi-bold (headings)
- **700**: Bold (titles chính)

## Border Radius

### Các Loại Border Radius (Đơn Giản)
- **rounded**: 4px - Cho small elements
- **rounded-md**: 6px - Cho input fields, buttons
- **rounded-lg**: 8px - Cho cards và containers

## Shadows & Effects (Tối Thiểu)

### Hệ Thống Shadow
- **shadow-sm**: Shadow nhẹ cho cards
- **shadow**: Shadow cơ bản (hiếm khi dùng)

### Transitions
- **duration-150**: 150ms - Tất cả interactions
- **transition-colors**: Chỉ transition màu sắc

## Components

### Section Header (Simple)
```ejs
<%- include('partials/section-header', {
  icon: 'ri-cpu-line',
  title: 'Tiêu đề',
  description: 'Mô tả ngắn gọn'
}) %>
```

**Đặc điểm:**
- Icon nhỏ gọn (w-12 h-12)
- Background màu trung tính (secondary-100)
- Không có separator
- Spacing tối giản

### Product Card (Simple)
```ejs
<%- include('partials/product-card', {
  product: product,
  favorites: favorites
}) %>
```

**Đặc điểm:**
- Border đơn giản, không shadow
- Badges nhỏ gọn
- Action buttons nhỏ (w-7 h-7)
- Hover effect nhẹ nhàng
- Không có transform effects

### Form Components (Simple)
```ejs
<%- include('partials/form-components', {
  type: 'text',
  name: 'username',
  label: 'Tên đăng nhập',
  required: true
}) %>
```

**Đặc điểm:**
- Focus ring nhỏ (ring-1)
- Padding nhỏ gọn (px-3 py-2)
- Border radius nhất quán
- Transition đơn giản

## Icon System

### Remix Icons (ri-*)
- **ri-cpu-line**: Icon chính cho technical content
- **ri-plug-line**: Icon cho electrical products
- **ri-tools-line**: Icon cho industrial services
- **ri-settings-line**: Icon cho configuration

## Responsive Design

### Breakpoints
- **sm**: 640px+
- **md**: 768px+
- **lg**: 1024px+
- **xl**: 1280px+

### Grid System
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- Content -->
</div>
```

## Animation & Transitions (Tối Thiểu)

### Duration Classes
- **duration-150**: 150ms - Tất cả interactions

### Transform Classes (Hạn Chế)
- **hover:border-secondary-300**: Chỉ thay đổi border color
- **transition-colors**: Chỉ transition màu sắc

## Best Practices

### 1. **Performance First**
- Sử dụng utility classes của Tailwind
- Chỉ viết CSS khi không thể thực hiện với Tailwind
- Animations tối thiểu (150ms)

### 2. **Simple & Clean**
- Tránh gradients, shadows phức tạp
- Sử dụng solid colors trung tính
- Border radius nhất quán
- Spacing nhỏ gọn

### 3. **Neutral Colors**
- Ưu tiên secondary colors
- Hạn chế primary colors
- Success/Danger chỉ dùng cho trạng thái
- Độ tương phản vừa phải

### 4. **Consistent Spacing**
- Sử dụng spacing scale: 1, 1.5, 2, 3, 4, 6, 8, 12
- Ví dụ: `p-3`, `m-2`, `gap-2`

### 5. **No Complex Effects**
- Không sử dụng `transform`, `scale`, `translate`
- Không sử dụng `backdrop-blur`
- Không sử dụng `gradient-to-r`
- Không sử dụng `shadow-lg`, `shadow-xl`

## Examples

### Button Styles (Simple)
```html
<!-- Primary Button -->
<button class="bg-secondary-700 hover:bg-secondary-800 text-white px-4 py-2 rounded-md font-medium transition-colors duration-150">
  Click me
</button>

<!-- Secondary Button -->
<button class="bg-secondary-100 hover:bg-secondary-200 text-secondary-800 px-4 py-2 rounded-md font-medium transition-colors duration-150 border border-secondary-300">
  Secondary
</button>
```

### Card Styles (Simple)
```html
<div class="bg-white rounded-md border border-secondary-200 hover:border-secondary-300 transition-colors duration-150 p-4">
  <h3 class="text-lg font-medium text-secondary-800 mb-3 font-inter">Card Title</h3>
  <p class="text-secondary-600 font-roboto text-sm">Card content goes here...</p>
</div>
```

### Form Styles (Simple)
```html
<div class="space-y-3">
  <label class="block text-sm font-medium text-secondary-700 font-inter">
    Email
  </label>
  <input type="email" class="w-full px-3 py-2 border border-secondary-300 rounded-md focus:ring-1 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-150">
</div>
```

## Migration Guide

### Từ Phong Cách Cũ
1. Thay `primary-*` → `secondary-*` (hạn chế sử dụng primary)
2. Thay `blue-*` → `secondary-*`
3. Thay `rounded-lg` → `rounded-md`
4. Thay `shadow-lg` → `shadow-sm` hoặc bỏ shadow
5. Thay `duration-300` → `duration-150`
6. Thay `ring-2` → `ring-1`

### Loại Bỏ Hoàn Toàn
- `gradient-to-r`, `transform`, `hover:scale-110`
- `shadow-tech`, `shadow-tech-lg`, `shadow-tech-xl`
- `backdrop-blur`, `border-opacity`
- `hover:-translate-y-2`, `hover:scale-105`

### Cập Nhật Font Classes
- Thêm `font-inter` cho headings
- Thêm `font-roboto` cho body text
- Bỏ `font-mono` (không cần thiết)

## Performance Optimizations

### CSS Optimizations
- Giảm font weights từ 8 xuống 4
- Giảm scrollbar width từ 6px xuống 4px
- Giảm animation duration từ 200ms xuống 150ms
- Giảm focus outline từ 2px xuống 1px

### Animation Optimizations
- Chỉ sử dụng `transition-colors`
- Không sử dụng `transform` animations
- Duration cố định 150ms
- Easing đơn giản (ease-out)

## Maintenance

### Regular Updates
- Kiểm tra và cập nhật Tailwind CSS version
- Review color accessibility
- Optimize animation performance
- Update icon library khi cần

### Testing
- Test performance với Lighthouse
- Kiểm tra accessibility với screen readers
- Test trên các thiết bị khác nhau
- Verify responsive behavior

## Kết Luận

Phong cách thiết kế mới tập trung vào:
- **Simple & Minimal**: Giao diện đơn giản, không rối mắt
- **Performance**: Tối ưu hóa hiệu năng render
- **Neutral Colors**: Màu sắc trung tính, chuyên nghiệp
- **Technical**: Phù hợp với lĩnh vực điện - điện tử
- **Maintainable**: Dễ bảo trì và mở rộng
