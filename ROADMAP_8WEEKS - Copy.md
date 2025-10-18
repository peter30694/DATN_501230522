# Lộ trình hoàn thành dự án trong 8 tuần (Roadmap)

Dự án: Node.js/Express/MongoDB với EJS views, quản trị và tính năng thương mại điện tử/dịch vụ.
Mục tiêu: Chuẩn hóa, hoàn thiện, tối ưu, viết tài liệu và chuẩn bị bảo vệ đồ án tốt nghiệp.

Tài liệu liên quan: `docs/SRS.md`, `docs/ARCHITECTURE.md`, `docs/TEST_PLAN.md`, `docs/SECURITY_CHECKLIST.md`, `docs/DEPLOYMENT_GUIDE.md`, `docs/DEMO_SCRIPT.md`, `docs/SLIDES_OUTLINE.md`, `docs/ENV.example`.

Thích ứng miền cáp điện: xem `docs/DOMAIN_ADAPTATION.md` để biết thuộc tính kỹ thuật, reel, báo giá theo mét/cuộn, CO/CQ.

## Tổng quan hệ thống hiện tại
- Backend: Express (`app.js`), Router trong `routes/*`, Controller trong `controllers/*`, Middleware tại `middleware/*`.
- Dữ liệu: MongoDB, model trong `models/*`, helper DB tại `util/database.js`.
- View: EJS tại `views/*`, asset công khai `public/*`.
- Tiện ích: `util/*` (upload, logger, email, thanh toán VNPAY, PDF...).
- Scripts: `scripts/*` để seed/migrate/đồng bộ dữ liệu.
- Log: `logs/*` phân loại access/app/debug/error theo ngày.

---

## Tuần 1 — Khởi động & Chuẩn hóa nền tảng
- Mục tiêu: Thiết lập môi trường, hiểu kiến trúc, khóa phạm vi và kế hoạch chi tiết.
- Công việc chi tiết:
  - Cài và chạy dự án: `npm install`, tạo `.env` dựa trên `docs/ENV.example`, cấu hình `util/database.js` trỏ MongoDB local/Atlas.
  - Chạy `scripts/setup-database.js`, `scripts/seed-database.js` và kiểm tra các collection chính (users, products, services, orders, news...).
  - Khảo sát mã nguồn: sơ đồ hóa luồng Router → Controller → Model/Util; rà soát `middleware/errorHandler.js`, `util/logger.js`.
  - Xác định phạm vi tính năng bắt buộc/nâng cao; liệt kê KPI & tiêu chí chấp nhận trong `docs/SRS.md`.
  - Lập backlog theo epics (Auth, Shop, Service, News, Admin, Payment, Observability, Docs) và chia nhỏ issue.
- Tiêu chí nghiệm thu chi tiết:
  - Chạy local ổn định, seed dữ liệu thành công; có sơ đồ kiến trúc cơ bản.
  - Backlog/Kanban sẵn sàng; SRS có mục tiêu/KPI rõ.
- Rủi ro & lưu ý:
  - Lỗi môi trường (Windows path, quyền uploads) → kiểm tra quyền thư mục, tránh path lạ.
  - Biến môi trường thiếu → đối chiếu `docs/ENV.example`.
- Lịch gợi ý theo ngày:
  - Ngày 1: Thiết lập môi trường, cài deps, cấu hình `.env`.
  - Ngày 2: Seed DB, kiểm tra routes chính chạy OK.
  - Ngày 3: Vẽ sơ đồ kiến trúc, rà soát models.
  - Ngày 4: Hoàn thiện SRS (phạm vi, KPI).
  - Ngày 5–6: Tạo backlog/Kanban, ước lượng, chốt kế hoạch.

## Tuần 2 — Phân tích kiến trúc & Thiết kế chi tiết
- Mục tiêu: Chuẩn hóa mô hình dữ liệu và luồng nghiệp vụ; thiết kế test plan.
- Công việc chi tiết:
  - Rà soát models và index; đề xuất index cho tìm kiếm, lọc, order listing.
  - Chuẩn hóa error handling/logging xuyên suốt; quy ước trả lỗi và mã trạng thái.
  - Viết Test Plan tại `docs/TEST_PLAN.md` (unit/integration/e2e) + KPI (P0/P1/P2).
  - Định nghĩa kiểm soát bảo mật chủ chốt, cập nhật `docs/SECURITY_CHECKLIST.md`.
- Tiêu chí nghiệm thu chi tiết:
  - `docs/ARCHITECTURE.md` cập nhật data model và luồng chính; Test Plan đủ case P0.
- Rủi ro & lưu ý:
  - Query chậm do thiếu index → benchmark trên dữ liệu seed, ghi nhận.
- Lịch gợi ý theo ngày:
  - Ngày 1: Rà models, xác định trường cần index.
  - Ngày 2: Rà soát routes ↔ controllers, chuẩn hóa lỗi.
  - Ngày 3–4: Soạn Test Plan (unit/integration/e2e).
  - Ngày 5–6: Soạn Security Checklist bản nháp; rà soát lại.

## Tuần 3 — Ổn định tính năng cốt lõi (Shop, Service, News)
- Mục tiêu: Hoàn thiện các luồng chính phía người dùng, bổ sung bộ lọc kỹ thuật cáp.
- Công việc chi tiết (cộng thêm miền cáp):
  - Thêm trường lọc: `coreCount`, `crossSectionMm2`, `ratedVoltage`, `standard`, `conductorMaterial`.
  - Tạo component so sánh nhanh 2–3 sản phẩm cáp (view EJS đơn giản).
  - Seed 3–5 dòng cáp, nhiều tiết diện; thêm index kỹ thuật theo `docs/ARCHITECTURE.md`.
- Tiêu chí nghiệm thu bổ sung:
  - Lọc kết hợp nhiều tiêu chí trả kết quả đúng dưới ~700ms local.
- Rủi ro & lưu ý:
  - Ảnh thiếu/đường dẫn sai → dùng placeholder và scripts sync; phân trang giới hạn bảo vệ server.
- Lịch gợi ý theo ngày:
  - Ngày 1–2: Danh sách + phân trang + lọc.
  - Ngày 3: Chi tiết sản phẩm/dịch vụ/news.
  - Ngày 4: Đồng bộ ảnh, placeholder.
  - Ngày 5–6: UX/kiểm thử thủ công toàn bộ flow.

## Tuần 4 — Giỏ hàng, Đơn hàng, Thanh toán (VNPAY) & Email/PDF
- Mục tiêu: Hoàn thiện checkout, thanh toán, thông báo; thêm “báo giá nhanh theo mét/cuộn”.
- Công việc chi tiết (cộng thêm miền cáp):
  - Form báo giá: nhập mét, tính bậc giá + `cutFeePerCut`; tạo PDF báo giá (validity N ngày).
  - Hiển thị link datasheet/CO-CQ trong chi tiết và đính kèm trong PDF báo giá nếu cần.
- Tiêu chí nghiệm thu bổ sung:
  - Tính giá bậc và phí cắt lẻ chính xác; PDF báo giá đầy đủ thông số.
- Rủi ro & lưu ý:
  - Lệch thời gian/secret VNPAY → đồng bộ giờ, đối chiếu thông số, log chữ ký.
- Lịch gợi ý theo ngày:
  - Ngày 1: Giỏ hàng + validate stock.
  - Ngày 2: Tạo đơn hàng pending + tính tổng.
  - Ngày 3–4: Tích hợp VNPAY + callback.
  - Ngày 5: Email + PDF.
  - Ngày 6: Kiểm thử tích hợp theo `docs/TEST_PLAN.md`.

## Tuần 5 — Trang quản trị (Admin) & Quy trình vận hành
- Mục tiêu: Củng cố module admin; quản lý reels/lô đơn giản.
- Công việc chi tiết (cộng thêm miền cáp):
  - Quản lý reels: tạo/cập nhật `lengthTotal`, `lengthRemaining`, `batchNo`; trạng thái reel.
  - Gợi ý reel khi đặt lẻ để tối ưu hao hụt (heuristic đơn giản: chọn reel có `lengthRemaining` gần với yêu cầu nhất nhưng đủ dài).
  - Upload CO/CQ, datasheet PDF; gắn với sản phẩm hoặc batch.
- Tiêu chí nghiệm thu bổ sung:
  - Đặt lẻ cập nhật `lengthRemaining` đúng; admin có thể điều chỉnh reels thủ công khi cần.
- Rủi ro & lưu ý:
  - Thiếu kiểm soát quyền → rà soát middleware và view.
- Lịch gợi ý theo ngày:
  - Ngày 1–2: CRUD danh mục chính (product/service/news/coupon).
  - Ngày 3: User/admin quyền hạn.
  - Ngày 4: Đơn hàng + tồn kho.
  - Ngày 5–6: Kiểm thử UI admin và luồng vận hành.

## Tuần 6 — Tối ưu hiệu năng, bảo mật & Observability
- Mục tiêu: Tối ưu và hoàn thiện giám sát.
- Công việc chi tiết:
  - Thêm index, tối ưu query/aggregation; cache nhẹ nếu phù hợp.
  - Nén, cache tĩnh; tối ưu ảnh; giới hạn phân trang.
  - Log theo request id; healthcheck; rà soát secrets `.env`.
- Tiêu chí nghiệm thu chi tiết:
  - TTFB giảm; error rate thấp; log/healthcheck hoạt động.
- Rủi ro & lưu ý:
  - Tối ưu quá mức trước hạn → tập trung P0/P1 trước.
- Lịch gợi ý theo ngày:
  - Ngày 1–2: Index + tối ưu query.
  - Ngày 3: Tối ưu static, ảnh.
  - Ngày 4: Bổ sung log/healthcheck.
  - Ngày 5–6: Benchmark trước/sau và ghi nhận.

## Tuần 7 — Kiểm thử tổng thể, sửa lỗi & Viết tài liệu
- Mục tiêu: Đảm bảo chất lượng đầu-cuối và tài liệu.
- Công việc chi tiết:
  - Chạy toàn bộ test theo `docs/TEST_PLAN.md`; sửa lỗi P0/P1; regression.
  - Hoàn thiện tài liệu `docs/*`; cập nhật hướng dẫn triển khai.
- Tiêu chí nghiệm thu chi tiết:
  - Test P0 pass 100%; không lỗi 5xx trong các flow chính; docs cập nhật.
- Rủi ro & lưu ý:
  - Thiếu test biên → mở rộng seed và case.
- Lịch gợi ý theo ngày:
  - Ngày 1–3: Unit/Integration.
  - Ngày 4–5: E2E + sửa lỗi.
  - Ngày 6: Rà soát tài liệu & checklist nộp.

## Tuần 8 — Đóng gói, Demo & Chuẩn bị bảo vệ
- Mục tiêu: Đóng gói sản phẩm, luyện demo, chuẩn bị Q&A.
- Công việc chi tiết:
  - Đóng gói/triển khai theo `docs/DEPLOYMENT_GUIDE.md`; chốt `.env` demo.
  - Hoàn thiện `docs/DEMO_SCRIPT.md`, `docs/SLIDES_OUTLINE.md`; diễn tập demo.
  - Chuẩn bị câu hỏi khó (bảo mật, hiệu năng, thiết kế DB) và phương án dự phòng.
- Tiêu chí nghiệm thu chi tiết:
  - Demo mượt, không lỗi nghiêm trọng; tài liệu và slide hoàn thiện.
- Rủi ro & lưu ý:
  - Sự cố môi trường demo → có video back-up và mock thanh toán/email.
- Lịch gợi ý theo ngày:
  - Ngày 1–2: Đóng gói & triển khai.
  - Ngày 3–4: Soạn slide, hoàn thiện demo script.
  - Ngày 5–6: Luyện demo, chuẩn bị Q&A.

## KPIs, Milestones, Checklist
- Giữ nguyên như bản trước; bổ sung KPI miền cáp: lọc kỹ thuật < 700ms; báo giá đúng bậc; cập nhật reel chính xác.
