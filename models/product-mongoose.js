const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String, 
        required: true 
    },
    price: { 
        type: Number, 
        required: true,
        min: 0
    },
    stockQuantity: { 
        type: Number, 
        default: 0,
        min: 0
    },
    category: { 
        type: String, 
        required: true 
    },
    imageUrl: { 
        type: String, 
        default: '/images/products/default-product.png'
    },
    specifications: {
        type: Map,
        of: String,
        default: {}
    },
    origin: { 
        type: String, 
        default: '' 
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
productSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

// ===== Static helper methods (compat với code cũ) =====
productSchema.statics.fetchAll = function() {
    return this.find({}).sort({ createdAt: -1 });
};

productSchema.statics.checkStockAvailability = async function(productId, quantity) {
    const product = await this.findById(productId).lean();
    if (!product) return { available: false, currentStock: 0, message: 'Không tìm thấy sản phẩm' };
    const available = Number(product.stockQuantity || 0) >= Number(quantity || 0);
    return {
        available,
        currentStock: product.stockQuantity || 0,
        message: available ? 'Đủ hàng' : 'Không đủ tồn kho'
    };
};

productSchema.statics.updateStockForOrder = async function(orderItems) {
    if (!Array.isArray(orderItems)) return;
    const bulk = this.collection.bulkWrite(orderItems.map(item => ({
        updateOne: {
            filter: { _id: item.productId },
            update: { $inc: { stockQuantity: -Number(item.quantity || 0) } }
        }
    })));
    return bulk;
};

productSchema.statics.restoreStockForOrder = async function(orderItems) {
    if (!Array.isArray(orderItems)) return;
    const bulk = this.collection.bulkWrite(orderItems.map(item => ({
        updateOne: {
            filter: { _id: item.productId },
            update: { $inc: { stockQuantity: Number(item.quantity || 0) } }
        }
    })));
    return bulk;
};

productSchema.statics.findRelatedProducts = function(product, limit = 6) {
    if (!product) return this.find({}).sort({ createdAt: -1 }).limit(limit);
    const criteria = [];
    if (product.category) criteria.push({ category: product.category });
    if (typeof product.price === 'number') {
        const delta = Math.max(50000, Math.round(product.price * 0.2));
        criteria.push({ price: { $gte: product.price - delta, $lte: product.price + delta } });
    }
    const filter = criteria.length ? { $or: criteria, _id: { $ne: product._id } } : { _id: { $ne: product._id } };
    return this.find(filter).sort({ createdAt: -1 }).limit(limit);
};

module.exports = mongoose.model('Product', productSchema);
