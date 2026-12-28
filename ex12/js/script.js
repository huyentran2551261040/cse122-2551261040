"use strict";

const calendar = document.getElementById("calendar");
const yearEl = document.getElementById("calendar-year");
const monthEl = document.getElementById("calendar-month");
const dayEl = document.getElementById("calendar-day");
const weekdayEl = document.getElementById("calendar-weekday");
const greetingEl = document.getElementById("greeting");
const form = document.getElementById("calendar-form");
const dayInput = document.getElementById("day-input");
const monthInput = document.getElementById("month-input");
const yearInput = document.getElementById("year-input");
const errorEl = document.getElementById("form-error");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

// Viết hoa chữ cái đầu để hiển thị "Thứ hai", "Thứ ba", ...
function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Cập nhật 4 dòng của tờ lịch
function renderCalendar(date) {
  yearEl.textContent = date.getFullYear();
  monthEl.textContent = "Tháng " + (date.getMonth() + 1);
  dayEl.textContent = date.getDate();
  weekdayEl.textContent = capitalize(weekdayFormatter.format(date));
}

// Lời chào tự đổi theo giờ thực tế của máy tính
function updateGreeting() {
  const hour = new Date().getHours();
  let message;

  if (hour < 12) {
    message = "Chào buổi sáng!";
  } else if (hour < 18) {
    message = "Chào buổi chiều!";
  } else {
    message = "Chào buổi tối!";
  }

  greetingEl.textContent = message;
}

// Kiểm tra ngày nhập có thật (chặn 31/2, 30/2, tháng 13, ...) bằng cách so lại đối tượng Date
function isValidDate(year, month, day) {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return false;
  }
  if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const day = Number(dayInput.value);
  const month = Number(monthInput.value);
  const year = Number(yearInput.value);

  if (dayInput.value === "" || monthInput.value === "" || yearInput.value === "") {
    errorEl.textContent = "Vui lòng nhập đầy đủ Ngày, Tháng và Năm.";
    return;
  }

  if (!isValidDate(year, month, day)) {
    errorEl.textContent = "Ngày không tồn tại. Vui lòng kiểm tra lại (ví dụ: 31/2 không hợp lệ).";
    return;
  }

  errorEl.textContent = "";
  renderCalendar(new Date(year, month - 1, day));
});

// Khởi tạo: hiển thị ngày hiện tại và điền sẵn vào biểu mẫu
const today = new Date();
renderCalendar(today);
dayInput.value = today.getDate();
monthInput.value = today.getMonth() + 1;
yearInput.value = today.getFullYear();
updateGreeting();

// Đổi lời chào tự động mỗi giây (không cần tải lại trang)
setInterval(updateGreeting, 1000);
