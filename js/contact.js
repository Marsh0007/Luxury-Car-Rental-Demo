document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const toast = document.getElementById("toast");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      toast.textContent = "Your inquiry has been sent successfully.";
      toast.classList.add("show");

      setTimeout(() => {
        toast.classList.remove("show");
      }, 3000);

      form.reset();
    });
  }

  window.addEventListener("scroll", () => {
    if (!scrollTopBtn) return;

    if (window.scrollY > 400) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
});