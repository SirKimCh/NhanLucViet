# 01 — Quy tắc làm việc

> Project: Nhân Lực Việt landingpage

## 1. Quy tắc nội dung
1. Ngôn ngữ chính: Tiếng Việt, văn phong chuyên nghiệp, ngắn gọn.
2. Tên thương hiệu thống nhất: **Nhân Lực Việt**.
3. Số điện thoại, email, địa chỉ chỉ dùng thông tin thật do chủ sở hữu cung cấp. Không bịa số mẫu khi đã go-live.
4. Hình ảnh đưa vào `assets/` phải có bản quyền hoặc do công ty sở hữu.

## 2. Quy tắc code
1. Static site thuần HTML/CSS/JS, không framework, không build step.
2. Mọi đường dẫn asset dùng tương đối (`css/style.css`, `assets/logo.png`), không dùng đường dẫn tuyệt đối `F:/`.
3. CSS tập trung tại `css/style.css`, JS tại `js/main.js`. Không viết inline style/script dài trong `index.html`.
4. Responsive bắt buộc: mobile 360px, tablet 768px, desktop 1200px.
5. Tương phản màu đạt WCAG AA cho text chính.

## 3. Quy tắc commit Git
1. Format: `<type>: <mô tả ngắn tiếng Việt không dấu hoặc tiếng Anh>`.
2. Type: `feat`, `fix`, `docs`, `style`, `chore`.
3. Mỗi commit một mục đích, không gộp landingpage + docs không liên quan.
4. Không commit file thừa: `.DS_Store`, `node_modules`, file PSD gốc > 20MB.

## 4. Quy tắc deploy
1. Push lên nhánh `main` là deploy production Vercel.
2. Test local bằng `npx serve .` trước khi push.
3. `vercel.json` giữ nguyên `cleanUrls` và `trailingSlash` trừ khi có yêu cầu đổi routing.
