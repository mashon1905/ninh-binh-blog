// Đợi cho đến khi toàn bộ HTML được tải xong
document.addEventListener("DOMContentLoaded", () => {
  // Thêm hiệu ứng cuộn mượt mà (smooth scroll) cho các thẻ a có thuộc tính href bắt đầu bằng '#'
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        // Trừ đi độ cao của thanh menu (khoảng 70px) để không bị che mất tiêu đề
        const headerOffset = 70;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
});
