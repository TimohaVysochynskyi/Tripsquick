import { initHeader } from "./modules/shared/header.js";
import {
  initMobileNav,
  initLanguageSelector,
} from "./modules/shared/navigation.js";
import { initThemeToggle } from "./modules/shared/theme-toggle.js";
import { initWidgetCarousels } from "./modules/pages/widget/carousels.js";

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

    // Widget carousels (full-bleed sliders)
    initWidgetCarousels();
  };

  return { init };
})();

document.addEventListener("DOMContentLoaded", App.init);
