const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true 
    },
    phone: { 
        type: String, 
        required: true 
    },
    subject: { 
        type: String, 
        required: true 
    },
    message: { 
        type: String, 
        required: true 
    },
    status: { 
        type: String, 
        enum: ['new', 'in_progress', 'resolved', 'closed'], 
        default: 'new' 
    },
    priority: { 
        type: String, 
        enum: ['low', 'medium', 'high', 'urgent'], 
        default: 'medium' 
    },
    adminReply: {
        message: String,
        repliedAt: Date,
        repliedBy: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'User' 
        }
    },
    isNewsletterSubscriber: { 
        type: Boolean, 
        default: false 
    },
    source: { 
        type: String, 
        enum: ['contact_form', 'newsletter', 'phone', 'email', 'other'], 
        default: 'contact_form' 
    },
    tags: [String],
    notes: String,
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
contactSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

// Indexes
contactSchema.index({ status: 1, createdAt: -1 });
contactSchema.index({ email: 1 });
contactSchema.index({ isNewsletterSubscriber: 1 });

// Static methods
contactSchema.statics.findByStatus = function(status, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.find({ status })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
};

contactSchema.statics.findNewsletterSubscribers = function(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.find({ isNewsletterSubscriber: true })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
};

contactSchema.statics.getContactStats = function() {
    return this.aggregate([
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        }
    ]);
};

contactSchema.statics.getNewsletterStats = function() {
    return this.aggregate([
        {
            $group: {
                _id: '$isNewsletterSubscriber',
                count: { $sum: 1 }
            }
        }
    ]);
};

module.exports = mongoose.model('Contact', contactSchema);
