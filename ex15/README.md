# Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Description (Mô tả)

Trang mô phỏng máy tính bỏ túi hoạt động thực tế: màn hình nền xanh rêu tối gồm 2 dòng (biểu thức đang nhập và kết quả cỡ lớn `34px`), bàn phím lưới 4 cột với các nhóm màu riêng biệt. Tính toán được thực hiện bằng bộ phân tích biểu thức tự viết, **không dùng `eval()`**, nên an toàn với mọi dữ liệu nhập.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 15 - Máy tính bỏ túi (Calculator)](preview.png)

## Structure (Cấu trúc thư mục)

```text
cse122-2551261040/
└── ex15/
    ├── index.html
    ├── README.md
    ├── preview.png
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        └── .gitkeep
```

| Tệp / thư mục | Vai trò |
| --- | --- |
| `index.html` | Vỏ `.calculator`, màn hình `.display` (`.expression`, `.result`), bàn phím `.keypad` với các nút có `data-value` / `data-action`. |
| `css/style.css` | Vỏ rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng sâu; màn hình `#022c22` chữ `#4ade80`; lưới `repeat(4, 1fr)`, `gap: 9px`; nút `0` và `=` có `grid-column: span 2`; responsive. |
| `js/script.js` | Bộ tách từ + parser đệ quy (`parseExpression` → `parseTerm` → `parseFactor`), xử lý sự kiện bấm nút và phím bàn phím. |
| `images/` | Không dùng ảnh ngoài (giữ `.gitkeep` theo quy chuẩn chung). |
| `README.md` | Mô tả bài làm, cách chạy, ghi chú về số hàng bàn phím. |

## Ghi chú về bàn phím

Đề ghi “4 cột × 5 hàng”, nhưng tổng số nút yêu cầu gồm: 10 chữ số (trong đó `0` chiếm 2 cột) + `.` + 8 phép tính (`+ − × ÷ % ( )`) + `C` + `=` = **22 ô lưới**, không thể vừa trong 20 ô của 5 hàng. Vì vậy bài dùng **4 cột × 6 hàng** để chứa đủ toàn bộ nút theo đề, thêm 2 nút tiện ích `⌫` (xóa 1 ký tự) và `±` (đổi dấu).

| Nhóm nút | Lớp CSS | Màu nền |
| --- | --- | --- |
| Số `0–9`, `.` | `.key-number` | `#25313f` |
| Phép tính `+ − × ÷ % ( )` | `.key-operator` | `#0d6efd` |
| Xóa sạch `C` | `.key-clear` | `#dc2626` |
| Tính kết quả `=` | `.key-equal` | `#16a34a` |

## Usage (Cách chạy)

Mở trực tiếp `ex15/index.html`, bấm các nút (hoặc gõ trực tiếp trên bàn phím, `Enter` để tính, `Esc` để xóa). Không cần cài thư viện.

## Techniques (Kỹ thuật chính)

- CSS Grid: `grid-template-columns: repeat(4, 1fr); gap: 9px;` và `grid-column: span 2` cho nút `0` và `=`.
- Lắng nghe sự kiện `click` trên `.keypad` (event delegation) và `keydown` trên `document`.
- Tính giá trị biểu thức an toàn: tách token → phân tích theo thứ tự ưu tiên `( )` → `* / %` → `+ −`, xử lý chia cho 0 và lỗi cú pháp; **không dùng `eval()`**.

## Author / Contact (Tác giả / Liên hệ)

- Họ tên: **Trần Thanh Huyền**
- MSSV: **2551261040**
- Email: **huyentran2551261040@gmail.com**
- Course: **CSE122 — Lập trình Web cơ bản**
