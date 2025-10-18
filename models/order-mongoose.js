const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    items: [{
        productId: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Product' 
        },
        serviceId: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Service' 
        },
        quantity: { 
            type: Number, 
            required: true 
        },
        price: { 
            type: Number, 
            required: true 
        },
        name: { 
            type: String, 
            required: true 
        },
        imageUrl: String,
        type: { 
            type: String, 
            enum: ['product', 'service'], 
            required: true 
        }
    }],
    shippingInfo: {
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        address: { type: String, required: true },
        city: { type: String, default: '' },
        district: { type: String, default: '' },
        ward: { type: String, default: '' }
    },
    paymentMethod: { 
        type: String, 
        enum: ['cod', 'vnpay'], 
        required: true 
    },
    paymentStatus: { 
        type: String, 
        enum: ['pending', 'paid', 'failed', 'refunded'], 
        default: 'pending' 
    },
    orderStatus: { 
        type: String, 
        enum: ['pending', 'confirmed', 'shipping', 'delivered', 'cancelled'], 
        default: 'pending' 
    },
    subtotal: { 
        type: Number, 
        required: true 
    },
    shippingFee: { 
        type: Number, 
        default: 0 
    },
    discount: { 
        type: Number, 
        default: 0 
    },
    total: { 
        type: Number, 
        required: true 
    },
    couponCode: String,
    notes: String,
    vnpayTransactionId: String,
    vnpayResponseCode: String,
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
orderSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

// Static methods
orderSchema.statics.findByUserId = function(userId, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('items.productId')
        .populate('items.serviceId');
};

orderSchema.statics.findByStatus = function(status, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.find({ orderStatus: status })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('userId', 'firstName lastName email')
        .populate('items.productId')
        .populate('items.serviceId');
};

orderSchema.statics.getTotalRevenue = function() {
    return this.aggregate([
        { $match: { paymentStatus: 'paid' } },
        { $group: { _id: null, total: { $sum: '$total' } } }
    ]);
};

orderSchema.statics.getPopularProducts = function(limit = 5) {
    return this.aggregate([
        { $unwind: '$items' },
        { $match: { 'items.type': 'product' } },
        { $group: { 
            _id: '$items.productId', 
            totalSold: { $sum: '$items.quantity' },
            totalRevenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } }
        }},
        { $sort: { totalSold: -1 } },
        { $limit: limit },
        { $lookup: {
            from: 'products',
            localField: '_id',
            foreignField: '_id',
            as: 'product'
        }},
        { $unwind: '$product' }
    ]);
};

// ===== Compatibility helpers used by controllers =====
orderSchema.statics.checkDuplicateOrder = async function(userId, items = []) {
    if (!userId || !Array.isArray(items) || items.length === 0) {
        return { hasDuplicate: false };
    }
    const productIds = items.filter(i => i.productId).map(i => i.productId);
    const recent = await this.find({ userId }).sort({ createdAt: -1 }).limit(3).lean();
    const hasDuplicate = recent.some(o =>
        Array.isArray(o.items) && o.items.some(oi => productIds.some(id => String(id) === String(oi.productId)))
    );
    return { hasDuplicate, message: hasDuplicate ? 'Bạn đã có đơn hàng tương tự gần đây.' : undefined };
};

// Update order status
orderSchema.statics.updateOrderStatus = async function(orderId, status, note = null) {
    const updateData = { 
        orderStatus: status, 
        updatedAt: new Date() 
    };
    
    if (note) {
        updateData.notes = note;
    }
    
    return await this.updateOne(
        { _id: orderId }, 
        { $set: updateData }
    );
};

// Update payment status
orderSchema.statics.updatePaymentStatus = async function(orderId, paymentStatus) {
    return await this.updateOne(
        { _id: orderId }, 
        { $set: { 
            paymentStatus: paymentStatus, 
            updatedAt: new Date() 
        }}
    );
};

module.exports = mongoose.model('Order', orderSchema);
