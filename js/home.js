document.addEventListener("DOMContentLoaded", () => {
  const quickBookingForm = document.getElementById("quickBookingForm");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const toast = document.getElementById("toast");
  const toastButtons = document.querySelectorAll(".demo-toast-btn");

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  if (quickBookingForm) {
    quickBookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Demo only: booking flow will connect to the booking page next.");
    });
  }

  toastButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const message = button.dataset.message || "Demo interaction triggered.";
      showToast(message);
    });
  });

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
        behavior: "smooth",
      });
    });
  }
});