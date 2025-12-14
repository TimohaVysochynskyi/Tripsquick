const qs = (root, selector) => (root || document).querySelector(selector);
const qsa = (root, selector) =>
  Array.from((root || document).querySelectorAll(selector));

const DEFAULT_MAX_WIDTH = 1280; // max-w-7xl

const computeBleedSpacerWidth = ({
  viewportWidth,
  maxWidth = DEFAULT_MAX_WIDTH,
}) => {
  // Mirrors logic from modules/pages/product/videos.js so the bleed aligns the same way.
  let sectionPadding;

  if (viewportWidth >= 1024) {
    sectionPadding = 28;
  } else if (viewportWidth >= 768) {
    sectionPadding = 32;
  } else if (viewportWidth >= 640) {
    sectionPadding = 24;
  } else {
    sectionPadding = 16;
  }

  if (viewportWidth < 1024) return 0;

  const availableWidth = viewportWidth - sectionPadding * 2;

  if (availableWidth > maxWidth) {
    return (availableWidth - maxWidth - sectionPadding / 2) / 2;
  }

  return 0;
};

const updateSpacers = (carousel) => {
  const spacerLeft = qs(carousel, "[data-carousel-spacer='left']");
  const spacerRight = qs(carousel, "[data-carousel-spacer='right']");
  if (!spacerLeft || !spacerRight) return;

  const maxWidth = Number(
    carousel.dataset.carouselMaxWidth || DEFAULT_MAX_WIDTH
  );
  const spacerWidth = computeBleedSpacerWidth({
    viewportWidth: window.innerWidth,
    maxWidth,
  });

  spacerLeft.style.width = `${spacerWidth}px`;
  spacerRight.style.width = `${spacerWidth}px`;
};

const initArrowControls = (carousel, { prevBtn, nextBtn }) => {
  if (!prevBtn || !nextBtn) return;

  const getGap = () => {
    const computed = window.getComputedStyle(carousel);
    const gap = parseInt(computed.gap, 10);
    return Number.isFinite(gap) ? gap : 16;
  };

  const getScrollAmount = () => {
    const firstCard = qs(carousel, "[data-carousel-card]");
    if (!firstCard) return 0;

    const cardWidth = firstCard.offsetWidth;
    const gap = getGap();
    return cardWidth * 2 + gap;
  };

  const scrollByDir = (dir) => {
    const amount = getScrollAmount();
    if (!amount) return;

    carousel.scrollBy({
      left: dir === "prev" ? -amount : amount,
      behavior: "smooth",
    });
  };

  const updateArrows = () => {
    const scrollLeft = Math.round(carousel.scrollLeft);
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    const atStart = scrollLeft <= 5;
    const atEnd = scrollLeft >= maxScroll - 5;

    prevBtn.disabled = atStart;
    nextBtn.disabled = atEnd;

    prevBtn.style.opacity = atStart ? "0.3" : "1";
    prevBtn.style.pointerEvents = atStart ? "none" : "auto";

    nextBtn.style.opacity = atEnd ? "0.3" : "1";
    nextBtn.style.pointerEvents = atEnd ? "none" : "auto";
  };

  prevBtn.addEventListener("click", () => scrollByDir("prev"));
  nextBtn.addEventListener("click", () => scrollByDir("next"));
  carousel.addEventListener("scroll", updateArrows);

  const initArrows = () => {
    const rect = carousel.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) updateArrows();
    else setTimeout(initArrows, 100);
  };

  requestAnimationFrame(initArrows);
  [50, 150, 350, 700, 1200].forEach((delay) => setTimeout(initArrows, delay));

  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      updateSpacers(carousel);
      setTimeout(updateArrows, 50);
    }, 100);
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) setTimeout(updateArrows, 100);
  });

  updateArrows();
};

const initCategoryChips = (root) => {
  const chips = qsa(root, "[data-chip]");
  if (!chips.length) return;

  const setActive = (activeChip) => {
    chips.forEach((chip) => {
      const isActive = chip === activeChip;
      chip.classList.toggle("bg-gray-900", isActive);
      chip.classList.toggle("text-white", isActive);
      chip.classList.toggle("border-gray-900", isActive);

      chip.classList.toggle("bg-white", !isActive);
      chip.classList.toggle("text-gray-900", !isActive);
      chip.classList.toggle("border-gray-300", !isActive);

      // Dark mode
      chip.classList.toggle("dark:bg-white", isActive);
      chip.classList.toggle("dark:text-gray-900", isActive);
      chip.classList.toggle("dark:border-white", isActive);

      chip.classList.toggle("dark:bg-gray-800", !isActive);
      chip.classList.toggle("dark:text-gray-100", !isActive);
      chip.classList.toggle("dark:border-gray-700", !isActive);
    });
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", (e) => {
      e.preventDefault();
      setActive(chip);
    });
  });
};

export const initWidgetCarousels = () => {
  const carousels = qsa(document, "[data-bleed-carousel]");
  if (!carousels.length) return;

  carousels.forEach((carousel) => {
    updateSpacers(carousel);

    const prevBtn = carousel.closest("section")
      ? qs(carousel.closest("section"), "[data-carousel-prev]")
      : null;
    const nextBtn = carousel.closest("section")
      ? qs(carousel.closest("section"), "[data-carousel-next]")
      : null;

    initArrowControls(carousel, { prevBtn, nextBtn });
  });

  // Category chips (scoped per group)
  const chipGroups = qsa(document, "[data-chips]");
  chipGroups.forEach((group) => initCategoryChips(group));

  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      carousels.forEach(updateSpacers);
    }, 100);
  });
};
