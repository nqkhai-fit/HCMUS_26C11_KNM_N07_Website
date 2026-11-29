# Nhóm 7 · Website giới thiệu thành viên

Website tĩnh (HTML/CSS/JS, không cần build), phong cách sổ tay vintage, hiệu ứng chạy theo thao tác cuộn trang giống Readymag. Chạy được ngay trên GitHub Pages.

## Các trang
| File | Trang |
|---|---|
| `index.html` | Nhóm: ảnh nhóm, thông tin nhóm, dải ảnh 7 thành viên, lối vào Sản phẩm/Tài liệu |
| `thanh-vien.html` | Thành viên: 7 thẻ hồ sơ so le, bấm vào để mở trang cá nhân |
| `ca-nhan.html?m=<id>` | Trang cá nhân: ảnh thẻ, tên/tuổi/ngày sinh/vai trò, mô tả, blog |
| `san-pham.html` | Sản phẩm: video YouTube, link dự phòng, câu chuyện phía sau, poster, những lá thư trao đổi |
| `tai-lieu.html` | Tài liệu: Biên bản thành lập, Quy tắc, Kế hoạch (mở PDF) |

## Sửa nội dung
Toàn bộ chữ nằm trong **`assets/js/data.js`**. Chỗ ghi `[cần điền]` là nội dung tạm.

## Chèn ảnh (không cần sửa code)
Bỏ ảnh vào thư mục `photos/` với đúng tên. Khung ảnh sẽ tự hiện ảnh, chưa có ảnh thì khung hiện chữ "Chèn ảnh" kèm tên file cần đặt.

| Tên file | Dùng ở đâu |
|---|---|
| `photos/group.jpg` | Ảnh nhóm đủ 7 người: ảnh chính trang chủ + nền mờ mọi trang |
| `photos/poster.jpg` | Poster phim (trang Sản phẩm) |
| `photos/binh.jpg`, `photos/huy.jpg`, `photos/hong-dao.jpg`, `photos/khai.jpg`, `photos/thanh-vien-5.jpg`, `photos/thanh-vien-6.jpg`, `photos/thanh-vien-7.jpg` | Ảnh thẻ từng thành viên (tên file = `id` trong data.js) |
| `photos/<id>-avatar.jpg` | (tuỳ chọn) ảnh đại diện nhỏ cạnh blog, không có thì dùng ảnh thẻ |

Ảnh thành viên nên chụp dọc gần vuông (khoảng 4:3.4), ảnh nhóm nên ngang.

## PDF tài liệu
Bỏ vào `docs/`: `bien-ban-thanh-lap.pdf`, `quy-tac.pdf`, `ke-hoach.pdf`.

## Video
Trong `data.js`, phần `product`: điền `youtubeId` (để video Unlisted) và `youtubeUrl` làm link dự phòng.

## Xem thử trên máy
```
python3 -m http.server 8000
```
rồi mở http://localhost:8000

## Bật GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → chọn nhánh `main`, thư mục `/ (root)`.

## Kỹ thuật
- GSAP 3.13 + ScrollTrigger + SplitText, Lenis 1.3.4 (đặt sẵn trong `assets/js/vendor/`).
- Tôn trọng chế độ giảm chuyển động (`prefers-reduced-motion`) của hệ điều hành.
- Font tiêu đề: 1FTV Carlytte (`assets/fonts/`). Font chữ thường: EB Garamond và IBM Plex Mono (Google Fonts), đều hỗ trợ tiếng Việt.
- Frame, sticker, nền lấy từ bộ tài nguyên gốc, đã tách nền thành ảnh trong suốt (`assets/img/`).
