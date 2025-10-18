const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    serviceId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Service', 
        required: true 
    },
    customerInfo: {
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        address: { type: String, required: true }
    },
    bookingDate: { 
        type: Date, 
        required: true 
    },
    timeSlot: { 
        type: String, 
        required: true 
    },
    duration: { 
        type: Number, 
        default: 60 // in minutes
    },
    status: { 
        type: String, 
        enum: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'], 
        default: 'pending' 
    },
    notes: String,
    totalPrice: { 
        type: Number, 
        required: true 
    },
    paymentStatus: { 
        type: String, 
        enum: ['pending', 'paid', 'refunded'], 
        default: 'pending' 
    },
    paymentMethod: { 
        type: String, 
        enum: ['cod', 'vnpay'], 
        default: 'cod' 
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
bookingSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

// Static methods
bookingSchema.statics.findByUserId = function(userId, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('serviceId', 'title description price imageUrl');
};

bookingSchema.statics.findByServiceId = function(serviceId, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.find({ serviceId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('userId', 'firstName lastName email phone');
};

bookingSchema.statics.findByStatus = function(status, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.find({ status })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('userId', 'firstName lastName email phone')
        .populate('serviceId', 'title description price imageUrl');
};

bookingSchema.statics.getBookingStats = function() {
    return this.aggregate([
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 },
                totalRevenue: { $sum: '$totalPrice' }
            }
        }
    ]);
};

// Validation methods
bookingSchema.statics.validateBookingTime = function(date, timeSlot) {
    const now = new Date();
    const bookingDate = new Date(date);
    const bookingDateTime = new Date(`${date}T${timeSlot.start}`);
    
    // Check if booking is in the past
    if (bookingDateTime <= now) {
        return { valid: false, message: 'Không thể đặt lịch trong quá khứ' };
    }
    
    // Check if booking is too far in the future (e.g., 3 months)
    const threeMonthsFromNow = new Date();
    threeMonthsFromNow.setMonth(threeMonthsFromNow.getMonth() + 3);
    if (bookingDateTime > threeMonthsFromNow) {
        return { valid: false, message: 'Không thể đặt lịch quá 3 tháng trước' };
    }
    
    // Check if booking is on weekend (optional business rule)
    const dayOfWeek = bookingDate.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        return { valid: false, message: 'Không thể đặt lịch vào cuối tuần' };
    }
    
    return { valid: true };
};

bookingSchema.statics.checkBookingConflict = async function(serviceId, date, timeSlot) {
    const existingBooking = await this.findOne({
        serviceId: serviceId,
        bookingDate: new Date(date),
        status: { $in: ['pending', 'confirmed', 'in_progress'] },
        $or: [
            {
                timeSlot: {
                    $regex: timeSlot.start,
                    $options: 'i'
                }
            }
        ]
    });
    
    return {
        hasConflict: !!existingBooking,
        conflictingBooking: existingBooking
    };
};

module.exports = mongoose.model('Booking', bookingSchema);
