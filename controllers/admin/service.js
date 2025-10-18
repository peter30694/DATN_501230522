const Service = require('../../models/service-mongoose');
const Booking = require('../../models/booking-mongoose');
const mongoose = require('mongoose');

exports.getServices = async (req, res, next) => {
    try {
        const tab = req.query.tab || 'services';
        const search = req.query.search || '';
        const category = req.query.category || '';
        const status = req.query.status || '';
        const sort = req.query.sort || '';
        const validCategories = ['Lắp đặt điện', 'Sửa chữa điện', 'Bảo trì điện', 'Tư vấn thiết kế', 'Kiểm tra an toàn', 'Khác'];
        const page = parseInt(req.query.page, 10) || 1;
        const limit = 10;
        // Sử dụng Mongoose để fetch services
        let filter = {};
        if (category && category !== '') filter.category = category;
        if (status && status !== '') filter.status = status;
        if (search && search !== '') {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }
        
        const skip = (page - 1) * limit;
        const services = await Service.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        const total = await Service.countDocuments(filter);
        const totalPages = Math.ceil(total / limit) || 1;
        const hasPrevPage = page > 1;
        const hasNextPage = page < totalPages;
        const prevPage = hasPrevPage ? page - 1 : null;
        const nextPage = hasNextPage ? page + 1 : null;
        const totalServices = total;
        const bookingsRaw = await Booking.find({})
            .sort({ createdAt: -1 })
            .limit(20)
            .populate('userId', 'firstName lastName email phone')
            .populate('serviceId', 'title description price imageUrl');
        // Bookings đã được populate, không cần xử lý thêm
        const bookings = bookingsRaw.map(b => {
            // Map serviceId thành service object nếu đã populate
            const service = b.serviceId && typeof b.serviceId === 'object' ? b.serviceId : null;
            return { 
                ...b.toObject ? b.toObject() : b, 
                service: service 
            };
        });
        // Generate page numbers for pagination
        const pageNumbers = [];
        const maxVisiblePages = 5;
        let startPage = Math.max(1, page - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }
        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i);
        }

        res.render('admin/services', {
            pageTitle: 'Quản lý dịch vụ điện',
            path: '/admin/services',
            services: services.map(service => ({
                ...service.toObject(),
                name: service.title // Map title to name for compatibility
            })),
            categories: validCategories,
            category: category,
            status: status,
            sort: sort,
            tab: tab,
            search: search,
            totalPages,
            currentPage: page,
            total,
            totalServices,
            bookings,
            hasPrevPage,
            hasNextPage,
            prevPage,
            nextPage,
            pageNumbers,
            limit
        });
    } catch (err) {
        next(err);
    }
};

exports.getAddService = (req, res, next) => {
    res.render('admin/add-service', {
        pageTitle: 'Thêm dịch vụ điện',
        path: '/admin/services/add',
        editing: false
    });
};

exports.postAddService = async (req, res, next) => {
    try {
        console.log('=== DEBUG postAddService ===');
        console.log('req.file:', req.file);
        console.log('req.body:', req.body);
        
        const {
            name = '',
            description = '',
            fullDescription = '',
            price = '0',
            unit = '',
            warranty = '',
            category = 'general',
            status = 'active'
        } = req.body;
        
        // Log kiểm tra dữ liệu đầu vào
        console.log('Thêm dịch vụ điện mới:', { name, description, fullDescription, price, unit, warranty, category, status });
        if (!name || !description || !fullDescription || !price || !unit || !category || !status) {
            console.warn('⚠️ Thiếu trường thông tin khi thêm dịch vụ điện!');
        }
        
        // Tạo service object cho Mongoose
        const serviceData = {
            title: String(name || ''),
            description: String(description || ''),
            content: String(fullDescription || ''),
            price: isNaN(Number(price)) ? 0 : parseFloat(price),
            category: String(category || 'general'),
            status: String(status || 'active'),
            duration: 60 // Default duration
        };

        // Xử lý hình ảnh nếu có file được upload
        if (req.file) {
            serviceData.imageUrl = `/images/services/${req.file.filename}`;
            console.log('✅ Thêm hình ảnh cho dịch vụ mới:', serviceData.imageUrl);
        } else {
            // Sử dụng hình ảnh mặc định nếu không có file upload
            serviceData.imageUrl = '/images/services/default-service.jpg';
            console.log('🔄 Sử dụng hình ảnh mặc định cho dịch vụ mới');
        }

        const newService = new Service(serviceData);
        await newService.save();
        res.redirect('/admin/services');
    } catch (err) {
        next(err);
    }
};

exports.getEditService = async (req, res, next) => {
    try {
        const service = await Service.findById(req.params.serviceId);
        if (!service) {
            return res.redirect('/admin/services');
        }
        res.render('admin/edit-service', {
            pageTitle: 'Chỉnh sửa dịch vụ điện',
            path: '/admin/services',
            editing: true,
            service: {
                _id: service._id,
                name: service.title,
                description: service.description,
                fullDescription: service.content,
                price: service.price,
                category: service.category,
                status: service.status,
                imageUrl: service.imageUrl,
                bookings: service.bookings,
                rating: service.rating,
                reviews: service.reviews,
                createdAt: service.createdAt
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.postEditService = async (req, res, next) => {
    try {
        console.log('=== DEBUG postEditService ===');
        console.log('req.file:', req.file);
        console.log('req.body:', req.body);
        
        const { serviceId, name, description, fullDescription, price, unit, warranty, category, status, currentImage } = req.body;
        
        const updatedService = {
            title: String(name),
            description: String(description),
            content: String(fullDescription),
            price: parseFloat(price),
            category: String(category),
            status: String(status),
            updatedAt: new Date()
        };

        // Xử lý cập nhật hình ảnh nếu có file mới được upload
        if (req.file) {
            // Có file mới được upload
            updatedService.imageUrl = `/images/services/${req.file.filename}`;
            console.log('✅ Cập nhật hình ảnh mới:', updatedService.imageUrl);
        } else if (currentImage) {
            // Giữ nguyên hình ảnh hiện tại
            updatedService.imageUrl = currentImage;
            console.log('🔄 Giữ nguyên hình ảnh hiện tại:', currentImage);
        } else {
            console.log('⚠️ Không có hình ảnh nào được xử lý');
        }

        console.log('serviceId:', serviceId);
        console.log('Dữ liệu cập nhật dịch vụ điện:', updatedService);
        await Service.findByIdAndUpdate(serviceId, updatedService);
        res.redirect('/admin/services');
    } catch (err) {
        next(err);
    }
};

exports.deleteService = async (req, res, next) => {
    try {
        const { serviceId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(serviceId)) {
            return res.status(400).json({ message: 'ID không hợp lệ' });
        }
        await Service.findByIdAndDelete(serviceId);
        res.status(200).json({ message: 'Success!' });
    } catch (err) {
        console.error('Lỗi khi xóa dịch vụ điện:', err);
        res.status(500).json({ message: 'Deleting service failed.', error: err.message });
    }
};

// ===== QUẢN LÝ BOOKING DỊCH VỤ ĐIỆN =====

// Lấy danh sách booking với filter
exports.getBookings = async (req, res, next) => {
    try {
        const status = req.query.status || '';
        const page = parseInt(req.query.page) || 1;
        const limit = 20;
        const skip = (page - 1) * limit;

        let filter = {};
        if (status && status !== 'all') {
            filter.status = status;
        }

        const bookingsDocs = await Booking.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .populate('serviceId', 'title description price imageUrl')
            .populate('userId', 'firstName lastName email phone');

        const bookingsWithService = bookingsDocs.map(doc => {
            const obj = doc.toObject ? doc.toObject() : doc;
            return {
                ...obj,
                service: obj.serviceId && typeof obj.serviceId === 'object' ? obj.serviceId : null
            };
        });

        res.render('admin/bookings', {
            pageTitle: 'Quản lý đặt lịch dịch vụ điện',
            path: '/admin/bookings',
            bookings: bookingsWithService,
            currentPage: page,
            status: status,
            isAuthenticated: req.session.user ? true : false,
            isAdmin: req.session.user && req.session.user.role === 'admin'
        });
    } catch (err) {
        next(err);
    }
};

// Cập nhật trạng thái booking
exports.updateBookingStatus = async (req, res, next) => {
    try {
        const { bookingId } = req.params;
        const { status } = req.body;
        
        if (!mongoose.Types.ObjectId.isValid(bookingId)) {
            return res.status(400).json({ 
                success: false, 
                message: 'ID booking không hợp lệ' 
            });
        }

        // Kiểm tra trạng thái hợp lệ
        const validStatuses = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ 
                success: false, 
                message: 'Trạng thái không hợp lệ' 
            });
        }

        // Cập nhật trạng thái booking bằng Mongoose
        await Booking.findByIdAndUpdate(bookingId, { status, updatedAt: new Date() });
        
        res.json({ 
            success: true, 
            message: `Đã cập nhật trạng thái booking thành: ${status}` 
        });
    } catch (err) {
        console.error('Lỗi khi cập nhật trạng thái booking:', err);
        res.status(500).json({ 
            success: false, 
            message: 'Có lỗi xảy ra khi cập nhật trạng thái' 
        });
    }
};

// Lấy thống kê booking
exports.getBookingStats = async (req, res, next) => {
    try {
        // Thống kê theo trạng thái
        const stats = await Booking.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            }
        ]);

        // Thống kê theo tháng (dùng bookingDate nếu có)
        const monthlyStats = await Booking.aggregate([
            {
                $group: {
                    _id: {
                        year: { $year: '$bookingDate' },
                        month: { $month: '$bookingDate' }
                    },
                    count: { $sum: 1 }
                }
            },
            { $sort: { '_id.year': -1, '_id.month': -1 } },
            { $limit: 12 }
        ]);

        // Thống kê theo dịch vụ
        const serviceStats = await Booking.aggregate([
            {
                $lookup: {
                    from: 'services',
                    localField: 'serviceId',
                    foreignField: '_id',
                    as: 'service'
                }
            },
            { $unwind: '$service' },
            {
                $group: {
                    _id: '$service.title',
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } },
            { $limit: 10 }
        ]);

        res.json({
            success: true,
            data: {
                statusStats: stats,
                monthlyStats: monthlyStats,
                serviceStats: serviceStats
            }
        });
    } catch (err) {
        console.error('Lỗi khi lấy thống kê booking:', err);
        res.status(500).json({ 
            success: false, 
            message: 'Có lỗi xảy ra khi lấy thống kê' 
        });
    }
};

// Xóa booking
exports.deleteBooking = async (req, res, next) => {
    try {
        const { bookingId } = req.params;
        
        if (!mongoose.Types.ObjectId.isValid(bookingId)) {
            return res.status(400).json({ 
                success: false, 
                message: 'ID booking không hợp lệ' 
            });
        }

        await Booking.findByIdAndDelete(bookingId);
        
        res.json({ 
            success: true, 
            message: 'Đã xóa booking thành công' 
        });
    } catch (err) {
        console.error('Lỗi khi xóa booking:', err);
        res.status(500).json({ 
            success: false, 
            message: 'Có lỗi xảy ra khi xóa booking' 
        });
    }
}; 