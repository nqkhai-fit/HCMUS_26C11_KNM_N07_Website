# Nhật Ký Nhóm 7

Website tĩnh (HTML/CSS/JS, không cần build) theo phong cách sổ nhật ký vintage / scrapbook. Hiệu ứng chạy theo thao tác cuộn trang giống Readymag. Chạy được ngay trên GitHub Pages.

## Trải nghiệm
- **Màn hình mở đầu:** một bàn học gỗ dưới ánh đèn, trên bàn chỉ có cuốn "Nhật ký Nhóm 7". Cuốn sổ được mở bìa, lật vài trang rồi máy quay tiến vào trang giấy để vào web. Không có thanh phần trăm, không có nút bỏ qua. Hiệu ứng chỉ chạy một lần mỗi phiên truy cập.
- **Các trang nhật ký:** mỗi phần là một tờ giấy, khi cuộn thì tờ sau trượt đè lên tờ trước. Chữ hiện dần theo từng dòng, ảnh hé ra qua mặt nạ, sticker nổi nhẹ theo con trỏ và có parallax.
- **Chuyển trang:** bấm sang trang khác thì trang giấy lật như lật sổ.
- **Thẻ tên:** bấm vào một thành viên, thẻ đeo cổ rơi xuống, đung đưa, đóng dấu rồi kẹp gọn ở góc trên. Bấm vào kẹp để mở/đóng thẻ, kéo thẻ để làm nó lắc.
- Tôn trọng chế độ giảm chuyển động (`prefers-reduced-motion`) của hệ điều hành.

## Các trang
| File | Trang |
|---|---|
| `index.html` | Trang chủ: ảnh nhóm, thông tin nhóm, mục lục, những gương mặt, liên hệ |
| `thanh-vien.html` | Thành viên: 7 hồ sơ, bấm vào để mở trang cá nhân |
| `ca-nhan.html?m=<id>` | Trang cá nhân: thẻ tên, ảnh, thông tin, mô tả bản thân, blog |
| `san-pham.html` | Sản phẩm: video, câu chuyện, poster, những lá thư trao đổi |
| `tai-lieu.html` | Tài liệu: Biên bản thành lập, Quy tắc, Kế hoạch (mở PDF) |

## Sửa nội dung
Toàn bộ chữ nằm trong **`assets/js/data.js`**.
- Ô nào để trống `""` sẽ hiện thành dòng kẻ chấm như dòng chờ viết trong sổ. Điền chữ vào là dòng kẻ tự mất.
- Tránh dấu `—`, `“ ”`, `·` vì hai font không có các ký tự này. Dùng `-` và `"` thay thế.
- Tên phim đang để "Ignorance: Can It Be Changed? How?" (lấy từ file hiệu ứng mẫu). Sửa ở `product.title` nếu khác.

## Chèn ảnh (không cần sửa code)
Bỏ ảnh vào thư mục `photos/` đúng tên. Khung ảnh sẽ tự hiện ảnh. Chưa có ảnh thì khung hiện chữ "Dán ảnh vào đây" kèm tên file cần đặt.

| Tên file | Dùng ở đâu |
|---|---|
| `photos/group.jpg` | Ảnh nhóm (trang chủ) |
| `photos/poster.jpg` | Poster phim (trang Sản phẩm) |
| `photos/binh.jpg`, `photos/huy.jpg`, `photos/hong-dao.jpg`, `photos/khai.jpg`, `photos/thanh-vien-5.jpg`, `photos/thanh-vien-6.jpg`, `photos/thanh-vien-7.jpg` | Ảnh từng thành viên (tên file = `id` trong data.js) |
| `photos/<id>-avatar.jpg` | (tuỳ chọn) ảnh nhỏ cạnh blog, không có thì dùng ảnh thành viên |

## PDF tài liệu
Bỏ vào `docs/`: `bien-ban-thanh-lap.pdf`, `quy-tac.pdf`, `ke-hoach.pdf`. File nào chưa có thì trang Tài liệu hiện dấu "Sắp cập nhật".

## Video
Trong `data.js`, phần `product`: điền `youtubeId` (video để Unlisted cũng được) và `youtubeUrl` làm link dự phòng.

## Xem thử trên máy
```
python3 -m http.server 8000
```
rồi mở http://localhost:8000 (mở thẳng file bằng `file://` thì trình duyệt sẽ chặn một số tính năng).

## Bật GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → nhánh `main`, thư mục `/ (root)`.

## Cấu trúc code
| Phần | File |
|---|---|
| Dữ liệu | `assets/js/data.js` |
| Giao diện | `assets/js/components.js` (khung ảnh, giấy xé, băng dính, sticker...), `assets/js/pages.js` (bố cục từng trang) |
| Hiệu ứng | `assets/js/motion.js` (cuộn, lật trang), `assets/js/loader.js` (cuốn sổ mở đầu), `assets/js/badge.js` (thẻ tên) |
| Khởi động | `assets/js/app.js` |
| CSS | `base.css` (màu, font), `components.css`, `pages.css`, `loader.css`, `badge.css` |

## Tài nguyên
- Font: Reich (tiêu đề) và 1FTV Carlytte (chữ viết tay), trong `assets/fonts/`.
- Frame, sticker, băng dính, ruy băng, giấy xé, nền giấy lấy từ bộ tài nguyên gốc, đã tách nền (`assets/img/`).
- Vân gỗ mặt bàn (`assets/img/desk/wood.jpg`) được tạo bằng code vì mạng không tải được ảnh gỗ từ internet. Muốn dùng ảnh gỗ thật thì thay file này, giữ nguyên tên.
- GSAP 3.13 + ScrollTrigger + SplitText, Lenis 1.3.4 (đặt sẵn trong `assets/js/vendor/`).
