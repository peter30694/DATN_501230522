const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Category = require('../models/category');
const Product = require('../models/product-mongoose');
const News = require('../models/news');
const User = require('../models/user-mongoose');
const Service = require('../models/service-mongoose');
const Coupon = require('../models/coupon-mongoose');

// Kết nối MongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('✅ Connected to MongoDB');
}).catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
});

// Dữ liệu categories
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

// Dữ liệu products
const products = [
    // Cáp công nghiệp
    {
        title: 'Cáp điện Cadivi 2x2.5mm',
        description: 'Cáp điện dân dụng 2 lõi 2.5mm, phù hợp cho hệ thống điện gia đình, tiêu chuẩn TCVN',
        price: 85000,
        stockQuantity: 50,
        category: 'cable',
        imageUrl: '/images/products/default-product.png',
        specifications: {
            brand: 'Cadivi',
            voltage: '450/750V',
            conductor: 'Đồng',
            insulation: 'PVC'
        }
    },
    {
        title: 'Cáp điều khiển 4x1.5mm',
        description: 'Cáp điều khiển 4 lõi 1.5mm, dùng cho hệ thống điều khiển công nghiệp, chống nhiễu',
        price: 120000,
        stockQuantity: 30,
        category: 'cable',
        imageUrl: '/images/products/default-product.png',
        specifications: {
            brand: 'Cadivi',
            voltage: '300/500V',
            conductor: 'Đồng',
            insulation: 'PVC'
        }
    },
    {
        title: 'Cáp điện công nghiệp 3x16mm',
        description: 'Cáp điện công nghiệp 3 lõi 16mm, chịu tải cao, phù hợp cho nhà máy, xí nghiệp',
        price: 180000,
        stockQuantity: 25,
        category: 'cable',
        imageUrl: '/images/products/default-product.png',
        specifications: {
            brand: 'Cadivi',
            voltage: '0.6/1kV',
            conductor: 'Đồng',
            insulation: 'XLPE'
        }
    },
    // Cáp dân dụng
    {
        title: 'Cáp điện dân dụng 2x1.5mm',
        description: 'Cáp điện dân dụng 2 lõi 1.5mm, phù hợp cho hệ thống điện gia đình, tiêu chuẩn TCVN',
        price: 150000,
        stockQuantity: 40,
        category: 'cable',
        imageUrl: '/images/products/default-product.png',
        specifications: {
            brand: 'Cadivi',
            voltage: '450/750V',
            conductor: 'Đồng',
            insulation: 'PVC'
        }
    },
    {
        title: 'Cáp điện 3x2.5mm',
        description: 'Cáp điện 3 lõi 2.5mm, dùng cho ổ cắm và thiết bị điện gia đình, an toàn cao',
        price: 350000,
        stockQuantity: 35,
        category: 'cable',
        imageUrl: '/images/products/default-product.png',
        specifications: {
            brand: 'Cadivi',
            voltage: '450/750V',
            conductor: 'Đồng',
            insulation: 'PVC'
        }
    },
    // Cáp điều khiển
    {
        title: 'Cáp điều khiển 6x1.5mm',
        description: 'Cáp điều khiển 6 lõi 1.5mm, dùng cho hệ thống điều khiển công nghiệp, chống nhiễu',
        price: 450000,
        stockQuantity: 20,
        category: 'cable',
        imageUrl: '/images/products/default-product.png',
        specifications: {
            brand: 'Cadivi',
            voltage: '300/500V',
            conductor: 'Đồng',
            insulation: 'PVC'
        }
    },
    {
        title: 'Cáp tín hiệu 2x0.5mm',
        description: 'Cáp tín hiệu 2 lõi 0.5mm, dùng cho hệ thống cảm biến và điều khiển',
        price: 25000,
        stockQuantity: 60,
        category: 'cable',
        imageUrl: '/images/products/default-product.png',
        specifications: {
            brand: 'Cadivi',
            voltage: '60V',
            conductor: 'Đồng',
            insulation: 'PVC'
        }
    },
    // Cáp mạng
    {
        title: 'Cáp mạng Cat6 305m',
        description: 'Cáp mạng Cat6 chống nhiễu, tốc độ truyền dữ liệu cao, phù hợp cho mạng LAN',
        price: 45000,
        stockQuantity: 45,
        category: 'cable',
        imageUrl: '/images/products/default-product.png',
        specifications: {
            brand: 'Cadivi',
            category: 'Cat6',
            length: '305m',
            type: 'UTP'
        }
    },
    {
        title: 'Cáp mạng Cat5e 305m',
        description: 'Cáp mạng Cat5e, tốc độ truyền dữ liệu 100Mbps, phù hợp cho mạng gia đình',
        price: 35000,
        stockQuantity: 55,
        category: 'cable',
        imageUrl: '/images/products/default-product.png',
        specifications: {
            brand: 'Cadivi',
            category: 'Cat5e',
            length: '305m',
            type: 'UTP'
        }
    }
];

// Dữ liệu news
const news = [
    {
        title: "Khai trương cửa hàng mới tại Hà Nội",
        slug: "khai-truong-cua-hang-moi-tai-ha-noi",
        content: `
            <p>Ngày 17/07/2024, Cable Talks hân hoan khai trương cửa hàng mới tại số 123 Đường Láng, Hà Nội. Đây là cột mốc quan trọng đánh dấu sự phát triển không ngừng của hệ thống Cable Talks trên toàn quốc.</p>
            <p>Nhân dịp khai trương, chúng tôi gửi tới quý khách hàng những ưu đãi đặc biệt:</p>
            <ul class="list-disc pl-6 mb-4">
                <li>Giảm giá lên đến <b>30%</b> cho tất cả các sản phẩm trong tuần lễ khai trương.</li>
                <li>Quà tặng hấp dẫn cho 100 khách hàng đầu tiên mỗi ngày.</li>
                <li>Miễn phí tư vấn kỹ thuật điện cùng các kỹ sư giàu kinh nghiệm.</li>
            </ul>
            <p>Không gian cửa hàng được thiết kế hiện đại, chuyên nghiệp, cùng đội ngũ nhân viên nhiệt tình, có chuyên môn cao. Hãy đến trải nghiệm dịch vụ và sản phẩm chất lượng dành cho dự án điện của bạn tại Cable Talks Hà Nội!</p>
            <p class="mt-4 italic">Cable Talks - Nơi gửi trọn niềm tin cho giải pháp điện của bạn.</p>
        `,
        imageUrl: "/images/about-1.jpg",
        category: "Tin tức",
        author: "Cable Talks",
        status: "published",
        views: 1250
    },
    {
        title: "Bí quyết bảo trì hệ thống điện mùa mưa",
        slug: "bi-quyet-bao-tri-he-thong-dien-mua-mua",
        content: `
            <p>Mùa mưa với độ ẩm cao có thể gây ra nhiều vấn đề cho hệ thống điện. Để đảm bảo hệ thống điện luôn an toàn, bạn cần lưu ý:</p>
            <ul class="list-disc pl-6 mb-4">
                <li><b>Kiểm tra cáp điện thường xuyên:</b> Đảm bảo không có vết nứt, hở cách điện.</li>
                <li><b>Hạn chế sử dụng thiết bị ngoài trời:</b> Chỉ sử dụng thiết bị có tiêu chuẩn IP phù hợp.</li>
                <li><b>Bảo trì tủ điện định kỳ:</b> Kiểm tra CB, MCB, kiểm tra độ ẩm trong tủ.</li>
                <li><b>Giữ vệ sinh thiết bị:</b> Lau chùi định kỳ, kiểm tra kết nối để phát hiện sớm lỏng lẻo.</li>
            </ul>
            <p>Ngoài ra, hãy chú ý các dấu hiệu nguy hiểm như tia lửa điện, mùi khét, tiếng rít... Nếu phát hiện, cần ngắt điện và gọi thợ điện chuyên nghiệp để được hỗ trợ kịp thời.</p>
            <p class="mt-4">Chúc bạn có một mùa mưa an toàn!</p>
        `,
        imageUrl: "/images/gallery-2.jpg",
        category: "Bảo trì",
        author: "Dr. Nguyễn Văn A",
        status: "published",
        views: 890
    },
    {
        title: "Top 5 loại cáp điện tốt nhất cho công nghiệp năm 2024",
        slug: "top-5-loai-cap-dien-tot-nhat-cho-cong-nghiep-nam-2024",
        content: `
            <p>Việc lựa chọn cáp điện phù hợp là yếu tố then chốt giúp hệ thống điện hoạt động ổn định, an toàn và tiết kiệm năng lượng. Dưới đây là 5 thương hiệu cáp điện được các kỹ sư điện khuyên dùng năm 2024:</p>
            <ol class="list-decimal pl-6 mb-4">
                <li><b>Cadivi:</b> Đa dạng dòng sản phẩm theo tiêu chuẩn, công suất, môi trường sử dụng.</li>
                <li><b>Dây cáp điện Trần Phú:</b> Giá thành hợp lý, chất lượng cao, phù hợp nhiều ứng dụng.</li>
                <li><b>Dây cáp điện Vĩnh Thịnh:</b> Dễ lắp đặt, phù hợp với nhiều dự án công nghiệp tại Việt Nam.</li>
                <li><b>Dây cáp điện Goldcup:</b> Chất lượng cao, độ bền tốt, hỗ trợ hệ thống điện ổn định.</li>
                <li><b>Dây cáp điện LS-VINA:</b> Tiêu chuẩn quốc tế, không chứa chất độc hại, phù hợp môi trường khắc nghiệt.</li>
            </ol>
            <p><b>Lưu ý:</b> Khi thay đổi loại cáp điện, nên tham khảo ý kiến kỹ sư điện để đảm bảo phù hợp với thiết kế hệ thống.</p>
        `,
        imageUrl: "/images/image_3.jpg",
        category: "Sản phẩm",
        author: "Cable Talks",
        status: "published",
        views: 1560
    }
];

// Dữ liệu services
const services = [
    {
        title: "Tư vấn thiết kế hệ thống điện",
        description: "Dịch vụ tư vấn thiết kế hệ thống điện chuyên nghiệp cho dự án dân dụng và công nghiệp",
        content: "Đội ngũ kỹ sư điện giàu kinh nghiệm sẽ tư vấn và thiết kế hệ thống điện phù hợp với nhu cầu và ngân sách của bạn.",
        price: 500000,
        category: "Tư vấn",
        imageUrl: "/images/services/service-1.jpg",
        status: "active"
    },
    {
        title: "Lắp đặt hệ thống điện",
        description: "Dịch vụ lắp đặt hệ thống điện an toàn, đúng tiêu chuẩn kỹ thuật",
        content: "Thực hiện lắp đặt hệ thống điện theo đúng thiết kế, đảm bảo an toàn và hiệu quả.",
        price: 1000000,
        category: "Lắp đặt",
        imageUrl: "/images/services/service-2.jpg",
        status: "active"
    },
    {
        title: "Bảo trì hệ thống điện",
        description: "Dịch vụ bảo trì định kỳ hệ thống điện để đảm bảo hoạt động ổn định",
        content: "Kiểm tra, bảo trì và sửa chữa hệ thống điện định kỳ để tránh sự cố và kéo dài tuổi thọ thiết bị.",
        price: 300000,
        category: "Bảo trì",
        imageUrl: "/images/services/service-3.jpg",
        status: "active"
    }
];

// Dữ liệu coupons
const coupons = [
    {
        code: "WELCOME2024",
        description: "Giảm giá 10% cho khách hàng mới",
        discountType: "percentage",
        discountValue: 10,
        minOrderValue: 500000,
        maxDiscount: 100000,
        startDate: new Date(),
        endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 năm
        usageLimit: 100,
        usedCount: 0,
        status: "active"
    },
    {
        code: "SUMMER2024",
        description: "Giảm giá 15% cho đơn hàng từ 1 triệu",
        discountType: "percentage",
        discountValue: 15,
        minOrderValue: 1000000,
        maxDiscount: 200000,
        startDate: new Date(),
        endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 ngày
        usageLimit: 50,
        usedCount: 0,
        status: "active"
    }
];

// Dữ liệu admin user
const adminUser = {
    email: "admin@cabletalks.com",
    password: "Admin@123",
    firstName: "Admin",
    lastName: "Cable Talks",
    phone: "0123456789",
    role: "admin",
    isVerified: true,
    status: "active"
};

async function seedDatabase() {
    try {
        console.log('🌱 Bắt đầu seed database...');
        
        // Xóa dữ liệu cũ
        console.log('🗑️  Xóa dữ liệu cũ...');
        await Category.deleteMany({});
        await Product.deleteMany({});
        await News.deleteMany({});
        await User.deleteMany({});
        await Service.deleteMany({});
        await Coupon.deleteMany({});
        
        // Seed categories
        console.log('📂 Seed categories...');
        const seededCategories = await Category.insertMany(categories);
        console.log(`✅ Đã tạo ${seededCategories.length} categories`);
        
        // Seed products
        console.log('📦 Seed products...');
        const seededProducts = await Product.insertMany(products);
        console.log(`✅ Đã tạo ${seededProducts.length} products`);
        
        // Seed news
        console.log('📰 Seed news...');
        const seededNews = await News.insertMany(news);
        console.log(`✅ Đã tạo ${seededNews.length} news`);
        
        // Seed services
        console.log('🔧 Seed services...');
        const seededServices = await Service.insertMany(services);
        console.log(`✅ Đã tạo ${seededServices.length} services`);
        
        // Seed coupons
        console.log('🎫 Seed coupons...');
        const seededCoupons = await Coupon.insertMany(coupons);
        console.log(`✅ Đã tạo ${seededCoupons.length} coupons`);
        
        // Seed admin user
        console.log('👤 Seed admin user...');
        const admin = new User(adminUser);
        await admin.save();
        console.log('✅ Đã tạo admin user');
        
        console.log('\n🎉 Seed database hoàn thành!');
        console.log('\n📊 Thống kê dữ liệu đã tạo:');
        console.log(`   - Categories: ${seededCategories.length}`);
        console.log(`   - Products: ${seededProducts.length}`);
        console.log(`   - News: ${seededNews.length}`);
        console.log(`   - Services: ${seededServices.length}`);
        console.log(`   - Coupons: ${seededCoupons.length}`);
        console.log(`   - Admin user: 1`);
        
        console.log('\n🔑 Thông tin đăng nhập admin:');
        console.log(`   Email: ${adminUser.email}`);
        console.log(`   Password: ${adminUser.password}`);
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Lỗi khi seed database:', error);
        process.exit(1);
    }
}

seedDatabase();
