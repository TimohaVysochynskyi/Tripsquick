import { initHomeHeader } from "./modules/pages/home/header.js";
import {
  initMobileNav,
  initLanguageSelector,
} from "./modules/shared/navigation.js";
import { initThemeToggle } from "./modules/shared/theme-toggle.js";
import { initPeopleSelect } from "./modules/pages/home/people-select.js";
import {
  initHeroMask,
  initExperienceMasks,
  toggleHeroMask,
} from "./modules/pages/home/hero-masks.js";

const App = (() => {
  const init = () => {
    // Initialize header with theme support
    const updateHeader = initHomeHeader();

    // Initialize theme toggle with header callback
    initThemeToggle(updateHeader);

    // Initialize navigation
    initMobileNav();
    initLanguageSelector();

    // Initialize home-specific features
    initPeopleSelect();

    // Initialize hero masks
    toggleHeroMask();
    initHeroMask();
    initExperienceMasks();

    // Listen for resize to update hero mask
    window.addEventListener("resize", toggleHeroMask);
    window.addEventListener("orientationchange", toggleHeroMask);
  };

  return { init };
})();

document.addEventListener("DOMContentLoaded", App.init);
