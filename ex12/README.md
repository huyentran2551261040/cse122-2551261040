# Bài 12 — Ứng dụng In lịch theo Ngày - Tháng - Năm

## Description (Mô tả)

Trang mô phỏng một tờ lịch bloc kết hợp biểu mẫu tra cứu. Tờ lịch hiển thị 4 dòng căn giữa: **Năm**, **Tháng**, **Số ngày** và **Thứ trong tuần**. Bên dưới là dòng chào tự đổi theo giờ thực tế của máy tính và biểu mẫu gồm 3 ô **Ngày, Tháng, Năm** cùng nút **In lịch**. Bấm nút, tờ lịch cập nhật ngay mà không tải lại trang.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 12 - Ứng dụng In lịch theo Ngày - Tháng - Năm](preview.png)

## Structure (Cấu trúc thư mục)

```text
cse122-2551261040/
└── ex12/
    ├── index.html
    ├── README.md
    ├── preview.png
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        ├── Nen.gif
```

| Tệp / thư mục | Vai trò |
| --- | --- |
| `index.html` | Trang chính; nạp `css/style.css` trong `<head>` và `js/script.js` trước `</body>`. `header`, `footer` là con trực tiếp của `<body>`. |
| `css/style.css` | Toàn bộ CSS: khung 420px nền trắng, bo góc 10px, đổ bóng xám mềm (không viền); tờ lịch viền `1px solid #ccc`; responsive bằng `@media`. |
| `js/script.js` | Toàn bộ JavaScript: dựng ngày, kiểm tra ngày hợp lệ, lấy thứ tiếng Việt, đổi lời chào theo giờ, xử lý `submit`. |
| `images/` | Chứa `Nen.gif` (ảnh nền lặp theo đề gốc) và bản sao `preview.png`. Theo yêu cầu cập nhật, nền ngoài khung vẫn là màu trơn `#FFFFFF` thay cho `Nen.gif`; nếu muốn bật ảnh nền lặp, trong `css/style.css` đổi `background-color: #ffffff;` của `body` thành `background-image: url("images/Nen.gif"); background-repeat: repeat;`. |
| `README.md` | Tài liệu mô tả bài làm, cách chạy và đối chiếu với đề. |

## Đối chiếu với đề bài

Theo góp ý của giảng viên, class/ID được đặt tên tiếng Anh nhưng giữ đúng vai trò và cấu trúc của đề:

| Đề bài | Trong bài |
| --- | --- |
| `.khung-bai` | `.calendar-card` (thẻ `<main>`) |
| `div.tolich#ketqua` | `.calendar-sheet#calendar` |
| `.nam`, `.thang`, `.ngay`, `.thu` | `.year`, `.month`, `.day`, `.weekday` |
| `p.chao#loi-chao` | `p.greeting#greeting` |
| `form#formlich` | `form.calendar-form#calendar-form` |

Màu và cỡ chữ: Năm `14px` đỏ `#C62828`; Tháng `18px` xanh `#1565C0`; Số ngày `52px` đậm đỏ `#C62828`; Thứ `18px` xanh `#1565C0`; lời chào `17px` in nghiêng đỏ. Biểu mẫu viền `2px solid #1565C0`, bo góc `8px`, `display: flex`, `gap: 10px`, căn giữa. Phông thống nhất: `Cambria, "Times New Roman", serif`.

## Usage (Cách chạy)

Mở file `ex12/index.html` bằng trình duyệt hiện đại, nhập Ngày/Tháng/Năm rồi bấm **In lịch**. Không cần cài thêm thư viện.

## Techniques (Kỹ thuật chính)

- `new Date(year, monthIndex, day)` để dựng ngày từ dữ liệu nhập; **tháng phải trừ 1**.
- Kiểm tra ngày có thật bằng cách so lại `getFullYear()`, `getMonth()`, `getDate()`; chặn ngày không tồn tại như `31/2`.
- `Intl.DateTimeFormat("vi-VN", { weekday: "long" })` để lấy thứ trong tuần chính xác.
- `new Date().getHours()` và `setInterval` để đổi lời chào sáng / chiều / tối theo giờ máy.
- `event.preventDefault()` trong sự kiện `submit` để cập nhật lịch mà không tải lại trang.
- Hỗ trợ trình đọc màn hình: tờ lịch có `aria-live`, lỗi có `role="alert"`, các ô nhập đều có `<label>`.

## Author / Contact (Tác giả / Liên hệ)

- Họ tên: **Trần Thanh Huyền**
- MSSV: **2551261040**
- Email: **huyentran2551261040@gmail.com**
- Course: **CSE122 — Lập trình Web cơ bản**
