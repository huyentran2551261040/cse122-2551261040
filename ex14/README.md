# Bài 14 — Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Description (Mô tả)

Trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam dạng lưới **3 cột × 2 hàng**. Dải tiêu đề nền xanh lá đậm, chữ vàng căn giữa; đoạn dẫn nhập xanh đậm in nghiêng; mỗi thẻ gồm ảnh chiều cao `150px` (`object-fit: cover`), đường viền dưới xanh lá `3px`, tiêu đề đánh số 1–6 và đoạn mô tả ngắn.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 14 - 6 Kỳ quan thiên nhiên Việt Nam](preview.png)

## Structure (Cấu trúc thư mục)

```text
cse122-2551261040/
└── ex14/
    ├── index.html
    ├── README.md
    ├── preview.png
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 2-son-doong.jpg
        ├── 3-thac-ban-gioc.jpg
        ├── 4-fansipan.jpg
        ├── 5-mekong.jpg
        └── 6-phong-nha.jpg
```

| Tệp / thư mục | Vai trò |
| --- | --- |
| `index.html` | `<header>`, `<main>` chứa `<p class="intro">` và `<div class="wonder-grid">` với 6 `<article class="wonder-card">`, `<footer>`; nạp `css/style.css` và `js/script.js`. |
| `css/style.css` | Toàn bộ CSS: nền `#2E7D32`, chữ `#FFEB3B`, đoạn dẫn `#1b5e20`, lưới `repeat(3, 1fr)`, `gap: 18px`, viền thẻ `1px solid #e0e6df`, ảnh `height: 150px; object-fit: cover`, responsive. |
| `js/script.js` | Hiển thị khung thay thế màu xanh (`.image-fallback`) khi ảnh chưa có trong `images/`, giữ lưới 3×2 không bị vỡ; khi có ảnh thì không thay đổi gì. |
| `images/` | 6 tệp ảnh theo đúng tên dưới đây. Code đã trỏ sẵn đường dẫn. |

## Usage (Cách chạy)

Mở trực tiếp `ex14/index.html` bằng trình duyệt bất kỳ. Không cần thư viện.

## Techniques (Công nghệ)

- HTML5 ngữ nghĩa: `<header>`, `<main>`, `<article>`, `<footer>`.
- CSS Grid: `grid-template-columns: repeat(3, 1fr); gap: 18px;`.
- `object-fit: cover` giữ ảnh không méo khi cắt đồng đều chiều cao `150px`.
- Media Queries: 2 cột dưới `760px`, 1 cột dưới `520px`.

## Author / Contact (Tác giả / Liên hệ)

- Họ tên: **Trần Thanh Huyền**
- MSSV: **2551261040**
- Email: **huyentran2551261040@gmail.com**
- Course: **CSE122 — Lập trình Web cơ bản**
