# NHÂN LỰC VIỆT — Tài liệu điều hướng chính

> Thư mục gốc: `F:\NhanLucViet`
> Mục đích: Landingpage giới thiệu Công ty Nhân Lực Việt + tài liệu vận hành, sẵn sàng đưa lên GitHub và deploy Vercel.

## 1. Cấu trúc thư mục

```
F:\NhanLucViet\
├── README.md                 ← file này (điều hướng chính)
├── index.html                ← landingpage chính
├── vercel.json               ← cấu hình deploy Vercel
├── package.json              ← metadata project (static, không cần build)
├── .gitignore
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/                   ← logo, banner, hình ảnh
│   └── .gitkeep
└── docs/
    ├── 01-quy-tac-lam-viec.md
    ├── 02-tien-trinh.md
    ├── 03-thiet-ke-landingpage.md
    └── 04-trien-khai-github-vercel.md
```

## 2. Điều hướng nhanh

| Nhu cầu | Mở file |
|---|---|
| Tổng quan + chạy local + deploy | `README.md` (file này) |
| Quy tắc code, commit, nội dung | `docs/01-quy-tac-lam-viec.md` |
| Nhật ký tiến trình | `docs/02-tien-trinh.md` |
| Đặc tả thiết kế landingpage | `docs/03-thiet-ke-landingpage.md` |
| Đưa lên GitHub + cắm Vercel | `docs/04-trien-khai-github-vercel.md` |
| Sửa giao diện | `index.html`, `css/style.css`, `js/main.js` |

## 3. Chạy local

Không cần build. Cách 1 — mở trực tiếp:

```
F:\NhanLucViet\index.html
```

Cách 2 — serve tĩnh (khuyên dùng để test như Vercel):

```powershell
cd F:\NhanLucViet
npx serve .
```

Mở `http://localhost:3000`.

## 4. Đưa lên GitHub + Vercel

```powershell
cd F:\NhanLucViet
git init
git add .
git commit -m "feat: landingpage Nhan Luc Viet v1"
git branch -M main
git remote add origin https://github.com/<username>/nhanlucviet.git
git push -u origin main
```

Vercel: Import repository → Framework Preset = `Other` → Build Command trống → Output Directory = `./` → Deploy.

Chi tiết xem `docs/04-trien-khai-github-vercel.md`.

## 5. Trạng thái hiện tại

- [x] Khung docs + README điều hướng
- [x] Landingpage static v1 (index.html + css/js)
- [x] vercel.json cấu hình sẵn
- [x] Logo mới (assets/logo.svg) + ảnh stock Unsplash trong assets/img
- [ ] Cập nhật hotline, email, địa chỉ thật
- [ ] Push GitHub + deploy Vercel

## 6. Thông tin liên hệ mẫu (cần thay thật)

- Hotline: 0789 123 456
- Email: lienhe@nhanlucviet.vn
- Địa chỉ: TP. Hồ Chí Minh, Việt Nam
