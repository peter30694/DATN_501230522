const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const Category = require('../models/category');

const categories = [
  {
    name: 'Cáp điện',
    slug: 'cable',
    description: 'Cáp điện các loại cho cải tạo',
    icon: '⚡'
  },
  {
    name: 'Công tắc & Ổ cắm',
    slug: 'switch',
    description: 'Công tắc, ổ cắm và phụ kiện',
    icon: '🔌'
  },
  {
    name: 'Đèn chiếu sáng',
    slug: 'lighting',
    description: 'Đèn LED và thiết bị chiếu sáng',
    icon: '💡'
  },
  {
    name: 'CB & Thiết bị bảo vệ',
    slug: 'breaker',
    description: 'Cầu dao, CB và thiết bị bảo vệ',
    icon: '⚡'
  },
  {
    name: 'Dụng cụ thi công',
    slug: 'tools',
    description: 'Dụng cụ và thiết bị thi công điện',
    icon: '🔧'
  }
];

async function seedCategories() {
    try {
        console.log('🌱 Starting to seed categories...');
        
        // Clear existing categories
        await Category.deleteMany({});
        console.log('🗑️  Cleared existing categories');
        
        // Insert new categories
        const result = await Category.insertMany(categories);
        console.log(`✅ Successfully seeded ${result.length} categories`);
        
        // Display seeded categories
        result.forEach(cat => {
            console.log(`  - ${cat.name} (${cat.slug})`);
        });
        
        console.log('🎉 Categories seeding completed!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding categories:', error);
        process.exit(1);
    }
}

seedCategories(); 