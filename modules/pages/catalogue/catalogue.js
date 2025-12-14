const qs = (s) => document.querySelector(s);

export const initSortDropdown = () => {
  const trigger = qs("#sort-dropdown");
  const menu = qs("#sort-menu");
  const chevron = qs("#sort-chevron");
  const currentLabel = qs("#sort-label");

  if (!trigger || !menu) return;

  const sortOptions = [
    { value: "latest", label: "Latest" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rating" },
    { value: "popular", label: "Most Popular" },
  ];

  let selectedSort = "latest";

  const renderOptions = () => {
    const html = sortOptions
      .map(
        (opt) => `
      <button
        class="sort-option w-full text-left px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer ${
          opt.value === selectedSort ? "bg-gray-100" : ""
        }"
        data-value="${opt.value}">
        ${opt.label}
      </button>
    `
      )
      .join("");
    menu.innerHTML = html;
  };

  const toggle = (show) => {
    menu.classList.toggle("hidden", !show);
    trigger.setAttribute("aria-expanded", show);
    if (chevron)
      chevron.style.transform = show ? "rotate(180deg)" : "rotate(0deg)";
  };

  const selectOption = (value) => {
    selectedSort = value;
    const option = sortOptions.find((opt) => opt.value === value);
    if (option && currentLabel) {
      currentLabel.textContent = option.label;
    }
    renderOptions();
    toggle(false);
  };

  renderOptions();

  trigger.addEventListener("click", () =>
    toggle(trigger.getAttribute("aria-expanded") !== "true")
  );

  menu.addEventListener("click", (e) => {
    const option = e.target.closest(".sort-option");
    if (option) selectOption(option.dataset.value);
  });

  document.addEventListener("click", (e) => {
    if (!trigger.contains(e.target) && !menu.contains(e.target)) {
      toggle(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      trigger.getAttribute("aria-expanded") === "true"
    ) {
      toggle(false);
    }
  });
};

export const initViewToggle = (renderInstance) => {
  const trigger = qs("#view-toggle");
  const cardView = qs("#card-view");
  const listView = qs("#list-view");
  const viewLabel = qs("#view-label");
  const viewIcon = qs("#view-icon");

  if (!trigger || !cardView || !listView) return;

  let currentView = "card";

  const cardIconSvg = `
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  `;

  const listIconSvg = `
    <line x1="4" y1="6" x2="20" y2="6" stroke-width="2" stroke-linecap="round" />
    <line x1="4" y1="12" x2="20" y2="12" stroke-width="2" stroke-linecap="round" />
    <line x1="4" y1="18" x2="20" y2="18" stroke-width="2" stroke-linecap="round" />
  `;

  const updateView = () => {
    if (currentView === "card") {
      cardView.classList.remove("hidden");
      cardView.classList.add("grid");
      listView.classList.add("hidden");
      if (viewLabel) viewLabel.textContent = "Card view";
      if (viewIcon) viewIcon.innerHTML = cardIconSvg;
    } else {
      cardView.classList.add("hidden");
      cardView.classList.remove("grid");
      listView.classList.remove("hidden");
      if (viewLabel) viewLabel.textContent = "List view";
      if (viewIcon) viewIcon.innerHTML = listIconSvg;
    }

    // Re-render places in the new view if render instance is available
    if (
      renderInstance &&
      renderInstance.renderPlaces &&
      renderInstance.getPlaces
    ) {
      const places = renderInstance.getPlaces();
      renderInstance.renderPlaces(places, currentView);
    }
  };

  trigger.addEventListener("click", () => {
    currentView = currentView === "card" ? "list" : "card";
    updateView();
  });

  updateView();
};
