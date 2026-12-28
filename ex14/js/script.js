"use strict";

// Bài 14 — Hiển thị khung thay thế khi ảnh chưa có trong thư mục images/
// để bố cục lưới 3x2 không bị vỡ trong lúc chờ bổ sung ảnh.
function showImageFallback(image) {
  if (image.dataset.fallbackShown === "true") return;
  image.dataset.fallbackShown = "true";
  image.classList.add("image-missing");

  const fallback = document.createElement("div");
  fallback.className = "image-fallback";
  fallback.textContent = image.alt || "Chưa có ảnh";
  fallback.setAttribute("role", "img");
  fallback.setAttribute("aria-label", image.alt || "Chưa có ảnh");

  image.insertAdjacentElement("afterend", fallback);
}

document.querySelectorAll("main img").forEach(function (image) {
  image.addEventListener("error", function () {
    showImageFallback(image);
  });

  // Trường hợp ảnh đã lỗi tải xong trước khi script kịp chạy
  if (image.complete && image.naturalWidth === 0) {
    showImageFallback(image);
  }
});
