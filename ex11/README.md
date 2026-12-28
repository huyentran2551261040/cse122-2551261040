# Bài 11 — Thư viện ảnh danh thắng Việt Nam (`figure` / `figcaption`)

## Description (Mô tả)

Bài tập môn **CSE122 — Lập trình Web cơ bản** (Chương 1: HTML5 Cơ Bản & Thẻ Ngữ Nghĩa). Trang hiển thị 6 danh thắng tiêu biểu của Việt Nam trong lưới **3 cột × 2 hàng**, sử dụng cặp thẻ ngữ nghĩa `<figure>` và `<figcaption>`. Giữ nguyên code gốc của bạn, bổ sung README và thư mục `images/` theo quy chuẩn chung.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 11 - Thư viện ảnh danh thắng Việt Nam](preview.png)

## Structure (Cấu trúc thư mục)

```text
cse122-2551261040/
└── ex11/
    ├── index.html
    ├── README.md
    ├── preview.png
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 2-son-doong.jpg
        ├── 3-thac-ban-gioc.jpg
        ├── 4-fansipan.jpg
        ├── 5-mekong.jpg
        └── 6-phong-nha.jpg
```

## Usage (Cách chạy)

Mở trực tiếp `ex11/index.html` bằng trình duyệt bất kỳ. Không cần cài đặt hay chạy server.

## Techniques (Kỹ thuật chính)

- Thẻ ngữ nghĩa `<figure>` + `<figcaption>` cho từng danh thắng.
- CSS Grid: `grid-template-columns: repeat(3, 1fr); gap: 18px;`.
- `object-fit: cover` giữ ảnh không méo, đồng bộ chiều cao.

## Author / Contact (Tác giả / Liên hệ)

- Họ tên: **Trần Thanh Huyền**
- MSSV: **2551261040**
- Email: **huyentran2551261040@gmail.com**
- Course: **CSE122 — Lập trình Web cơ bản**
