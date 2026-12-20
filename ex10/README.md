# Bài 10 — Biểu mẫu liên hệ khách hàng (HTML5 Form)

## Description (Mô tả)

Bài 10 triển khai trang biểu mẫu **“Liên hệ với chúng tôi”** theo chuẩn HTML5 và CSS3 thuần, không sử dụng tài nguyên ảnh ngoài. Giao diện gồm phần đầu nền xanh cổ vịt đậm (`#0f766e`), lưới hai cột cho các trường thông tin cơ bản, ô nhập nội dung nhiều dòng, hộp kiểm đồng ý phản hồi và cặp nút **Gửi liên hệ** / **Nhập lại**.

## Structure (Cấu trúc thư mục)

```text
cse122-<ma-sinh-vien>/
└── ex10/
    ├── index.html
    ├── README.md
    └── css/
        └── style.css
```

- `index.html`: Cấu trúc ngữ nghĩa của biểu mẫu (`<article class="the-form">`, `<header>`, `<form>`, liên kết `<label for="...">` với `<input id="...">` / `<select id="...">` / `<textarea id="...">`) và nạp stylesheet qua `<link rel="stylesheet" href="css/style.css">`.
- `css/style.css`: Toàn bộ quy tắc định dạng (`box-sizing: border-box`, Grid 2 cột `.dong-2-cot`, trạng thái `:focus`, nút bấm và responsive dưới `600px`).
- `README.md`: Tài liệu mô tả bài làm, cách chạy và quy chuẩn nộp bài.

## Usage (Cách chạy)

Mở trực tiếp tệp `ex10/index.html` bằng trình duyệt web bất kỳ.

## Techniques (Công nghệ)

- **HTML5**: `<form>`, `<label>`, `<input>` (`text`, `email`, `tel`, `checkbox`), `<select>`, `<textarea>`, `<button>` (`submit`, `reset`).
- **CSS3**: CSS Grid (`1fr 1fr`), `box-sizing: border-box`, `overflow: hidden`, `box-shadow`, pseudo-class `:focus`, `:hover` và Media Queries.
- **Không phụ thuộc thư viện/ảnh ngoài**: Toàn bộ giao diện tự chứa trong HTML/CSS thuần.