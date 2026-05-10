document.addEventListener("DOMContentLoaded", () => {
  const modelViewer = document.getElementById("fleetModelViewer");
  const progressBar = modelViewer?.querySelector(".progress-bar");
  const updateBar = modelViewer?.querySelector(".update-bar");

  const viewerTitle = document.getElementById("viewerTitle");
  const viewerSubtitle = document.getElementById("viewerSubtitle");
  const viewerDescription = document.getElementById("viewerDescription");
  const viewerPrice = document.getElementById("viewerPrice");
  const viewerCategory = document.getElementById("viewerCategory");
  const viewerTransmission = document.getElementById("viewerTransmission");
  const viewerUseCase = document.getElementById("viewerUseCase");
  const viewerExperience = document.getElementById("viewerExperience");
  const viewerBadgeTop = document.getElementById("viewerBadgeTop");
  const viewerBadgeBottom = document.getElementById("viewerBadgeBottom");

  const selectorButtons = document.querySelectorAll(".vehicle-selector");
  const angleButtons = document.querySelectorAll(".viewer-angle-btn");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  function updateShowroom(button) {
    if (!button) return;

    const newModel = button.dataset.model || "";
    const newPoster = button.dataset.poster || "";

    if (modelViewer) {
      if (modelViewer.getAttribute("src") !== newModel) {
        modelViewer.pause();
        modelViewer.removeAttribute("src");

        requestAnimationFrame(() => {
          modelViewer.poster = newPoster;
          modelViewer.setAttribute("src", newModel);
          modelViewer.cameraOrbit = "35deg 75deg 115%";
          modelViewer.play();
        });
      } else {
        modelViewer.poster = newPoster;
        modelViewer.cameraOrbit = "35deg 75deg 115%";
      }
    }

    if (viewerTitle) viewerTitle.textContent = button.dataset.title || "";
    if (viewerSubtitle) viewerSubtitle.textContent = button.dataset.subtitle || "";
    if (viewerDescription) viewerDescription.textContent = button.dataset.description || "";
    if (viewerPrice) viewerPrice.textContent = button.dataset.price || "";
    if (viewerCategory) viewerCategory.textContent = button.dataset.category || "";
    if (viewerTransmission) viewerTransmission.textContent = button.dataset.transmission || "";
    if (viewerUseCase) viewerUseCase.textContent = button.dataset.usecase || "";
    if (viewerExperience) viewerExperience.textContent = button.dataset.experience || "";
    if (viewerBadgeTop) viewerBadgeTop.textContent = button.dataset.badgeTop || "";
    if (viewerBadgeBottom) viewerBadgeBottom.textContent = button.dataset.badgeBottom || "";

    selectorButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    angleButtons.forEach((btn) => btn.classList.remove("active"));
    if (angleButtons[0]) angleButtons[0].classList.add("active");
  }

  selectorButtons.forEach((button) => {
    button.addEventListener("click", () => {
      updateShowroom(button);
    });
  });

  angleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const orbit = button.dataset.orbit;
      if (modelViewer && orbit) {
        modelViewer.cameraOrbit = orbit;
      }

      angleButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
    });
  });

  if (modelViewer && progressBar && updateBar) {
    modelViewer.addEventListener("progress", (event) => {
      const progress = event.detail.totalProgress * 100;
      progressBar.classList.remove("hide");
      updateBar.style.width = `${progress}%`;

      if (progress === 100) {
        setTimeout(() => {
          progressBar.classList.add("hide");
        }, 500);
      }
    });

    modelViewer.addEventListener("error", (error) => {
      console.error("Fleet Model Viewer Error:", error);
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
        behavior: "smooth",
      });
    });
  }
});