const { execSync } = require('child_process');
const path = require('path');

console.log('🚀 Bắt đầu setup database và dự án...\n');

try {
    // Bước 1: Thiết lập thư mục upload
    console.log('📁 Bước 1: Thiết lập thư mục upload...');
    execSync('node scripts/setup-upload-dirs.js', { stdio: 'inherit' });
    console.log('✅ Hoàn thành thiết lập thư mục upload\n');
    
    // Bước 2: Seed database
    console.log('🌱 Bước 2: Seed database...');
    execSync('node scripts/seed-database.js', { stdio: 'inherit' });
    console.log('✅ Hoàn thành seed database\n');
    
    // Bước 3: Tạo tài khoản admin và user
    console.log('👥 Bước 3: Tạo tài khoản admin và user...');
    execSync('node scripts/create-admin-user.js', { stdio: 'inherit' });
    console.log('✅ Hoàn thành tạo tài khoản\n');
    
    console.log('🎉 Setup hoàn thành! Dự án đã sẵn sàng để chạy.');
    console.log('\n📋 Hướng dẫn tiếp theo:');
    console.log('   1. Chạy lệnh: npm start');
    console.log('   2. Truy cập: http://localhost:3000');
    console.log('   3. Đăng nhập admin với:');
    console.log('      Email: admin@cabletalks.com');
    console.log('      Password: Admin@123');
    console.log('   4. Đăng nhập user với:');
    console.log('      Email: user@cabletalks.com');
    console.log('      Password: User@123');
    
} catch (error) {
    console.error('❌ Lỗi trong quá trình setup:', error.message);
    process.exit(1);
}
