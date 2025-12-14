import { initHeader } from "./modules/shared/header.js";
import {
  initMobileNav,
  initLanguageSelector,
} from "./modules/shared/navigation.js";
import { initThemeToggle } from "./modules/shared/theme-toggle.js";
import {
  initDateRangePicker,
  initPeopleDropdown,
} from "./modules/pages/catalogue/search.js";
import {
  initSortDropdown,
  initViewToggle,
} from "./modules/pages/catalogue/catalogue.js";
import { initFavorites } from "./modules/pages/catalogue/favorites.js";
import { initPriceFilter } from "./modules/pages/catalogue/filters/price-filter.js";
import { initFilters } from "./modules/pages/catalogue/filters/filters.js";
import { initRender } from "./modules/pages/catalogue/render.js";
import { initMobileFilters } from "./modules/pages/catalogue/filters/mobile-filters.js";

const App = (() => {
  const init = () => {
    // Initialize shared modules
    const updateHeader = initHeader();
    initMobileNav();
    initLanguageSelector();

    // Initialize theme toggle with header callback
    initThemeToggle(updateHeader);

    // Initialize search components
    initDateRangePicker();
    initPeopleDropdown();

    // Initialize catalogue controls
    initSortDropdown();

    // Initialize render module first
    const renderInstance = initRender();

    // Initialize view toggle with render instance
    initViewToggle(renderInstance);

    // Initialize favorites (will listen to placesRendered event)
    initFavorites();

    // Initialize filters first, then price filter
    // Store instance globally for cross-module communication
    window.filtersInstance = initFilters();

    // Initialize price filter for BOTH desktop and mobile
    window.priceFilterInstance = initPriceFilter(); // Desktop version
    window.mobilePriceFilterInstance = initPriceFilter("mobile"); // Mobile version

    // Initialize mobile filters
    initMobileFilters();

    // Store render instance globally for filters integration
    window.renderInstance = renderInstance;
  };

  return { init };
})();

document.addEventListener("DOMContentLoaded", App.init);
