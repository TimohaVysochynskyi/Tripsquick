/**
 * Universal Theme Toggle Module
 * Handles dark/light theme switching across all pages
 */

export const initThemeToggle = (updateHeaderCallback) => {
  const toggles = document.querySelectorAll("[data-theme-toggle]");
  if (!toggles.length) return;

  const root = document.documentElement;
  const storageKey = "tripsquick-theme";

  const safeStorage = {
    get() {
      try {
        return localStorage.getItem(storageKey);
      } catch (error) {
        return null;
      }
    },
    set(value) {
      try {
        localStorage.setItem(storageKey, value);
      } catch (error) {
      }
    },
  };

  let current = root.classList.contains("dark") ? "dark" : "light";

  const apply = (mode, persist = true) => {
    const isDark = mode === "dark";
    const label = isDark ? "Switch to light mode" : "Switch to dark mode";
    root.classList.toggle("dark", isDark);

    toggles.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });

    // Update logo based on theme
    const logo = document.querySelector('img[alt="Logo"]');
    if (logo && window.scrollY <= 50) {
      // Only update logo at top of page (when header is transparent)
      logo.src = isDark
        ? "./assets/common/logos/logo-light.svg"
        : "./assets/common/logos/logo.svg";
    }

    // Call header update callback if provided
    if (updateHeaderCallback) {
      updateHeaderCallback(true);
    }

    if (persist) safeStorage.set(mode);
    current = mode;
  };

  const stored = safeStorage.get();
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
  let initial = current;

  if (stored) {
    initial = stored;
  } else if (!root.classList.contains("dark") && prefersDark.matches) {
    initial = "dark";
  }

  apply(initial, false);

  toggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      apply(current === "dark" ? "light" : "dark");
    });
  });

  // Listen to system preference changes
  if (typeof prefersDark.addEventListener === "function") {
    prefersDark.addEventListener("change", (event) => {
      if (safeStorage.get()) return; // Don't override user preference
      apply(event.matches ? "dark" : "light", false);
    });
  }
};
