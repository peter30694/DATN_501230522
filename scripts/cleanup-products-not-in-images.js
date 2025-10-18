const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('../models/product-mongoose');

async function connect() {
    const uri = process.env.MONGODB_URI || process.env.DATABASE_URL;
    if (!uri) throw new Error('Missing MONGODB_URI/DATABASE_URL');
    await mongoose.connect(uri);
}

async function cleanupProductsNotInImages() {
    const imagesDir = path.join(__dirname, '..', 'public', 'images', 'products');
    const validExt = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
    if (!fs.existsSync(imagesDir)) {
        console.error('Images directory not found:', imagesDir);
        process.exit(1);
    }

    const imageFiles = fs.readdirSync(imagesDir).filter(f => validExt.has(path.extname(f).toLowerCase()));
    const imagePaths = new Set(imageFiles.map(f => `/images/products/${f}`));

    const allProducts = await Product.find({}, { _id: 1, title: 1, imageUrl: 1 }).lean();
    const toDelete = allProducts.filter(p => !p.imageUrl || !imagePaths.has(p.imageUrl));

    if (toDelete.length === 0) {
        console.log('No products to delete. Everything matches current images.');
        return;
    }

    const ids = toDelete.map(p => p._id);
    const result = await Product.deleteMany({ _id: { $in: ids } });
    console.log(`Deleted ${result.deletedCount} products not present in current images directory.`);
}

if (require.main === module) {
    (async () => {
        try {
            await connect();
            await cleanupProductsNotInImages();
            await mongoose.disconnect();
            process.exit(0);
        } catch (err) {
            console.error('Cleanup failed:', err);
            try { await mongoose.disconnect(); } catch(e) {}
            process.exit(1);
        }
    })();
}

module.exports = { cleanupProductsNotInImages };
