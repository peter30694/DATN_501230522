const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('../models/product-mongoose');

function toTitleCase(input) {
    return input
        .replace(/[-_]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/\b\w/g, c => c.toUpperCase());
}

function inferCategoryAndMeta(filename) {
    const lower = filename.toLowerCase();
    const meta = { category: 'uncategorized', description: '', price: 100000 };

    if (/(cvv|vc|vcm|vvcmo|va\b)/.test(lower)) {
        meta.category = 'cable_building';
        meta.description = 'Cáp điện dân dụng/âm tường đạt tiêu chuẩn, phù hợp hệ thống điện gia dụng.';
        meta.price = 150000;
    } else if (/(cxv|avv|axv|swa|dsta)/.test(lower)) {
        meta.category = 'cable_power_lv';
        meta.description = 'Cáp điện lực hạ thế, vỏ bọc bảo vệ, độ bền cơ học cao.';
        meta.price = 350000;
    } else if (/(abc|acsr|aluminum|bare\s+(copper|aluminum)|tk)/.test(lower)) {
        meta.category = 'overhead_conductor';
        meta.description = 'Dây dẫn trần/nhôm thép bọc kẽm, dùng cho đường dây trên không.';
        meta.price = 280000;
    } else if (/(control|dk|cvv\s*fr)/.test(lower)) {
        meta.category = 'control_cable';
        meta.description = 'Cáp điều khiển, có/không chống cháy, thích hợp hệ thống điều khiển.';
        meta.price = 240000;
    } else if (/(underground|wb)/.test(lower)) {
        meta.category = 'underground_power';
        meta.description = 'Cáp ngầm điện lực, tiêu chuẩn chịu ẩm, bọc giáp bảo vệ.';
        meta.price = 480000;
    } else if (/(cat5|cat6|cat7|cat8|network|fiber|quang)/.test(lower)) {
        meta.category = 'network_comm';
        meta.description = 'Cáp mạng/viễn thông hiệu suất cao cho truyền dữ liệu ổn định.';
        meta.price = 320000;
    }

    return meta;
}

function isDefaultDescription(desc) {
    return !desc || /Sản phẩm được thêm từ hình ảnh/i.test(desc);
}

async function connect() {
    const uri = process.env.MONGODB_URI || process.env.DATABASE_URL;
    if (!uri) {
        throw new Error('Missing MONGODB_URI/DATABASE_URL in environment');
    }
    await mongoose.connect(uri);
}

async function seedFromImages() {
    const imagesDir = path.join(__dirname, '..', 'public', 'images', 'products');
    const validExt = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

    if (!fs.existsSync(imagesDir)) {
        console.error('Images directory not found:', imagesDir);
        process.exit(1);
    }

    const files = fs.readdirSync(imagesDir).filter(f => validExt.has(path.extname(f).toLowerCase()));

    let created = 0;
    let updated = 0;
    let skipped = 0;

    for (const file of files) {
        const basename = path.parse(file).name;
        const titleCandidate = toTitleCase(basename);
        const imageUrl = `/images/products/${file}`;
        const meta = inferCategoryAndMeta(basename);
        // Force category to 'cable' as per user request
        meta.category = 'cable';

        try {
            let product = await Product.findOne({ title: titleCandidate });

            if (!product) {
                await Product.create({
                    title: titleCandidate,
                    description: meta.description || 'Sản phẩm được thêm từ hình ảnh trong thư mục products',
                    price: meta.price,
                    stockQuantity: 10,
                    category: 'cable',
                    imageUrl: imageUrl,
                    createdAt: new Date(),
                    updatedAt: new Date()
                });
                created += 1;
                console.log(`[CREATE] ${titleCandidate} -> ${imageUrl} (${meta.category} | ${meta.price.toLocaleString('vi-VN')}đ)`);
            } else {
                let changed = false;
                if (product.imageUrl !== imageUrl) {
                    product.imageUrl = imageUrl;
                    changed = true;
                }
                // Always set category to 'cable'
                if (product.category !== 'cable') {
                    product.category = 'cable';
                    changed = true;
                }
                if ((product.price == null || product.price <= 0) && meta.price) {
                    product.price = meta.price;
                    changed = true;
                }
                if (isDefaultDescription(product.description) && meta.description) {
                    product.description = meta.description;
                    changed = true;
                }
                if (changed) {
                    product.updatedAt = new Date();
                    await product.save();
                    updated += 1;
                    console.log(`[UPDATE] ${titleCandidate} -> ${imageUrl} (${product.category} | ${product.price.toLocaleString('vi-VN')}đ)`);
                } else {
                    skipped += 1;
                }
            }
        } catch (err) {
            console.error(`Error processing ${file}:`, err.message);
        }
    }

    console.log('\nSeed completed:');
    console.log(`  Created: ${created}`);
    console.log(`  Updated: ${updated}`);
    console.log(`  Skipped: ${skipped}`);
}

if (require.main === module) {
    (async () => {
        try {
            await connect();
            await seedFromImages();
            await mongoose.disconnect();
            process.exit(0);
        } catch (err) {
            console.error('Seeding failed:', err);
            try { await mongoose.disconnect(); } catch(e) {}
            process.exit(1);
        }
    })();
}

module.exports = { seedFromImages };
