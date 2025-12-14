const qs = (s) => document.querySelector(s);

export const initIngredientsSlider = () => {
  const container = qs("#ingredients-container");
  const prevBtn = qs("#ingredients-prev");
  const nextBtn = qs("#ingredients-next");

  if (!container || !prevBtn || !nextBtn) return;

  const scrollAmount = 300;

  prevBtn.addEventListener("click", () => {
    container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });

  const updateArrows = () => {
    const isAtStart = container.scrollLeft <= 0;
    const isAtEnd =
      container.scrollLeft >= container.scrollWidth - container.clientWidth - 1;

    prevBtn.style.opacity = isAtStart ? "0" : "";
    prevBtn.style.pointerEvents = isAtStart ? "none" : "";
    nextBtn.style.opacity = isAtEnd ? "0" : "";
    nextBtn.style.pointerEvents = isAtEnd ? "none" : "";
  };

  container.addEventListener("scroll", updateArrows);
  updateArrows();
};

export const initTabsController = () => {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const overviewSection = qs("#tab-content-overview");
  const mapSection = qs("#tab-content-map");
  const includedSection = qs("#tab-content-included");
  const detailsSection = qs("#tab-content-details");

  if (
    !tabButtons.length ||
    !overviewSection ||
    !mapSection ||
    !includedSection ||
    !detailsSection
  )
    return;

  // Show overview and map sections by default (not details/video)
  setTimeout(() => {
    overviewSection.classList.remove("hidden");
    mapSection.classList.remove("hidden");
    setTimeout(() => {
      overviewSection.classList.remove("opacity-0");
      overviewSection.classList.add("opacity-100");
      mapSection.classList.remove("opacity-0");
      mapSection.classList.add("opacity-100");
    }, 50);
  }, 100);

  tabButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const tab = button.dataset.tab;

      // Update active tab button
      tabButtons.forEach((btn) => {
        btn.classList.remove(
          "border-black",
          "text-gray-900",
          "font-medium",
          "active"
        );
        btn.classList.add("border-transparent", "text-gray-500");
      });
      button.classList.add(
        "border-black",
        "text-gray-900",
        "font-medium",
        "active"
      );
      button.classList.remove("border-transparent", "text-gray-500");

      // Hide all sections with fade out
      [overviewSection, mapSection, includedSection, detailsSection].forEach(
        (section) => {
          section.classList.remove("opacity-100");
          section.classList.add("opacity-0");
        }
      );

      setTimeout(() => {
        // Hide all sections
        overviewSection.classList.add("hidden");
        mapSection.classList.add("hidden");
        includedSection.classList.add("hidden");
        detailsSection.classList.add("hidden");

        // Show relevant sections based on tab
        if (tab === "overview") {
          overviewSection.classList.remove("hidden");
          mapSection.classList.remove("hidden");
          setTimeout(() => {
            overviewSection.classList.remove("opacity-0");
            overviewSection.classList.add("opacity-100");
            mapSection.classList.remove("opacity-0");
            mapSection.classList.add("opacity-100");
          }, 50);
        } else if (tab === "included") {
          includedSection.classList.remove("hidden");
          setTimeout(() => {
            includedSection.classList.remove("opacity-0");
            includedSection.classList.add("opacity-100");
          }, 50);
        } else if (tab === "details") {
          detailsSection.classList.remove("hidden");
          setTimeout(() => {
            detailsSection.classList.remove("opacity-0");
            detailsSection.classList.add("opacity-100");
          }, 50);
        }
      }, 300);
    });
  });
};

export const initContactDropdown = () => {
  const dropdownBtn = document.getElementById("contact-dropdown");
  const dropdownOptions = document.getElementById("contact-options");
  const dropdownArrow = document.getElementById("dropdown-arrow");
  const selectedContact = document.getElementById("selected-contact");

  if (!dropdownBtn || !dropdownOptions) return;

  dropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = dropdownOptions.classList.contains("hidden");
    dropdownOptions.classList.toggle("hidden", !isHidden);
    dropdownArrow.style.transform = isHidden
      ? "rotate(180deg)"
      : "rotate(0deg)";
  });

  window.selectContact = (email) => {
    selectedContact.textContent = email;
    dropdownOptions.classList.add("hidden");
    dropdownArrow.style.transform = "rotate(0deg)";
  };

  document.addEventListener("click", () => {
    dropdownOptions.classList.add("hidden");
    dropdownArrow.style.transform = "rotate(0deg)";
  });
};
