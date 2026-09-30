# 03 — Đặc tả thiết kế landingpage Nhân Lực Việt

## 1. Mục tiêu
- Giới thiệu Công ty Nhân Lực Việt: cung ứng lao động, tuyển dụng, đào tạo, tư vấn nhân sự.
- Kêu gọi hành động: gọi hotline, gửi form liên hệ, xem dịch vụ.

## 2. Cấu trúc section (theo index.html v1)
1. Header sticky: logo NLV + nav (Trang chủ, Dịch vụ, Về chúng tôi, Quy trình, Liên hệ) + nút Hotline.
2. Hero: tiêu đề "Đối tác nhân lực tin cậy của doanh nghiệp Việt", sub, 2 CTA (Nhận tư vấn / Xem dịch vụ), 3 chỉ số (năm kinh nghiệm, lao động đã cung ứng, doanh nghiệp đối tác).
3. Dịch vụ: 6 thẻ (Cung ứng lao động phổ thông, Tuyển dụng theo yêu cầu, Cho thuê lại lao động, Đào tạo kỹ năng, Tư vấn nhân sự, Xử lý hồ sơ pháp lý).
4. Về chúng tôi: giới thiệu + checklist năng lực.
5. Quy trình: 4 bước (Tiếp nhận nhu cầu → Tuyển chọn → Đào tạo → Bàn giao & đồng hành).
6. Bảng giá gói: Cơ bản / Tiêu chuẩn / Doanh nghiệp.
7. Form liên hệ: họ tên, SĐT, email, nhu cầu → validate JS, hiện thông báo (chưa gửi backend).
8. Footer: thông tin công ty, link nhanh, giờ làm việc.

## 3. Thiết kế
- Palette: navy #0a2540 (chủ đạo), xanh ngọc #11caa0 (nhấn), nền sáng #f4f7fb, trắng.
- Font hệ thống: Segoe UI / system-ui, tiêu đề đậm.
- Layout max-width 1100px, card bo góc 14px, bóng nhẹ.
- Responsive: grid 3 cột → 1 cột dưới 900px; hero stack dưới 720px.

## 4. Nâng cấp tiếp theo (chưa làm)
- Thay ảnh/logo thật trong assets/.
- Gắn backend form (Formspree / API route) khi cần lưu lead thật.
- Thêm Zalo chat bubble, Google Maps nhúng.
- SEO: meta description, OG image, sitemap.
