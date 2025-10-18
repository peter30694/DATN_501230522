const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
    code: { 
        type: String, 
        required: true, 
        unique: true,
        uppercase: true,
        trim: true
    },
    description: { 
        type: String, 
        required: true 
    },
    discountType: { 
        type: String, 
        enum: ['percentage', 'fixed'], 
        required: true 
    },
    discountValue: { 
        type: Number, 
        required: true,
        min: 0
    },
    minOrderValue: { 
        type: Number, 
        default: 0,
        min: 0
    },
    maxDiscount: { 
        type: Number, 
        default: 0,
        min: 0
    },
    startDate: { 
        type: Date, 
        required: true 
    },
    endDate: { 
        type: Date, 
        required: true 
    },
    usageLimit: { 
        type: Number, 
        default: 1,
        min: 1
    },
    usedCount: { 
        type: Number, 
        default: 0,
        min: 0
    },
    status: { 
        type: String, 
        enum: ['active', 'inactive'], 
        default: 'active' 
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
couponSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

// Validation để đảm bảo endDate > startDate
couponSchema.pre('save', function(next) {
    if (this.endDate <= this.startDate) {
        return next(new Error('Ngày kết thúc phải sau ngày bắt đầu'));
    }
    next();
});

// Validation cho discountValue
couponSchema.pre('save', function(next) {
    if (this.discountType === 'percentage' && this.discountValue > 100) {
        return next(new Error('Phần trăm giảm giá không được vượt quá 100%'));
    }
    if (this.discountType === 'fixed' && this.discountValue > 10000000) {
        return next(new Error('Giá trị giảm cố định không được vượt quá 10,000,000đ'));
    }
    next();
});

// Method để kiểm tra coupon có thể sử dụng không
couponSchema.methods.isUsable = function() {
    const now = new Date();
    return this.status === 'active' && 
           now >= this.startDate && 
           now <= this.endDate && 
           this.usedCount < this.usageLimit;
};

// Method để tính giá trị giảm
couponSchema.methods.calculateDiscount = function(orderValue) {
    if (orderValue < this.minOrderValue) {
        return 0;
    }

    let discountAmount = 0;
    if (this.discountType === 'percentage') {
        discountAmount = (orderValue * this.discountValue) / 100;
        if (this.maxDiscount > 0) {
            discountAmount = Math.min(discountAmount, this.maxDiscount);
        }
    } else {
        discountAmount = Math.min(this.discountValue, orderValue);
    }

    return discountAmount;
};

module.exports = mongoose.model('Coupon', couponSchema);
