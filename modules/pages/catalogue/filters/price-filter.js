const qs = (s) => document.querySelector(s);
const qsa = (s) => document.querySelectorAll(s);

export const initPriceFilter = (prefix = "") => {
  // Build selectors with optional prefix (e.g., "mobile" for mobile version)
  const formSelector = prefix ? `#${prefix}-filters-form` : "#filters-form";
  const idPrefix = prefix ? `${prefix}-` : "";

  const form = qs(formSelector);

  const container = form?.querySelector(".price-range-container");

  const minThumb = container?.querySelector('[data-range="min"]');
  const maxThumb = container?.querySelector('[data-range="max"]');

  const minBadge = qs(`#${idPrefix}price-min`);
  const maxBadge = qs(`#${idPrefix}price-max`);

  const chartContainer = container?.closest("fieldset");
  const avgPriceSpan = chartContainer?.querySelector(".text-gray-500");
  const minPriceDisplay =
    container?.parentElement.nextElementSibling?.querySelector(
      "span:first-child"
    );
  const maxPriceDisplay =
    container?.parentElement.nextElementSibling?.querySelector(
      "span:last-child"
    );
  const bars = chartContainer?.querySelectorAll(".price-bar") || [];

  if (!container || !minThumb || !maxThumb) return;

  // Price data configuration
  const priceData = {
    min: 300,
    max: 12000,
    average: 1200,
    // Distribution data: 40 price points with tour counts
    distribution: [
      15, 18, 78, 82, 88, 92, 95, 98, 48, 52, 58, 62, 68, 72, 78, 82, 88, 92,
      95, 100, 98, 95, 92, 88, 82, 78, 82, 88, 92, 95, 98, 100, 98, 95, 92, 28,
      25, 22, 18, 15,
    ],
  };

  // Current filter state
  let currentMin = 850;
  let currentMax = 7400;
  let isDragging = false;
  let activeThumb = null;

  // Calculate price from percentage
  const percentToPrice = (percent) => {
    const range = priceData.max - priceData.min;
    return Math.round(priceData.min + (range * percent) / 100);
  };

  // Calculate percentage from price
  const priceToPercent = (price) => {
    const range = priceData.max - priceData.min;
    return ((price - priceData.min) / range) * 100;
  };

  // Format price for display
  const formatPrice = (price) => {
    return `$${price.toLocaleString()}`;
  };

  // Update bar colors based on selected range
  const updateBars = () => {
    const minPercent = priceToPercent(currentMin);
    const maxPercent = priceToPercent(currentMax);
    const barsCount = bars.length;

    bars.forEach((bar, index) => {
      const barPercent = (index / (barsCount - 1)) * 100;
      if (barPercent >= minPercent && barPercent <= maxPercent) {
        bar.classList.add("active");
      } else {
        bar.classList.remove("active");
      }
    });
  };

  // Update thumb and badge positions
  const updateThumb = (thumb, badge, percent) => {
    // Clamp percent between 0 and 100
    percent = Math.max(0, Math.min(100, percent));

    thumb.style.left = `${percent}%`;
    badge.style.left = `${percent}%`;

    return percent;
  };

  // Update all visual elements
  const updateUI = () => {
    const minPercent = priceToPercent(currentMin);
    const maxPercent = priceToPercent(currentMax);

    updateThumb(minThumb, minBadge, minPercent);
    updateThumb(maxThumb, maxBadge, maxPercent);

    minBadge.textContent = formatPrice(currentMin);
    maxBadge.textContent = formatPrice(currentMax);

    updateBars();

    // Ensure min thumb is visually behind max thumb when they overlap
    if (minPercent >= maxPercent - 5) {
      minThumb.style.zIndex = "1";
      maxThumb.style.zIndex = "2";
    } else {
      minThumb.style.zIndex = "2";
      maxThumb.style.zIndex = "2";
    }
  };

  // Handle drag start
  const handleDragStart = (e, thumb) => {
    isDragging = true;
    activeThumb = thumb;
    thumb.style.transition = "none";
    document.body.style.userSelect = "none";
    document.body.style.cursor = "grabbing";
  };

  // Handle drag move
  const handleDragMove = (e) => {
    if (!isDragging || !activeThumb) return;

    const rect = container.getBoundingClientRect();
    const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
    const offsetX = clientX - rect.left;
    const percent = (offsetX / rect.width) * 100;
    const price = percentToPrice(percent);

    if (activeThumb === minThumb) {
      // Min thumb can't go beyond max thumb
      currentMin = Math.min(price, currentMax - 100);
      currentMin = Math.max(priceData.min, currentMin);
    } else {
      // Max thumb can't go below min thumb
      currentMax = Math.max(price, currentMin + 100);
      currentMax = Math.min(priceData.max, currentMax);
    }

    updateUI();
  };

  // Handle drag end
  const handleDragEnd = () => {
    if (!isDragging) return;

    isDragging = false;
    activeThumb = null;
    document.body.style.userSelect = "";
    document.body.style.cursor = "";

    // Smooth transition back
    setTimeout(() => {
      if (minThumb) minThumb.style.transition = "";
      if (maxThumb) maxThumb.style.transition = "";
    }, 50);

    // Notify filters module if available
    if (window.filtersInstance) {
      window.filtersInstance.updatePriceRange(currentMin, currentMax);
    }
  };

  // Mouse events
  minThumb.addEventListener("mousedown", (e) => {
    e.preventDefault();
    handleDragStart(e, minThumb);
  });

  maxThumb.addEventListener("mousedown", (e) => {
    e.preventDefault();
    handleDragStart(e, maxThumb);
  });

  document.addEventListener("mousemove", handleDragMove);
  document.addEventListener("mouseup", handleDragEnd);

  // Touch events for mobile
  minThumb.addEventListener(
    "touchstart",
    (e) => {
      handleDragStart(e, minThumb);
    },
    { passive: true }
  );

  maxThumb.addEventListener(
    "touchstart",
    (e) => {
      handleDragStart(e, maxThumb);
    },
    { passive: true }
  );

  document.addEventListener("touchmove", handleDragMove, { passive: true });
  document.addEventListener("touchend", handleDragEnd);

  // Click on container to move nearest thumb
  container.addEventListener("click", (e) => {
    if (isDragging) return;

    const rect = container.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const percent = (offsetX / rect.width) * 100;
    const price = percentToPrice(percent);

    const minPercent = priceToPercent(currentMin);
    const maxPercent = priceToPercent(currentMax);

    // Move the closest thumb
    const distToMin = Math.abs(percent - minPercent);
    const distToMax = Math.abs(percent - maxPercent);

    if (distToMin < distToMax) {
      currentMin = Math.min(price, currentMax - 100);
      currentMin = Math.max(priceData.min, currentMin);
    } else {
      currentMax = Math.max(price, currentMin + 100);
      currentMax = Math.min(priceData.max, currentMax);
    }

    updateUI();
  });

  // Initialize bar heights with test data
  const initializeBars = () => {
    bars.forEach((bar, index) => {
      const height = priceData.distribution[index] || 50;
      bar.style.height = `${height}%`;
    });
  };

  // Initialize display values
  const initializeDisplay = () => {
    if (avgPriceSpan) {
      avgPriceSpan.textContent = `Avg. price is ${formatPrice(
        priceData.average
      )}`;
    }
    if (minPriceDisplay) {
      minPriceDisplay.textContent = formatPrice(priceData.min);
    }
    if (maxPriceDisplay) {
      maxPriceDisplay.textContent = formatPrice(priceData.max);
    }
  };

  // Public API for getting current range
  const getCurrentRange = () => {
    return {
      min: currentMin,
      max: currentMax,
      formatted: {
        min: formatPrice(currentMin),
        max: formatPrice(currentMax),
      },
    };
  };

  // Initialize
  initializeBars();
  initializeDisplay();
  updateUI();

  // Return public API
  return {
    getCurrentRange,
    setRange: (min, max) => {
      currentMin = Math.max(priceData.min, Math.min(min, currentMax - 100));
      currentMax = Math.min(priceData.max, Math.max(max, currentMin + 100));
      updateUI();
    },
    reset: () => {
      currentMin = priceData.min;
      currentMax = priceData.max;
      updateUI();
    },
  };
};
