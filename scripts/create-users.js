const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/user-mongoose');

async function ensureUser({ email, password, firstName, lastName, role = 'user', phone = '', address = '' }) {
    const existing = await User.findOne({ email });
    if (existing) {
        console.log(`ℹ️  User đã tồn tại: ${email} (role=${existing.role})`);
        return existing;
    }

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
}

async function main() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('Thiếu biến môi trường MONGODB_URI');
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('✅ Connected to MongoDB');

        // Tài khoản admin mặc định
        const adminInfo = {
            email: process.env.ADMIN_EMAIL || 'admin@cabletalks.com',
            password: process.env.ADMIN_PASSWORD || 'Admin@123',
            firstName: 'Admin',
            lastName: 'CableTalks',
            role: 'admin',
            phone: '0123456789'
        };

        // Tài khoản user mặc định
        const userInfo = {
            email: process.env.USER_EMAIL || 'user@cabletalks.com',
            password: process.env.USER_PASSWORD || 'User@123',
            firstName: 'Guest',
            lastName: 'User',
            role: 'user',
            phone: '0987654321'
        };

        await ensureUser(adminInfo);
        await ensureUser(userInfo);

        console.log('\n🎉 Hoàn tất tạo tài khoản mặc định.');
        console.log('🔑 Admin:', adminInfo.email, adminInfo.password);
        console.log('👤 User :', userInfo.email, userInfo.password);

        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err);
        try { await mongoose.disconnect(); } catch {}
        process.exit(1);
    }
}

main();


