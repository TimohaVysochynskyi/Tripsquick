// Mobile Filters Module
import { initSwipeToClose } from "../../../shared/swipe-to-close.js";

export const initMobileFilters = () => {
  const overlay = document.getElementById("mobile-filters-overlay");
  const sheet = document.getElementById("mobile-filters-sheet");
  const openBtn = document.getElementById("mobile-filters-btn");
  const cancelBtn = document.getElementById("mobile-filters-cancel");
  const clearBtn = document.getElementById("mobile-filters-clear");
  const form = document.getElementById("mobile-filters-form");

  if (!overlay || !sheet || !openBtn) return;

  // Open filters
  const openFilters = () => {
    overlay.classList.remove("invisible", "pointer-events-none");
    overlay.classList.add("opacity-100");
    sheet.classList.remove("translate-y-full");
    document.body.style.overflow = "hidden";
  };

  // Close filters
  const closeFilters = () => {
    overlay.classList.add("invisible", "pointer-events-none");
    overlay.classList.remove("opacity-100");
    sheet.classList.add("translate-y-full");
    document.body.style.overflow = "";
  };

  // Event listeners
  openBtn?.addEventListener("click", openFilters);
  cancelBtn?.addEventListener("click", closeFilters);

  // Close on overlay click
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      closeFilters();
    }
  });

  // Clear filters
  clearBtn?.addEventListener("click", () => {
    if (form) {
      form.reset();
      // Reset to default values
      document.getElementById("mobile-property-house")?.click();
      document.getElementById("mobile-bedrooms-any")?.click();
      document.getElementById("mobile-bathrooms-2")?.click();
    }
  });

  // Handle form submission
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    closeFilters();
  });

  // Initialize swipe-to-close for mobile filters
  initSwipeToClose({
    overlay: overlay,
    sheet: sheet,
    onClose: closeFilters,
    threshold: 100,
  });
};
