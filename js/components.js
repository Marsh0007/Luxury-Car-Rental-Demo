async function loadComponent(id, file) {
  const container = document.getElementById(id);

  if (!container) return;

  try {
    const response = await fetch(file);
    const data = await response.text();
    container.innerHTML = data;

    if (id === "navbar") {
      setupNavbar();
    }
  } catch (error) {
    console.error(`Error loading ${file}:`, error);
  }
}

function setupNavbar() {
  const navbar = document.querySelector(".navbar");
  const links = document.querySelectorAll(".nav-links a");

  const currentPage = window.location.pathname.split("/").pop();

  links.forEach(link => {
    const href = link.getAttribute("href");

    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  window.addEventListener("scroll", () => {
    if (!navbar) return;

    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadComponent("navbar", "components/navbar.html");
  loadComponent("footer", "components/footer.html");
});