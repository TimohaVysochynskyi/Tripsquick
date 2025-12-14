import { initSwipeToClose } from "../../shared/swipe-to-close.js";

const qs = (s) => document.querySelector(s);
const qsa = (s) => document.querySelectorAll(s);

export const initFavorites = () => {
  const overlay = qs("#favorites-overlay");
  const sheetMobile = qs("#favorites-sheet-mobile");
  const drawerDesktop = qs("#favorites-drawer-desktop");
  const btnMobile = qs("#favorites-btn-mobile");
  const btnDesktop = qs("#favorites-btn-desktop");
  const closeDesktop = qs("#favorites-close-desktop");
  const heartIconMobile = qs("#heart-icon-mobile");
  const heartIconDesktop = qs("#heart-icon-desktop");
  const countMobile = qs("#favorites-count-mobile");
  const countDesktop = qs("#favorites-count-desktop");

  const listMobile = qs("#favorites-list-mobile");
  const listDesktop = qs("#favorites-list-desktop");
  const emptyMobile = qs("#favorites-empty-mobile");
  const emptyDesktop = qs("#favorites-empty-desktop");

  const clearBtnMobile = qs("#favorites-clear-mobile");
  const clearBtnDesktop = qs("#favorites-clear-desktop");
  const routeBtnMobile = qs("#favorites-route-mobile");
  const routeBtnDesktop = qs("#favorites-route-desktop");

  if (!overlay || !sheetMobile || !drawerDesktop) return;

  const body = document.body;
  let favorites = [];
  let sortableInstanceMobile = null;
  let sortableInstanceDesktop = null;

  const updateCounter = () => {
    const count = favorites.length;
    if (count > 0) {
      countMobile.textContent = count;
      countDesktop.textContent = count;
      countMobile.classList.remove("hidden");
      countDesktop.classList.remove("hidden");
      countMobile.classList.add("flex");
      countDesktop.classList.add("flex");

      // Fill heart when has favorites
      heartIconMobile.setAttribute("fill", "currentColor");
      heartIconDesktop.setAttribute("fill", "currentColor");
    } else {
      countMobile.classList.add("hidden");
      countDesktop.classList.add("hidden");
      countMobile.classList.remove("flex");
      countDesktop.classList.remove("flex");

      // Empty heart when no favorites
      heartIconMobile.setAttribute("fill", "none");
      heartIconDesktop.setAttribute("fill", "none");
    }
  };

  const generateFavoriteCard = (place, index) => {
    return `
      <div class="favorite-card bg-white rounded-xl border border-gray-200 p-3 flex gap-3 items-center shadow-sm hover:shadow-md transition cursor-grab active:cursor-grabbing" data-id="${place.id}">
        <!-- Drag Handle -->
        <div class="favorite-handle flex-shrink-0 text-gray-400 hover:text-gray-600 pointer-events-none">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="4" y1="8" x2="20" y2="8"/>
            <line x1="4" y1="14" x2="20" y2="14"/>
            <line x1="4" y1="20" x2="20" y2="20"/>
          </svg>
        </div>
        
        <!-- Image -->
        <img src="${place.image}" alt="${place.title}" class="w-20 h-20 object-cover rounded-lg flex-shrink-0 pointer-events-none" />
        
        <!-- Content -->
        <div class="flex-1 min-w-0 pointer-events-none">
          <h4 class="text-sm font-semibold text-gray-900 truncate">${place.title}</h4>
          <p class="text-xs text-gray-600 truncate mt-0.5">${place.description}</p>
          <p class="text-sm font-medium text-gray-900 mt-1">${place.price}</p>
        </div>
        
        <!-- Remove Button -->
        <button class="favorite-remove flex-shrink-0 text-gray-400 hover:text-gray-900 transition-colors cursor-pointer" data-id="${place.id}">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    `;
  };

  const renderFavorites = () => {
    if (favorites.length === 0) {
      listMobile.innerHTML = "";
      listDesktop.innerHTML = "";
      emptyMobile.classList.remove("hidden");
      emptyDesktop.classList.remove("hidden");
      emptyMobile.classList.add("flex");
      emptyDesktop.classList.add("flex");
      return;
    }

    emptyMobile.classList.add("hidden");
    emptyDesktop.classList.add("hidden");
    emptyMobile.classList.remove("flex");
    emptyDesktop.classList.remove("flex");

    const html = favorites
      .map((place, index) => generateFavoriteCard(place, index))
      .join("");
    listMobile.innerHTML = html;
    listDesktop.innerHTML = html;

    // Initialize Sortable after rendering
    initSortable();

    // Add remove button listeners
    qsa(".favorite-remove").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        removeFromFavorites(id);
      });
    });
  };

  const initSortable = () => {
    // Destroy existing instances
    if (sortableInstanceMobile) sortableInstanceMobile.destroy();
    if (sortableInstanceDesktop) sortableInstanceDesktop.destroy();

    // Check if Sortable is available
    if (typeof Sortable === "undefined") return;

    const sortableOptions = {
      animation: 200,
      ghostClass: "sortable-ghost",
      chosenClass: "sortable-chosen",
      dragClass: "sortable-drag",
      onEnd: (evt) => {
        // Update favorites array order
        const item = favorites.splice(evt.oldIndex, 1)[0];
        favorites.splice(evt.newIndex, 0, item);
        // Sync both lists
        renderFavorites();
      },
    };

    if (listMobile) {
      sortableInstanceMobile = Sortable.create(listMobile, sortableOptions);
    }
    if (listDesktop) {
      sortableInstanceDesktop = Sortable.create(listDesktop, sortableOptions);
    }
  };

  const addToFavorites = (place) => {
    const exists = favorites.find((f) => f.id === place.id);
    if (exists) return;

    favorites.push(place);
    updateCounter();
    renderFavorites();
    updateHeartButtons();
  };

  const removeFromFavorites = (id) => {
    const index = favorites.findIndex((f) => f.id === id);
    if (index === -1) return;

    // Add fade out animation
    const cards = qsa(`.favorite-card[data-id="${id}"]`);
    cards.forEach((card) => {
      card.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      card.style.opacity = "0";
      card.style.transform = "translateX(20px)";
    });

    setTimeout(() => {
      favorites.splice(index, 1);
      updateCounter();
      renderFavorites();
      updateHeartButtons();
    }, 300);
  };

  const clearAllFavorites = () => {
    if (favorites.length === 0) return;

    if (confirm("Are you sure you want to clear all favorites?")) {
      favorites = [];
      updateCounter();
      renderFavorites();
      updateHeartButtons();
    }
  };

  const updateHeartButtons = () => {
    qsa(".favorite-btn").forEach((btn) => {
      const id = btn.dataset.placeId;
      const isFavorite = favorites.find((f) => f.id === id);
      const svg = btn.querySelector("svg");

      if (isFavorite) {
        svg.setAttribute("fill", "currentColor");
        svg.classList.add("text-red-500");
      } else {
        svg.setAttribute("fill", "none");
        svg.classList.remove("text-red-500");
      }
    });
  };

  const openFavorites = (isMobile) => {
    overlay.classList.remove("opacity-0", "invisible", "pointer-events-none");
    overlay.classList.add("opacity-100");

    if (isMobile) {
      sheetMobile.classList.remove("translate-y-full");
    } else {
      drawerDesktop.classList.remove("translate-x-full");
    }

    body.classList.add("overflow-hidden");
  };

  const closeFavorites = () => {
    overlay.classList.remove("opacity-100");
    overlay.classList.add("opacity-0", "invisible", "pointer-events-none");
    sheetMobile.classList.add("translate-y-full");
    drawerDesktop.classList.add("translate-x-full");

    body.classList.remove("overflow-hidden");
  };

  // Event Listeners
  btnMobile?.addEventListener("click", () => openFavorites(true));
  btnDesktop?.addEventListener("click", () => openFavorites(false));
  // Mobile sheet closes only via overlay or Cancel button (no X button)
  closeDesktop?.addEventListener("click", closeFavorites);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeFavorites();
  });

  clearBtnMobile?.addEventListener("click", clearAllFavorites);
  clearBtnDesktop?.addEventListener("click", clearAllFavorites);

  routeBtnMobile?.addEventListener("click", () => {
    closeFavorites();
  });

  routeBtnDesktop?.addEventListener("click", () => {
    closeFavorites();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.classList.contains("invisible")) {
      closeFavorites();
    }
  });

  let wasMobile = window.innerWidth < 1024;
  window.addEventListener("resize", () => {
    const isMobile = window.innerWidth < 1024;
    if (isMobile !== wasMobile && !overlay.classList.contains("invisible")) {
      closeFavorites();
    }
    wasMobile = isMobile;
  });

  // Handle favorite button clicks on cards
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".favorite-btn");
    if (!btn) return;

    e.preventDefault();
    e.stopPropagation();

    const id = btn.dataset.placeId;
    const isFavorite = favorites.find((f) => f.id === id);

    if (isFavorite) {
      removeFromFavorites(id);
    } else {
      const place = {
        id: id,
        title: btn.dataset.placeTitle,
        description: btn.dataset.placeDescription,
        price: btn.dataset.placePrice,
        image: btn.dataset.placeImage,
      };
      addToFavorites(place);

      // Auto-open drawer when adding first favorite
      if (favorites.length === 1) {
        const isMobile = window.innerWidth < 1024;
        openFavorites(isMobile);
      }
    }
  });

  // Listen for places re-render and update heart buttons
  document.addEventListener("placesRendered", () => {
    updateHeartButtons();
  });

  // Initialize
  updateCounter();
  renderFavorites();
  updateHeartButtons();

  // Initialize swipe-to-close for mobile favorites sheet
  initSwipeToClose({
    overlay: overlay,
    sheet: sheetMobile,
    onClose: closeFavorites,
    threshold: 80,
  });
};
