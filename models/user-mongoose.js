const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    firstName: { 
        type: String, 
        required: true 
    },
    lastName: { 
        type: String, 
        required: true 
    },
    // Trường name sử dụng cho legacy code; có thể trống nếu dùng first/last
    name: {
        type: String,
        default: ''
    },
    email: { 
        type: String, 
        required: true, 
        unique: true,
        lowercase: true,
        trim: true
    },
    password: { 
        type: String, 
        required: true 
    },
    phone: { 
        type: String, 
        default: '' 
    },
    address: { 
        type: String, 
        default: '' 
    },
    role: { 
        type: String, 
        enum: ['user', 'admin'], 
        default: 'user' 
    },
    status: { 
        type: String, 
        enum: ['active', 'inactive', 'suspended'], 
        default: 'active' 
    },
    isVerified: { 
        type: Boolean, 
        default: false 
    },
    avatarUrl: { 
        type: String, 
        default: '' 
    },
    favorites: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Product' 
    }],
    cart: {
        items: [{
            productId: { 
                type: mongoose.Schema.Types.ObjectId, 
                ref: 'Product' 
            },
            quantity: { 
                type: Number, 
                default: 1 
            }
        }],
        totalPrice: { 
            type: Number, 
            default: 0 
        }
    },
    loginAttempts: { 
        type: Number, 
        default: 0 
    },
    lockoutUntil: { 
        type: Date 
    },
    lastLoginAt: { 
        type: Date 
    },
    resetPasswordToken: { 
        type: String 
    },
    resetPasswordExpires: { 
        type: Date 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    updatedAt: { 
        type: Date, 
        default: Date.now 
    }
});

// Middleware để tự động cập nhật updatedAt
userSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

// Middleware để mã hóa mật khẩu trước khi lưu
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Method để so sánh mật khẩu
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Virtual để lấy tên đầy đủ
userSchema.virtual('fullName').get(function() {
    return `${this.firstName} ${this.lastName}`;
});

// Virtual tương thích legacy: user.name
userSchema.virtual('legacyName')
    .get(function() {
        if (this.name && this.name.trim().length > 0) return this.name;
        return `${this.firstName || ''} ${this.lastName || ''}`.trim();
    })
    .set(function(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this.name = value.trim();
            const parts = value.trim().split(' ');
            this.firstName = parts.slice(0, -1).join(' ') || parts[0] || '';
            this.lastName = parts.slice(-1).join(' ') || '';
        }
    });

// Đảm bảo virtual fields được serialize
userSchema.set('toJSON', { virtuals: true });
userSchema.set('toObject', { virtuals: true });

// ===== Static helper methods (compat với code cũ) =====
userSchema.statics.findByEmail = function(email) {
    return this.findOne({ email: String(email).toLowerCase().trim() });
};

userSchema.statics.authenticateUser = async function(email, password) {
    const user = await this.findOne({ email: String(email).toLowerCase().trim() });
    if (!user) {
        return { success: false, message: 'Email hoặc mật khẩu không đúng' };
    }
    const ok = await bcrypt.compare(String(password), user.password);
    if (!ok) {
        return { success: false, message: 'Email hoặc mật khẩu không đúng' };
    }
    return { success: true, user };
};

userSchema.statics.updateName = function(userId, newName) {
    const [firstName, ...rest] = String(newName || '').trim().split(' ');
    const lastName = rest.join(' ');
    return this.findByIdAndUpdate(userId, {
        firstName: firstName || newName,
        lastName: lastName || '',
        name: newName,
        updatedAt: new Date()
    });
};

userSchema.statics.updatePassword = async function(userId, newPassword) {
    const salt = await bcrypt.genSalt(12);
    const hashed = await bcrypt.hash(String(newPassword), salt);
    return this.findByIdAndUpdate(userId, { password: hashed, updatedAt: new Date() });
};

userSchema.statics.generateNewPassword = async function(userId) {
    const generated = Math.random().toString(36).slice(-6) + '1A';
    await this.updatePassword(userId, generated);
    return generated;
};

module.exports = mongoose.model('User', userSchema);
