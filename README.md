# CSE122 — Tổng hợp bài tập Lập trình Web cơ bản

Tài liệu chung cho toàn bộ các bài tập môn **CSE122 — Lập trình Web cơ bản**

## Thông tin tác giả

| Mục | Nội dung |
| --- | --- |
| Họ tên | **Trần Thanh Huyền** |
| Mã sinh viên | **2551261040** |
| Email | **huyentran2551261040@gmail.com** |
| Môn học | **CSE122 — Lập trình Web cơ bản** |
| Thư mục nộp | `cse122-2551261040/` |

## Quy chuẩn cấu trúc mỗi bài


```text
cse122-2551261040/
├── README.md              ← file README chung cho toàn bộ
└── exNN/
    ├── index.html         ← trang chính
    ├── README.md          ← README ngang hàng với index.html
    ├── preview.png        ← ảnh chụp giao diện (dùng trong mục Demo)
    ├── css/
    │   └── style.css      ← toàn bộ CSS, nạp qua <link rel="stylesheet" href="css/style.css">
    ├── js/
    │   └── script.js      ← toàn bộ JavaScript (chỉ có ở bài dùng JS), nạp trước </body>
    └── images/            ← thư mục ảnh
```

Quy tắc đặt tên & cấu trúc:

- **class/ID đặt tên tiếng Anh**, giữ đúng vai trò và cấu trúc của đề bài.
- `<header>` và `<footer>` là **con trực tiếp của `<body>`** trong mỗi trang.
- Dùng `@media` cho responsive, có `<label>` cho mọi ô nhập, `aria-live` / `role="alert"` cho thông báo động.
- Không phụ thuộc thư viện ngoài; mở trực tiếp `index.html` bằng trình duyệt là chạy được.

## Cách chạy

Không cần cài đặt, build hay chạy server:

1. Mở thư mục `cse122-2551261040/`.
2. Vào bài bất kỳ, ví dụ `ex01/` rồi mở `index.html` bằng Chrome / Edge / Firefox.
3. Tuỳ chọn nếu muốn chạy qua server local, đứng trong thư mục bài và chạy `python -m http.server 8000`, sau đó truy cập `http://localhost:8000`.

