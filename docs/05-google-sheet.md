# Đẩy form liên hệ vào Google Sheet

Không cần biến môi trường hay cấu hình Vercel. Chỉ làm 1 lần:

1. Mở Sheet → **Tiện ích mở rộng → Apps Script**, xoá code cũ, dán:

```js
function doPost(e) {
  const p = e.parameter;
  SpreadsheetApp.getActiveSheet().appendRow([new Date(), p.name, p.phone, p.need, p.msg]);
  return ContentService.createTextOutput('ok');
}
```

2. **Triển khai → Tùy chọn triển khai mới → Ứng dụng web**: *Thực thi bằng: Tôi*, *Ai có quyền truy cập: Bất kỳ ai* → Triển khai, cấp quyền.
3. Copy URL dạng `https://script.google.com/macros/s/.../exec`, dán vào `SHEET_URL` đầu form trong `js/main.js`, rồi push.

Dòng 1 của Sheet nên là tiêu đề: Thời gian | Họ tên | SĐT | Ngành | Nội dung.
