/**
 * Swipe-to-close functionality for bottom sheets
 * Enables closing modals by swiping down on mobile devices
 */

export const initSwipeToClose = (config) => {
  const {
    overlay,
    sheet,
    onClose,
    threshold = 100, // Minimum swipe distance to trigger close
    isDarkOverlay = false, // For proper handle visibility
  } = config;

  if (!overlay || !sheet) return;

  let startY = 0;
  let currentY = 0;
  let isDragging = false;
  let initialTransform = "";
  let startScrollTop = 0;

  const handleTouchStart = (e) => {
    // Only enable swipe on mobile screens (< 1024px)
    if (window.innerWidth >= 1024) return;

    const target = e.target;
    const scrollableContent = sheet.querySelector(".flex-1.overflow-y-auto");

    // If touching scrollable content, check if it's at the top
    if (scrollableContent && scrollableContent.contains(target)) {
      startScrollTop = scrollableContent.scrollTop;
      // Only allow drag if at the top of scrollable area
      if (startScrollTop > 5) return; // 5px tolerance
    }

    // Get touch position relative to sheet
    const sheetRect = sheet.getBoundingClientRect();
    const touchY = e.touches[0].clientY;
    const relativeY = touchY - sheetRect.top;

    // Allow drag from the top 100px (handle + header area) or from any non-interactive element
    const isInteractive =
      target.closest("button") ||
      target.closest("input") ||
      target.closest("select") ||
      target.closest("textarea") ||
      target.closest("a") ||
      target.closest(".amenity-label") ||
      target.closest(".radio-label");

    if (relativeY > 100 && isInteractive) return;

    startY = e.touches[0].clientY;
    currentY = startY;
    isDragging = true;
    initialTransform = sheet.style.transform || "";

    // Remove transition for smooth drag
    sheet.style.transition = "none";
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;

    currentY = e.touches[0].clientY;
    const deltaY = currentY - startY;

    // Only allow downward swipes
    if (deltaY > 0) {
      // Prevent default to stop page scroll only when dragging down
      e.preventDefault();

      // Apply transform with progressive resistance
      // The further you drag, the more resistance (makes it feel natural)
      const resistance = Math.max(0.3, 1 - deltaY / 800);
      const translate = deltaY * resistance;

      sheet.style.transform = `translateY(${translate}px)`;

      // Gradually fade overlay as user drags (starts fading after 50px)
      const fadeStart = 50;
      const opacity = Math.max(0.3, 1 - Math.max(0, deltaY - fadeStart) / 250);
      overlay.style.opacity = opacity;
    } else if (deltaY < -10) {
      // If swiping up significantly, cancel the drag
      isDragging = false;
      sheet.style.transition = "";
      sheet.style.transform = initialTransform;
      overlay.style.opacity = "";
    }
  };

  const handleTouchEnd = (e) => {
    if (!isDragging) return;

    const deltaY = currentY - startY;

    // Re-enable transitions for smooth snap back or close
    sheet.style.transition = "transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)";
    overlay.style.transition = "opacity 0.3s ease";

    if (deltaY > threshold) {
      // Close the sheet with animation
      sheet.style.transform = "translateY(100%)";
      overlay.style.opacity = "0";

      // Call onClose after animation completes
      setTimeout(() => {
        if (onClose) {
          onClose();
        }
        // Reset styles
        sheet.style.transition = "";
        sheet.style.transform = "";
        overlay.style.transition = "";
        overlay.style.opacity = "";
      }, 300);
    } else {
      // Snap back to original position
      sheet.style.transform = initialTransform;
      overlay.style.opacity = "";

      // Clean up after animation
      setTimeout(() => {
        sheet.style.transition = "";
        overlay.style.transition = "";
      }, 300);
    }

    isDragging = false;
    startY = 0;
    currentY = 0;
    startScrollTop = 0;
  };

  const handleTouchCancel = (e) => {
    if (!isDragging) return;

    // Reset on touch cancel
    sheet.style.transition = "transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)";
    sheet.style.transform = initialTransform;
    overlay.style.opacity = "";

    setTimeout(() => {
      sheet.style.transition = "";
    }, 300);

    isDragging = false;
    startY = 0;
    currentY = 0;
  };

  // Attach event listeners to the sheet
  sheet.addEventListener("touchstart", handleTouchStart, { passive: false });
  sheet.addEventListener("touchmove", handleTouchMove, { passive: false });
  sheet.addEventListener("touchend", handleTouchEnd, { passive: true });
  sheet.addEventListener("touchcancel", handleTouchCancel, { passive: true });

  // Return cleanup function
  return () => {
    sheet.removeEventListener("touchstart", handleTouchStart);
    sheet.removeEventListener("touchmove", handleTouchMove);
    sheet.removeEventListener("touchend", handleTouchEnd);
    sheet.removeEventListener("touchcancel", handleTouchCancel);
  };
};
