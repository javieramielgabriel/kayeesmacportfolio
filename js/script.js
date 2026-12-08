const body = document.body;

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }));
}

const currentPage = (window.location.pathname.split("/").pop() || "index.html").replace(".html", "");
document.querySelectorAll(".nav-menu [data-page]").forEach((link) => {
  if (link.dataset.page === currentPage) link.classList.add("active");
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const lightbox = document.querySelector(".lightbox");
if (lightbox) {
  const lightboxImage = lightbox.querySelector("img");
  const getVisibleImages = () => [...document.querySelectorAll(".gallery-card .gallery-image img, .portfolio-lightbox-trigger img")];
  let visibleImages = [];
  let currentIndex = 0;

  const openLightbox = (index) => {
    visibleImages = getVisibleImages();
    currentIndex = index;
    lightboxImage.src = visibleImages[currentIndex].src;
    lightboxImage.alt = visibleImages[currentIndex].alt;
    lightbox.hidden = false;
    body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    body.style.overflow = "";
  };

  const showImage = (direction) => {
    if (!visibleImages.length) return;
    currentIndex = (currentIndex + direction + visibleImages.length) % visibleImages.length;
    lightboxImage.src = visibleImages[currentIndex].src;
    lightboxImage.alt = visibleImages[currentIndex].alt;
  };

  document.querySelectorAll(".gallery-image, .portfolio-lightbox-trigger").forEach((button) => {
    button.addEventListener("click", () => {
      const allImages = getVisibleImages();
      openLightbox(allImages.indexOf(button.querySelector("img")));
    });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(-1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(-1);
    if (event.key === "ArrowRight") showImage(1);
  });
}
