const mongoose = require('mongoose');
const News = require('../models/news');

// Kết nối MongoDB
mongoose.connect('mongodb+srv://ITCschool:8GZ4Vs2IufF9uwFY@cluster0.unzei.mongodb.net/Shop?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Mongoose connected!');
}).catch(err => {
  console.error('Mongoose connection error:', err);
});

const sampleNews = [
  {
    title: "Khai trương cửa hàng mới tại Hà Nội",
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
  },
  {
    title: "Cảnh báo sự cố điện trong mùa mưa",
    content: `
      <p>Thời gian gần đây, các sự cố điện như chập điện, rò rỉ điện đang có dấu hiệu gia tăng, đặc biệt trong mùa mưa ẩm.</p>
      <p><b>Dấu hiệu nhận biết:</b></p>
      <ul class="list-disc pl-6 mb-4">
        <li>Thiết bị: Phát ra tiếng rít, mùi khét, tia lửa điện.</li>
        <li>Hệ thống: Đèn nhấp nháy, CB nhảy liên tục, điện yếu.</li>
      </ul>
      <p><b>Phòng tránh:</b></p>
      <ul class="list-disc pl-6 mb-4">
        <li>Kiểm tra định kỳ hệ thống điện và thiết bị.</li>
        <li>Giữ vệ sinh tủ điện, ổ cắm sạch sẽ.</li>
        <li>Hạn chế sử dụng thiết bị ngoài trời khi trời mưa.</li>
      </ul>
      <p>Nếu phát hiện sự cố điện, hãy ngắt điện và gọi thợ điện chuyên nghiệp để được xử lý kịp thời.</p>
    `,
    imageUrl: "/images/gallery-4.jpg",
    category: "An toàn",
    author: "Dr. Trần Thị B",
    status: "published",
    views: 2100
  },
  {
    title: "Workshop: Lắp đặt hệ thống điện cơ bản miễn phí cuối tuần này!",
    content: `
      <p>Cable Talks tổ chức workshop miễn phí "Lắp đặt hệ thống điện cơ bản" vào Chủ nhật tuần này tại cửa hàng. Chương trình dành cho tất cả khách hàng quan tâm và đang có dự án điện.</p>
      <p><b>Nội dung workshop:</b></p>
      <ul class="list-disc pl-6 mb-4">
        <li>Giới thiệu các tiêu chuẩn an toàn điện, không rủi ro.</li>
        <li>Thực hành lắp đặt cơ bản: đấu nối, bảo vệ, kiểm tra...</li>
        <li>Giải đáp thắc mắc về kỹ thuật và thiết kế hệ thống.</li>
        <li>Giao lưu, chia sẻ kinh nghiệm giữa các kỹ sư điện.</li>
      </ul>
      <p><b>Thời gian:</b> 9h00 - 11h30, Chủ nhật ngày 21/07/2024</p>
      <p><b>Địa điểm:</b> Cable Talks, 123 Đường Láng, Hà Nội</p>
      <p class="mt-4">Đăng ký ngay tại quầy lễ tân hoặc qua hotline: 0123 456 789. Số lượng có hạn!</p>
    `,
    imageUrl: "/images/gallery-5.jpg",
    category: "Sự kiện",
    author: "Cable Talks",
    status: "published",
    views: 750
  },
  {
            title: "Cable Talks đồng hành cùng chương trình 'Triển lãm điện công nghiệp 2024'",
    content: `
      <p>Triển lãm điện công nghiệp 2024 sẽ diễn ra vào ngày 28/07/2024 tại Trung tâm Triển lãm Quốc tế, Hà Nội với sự tham gia của hàng ngàn kỹ sư và chuyên gia điện.</p>
      <p>Cable Talks hân hạnh đồng hành cùng chương trình với nhiều hoạt động hấp dẫn:</p>
      <ul class="list-disc pl-6 mb-4">
        <li>Gian hàng trải nghiệm sản phẩm mới, nhận quà tặng miễn phí.</li>
        <li>Cuộc thi "Giải pháp điện sáng tạo" với nhiều phần thưởng giá trị.</li>
        <li>Demo lắp đặt hệ thống điện miễn phí.</li>
        <li>Giao lưu với các chuyên gia thiết kế và lắp đặt hệ thống điện.</li>
      </ul>
      <p>Đừng bỏ lỡ sự kiện lớn nhất năm dành cho cộng đồng điện! Hẹn gặp bạn tại Triển lãm điện công nghiệp 2024.</p>
    `,
    imageUrl: "/images/gallery-6.jpg",
    category: "Sự kiện",
    author: "Cable Talks",
    status: "published",
    views: 980
  }
];

async function seedNews() {
  try {
    console.log('Bắt đầu thêm tin tức mẫu...');
    
    // Xóa tất cả tin tức cũ (tùy chọn)
    await News.deleteMany({});
    console.log('Đã xóa tin tức cũ');
    
    // Thêm tin tức mẫu
    for (const newsData of sampleNews) {
      const news = new News(newsData);
      await news.save();
      console.log(`Đã thêm tin tức: ${newsData.title}`);
    }
    
    console.log('Hoàn thành thêm tin tức mẫu!');
    process.exit(0);
  } catch (error) {
    console.error('Lỗi khi thêm tin tức mẫu:', error);
    process.exit(1);
  }
}

seedNews(); 