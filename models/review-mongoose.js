const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    productId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Product' 
    },
    serviceId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Service' 
    },
    rating: { 
        type: Number, 
        required: true, 
        min: 1, 
        max: 5 
    },
    comment: { 
        type: String, 
        required: true 
    },
    images: [String], // URLs of review images
    isVerified: { 
        type: Boolean, 
        default: false 
    },
    adminReply: {
        comment: String,
        repliedAt: Date,
        repliedBy: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'User' 
        }
    },
    status: { 
        type: String, 
        enum: ['pending', 'approved', 'rejected'], 
        default: 'pending' 
    },
    helpful: { 
        type: Number, 
        default: 0 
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
reviewSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

// Indexes
reviewSchema.index({ productId: 1, status: 1 });
reviewSchema.index({ serviceId: 1, status: 1 });
reviewSchema.index({ userId: 1 });

// Static methods
reviewSchema.statics.findByProductId = function(productId, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.find({ productId, status: 'approved' })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('userId', 'firstName lastName avatar');
};

reviewSchema.statics.findByServiceId = function(serviceId, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.find({ serviceId, status: 'approved' })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('userId', 'firstName lastName avatar');
};

reviewSchema.statics.findByUserId = function(userId, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('productId', 'title imageUrl')
        .populate('serviceId', 'title imageUrl');
};

reviewSchema.statics.getAverageRating = function(productId = null, serviceId = null) {
    const match = {};
    if (productId) match.productId = productId;
    if (serviceId) match.serviceId = serviceId;
    match.status = 'approved';

    return this.aggregate([
        { $match: match },
        {
            $group: {
                _id: null,
                averageRating: { $avg: '$rating' },
                totalReviews: { $sum: 1 },
                ratingDistribution: {
                    $push: {
                        rating: '$rating'
                    }
                }
            }
        }
    ]);
};

reviewSchema.statics.getRatingDistribution = function(productId = null, serviceId = null) {
    const match = {};
    if (productId) match.productId = productId;
    if (serviceId) match.serviceId = serviceId;
    match.status = 'approved';

    return this.aggregate([
        { $match: match },
        {
            $group: {
                _id: '$rating',
                count: { $sum: 1 }
            }
        },
        { $sort: { _id: 1 } }
    ]);
};

module.exports = mongoose.model('Review', reviewSchema);
