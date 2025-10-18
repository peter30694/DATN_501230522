const fs = require('fs');
const path = require('path');

// Danh sách các thư mục cần tạo
const uploadDirs = [
    'public/uploads',
    'public/uploads/products',
    'public/uploads/services',
    'public/uploads/news',
    'public/uploads/avatars',
    'public/uploads/temp'
];

function createUploadDirectories() {
    console.log('📁 Thiết lập thư mục upload...');
    
    uploadDirs.forEach(dir => {
        const fullPath = path.join(__dirname, '..', dir);
        
        if (!fs.existsSync(fullPath)) {
            try {
                fs.mkdirSync(fullPath, { recursive: true });
                console.log(`✅ Đã tạo thư mục: ${dir}`);
            } catch (error) {
                console.error(`❌ Lỗi khi tạo thư mục ${dir}:`, error.message);
            }
        } else {
            console.log(`ℹ️  Thư mục đã tồn tại: ${dir}`);
        }
    });
    
    console.log('🎉 Hoàn thành thiết lập thư mục upload!');
}

createUploadDirectories();
