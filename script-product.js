import { initHeader } from "./modules/shared/header.js";
import {
  initMobileNav,
  initLanguageSelector,
} from "./modules/shared/navigation.js";
import { initThemeToggle } from "./modules/shared/theme-toggle.js";
import {
  initPaymentMethodSelector,
  initDateRangePicker,
} from "./modules/pages/product/booking.js";
import {
  initIngredientsSlider,
  initTabsController,
  initContactDropdown,
} from "./modules/pages/product/interactions.js";
import { initVideoPlayer } from "./modules/pages/product/videos.js";

const App = (() => {
  const init = () => {
    // Initialize shared modules
    const updateHeader = initHeader();
    initMobileNav();
    initLanguageSelector();

    // Initialize theme toggle with header callback
    initThemeToggle(updateHeader);

    // Initialize booking components
    initPaymentMethodSelector();
    initDateRangePicker();

    // Initialize product interactions
    initIngredientsSlider();
    initTabsController();
    initContactDropdown();

    // Initialize video player
    initVideoPlayer();
  };

  return { init };
})();

document.addEventListener("DOMContentLoaded", App.init);
