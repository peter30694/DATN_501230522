const Product = require('../../models/product-mongoose');
const Order = require('../../models/order-mongoose');
const User = require('../../models/user-mongoose');
const Service = require('../../models/service-mongoose');
const Review = require('../../models/review-mongoose');
const Coupon = require('../../models/coupon-mongoose');
const Contact = require('../../models/contact-mongoose');
const Category = require('../../models/category');
const { getDb } = require('../../util/database');
const { generateDashboardReportPDF } = require('../../util/pdf');
const fs = require('fs');


exports.getDashboard = async (req, res) => {
  try {
    // Lấy dữ liệu
    const products = await Product.find({});
    const orders = await Order.find({}).lean();
    const users = await User.find({}).lean();
    const servicesResult = { services: await Service.find({}).lean(), total: await Service.countDocuments({}) };
    const allReviews = await Review.find({}).lean();
    const coupons = await Coupon.find({}).lean();
    const newsletterSubscribers = await Contact.find({ isNewsletterSubscriber: true }).lean();

    // Lấy danh mục cáp điện
    let categories = [];
    try {
      categories = await Category.find({});
    } catch (err) {
      console.log('Không thể lấy danh mục từ MongoDB:', err);
      categories = [];
    }

    // Tổng hợp thống kê cơ bản
    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalUsers = users.length;
    const totalServices = servicesResult.total || 0;
    const totalReviews = allReviews.length;
    const totalCoupons = coupons.length;
    const totalNewsletterSubscribers = newsletterSubscribers.length;
    const totalRevenue = orders.filter(o => o.paymentStatus === 'paid' || o.paymentStatus === 'completed').reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;

    // Thống kê đơn hàng
    const paidOrders = orders.filter(o => o.paymentStatus === 'paid' || o.paymentStatus === 'completed').length;
    const pendingPaymentOrders = orders.filter(o => o.paymentStatus === 'pending' || o.paymentStatus === 'awaiting').length;
    const processingOrders = orders.filter(o => o.status === 'processing').length;
    const deliveredOrders = orders.filter(o => o.status === 'delivered').length;
    const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;

    // Thống kê đánh giá
    const approvedReviews = Array.isArray(allReviews) ? allReviews.filter(r => r.status === 'approved').length : 0;
    const pendingReviews = Array.isArray(allReviews) ? allReviews.filter(r => r.status === 'pending').length : 0;
    // Log kiểm tra trạng thái review
    console.log('DEBUG REVIEW:', {
      allStatuses: Array.isArray(allReviews) ? allReviews.map(r => r.status) : [],
      approvedReviews,
      pendingReviews,
      total: Array.isArray(allReviews) ? allReviews.length : 0
    });

    // Thống kê coupon
    const now = new Date();
    const activeCoupons = coupons.filter(c => c.isActive && c.startDate <= now && c.endDate >= now).length;
    const expiringCoupons = coupons.filter(c => c.isActive && c.endDate && (c.endDate - now) / (1000 * 60 * 60 * 24) <= 7 && c.endDate >= now).length;

    // Thống kê tồn kho cáp điện
    const outOfStockProducts = products.filter(p => !p.stockQuantity || p.stockQuantity === 0).length;
    const lowStockProducts = products.filter(p => p.stockQuantity > 0 && p.stockQuantity <= 10).length;
    const totalStockValue = products.reduce((sum, p) => sum + ((p.price || 0) * (p.stockQuantity || 0)), 0);

    // Thống kê dịch vụ
    const activeServices = Array.isArray(servicesResult.services) ? servicesResult.services.filter(s => s.status === 'active').length : 0;

    // Lấy sản phẩm phổ biến và doanh thu theo tháng
    const popularProducts = await Order.getPopularProducts ? await Order.getPopularProducts(5) : [];
    const monthlyRevenueArr = await Order.getMonthlyRevenue ? await Order.getMonthlyRevenue() : [];

    // Tính doanh thu tháng hiện tại
    let thisMonthRevenue = 0;
    if (Array.isArray(monthlyRevenueArr)) {
      const now = new Date();
      const thisMonth = now.getMonth() + 1;
      const thisYear = now.getFullYear();
      const found = monthlyRevenueArr.find(r => {
        if (!r.month) return false;
        const [m, y] = r.month.split('/');
        return parseInt(m) === thisMonth && parseInt(y) === thisYear;
      });
      thisMonthRevenue = found ? found.revenue : 0;
    }

    // Thống kê doanh thu theo loại cáp
    const revenueByCategory = {};
    categories.forEach(category => {
      const categoryProducts = products.filter(p => p.category === category.name || p.category === category.slug);
      const categoryRevenue = orders
        .filter(o => o.paymentStatus === 'paid' || o.paymentStatus === 'completed')
        .reduce((sum, order) => {
          const categoryItems = order.items.filter(item => {
            const product = products.find(p => p._id.toString() === item.productId.toString());
            return product && (product.category === category.name || product.category === category.slug);
          });
          return sum + categoryItems.reduce((itemSum, item) => itemSum + (item.price * item.quantity), 0);
        }, 0);
      
      revenueByCategory[category.name || category.slug] = {
        name: category.name || category.slug,
        revenue: categoryRevenue,
        productCount: categoryProducts.length,
        stockValue: categoryProducts.reduce((sum, p) => sum + ((p.price || 0) * (p.stockQuantity || 0)), 0)
      };
    });

    // Thống kê tồn kho sản phẩm cáp điện
    const inventoryStats = {
      totalProducts,
      outOfStock: outOfStockProducts,
      lowStock: lowStockProducts,
      inStock: totalProducts - outOfStockProducts,
      totalStockValue,
      averagePrice: totalProducts > 0 ? (products.reduce((sum, p) => sum + (p.price || 0), 0) / totalProducts) : 0
    };

    // Lấy lịch sử đặt dịch vụ điện
    const serviceBookings = [];
    try {
      const Booking = require('../../models/booking-mongoose');
      const bookings = await Booking.find({}).sort({ createdAt: -1 }).limit(20).lean();
      serviceBookings.push(...bookings);
    } catch (err) {
      console.log('Không thể lấy bookings:', err);
    }

    // Lấy 5 đơn hàng mới nhất
    const recentOrders = orders
      .slice()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    const stats = {
      totalProducts,
      totalOrders,
      totalUsers,
      totalServices,
      totalReviews,
      totalCoupons,
      totalNewsletterSubscribers,
      totalRevenue,
      pendingOrders,
      paidOrders,
      pendingPaymentOrders,
      processingOrders,
      deliveredOrders,
      cancelledOrders,
      approvedReviews,
      pendingReviews,
      activeCoupons,
      expiringCoupons,
      outOfStockProducts,
      lowStockProducts,
      totalStockValue,
      activeServices,
      monthlyRevenue: thisMonthRevenue
    };

    console.log('Render dashboard with:', { stats, popularProducts, monthlyRevenueArr, recentOrders });
    res.render('admin/dashboard', {
      pageTitle: 'Trang quản trị - Cáp Điện',
      path: '/admin/dashboard',
      stats,
      popularProducts,
      topProducts: popularProducts,
      monthlyRevenue: monthlyRevenueArr,
      monthlyStats: monthlyRevenueArr,
      recentOrders,
      revenueByCategory,
      inventoryStats,
      serviceBookings,
      categories,
      isAuthenticated: req.session.user ? true : false,
      isAdmin: req.session.user && req.session.user.role === 'admin',
      user: req.session.user || null
    });
  } catch (err) {
    console.error('Lỗi khi render dashboard:', err);
    res.status(500).render('error/500', {
      pageTitle: 'Lỗi',
      path: '/error',
      message: 'Không thể tải trang dashboard: ' + err.message,
      isAuthenticated: req.session.user ? true : false,
      isAdmin: req.session.user && req.session.user.role === 'admin',
      user: req.session.user || null
    });
  }
};

exports.exportDashboardPDF = async (req, res) => {
    try {
        const { stats, popularProducts, monthlyRevenue } = await getDashboardData();
        const filePath = await generateDashboardReportPDF({
            ...stats,
            topProducts: popularProducts,
            monthlyStats: monthlyRevenue
        });

        // Đọc file PDF thành buffer
        const pdfBuffer = fs.readFileSync(filePath);

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=dashboard-report.pdf');
        res.send(pdfBuffer);
    } catch (err) {
        console.error('Lỗi khi xuất PDF trang tổng quan:', err);
        res.status(500).send('Lỗi khi xuất PDF trang tổng quan');
    }
};

async function getDashboardData() {
    const [products, orders, users, servicesResult, reviewsResult, coupons, newsletterSubscribers] = await Promise.all([
      Product.find({}).lean(),
      Order.find({}).lean(),
      User.find({}).lean(),
      (async () => ({ services: await Service.find({}).lean(), total: await Service.countDocuments({}) }))(),
      (async () => ({ reviews: await Review.find({}).lean(), total: await Review.countDocuments({}) }))(),
      Coupon.find({}).lean(),
      Contact.find({ isNewsletterSubscriber: true }).lean()
    ]);

    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalUsers = users.length;
    const totalServices = servicesResult.total || 0;
    const totalReviews = reviewsResult.total || 0;
    const totalCoupons = coupons.length;
    const totalNewsletterSubscribers = newsletterSubscribers.length;
    const totalRevenue = orders.filter(o => o.paymentStatus === 'paid' || o.paymentStatus === 'completed').reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const popularProducts = await Order.getPopularProducts(5);
    const monthlyRevenue = await Order.getMonthlyRevenue();

    return {
        stats: { totalProducts, totalOrders, totalUsers, totalServices, totalReviews, totalRevenue, totalCoupons, totalNewsletterSubscribers, pendingOrders },
        popularProducts,
        monthlyRevenue
    };
} 