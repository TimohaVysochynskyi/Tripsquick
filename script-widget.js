import { initHeader } from "./modules/shared/header.js";
import { initMobileNav, initLanguageSelector } from "./modules/shared/navigation.js";
import { initThemeToggle } from "./modules/shared/theme-toggle.js";
import { initWidgetCarousels } from "./modules/pages/widget/carousels.js";
import { initWidget6Monthly } from "./modules/pages/widget/widget-6-monthly.js";
import { initWidget8Faq } from "./modules/pages/widget/faq.js";
import { initDateRangePicker, initPeopleDropdown } from "./modules/pages/catalogue/search.js";

const initBudgetDropdown = () => {
  const wrap = document.querySelector("[data-budget-dd]");
  if (!wrap) return;

  const trigger = wrap.querySelector("[data-trigger]");
  const menu = wrap.querySelector("[data-menu]");
  const chevron = wrap.querySelector("[data-chevron]");
  const input = wrap.querySelector('input[name="budget"]');
  const label = wrap.querySelector(".select-label");

  if (!trigger || !menu || !chevron || !input || !label) return;

  const setOpen = (open) => {
    menu.classList.toggle("hidden", !open);
    trigger.setAttribute("aria-expanded", open);
    chevron.classList.toggle("rotate-180", open);
  };

  trigger.addEventListener("click", () => {
    setOpen(trigger.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (event) => {
    const button = event.target.closest('button[role="option"]');
    if (!button) return;
    const value = button.dataset.value;
    label.textContent = value;
    input.value = value;
    setOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (!wrap.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
};

const initHeroVideo = () => {
  const video = document.querySelector("[data-hero-video]");
  const playButton = document.querySelector("[data-hero-play]");

  if (!video || !playButton) return;

  const showPlay = () => {
    playButton.classList.remove("opacity-0", "pointer-events-none");
  };

  const hidePlay = () => {
    playButton.classList.add("opacity-0", "pointer-events-none");
  };

  const togglePlayback = async () => {
    try {
      if (video.paused) {
        await video.play();
        hidePlay();
      } else {
        video.pause();
        showPlay();
      }
    } catch {
      // Ignore play() rejections (e.g. autoplay policies)
      showPlay();
    }
  };

  playButton.addEventListener("click", (event) => {
    event.preventDefault();
    togglePlayback();
  });

  video.addEventListener("click", () => {
    togglePlayback();
  });

  video.addEventListener("pause", showPlay);
  video.addEventListener("ended", showPlay);
};

const initMaskedBackgroundWindows = () => {
  const windows = Array.from(document.querySelectorAll("[data-bg-window]"));
  if (windows.length === 0) return;

  const waitForImage = (img) =>
    new Promise((resolve) => {
      if (img?.complete && img.naturalWidth > 0) return resolve(img);
      if (!img) return resolve(null);

      const onLoad = () => {
        img.removeEventListener("load", onLoad);
        img.removeEventListener("error", onLoad);
        resolve(img);
      };

      img.addEventListener("load", onLoad);
      img.addEventListener("error", onLoad);
    });

  const rafThrottle = (fn) => {
    let scheduled = false;
    return () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        fn();
      });
    };
  };

  const setupWindow = async (windowEl) => {
    const bgContainer = windowEl.closest("[data-bg-container]");
    if (!bgContainer) return;

    const bgImage = bgContainer.querySelector("img[data-bg-image]");
    const clone = windowEl.querySelector("img[data-bg-clone]");
    if (!bgImage || !clone) return;

    await waitForImage(bgImage);
    if (!bgImage.naturalWidth || !bgImage.naturalHeight) return;

    clone.src = bgImage.currentSrc || bgImage.src;

    const update = () => {
      const outerRect = bgContainer.getBoundingClientRect();
      const windowRect = windowEl.getBoundingClientRect();

      const imageWidth = bgImage.naturalWidth;
      const imageHeight = bgImage.naturalHeight;

      const scale = Math.max(outerRect.width / imageWidth, outerRect.height / imageHeight);

      const renderedWidth = imageWidth * scale;
      const renderedHeight = imageHeight * scale;

      const offsetX = (outerRect.width - renderedWidth) / 2;
      const offsetY = (outerRect.height - renderedHeight) / 2;

      const dx = windowRect.left - outerRect.left;
      const dy = windowRect.top - outerRect.top;

      clone.style.width = `${renderedWidth}px`;
      clone.style.height = `${renderedHeight}px`;
      clone.style.left = `${offsetX - dx}px`;
      clone.style.top = `${offsetY - dy}px`;
    };

    const throttledUpdate = rafThrottle(update);
    throttledUpdate();

    const ro = new ResizeObserver(throttledUpdate);
    ro.observe(bgContainer);
    ro.observe(windowEl);

    window.addEventListener("resize", throttledUpdate, { passive: true });
  };

  windows.forEach((el) => {
    setupWindow(el);
  });
};

const App = (() => {
  const init = () => {
    // Initialize header with theme support
    const updateHeader = initHeader();

    // Initialize theme toggle with header callback
    initThemeToggle(updateHeader);

    // Initialize navigation
    initMobileNav();
    initLanguageSelector();

    // Hero video play button
    initHeroVideo();

    // Background image "window" masks
    initMaskedBackgroundWindows();

    // Widget carousels (full-bleed sliders)
    initWidgetCarousels();

    // Widget-6: Monthly recommend slider
    initWidget6Monthly();

    // Widget-8: FAQ accordion
    initWidget8Faq();

    // Widget-7: date/people/budget controls (safe no-op if markup not present)
    initDateRangePicker();
    initPeopleDropdown();
    initBudgetDropdown();
  };

  return { init };
})();

document.addEventListener("DOMContentLoaded", App.init);
