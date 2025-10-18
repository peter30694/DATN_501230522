const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/user-mongoose');

async function createUser({ email, password, firstName, lastName, role = 'user', phone = '', address = '' }) {
    try {
        // Kiểm tra user đã tồn tại chưa
        const existing = await User.findOne({ email });
        if (existing) {
            console.log(`ℹ️  User đã tồn tại: ${email} (role=${existing.role})`);
            return existing;
        }

        // Tạo user mới
        const user = new User({
            email,
            password,
            firstName,
            lastName,
            role,
            phone,
            address,
            isVerified: true,
            status: 'active'
        });

        await user.save();
        console.log(`✅ Đã tạo user: ${email} (role=${role})`);
        return user;
    } catch (error) {
        console.error(`❌ Lỗi khi tạo user ${email}:`, error.message);
        throw error;
    }
}

async function main() {
    try {
        // Kiểm tra biến môi trường
        if (!process.env.MONGODB_URI) {
            throw new Error('Thiếu biến môi trường MONGODB_URI');
        }

        // Kết nối MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('✅ Connected to MongoDB');

        // Tài khoản admin
        const adminInfo = {
            email: process.env.ADMIN_EMAIL || 'admin@cabletalks.com',
            password: process.env.ADMIN_PASSWORD || 'Admin@123',
            firstName: 'Admin',
            lastName: 'CableTalks',
            role: 'admin',
            phone: '0123456789',
            address: '123 Đường Láng, Hà Nội'
        };

        // Tài khoản user
        const userInfo = {
            email: process.env.USER_EMAIL || 'user@cabletalks.com',
            password: process.env.USER_PASSWORD || 'User@123',
            firstName: 'Guest',
            lastName: 'User',
            role: 'user',
            phone: '0987654321',
            address: '456 Đường Giải Phóng, Hà Nội'
        };

        // Tạo tài khoản admin
        console.log('\n👤 Tạo tài khoản admin...');
        await createUser(adminInfo);

        // Tạo tài khoản user
        console.log('\n👤 Tạo tài khoản user...');
        await createUser(userInfo);

        // Tạo thêm một số tài khoản user mẫu
        console.log('\n👥 Tạo thêm tài khoản user mẫu...');
        
        const sampleUsers = [
            {
                email: 'customer1@cabletalks.com',
                password: 'Customer@123',
                firstName: 'Nguyễn Văn',
                lastName: 'An',
                role: 'user',
                phone: '0912345678',
                address: '789 Đường Cầu Giấy, Hà Nội'
            },
            {
                email: 'customer2@cabletalks.com',
                password: 'Customer@123',
                firstName: 'Trần Thị',
                lastName: 'Bình',
                role: 'user',
                phone: '0923456789',
                address: '321 Đường Đống Đa, Hà Nội'
            },
            {
                email: 'customer3@cabletalks.com',
                password: 'Customer@123',
                firstName: 'Lê Văn',
                lastName: 'Cường',
                role: 'user',
                phone: '0934567890',
                address: '654 Đường Hai Bà Trưng, Hà Nội'
            }
        ];

        for (const userData of sampleUsers) {
            await createUser(userData);
        }

        console.log('\n🎉 Hoàn tất tạo tài khoản!');
        console.log('\n📋 Thông tin đăng nhập:');
        console.log('┌─────────────────────────────────────────────────────────────┐');
        console.log('│                    TÀI KHOẢN ADMIN                         │');
        console.log('├─────────────────────────────────────────────────────────────┤');
        console.log(`│ Email:    ${adminInfo.email.padEnd(50)} │`);
        console.log(`│ Password: ${adminInfo.password.padEnd(50)} │`);
        console.log(`│ Role:     ${adminInfo.role.padEnd(50)} │`);
        console.log('└─────────────────────────────────────────────────────────────┘');
        
        console.log('\n┌─────────────────────────────────────────────────────────────┐');
        console.log('│                    TÀI KHOẢN USER                          │');
        console.log('├─────────────────────────────────────────────────────────────┤');
        console.log(`│ Email:    ${userInfo.email.padEnd(50)} │`);
        console.log(`│ Password: ${userInfo.password.padEnd(50)} │`);
        console.log(`│ Role:     ${userInfo.role.padEnd(50)} │`);
        console.log('└─────────────────────────────────────────────────────────────┘');

        console.log('\n┌─────────────────────────────────────────────────────────────┐');
        console.log('│                 TÀI KHOẢN USER MẪU                        │');
        console.log('├─────────────────────────────────────────────────────────────┤');
        sampleUsers.forEach((user, index) => {
            console.log(`│ User ${index + 1}: ${user.email.padEnd(45)} │`);
            console.log(`│          Password: ${user.password.padEnd(40)} │`);
            console.log(`│          Name: ${(user.firstName + ' ' + user.lastName).padEnd(45)} │`);
            console.log('├─────────────────────────────────────────────────────────────┤');
        });
        console.log('└─────────────────────────────────────────────────────────────┘');

        console.log('\n🔗 Truy cập hệ thống:');
        console.log('   - Website: http://localhost:3000');
        console.log('   - Admin Panel: http://localhost:3000/admin');
        console.log('   - Đăng nhập: http://localhost:3000/auth/login');

        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        try { 
            await mongoose.disconnect(); 
        } catch {}
        process.exit(1);
    }
}

// Chạy script
main();
