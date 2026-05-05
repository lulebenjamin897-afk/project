// Gallery Filter, Search and Lightbox Functionality
document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const searchInput = document.getElementById("gallery-search");
  const searchBtn = document.querySelector(".search-btn");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDescription = document.getElementById("lightbox-description");
  const lightboxClose = document.querySelector(".lightbox-close");
  const lightboxPrev = document.querySelector(".lightbox-prev");
  const lightboxNext = document.querySelector(".lightbox-next");

  let currentIndex = 0;
  let visibleItems = [];
  let currentFilter = "all";
  let searchTerm = "";

  // Filter functionality
  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      currentFilter = this.getAttribute("data-filter");

      // Update active button
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      applyFilters();
    });
  });

  // Search functionality
  function performSearch() {
    searchTerm = searchInput.value.toLowerCase().trim();
    applyFilters();
  }

  searchInput.addEventListener("input", performSearch);
  searchBtn.addEventListener("click", performSearch);

  // Enter key for search
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      performSearch();
    }
  });

  function applyFilters() {
    visibleItems = [];
    galleryItems.forEach((item, index) => {
      const category = item.getAttribute("data-category");
      const title = item.querySelector(".overlay h3").textContent.toLowerCase();
      const description = item
        .querySelector(".overlay p")
        .textContent.toLowerCase();

      const matchesFilter =
        currentFilter === "all" || category === currentFilter;
      const matchesSearch =
        searchTerm === "" ||
        title.includes(searchTerm) ||
        description.includes(searchTerm) ||
        category.includes(searchTerm);

      if (matchesFilter && matchesSearch) {
        item.style.display = "block";
        item.style.animation = "fadeInScale 0.6s ease-out forwards";
        visibleItems.push({ element: item, index: index });
      } else {
        item.style.display = "none";
      }
    });
  }

  // Lightbox functionality
  galleryItems.forEach((item, index) => {
    const imgWrapper = item.querySelector(".gallery-img-wrapper");

    // Click on image to open lightbox
    imgWrapper.addEventListener("click", function () {
      openLightbox(index);
    });
  });

  function openLightbox(index) {
    currentIndex = index;
    const item = galleryItems[currentIndex];
    const img = item.querySelector(".gallery-img");
    const overlay = item.querySelector(".overlay");
    const lightboxContent = document.querySelector(".lightbox-content");

    // Show loading state
    lightboxContent.classList.add("loading");
    lightboxImg.classList.add("loading");

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxTitle.textContent = overlay.querySelector("h3").textContent;
    lightboxDescription.textContent = overlay.querySelector("p").textContent;

    lightbox.style.display = "flex";
    document.body.style.overflow = "hidden";

    // Remove loading state when image loads
    lightboxImg.onload = function () {
      lightboxContent.classList.remove("loading");
      lightboxImg.classList.remove("loading");
    };
  }

  function closeLightbox() {
    lightbox.style.display = "none";
    document.body.style.overflow = "auto";
  }

  function showPrev() {
    if (visibleItems.length === 0) return;

    const currentVisibleIndex = visibleItems.findIndex(
      (item) => item.index === currentIndex,
    );
    const prevIndex =
      currentVisibleIndex > 0
        ? currentVisibleIndex - 1
        : visibleItems.length - 1;
    currentIndex = visibleItems[prevIndex].index;
    openLightbox(currentIndex);
  }

  function showNext() {
    if (visibleItems.length === 0) return;

    const currentVisibleIndex = visibleItems.findIndex(
      (item) => item.index === currentIndex,
    );
    const nextIndex =
      currentVisibleIndex < visibleItems.length - 1
        ? currentVisibleIndex + 1
        : 0;
    currentIndex = visibleItems[nextIndex].index;
    openLightbox(currentIndex);
  }

  // Event listeners
  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", showPrev);
  lightboxNext.addEventListener("click", showNext);

  // Close lightbox when clicking outside
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (lightbox.style.display === "flex") {
      switch (e.key) {
        case "Escape":
          closeLightbox();
          break;
        case "ArrowLeft":
          showPrev();
          break;
        case "ArrowRight":
          showNext();
          break;
      }
    }
  });

  // Add stagger animation on page load
  galleryItems.forEach((item, index) => {
    item.style.animation = `fadeInScale 0.6s ease-out ${index * 0.08}s forwards`;
    item.style.opacity = "0";
  });

  // Initialize
  applyFilters();

  // Add loading animation for images
  const images = document.querySelectorAll(".gallery-img");
  images.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1";
    });
    img.style.opacity = "0";
    img.style.transition = "opacity 0.3s ease";
  });
});
