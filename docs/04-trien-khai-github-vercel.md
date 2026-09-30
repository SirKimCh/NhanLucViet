# 04 — Triển khai GitHub + Vercel

> Project static, không cần build. Vercel serve trực tiếp `index.html`.

## 1. Chuẩn bị GitHub

```powershell
cd F:\NhanLucViet
git init
git add .
git commit -m "feat: landingpage Nhan Luc Viet v1"
git branch -M main
git remote add origin https://github.com/<username>/nhanlucviet.git
git push -u origin main
```

Thay `<username>` bằng tài khoản GitHub thật.

## 2. Cấu hình Vercel có sẵn

`vercel.json`:
```json
{
  "cleanUrls": true,
  "trailingSlash": false
}
```

`package.json` chỉ chứa metadata, không có build script nên Vercel hiểu đây là static site.

## 3. Import lên Vercel

1. Vào https://vercel.com/new
2. Chọn repository `nhanlucviet` → Import.
3. Framework Preset: `Other`.
4. Build Command: để trống (hoặc `echo no-build`).
5. Output Directory: `./` (mặc định).
6. Nhấn Deploy.

## 4. Cập nhật sau này

```powershell
cd F:\NhanLucViet
git add .
git commit -m "feat: <mo ta thay doi>"
git push
```

Mỗi push lên `main` Vercel tự deploy lại.

## 5. Checklist trước deploy
- [ ] Mở `index.html` local không lỗi console
- [ ] Đường dẫn css/js/assets là tương đối
- [ ] Đã thay hotline, email, địa chỉ thật
- [ ] Không commit file rác (xem .gitignore)
