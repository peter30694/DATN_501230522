const Contact = require('../../models/contact-mongoose');

exports.getNewsletterSubscribers = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 50;
        const subscribers = await Contact.findNewsletterSubscribers(page, limit);
        const total = await Contact.countDocuments({ isNewsletterSubscriber: true });
        res.render('admin/newsletter-subscribers', {
            pageTitle: 'Danh sách nhận tin',
            path: '/admin/newsletter',
            subscribers: subscribers,
            totalCount: total,
            currentPage: page,
            totalPages: Math.ceil(total / limit)
        });
    } catch (err) {
        next(err);
    }
};

exports.sendNewsletter = async (req, res, next) => {
    try {
        const { subject, content } = req.body;
        const page = 1;
        const limit = 10000; // lấy tối đa
        const subscribers = await Contact.findNewsletterSubscribers(page, limit);
        // TODO: tích hợp gửi email hàng loạt
        console.log('Sending newsletter to:', subscribers.length, 'subscribers');
        res.redirect('/admin/newsletter');
    } catch (err) {
        next(err);
    }
}; 