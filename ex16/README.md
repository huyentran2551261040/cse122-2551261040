# Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Description (Mô tả)

Trang quản lý công việc đơn giản: thêm việc mới (bấm **Thêm** hoặc phím Enter), bấm vào ô vuông hoặc tên việc để đánh dấu hoàn thành, bấm **Xoá** để xóa khỏi danh sách. Dòng thống kê “Còn X việc chưa hoàn thành” tự cập nhật sau mỗi thao tác. Toàn bộ trạng thái được quản lý bằng mảng JavaScript và render ra DOM.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 16 - Danh sách việc cần làm (To-do List)](preview.png)

## Structure (Cấu trúc thư mục)

```text
cse122-2551261040/
└── ex16/
    ├── index.html
    ├── README.md
    ├── preview.png
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
```

| Tệp / thư mục | Vai trò |
| --- | --- |
| `index.html` | `<article class="todo-app">` gồm `<header class="app-header">` nền tím, `<form class="add-form">`, `<ul class="task-list">` và `<p class="task-count">`; nạp CSS và JS. |
| `css/style.css` | Khung rộng `600px`, bo góc `12px`, `box-shadow: 0 14px 34px rgba(0,0,0,0.1)`; trạng thái `.done` tô ô vuông `#6d28d9`, gạch ngang tên việc màu `#9ca3af`; nút Xoá `#fde2e2` / `#b91c1c`; responsive. |
| `js/script.js` | Mảng `tasks`, các hàm `addTask`, `toggleTask`, `deleteTask`, `renderTasks` và cập nhật số việc chưa hoàn thành. |
| `images/` | Không dùng ảnh ngoài (giữ `.gitkeep`). |
| `README.md` | Mô tả bài làm, cách chạy và kỹ thuật chính. |

## Usage (Cách chạy)

Mở trực tiếp `ex16/index.html` bằng trình duyệt hiện đại. Không cần cài thư viện.

## Techniques (Kỹ thuật chính)

- Quản lý mảng trạng thái công việc trong JavaScript (`{ id, name, done }`).
- Thao tác DOM: `document.createElement`, `append`, `innerHTML = ""`, `addEventListener`.
- Dùng `<form>` cho thanh nhập để hỗ trợ cả phím **Enter** lẫn nút **Thêm**; `event.preventDefault()` tránh tải lại trang.
- Cập nhật số việc chưa hoàn thành bằng `Array.prototype.filter`.
- `aria-pressed` trên ô đánh dấu, `aria-live="polite"` trên dòng thống kê để hỗ trợ trình đọc màn hình.

## Author / Contact (Tác giả / Liên hệ)

- Họ tên: **Trần Thanh Huyền**
- MSSV: **2551261040**
- Email: **huyentran2551261040@gmail.com**
- Course: **CSE122 — Lập trình Web cơ bản**
